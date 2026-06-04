"""
img_detect.py — YOLO-based sketch analyser for the sketch-to-website AI agent.

Responsibilities
----------------
1. Load a YOLO model (YOLOv8 by default via `ultralytics`).
2. Run inference on a hand-drawn sketch image.
3. Parse detections into structured UI-component labels the agent can reason about.
4. Return a rich `SketchAnalysis` object that feeds directly into AgentContext /
   the LLM system prompt.

Dependencies
------------
    pip install ultralytics opencv-python-headless pillow numpy

Optionally place a custom-trained weights file at the path you pass to
`SketchDetector(weights=...)`.  If you use the generic YOLOv8n weights the
class names will be COCO classes — useful only for rough bounding-box location.
For production, fine-tune on a UI-sketch dataset (e.g. RICO, WireframeKit).
"""

from __future__ import annotations

import json
import os
import time
from dataclasses import dataclass, field, asdict
from pathlib import Path
from typing import Optional

import cv2
import numpy as np
from PIL import Image


# ---------------------------------------------------------------------------
# Data models
# ---------------------------------------------------------------------------

@dataclass
class BoundingBox:
    """Normalised (0-1) bounding box in [x_center, y_center, width, height] format."""
    x_center: float
    y_center: float
    width: float
    height: float

    @property
    def xyxy(self) -> tuple[float, float, float, float]:
        """Return (x1, y1, x2, y2) in normalised coords."""
        x1 = self.x_center - self.width / 2
        y1 = self.y_center - self.height / 2
        x2 = self.x_center + self.width / 2
        y2 = self.y_center + self.height / 2
        return x1, y1, x2, y2

    def to_pixel(self, img_w: int, img_h: int) -> tuple[int, int, int, int]:
        """Convert to absolute pixel coords (x1, y1, x2, y2)."""
        x1, y1, x2, y2 = self.xyxy
        return (
            int(x1 * img_w), int(y1 * img_h),
            int(x2 * img_w), int(y2 * img_h),
        )

    def region_label(self) -> str:
        """
        Coarse spatial label: top / middle / bottom  ×  left / center / right.
        Useful for prompting the LLM about layout intent.
        """
        vert = "top" if self.y_center < 0.33 else ("middle" if self.y_center < 0.66 else "bottom")
        horiz = "left" if self.x_center < 0.33 else ("center" if self.x_center < 0.66 else "right")
        return f"{vert}-{horiz}"


@dataclass
class Detection:
    """A single YOLO detection mapped to a UI-component label."""
    label: str               # e.g. "navbar", "button", "text_block", "image_placeholder"
    confidence: float        # 0.0 – 1.0
    bbox: BoundingBox
    raw_class_id: int        # original YOLO class index
    raw_class_name: str      # original YOLO class name

    def to_dict(self) -> dict:
        d = asdict(self)
        d["region"] = self.bbox.region_label()
        return d

    def __str__(self) -> str:
        return (
            f"{self.label} ({self.confidence:.0%})  "
            f"@ {self.bbox.region_label()}"
        )


@dataclass
class SketchAnalysis:
    """
    Full analysis result for one sketch image.
    Feed this into AgentContext.add_version() or build_system_prompt().
    """
    image_path: str
    image_width: int
    image_height: int
    inference_time_ms: float
    detections: list[Detection]
    layout_description: str        # Auto-generated natural-language summary
    dominant_components: list[str] # Top-3 most confident component types
    annotated_image_path: Optional[str] = None  # Path to debug image with boxes drawn

    # ---- serialisation -----------------------------------------------------

    def to_dict(self) -> dict:
        return {
            "image_path": self.image_path,
            "image_width": self.image_width,
            "image_height": self.image_height,
            "inference_time_ms": round(self.inference_time_ms, 1),
            "layout_description": self.layout_description,
            "dominant_components": self.dominant_components,
            "annotated_image_path": self.annotated_image_path,
            "detections": [d.to_dict() for d in self.detections],
        }

    def to_prompt_block(self) -> str:
        """
        Compact text block suitable for embedding directly in an LLM prompt.
        """
        lines = [
            "## Sketch Analysis",
            f"Image      : {self.image_path}",
            f"Dimensions : {self.image_width} × {self.image_height} px",
            f"Inference  : {self.inference_time_ms:.0f} ms",
            f"Layout     : {self.layout_description}",
            "",
            "### Detected Components",
        ]
        for d in self.detections:
            lines.append(f"  - {d}")
        return "\n".join(lines)

    def __str__(self) -> str:
        return self.to_prompt_block()


