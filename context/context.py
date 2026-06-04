"""
context.py — Version-aware memory for a sketch-to-website AI agent.

Stores every generated website version alongside the sketch that produced it,
supports diffing, rollback, and retrieval so the agent always knows what it
has built before.
"""

from __future__ import annotations

import hashlib
import json
import os
import time
from copy import deepcopy
from dataclasses import dataclass, field, asdict
from pathlib import Path
from typing import Optional


# ---------------------------------------------------------------------------
# Data model
# ---------------------------------------------------------------------------

@dataclass
class WebsiteVersion:
    """A single snapshot of a generated website."""

    version_id: str                      # Unique hash-based identifier
    version_number: int                  # Human-friendly sequential index (1-based)
    timestamp: float                     # Unix epoch when this version was created
    sketch_description: str             # Text description / caption of the sketch used
    sketch_image_path: Optional[str]    # Path to the raw sketch image (if saved to disk)
    html: str                            # Full HTML of the generated website
    css: str                             # Extracted / standalone CSS (may be empty if inline)
    js: str                              # Extracted / standalone JS  (may be empty if inline)
    agent_notes: str                     # Agent's own commentary about this version
    change_summary: str                  # What changed vs. the previous version
    tags: list[str] = field(default_factory=list)  # e.g. ["hero-section", "dark-theme"]

    # ---- convenience -------------------------------------------------------

    @property
    def created_at(self) -> str:
        """ISO-8601 timestamp string."""
        import datetime
        return datetime.datetime.fromtimestamp(self.timestamp).isoformat(sep=" ", timespec="seconds")

    def to_dict(self) -> dict:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: dict) -> "WebsiteVersion":
        return cls(**data)

    def short_repr(self) -> str:
        return (
            f"v{self.version_number} [{self.created_at}]  id={self.version_id[:8]}…  "
            f"'{self.change_summary[:60]}'"
        )


# ---------------------------------------------------------------------------
# Context / memory store
# ---------------------------------------------------------------------------

