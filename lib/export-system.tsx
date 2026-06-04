import JSZip from 'jszip'

export interface ExportOptions {
  format: "react-project" | "html-bundle" | "next-app" | "vite-app" | "single-file"
  includeAssets: boolean
  includeTests: boolean
  includeDocs: boolean
  minify: boolean
  typescript: boolean
  styling: "tailwind" | "css" | "styled-components"
  componentLibrary?: "shadcn" | "mui" | "chakra" | "none"
}

export interface ProjectTemplate {
  id: string
  name: string
  description: string
  category: "landing" | "dashboard" | "ecommerce" | "blog" | "portfolio" | "saas"
  preview: string
  code: string
  framework: "react" | "html"
  features: string[]
  complexity: "simple" | "medium" | "complex"
}

export class ExportSystem {
  async exportProject(code: string, options: ExportOptions): Promise<Blob> {
    switch (options.format) {
      case "react-project":
        return this.exportReactProject(code, options)
      case "html-bundle":
        return this.exportHTMLBundle(code, options)
      case "next-app":
        return this.exportNextApp(code, options)
      case "vite-app":
        return this.exportViteApp(code, options)
      case "single-file":
        return this.exportSingleFile(code, options)
      default:
        throw new Error(`Unsupported export format: ${options.format}`)
    }
  }