# ---------------------------------------------------------------------------
# YOLO class-name → UI-component mapping
# ---------------------------------------------------------------------------

# Default mapping for a UI-sketch–trained YOLO model.
# Keys are lowercase YOLO class names; values are the semantic UI labels
# the LLM will receive.  Extend this dict to match your custom model's classes.
UI_LABEL_MAP: dict[str, str] = {
    # Navigation
    "navbar":           "navbar",
    "navigation":       "navbar",
    "menu":             "navbar",
    "sidebar":          "sidebar",
    # Headers / Hero
    "header":           "hero_section",
    "hero":             "hero_section",
    "banner":           "hero_section",
    "title":            "heading",
    "heading":          "heading",
    # Text
    "text":             "text_block",
    "paragraph":        "text_block",
    "label":            "label",
    # Buttons / CTAs
    "button":           "button",
    "cta":              "button",
    "btn":              "button",
    # Forms / Inputs
    "input":            "input_field",
    "textbox":          "input_field",
    "form":             "form",
    "checkbox":         "checkbox",
    "radio":            "radio_button",
    "dropdown":         "dropdown",
    # Media
    "image":            "image_placeholder",
    "img":              "image_placeholder",
    "photo":            "image_placeholder",
    "video":            "video_placeholder",
    "icon":             "icon",
    # Layout
    "card":             "card",
    "grid":             "grid_layout",
    "list":             "list",
    "table":            "table",
    "divider":          "divider",
    "separator":        "divider",
    # Footer
    "footer":           "footer",
    # Misc COCO classes that sometimes appear — map to closest UI concept
    "person":           "image_placeholder",
    "laptop":           "image_placeholder",
    "cell phone":       "mobile_mockup",
    "book":             "card",
}


def _map_to_ui_label(class_name: str) -> str:
    """Return the UI label for a raw YOLO class name, with fuzzy fallback."""
    key = class_name.lower().strip()
    if key in UI_LABEL_MAP:
        return UI_LABEL_MAP[key]
    # Fuzzy: check if any known key is a substring
    for known, label in UI_LABEL_MAP.items():
        if known in key or key in known:
            return label
    return key  # Fall back to raw name


# ---------------------------------------------------------------------------
# Detector
# ---------------------------------------------------------------------------