class AgentContext:
    """
    Persistent, version-aware memory for the sketch-to-website AI agent.

    Usage pattern
    -------------
    ctx = AgentContext(project_name="my_site")

    # After the agent generates HTML from a sketch:
    version = ctx.add_version(
        sketch_description="Hand-drawn hero section with big headline",
        html=generated_html,
        css=generated_css,
        js=generated_js,
        agent_notes="Used a bold sans-serif for the headline",
        change_summary="Initial hero layout",
    )

    # Pass context to the next agent call:
    system_prompt = ctx.build_system_prompt()
    """

    def __init__(
        self,
        project_name: str = "website_project",
        storage_path: Optional[str | Path] = None,
        max_full_versions_in_prompt: int = 2,
    ):
        """
        Parameters
        ----------
        project_name:
            Human-readable label for the project.
        storage_path:
            JSON file to persist history across process restarts.
            If None, history lives in memory only.
        max_full_versions_in_prompt:
            How many full HTML versions to embed in the system prompt sent to
            the LLM. Earlier versions are summarised to save tokens.
        """
        self.project_name = project_name
        self.storage_path = Path(storage_path) if storage_path else None
        self.max_full_versions_in_prompt = max_full_versions_in_prompt

        self._versions: list[WebsiteVersion] = []

        if self.storage_path and self.storage_path.exists():
            self._load()

    # ------------------------------------------------------------------ #
    # Core CRUD
    # ------------------------------------------------------------------ #

    def add_version(
        self,
        sketch_description: str,
        html: str,
        css: str = "",
        js: str = "",
        agent_notes: str = "",
        change_summary: str = "",
        sketch_image_path: Optional[str] = None,
        tags: Optional[list[str]] = None,
    ) -> WebsiteVersion:
        """
        Record a newly generated website version and return it.

        The version is appended to the history and immediately persisted
        (if a storage_path was configured).
        """
        version_number = len(self._versions) + 1
        version_id = self._make_version_id(html, version_number)

        if not change_summary:
            change_summary = (
                "Initial generation" if version_number == 1
                else f"Revision from sketch: '{sketch_description[:80]}'"
            )

        version = WebsiteVersion(
            version_id=version_id,
            version_number=version_number,
            timestamp=time.time(),
            sketch_description=sketch_description,
            sketch_image_path=sketch_image_path,
            html=html,
            css=css,
            js=js,
            agent_notes=agent_notes,
            change_summary=change_summary,
            tags=tags or [],
        )

        self._versions.append(version)
        self._save()
        return version

    def get_version(self, version_number: int) -> Optional[WebsiteVersion]:
        """Return a specific version by its 1-based version number."""
        for v in self._versions:
            if v.version_number == version_number:
                return v
        return None

    def get_latest(self) -> Optional[WebsiteVersion]:
        """Return the most recently added version, or None if history is empty."""
        return self._versions[-1] if self._versions else None

    def get_all_versions(self) -> list[WebsiteVersion]:
        """Return a copy of the full version list (oldest first)."""
        return list(self._versions)

    def rollback(self, version_number: int) -> WebsiteVersion:
        """
        Re-promote an older version as the new HEAD by cloning it with a fresh
        version number and a 'rollback' change summary.

        The history is never mutated — the rolled-back state becomes a new entry.
        """
        target = self.get_version(version_number)
        if target is None:
            raise ValueError(f"Version {version_number} does not exist.")

        rolled = deepcopy(target)
        rolled.version_number = len(self._versions) + 1
        rolled.version_id = self._make_version_id(rolled.html, rolled.version_number)
        rolled.timestamp = time.time()
        rolled.change_summary = f"Rollback to v{version_number}: '{target.change_summary}'"
        rolled.agent_notes = f"[Rolled back from v{len(self._versions)}] " + rolled.agent_notes

        self._versions.append(rolled)
        self._save()
        return rolled

    def delete_version(self, version_number: int) -> bool:
        """
        Remove a version from history by number.
        Returns True if found and removed, False otherwise.
        WARNING: version numbers of later entries are NOT renumbered.
        """
        before = len(self._versions)
        self._versions = [v for v in self._versions if v.version_number != version_number]
        removed = len(self._versions) < before
        if removed:
            self._save()
        return removed

    # ------------------------------------------------------------------ #
    # Diff / comparison
    # ------------------------------------------------------------------ #

    def diff_summary(self, version_a: int, version_b: int) -> str:
        """
        Return a human-readable textual diff summary between two versions.
        For a richer diff, plug in the `difflib` results into your LLM call.
        """
        import difflib

        va = self.get_version(version_a)
        vb = self.get_version(version_b)

        if va is None or vb is None:
            missing = version_a if va is None else version_b
            return f"Version {missing} not found."

        html_diff = list(
            difflib.unified_diff(
                va.html.splitlines(),
                vb.html.splitlines(),
                fromfile=f"v{version_a}",
                tofile=f"v{version_b}",
                lineterm="",
            )
        )

        added = sum(1 for l in html_diff if l.startswith("+") and not l.startswith("+++"))
        removed = sum(1 for l in html_diff if l.startswith("-") and not l.startswith("---"))

        return (
            f"v{version_a} → v{version_b}:\n"
            f"  Lines added  : {added}\n"
            f"  Lines removed: {removed}\n"
            f"  v{version_a} notes: {va.agent_notes}\n"
            f"  v{version_b} notes: {vb.agent_notes}\n"
        )

    # ------------------------------------------------------------------ #
    # Prompt helpers
    # ------------------------------------------------------------------ #

    def build_system_prompt(self) -> str:
        """
        Construct a system-prompt block that gives the LLM full awareness of
        the project history.

        The N most recent versions are included in full; older ones are
        summarised to avoid bloating the context window.
        """
        if not self._versions:
            return (
                f"You are a website-generation AI for project '{self.project_name}'. "
                "No versions have been generated yet. This will be version 1."
            )

        lines: list[str] = [
            f"# Project: {self.project_name}",
            f"Total versions so far: {len(self._versions)}",
            "",
            "## Version History (oldest → newest)",
        ]

        cutoff = len(self._versions) - self.max_full_versions_in_prompt

        for v in self._versions:
            if v.version_number <= cutoff:
                # Summarise early versions
                lines.append(
                    f"- v{v.version_number} [{v.created_at}]: {v.change_summary}  "
                    f"(sketch: '{v.sketch_description[:60]}')"
                )
            else:
                # Include full detail for recent versions
                lines += [
                    "",
                    f"### Version {v.version_number}  —  {v.created_at}",
                    f"Sketch description : {v.sketch_description}",
                    f"Change summary     : {v.change_summary}",
                    f"Agent notes        : {v.agent_notes}",
                    f"Tags               : {', '.join(v.tags) if v.tags else 'none'}",
                    "HTML:",
                    "```html",
                    v.html,
                    "```",
                ]
                if v.css:
                    lines += ["CSS:", "```css", v.css, "```"]
                if v.js:
                    lines += ["JS:", "```js", v.js, "```"]

        lines += [
            "",
            "## Instructions",
            "When generating the next version:",
            "1. Preserve intentional design decisions from the previous version unless the sketch explicitly overrides them.",
            "2. Be explicit about what changed and why in your `change_summary`.",
            "3. If rolling back, state the version you are restoring.",
        ]

        return "\n".join(lines)

    def build_user_message(
        self,
        sketch_description: str,
        additional_instructions: str = "",
    ) -> str:
        """
        Build the user-turn message for the agent call, referencing history.
        """
        latest = self.get_latest()
        ref = f"v{latest.version_number}" if latest else "scratch"

        parts = [
            f"New sketch received (building on {ref}):",
            f"  {sketch_description}",
        ]
        if additional_instructions:
            parts += ["", "Additional instructions:", f"  {additional_instructions}"]

        parts += [
            "",
            "Please generate the updated website HTML (and separate CSS / JS if needed).",
            "Return your response as JSON with keys: html, css, js, agent_notes, change_summary.",
        ]
        return "\n".join(parts)

    # ------------------------------------------------------------------ #
    # Serialisation
    # ------------------------------------------------------------------ #

    def to_dict(self) -> dict:
        return {
            "project_name": self.project_name,
            "versions": [v.to_dict() for v in self._versions],
        }

    @classmethod
    def from_dict(cls, data: dict, storage_path: Optional[str] = None) -> "AgentContext":
        ctx = cls(project_name=data["project_name"], storage_path=storage_path)
        ctx._versions = [WebsiteVersion.from_dict(v) for v in data.get("versions", [])]
        return ctx

    def export_json(self, path: Optional[str | Path] = None) -> str:
        """Serialise to a JSON string and optionally write to *path*."""
        payload = json.dumps(self.to_dict(), indent=2)
        if path:
            Path(path).write_text(payload, encoding="utf-8")
        return payload

    @classmethod
    def import_json(cls, path: str | Path) -> "AgentContext":
        """Load an AgentContext from a previously exported JSON file."""
        data = json.loads(Path(path).read_text(encoding="utf-8"))
        return cls.from_dict(data, storage_path=str(path))

    # ------------------------------------------------------------------ #
    # Repr / display
    # ------------------------------------------------------------------ #

    def print_history(self) -> None:
        """Pretty-print all versions to stdout."""
        print(f"\n{'═'*60}")
        print(f"  Project : {self.project_name}")
        print(f"  Versions: {len(self._versions)}")
        print(f"{'═'*60}")
        for v in self._versions:
            print(f"  {v.short_repr()}")
        print(f"{'═'*60}\n")

    def __len__(self) -> int:
        return len(self._versions)

    def __repr__(self) -> str:
        return f"AgentContext(project={self.project_name!r}, versions={len(self._versions)})"

    # ------------------------------------------------------------------ #
    # Internal helpers
    # ------------------------------------------------------------------ #

    @staticmethod
    def _make_version_id(html: str, version_number: int) -> str:
        payload = f"{version_number}:{html}"
        return hashlib.sha256(payload.encode()).hexdigest()

    def _save(self) -> None:
        if self.storage_path:
            self.storage_path.parent.mkdir(parents=True, exist_ok=True)
            self.storage_path.write_text(
                json.dumps(self.to_dict(), indent=2), encoding="utf-8"
            )

    def _load(self) -> None:
        data = json.loads(self.storage_path.read_text(encoding="utf-8"))
        self._versions = [WebsiteVersion.from_dict(v) for v in data.get("versions", [])]


