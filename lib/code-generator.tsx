import type { DetectedElement, AnalysisResult } from "./sketch-analyzer"

export interface CodeGenerationOptions {
  framework: "react" | "html"
  styling: "tailwind" | "css" | "styled-components"
  typescript: boolean
  responsive: boolean
  accessibility: boolean
  componentLibrary?: "shadcn" | "mui" | "chakra" | "none"
}

export class CodeGenerator {
  private options: CodeGenerationOptions

  constructor(options: CodeGenerationOptions) {
    this.options = options
  }

  generateCode(analysisResult: AnalysisResult): string {
    if (this.options.framework === "react") {
      return this.generateReactCode(analysisResult)
    } else {
      return this.generateHTMLCode(analysisResult)
    }
  }

  private generateReactCode(analysisResult: AnalysisResult): string {
    const imports = this.generateReactImports(analysisResult.elements)
    const component = this.generateReactComponent(analysisResult)

    return `${imports}\n\n${component}`
  }

  private generateReactImports(elements: DetectedElement[]): string {
    const imports = new Set<string>()

    imports.add("import React from 'react'")

    if (this.options.componentLibrary === "shadcn") {
      const componentTypes = new Set(elements.map((el) => el.type))

      if (componentTypes.has("button")) {
        imports.add("import { Button } from '@/components/ui/button'")
      }
      if (componentTypes.has("input")) {
        imports.add("import { Input } from '@/components/ui/input'")
      }
      if (componentTypes.has("container") || componentTypes.has("card")) {
        imports.add("import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'")
      }
      if (componentTypes.has("textarea")) {
        imports.add("import { Textarea } from '@/components/ui/textarea'")
      }
      if (componentTypes.has("select")) {
        imports.add(
          "import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'",
        )
      }
      if (componentTypes.has("checkbox")) {
        imports.add("import { Checkbox } from '@/components/ui/checkbox'")
      }
    }

    return Array.from(imports).join("\n")
  }

  private generateReactComponent(analysisResult: AnalysisResult): string {
    const componentName = "GeneratedComponent"
    const jsx = this.generateJSX(analysisResult)

    return `export default function ${componentName}() {
  return (
${jsx}
  )
}`
  }

  private generateJSX(analysisResult: AnalysisResult): string {
    const { elements, colors } = analysisResult

    const sortedElements = [...elements].sort((a, b) => {
      if (Math.abs(a.y - b.y) < 50) return a.x - b.x
      return a.y - b.y
    })

    const headerElements = sortedElements.filter(el => el.type === "header" || (el.y < 100 && el.width > 300))
    const footerElements = sortedElements.filter(el => el.type === "footer" || (el.y > 500 && el.width > 300))
    const mainElements = sortedElements.filter(el => 
      !headerElements.includes(el) && !footerElements.includes(el)
    )

    let jsx = '    <div className="min-h-screen bg-white">\n'

    // Generate header
    if (headerElements.length > 0) {
      jsx += this.generateHeaderJSX(headerElements)
    }

    // Generate main content
    jsx += '      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">\n'
    jsx += this.generateMainContentJSX(mainElements, colors)
    jsx += '      </main>\n'

    // Generate footer
    if (footerElements.length > 0) {
      jsx += this.generateFooterJSX(footerElements)
    }

    jsx += '    </div>'

    return jsx
  }

  private generateHeaderJSX(elements: DetectedElement[]): string {
    const textElements = elements.filter(el => el.type === "text" || el.label)
    const brandElement = textElements.sort((a, b) => a.x - b.x)[0]
    const navElements = textElements.filter(el => el !== brandElement)

    let jsx = '      <header className="border-b border-gray-200 bg-white">\n'
    jsx += '        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">\n'
    jsx += '          <div className="flex justify-between items-center h-16">\n'

    if (brandElement) {
      const text = brandElement.label || brandElement.properties?.text || "Brand"
      jsx += `            <h1 className="text-xl font-bold text-gray-900">${text}</h1>\n`
    }

    if (navElements.length > 0) {
      jsx += '            <nav className="flex gap-6">\n'
      navElements.forEach(el => {
        const text = el.label || el.properties?.text || "Link"
        jsx += `              <button className="text-gray-700 hover:text-gray-900">${text}</button>\n`
      })
      jsx += '            </nav>\n'
    }

    jsx += '          </div>\n'
    jsx += '        </div>\n'
    jsx += '      </header>\n'

    return jsx
  }