  private async exportReactProject(code: string, options: ExportOptions): Promise<Blob> {
    const files = new Map<string, string>()

    // Package.json
    files.set(
      "package.json",
      JSON.stringify(
        {
          name: "sketch2app-export",
          version: "1.0.0",
          private: true,
          dependencies: {
            react: "^18.2.0",
            "react-dom": "^18.2.0",
            ...(options.typescript && {
              "@types/react": "^18.2.0",
              "@types/react-dom": "^18.2.0",
              typescript: "^5.0.0",
            }),
            ...(options.styling === "tailwind" && {
              tailwindcss: "^3.3.0",
              autoprefixer: "^10.4.0",
              postcss: "^8.4.0",
            }),
            ...(options.styling === "styled-components" && { "styled-components": "^6.0.0" }),
            ...(options.componentLibrary === "shadcn" && {
              "@radix-ui/react-accordion": "^1.1.0",
              "@radix-ui/react-alert-dialog": "^1.0.0",
              "class-variance-authority": "^0.7.0",
              clsx: "^2.0.0",
              "tailwind-merge": "^1.14.0",
            }),
          },
          devDependencies: {
            "@vitejs/plugin-react": "^4.0.0",
            vite: "^4.4.0",
            ...(options.includeTests && { vitest: "^0.34.0", "@testing-library/react": "^13.4.0" }),
          },
          scripts: {
            dev: "vite",
            build: "vite build",
            preview: "vite preview",
            ...(options.includeTests && { test: "vitest" }),
          },
        },
        null,
        2,
      ),
    )

    // Main component
    const extension = options.typescript ? "tsx" : "jsx"
    files.set(`src/App.${extension}`, code)

    // Index file
    files.set(
      `src/main.${extension}`,
      `
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.${extension}'
${options.styling === "tailwind" ? "import './index.css'" : ""}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,
    )

    // HTML template
    files.set(
      "index.html",
      `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sketch2App Export</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.${extension}"></script>
  </body>
</html>`,
    )

    // Vite config
    files.set(
      "vite.config.js",
      `
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})`,
    )

    // Tailwind config if needed
    if (options.styling === "tailwind") {
      files.set(
        "tailwind.config.js",
        `
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,
      )

      files.set(
        "postcss.config.js",
        `
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
      )

      files.set(
        "src/index.css",
        `
@tailwind base;
@tailwind components;
@tailwind utilities;`,
      )
    }

    // TypeScript config if needed
    if (options.typescript) {
      files.set(
        "tsconfig.json",
        JSON.stringify(
          {
            compilerOptions: {
              target: "ES2020",
              useDefineForClassFields: true,
              lib: ["ES2020", "DOM", "DOM.Iterable"],
              module: "ESNext",
              skipLibCheck: true,
              moduleResolution: "bundler",
              allowImportingTsExtensions: true,
              resolveJsonModule: true,
              isolatedModules: true,
              noEmit: true,
              jsx: "react-jsx",
              strict: true,
              noUnusedLocals: true,
              noUnusedParameters: true,
              noFallthroughCasesInSwitch: true,
              baseUrl: ".",
              paths: {
                "@/*": ["./src/*"],
              },
            },
            include: ["src"],
            references: [{ path: "./tsconfig.node.json" }],
          },
          null,
          2,
        ),
      )
    }

    // README
    if (options.includeDocs) {
      files.set(
        "README.md",
        `
# Sketch2App Export

This project was generated from a hand-drawn sketch using Sketch2App.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Build for production:
   \`\`\`bash
   npm run build
   \`\`\`

## Features

- ${options.typescript ? "TypeScript" : "JavaScript"} + React
- ${options.styling === "tailwind" ? "Tailwind CSS" : options.styling === "styled-components" ? "Styled Components" : "Plain CSS"}
${options.componentLibrary !== "none" ? `- ${options.componentLibrary} component library` : ""}
- Vite for fast development and building
${options.includeTests ? "- Vitest for testing" : ""}

## Project Structure

\`\`\`
src/
  App.${extension}     # Main component
  main.${extension}    # Entry point
${options.styling === "tailwind" ? "  index.css      # Tailwind styles" : ""}
\`\`\`
`,
      )
    }

    return this.createZipFromFiles(files)
  }

  private async exportHTMLBundle(code: string, options: ExportOptions): Promise<Blob> {
    const files = new Map<string, string>()

    // Convert React code to HTML if needed
    const htmlContent = code.includes("import") ? this.convertReactToHTML(code) : code

    files.set("index.html", htmlContent)

    if (options.styling === "tailwind") {
      files.set(
        "styles.css",
        `
/* Tailwind CSS - Production build would be minified */
@import url('https://cdn.tailwindcss.com');
`,
      )
    }

    // Add JavaScript if interactive features are detected
    if (code.includes("onClick") || code.includes("useState")) {
      files.set(
        "script.js",
        `
// Interactive features
document.addEventListener('DOMContentLoaded', function() {
  // Add event listeners and interactive functionality here
  console.log('Sketch2App export loaded');
});`,
      )
    }

    if (options.includeDocs) {
      files.set(
        "README.md",
        `
# HTML Export

This is a static HTML export from Sketch2App.

## Files

- \`index.html\` - Main HTML file
- \`styles.css\` - Stylesheet
- \`script.js\` - JavaScript functionality

## Deployment

You can deploy this to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
`,
      )
    }

    return this.createZipFromFiles(files)
  }

  private async exportNextApp(code: string, options: ExportOptions): Promise<Blob> {
    const files = new Map<string, string>()

    // Package.json for Next.js
    files.set(
      "package.json",
      JSON.stringify(
        {
          name: "sketch2app-nextjs-export",
          version: "0.1.0",
          private: true,
          scripts: {
            dev: "next dev",
            build: "next build",
            start: "next start",
            lint: "next lint",
          },
          dependencies: {
            next: "14.0.0",
            react: "^18",
            "react-dom": "^18",
            ...(options.typescript && {
              "@types/node": "^20",
              "@types/react": "^18",
              "@types/react-dom": "^18",
              typescript: "^5",
            }),
            ...(options.styling === "tailwind" && { tailwindcss: "^3.3.0", autoprefixer: "^10.0.1", postcss: "^8" }),
          },
          devDependencies: {
            eslint: "^8",
            "eslint-config-next": "14.0.0",
          },
        },
        null,
        2,
      ),
    )

    // Next.js app structure
    const extension = options.typescript ? "tsx" : "jsx"
    files.set(`app/page.${extension}`, code)
    files.set(
      `app/layout.${extension}`,
      `
import type { Metadata } from 'next'
${options.styling === "tailwind" ? "import './globals.css'" : ""}

export const metadata: Metadata = {
  title: 'Sketch2App Export',
  description: 'Generated by Sketch2App',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}`,
    )

    // Tailwind setup for Next.js
    if (options.styling === "tailwind") {
      files.set(
        "app/globals.css",
        `
@tailwind base;
@tailwind components;
@tailwind utilities;`,
      )

      files.set(
        "tailwind.config.js",
        `
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,
      )
    }

    // Next.js config
    files.set(
      "next.config.js",
      `
/** @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = nextConfig`,
    )

    return this.createZipFromFiles(files)
  }

  private async exportViteApp(code: string, options: ExportOptions): Promise<Blob> {
    // Similar to React project but with Vite-specific optimizations
    return this.exportReactProject(code, options)
  }

  private async exportSingleFile(code: string, options: ExportOptions): Promise<Blob> {
    let content: string

    if (options.format === "single-file" && code.includes("import")) {
      // Convert React to standalone HTML
      content = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sketch2App Export</title>
    ${options.styling === "tailwind" ? '<script src="https://cdn.tailwindcss.com"></script>' : ""}
    <style>
        body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; }
    </style>
</head>
<body>
    ${this.convertReactToHTML(code)}
</body>
</html>`
    } else {
      content = code
    }

    return new Blob([content], { type: "text/html" })
  }

  private convertReactToHTML(reactCode: string): string {
    // Simple React to HTML conversion
    return reactCode
      .replace(/import.*?;/g, "")
      .replace(/export default function.*?\{/, "")
      .replace(/\}$/, "")
      .replace(/return \(/, "")
      .replace(/\);?$/, "")
      .replace(/className=/g, "class=")
      .replace(/\{.*?\}/g, (match) => {
        if (match.includes("'") || match.includes('"')) {
          return match.replace(/[{}]/g, "")
        }
        return match
      })
      .trim()
  }

  private async createZipFromFiles(files: Map<string, string>): Promise<Blob> {
    const zip = new JSZip()

    // Add each file to the zip
    for (const [path, content] of files) {
      zip.file(path, content)
    }

    // Generate the zip file
    return await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' })
  }

  async generateShareableLink(code: string, metadata: any): Promise<string> {
    // In a real app, this would upload to a service and return a shareable URL
    const encoded = btoa(JSON.stringify({ code, metadata, timestamp: Date.now() }))
    return `https://sketch2app.dev/shared/${encoded}`
  }

  async saveTemplate(name: string, code: string, metadata: any): Promise<ProjectTemplate> {
    const template: ProjectTemplate = {
      id: `template-${Date.now()}`,
      name,
      description: metadata.description || "Custom template",
      category: metadata.category || "portfolio",
      preview: metadata.preview || "/placeholder.svg?height=200&width=300",
      code,
      framework: metadata.framework || "react",
      features: metadata.features || [],
      complexity: metadata.complexity || "medium",
    }

    // In a real app, this would save to a database
    localStorage.setItem(`template-${template.id}`, JSON.stringify(template))

    return template
  }

  async getTemplates(): Promise<ProjectTemplate[]> {
    // In a real app, this would fetch from a database
    const templates: ProjectTemplate[] = []

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith("template-")) {
        const template = JSON.parse(localStorage.getItem(key)!)
        templates.push(template)
      }
    }

    return templates
  }
}

export const exportSystem = new ExportSystem()