class SketchDetector:
    """
    Wraps a YOLO model and exposes a clean `.detect()` interface.

    Parameters
    ----------
    weights:
        Path to YOLO weights (.pt file) or a model identifier understood by
        `ultralytics` (e.g. "yolov8n.pt", "yolov8s.pt").
        For best results with UI sketches, provide a custom-trained checkpoint.
    confidence_threshold:
        Minimum confidence to include a detection (0–1).
    iou_threshold:
        IoU threshold for NMS (0–1).
    device:
        "cpu", "cuda", "mps", or "" (auto-select).
    save_annotated:
        If True, save a debug image with bounding boxes to the same directory
        as the input image, suffixed with `_annotated`.
    """

    def __init__(
        self,
        weights: str = "yolov8n.pt",
        confidence_threshold: float = 0.35,
        iou_threshold: float = 0.45,
        device: str = "",
        save_annotated: bool = False,
    ):
        try:
            from ultralytics import YOLO  # lazy import — keeps startup fast
        except ImportError as exc:
            raise ImportError(
                "ultralytics is required: pip install ultralytics"
            ) from exc

        self.weights = weights
        self.conf = confidence_threshold
        self.iou = iou_threshold
        self.device = device
        self.save_annotated = save_annotated

        print(f"[SketchDetector] Loading model: {weights}")
        self._model = YOLO(weights)
        print(f"[SketchDetector] Model ready. Classes: {len(self._model.names)}")

    # ------------------------------------------------------------------ #
    # Public API
    # ------------------------------------------------------------------ #

    def detect(
        self,
        image_source: str | Path | np.ndarray | Image.Image,
        sketch_label: str = "",
    ) -> SketchAnalysis:
        """
        Run YOLO inference on *image_source* and return a `SketchAnalysis`.

        Parameters
        ----------
        image_source:
            File path, numpy BGR array (OpenCV), or PIL Image.
        sketch_label:
            Optional human annotation shown in the analysis summary.
        """
        image_path, img_array = self._load_image(image_source)
        h, w = img_array.shape[:2]

        t0 = time.perf_counter()
        results = self._model.predict(
            source=img_array,
            conf=self.conf,
            iou=self.iou,
            device=self.device,
            verbose=False,
        )
        elapsed_ms = (time.perf_counter() - t0) * 1000

        detections = self._parse_results(results, w, h)
        layout_desc = self._describe_layout(detections, sketch_label)
        dominant = self._dominant_components(detections)

        annotated_path: Optional[str] = None
        if self.save_annotated and image_path:
            annotated_path = self._save_annotated(img_array, detections, image_path, w, h)

        return SketchAnalysis(
            image_path=str(image_path) if image_path else "<in-memory>",
            image_width=w,
            image_height=h,
            inference_time_ms=elapsed_ms,
            detections=detections,
            layout_description=layout_desc,
            dominant_components=dominant,
            annotated_image_path=annotated_path,
        )

    def detect_from_bytes(self, image_bytes: bytes, sketch_label: str = "") -> SketchAnalysis:
        """Accept raw image bytes (e.g. from a web upload or API)."""
        arr = np.frombuffer(image_bytes, dtype=np.uint8)
        img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Could not decode image bytes — unsupported format.")
        return self.detect(img, sketch_label=sketch_label)

    # ------------------------------------------------------------------ #
    # Internal helpers
    # ------------------------------------------------------------------ #

    @staticmethod
    def _load_image(
        source: str | Path | np.ndarray | Image.Image,
    ) -> tuple[Optional[Path], np.ndarray]:
        """Return (path_or_None, BGR_numpy_array)."""
        if isinstance(source, (str, Path)):
            path = Path(source)
            img = cv2.imread(str(path))
            if img is None:
                raise FileNotFoundError(f"Cannot read image: {path}")
            return path, img

        if isinstance(source, Image.Image):
            return None, cv2.cvtColor(np.array(source.convert("RGB")), cv2.COLOR_RGB2BGR)

        if isinstance(source, np.ndarray):
            return None, source

        raise TypeError(f"Unsupported image type: {type(source)}")

    def _parse_results(
        self,
        results,
        img_w: int,
        img_h: int,
    ) -> list[Detection]:
        """Convert raw ultralytics Results into Detection objects."""
        detections: list[Detection] = []

        for result in results:
            if result.boxes is None:
                continue
            for box in result.boxes:
                cls_id = int(box.cls[0])
                raw_name = self._model.names[cls_id]
                conf = float(box.conf[0])

                # box.xywhn → normalised [x_center, y_center, w, h]
                xc, yc, bw, bh = box.xywhn[0].tolist()

                detections.append(Detection(
                    label=_map_to_ui_label(raw_name),
                    confidence=conf,
                    bbox=BoundingBox(x_center=xc, y_center=yc, width=bw, height=bh),
                    raw_class_id=cls_id,
                    raw_class_name=raw_name,
                ))

        # Sort top-to-bottom, left-to-right for natural reading order
        detections.sort(key=lambda d: (round(d.bbox.y_center, 1), d.bbox.x_center))
        return detections

    @staticmethod
    def _describe_layout(detections: list[Detection], sketch_label: str) -> str:
        """Generate a natural-language layout description from detections."""
        if not detections:
            return "No UI components detected — the sketch may be too faint or abstract."

        intro = f"Sketch '{sketch_label}': " if sketch_label else ""
        component_strs = [f"{d.label} at {d.bbox.region_label()}" for d in detections[:8]]
        summary = ", ".join(component_strs)

        # Structural heuristics
        has_navbar = any(d.label in ("navbar", "sidebar") for d in detections)
        has_footer = any(d.label == "footer" for d in detections)
        has_hero = any(d.label in ("hero_section", "heading") for d in detections)

        structure_notes = []
        if has_navbar:
            structure_notes.append("includes navigation")
        if has_hero:
            structure_notes.append("prominent hero / headline area")
        if has_footer:
            structure_notes.append("footer present")

        structure = " — " + "; ".join(structure_notes) if structure_notes else ""
        return f"{intro}detected components: {summary}{structure}."

    @staticmethod
    def _dominant_components(detections: list[Detection]) -> list[str]:
        """Return top-3 unique component types sorted by max confidence."""
        best: dict[str, float] = {}
        for d in detections:
            if d.label not in best or d.confidence > best[d.label]:
                best[d.label] = d.confidence
        sorted_labels = sorted(best, key=best.get, reverse=True)  # type: ignore[arg-type]
        return sorted_labels[:3]

    def _save_annotated(
        self,
        img: np.ndarray,
        detections: list[Detection],
        original_path: Path,
        w: int,
        h: int,
    ) -> str:
        annotated = img.copy()
        for d in detections:
            x1, y1, x2, y2 = d.bbox.to_pixel(w, h)
            color = (0, 200, 80)
            cv2.rectangle(annotated, (x1, y1), (x2, y2), color, 2)
            label_txt = f"{d.label} {d.confidence:.0%}"
            cv2.putText(annotated, label_txt, (x1, max(y1 - 6, 10)),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 1, cv2.LINE_AA)

        out_path = original_path.parent / (original_path.stem + "_annotated" + original_path.suffix)
        cv2.imwrite(str(out_path), annotated)
        print(f"[SketchDetector] Annotated image saved → {out_path}")
        return str(out_path)