  private generateMainContentJSX(elements: DetectedElement[], colors: AnalysisResult["colors"]): string {
    let jsx = ''

    const titleElements = elements.filter(el => el.type === "text" && el.height > 30)
    const buttons = elements.filter(el => el.type === "button")
    const inputs = elements.filter(el => el.type === "input")
    const textareas = elements.filter(el => el.type === "textarea")
    const checkboxes = elements.filter(el => el.type === "checkbox")
    const cards = elements.filter(el => el.type === "card" || el.type === "container")

    // Title
    if (titleElements.length > 0) {
      const title = titleElements[0]
      const text = title.label || title.properties?.text || "Welcome"
      jsx += '        <div className="text-center mb-8">\n'
      jsx += `          <h2 className="text-3xl font-bold text-gray-900 mb-4">${text}</h2>\n`
      jsx += '        </div>\n'
    }

    // Cards/Containers
    if (cards.length > 0) {
      const cols = Math.min(cards.length, 3)
      jsx += `        <div className="grid grid-cols-1 md:grid-cols-${cols} gap-6 mb-8">\n`
      cards.forEach(card => {
        const text = card.label || card.properties?.text || "Card Content"
        jsx += '          <div className="border-2 border-gray-300 rounded-lg p-6 h-32 flex items-center justify-center">\n'
        jsx += `            <p className="text-gray-500">${text}</p>\n`
        jsx += '          </div>\n'
      })
      jsx += '        </div>\n'
    }

    // Form elements
    if (inputs.length > 0 || textareas.length > 0 || checkboxes.length > 0) {
      jsx += '        <div className="max-w-md mx-auto space-y-4 mb-8">\n'
      
      inputs.forEach(input => {
        const placeholder = input.properties?.placeholder || input.label || "Enter text"
        jsx += `          <input type="text" placeholder="${placeholder}" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />\n`
      })

      textareas.forEach(textarea => {
        const placeholder = textarea.properties?.placeholder || textarea.label || "Enter text"
        jsx += `          <textarea placeholder="${placeholder}" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />\n`
      })

      checkboxes.forEach(checkbox => {
        const label = checkbox.label || checkbox.properties?.text || "Option"
        jsx += '          <div className="flex items-center gap-2">\n'
        jsx += '            <input type="checkbox" className="rounded border-gray-300" />\n'
        jsx += `            <label className="text-gray-700">${label}</label>\n`
        jsx += '          </div>\n'
      })

      jsx += '        </div>\n'
    }

    // Buttons
    if (buttons.length > 0) {
      jsx += '        <div className="flex flex-wrap gap-4 justify-center">\n'
      buttons.forEach(button => {
        const text = button.label || button.properties?.text || "Button"
        const variant = button.properties?.variant === "secondary" 
          ? "border border-gray-300 text-gray-700"
          : "bg-blue-600 text-white"
        jsx += `          <button className="px-4 py-2 rounded-md ${variant} hover:opacity-80">${text}</button>\n`
      })
      jsx += '        </div>\n'
    }

    return jsx
  }

  private generateFooterJSX(elements: DetectedElement[]): string {
    let jsx = '      <footer className="border-t border-gray-200 bg-white mt-auto">\n'
    jsx += '        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">\n'

    elements.forEach(el => {
      if (el.label || el.properties?.text) {
        const text = el.label || el.properties?.text
        jsx += `          <p className="text-gray-600">${text}</p>\n`
      }
    })

    jsx += '        </div>\n'
    jsx += '      </footer>\n'

    return jsx
  }

  private generateHTMLCode(analysisResult: AnalysisResult): string {
    const html = this.generateHTML(analysisResult)
    const css = this.generateCSS(analysisResult)

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Page</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
${css}
    </style>
</head>
<body>
${html}
</body>
</html>`
  }

  private generateHTML(analysisResult: AnalysisResult): string {
    const { elements } = analysisResult

    const sortedElements = [...elements].sort((a, b) => {
      if (Math.abs(a.y - b.y) < 50) return a.x - b.x
      return a.y - b.y
    })

    let html = '    <div class="min-h-screen bg-white">\n'

    sortedElements.forEach(element => {
      html += this.generateElementHTML(element)
    })

    html += '    </div>'

    return html
  }

  private generateElementHTML(element: DetectedElement): string {
    const text = element.label || element.properties?.text || ""

    switch (element.type) {
      case "button":
        return `        <button class="px-4 py-2 bg-blue-600 text-white rounded-md">${text || "Button"}</button>\n`
      case "input":
        return `        <input type="text" placeholder="${text || "Enter text"}" class="px-3 py-2 border rounded-md" />\n`
      case "textarea":
        return `        <textarea placeholder="${text || "Enter text"}" class="px-3 py-2 border rounded-md"></textarea>\n`
      case "checkbox":
        return `        <label><input type="checkbox" /> ${text || "Option"}</label>\n`
      case "text":
        return `        <p class="text-gray-700">${text || "Text"}</p>\n`
      default:
        return `        <div class="p-4 border rounded-lg">${text || "Container"}</div>\n`
    }
  }

  private generateCSS(analysisResult: AnalysisResult): string {
    const { colors } = analysisResult

    return `* {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: ${colors.text};
      background-color: ${colors.background};
    }

    .btn-primary {
      background-color: ${colors.primary};
      color: white;
    }

    .btn-secondary {
      background-color: ${colors.secondary};
      color: white;
    }`
  }
}

export const codeGenerator = new CodeGenerator({
  framework: "react",
  styling: "tailwind",
  typescript: true,
  responsive: true,
  accessibility: true,
  componentLibrary: "shadcn",
})