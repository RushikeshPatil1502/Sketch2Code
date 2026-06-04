// deepseek-analyzer.ts

import type { AnalysisResult, DetectedElement } from "./sketch-analyzer"
import { callWithFallbackVision } from "./api-fallback"

export interface DeepSeekElement {
  id: string
  type:
  | "header"
  | "footer"
  | "navigation"
  | "button"
  | "input"
  | "text"
  | "image"
  | "container"
  | "card"
  | "icon"
  | "checkbox"
  | "radio"
  | "select"
  | "textarea"
  x: number
  y: number
  width: number
  height: number
  confidence: number
  label?: string
  properties: {
    text?: string
    placeholder?: string
    variant?: "primary" | "secondary" | "outline"
    size?: "small" | "medium" | "large"
    alignment?: "left" | "center" | "right"
    color?: string
  }
}

export interface DeepSeekAnalysisResult {
  detectedNiche?: string // Added to capture niche from AI
  brandName?: string // Added to capture brand from AI
  elements: DeepSeekElement[]
  layout: {
    type: "grid" | "flex" | "absolute"
    columns?: number
    rows?: number
    gap?: number
  }
  colors: {
    primary: string
    secondary: string
    background: string
    text: string
  }
  suggestions: string[]
}

export class DeepSeekAnalyzer {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async analyzeWithAI(
    imageBase64: string,
    elements: DetectedElement[]
  ): Promise<DeepSeekAnalysisResult> {
    const prompt = this.buildPrompt(elements)

    try {
      console.log("[Sketch2Code] Calling AI with", elements.length, "pre-detected regions")

      // Use vision fallback to cycle through vision-capable models on rate limit
      const result = await callWithFallbackVision({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/png;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
        temperature: 0.3,
        maxTokens: 4000,
        apiKey: this.apiKey
      })

      console.log("[Sketch2Code] AI Raw Response:", result.content)
      console.log("[Sketch2Code] Used model:", result.model)

      const analysisResult = this.parseAIResponse(result.content, elements)

      return analysisResult
    } catch (error) {
      console.error("DeepSeek API error:", error)
      return this.fallbackClassification(elements)
    }
  }