# ---------------------------------------------------------------------------
# Convenience factory
# ---------------------------------------------------------------------------

def build_detector(
    weights: str = "yolov8n.pt",
    confidence_threshold: float = 0.35,
    save_annotated: bool = False,
    device: str = "",
) -> SketchDetector:
    """
    One-liner factory for the most common setup.

    Example
    -------
    detector = build_detector("runs/train/sketch_ui/weights/best.pt", confidence_threshold=0.4)
    analysis = detector.detect("sketch.jpg")
    print(analysis.to_prompt_block())
    """
    return SketchDetector(
        weights=weights,
        confidence_threshold=confidence_threshold,
        save_annotated=save_annotated,
        device=device,
    )


# ---------------------------------------------------------------------------
# Integration helper — bridges img_detect ↔ context.py
# ---------------------------------------------------------------------------

def analysis_to_context_kwargs(analysis: SketchAnalysis) -> dict:
    """
    Convert a SketchAnalysis into keyword arguments ready to pass to
    AgentContext.add_version().

    Example
    -------
    from context import AgentContext
    from img_detect import build_detector, analysis_to_context_kwargs

    detector = build_detector()
    analysis = detector.detect("sketch.png")
    ctx = AgentContext("my_project", storage_path="history.json")

    # After the LLM generates HTML:
    ctx.add_version(
        **analysis_to_context_kwargs(analysis),
        html=generated_html,
        agent_notes="LLM chose a dark theme",
    )
    """
    return {
        "sketch_description": analysis.layout_description,
        "sketch_image_path": analysis.image_path,
        "tags": analysis.dominant_components,
        "change_summary": (
            f"Generated from sketch with components: "
            + ", ".join(analysis.dominant_components)
        ),
    }


# ---------------------------------------------------------------------------
# CLI / smoke test (python img_detect.py path/to/sketch.jpg)
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    import sys

    image_arg = sys.argv[1] if len(sys.argv) > 1 else None
    weights_arg = sys.argv[2] if len(sys.argv) > 2 else "yolov8n.pt"

    if image_arg is None:
        print("Usage: python img_detect.py <image_path> [weights.pt]")
        print("\nRunning with a synthetic blank image for smoke-test…\n")
        blank = np.ones((480, 640, 3), dtype=np.uint8) * 240
        detector = build_detector(weights_arg, save_annotated=False)
        result = detector.detect(blank, sketch_label="smoke-test blank")
    else:
        detector = build_detector(weights_arg, save_annotated=True)
        result = detector.detect(image_arg, sketch_label=Path(image_arg).stem)

    print(result.to_prompt_block())
    print("\n--- JSON output ---")
    print(json.dumps(result.to_dict(), indent=2))w