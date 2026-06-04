// sketch-analyzer.ts

export interface DetectedElement {
  id: string
  type: string
  label?: string
  x: number
  y: number
  width: number
  height: number
  confidence: number
  properties?: {
    text?: string
    placeholder?: string
    variant?: "primary" | "secondary" | "outline"
  }
}

export interface LayoutInfo {
  type: "grid" | "flex" | "freeform"
  columns?: number
  rows?: number
  gap?: number
}

export interface ThemeInfo {
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  textColor: string
}

export interface ColorScheme {
  primary: string
  secondary: string
  background: string
  text: string
}

export interface AnalysisResult {
  niche?: string // Added to store detected niche
  brandName?: string // Added to store brand name
  elements: DetectedElement[]
  layout: LayoutInfo
  colors: ColorScheme
  theme: ThemeInfo
  complexity: "simple" | "medium" | "complex"
  responsive: boolean
  suggestions: string[]
}

export class SketchAnalyzer {
  constructor() { }

  async analyze(imageData: ImageData, width: number, height: number): Promise<AnalysisResult> {
    const detectedRects = this.findRegions(imageData, width, height)

    const elements: DetectedElement[] = detectedRects.map((rect, i) => ({
      id: `el-${i}`,
      type: "unknown",
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      confidence: 0.7,
    }))

    return {
      elements,
      layout: { type: "freeform" },
      colors: {
        primary: "#3498db",
        secondary: "#2ecc71",
        background: "#ffffff",
        text: "#000000",
      },
      theme: {
        primaryColor: "#3498db",
        secondaryColor: "#2ecc71",
        backgroundColor: "#ffffff",
        textColor: "#000000",
      },
      complexity: "simple",
      responsive: true,
      suggestions: ["Elements detected, ready for DeepSeek classification"],
    }
  }

  private findRegions(imageData: ImageData, width: number, height: number) {
    const rects: Array<{ x: number; y: number; width: number; height: number }> = []
    const visited: boolean[][] = Array.from({ length: height }, () => Array(width).fill(false))

    const isDark = (x: number, y: number) => {
      const idx = (y * width + x) * 4
      const brightness = (imageData.data[idx] + imageData.data[idx + 1] + imageData.data[idx + 2]) / 3
      return brightness < 200
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (!visited[y][x] && isDark(x, y)) {
          let minX = x, maxX = x, minY = y, maxY = y
          const stack = [[x, y]]

          while (stack.length) {
            const [cx, cy] = stack.pop()!
            if (cx < 0 || cy < 0 || cx >= width || cy >= height) continue
            if (visited[cy][cx] || !isDark(cx, cy)) continue
            visited[cy][cx] = true

            minX = Math.min(minX, cx)
            maxX = Math.max(maxX, cx)
            minY = Math.min(minY, cy)
            maxY = Math.max(maxY, cy)

            stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1])
          }

          const rectWidth = maxX - minX
          const rectHeight = maxY - minY

          // STRICT filtering to only detect meaningful UI elements (cards, buttons, headers)
          // Skip small noise, text fragments, and individual characters
          const area = rectWidth * rectHeight
          const isLargeEnough = rectWidth > 30 || rectHeight > 30 // At least 30px in one dimension
          const hasMeaningfulArea = area > 800 // Minimum 800 sq px (e.g. 30x27)
          const notNoise = rectWidth > 15 && rectHeight > 15 // Filter small specs

          if (isLargeEnough && hasMeaningfulArea && notNoise) {
            rects.push({ x: minX, y: minY, width: rectWidth, height: rectHeight })
          }
        }
      }
    }

    // Group nearby small regions that likely form text lines
    const groupedRects = this.groupTextRegions(rects)

    return groupedRects
  }

  // Group closely positioned small regions that likely form text
  private groupTextRegions(rects: Array<{ x: number; y: number; width: number; height: number }>) {
    const HORIZONTAL_THRESHOLD = 20 // Max horizontal gap between text regions
    const VERTICAL_THRESHOLD = 10 // Max vertical difference for same line
    const MAX_TEXT_HEIGHT = 40 // Max height for text-like regions

    // Separate potential text regions from other elements
    const textCandidates = rects.filter(r => r.height < MAX_TEXT_HEIGHT && r.width < 150)
    const otherElements = rects.filter(r => r.height >= MAX_TEXT_HEIGHT || r.width >= 150)

    if (textCandidates.length === 0) return rects

    // Sort by y then x for left-to-right, top-to-bottom grouping
    textCandidates.sort((a, b) => {
      if (Math.abs(a.y - b.y) < VERTICAL_THRESHOLD) return a.x - b.x
      return a.y - b.y
    })

    const groupedText: Array<{ x: number; y: number; width: number; height: number }> = []
    let currentGroup: typeof textCandidates = [textCandidates[0]]

    for (let i = 1; i < textCandidates.length; i++) {
      const current = textCandidates[i]
      const last = currentGroup[currentGroup.length - 1]

      // Check if this region is close enough to be part of the same text line
      const horizontalGap = current.x - (last.x + last.width)
      const verticalDiff = Math.abs(current.y - last.y)

      if (horizontalGap < HORIZONTAL_THRESHOLD && horizontalGap > -last.width && verticalDiff < VERTICAL_THRESHOLD) {
        currentGroup.push(current)
      } else {
        // Finalize current group and start new one
        if (currentGroup.length > 0) {
          groupedText.push(this.mergeRects(currentGroup))
        }
        currentGroup = [current]
      }
    }

    // Don't forget the last group
    if (currentGroup.length > 0) {
      groupedText.push(this.mergeRects(currentGroup))
    }

    return [...otherElements, ...groupedText]
  }

  // Merge multiple rects into one bounding box
  private mergeRects(rects: Array<{ x: number; y: number; width: number; height: number }>) {
    const minX = Math.min(...rects.map(r => r.x))
    const minY = Math.min(...rects.map(r => r.y))
    const maxX = Math.max(...rects.map(r => r.x + r.width))
    const maxY = Math.max(...rects.map(r => r.y + r.height))

    return {
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY
    }
  }
}