  /**
   * Directly generates React code from a sketch image using powerful vision models.
   * This provides a higher fidelity result for unique sketches that don't fit templates.
   */
  async generateCodeWithVision(
    imageBase64: string,
    niche: string = 'general'
  ): Promise<{ content: string; model: string }> {
    const prompt = `You are an elite UI Frontend Engineer. 
    
    Look at this hand-drawn wireframe/sketch and convert it into a HIGH-FIDELITY React component using Tailwind CSS.
    
    ## REQUIREMENTS:
    - Component Name: \`GeneratedComponent\`
    - Export: YOU MUST USE \`export default function GeneratedComponent() {\` at the top level.
    - Styling: Use Tailwind CSS classes exclusively.
    - Fidelity: Replicate the layout, text, and structure seen in the image as accurately as possible.
    - Aesthetic: If the sketch is low-fidelity, enhance it with a modern, premium design (rounded corners, subtle shadows, clean typography).
    - Responsiveness: Ensure the layout works well on different screen sizes where possible.
    - Icons/Images: Use placeholder icons (emojis or SVGs) and Unsplash image URLs for visual elements.
    - Interactivity: Add basic hover states to buttons and links.
    
    ## NICHE CONTEXT:
    The detected niche is: ${niche.toUpperCase()}.
    Apply appropriate color palettes and font styles for this niche.
    
    ## OUTPUT:
    Return ONLY the valid React component code. No markdown code blocks, no explanations.
    `

    try {
      console.log(`[Sketch2Code] Starting Direct Vision-to-Code generation (Niche: ${niche})`)

      const result = await callWithFallbackVision({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/png;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
        temperature: 0.2, // Lower temperature for more consistent code structure
        maxTokens: 8000,
        apiKey: this.apiKey
      })

      // Standardize the content by removing markdown wrappers if they exist
      let content = result.content
        .replace(/```jsx\n?/g, '')
        .replace(/```javascript\n?/g, '')
        .replace(/```tsx\n?/g, '')
        .replace(/```typescript\n?/g, '')
        .replace(/```\n?/g, '')
        .trim()

      return { content, model: result.model }
    } catch (error) {
      console.error("[Sketch2Code] Direct Vision-to-Code failed:", error)
      throw error
    }
  }

  private buildPrompt(elements: DetectedElement[]): string {
    return `You are an elite UI sketch analyzer performing DEEP STRUCTURAL ANALYSIS. Look at this hand-drawn wireframe and extract maximum meaning.

## PHASE 1: NICHE & BRAND DETECTION
First, identify the industry/niche from the brand name or content:
- "AutoAura", "CarMax", "DriveHub" → automotive (prioritize hero images, spec grids, compare features)
- "Bookyfy", "ReadNow", "BookShelf" → books (prioritize library layouts, author info, ratings)
- "FoodieHub", "MealPrep", "ChefsCo" → food (prioritize menu grids, pricing, dietary icons)
- "HomeFind", "RealEstate", "PropView" → realestate (prioritize property cards, beds/baths specs)
- "TechStack", "SaaS", "AppName" → tech (prioritize feature sections, pricing toggles)
- "Sign in", "Login", "Welcome Back", "Auth" → auth (prioritize centered cards, inputs, action buttons)
- "LOGO", "MENU", "HOURS", "LOCATION" (ONLY if barebones/sparse with no other specific brand info) → restaurant_no_name
- Generic structure with "About Us", "Team", "Projects", "Services", or no explicit niche → general

CRITICAL: Do NOT classify a sketch as "food" or "restaurant_no_name" just because it has a hamburger "menu" icon. Look at the whole context!

## PHASE 2: STRUCTURAL MAPPING
Even if a box is EMPTY in the sketch, interpret it as a FUNCTIONAL COMPONENT:
- Large empty rectangle in content area → Feature Card or Product Showcase
- Empty rectangle with text below → Image Placeholder with Caption
- 3 empty boxes in a row → Feature Grid (likely 3-column layout)
- Empty wide rectangle at top → Hero Section with image
- Empty rectangles after "Card 1", "Card 2" labels → Product/Feature cards needing content

## PHASE 3: VISUAL HIERARCHY
- HEADER: Top bar = Global Navigation (extract brand name, nav links)
- HERO: First big text/heading = Main Value Proposition
- SECONDARY: Smaller text/cards below = Features or Social Proof
- FOOTER: Bottom section = Copyright, links, social

## PHASE 4: AUTO-FILL INTENT (CRUCIAL)
DO NOT just copy placeholder text verbatim. Transform it:
- "Card 1", "Card 2", "Card 3" → Actual feature names based on niche
- "Heading" → A real headline like "Welcome to [BrandName]"
- "Lorem ipsum" → Benefit-driven description
- Empty cards → Suggest content type (e.g., "Feature: Fast Delivery")

## PHASE 5: ALIGNMENT & GRID
- Detect implied grid (3-column, 4-column, etc.)
- Snap coordinates to 8px grid system
- Normalize widths for consistent columns

CLASSIFICATION RULES:
- CARDS: Large rectangular boxes. Use type "card".
- INPUTS: ONLY if "input" or "text field" is written INSIDE.
- BUTTONS: Small rectangles with action text like "Sign in", "Get Started".
- TEXT: Any handwritten words/headings.
- HEADER: Top bar spanning full width.
- FOOTER: Bottom bar spanning full width.

Pre-detected regions:
${elements.map((el, i) => `Region ${i}: x=${el.x}, y=${el.y}, w=${el.width}, h=${el.height}`).join("\n")}

For EACH element, provide:
- regionIndex: matching region index, or -1 for new elements
- type: header, footer, button, input, text, card, container, checkbox, textarea
- text: THE ACTUAL WORDS from handwriting, OR a suggested functional label if empty
- suggestedContent: For empty cards/placeholders, suggest real content based on detected niche
- x, y, width, height: position and size (snapped to 8px grid)

Example response:
{
  "detectedNiche": "books",
  "brandName": "Bookyfy",
  "elements": [
    {"regionIndex": -1, "type": "header", "text": "", "x": 64, "y": 56, "width": 928, "height": 72},
    {"regionIndex": -1, "type": "text", "text": "Bookyfy", "x": 72, "y": 72, "width": 104, "height": 32},
    {"regionIndex": -1, "type": "button", "text": "Sign in", "x": 800, "y": 72, "width": 88, "height": 32},
    {"regionIndex": -1, "type": "text", "text": "Welcome to Bookyfy", "x": 304, "y": 152, "width": 296, "height": 40},
    {"regionIndex": 1, "type": "card", "text": "", "suggestedContent": "Best Sellers", "x": 104, "y": 304, "width": 200, "height": 104},
    {"regionIndex": 2, "type": "card", "text": "", "suggestedContent": "New Arrivals", "x": 352, "y": 304, "width": 200, "height": 104},
    {"regionIndex": 3, "type": "card", "text": "", "suggestedContent": "Top Rated", "x": 600, "y": 304, "width": 200, "height": 104}
  ],
  "layout": {"type": "flex", "columns": 3, "gap": 16},
  "colors": {"primary": "#3498db", "secondary": "#2ecc71", "background": "#ffffff", "text": "#333333"}
}

Respond with ONLY valid JSON.`
  }

  private parseAIResponse(content: string, elements: DetectedElement[]): DeepSeekAnalysisResult {
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error("No JSON found in response")
      }

      const parsed = JSON.parse(jsonMatch[0])
      const allElements: DeepSeekElement[] = []

      // First, process pre-detected regions with AI classifications
      // First, add AI-discovered elements (these are most reliable)
      const newElements = parsed.elements?.filter((e: any) =>
        e.regionIndex === -1 || e.regionIndex === undefined || e.regionIndex >= elements.length
      ) || []

      newElements.forEach((aiEl: any, idx: number) => {
        // Only add if it has actual content or is a meaningful container type
        const meaningfulType = ['header', 'footer', 'card', 'container', 'button', 'input', 'textarea'].includes(aiEl.type)
        if (aiEl.text || meaningfulType) {
          allElements.push({
            id: `ai-${idx}`,
            type: aiEl.type || 'text',
            x: aiEl.x || 0,
            y: aiEl.y || 0,
            width: aiEl.width || 100,
            height: aiEl.height || 30,
            confidence: 0.9,
            label: aiEl.text,
            properties: {
              text: aiEl.text,
              variant: aiEl.variant || "primary",
              size: aiEl.size || "medium"
            }
          })
        }
      })

      // Then, process pre-detected regions - but ONLY if AI classified them meaningfully
      elements.forEach((el, i) => {
        const aiClassification = parsed.elements?.find((e: any) => e.regionIndex === i)

        // Skip if AI didn't classify this region OR if it's just noise
        if (!aiClassification) {
          // Only include large containers without AI classification
          const area = el.width * el.height
          if (area > 15000) {
            const inferredType = this.inferType(el)
            if (inferredType === 'card' || inferredType === 'container') {
              allElements.push({
                id: el.id,
                type: inferredType,
                x: el.x,
                y: el.y,
                width: el.width,
                height: el.height,
                confidence: 0.5,
                label: '',
                properties: { text: '', variant: "primary", size: "medium" }
              })
            }
          }
          return // Skip other fallback elements
        }

        // AI classified this region - include it
        allElements.push({
          id: el.id,
          type: aiClassification.type || this.inferType(el),
          x: aiClassification.x || el.x,
          y: aiClassification.y || el.y,
          width: aiClassification.width || el.width,
          height: aiClassification.height || el.height,
          confidence: 0.85,
          label: aiClassification.text,
          properties: {
            text: aiClassification.text,
            placeholder: aiClassification.placeholder,
            variant: aiClassification.variant || "primary",
            size: aiClassification.size || "medium"
          }
        })
      })

      console.log("[Sketch2Code] Final elements:", allElements.length, "(AI:", newElements.length, ")")

      return {
        detectedNiche: parsed.detectedNiche, // Extract niche from AI
        brandName: parsed.brandName, // Extract brand from AI
        elements: allElements,
        layout: parsed.layout || { type: "flex", columns: 1, gap: 16 },
        colors: parsed.colors || {
          primary: "#3498db",
          secondary: "#2ecc71",
          background: "#ffffff",
          text: "#333333"
        },
        suggestions: [
          `Detected ${allElements.length} elements total (${elements.length} regions + ${newElements.length} AI-discovered)`,
          "Text and buttons inside containers are now included"
        ]
      }
    } catch (error) {
      console.error("Failed to parse AI response:", error)
      return this.fallbackClassification(elements)
    }
  }

  private fallbackClassification(elements: DetectedElement[]): DeepSeekAnalysisResult {
    const classifiedElements: DeepSeekElement[] = elements.map(el => {
      const type = this.inferType(el)
      return {
        id: el.id,
        type,
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        confidence: 0.5,
        properties: {
          variant: "primary",
          size: "medium"
        }
      }
    })

    return {
      elements: classifiedElements,
      layout: { type: "flex", columns: 1, gap: 16 },
      colors: {
        primary: "#3498db",
        secondary: "#2ecc71",
        background: "#ffffff",
        text: "#333333"
      },
      suggestions: ["Using fallback classification - consider providing API key"]
    }
  }

  private inferType(el: DetectedElement): DeepSeekElement["type"] {
    const aspectRatio = el.width / el.height
    const area = el.width * el.height

    // Header/Footer detection - very wide elements at top/bottom
    if (el.y < 100 && el.width > 400) return "header"
    if (el.y > 500 && el.width > 400) return "footer"

    // TEXT DETECTION (priority for smaller elements)
    // Small to medium horizontal elements are likely text
    if (el.height >= 10 && el.height <= 50 && aspectRatio > 1.5 && area < 10000) {
      return "text"
    }

    // BUTTON detection - rectangular with button-like proportions
    if (el.width >= 50 && el.width <= 250 && el.height >= 25 && el.height <= 60 && aspectRatio >= 1.5 && aspectRatio <= 6) {
      return "button"
    }

    // Checkbox/Radio - VERY specific: small square elements (stricter to avoid false positives)
    // Only match if it's clearly a small square with very specific dimensions
    if (el.width >= 15 && el.width <= 35 && el.height >= 15 && el.height <= 35 &&
      aspectRatio >= 0.85 && aspectRatio <= 1.15 && area >= 225 && area <= 1225) {
      return "checkbox"
    }

    // Input detection - wide and thin
    if (aspectRatio > 4 && el.height <= 50 && el.width > 150) {
      return "input"
    }

    // CARD/Container detection - boxes that look like cards (NOT textareas)
    // Cards are larger UI containers - lower threshold to catch more boxes as cards
    if (area > 8000 && aspectRatio < 3) {
      return "card"
    }

    // Textarea detection - ONLY very wide thin boxes that look like multi-line input
    // Must have specific proportions: very wide (>200px) but not too tall
    if (el.width > 200 && el.height > 80 && el.height < 150 && aspectRatio > 2.5) {
      return "textarea"
    }

    // Logo/Icon - smaller square-ish elements near top
    if (area < 3000 && aspectRatio > 0.7 && aspectRatio < 1.5 && el.y < 150) {
      return "icon"
    }

    // Medium horizontal elements that didn't match other categories = text
    if (aspectRatio > 1.2 && el.height < 80) {
      return "text"
    }

    // Default to container for larger boxes
    if (area > 5000) {
      return "container"
    }

    // Everything else is likely text
    return "text"
  }

  // Convert to AnalysisResult format for compatibility
  convertToAnalysisResult(deepseekResult: DeepSeekAnalysisResult): AnalysisResult {
    return {
      niche: deepseekResult.detectedNiche,
      brandName: deepseekResult.brandName,
      elements: deepseekResult.elements.map(el => ({
        id: el.id,
        type: el.type,
        label: el.properties.text,
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        confidence: el.confidence,
        properties: el.properties
      })),
      layout: {
        ...deepseekResult.layout,
        // Map 'absolute' to 'freeform' for type compatibility
        type: deepseekResult.layout.type === 'absolute' ? 'freeform' : deepseekResult.layout.type
      },
      colors: deepseekResult.colors,
      // Add theme info derived from colors
      theme: {
        primaryColor: deepseekResult.colors.primary,
        secondaryColor: deepseekResult.colors.secondary,
        backgroundColor: deepseekResult.colors.background,
        textColor: deepseekResult.colors.text
      },
      // Determine complexity based on number of elements
      complexity: deepseekResult.elements.length <= 5 ? 'simple'
        : deepseekResult.elements.length <= 15 ? 'medium'
          : 'complex',
      // Default to responsive design
      responsive: true,
      suggestions: deepseekResult.suggestions
    }
  }
}