# ---------------------------------------------------------------------------
# Quick integration example (runs when executed directly)
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    # --- simulate a 3-iteration agent session ----------------------------

    ctx = AgentContext(
        project_name="portfolio_site",
        storage_path="agent_history.json",   # persists across restarts
    )

    # Version 1 — first sketch
    v1 = ctx.add_version(
        sketch_description="Simple hero with name, title, and a CTA button",
        html="<html><body><h1>Jane Doe</h1><p>Designer</p><button>Hire me</button></body></html>",
        agent_notes="Minimal starting point, no styling yet",
        change_summary="Initial generation",
        tags=["hero", "minimal"],
    )

    # Version 2 — refined sketch
    v2 = ctx.add_version(
        sketch_description="Add a dark navbar at top with logo and nav links",
        html=(
            "<html><body>"
            "<nav style='background:#111;color:#fff'>Logo | About | Work | Contact</nav>"
            "<h1>Jane Doe</h1><p>Designer</p><button>Hire me</button>"
            "</body></html>"
        ),
        agent_notes="Added dark navbar as requested",
        change_summary="Dark navbar added above hero",
        tags=["hero", "navbar", "dark-theme"],
    )

    # Version 3 — rollback to v1
    v3 = ctx.rollback(1)

    ctx.print_history()
    print(ctx.diff_summary(1, 2))
    print("\n--- System prompt (excerpt) ---\n")
    print(ctx.build_system_prompt()[:800], "…")