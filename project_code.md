# Sketch2Code - Complete Project Source Code

## package.json

```json
{
  "name": "my-v0-project",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "build": "next build",
    "dev": "next dev",
    "lint": "next lint",
    "start": "next start"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.10.0",
    "@radix-ui/react-accordion": "1.2.2",
    "@radix-ui/react-alert-dialog": "1.1.4",
    "@radix-ui/react-aspect-ratio": "1.1.1",
    "@radix-ui/react-avatar": "1.1.2",
    "@radix-ui/react-checkbox": "1.1.3",
    "@radix-ui/react-collapsible": "1.1.2",
    "@radix-ui/react-context-menu": "2.2.4",
    "@radix-ui/react-dialog": "latest",
    "@radix-ui/react-dropdown-menu": "2.1.4",
    "@radix-ui/react-hover-card": "1.1.4",
    "@radix-ui/react-label": "latest",
    "@radix-ui/react-menubar": "1.1.4",
    "@radix-ui/react-navigation-menu": "1.2.3",
    "@radix-ui/react-popover": "1.1.4",
    "@radix-ui/react-progress": "latest",
    "@radix-ui/react-radio-group": "1.2.2",
    "@radix-ui/react-scroll-area": "1.2.2",
    "@radix-ui/react-select": "latest",
    "@radix-ui/react-separator": "latest",
    "@radix-ui/react-slider": "latest",
    "@radix-ui/react-slot": "1.1.1",
    "@radix-ui/react-switch": "latest",
    "@radix-ui/react-tabs": "latest",
    "@radix-ui/react-toast": "1.2.4",
    "@radix-ui/react-toggle": "1.1.1",
    "@radix-ui/react-toggle-group": "1.1.1",
    "@radix-ui/react-tooltip": "1.1.6",
    "@vercel/analytics": "1.3.1",
    "autoprefixer": "^10.4.20",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "1.0.4",
    "date-fns": "4.1.0",
    "embla-carousel-react": "8.5.1",
    "geist": "^1.3.1",
    "input-otp": "1.4.1",
    "jszip": "^3.10.1",
    "lucide-react": "^0.454.0",
    "next": "14.2.16",
    "next-themes": "^0.4.6",
    "react": "^18",
    "react-day-picker": "9.8.0",
    "react-dom": "^18",
    "react-hook-form": "^7.60.0",
    "react-resizable-panels": "^2.1.7",
    "recharts": "2.15.4",
    "sonner": "^1.7.4",
    "tailwind-merge": "^2.5.5",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^0.9.9",
    "zod": "3.25.67"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.9",
    "@types/node": "^22",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "postcss": "^8.5",
    "tailwindcss": "^4.1.9",
    "tw-animate-css": "1.3.3",
    "typescript": "^5"
  }
}

```

## tsconfig.json

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "target": "ES6",
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}

```

## app/globals.css

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  /* Updated design tokens to match the modern sketch-to-code platform aesthetic */
  --background: #ffffff;
  --foreground: #4b5563;
  --card: #f9fafb;
  --card-foreground: #4b5563;
  --popover: #ffffff;
  --popover-foreground: #4b5563;
  --primary: #0891b2;
  --primary-foreground: #ffffff;
  --secondary: #6366f1;
  --secondary-foreground: #ffffff;
  --muted: #f9fafb;
  --muted-foreground: #4b5563;
  --accent: #a6c0da;
  --accent-foreground: #ffffff;
  --destructive: #ea580c;
  --destructive-foreground: #ffffff;
  --border: #e5e7eb;
  --input: #ffffff;
  --ring: rgba(8, 145, 178, 0.5);
  --chart-1: #f97316;
  --chart-2: #0891b2;
  --chart-3: #6366f1;
  --chart-4: #ea580c;
  --chart-5: #4b5563;
  --radius: 0.5rem;
  --sidebar: #ffffff;
  --sidebar-foreground: #4b5563;
  --sidebar-primary: #f9fafb;
  --sidebar-primary-foreground: #4b5563;
  --sidebar-accent: #6366f1;
  --sidebar-accent-foreground: #ffffff;
  --sidebar-border: #e5e7eb;
  --sidebar-ring: rgba(8, 145, 178, 0.5);
}

.dark {
  --background: #0f172a;
  --foreground: #f1f5f9;
  --card: #1e293b;
  --card-foreground: #f1f5f9;
  --popover: #1e293b;
  --popover-foreground: #f1f5f9;
  --primary: #0891b2;
  --primary-foreground: #ffffff;
  --secondary: #6366f1;
  --secondary-foreground: #ffffff;
  --muted: #334155;
  --muted-foreground: #94a3b8;
  --accent: #6366f1;
  --accent-foreground: #ffffff;
  --destructive: #ea580c;
  --destructive-foreground: #ffffff;
  --border: #334155;
  --input: #1e293b;
  --ring: rgba(8, 145, 178, 0.5);
  --chart-1: #f97316;
  --chart-2: #0891b2;
  --chart-3: #6366f1;
  --chart-4: #ea580c;
  --chart-5: #94a3b8;
  --sidebar: #1e293b;
  --sidebar-foreground: #f1f5f9;
  --sidebar-primary: #334155;
  --sidebar-primary-foreground: #f1f5f9;
  --sidebar-accent: #6366f1;
  --sidebar-accent-foreground: #ffffff;
  --sidebar-border: #334155;
  --sidebar-ring: rgba(8, 145, 178, 0.5);
}

@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }
}

/* Added custom styles for the sketch2app platform */
.sketch-canvas {
  background-image: linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
}

.code-editor {
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
}

.processing-animation {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes slideInFromRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.slide-in-right {
  animation: slideInFromRight 0.3s ease-out;
}
```

## app/layout.tsx

```typescript
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sketch2Code',
  description: 'Turn Your Hand Drawn Sketches into Code',
  generator: 'Sketch2Code',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

```

## app/page.tsx

```typescript
"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { SketchCanvas } from "@/components/sketch-canvas"
import { CodeEditor } from "@/components/code-editor"
import { LivePreview } from "@/components/live-preview"
import { ToolsPanel } from "@/components/tools-panel"
import { ElementEditorToolbar } from "@/components/element-editor-toolbar"
import { generateReactFromDeepSeek } from "@/lib/deepseek-code-generator"
import { DeepSeekAnalyzer } from "@/lib/deepseek-analyzer"
import { callWithFallback } from "@/lib/api-fallback"

export type WebsiteNiche = 'auto' | 'ecommerce' | 'fashion' | 'jewelry' | 'electronics' | 'marketplace' | 'automotive' | 'books' | 'education' | 'food' | 'cafe' | 'bakery' | 'realestate' | 'architecture' | 'tech' | 'saas' | 'startup' | 'agency' | 'portfolio' | 'photography' | 'blog' | 'news' | 'fitness' | 'healthcare' | 'travel' | 'music' | 'gaming' | 'nonprofit' | 'wedding' | 'pets' | 'beauty' | 'sports' | 'general'

export default function SketchToCodePlatform() {
  const [activeTab, setActiveTab] = useState<"upload" | "canvas" | "code" | "preview">("upload")
  const [sketchImage, setSketchImage] = useState<string | null>(null)
  const [generatedCode, setGeneratedCode] = useState<string>("")
  const [codeType, setCodeType] = useState<"react" | "html">("react")
  const [isProcessing, setIsProcessing] = useState(false)
  const [detectedElements, setDetectedElements] = useState<any[]>([])
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null)
  const [selectedNiche, setSelectedNiche] = useState<WebsiteNiche>('auto')

  // Get selected element
  const selectedElement = detectedElements.find(el => el.id === selectedElementId) || null

  // Element editing handlers
  const handleElementUpdate = useCallback((elementId: string, updates: any) => {
    setDetectedElements(prev =>
      prev.map(el => el.id === elementId ? { ...el, ...updates } : el)
    )
  }, [])

  const handleElementDelete = useCallback((elementId: string) => {
    setDetectedElements(prev => prev.filter(el => el.id !== elementId))
    setSelectedElementId(null)
  }, [])

  const handleElementAdd = useCallback((element: any) => {
    setDetectedElements(prev => [...prev, element])
    setSelectedElementId(element.id)
  }, [])

  // Handle niche theme application from Live Preview
  const handleApplyNiche = useCallback((niche: WebsiteNiche) => {
    if (detectedElements.length === 0) return
    console.log('[Apply Theme] Applying niche:', niche, 'to', detectedElements.length, 'elements')
    const deepseekResult = {
      elements: detectedElements.map((el: any, idx: number) => ({
        id: el.id || `el-${idx}`,
        type: el.type,
        label: el.label || '',
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        confidence: el.confidence || 0.8,
        properties: el.properties || {}
      })),
      layout: { type: 'flex' as const },
      colors: { primary: '#3b82f6', secondary: '#6366f1', background: '#ffffff', text: '#1e293b' },
      suggestions: []
    }
    const themedCode = generateReactFromDeepSeek(deepseekResult, niche)
    setGeneratedCode(themedCode)
  }, [detectedElements])

  const handleTypeChange = useCallback((elementId: string, newType: string) => {
    handleElementUpdate(elementId, { type: newType })
  }, [handleElementUpdate])

  const handleLabelChange = useCallback((elementId: string, newLabel: string) => {
    handleElementUpdate(elementId, { label: newLabel })
  }, [handleElementUpdate])

  // Regenerate code when elements change (called manually) - uses AI to understand element structure
  const regenerateCode = useCallback(async () => {
    if (detectedElements.length === 0) {
      console.log('[Apply Changes] No elements to generate from')
      return
    }

    console.log('[Apply Changes] Regenerating code from', detectedElements.length, 'elements')

    // IMMEDIATELY switch to code tab and show loading state
    setActiveTab('code')
    setIsProcessing(true)
    setGeneratedCode(`// ⏳ Generating your ${detectedElements.length} elements...
// Please wait while AI creates your website...

export default function GeneratedComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-xl font-medium text-slate-600">Generating your website...</p>
        <p className="text-sm text-slate-400 mt-2">This may take 10-20 seconds</p>
      </div>
    </div>
  );
}`)

    // Collect all text from elements for niche detection
    const allText = detectedElements.map(el => el.label || '').join(' ')

    // Detect niche from element labels - check specific brands FIRST
    const detectNiche = (text: string): string => {
      const lower = text.toLowerCase()

      // Check for EXACT brand names first (highest priority)
      if (lower.includes('autoaura') || lower.includes('auto aura')) return 'automotive'
      if (lower.includes('bookyfy') || lower.includes('booky fy') || lower.includes('bookify')) return 'books'
      if (lower.includes('tastebud') || lower.includes('taste bud')) return 'food'
      if (lower.includes('homefinder') || lower.includes('realtypro')) return 'realestate'
      if (lower.includes('techstack') || lower.includes('codebase')) return 'tech'

      // Fall back to keyword matching
      if (/\b(book|read|author|library|novel|chapter)\b/.test(lower)) return 'books'
      if (/\b(car|auto|vehicle|drive|motor|sedan|suv)\b/.test(lower)) return 'automotive'
      
      // Strict restaurant check (removed generic words like menu, hours, location)
      if (/\b(food|taste|restaurant|chef|dining|kitchen|cuisine|reservation)\b/.test(lower)) return 'food'
      
      // Generic words that might mean restaurant ONLY if the sketch is extremely barebones ("LOGO" and "MENU" only)
      if (lower.includes('logo') && lower.includes('menu') && !/\b(studio|project|team|about|tech|company|services)\b/.test(lower) && lower.length < 50) return 'restaurant_no_name'
      
      if (/\b(property|home|house|estate|apartment|realty)\b/.test(lower)) return 'realestate'
      if (/\b(tech|saas|api|developer|code|software)\b/.test(lower)) return 'tech'
      return 'general'
    }

    // Use user-selected niche if not 'auto', otherwise auto-detect
    const niche = selectedNiche !== 'auto' ? selectedNiche : detectNiche(allText)
    const brandName = allText.split(' ')[0] || 'Brand' // Extract first word as brand name
    console.log('[Apply Changes] Niche:', niche, (selectedNiche !== 'auto' ? '(USER SELECTED)' : '(auto-detected)'), '| Brand:', brandName)

    // ONLY use Direct Vision-to-Code if the niche is strictly 'general' or 'auto' (no specialized niche detected)
    if (niche === 'general' || niche === 'auto') {
      console.log('[Apply Changes] No specialized niche found. Using Direct Vision-to-Code.')

      // Get the image data from the canvas or sketch
      let imageBase64 = ""

      // Attempt to capture the container as an image if it exists
      const container = document.querySelector('.sketch-canvas .relative.mx-auto') as HTMLElement
      if (container) {
        try {
          // Use a simple canvas capture of the visible areas
          const canvas = document.createElement('canvas')
          const img = container.querySelector('img')
          if (img) {
            canvas.width = img.naturalWidth || img.width
            canvas.height = img.naturalHeight || img.height
            const ctx = canvas.getContext('2d')
            if (ctx) {
              ctx.drawImage(img, 0, 0)

              // Draw annotations/elements if they exist to give AI context of current edits
              detectedElements.forEach(el => {
                ctx.strokeStyle = '#3b82f6'
                ctx.lineWidth = 2
                ctx.strokeRect(el.x, el.y, el.width, el.height)
                ctx.fillStyle = '#3b82f6'
                ctx.font = '12px sans-serif'
                ctx.fillText(el.label || el.type, el.x, el.y - 5)
              })

              imageBase64 = canvas.toDataURL('image/png').split(',')[1]
            }
          }
        } catch (e) {
          console.error('[Apply Changes] Failed to capture canvas image:', e)
        }
      }

      if (imageBase64) {
        try {
          const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ''
          const deepseekAnalyzer = new DeepSeekAnalyzer(apiKey)
          // EXPLICITLY pass the niche to ensure the AI knows what it's building
          const visionResult = await deepseekAnalyzer.generateCodeWithVision(imageBase64, niche as string)
          setGeneratedCode(visionResult.content)
          setIsProcessing(false)
          return // Exit early as we've generated code via vision
        } catch (error) {
          console.error('[Apply Changes] Direct vision generation failed, falling back to elements:', error)
        }
      }
    }

    // Count elements by type for exact matching
    const cardCount = detectedElements.filter(el => el.type === 'card').length
    const hasHero = detectedElements.some(el => el.type === 'hero' || el.label?.toLowerCase().includes('hero') || el.label?.toLowerCase().includes('welcome'))
    const hasNavbar = detectedElements.some(el => el.type === 'navbar' || el.type === 'nav' || el.type === 'header')

    // Create a description of elements for AI
    const elementDescription = detectedElements.map(el =>
      `- ${el.type.toUpperCase()}: "${el.label}" at position (${Math.round(el.x)}, ${Math.round(el.y)}) size ${Math.round(el.width)}x${Math.round(el.height)}`
    ).join('\n')

    // Niche-specific styling instructions - DETAILED to match sketch upload quality
    const nicheStyles: Record<string, string> = {
      books: `**BOOKS/LITERARY THEME** - Make it look like a premium bookstore!

EXACT COLOR PALETTE (MUST USE):
- Background: bg-amber-50 or bg-orange-50 (warm cream, NOT white or gray)
- Header: bg-white with thin border-b border-amber-200
- Accent color: amber-600 or orange-600 for buttons and links
- Text: stone-900 for headings, stone-600 for body

HEADER DESIGN:
- Logo in amber-800 font-bold text-2xl
- Nav links: Browse, Bestsellers, New Releases (stone-600 text)
- Search bar with rounded-full border-amber-300 and 🔍 icon placeholder
- Cart button: bg-amber-600 text-white rounded-full

HERO SECTION:
- Left side: Small badge "📚 THIS WEEK'S PICK" in amber-600 text
- Main headline: text-5xl font-bold stone-900 "Welcome to BookyFy" (or user's title)
- Subtext: stone-600 "Curated collections for every mood and moment"
- CTA button: bg-amber-700 hover:bg-amber-800 text-white rounded-full px-8 py-3 "Start Reading →"
- Right side: 3 tilted book cover placeholders (aspect-[2/3] bg-gradient-to-br from-amber-200 to-orange-300 rounded-lg shadow-lg) with rotation transforms

FEATURED BOOKS SECTION:
- Section title: "Featured Books" text-3xl font-bold stone-900
- Filter tabs: All, Fiction, Non-Fiction (pills with amber-100 bg active state)
- Book cards in grid grid-cols-2 md:grid-cols-4 gap-6
- Each book card: aspect-[2/3] rounded-lg with gradient bg, "BESTSELLER" or "NEW" badges, shadow-lg

BOOK CARD DESIGN:
- Cover: Gradient from-amber-200 to-orange-200 (or from-stone-200 to-amber-100)
- Badge position: absolute top-2 right-2 bg-amber-600 text-white text-xs px-2 py-1 rounded
- Book title: font-medium stone-900
- "by Author Name" in stone-500 text-sm
- Star rating: ⭐⭐⭐⭐⭐ in amber-500
- Price: font-bold stone-900

FOOTER:
- bg-stone-900 text-white py-12
- Logo in font-serif
- "© 2024 BookyFy. Happy Reading! 📚"`,

      automotive: `**AUTOMOTIVE/CAR SHOWROOM** - Dark, premium, luxury feel!

EXACT COLOR PALETTE:
- Background: bg-black or bg-zinc-950 (pure dark)
- Header: bg-black/90 backdrop-blur-lg with border-b border-zinc-800
- Accent: red-600 for buttons and highlights
- Text: text-white for headings, text-zinc-400 for body

HEADER DESIGN:
- Logo: text-2xl font-black tracking-tighter text-white
- Nav links: UPPERCASE, tracking-wider, text-zinc-400 hover:text-white
- CTA button: bg-red-600 hover:bg-red-700 text-white uppercase tracking-wider

HERO SECTION:
- Full height min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900
- Small red badge: "THE NEW 2024 LINEUP"
- Massive headline: text-7xl md:text-8xl font-black tracking-tighter
- Subtext: text-xl text-zinc-400
- Dual CTAs: "Explore Models" (bg-red-600) and "Book Test Drive" (border border-white)
- "Scroll to explore" text at bottom with down arrow

VEHICLE SHOWCASE:
- Large alternating image/text layouts (NOT small cards)
- Vehicle image: aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg
- Specs grid: 3 columns with Horsepower (450), 0-60 mph (3.2s), Top Speed (180)
- Price: text-3xl font-black with "Configure →" button

FOOTER:
- bg-black border-t border-zinc-800
- Uppercase links with tracking-widest
- Minimal, dark aesthetic`,

      food: `**HIGH-FIDELITY RESTAURANT/FOOD** - Premium, multi-section, modern restaurant design!

EXACT COLOR PALETTE:
- Background: bg-gray-50
- Navbar: bg-white shadow-sm (sticky)
- Accent: indigo-600
- Text: text-gray-900 (headings), text-gray-500 (body)

LAYOUT SECTIONS (MANDATORY):
1. **NAVBAR**: Logo (bold indigo), Nav links (Home, Menu, Contact), ☰ Mobile menu
2. **SEARCH**: Full-width search bar with "Search food..." placeholder and 🔍 icon
3. **HERO**: 2-column layout. Left: Headline "Delicious Food, Delivered Fresh" + Subtext + dual buttons (View Menu, Learn More). Right: 2 staggered image placeholders (rounded-3xl).
4. **HOURS & LOCATION**: 2-column grid. Left: Indigo-50 box with "⏰ Hours" and daily schedule. Right: Bordered box with "📍 Location" and "View on Maps" button.
5. **MENU PREVIEW**: Centered section "Our Favorites". List items with item name (bold) and price (bold indigo) in the same row, followed by gray description.
6. **CONTACT/ABOUT**: 2-column grid. Left: Contact form. Right: Large ambiance photo placeholder.
7. **FOOTER**: Logo + Copyright + Social icons.

TYPOGRAPHY:
- Headings: text-5xl font-extrabold
- Section Titles: text-3xl font-bold
- Subheadings: text-xl font-bold`,

      realestate: `**PROPERTY LISTINGS** - Clean, professional, trustworthy!

EXACT COLOR PALETTE:
- Background: bg-slate-50
- Header: bg-white with shadow-sm
- Accent: emerald-600 for buttons and badges
- Text: slate-900 for headings, slate-600 for body

HEADER DESIGN:
- Logo: text-2xl font-bold text-emerald-700
- Nav links: About, Listings, Agents, Contact (slate-600)
- CTA: bg-emerald-600 text-white rounded-lg

HERO SECTION:
- Large search bar section with bg-gradient-to-r from-emerald-50 to-slate-50
- Headline: "Find Your Dream Home" text-5xl font-bold
- Search filters row: Location, Price Range, Property Type dropdowns
- Big search button: bg-emerald-600 text-white

PROPERTY CARDS:
- grid grid-cols-1 md:grid-cols-3 gap-6
- Each card: bg-white rounded-xl shadow-lg overflow-hidden
- Image placeholder: aspect-video bg-slate-200
- "FOR SALE" badge: absolute top-4 left-4 bg-emerald-600 text-white text-xs px-3 py-1
- Price: text-2xl font-bold text-emerald-700
- Specs row: 🛏 3 beds | 🚿 2 baths | 📐 1,500 sqft
- "Schedule Viewing" button

FOOTER:
- bg-slate-900 text-white
- "500+ Happy Homeowners"`,

      tech: `**SAAS/TECH** - Minimal, clean, modern!

EXACT COLOR PALETTE:
- Background: pure bg-white
- Header: bg-white with border-b border-gray-100
- Accent: gray-900 for primary buttons, subtle colors
- Text: gray-900 for headings, gray-600 for body

HEADER DESIGN:
- Logo: text-xl font-bold text-gray-900 with green dot "●" indicator
- Nav links: Features, Pricing, Docs (gray-600)
- CTAs: "Sign In" (text only) + "Get Started" (bg-gray-900 text-white rounded-full)

HERO SECTION:
- "Now in Public Beta" badge: border border-gray-200 px-3 py-1 rounded-full text-sm
- Headline: text-5xl font-bold text-gray-900 with one word in gradient
- Subtext: text-xl text-gray-600
- CTA buttons: "Start Free" (bg-gray-900) + "View Demo" (border border-gray-200)
- Trusted by logos row: TechCorp, StartupX, CloudFlow (gray text logos)

FEATURES GRID:
- grid grid-cols-1 md:grid-cols-3 gap-8
- Each feature: 
  - Emoji icon: ⚡ 🔒 🔗 📊 🚀 ✨ in size 2xl
  - Title: text-lg font-semibold
  - Description: text-gray-600

PRICING TABLE:
- 3 tiers: Free ($0), Pro ($29/mo), Enterprise (Custom)
- Middle tier: border-2 border-gray-900 with "POPULAR" badge
- Feature lists with ✓ checkmarks

FOOTER:
- bg-gray-50 border-t border-gray-100
- Minimal: Logo + © 2024 + Social links`,

      general: `**MODERN GRADIENT** - Premium, polished, impressive!

EXACT COLOR PALETTE:
- Background: bg-gradient-to-br from-indigo-50 via-white to-purple-50
- Header: bg-white/80 backdrop-blur-lg
- Accent: indigo-600 to purple-600 gradients
- Text: gray-900 for headings, gray-600 for body

HEADER:
- Logo with gradient text: bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600
- Sticky with backdrop-blur-lg

HERO:
- Centered content with gradient headline
- Floating blob decorations: absolute rounded-full bg-purple-400 opacity-20 blur-3xl
- CTA button: bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg

FEATURES:
- Cards with bg-white/80 backdrop-blur border border-gray-100
- Hover effect: hover:-translate-y-1 hover:shadow-xl

STATS:
- "10,000+ Users" | "99.9% Uptime" | "24/7 Support"

FOOTER:
- 4-column layout
- Gradient logo`
    }

    // Build a prompt that FORCES the AI to use niche-specific styling
    const nicheCodeExamples: Record<string, string> = {
      books: `
MANDATORY CODE PATTERNS FOR BOOKS THEME:
- Container: <div className="min-h-screen bg-amber-50">
- Header: <header className="bg-white border-b border-amber-200">
- Logo: <span className="text-2xl font-bold text-amber-800">
- Button: <button className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-6 py-2">
- Hero bg: className="bg-gradient-to-br from-orange-50 to-amber-100"
- Book covers: className="aspect-[2/3] bg-gradient-to-br from-amber-200 to-orange-300 rounded-lg shadow-lg"
- Badge: className="bg-amber-600 text-white text-xs px-2 py-1 rounded"
- Section title: className="text-3xl font-bold text-stone-900"

DO NOT USE: indigo, purple, violet, blue, cyan, teal - THESE ARE FORBIDDEN FOR BOOKS THEME!
`,
      automotive: `
MANDATORY CODE PATTERNS FOR AUTOMOTIVE THEME:
- Container: <div className="min-h-screen bg-black text-white">
- Header: <header className="bg-black/90 backdrop-blur-lg border-b border-zinc-800">
- Logo: <span className="text-2xl font-black tracking-tighter text-white">
- Button: <button className="bg-red-600 hover:bg-red-700 text-white uppercase tracking-wider px-6 py-2">
- Hero: className="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900"
- Headline: className="text-7xl md:text-8xl font-black tracking-tighter"

DO NOT USE: pink, purple, any light colors - PURE DARK THEME ONLY!
`,
      food: `
MANDATORY CODE PATTERNS FOR RESTAURANT THEME:
- Container: <div className="min-h-screen bg-gray-50">
- Navbar: <header className="bg-white shadow-sm sticky top-0">
- Logo: <h1 className="text-xl font-bold text-indigo-600">
- HERO Grid: <section className="grid md:grid-cols-2 gap-12 items-center">
- Hours Box: <div className="bg-indigo-50 p-8 rounded-3xl">
- Menu Item Row: <div className="flex justify-between items-center mb-1"> (Name on left, Price on right)
- Footer: <footer className="bg-white border-t border-gray-100">

DO NOT USE: orange, FoodHub name, neutral-900 hero backgrounds - USE THE MODERN INDIGO STYLE!
`,
      realestate: `
MANDATORY CODE PATTERNS FOR REAL ESTATE THEME:
- Container: <div className="min-h-screen bg-slate-50">
- Header: <header className="bg-white shadow-sm">
- Logo: <span className="text-2xl font-bold text-emerald-700">
- Button: <button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-6 py-2">
- Property card: <div className="bg-white rounded-xl shadow-lg overflow-hidden">
- Price: <span className="text-2xl font-bold text-emerald-700">

DO NOT USE: purple, pink - PROFESSIONAL GREEN THEME!
`,
      tech: `
MANDATORY CODE PATTERNS FOR SAAS THEME:
- Container: <div className="min-h-screen bg-white">
- Header: <header className="bg-white border-b border-gray-100">
- Logo: <span className="text-xl font-bold text-gray-900">
- Primary button: <button className="bg-gray-900 text-white rounded-full px-6 py-2">
- Secondary button: <button className="border border-gray-200 rounded-full px-6 py-2">
- Feature cards: <div className="bg-white border border-gray-100 rounded-xl p-6">

MINIMAL AND CLEAN - NO GRADIENTS IN MAIN CONTENT!
`,
      general: `Use a modern gradient theme with indigo/purple accents.`
    }

    // Build niche-specific content to hydrate elements
    const nicheHydration: Record<string, { navLinks: string, heroHeadline: string, heroSubtext: string, cardContent: string }> = {
      books: {
        navLinks: 'Browse, Bestsellers, New Releases, Authors, My Library',
        heroHeadline: 'Discover New Worlds',
        heroSubtext: 'Curated collections for every mood and moment. Join millions of book lovers worldwide.',
        cardContent: `Each card must show:
- Book cover placeholder (aspect-[2/3] with gradient)
- "BESTSELLER" or "NEW" badge in top-right
- Book title in font-medium
- "by Author Name" in text-sm text-stone-500
- Star rating: ⭐⭐⭐⭐⭐ 
- Price: $19.99`
      },
      automotive: {
        navLinks: 'Models, Build & Price, Test Drive, Financing, Service',
        heroHeadline: 'Drive Your Dream',
        heroSubtext: 'Experience pure driving excellence. Power meets precision.',
        cardContent: `Each card must show:
- Vehicle image placeholder (aspect-video with dark gradient)
- Model name in text-2xl font-bold
- Spec row: 450 HP | 3.2s 0-60 | 180 mph
- Price: Starting at $65,000
- "Configure →" button in red`
      },
      food: {
        navLinks: 'Menu, Reservations, Locations, Catering, Gift Cards',
        heroHeadline: 'Savor Every Moment',
        heroSubtext: 'Fine dining reimagined. Experience culinary excellence. Est. 2024.',
        cardContent: `Each card must show:
- Menu item as list row (NOT a card box)
- Dish name on left, price on right ($28)
- Italic description underneath
- "Chef's Pick" or "Popular" badge if applicable`
      },
      realestate: {
        navLinks: 'Buy, Rent, Sell, Agents, Mortgage Calculator',
        heroHeadline: 'Find Your Dream Home',
        heroSubtext: '500+ verified properties. Trusted by 10,000+ happy families.',
        cardContent: `Each card must show:
- Property image placeholder (aspect-video)
- "FOR SALE" badge in emerald
- Price: $450,000
- Specs: 🛏 3 beds | 🚿 2 baths | 📐 1,500 sqft
- "Schedule Viewing" button`
      },
      tech: {
        navLinks: 'Features, Pricing, Docs, Blog, Sign In',
        heroHeadline: 'Build Faster. Ship Smarter.',
        heroSubtext: 'The modern platform trusted by 10,000+ developers. Now in public beta.',
        cardContent: `Each card must show:
- Large emoji icon (⚡🔒🔗📊🚀)
- Feature title in font-semibold
- Short description in text-gray-600`
      },
      general: {
        navLinks: 'Features, Pricing, About, Contact',
        heroHeadline: 'Welcome to the Future',
        heroSubtext: 'The modern solution for modern problems.',
        cardContent: 'feature cards with icons, titles, and descriptions'
      }
    }

    const hydration = nicheHydration[niche] || nicheHydration.general

    const prompt = `You are performing a NICHE-SYNC ANALYSIS for a ${niche.toUpperCase()} website.

## STEP 1: IDENTIFY BRAND INTENT
Brand Name: "${allText}" → Detected Niche: ${niche.toUpperCase()}


## STEP 2: USER'S MANUAL ELEMENTS ⚠️ PRESERVE EXACT LABELS!
${elementDescription}

## STEP 3: UNDERSTANDING ELEMENT FORMAT
Each element is listed as: TYPE: "LABEL"
- TYPE tells you WHAT to create (navbar, hero, card, button)
- LABEL tells you the TEXT CONTENT to display

Example: BUTTON: "TasteBud" → Create a logo/brand text that says "TasteBud" (NOT "Button TasteBud")
Example: HERO: "Discover Local Flavors" → Create heading that says "Discover Local Flavors"

## STEP 4: PRESERVATION RULES

⚠️ THE USER TYPED SPECIFIC LABELS - USE THEM EXACTLY!
- The LABEL is the visible text, NOT the type
- DON'T combine type + label (wrong: "Navbar TasteBud", right: "TasteBud")

### For NAVBAR elements:
- Find the element with brand name label (like "TasteBud", "AutoAura", "BookyFy")
- Display ONLY the label text as the logo (just "TasteBud", not "Navbar TasteBud")
- USE THE USER'S NAV LINKS exactly as labeled (Menu, Deals, Locations)
- Only add search bar for aesthetic, not to replace user's content
- Brand/logo goes LEFT, user's nav links go RIGHT
- Style with niche colors but keep user's text

### For HERO/HEADING elements:
- ⚠️ USE THE USER'S HEADLINE AND DESCRIPTION FROM STEP 2!
- ⚠️ LAYOUT MUST BE: flex + flex-col + items-center + justify-center + text-center
- WRAP all hero content in a single div with flex-col!
- Example structure:
  <section className="min-h-screen flex items-center justify-center">
    <div className="text-center"> <!-- Single container for vertical stacking -->
      <h1>Headline</h1>
      <p>Subtext</p>
      <div>Buttons</div>
    </div>
  </section>
- Use user's description text, NOT "Lorem ipsum"
- Add visual elements below text (cars: subtle gradient/overlay, books: book covers)
- Use plenty of vertical padding (py-20 minimum)

### For CARD elements:
⚠️ CRITICAL: User added EXACTLY ${cardCount} cards. Generate EXACTLY ${cardCount} cards - NO MORE, NO LESS!
- If cards have generic labels like "Card 1", "Card 2" → THEN fill with niche content
- If cards have specific labels → PRESERVE the user's labels
- DO NOT leave cards empty or generic!
- Fill each card with: ${hydration.cardContent}
- Add visual badges, prices, ratings as appropriate
- Use grid-cols-${cardCount} for the card grid (or grid-cols-3 max)
- Add gap-6 or gap-8 between cards for breathing room
- Use semantic article or div with proper structure

### For BUTTON elements:
- Style with niche colors (books: amber, automotive: red, food: orange, realestate: emerald, tech: gray-900)
- Add hover states and proper padding

## STEP 5: MANDATORY STYLING
${nicheStyles[niche] || nicheStyles.general}

## STEP 6: MANDATORY CODE PATTERNS
${nicheCodeExamples[niche] || nicheCodeExamples.general}

## STEP 7: VISUAL POLISH (Make it Premium!)
1. HERO MUST have a CTA button (e.g., "Order Now", "Get Started", "Explore")
2. Add hover transitions: transition-all duration-300 on interactive elements
3. Add subtle shadows: shadow-lg on cards, shadow-sm on navbar
4. Use gradient backgrounds for hero (not solid black)
5. Add hover:scale-105 or hover:-translate-y-1 on cards
6. Include at least one accent-colored CTA button in hero

## STEP 8: TECHNICAL REQUIREMENTS
1. Use semantic HTML: <header>, <nav>, <main>, <section>, <article>, <footer>
2. Follow 8px grid spacing (p-2, p-4, p-6, p-8, gap-4, gap-6, gap-8)
3. Add refined shadows: shadow-sm, shadow-lg, shadow-xl
4. High-fidelity typography: proper font sizes, weights, tracking
5. Component name: export default function GeneratedComponent()
6. Return ONLY valid JSX code, no markdown or explanations

## FORBIDDEN:
- Displaying "Navbar TasteBud" instead of just "TasteBud"
- Empty cards or generic "Card 1, Card 2" text
- Wrong color schemes (no purple for books, no light colors for automotive)
- Inline SVG data URIs in className
- Quotes inside className strings

Generate the complete, production-ready code:`

    try {
      const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ''
      console.log('[Apply Changes] API Key present:', !!apiKey, 'Key prefix:', apiKey.substring(0, 15))

      const result = await callWithFallback({
        messages: [{ role: 'user', content: prompt }],
        maxTokens: 8000,
        temperature: 0.3,
        apiKey
      })

      console.log('[Apply Changes] Success with model:', result.model)
      let code = result.content
      console.log('[Apply Changes] Raw code content length:', code.length)

      // Clean up code - remove markdown, prefixes, and any text before actual code
      code = code
        .replace(/```jsx\n?/g, '')
        .replace(/```javascript\n?/g, '')
        .replace(/```tsx\n?/g, '')
        .replace(/```typescript\n?/g, '')
        .replace(/```\n?/g, '')
        .trim()

      // Remove any leading colon or text before the actual code
      // This handles cases where AI outputs ":export default" or "Here's the code:\nexport"
      if (code.startsWith(':')) {
        code = code.substring(1).trim()
      }

      // Find where the actual code starts (import, export, const, function, etc.)
      const codeStartPatterns = [
        /^import\s/m,
        /^export\s/m,
        /^const\s/m,
        /^function\s/m,
        /^"use client"/m,
        /^'use client'/m
      ]

      for (const pattern of codeStartPatterns) {
        const match = code.match(pattern)
        if (match && match.index !== undefined && match.index > 0) {
          // There's text before the actual code, remove it
          code = code.substring(match.index)
          break
        }
      }

      // Final trim
      code = code.trim()

      console.log('[Apply Changes] Final code length after cleanup:', code.length)

      // If still empty after cleanup, provide a fallback
      if (!code || code.length < 50) {
        console.error('[Apply Changes] Code too short after cleanup, using fallback')
        throw new Error('Generated code too short or empty')
      }

      setGeneratedCode(code)
      setIsProcessing(false)
    } catch (error) {
      console.error('[Apply Changes] AI generation failed:', error)

      // ROBUST FALLBACK: Use generateReactFromDeepSeek which handles dynamic templates
      console.log('[Apply Changes] Using fallback template generator with niche:', niche)

      // Convert detected elements to DeepSeekAnalysisResult format
      const deepseekResult = {
        elements: detectedElements.map((el, idx) => ({
          id: el.id || `el-${idx}`,
          type: el.type,
          label: el.label || '',
          x: el.x,
          y: el.y,
          width: el.width,
          height: el.height,
          confidence: el.confidence || 0.8,
          properties: el.properties || {}
        })),
        layout: { type: 'flex' as const, width: 1000, height: 800 },
        colors: { primary: '#3b82f6', secondary: '#6366f1', background: '#ffffff', text: '#1e293b' },
        suggestions: []
      }

      // Use dynamic template when user selected a niche, otherwise auto-detect
      const nicheOverride = selectedNiche !== 'auto' ? selectedNiche : undefined
      const fallbackCode = generateReactFromDeepSeek(deepseekResult, nicheOverride)

      console.log('[Apply Changes] Fallback code generated, length:', fallbackCode.length)
      setGeneratedCode(fallbackCode)
      setIsProcessing(false)
    }
  }, [detectedElements, setActiveTab, selectedNiche])

  // Clear all elements
  const clearAllElements = useCallback(() => {
    setDetectedElements([])
    setSelectedElementId(null)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} codeType={codeType} setCodeType={setCodeType} />

        <main className="flex-1 flex">
          {/* Main Canvas/Editor Area */}
          <div className="flex-1 flex flex-col">
            {activeTab === "upload" && (
              <SketchCanvas
                sketchImage={sketchImage}
                setSketchImage={setSketchImage}
                setActiveTab={setActiveTab}
                setIsProcessing={setIsProcessing}
                setDetectedElements={setDetectedElements}
                setGeneratedCode={setGeneratedCode}
                selectedNiche={selectedNiche}
                onNicheChange={setSelectedNiche}
              />
            )}

            {activeTab === "canvas" && (
              <SketchCanvas
                sketchImage={sketchImage}
                setSketchImage={setSketchImage}
                setActiveTab={setActiveTab}
                setIsProcessing={setIsProcessing}
                setDetectedElements={setDetectedElements}
                setGeneratedCode={setGeneratedCode}
                showAnnotations={true}
                detectedElements={detectedElements}
                onElementUpdate={handleElementUpdate}
                onElementDelete={handleElementDelete}
                onElementAdd={handleElementAdd}
                selectedElementId={selectedElementId}
                onElementSelect={setSelectedElementId}
                onRegenerateCode={regenerateCode}
                onClearAllElements={clearAllElements}
                selectedNiche={selectedNiche}
                onNicheChange={setSelectedNiche}
              />
            )}

            {activeTab === "code" && (
              <CodeEditor
                code={generatedCode}
                setCode={setGeneratedCode}
                codeType={codeType}
                isProcessing={isProcessing}
              />
            )}

            {activeTab === "preview" && <LivePreview code={generatedCode} codeType={codeType} onApplyNiche={handleApplyNiche} />}
          </div>

          {/* Tools Panel */}
          <ToolsPanel
            activeTab={activeTab}
            detectedElements={detectedElements}
            setDetectedElements={setDetectedElements}
            generatedCode={generatedCode}
            setGeneratedCode={setGeneratedCode}
            codeType={codeType}
            sketchImage={sketchImage}
          />
        </main>
      </div>

      {/* Element Editor Toolbar - shows when element selected in canvas mode */}
      {activeTab === "canvas" && selectedElement && (
        <ElementEditorToolbar
          element={selectedElement}
          onTypeChange={handleTypeChange}
          onLabelChange={handleLabelChange}
          onDelete={handleElementDelete}
        />
      )}
    </div>
  )
}


```

## components/advanced-editor.tsx

```typescript
"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Search, Replace, Code2, Copy, Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdvancedEditorProps {
  code: string
  setCode: (code: string) => void
  codeType: "react" | "html"
  onPreview: () => void
}

export function AdvancedEditor({ code, setCode, codeType, onPreview }: AdvancedEditorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [replaceTerm, setReplaceTerm] = useState("")
  const [showLineNumbers, setShowLineNumbers] = useState(true)
  const [wordWrap, setWordWrap] = useState(true)
  const [fontSize, setFontSize] = useState(14)
  const [selectedText, setSelectedText] = useState("")
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 })

  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSearch = () => {
    if (!searchTerm || !textareaRef.current) return

    const textarea = textareaRef.current
    const text = textarea.value
    const index = text.indexOf(searchTerm)

    if (index !== -1) {
      textarea.focus()
      textarea.setSelectionRange(index, index + searchTerm.length)
    }
  }

  const handleReplace = () => {
    if (!searchTerm || !textareaRef.current) return

    const newCode = code.replace(new RegExp(searchTerm, "g"), replaceTerm)
    setCode(newCode)
  }

  const handleFormatCode = () => {
    // Simple code formatting
    const formatted = code
      .replace(/\s*{\s*/g, " {\n  ")
      .replace(/;\s*/g, ";\n  ")
      .replace(/}\s*/g, "\n}\n")
      .replace(/\n\s*\n/g, "\n")

    setCode(formatted)
  }

  const getLineNumbers = () => {
    const lines = code.split("\n")
    return lines.map((_, index) => index + 1)
  }

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value)

    // Update cursor position
    const textarea = e.target
    const text = textarea.value.substring(0, textarea.selectionStart)
    const lines = text.split("\n")
    setCursorPosition({
      line: lines.length,
      column: lines[lines.length - 1].length + 1,
    })
  }

  const handleTextSelection = () => {
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart
      const end = textareaRef.current.selectionEnd
      setSelectedText(code.substring(start, end))
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Editor Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-lg font-semibold">Code Editor</h2>
              <p className="text-sm text-muted-foreground">
                Line {cursorPosition.line}, Column {cursorPosition.column}
                {selectedText && ` • ${selectedText.length} chars selected`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary">{codeType.toUpperCase()}</Badge>
              <Badge variant="outline">{code.split("\n").length} lines</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleFormatCode}>
              <Code2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search and Replace */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button variant="ghost" size="sm" onClick={handleSearch}>
              Find
            </Button>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <Replace className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Replace..."
              value={replaceTerm}
              onChange={(e) => setReplaceTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="ghost" size="sm" onClick={handleReplace}>
              Replace All
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex">
        {/* Main Editor */}
        <div className="flex-1 flex">
          {/* Line Numbers */}
          {showLineNumbers && (
            <div className="bg-muted/30 px-2 py-4 text-xs text-muted-foreground font-mono border-r">
              {getLineNumbers().map((num) => (
                <div key={num} className="h-5 leading-5">
                  {num}
                </div>
              ))}
            </div>
          )}

          {/* Code Editor */}
          <Textarea
            ref={textareaRef}
            value={code}
            onChange={handleTextareaChange}
            onSelect={handleTextSelection}
            className={cn(
              "flex-1 font-mono resize-none border-0 focus:ring-0 rounded-none",
              !wordWrap && "whitespace-nowrap overflow-x-auto",
            )}
            style={{ fontSize: `${fontSize}px`, lineHeight: "1.5" }}
            placeholder="Start typing your code..."
          />
        </div>

        {/* Editor Settings Panel */}
        <div className="w-64 border-l border-border p-4 space-y-4">
          <div className="space-y-4">
            <h3 className="font-medium">Editor Settings</h3>

            <div className="flex items-center justify-between">
              <Label>Line Numbers</Label>
              <Switch checked={showLineNumbers} onCheckedChange={setShowLineNumbers} />
            </div>

            <div className="flex items-center justify-between">
              <Label>Word Wrap</Label>
              <Switch checked={wordWrap} onCheckedChange={setWordWrap} />
            </div>

            <div className="space-y-2">
              <Label>Font Size: {fontSize}px</Label>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setFontSize(Math.max(10, fontSize - 1))}>
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="flex-1 text-center text-sm">{fontSize}</span>
                <Button variant="outline" size="sm" onClick={() => setFontSize(Math.min(24, fontSize + 1))}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm border-t pt-4">
            <div className="flex justify-between">
              <span>Lines:</span>
              <span>{code.split("\n").length}</span>
            </div>
            <div className="flex justify-between">
              <span>Characters:</span>
              <span>{code.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Size:</span>
              <span>{(new Blob([code]).size / 1024).toFixed(1)} KB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

```

## components/analysis-panel.tsx

```typescript
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Edit3, Trash2, Palette, Layout, Zap } from "lucide-react"
import type { AnalysisResult } from "@/lib/sketch-analyzer"


interface AnalysisPanelProps {
  analysisResult: AnalysisResult | null
  onElementToggle: (elementId: string, vAisible: boolean) => void
  onElementEdit: (elementId: string, properties: any) => void
  onElementDelete: (elementId: string) => void
  onApplyTheme?: (colors: any) => void // Added proper theme callback
}

export function AnalysisPanel({
  analysisResult,
  onElementToggle,
  onElementEdit,
  onElementDelete,
  onApplyTheme,
}: AnalysisPanelProps) {
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [hiddenElements, setHiddenElements] = useState<Set<string>>(new Set())

  if (!analysisResult) {
    return (
      <Card className="w-80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Upload a sketch to see the analysis results</p>
        </CardContent>
      </Card>
    )
  }

  const toggleElementVisibility = (elementId: string) => {
    const newHidden = new Set(hiddenElements)
    if (newHidden.has(elementId)) {
      newHidden.delete(elementId)
    } else {
      newHidden.add(elementId)
    }
    setHiddenElements(newHidden)
    onElementToggle(elementId, !newHidden.has(elementId))
  }

  const getElementIcon = (type: string) => {
    const icons: Record<string, string> = {
      button: "🔘",
      input: "📝",
      text: "📄",
      image: "🖼️",
      container: "📦",
      icon: "⭐",
      checkbox: "☑️",
      radio: "🔘",
      select: "📋",
      textarea: "📝",
    }
    return icons[type] || "📄"
  }

  const handleApplyTheme = () => {
    if (analysisResult?.theme && onApplyTheme) {
      onApplyTheme({
        primary: analysisResult.theme.primaryColor,
        secondary: analysisResult.theme.secondaryColor,
        background: analysisResult.theme.backgroundColor,
        text: analysisResult.theme.textColor,
      })
    }
  }

  return (
    <Card className="w-80 h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Analysis Results
        </CardTitle>
        <div className="flex gap-2">
          <Badge variant="secondary">{analysisResult.elements.length} elements</Badge>
          <Badge
            variant={
              analysisResult.complexity === "simple"
                ? "default"
                : analysisResult.complexity === "medium"
                  ? "secondary"
                  : "destructive"
            }
          >
            {analysisResult.complexity}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="elements" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="elements">Elements</TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
            <TabsTrigger value="theme">Theme</TabsTrigger>
          </TabsList>

          <TabsContent value="elements" className="p-4 space-y-2 max-h-96 overflow-y-auto">
            {analysisResult.elements.map((element) => (
              <Card
                key={element.id}
                className={`p-3 cursor-pointer transition-colors ${selectedElement === element.id ? "ring-2 ring-primary" : ""
                  } ${hiddenElements.has(element.id) ? "opacity-50" : ""}`}
                onClick={() => setSelectedElement(element.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{getElementIcon(element.type)}</span>
                    <span className="font-medium text-sm">{element.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleElementVisibility(element.id)
                      }}
                    >
                      {hiddenElements.has(element.id) ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onElementEdit(element.id, element.properties)
                      }}
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onElementDelete(element.id)
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Type: {element.type}</span>
                    <span>Confidence: {Math.round(element.confidence * 100)}%</span>
                  </div>
                  <Progress value={element.confidence * 100} className="h-1" />
                  <div className="text-xs text-muted-foreground">
                    Position: {element.x}, {element.y} | Size: {element.width}×{element.height}
                  </div>
                  {element.properties?.text && (
                    <div className="text-xs bg-muted p-1 rounded">"{element.properties.text}"</div>
                  )}
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="layout" className="p-4 space-y-4">
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Layout className="w-4 h-4" />
                Layout Type
              </h4>
              <Badge variant="outline" className="capitalize">
                {analysisResult.layout.type}
              </Badge>
            </div>

            {analysisResult.layout.columns && (
              <div>
                <h4 className="font-medium mb-2">Grid Structure</h4>
                <div className="text-sm text-muted-foreground">
                  {analysisResult.layout.columns} columns × {analysisResult.layout.rows} rows
                </div>
                <div className="text-sm text-muted-foreground">Gap: {analysisResult.layout.gap}px</div>
              </div>
            )}

            <div>
              <h4 className="font-medium mb-2">Responsive</h4>
              <Badge variant={analysisResult.responsive ? "default" : "secondary"}>
                {analysisResult.responsive ? "Yes" : "No"}
              </Badge>
            </div>
          </TabsContent>

          <TabsContent value="theme" className="p-4 space-y-4">
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Color Palette
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.primaryColor }}
                  />
                  <span className="text-xs">Primary</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.secondaryColor }}
                  />
                  <span className="text-xs">Secondary</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border" style={{ backgroundColor: analysisResult.theme.textColor }} />
                  <span className="text-xs">Text</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.backgroundColor }}
                  />
                  <span className="text-xs">Background</span>
                </div>
              </div>
            </div>

            <Button onClick={handleApplyTheme} className="w-full">
              <Palette className="w-4 h-4 mr-2" />
              Apply Theme
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

```

## components/code-editor.tsx

```typescript
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Download, Play, Settings, Code2, Smartphone, Monitor, Tablet, Zap, Palette } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { AdvancedEditor } from "./advanced-editor"

interface CodeEditorProps {
  code: string
  setCode: (code: string) => void
  codeType: "react" | "html"
  isProcessing: boolean
  analysisResult?: any // Added analysis result for theme colors
}

export function CodeEditor({ code, setCode, codeType, isProcessing, analysisResult }: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState<"code" | "settings" | "theme">("code") // Added theme tab
  const [framework, setFramework] = useState<"react" | "html">(codeType)
  const [styling, setStyling] = useState<"tailwind" | "css">("tailwind")
  const [componentLibrary, setComponentLibrary] = useState<"shadcn" | "none">("shadcn")
  const [previewSize, setPreviewSize] = useState<"mobile" | "tablet" | "desktop">("desktop")
  const [useAdvancedEditor, setUseAdvancedEditor] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState<"default" | "custom">("default")
  const [customColors, setCustomColors] = useState({
    primary: "#3b82f6",
    secondary: "#64748b",
    background: "#ffffff",
    text: "#1f2937",
  })

  useEffect(() => {
    setFramework(codeType)
  }, [codeType])

  useEffect(() => {
    if (analysisResult?.colors) {
      setCustomColors({
        primary: analysisResult.colors.primary || "#3b82f6",
        secondary: analysisResult.colors.secondary || "#64748b",
        background: analysisResult.colors.background || "#ffffff",
        text: analysisResult.colors.text || "#1f2937",
      })
    }
  }, [analysisResult])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      // You could add a toast notification here
    } catch (err) {
      console.error("Failed to copy code:", err)
    }
  }

  const downloadCode = () => {
    const filename = framework === "react" ? "component.tsx" : "index.html"
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatCode = () => {
    // Simple code formatting - in a real app you'd use prettier or similar
    const formatted = code.replace(/></g, ">\n<").replace(/\s+/g, " ").trim()
    setCode(formatted)
  }

  const applyTheme = () => {
    if (selectedTheme === "custom") {
      let themedCode = code

      // Replace color values in the code
      themedCode = themedCode.replace(/bg-blue-600/g, `bg-[${customColors.primary}]`)
      themedCode = themedCode.replace(/text-blue-600/g, `text-[${customColors.primary}]`)
      themedCode = themedCode.replace(/border-blue-600/g, `border-[${customColors.primary}]`)
      themedCode = themedCode.replace(/bg-gray-600/g, `bg-[${customColors.secondary}]`)
      themedCode = themedCode.replace(/text-gray-600/g, `text-[${customColors.secondary}]`)
      themedCode = themedCode.replace(/bg-white/g, `bg-[${customColors.background}]`)
      themedCode = themedCode.replace(/text-gray-900/g, `text-[${customColors.text}]`)

      setCode(themedCode)
    }
  }

  if (isProcessing) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="processing-animation w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
            <Code2 className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Generating Code</h3>
          <p className="text-muted-foreground">
            Converting your sketch into {codeType === "react" ? "React" : "HTML/CSS"} code...
          </p>
        </div>
      </div>
    )
  }

  if (useAdvancedEditor) {
    return (
      <AdvancedEditor
        code={code}
        setCode={setCode}
        codeType={codeType}
        onPreview={() => {
          /* Handle preview */
        }}
      />
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Code Editor</h2>
            <p className="text-sm text-muted-foreground">Edit and customize your generated code</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={useAdvancedEditor ? "default" : "outline"}
              size="sm"
              onClick={() => setUseAdvancedEditor(!useAdvancedEditor)}
            >
              <Zap className="w-4 h-4 mr-2" />
              {useAdvancedEditor ? "Simple Editor" : "Advanced Editor"}
            </Button>

            <Badge variant="secondary">{framework === "react" ? "React + TypeScript" : "HTML + CSS"}</Badge>

            <div className="flex items-center gap-1 border rounded-md p-1">
              <Button
                variant={previewSize === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("mobile")}
              >
                <Smartphone className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "tablet" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("tablet")}
              >
                <Tablet className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("desktop")}
              >
                <Monitor className="w-4 h-4" />
              </Button>
            </div>

            <Button variant="ghost" size="sm" onClick={copyToClipboard}>
              <Copy className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={downloadCode}>
              <Download className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={formatCode}>
              <Play className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex">
        <div className="flex-1">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "code" | "settings" | "theme")}>
            <TabsList className="m-4">
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="theme">Theme</TabsTrigger>
            </TabsList>

            <TabsContent value="code" className="px-4 pb-4 h-full">
              <Card className="h-full">
                <CardContent className="p-0 h-full">
                  <div className="relative h-full">
                    <Textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="code-editor h-full min-h-[500px] font-mono text-sm resize-none border-0 focus:ring-0"
                      placeholder="Generated code will appear here..."
                      style={{
                        fontFamily: 'Consolas, "Courier New", monospace',
                        lineHeight: "1.5",
                        tabSize: 2,
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant="outline" className="text-xs">
                        {codeType === "react" ? "TSX" : "HTML"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="px-4 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Framework</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Output Type</label>
                      <Select value={framework} onValueChange={(value: "react" | "html") => setFramework(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="react">React + TypeScript</SelectItem>
                          <SelectItem value="html">HTML + CSS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Styling</label>
                      <Select value={styling} onValueChange={(value: "tailwind" | "css") => setStyling(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                          <SelectItem value="css">Plain CSS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Components</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Component Library</label>
                      <Select
                        value={componentLibrary}
                        onValueChange={(value: "shadcn" | "none") => setComponentLibrary(value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="shadcn">shadcn/ui</SelectItem>
                          <SelectItem value="none">None (Plain HTML)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Features</label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Responsive Design</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Accessibility</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Dark Mode</span>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4">
                <Button className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Apply Settings & Regenerate
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="theme" className="px-4 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Color Theme
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Theme Type</label>
                      <Select
                        value={selectedTheme}
                        onValueChange={(value: "default" | "custom") => setSelectedTheme(value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="default">Default Theme</SelectItem>
                          <SelectItem value="custom">Custom Colors</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedTheme === "custom" && (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium mb-1 block">Primary Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.primary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, primary: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.primary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, primary: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Secondary Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.secondary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, secondary: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.secondary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, secondary: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Background Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.background}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, background: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.background}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, background: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Text Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.text}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, text: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.text}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, text: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 rounded border" style={{ backgroundColor: customColors.background }}>
                        <h3 className="font-semibold mb-2" style={{ color: customColors.text }}>
                          Theme Preview
                        </h3>
                        <button
                          className="px-3 py-1 rounded text-white text-sm mr-2"
                          style={{ backgroundColor: customColors.primary }}
                        >
                          Primary Button
                        </button>
                        <button
                          className="px-3 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: customColors.secondary }}
                        >
                          Secondary Button
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4">
                <Button onClick={applyTheme} className="w-full">
                  <Palette className="w-4 h-4 mr-2" />
                  Apply Theme to Code
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

```

## components/deploy-options.tsx

```typescript
"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Github,
    ExternalLink,
    Download,
    Copy,
    Check,
    Rocket,
    FolderGit2,
    ArrowRight,
    Terminal,
    Loader2,
} from "lucide-react"
import { exportSystem } from "@/lib/export-system"

interface DeployDialogProps {
    code: string
    codeType: "react" | "html"
    trigger: React.ReactNode
}

// GitHub Upload Dialog Component
export function GitHubUploadDialog({ code, codeType, trigger }: DeployDialogProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [repoName, setRepoName] = useState("sketch2code-project")
    const [isDownloading, setIsDownloading] = useState(false)
    const [copied, setCopied] = useState<string | null>(null)

    const handleDownloadForGitHub = async () => {
        setIsDownloading(true)
        try {
            const blob = await exportSystem.exportProject(code, {
                format: "react-project",
                includeAssets: true,
                includeTests: false,
                includeDocs: true,
                minify: false,
                typescript: true,
                styling: "tailwind",
                componentLibrary: "shadcn",
            })

            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `${repoName}.zip`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            URL.revokeObjectURL(url)
        } catch (error) {
            console.error("Download failed:", error)
        } finally {
            setIsDownloading(false)
        }
    }

    const openGitHubNewRepo = () => {
        const url = `https://github.com/new?name=${encodeURIComponent(repoName)}&description=${encodeURIComponent("Created with Sketch2Code AI")}&visibility=public`
        window.open(url, "_blank")
    }

    const copyToClipboard = async (text: string, id: string) => {
        await navigator.clipboard.writeText(text)
        setCopied(id)
        setTimeout(() => setCopied(null), 2000)
    }

    const gitCommands = [
        "git init",
        "git add .",
        'git commit -m "Initial commit from Sketch2Code"',
        `git remote add origin https://github.com/YOUR_USERNAME/${repoName}.git`,
        "git branch -M main",
        "git push -u origin main",
    ]

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Github className="w-5 h-5" />
                        Upload to GitHub
                    </DialogTitle>
                    <DialogDescription>
                        Download your project and push it to a new GitHub repository
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Step 1: Repository Name */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">1</Badge>
                                Name Your Repository
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Label htmlFor="repo-name">Repository Name</Label>
                                <Input
                                    id="repo-name"
                                    value={repoName}
                                    onChange={(e) => setRepoName(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                                    placeholder="my-awesome-project"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Step 2: Download Project */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">2</Badge>
                                Download Project Files
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Download your complete project with all dependencies and configuration files.
                            </p>
                            <Button onClick={handleDownloadForGitHub} disabled={isDownloading} className="w-full">
                                {isDownloading ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Download className="w-4 h-4 mr-2" />
                                )}
                                {isDownloading ? "Preparing Download..." : "Download Project ZIP"}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Step 3: Create GitHub Repo */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">3</Badge>
                                Create GitHub Repository
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Create a new repository on GitHub to host your project.
                            </p>
                            <Button onClick={openGitHubNewRepo} variant="outline" className="w-full">
                                <FolderGit2 className="w-4 h-4 mr-2" />
                                Create New Repository on GitHub
                                <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Step 4: Git Commands */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">4</Badge>
                                Push to GitHub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Unzip the downloaded file and run these commands in your terminal:
                            </p>
                            <div className="bg-muted rounded-lg p-4 space-y-2">
                                {gitCommands.map((cmd, index) => (
                                    <div key={index} className="flex items-center justify-between gap-2 font-mono text-sm">
                                        <code className="flex-1 text-xs sm:text-sm">{cmd}</code>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 shrink-0"
                                            onClick={() => copyToClipboard(cmd, `cmd-${index}`)}
                                        >
                                            {copied === `cmd-${index}` ? (
                                                <Check className="w-4 h-4 text-green-500" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <Button
                                variant="secondary"
                                className="w-full mt-4"
                                onClick={() => copyToClipboard(gitCommands.join("\n"), "all-cmds")}
                            >
                                {copied === "all-cmds" ? (
                                    <Check className="w-4 h-4 mr-2 text-green-500" />
                                ) : (
                                    <Terminal className="w-4 h-4 mr-2" />
                                )}
                                Copy All Commands
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    )
}

// Vercel Deploy Dialog Component
export function VercelDeployDialog({ code, codeType, trigger }: DeployDialogProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [projectName, setProjectName] = useState("sketch2code-app")
    const [isDownloading, setIsDownloading] = useState(false)

    const handleDownloadForVercel = async () => {
        setIsDownloading(true)
        try {
            const blob = await exportSystem.exportProject(code, {
                format: "next-app",
                includeAssets: true,
                includeTests: false,
                includeDocs: true,
                minify: false,
                typescript: true,
                styling: "tailwind",
                componentLibrary: "shadcn",
            })

            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `${projectName}-vercel.zip`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            URL.revokeObjectURL(url)
        } catch (error) {
            console.error("Download failed:", error)
        } finally {
            setIsDownloading(false)
        }
    }

    const openVercelImport = () => {
        // Opens Vercel's import page - user can connect their GitHub and import the repo
        const url = "https://vercel.com/new"
        window.open(url, "_blank")
    }

    const openVercelFromGitHub = () => {
        // Direct link to import from GitHub
        const url = "https://vercel.com/import/git"
        window.open(url, "_blank")
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Rocket className="w-5 h-5" />
                        Deploy to Vercel
                    </DialogTitle>
                    <DialogDescription>
                        Deploy your project to Vercel for instant hosting
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Option 1: Deploy via GitHub */}
                    <Card className="border-2 border-primary/20 bg-primary/5">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge className="bg-primary">Recommended</Badge>
                                Deploy from GitHub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                The easiest way to deploy. First push to GitHub, then connect to Vercel for automatic deployments.
                            </p>
                            <div className="flex gap-2">
                                <Button onClick={openVercelFromGitHub} className="flex-1">
                                    <Github className="w-4 h-4 mr-2" />
                                    Import from GitHub
                                    <ExternalLink className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-3">
                                ✓ Automatic deployments on push • ✓ Preview deployments for PRs • ✓ Rollback support
                            </p>
                        </CardContent>
                    </Card>

                    {/* Divider */}
                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-sm text-muted-foreground">or</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Option 2: Manual Deploy */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Download className="w-4 h-4" />
                                Manual Deploy
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Download as a Next.js project and deploy manually using Vercel CLI.
                            </p>

                            <div className="space-y-3">
                                <div>
                                    <Label htmlFor="project-name">Project Name</Label>
                                    <Input
                                        id="project-name"
                                        value={projectName}
                                        onChange={(e) => setProjectName(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                                        placeholder="my-vercel-app"
                                        className="mt-1"
                                    />
                                </div>

                                <Button onClick={handleDownloadForVercel} disabled={isDownloading} variant="outline" className="w-full">
                                    {isDownloading ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Download className="w-4 h-4 mr-2" />
                                    )}
                                    {isDownloading ? "Preparing..." : "Download Next.js Project"}
                                </Button>
                            </div>

                            <div className="mt-4 p-3 bg-muted rounded-lg">
                                <p className="text-xs text-muted-foreground mb-2">Then run in terminal:</p>
                                <code className="text-xs font-mono">npm i -g vercel && vercel</code>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Deploy */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Rocket className="w-4 h-4" />
                                Start New Project on Vercel
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Create a new project directly on Vercel and connect your repository.
                            </p>
                            <Button onClick={openVercelImport} variant="secondary" className="w-full">
                                <ArrowRight className="w-4 h-4 mr-2" />
                                Go to Vercel Dashboard
                                <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    )
}

```

## components/element-editor-toolbar.tsx

```typescript
"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Trash2, Copy, GripVertical, X } from "lucide-react"

interface ElementEditorToolbarProps {
    element: {
        id: string
        type: string
        label: string
        x: number
        y: number
        width: number
        height: number
    } | null
    onTypeChange: (elementId: string, newType: string) => void
    onLabelChange: (elementId: string, newLabel: string) => void
    onDelete: (elementId: string) => void
    onDuplicate?: (elementId: string) => void
}

const ELEMENT_TYPES = [
    { value: 'header', label: '📌 Header' },
    { value: 'navbar', label: '🧭 Navbar' },
    { value: 'navigation', label: '🔗 Navigation' },
    { value: 'hero', label: '🦸 Hero Section' },
    { value: 'section', label: '📦 Section' },
    { value: 'footer', label: '📋 Footer' },
    { value: 'button', label: '🔘 Button' },
    { value: 'input', label: '✏️ Input Field' },
    { value: 'text', label: '📝 Text' },
    { value: 'heading', label: '🔤 Heading' },
    { value: 'paragraph', label: '📄 Paragraph' },
    { value: 'image', label: '🖼️ Image' },
    { value: 'container', label: '📦 Container' },
    { value: 'card', label: '🃏 Card' },
    { value: 'form', label: '📋 Form' },
    { value: 'icon', label: '⭐ Icon' },
    { value: 'checkbox', label: '☑️ Checkbox' },
    { value: 'radio', label: '🔘 Radio Button' },
    { value: 'select', label: '📋 Select/Dropdown' },
    { value: 'textarea', label: '📝 Text Area' },
    { value: 'link', label: '🔗 Link' },
    { value: 'logo', label: '🏷️ Logo' },
]

export function ElementEditorToolbar({
    element,
    onTypeChange,
    onLabelChange,
    onDelete,
    onDuplicate,
}: ElementEditorToolbarProps) {
    if (!element) return null

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4 duration-300">
            <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-black/10 p-4 flex items-center gap-4">
                {/* Drag Handle */}
                <div className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                </div>

                {/* Element Info */}
                <div className="flex items-center gap-2 pr-4 border-r border-gray-200 dark:border-gray-700">
                    <Badge
                        variant="secondary"
                        className="font-mono text-[10px] bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border-primary/20"
                    >
                        {element.id.substring(0, 8)}
                    </Badge>
                    <span className="text-xs text-gray-500 tabular-nums">
                        {Math.round(element.width)} × {Math.round(element.height)}
                    </span>
                </div>

                {/* Type Selector */}
                <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Type</span>
                    <Select
                        value={element.type}
                        onValueChange={(value) => onTypeChange(element.id, value)}
                    >
                        <SelectTrigger className="w-[160px] h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-primary">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                            {ELEMENT_TYPES.map((type) => (
                                <SelectItem key={type.value} value={type.value} className="text-sm">
                                    {type.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Label Input */}
                <div className="flex items-center gap-2 pl-4 border-l border-gray-200 dark:border-gray-700">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Label</span>
                    <input
                        type="text"
                        value={element.label}
                        onChange={(e) => onLabelChange(element.id, e.target.value)}
                        className="h-9 w-36 px-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Element label..."
                    />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 pl-4 border-l border-gray-200 dark:border-gray-700">
                    {onDuplicate && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDuplicate(element.id)}
                            className="h-9 px-3 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-colors"
                            title="Duplicate element"
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                    )}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(element.id)}
                        className="h-9 px-3 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Delete element"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>

                {/* Close Button (deselect) */}
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    title="Deselect"
                >
                    <X className="w-4 h-4 text-gray-400" />
                </Button>
            </div>

            {/* Keyboard hint */}
            <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400">
                    Press <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-400 font-mono">Delete</kbd> to remove
                </span>
            </div>
        </div>
    )
}

```

## components/export-dialog.tsx

```typescript
"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Share2,
  Save,
  Package,
  Code2,
  Globe,
  FileText,
  Github,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react"
import { exportSystem, type ExportOptions } from "@/lib/export-system"

interface ExportDialogProps {
  code: string
  codeType: "react" | "html"
  trigger: React.ReactNode
}

export function ExportDialog({ code, codeType, trigger }: ExportDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"export" | "share" | "template">("export")
  const [isExporting, setIsExporting] = useState(false)
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "react-project",
    includeAssets: true,
    includeTests: false,
    includeDocs: true,
    minify: false,
    typescript: true,
    styling: "tailwind",
    componentLibrary: "shadcn",
  })
  const [shareLink, setShareLink] = useState("")
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [templateCategory, setTemplateCategory] = useState<
    "landing" | "dashboard" | "ecommerce" | "blog" | "portfolio" | "saas"
  >("portfolio")
  const [copied, setCopied] = useState(false)

  const exportFormats = [
    {
      id: "react-project",
      name: "React Project",
      description: "Complete React project with Vite",
      icon: <Code2 className="w-5 h-5" />,
      size: "~50KB",
    },
    {
      id: "html-bundle",
      name: "HTML Bundle",
      description: "Static HTML with CSS and JS",
      icon: <Globe className="w-5 h-5" />,
      size: "~15KB",
    },
    {
      id: "next-app",
      name: "Next.js App",
      description: "Full Next.js application",
      icon: <Package className="w-5 h-5" />,
      size: "~80KB",
    },
    {
      id: "single-file",
      name: "Single HTML File",
      description: "Everything in one file",
      icon: <FileText className="w-5 h-5" />,
      size: "~5KB",
    },
  ]

  const handleExport = async () => {
    setIsExporting(true)

    try {
      const blob = await exportSystem.exportProject(code, exportOptions)

      // Download the file
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `sketch2app-export-${exportOptions.format}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setIsOpen(false)
    } catch (error) {
      console.error("Export failed:", error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleGenerateShareLink = async () => {
    const link = await exportSystem.generateShareableLink(code, {
      framework: codeType,
      timestamp: Date.now(),
    })
    setShareLink(link)
  }

  const handleSaveTemplate = async () => {
    if (!templateName.trim()) return

    await exportSystem.saveTemplate(templateName, code, {
      description: templateDescription,
      category: templateCategory,
      framework: codeType,
      features: ["Responsive", "Modern Design"],
      complexity: "medium",
    })

    setIsOpen(false)
  }

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Export Your Project</DialogTitle>
          <DialogDescription>Choose how you want to export and share your generated code</DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="export">Export</TabsTrigger>
            <TabsTrigger value="share">Share</TabsTrigger>
            <TabsTrigger value="template">Save Template</TabsTrigger>
          </TabsList>

          <TabsContent value="export" className="space-y-6">
            {/* Export Format Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Choose Export Format</h3>
              <div className="grid grid-cols-2 gap-4">
                {exportFormats.map((format) => (
                  <Card
                    key={format.id}
                    className={`cursor-pointer transition-colors ${
                      exportOptions.format === format.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setExportOptions((prev) => ({ ...prev, format: format.id as any }))}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-primary">{format.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium">{format.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{format.description}</p>
                          <Badge variant="outline" className="text-xs">
                            {format.size}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Export Options */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Export Options</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Framework</Label>
                    <Select
                      value={exportOptions.typescript ? "typescript" : "javascript"}
                      onValueChange={(value) =>
                        setExportOptions((prev) => ({ ...prev, typescript: value === "typescript" }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="typescript">TypeScript</SelectItem>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Styling</Label>
                    <Select
                      value={exportOptions.styling}
                      onValueChange={(value: any) => setExportOptions((prev) => ({ ...prev, styling: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                        <SelectItem value="css">Plain CSS</SelectItem>
                        <SelectItem value="styled-components">Styled Components</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Component Library</Label>
                    <Select
                      value={exportOptions.componentLibrary || "none"}
                      onValueChange={(value: any) =>
                        setExportOptions((prev) => ({
                          ...prev,
                          componentLibrary: value === "none" ? undefined : value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shadcn">shadcn/ui</SelectItem>
                        <SelectItem value="mui">Material-UI</SelectItem>
                        <SelectItem value="chakra">Chakra UI</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Include Assets</Label>
                    <Switch
                      checked={exportOptions.includeAssets}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeAssets: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Tests</Label>
                    <Switch
                      checked={exportOptions.includeTests}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeTests: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Documentation</Label>
                    <Switch
                      checked={exportOptions.includeDocs}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeDocs: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Minify Code</Label>
                    <Switch
                      checked={exportOptions.minify}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, minify: checked }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleExport} disabled={isExporting} className="flex-1">
                {isExporting ? (
                  <div className="processing-animation w-4 h-4 mr-2" />
                ) : (
                  <Download className="w-4 h-4 mr-2" />
                )}
                {isExporting ? "Exporting..." : "Export Project"}
              </Button>

              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="share" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Share Your Project</h3>

              <div className="grid gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share2 className="w-5 h-5" />
                      Generate Share Link
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Create a shareable link that others can use to view and fork your project
                    </p>

                    {shareLink ? (
                      <div className="flex gap-2">
                        <Input value={shareLink} readOnly className="flex-1" />
                        <Button variant="outline" onClick={() => copyToClipboard(shareLink)}>
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button variant="outline" onClick={() => window.open(shareLink, "_blank")}>
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button onClick={handleGenerateShareLink}>Generate Link</Button>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Github className="w-5 h-5" />
                      Deploy to Vercel
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Deploy your project directly to Vercel with one click
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Deploy to Vercel
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code2 className="w-5 h-5" />
                      Export to CodeSandbox
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">Open your project in CodeSandbox for online editing</p>
                    <Button variant="outline" className="w-full bg-transparent">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open in CodeSandbox
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="template" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Save as Template</h3>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Save className="w-5 h-5" />
                    Create Template
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Template Name</Label>
                    <Input
                      placeholder="My Awesome Template"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe what this template is for..."
                      value={templateDescription}
                      onChange={(e) => setTemplateDescription(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Category</Label>
                    <Select value={templateCategory} onValueChange={(value: any) => setTemplateCategory(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landing">Landing Page</SelectItem>
                        <SelectItem value="dashboard">Dashboard</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="blog">Blog</SelectItem>
                        <SelectItem value="portfolio">Portfolio</SelectItem>
                        <SelectItem value="saas">SaaS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={handleSaveTemplate} disabled={!templateName.trim()} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save Template
                    </Button>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

```

## components/header.tsx

```typescript
"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, Sparkles, Github, Rocket } from "lucide-react"
import { useState, useEffect } from "react"
import { GitHubUploadDialog, VercelDeployDialog } from "./deploy-options"

export function Header() {
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        const isDarkMode = document.documentElement.classList.contains("dark")
        setIsDark(isDarkMode)
    }, [])

    const toggleTheme = () => {
        document.documentElement.classList.toggle("dark")
        setIsDark(!isDark)
    }

    return (
        <header className="h-16 border-b border-border/40 bg-gradient-to-r from-background via-background to-background/95 backdrop-blur-xl sticky top-0 z-50">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

            <div className="relative flex items-center justify-between h-full px-6">
                {/* Logo Section */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        {/* App Name */}
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                Sketch2Code
                            </h1>
                            <span className="text-[10px] text-muted-foreground -mt-1">AI-Powered Design Tool</span>
                        </div>
                    </div>

                    {/* AI Badge
                    <Badge
                        variant="secondary"
                        className="bg-teal-50 border border-teal-200 text-teal-600 hover:bg-teal-500 hover:text-white transition-all cursor-default"
                    >
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI-Powered
                    </Badge> */}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-teal-500/0 group-hover:from-yellow-400/10 group-hover:to-teal-500/10 transition-all rounded-md" />
                        {isDark ? (
                            <Sun className="w-4 h-4 text-yellow-500 transition-transform group-hover:rotate-45" />
                        ) : (
                            <Moon className="w-4 h-4 text-teal-500 transition-transform group-hover:-rotate-12" />
                        )}
                    </Button>

                    {/* Upload on GitHub Button */}
                    <GitHubUploadDialog
                        code=""
                        codeType="react"
                        trigger={
                            <Button
                                variant="outline"
                                className="border-gray-700 hover:bg-gray-800 hover:text-white transition-all duration-200"
                            >
                                <Github className="w-4 h-4 mr-2" />
                                Upload on GitHub
                            </Button>
                        }
                    />

                    {/* Deploy on Vercel Button */}
                    <VercelDeployDialog
                        code=""
                        codeType="react"
                        trigger={
                            <Button
                                className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-900 hover:to-black text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                            >
                                <Rocket className="w-4 h-4 mr-2" />
                                Deploy on Vercel
                            </Button>
                        }
                    />
                </div>
            </div>
        </header>
    )
}

```

## components/live-preview.tsx

```typescript
"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Eye,
  Code2,
  Smartphone,
  Tablet,
  Monitor,
  RotateCcw,
  ExternalLink,
  Download,
  Maximize2,
  RefreshCw,
  AlertCircle,
  Sparkles,
  Loader2,
  Palette,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { DesignEnhancer } from "@/lib/design-enhancer"
import { NICHE_OPTIONS } from "@/components/sketch-canvas"
import type { WebsiteNiche } from "@/app/page"

interface LivePreviewProps {
  code: string
  codeType: "react" | "html"
  onApplyNiche?: (niche: WebsiteNiche) => void
}

export function LivePreview({ code, codeType, onApplyNiche }: LivePreviewProps) {
  const [previewSize, setPreviewSize] = useState<"mobile" | "tablet" | "desktop">("desktop")
  const [selectedNiche, setSelectedNiche] = useState<WebsiteNiche>('auto')
  const [isApplyingNiche, setIsApplyingNiche] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isEnhancing, setIsEnhancing] = useState(false)
  const [enhanceLevel, setEnhanceLevel] = useState(0)
  const [currentCode, setCurrentCode] = useState<string>(code)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ""
  const enhancer = new DesignEnhancer(apiKey)

  const previewSizes = {
    mobile: { width: 375, height: 667, label: "Mobile" },
    tablet: { width: 768, height: 1024, label: "Tablet" },
    desktop: { width: 1200, height: 800, label: "Desktop" },
  }

  useEffect(() => {
    // Only update currentCode when we receive genuinely new code from parent
    if (code && code !== currentCode) {
      setCurrentCode(code)
      setEnhanceLevel(0) // Reset enhance level for new code
    }
  }, [code])

  useEffect(() => {
    if (currentCode && iframeRef.current) {
      updatePreview(currentCode)
    }
  }, [currentCode, codeType])

  const updatePreview = (codeToRender: string) => {
    if (!iframeRef.current) return

    setIsLoading(true)
    setPreviewError(null)

    try {
      const iframe = iframeRef.current
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document

      if (!iframeDoc) {
        setPreviewError("Unable to access preview frame")
        setIsLoading(false)
        return
      }

      if (codeType === "html") {
        // For HTML, inject the code directly
        iframeDoc.open()
        iframeDoc.write(codeToRender)
        iframeDoc.close()
      } else {
        // For React, create a mock HTML page with the JSX rendered
        const reactPreviewHTML = createReactPreviewHTML(codeToRender)
        iframeDoc.open()
        iframeDoc.write(reactPreviewHTML)
        iframeDoc.close()
      }

      // Add error handling
      iframe.onload = () => {
        setIsLoading(false)
      }

      iframe.onerror = () => {
        setPreviewError("Failed to load preview")
        setIsLoading(false)
      }
    } catch (error) {
      setPreviewError("Error rendering preview: " + (error as Error).message)
      setIsLoading(false)
    }
  }

  const createReactPreviewHTML = (reactCode: string): string => {
    // Clean up the code for execution
    let cleanCode = reactCode
      .replace(/import React,?\s*\{[^}]*\}\s*from\s*['"](react)['"]\s*;?/gi, '') // Remove React imports with hooks
      .replace(/import React from ['"](react)['"]\s*;?/gi, '') // Remove plain React import
      .replace(/import\s*\{[^}]*\}\s*from\s*['"](react)['"]\s*;?/gi, '') // Remove named imports from react
      .replace(/import.*?;/g, '') // Remove other imports
      .replace(/export\s+default\s+function/g, 'function') // Remove export default from function
      .replace(/export\s+default\s+/g, 'var _component = ') // Handle other exports
      .trim()

    // Base64 encode the code to avoid template literal escaping issues
    const encodedCode = btoa(unescape(encodeURIComponent(cleanCode)))

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Live Preview</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
        body { 
            margin: 0; 
            padding: 0; 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background-color: #ffffff;
        }
        #root {
            min-height: 100vh;
        }
        .error-container {
            padding: 20px;
            background: #fee2e2;
            color: #dc2626;
            font-family: monospace;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>
    <div id="root"></div>
    <script id="component-code" type="text/plain">${encodedCode}</script>
    <script>
        // Wait for Babel to load, then execute
        function executeComponent() {
            try {
                // Make React hooks available globally
                const { useState, useEffect, useRef, useMemo, useCallback, useReducer, useContext, createContext } = React;
                
                // Decode the base64 encoded component code
                const encodedCode = document.getElementById('component-code').textContent;
                let decodedCode = decodeURIComponent(escape(atob(encodedCode)));
                
                // Only strip interface and type declarations - let Babel handle the rest
                // These are multi-line constructs that Babel standalone sometimes struggles with
                decodedCode = decodedCode
                    .replace(/interface\\s+\\w+[\\s\\S]*?\\{[\\s\\S]*?\\}/gm, '') // Remove interface blocks
                    .replace(/type\\s+\\w+\\s*=\\s*[^;]+;/g, ''); // Remove type aliases
                
                // Transform JSX using Babel with TypeScript support
                const transformedCode = Babel.transform(decodedCode, { 
                    presets: ['react', 'typescript'],
                    filename: 'component.tsx'
                }).code;
                
                // Execute the transformed code
                eval(transformedCode);
                
                // Find the exported component
                if (typeof GeneratedComponent !== 'undefined') {
                    const root = ReactDOM.createRoot(document.getElementById('root'));
                    root.render(React.createElement(GeneratedComponent));
                } else {
                    document.getElementById('root').innerHTML = '<div class="error-container">No GeneratedComponent found</div>';
                }
            } catch (error) {
                console.error('Preview error:', error);
                document.getElementById('root').innerHTML = '<div class="error-container">Error: ' + error.message + '</div>';
            }
        }
        
        // Execute after a short delay to ensure Babel is loaded
        setTimeout(executeComponent, 100);
    </script>
</body>
</html>`
  }

  const refreshPreview = () => {
    updatePreview(currentCode)
  }

  const openInNewTab = () => {
    const newWindow = window.open("", "_blank")
    if (newWindow) {
      if (codeType === "html") {
        newWindow.document.write(currentCode)
      } else {
        newWindow.document.write(createReactPreviewHTML(currentCode))
      }
      newWindow.document.close()
    }
  }

  const downloadPreview = () => {
    const filename = codeType === "react" ? "preview.html" : "index.html"
    const content = codeType === "html" ? currentCode : createReactPreviewHTML(currentCode)

    const blob = new Blob([content], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!code) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 mx-auto">
            <Eye className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Preview Available</h3>
          <p className="text-muted-foreground">Upload a sketch and generate code to see the live preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex-1 flex flex-col", isFullscreen && "fixed inset-0 z-50 bg-background")}>
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Live Preview</h2>
            <p className="text-sm text-muted-foreground">
              Real-time preview of your generated {codeType === "react" ? "React" : "HTML"} code
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{previewSizes[previewSize].label}</Badge>

            {/* Device Size Controls */}
            <div className="flex items-center gap-1 border rounded-md p-1">
              <Button
                variant={previewSize === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("mobile")}
              >
                <Smartphone className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "tablet" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("tablet")}
              >
                <Tablet className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("desktop")}
              >
                <Monitor className="w-4 h-4" />
              </Button>
            </div>

            <Button variant="ghost" size="sm" onClick={refreshPreview}>
              <RefreshCw className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={openInNewTab}>
              <ExternalLink className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={downloadPreview}>
              <Download className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
              <Maximize2 className="w-4 h-4" />
            </Button>

            {/* Niche Theme Selector */}
            <div className="w-px h-6 bg-border mx-1" />
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value as WebsiteNiche)}
              className="h-8 px-2 rounded border border-border bg-background text-foreground text-xs font-medium focus:border-primary outline-none cursor-pointer max-w-[160px]"
            >
              <option value="auto">🎨 No Theme</option>
              {(() => {
                const groups = [...new Set(NICHE_OPTIONS.filter(o => o.group).map(o => o.group))]
                return groups.map(group => (
                  <optgroup key={group} label={group}>
                    {NICHE_OPTIONS.filter(o => o.group === group).map(option => (
                      <option key={option.value} value={option.value}>
                        {option.emoji} {option.label}
                      </option>
                    ))}
                  </optgroup>
                ))
              })()}
            </select>
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                if (selectedNiche !== 'auto' && onApplyNiche) {
                  setIsApplyingNiche(true)
                  onApplyNiche(selectedNiche)
                  setTimeout(() => setIsApplyingNiche(false), 500)
                }
              }}
              disabled={selectedNiche === 'auto' || isApplyingNiche}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-xs"
            >
              {isApplyingNiche ? (
                <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />
              ) : (
                <Palette className="w-3.5 h-3.5 mr-1" />
              )}
              Apply Theme
            </Button>
            {/* <Button
              variant="default"
              size="sm"
              onClick={async () => {
                setIsEnhancing(true)
                try {
                  const newLevel = enhanceLevel + 1
                  setEnhanceLevel(newLevel)
                  const enhancedCode = await enhancer.enhanceCode(currentCode, newLevel)
                  setCurrentCode(enhancedCode)
                  // Update the preview
                  if (iframeRef.current) {
                    const doc = iframeRef.current.contentDocument
                    if (doc) {
                      doc.open()
                      doc.write(createReactPreviewHTML(enhancedCode))
                      doc.close()
                    }
                  }
                } catch (error) {
                  console.error('Enhancement failed:', error)
                } finally {
                  setIsEnhancing(false)
                }
              }}
              disabled={isEnhancing}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              {isEnhancing ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 mr-1" />
              )}
              {enhanceLevel > 0 ? `Enhanced(${enhanceLevel}x)` : 'Enhance'}
            </Button> */}
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 p-4 bg-muted/20">
        <div className="h-full flex items-center justify-center">
          {previewError ? (
            <Card className="max-w-md">
              <CardContent className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Preview Error</h3>
                <p className="text-sm text-muted-foreground mb-4">{previewError}</p>
                <Button onClick={refreshPreview} size="sm">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300"
              style={{
                width: previewSizes[previewSize].width,
                height: previewSizes[previewSize].height,
                maxWidth: "100%",
                maxHeight: "100%",
              }}
            >
              {isLoading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="processing-animation w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <Code2 className="w-4 h-4 text-primary" />
                  </div>
                </div>
              )}

              <iframe
                ref={iframeRef}
                className="w-full h-full border-0"
                title="Live Preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          )}
        </div>
      </div>

      {/* Preview Info */}
      <div className="border-t border-border p-4">
        <Tabs defaultValue="info">
          <TabsList>
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="responsive">Responsive</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="mt-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Framework:</span>
                <div className="font-medium">{codeType === "react" ? "React + TypeScript" : "HTML + CSS"}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Viewport:</span>
                <div className="font-medium">
                  {previewSizes[previewSize].width} × {previewSizes[previewSize].height}
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <div className="font-medium text-green-600">Ready</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="responsive" className="mt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Mobile (375px)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Tablet (768px)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Desktop (1200px+)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="mt-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Load Time:</span>
                <div className="font-medium text-green-600">&lt; 100ms</div>
              </div>
              <div>
                <span className="text-muted-foreground">Bundle Size:</span>
                <div className="font-medium">~2.3KB</div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

```

## components/sidebar.tsx

```typescript
"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
    Upload,
    ImageIcon,
    Code2,
    Eye,
    Smartphone,
    Monitor,
    Tablet,
    Check,
    ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
    activeTab: "upload" | "canvas" | "code" | "preview"
    setActiveTab: (tab: "upload" | "canvas" | "code" | "preview") => void
    codeType: "react" | "html"
    setCodeType: (type: "react" | "html") => void
}

export function Sidebar({ activeTab, setActiveTab, codeType, setCodeType }: SidebarProps) {
    const tabs = [
        { id: "upload", label: "Upload", icon: Upload, description: "Upload your sketch", step: 1 },
        { id: "canvas", label: "Analyze", icon: ImageIcon, description: "AI detection", step: 2 },
        { id: "code", label: "Code", icon: Code2, description: "Edit & customize", step: 3 },
        { id: "preview", label: "Preview", icon: Eye, description: "Live preview", step: 4 },
    ] as const

    const getTabIndex = (tabId: string) => tabs.findIndex(t => t.id === tabId)
    const currentIndex = getTabIndex(activeTab)

    return (
        <div className="w-72 border-r border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl">
            <div className="p-5">
                {/* Workflow Steps */}
                <div className="mb-4">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Workflow
                    </h3>
                </div>

                {/* Tab Navigation */}
                <div className="space-y-2">
                    {tabs.map((tab, index) => {
                        const isActive = activeTab === tab.id
                        const isCompleted = index < currentIndex
                        const isNext = index === currentIndex + 1

                        return (
                            <Button
                                key={tab.id}
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start gap-3 h-14 px-3 relative overflow-hidden transition-all duration-300 group",
                                    isActive && "bg-teal-50 border border-teal-200 shadow-sm",
                                    isCompleted && !isActive && "text-muted-foreground",
                                    !isActive && !isCompleted && "hover:bg-accent/50"
                                )}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {/* Step Number / Check */}
                                <div className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all shrink-0",
                                    isActive && "bg-teal-500 text-white shadow-lg shadow-teal-500/25",
                                    isCompleted && !isActive && "bg-green-500/10 text-green-500 border border-green-500/20",
                                    !isActive && !isCompleted && "bg-muted/50 text-muted-foreground"
                                )}>
                                    {isCompleted && !isActive ? (
                                        <Check className="w-4 h-4" />
                                    ) : (
                                        tab.step
                                    )}
                                </div>

                                {/* Icon */}
                                <div className={cn(
                                    "w-9 h-9 rounded-lg flex items-center justify-center transition-all",
                                    isActive && "bg-primary/10 text-primary",
                                    !isActive && "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    <tab.icon className="w-5 h-5" />
                                </div>

                                {/* Label & Description */}
                                <div className="text-left flex-1 min-w-0">
                                    <div className={cn(
                                        "font-semibold text-sm truncate",
                                        isActive && "text-foreground",
                                        !isActive && "text-muted-foreground group-hover:text-foreground"
                                    )}>
                                        {tab.label}
                                    </div>
                                    <div className="text-[11px] text-muted-foreground truncate">
                                        {tab.description}
                                    </div>
                                </div>

                                {/* Arrow for active */}
                                {isActive && (
                                    <ChevronRight className="w-4 h-4 text-primary animate-pulse" />
                                )}

                                {/* Next badge */}
                                {isNext && (
                                    <Badge variant="secondary" className="text-[9px] px-1.5 py-0 absolute right-2 top-1">
                                        Next
                                    </Badge>
                                )}
                            </Button>
                        )
                    })}
                </div>

                <Separator className="my-5 opacity-50" />

                {/* Output Format */}
                <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Output Format
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <Button
                            variant={codeType === "react" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCodeType("react")}
                            className={cn(
                                "text-xs font-medium transition-all",
                                codeType === "react" && "bg-teal-500 hover:bg-teal-600 shadow-md shadow-teal-500/20"
                            )}
                        >
                            <Code2 className="w-3 h-3 mr-1.5" />
                            React
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

```

## components/sketch-canvas.tsx

```typescript
"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, Camera, FileImage, Zap, RotateCcw, ZoomIn, ZoomOut, Move, Square, Type, Trash2, Plus, GripVertical, RefreshCw, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { SketchAnalyzer } from "@/lib/sketch-analyzer"
import { DeepSeekAnalyzer, type DeepSeekAnalysisResult } from "@/lib/deepseek-analyzer"
import { generateReactFromDeepSeek } from "@/lib/deepseek-code-generator"
import type { WebsiteNiche } from "@/app/page"

export const NICHE_OPTIONS: { value: WebsiteNiche; label: string; emoji: string; group: string }[] = [
  { value: 'auto', label: 'Auto-Detect', emoji: '✨', group: '' },
  // Shopping
  { value: 'ecommerce', label: 'E-Commerce / Online Store', emoji: '🛒', group: 'Shopping' },
  { value: 'fashion', label: 'Fashion & Clothing', emoji: '👗', group: 'Shopping' },
  { value: 'jewelry', label: 'Jewelry & Accessories', emoji: '💍', group: 'Shopping' },
  { value: 'electronics', label: 'Electronics & Gadgets', emoji: '📱', group: 'Shopping' },
  { value: 'marketplace', label: 'Marketplace', emoji: '🏪', group: 'Shopping' },
  // Food & Drink
  { value: 'food', label: 'Restaurant / Food', emoji: '🍕', group: 'Food & Drink' },
  { value: 'cafe', label: 'Café / Coffee Shop', emoji: '☕', group: 'Food & Drink' },
  { value: 'bakery', label: 'Bakery / Desserts', emoji: '🍰', group: 'Food & Drink' },
  // Property & Auto
  { value: 'realestate', label: 'Real Estate', emoji: '🏠', group: 'Property' },
  { value: 'architecture', label: 'Architecture / Interior', emoji: '🏗️', group: 'Property' },
  { value: 'automotive', label: 'Automotive / Cars', emoji: '🚗', group: 'Property' },
  // Tech & Business
  { value: 'tech', label: 'Tech / Developer', emoji: '💻', group: 'Tech & Business' },
  { value: 'saas', label: 'SaaS / Software', emoji: '☁️', group: 'Tech & Business' },
  { value: 'startup', label: 'Startup / Landing Page', emoji: '🚀', group: 'Tech & Business' },
  { value: 'agency', label: 'Agency / Consulting', emoji: '🏢', group: 'Tech & Business' },
  // Creative
  { value: 'portfolio', label: 'Portfolio / Personal', emoji: '🎨', group: 'Creative' },
  { value: 'photography', label: 'Photography / Gallery', emoji: '📷', group: 'Creative' },
  { value: 'music', label: 'Music / Audio', emoji: '🎵', group: 'Creative' },
  { value: 'gaming', label: 'Gaming / Esports', emoji: '🎮', group: 'Creative' },
  { value: 'wedding', label: 'Wedding / Events', emoji: '💒', group: 'Creative' },
  // Content & Media
  { value: 'blog', label: 'Blog / Magazine', emoji: '✍️', group: 'Content & Media' },
  { value: 'news', label: 'News / Media', emoji: '📰', group: 'Content & Media' },
  { value: 'education', label: 'Education / Courses', emoji: '🎓', group: 'Content & Media' },
  { value: 'books', label: 'Books / Library', emoji: '📚', group: 'Content & Media' },
  // Health & Lifestyle
  { value: 'fitness', label: 'Fitness / Gym', emoji: '🏋️', group: 'Health & Lifestyle' },
  { value: 'healthcare', label: 'Healthcare / Medical', emoji: '🏥', group: 'Health & Lifestyle' },
  { value: 'beauty', label: 'Beauty / Salon', emoji: '💅', group: 'Health & Lifestyle' },
  { value: 'pets', label: 'Pets / Animals', emoji: '🐾', group: 'Health & Lifestyle' },
  // Other
  { value: 'travel', label: 'Travel / Tourism', emoji: '✈️', group: 'Other' },
  { value: 'sports', label: 'Sports', emoji: '⚽', group: 'Other' },
  { value: 'nonprofit', label: 'Nonprofit / Charity', emoji: '💚', group: 'Other' },
  { value: 'general', label: 'General / Other', emoji: '🌐', group: 'Other' },
]

interface SketchCanvasProps {
  sketchImage: string | null
  setSketchImage: (image: string | null) => void
  setActiveTab: (tab: "upload" | "canvas" | "code" | "preview") => void
  setIsProcessing: (processing: boolean) => void
  setDetectedElements: (elements: any[]) => void
  setGeneratedCode: (code: string) => void
  showAnnotations?: boolean
  detectedElements?: any[]
  onElementUpdate?: (elementId: string, updates: { x?: number; y?: number; width?: number; height?: number; type?: string; label?: string }) => void
  onElementDelete?: (elementId: string) => void
  onElementAdd?: (element: any) => void
  selectedElementId?: string | null
  onElementSelect?: (elementId: string | null) => void
  onRegenerateCode?: () => void
  onClearAllElements?: () => void
  selectedNiche?: WebsiteNiche
  onNicheChange?: (niche: WebsiteNiche) => void
}

export function SketchCanvas({
  sketchImage,
  setSketchImage,
  setActiveTab,
  setIsProcessing,
  setDetectedElements,
  setGeneratedCode,
  showAnnotations = false,
  detectedElements = [],
  onElementUpdate,
  onElementDelete,
  onElementAdd,
  selectedElementId,
  onElementSelect,
  onRegenerateCode,
  onClearAllElements,
  selectedNiche = 'auto',
  onNicheChange,
}: SketchCanvasProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [zoom, setZoom] = useState(100)
  const [selectedTool, setSelectedTool] = useState<"move" | "select" | "annotate" | "add">("move")
  const [apiKey, setApiKey] = useState(process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || "")
  const [draggingElement, setDraggingElement] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDrawingNew, setIsDrawingNew] = useState(false)
  const [newElementStart, setNewElementStart] = useState({ x: 0, y: 0 })
  const [newElementEnd, setNewElementEnd] = useState({ x: 0, y: 0 })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  // processImageFile must be defined BEFORE handleDrop/handleFileSelect to avoid stale closures
  const processImageFile = useCallback(
    async (file: File) => {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const imageUrl = e.target?.result as string
        setSketchImage(imageUrl)

        console.log("[Sketch2Code] Starting AI analysis...")
        console.log("[Sketch2Code] Selected niche:", selectedNiche)
        setIsProcessing(true)
        setProcessingProgress(0)

        const progressInterval = setInterval(() => {
          setProcessingProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval)
              return 90
            }
            return prev + 10
          })
        }, 300)

        try {
          // Load image to canvas
          const img = new Image()
          img.src = imageUrl

          await new Promise((resolve) => {
            img.onload = resolve
          })

          const canvas = document.createElement('canvas')
          canvas.width = img.width
          canvas.height = img.height
          const ctx = canvas.getContext('2d')!
          ctx.drawImage(img, 0, 0)

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const imageBase64 = canvas.toDataURL('image/png').split(',')[1]

          // Step 1: Detect regions
          const sketchAnalyzer = new SketchAnalyzer()
          const initialAnalysis = await sketchAnalyzer.analyze(
            imageData,
            canvas.width,
            canvas.height
          )

          console.log("[Sketch2Code] Detected regions:", initialAnalysis.elements.length)

          // Step 2: Classify with AI
          const deepseekAnalyzer = new DeepSeekAnalyzer(apiKey)
          const aiResult = await deepseekAnalyzer.analyzeWithAI(
            imageBase64,
            initialAnalysis.elements
          )

          console.log("[Sketch2Code] AI classification complete:", aiResult)

          // Step 3: Convert to standard format
          const finalAnalysis = deepseekAnalyzer.convertToAnalysisResult(aiResult)

          clearInterval(progressInterval)
          setProcessingProgress(100)

          const elements = finalAnalysis.elements.map((element) => ({
            id: element.id,
            type: element.type,
            x: element.x,
            y: element.y,
            width: element.width,
            height: element.height,
            confidence: element.confidence,
            label: element.label || element.type,
            properties: element.properties,
          }))

          console.log("[Sketch2Code] Final elements:", elements)
          setDetectedElements(elements)

          // Step 4: Generate code
          const currentNiche = finalAnalysis.niche || selectedNiche
          console.log(`[Sketch2Code] Generating code for niche: ${currentNiche}`)

          let generatedCode = ""
          // ONLY use Direct Vision-to-Code if the niche is 'general' or 'auto' (no specialized niche detected)
          if (currentNiche === 'general' || currentNiche === 'auto') {
            console.log("[Sketch2Code] No specialized niche found. Using Direct Vision-to-Code.")
            const visionResult = await deepseekAnalyzer.generateCodeWithVision(imageBase64, currentNiche)
            generatedCode = visionResult.content
          } else {
            console.log(`[Sketch2Code] Specialized niche detected: ${currentNiche}. Prioritizing template.`)
            generatedCode = generateReactFromDeepSeek(aiResult)
          }

          setGeneratedCode(generatedCode)

          setTimeout(() => {
            setIsProcessing(false)
            setActiveTab("canvas")
          }, 500)
        } catch (error) {
          console.error("[Sketch2Code] Analysis failed:", error)
          clearInterval(progressInterval)
          setIsProcessing(false)

          // Fallback elements
          const fallbackElements = [
            {
              id: "header",
              type: "header",
              x: 50,
              y: 50,
              width: 900,
              height: 60,
              confidence: 0.8,
              label: "Header Section",
              properties: { text: "Header Content", variant: "header" },
            },
            {
              id: "main-content",
              type: "container",
              x: 50,
              y: 150,
              width: 900,
              height: 300,
              confidence: 0.7,
              label: "Main Content Area",
              properties: { variant: "content" },
            },
            {
              id: "footer",
              type: "footer",
              x: 50,
              y: 500,
              width: 900,
              height: 50,
              confidence: 0.8,
              label: "Footer Section",
              properties: { text: "Footer Content", variant: "footer" },
            },
          ]
          setDetectedElements(fallbackElements)

          const fallbackCode = `import React from 'react';

export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white p-4">
        <h1 className="text-xl font-bold">Header Content</h1>
      </header>
      <main className="p-8">
        <h2 className="text-2xl font-bold mb-4">Main Content</h2>
        <p>Content goes here...</p>
      </main>
      <footer className="border-t border-gray-200 bg-white p-4">
        <p className="text-gray-600">Footer Content</p>
      </footer>
    </div>
  );
}`
          setGeneratedCode(fallbackCode)
        }
      }
      reader.readAsDataURL(file)
    },
    [setSketchImage, setIsProcessing, setDetectedElements, setGeneratedCode, setActiveTab, apiKey, selectedNiche],
  )

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find((file) => file.type.startsWith("image/"))

    if (imageFile) {
      processImageFile(imageFile)
    }
  }, [processImageFile])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      processImageFile(file)
    }
  }, [processImageFile])

  const tools = [
    { id: "move", icon: Move, label: "Move" },
    { id: "select", icon: Square, label: "Select" },
    { id: "annotate", icon: Type, label: "Annotate" },
    { id: "add", icon: Plus, label: "Add Element" },
  ] as const

  // Drag handlers for elements
  const handleElementMouseDown = (e: React.MouseEvent, elementId: string) => {
    if (selectedTool !== 'select') return
    e.stopPropagation()

    const element = detectedElements.find(el => el.id === elementId)
    if (!element) return

    onElementSelect?.(elementId)
    setDraggingElement(elementId)

    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const scale = zoom / 100
      setDragOffset({
        x: (e.clientX - rect.left) / scale - element.x,
        y: (e.clientY - rect.top) / scale - element.y
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingElement && selectedTool === 'select') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        const newX = Math.max(0, (e.clientX - rect.left) / scale - dragOffset.x)
        const newY = Math.max(0, (e.clientY - rect.top) / scale - dragOffset.y)

        onElementUpdate?.(draggingElement, { x: newX, y: newY })
      }
    } else if (isDrawingNew && selectedTool === 'add') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        setNewElementEnd({
          x: (e.clientX - rect.left) / scale,
          y: (e.clientY - rect.top) / scale
        })
      }
    }
  }

  const handleMouseUp = () => {
    if (draggingElement) {
      setDraggingElement(null)
    }
    if (isDrawingNew && selectedTool === 'add') {
      const width = Math.abs(newElementEnd.x - newElementStart.x)
      const height = Math.abs(newElementEnd.y - newElementStart.y)

      if (width > 20 && height > 20) {
        const newElement = {
          id: `element-${Date.now()}`,
          type: 'container',
          x: Math.min(newElementStart.x, newElementEnd.x),
          y: Math.min(newElementStart.y, newElementEnd.y),
          width,
          height,
          confidence: 1,
          label: 'New Element',
        }
        onElementAdd?.(newElement)
      }
      setIsDrawingNew(false)
    }
  }

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (selectedTool === 'add') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        const x = (e.clientX - rect.left) / scale
        const y = (e.clientY - rect.top) / scale
        setNewElementStart({ x, y })
        setNewElementEnd({ x, y })
        setIsDrawingNew(true)
      }
    } else if (selectedTool === 'select') {
      onElementSelect?.(null) // Deselect when clicking canvas
    }
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't handle keys when focused on input/textarea elements
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return
    }

    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selectedElementId) {
        e.preventDefault()
        onElementDelete?.(selectedElementId)
        onElementSelect?.(null)
      }
    }
  }, [selectedElementId, onElementDelete, onElementSelect])

  // Add keyboard listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  if (!sketchImage) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border p-4">
          <h2 className="text-lg font-semibold">Upload Your Sketch</h2>
          <p className="text-sm text-muted-foreground">
            Upload a hand-drawn wireframe or sketch to convert it into code
          </p>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">

          <Card
            className={cn(
              "border-2 border-dashed transition-colors min-h-[350px]",
              isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25",
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-xl font-semibold mb-2">Drop your sketch here</h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Drag and drop your wireframe image, or click to browse files. Supports JPG, PNG, and other image
                formats.
              </p>

              <div className="flex gap-3">
                <Button onClick={() => fileInputRef.current?.click()}>
                  <FileImage className="w-4 h-4 mr-2" />
                  Browse Files
                </Button>
              </div>

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Zap className="w-6 h-6 text-chart-1" />
                  </div>
                  <p className="text-xs text-muted-foreground">AI-Powered Detection</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <FileImage className="w-6 h-6 text-chart-2" />
                  </div>
                  <p className="text-xs text-muted-foreground">Multiple Formats</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <RotateCcw className="w-6 h-6 text-chart-3" />
                  </div>
                  <p className="text-xs text-muted-foreground">Real-time Preview</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">{showAnnotations ? "Sketch Analysis" : "Processing Sketch"}</h2>
            <p className="text-sm text-muted-foreground">
              {showAnnotations ? `Detected ${detectedElements.length} UI elements` : "Analyzing your wireframe with AI"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{zoom}%</Badge>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(25, zoom - 25))}>
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(200, zoom + 25))}>
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSketchImage(null)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {processingProgress > 0 && processingProgress < 100 && (
          <div className="mt-3">
            <Progress value={processingProgress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {processingProgress < 30
                ? "Detecting regions..."
                : processingProgress < 60
                  ? "AI classifying elements..."
                  : processingProgress < 90
                    ? "Generating code structure..."
                    : "Finalizing component..."}
            </p>
          </div>
        )}
      </div>

      {showAnnotations && (
        <div className="border-b border-border p-2">
          <div className="flex items-center gap-1">
            {tools.map((tool) => (
              <Button
                key={tool.id}
                variant={selectedTool === tool.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedTool(tool.id)}
              >
                <tool.icon className="w-4 h-4 mr-1" />
                {tool.label}
              </Button>
            ))}

            {/* Separator */}
            <div className="w-px h-6 bg-border mx-2" />


            {/* Regenerate Code Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRegenerateCode?.()}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Apply Changes
            </Button>

            {/* Clear All Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onClearAllElements?.()}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <XCircle className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          </div>
        </div>
      )}

      <div
        className="flex-1 overflow-auto bg-muted/20 sketch-canvas"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="p-8">
          <div
            ref={containerRef}
            className={cn(
              "relative mx-auto bg-white rounded-lg shadow-lg",
              selectedTool === 'add' && "cursor-crosshair",
              selectedTool === 'select' && "cursor-pointer"
            )}
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "top left",
            }}
            onMouseDown={handleCanvasMouseDown}
          >
            <img
              src={sketchImage || "/placeholder.svg"}
              alt="Uploaded sketch"
              className="max-w-full h-auto rounded-lg pointer-events-none"
            />

            {showAnnotations &&
              detectedElements.map((element) => (
                <div
                  key={element.id}
                  className={cn(
                    "absolute border-2 rounded transition-all",
                    selectedElementId === element.id
                      ? "border-blue-500 bg-blue-500/20 ring-2 ring-blue-500 ring-offset-2"
                      : "border-primary bg-primary/10 hover:border-blue-400 hover:bg-blue-400/10",
                    draggingElement === element.id && "opacity-70",
                    selectedTool === 'select' && "cursor-move"
                  )}
                  style={{
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                  }}
                  onMouseDown={(e) => handleElementMouseDown(e, element.id)}
                >
                  <div className={cn(
                    "absolute -top-6 left-0 text-xs px-2 py-1 rounded whitespace-nowrap flex items-center gap-1",
                    selectedElementId === element.id
                      ? "bg-blue-500 text-white"
                      : "bg-primary text-primary-foreground"
                  )}>
                    {selectedTool === 'select' && (
                      <GripVertical className="w-3 h-3 opacity-60" />
                    )}
                    {element.label} ({Math.round(element.confidence * 100)}%)
                  </div>

                  {/* Resize handles for selected element */}
                  {selectedElementId === element.id && selectedTool === 'select' && (
                    <>
                      <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-blue-500 rounded-sm cursor-se-resize" />
                      <div className="absolute -left-1 -bottom-1 w-3 h-3 bg-blue-500 rounded-sm cursor-sw-resize" />
                      <div className="absolute -right-1 -top-1 w-3 h-3 bg-blue-500 rounded-sm cursor-ne-resize" />
                      <div className="absolute -left-1 -top-1 w-3 h-3 bg-blue-500 rounded-sm cursor-nw-resize" />
                    </>
                  )}
                </div>
              ))}

            {/* Preview rectangle when drawing new element */}
            {isDrawingNew && (
              <div
                className="absolute border-2 border-dashed border-blue-500 bg-blue-500/10 rounded"
                style={{
                  left: Math.min(newElementStart.x, newElementEnd.x),
                  top: Math.min(newElementStart.y, newElementEnd.y),
                  width: Math.abs(newElementEnd.x - newElementStart.x),
                  height: Math.abs(newElementEnd.y - newElementStart.y),
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
```

## components/theme-customizer.tsx

```typescript
"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Send, Loader2, Trash2, Copy, Check } from "lucide-react"
import { callWithFallback } from "@/lib/api-fallback"

interface ThemeCustomizerProps {
  generatedCode: string
  setGeneratedCode: (code: string) => void
  codeType: "react" | "html"
}

interface Message {
  role: "user" | "assistant"
  content: string
}

export function ThemeCustomizer({ generatedCode, setGeneratedCode, codeType }: ThemeCustomizerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI Code Assistant. Tell me what you'd like to change in your code. For example:\n\n• \"Make the buttons rounded\"\n• \"Change primary color to purple\"\n• \"Add a dark mode toggle\"\n• \"Make the layout 2 columns instead of 3\"\n\nJust describe what you want!"
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ""

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")

    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const systemPrompt = `You are an expert Frontend Developer and code modification assistant. 
The user has generated ${codeType === "react" ? "React" : "HTML"} code and wants to modify it.

## CURRENT CODE:
\`\`\`${codeType === "react" ? "tsx" : "html"}
${generatedCode}
\`\`\`

## YOUR CAPABILITIES:
You can do ANYTHING the user asks, including:

### STYLING CHANGES:
- Colors: "make buttons green" → change bg-blue-600 to bg-green-600
- Layout: "2 columns" → change grid-cols-3 to grid-cols-2
- Typography: "bigger text" → change text-xl to text-2xl
- Spacing: "more padding" → change p-4 to p-8
- Borders: "rounded corners" → add rounded-lg

### CONTENT ADDITIONS:
- "Add books to Fiction section" → Add new book cards/items under Fiction
- "Add more menu items" → Add new menu items with names and prices
- "Add a new section for Reviews" → Create entire new section
- "Add testimonials" → Create testimonial cards with quotes

### INTERACTIVITY:
- "Make the Fiction button show fiction books" → Add onClick state management
- "Add a search bar that filters" → Add filter functionality
- "Add tab switching" → Add useState and conditional rendering

### STRUCTURE CHANGES:
- "Add a sidebar" → Create sidebar component
- "Add footer links" → Add footer with link columns
- "Add a contact form" → Create form with inputs

## RULES:
1. UNDERSTAND the user's intent, even if grammar isn't perfect
2. EXECUTE the change completely - don't just explain
3. Return the COMPLETE modified code in a code block
4. ALWAYS USE \`export default function GeneratedComponent () {\` as the main export.
5. NEVER use placeholders like "... rest of code ..."
6. Keep all existing functionality unless asked to remove
7. Use Tailwind CSS for styling and maintain a high-fidelity, premium aesthetic.
8. If the user asks for new content, generate realistic placeholder data matching their niche.

## RESPONSE FORMAT:
Return ONLY the complete transformed code wrapped in:
\`\`\`${codeType === "react" ? "tsx" : "html"}
// complete code here
\`\`\``

      const result = await callWithFallback({
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.slice(1),
          { role: "user", content: userMessage }
        ],
        maxTokens: 8000,
        temperature: 0.3,
        apiKey,
        preferredModel: "google/gemini-2.5-flash"
      })

      const aiResponse = result.content

      // Extract code from response
      const codeMatch = aiResponse.match(/```(?:tsx|html|typescript|javascript)?\n([\s\S]*?)\n```/)

      if (codeMatch && codeMatch[1]) {
        const newCode = codeMatch[1].trim()
        setGeneratedCode(newCode)
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "✅ Code updated! Check the Code Editor tab to see the changes."
        }])
      } else {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: aiResponse
        }])
      }
    } catch (error) {
      console.error("AI Assistant error:", error)
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, I couldn't process that request."
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat cleared! What would you like to change in your code?"
      }
    ])
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(generatedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5" />
            AI Code Assistant
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={copyCode}>
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={clearChat}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Describe how you want to modify your code
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4 gap-4 min-h-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-4" ref={scrollRef}>
          <div className="space-y-4 pb-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-4 py-2 ${message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                    }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-4 py-2 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <p className="text-sm">Thinking...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="E.g., 'Make buttons purple' or 'Change to 2 columns'"
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>

        {!apiKey && (
          <div className="text-xs text-destructive bg-destructive/10 p-2 rounded">
            ⚠️ No API key found. Add NEXT_PUBLIC_OPENROUTER_API_KEY to your .env.local
          </div>
        )}
      </CardContent>
    </Card>
  )
}
```

## components/theme-provider.tsx

```typescript
'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

```

## components/tools-panel.tsx

```typescript
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Sparkles, Wand2, CheckCircle2 } from "lucide-react"
import { AnalysisPanel } from "./analysis-panel"
import { ThemeCustomizer } from "./theme-customizer"
import type { AnalysisResult } from "@/lib/sketch-analyzer"

interface ToolsPanelProps {
    activeTab: "upload" | "canvas" | "code" | "preview"
    detectedElements: any[]
    setDetectedElements: (elements: any[]) => void
    generatedCode: string
    setGeneratedCode: (code: string) => void
    codeType: "react" | "html"
    sketchImage: string | null
}

export function ToolsPanel({
    activeTab,
    detectedElements,
    setDetectedElements,
    generatedCode,
    setGeneratedCode,
    codeType,
    sketchImage,
}: ToolsPanelProps) {
    // Mock analysis result for the analysis panel
    const mockAnalysisResult: AnalysisResult | null =
        detectedElements.length > 0
            ? {
                elements: detectedElements.map((element, index) => ({
                    id: element.id || `element-${index}`,
                    type: element.type || "container",
                    x: element.x || 0,
                    y: element.y || 0,
                    width: element.width || 100,
                    height: element.height || 40,
                    confidence: element.confidence || 0.8,
                    label: element.label || `Element ${index + 1}`,
                    properties: {
                        text: element.text || element.properties?.text || undefined,
                        placeholder: element.placeholder || element.properties?.placeholder || undefined,
                        variant: element.variant || element.properties?.variant || "default",
                        size: element.size || element.properties?.size || "medium",
                        color: element.color || element.properties?.color || undefined,
                        alignment: element.alignment || element.properties?.alignment || "left",
                    },
                })),
                layout: {
                    type: "flex",
                    gap: 16,
                },
                theme: {
                    primaryColor: "#0891b2",
                    secondaryColor: "#6366f1",
                    textColor: "#4b5563",
                    backgroundColor: "#ffffff",
                },
                colors: {
                    primary: "#0891b2",
                    secondary: "#6366f1",
                    background: "#ffffff",
                    text: "#4b5563",
                },
                responsive: true,
                complexity: "medium",
                suggestions: [
                    "Consider adding more spacing between elements",
                    "UI elements detected and ready for code generation",
                ],
            }
            : null

    const handleElementToggle = (elementId: string, visible: boolean) => {
        console.log(`Toggle element ${elementId}: ${visible}`)
    }

    const handleElementEdit = (elementId: string, properties: any) => {
        console.log(`Edit element ${elementId}:`, properties)
    }

    const handleElementDelete = (elementId: string) => {
        const updatedElements = detectedElements.filter((el) => el.id !== elementId)
        setDetectedElements(updatedElements)
    }

    if (activeTab === "upload") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                                <Lightbulb className="w-4 h-4 text-white" />
                            </div>
                            Getting Started
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-teal-500" />
                                Tips for Better Results
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-2">
                                {[
                                    "Use clear, high-contrast sketches",
                                    "Draw UI elements with distinct shapes",
                                    "Label buttons and inputs clearly",
                                    "Keep layouts simple and organized"
                                ].map((tip, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                                <Wand2 className="w-4 h-4 text-teal-500" />
                                Supported Elements
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {["Buttons", "Inputs", "Text", "Images", "Cards", "Forms", "Nav", "Footer"].map((element) => (
                                    <Badge
                                        key={element}
                                        variant="secondary"
                                        className="text-[10px] bg-teal-50 border border-teal-200 text-teal-700 hover:bg-teal-100 transition-all cursor-default"
                                    >
                                        {element}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {/* Pro Tip */}
                        <div className="p-3 rounded-xl bg-teal-50 border border-teal-200">
                            <p className="text-xs text-muted-foreground">
                                💡 <span className="font-medium text-foreground">Pro Tip:</span> For best results, use sketching tools like Excalidraw or even hand-drawn sketches with clear lines.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    // Canvas tab - Analysis Results panel
    if (activeTab === "canvas") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl">
                <AnalysisPanel
                    analysisResult={mockAnalysisResult}
                    onElementToggle={handleElementToggle}
                    onElementEdit={handleElementEdit}
                    onElementDelete={handleElementDelete}
                />
            </div>
        )
    }

    if (activeTab === "code") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <ThemeCustomizer generatedCode={generatedCode} setGeneratedCode={setGeneratedCode} codeType={codeType} />
            </div>
        )
    }

    if (activeTab === "preview") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <ThemeCustomizer generatedCode={generatedCode} setGeneratedCode={setGeneratedCode} codeType={codeType} />
            </div>
        )
    }

    return null
}

```

## components/ui/accordion.tsx

```typescript
'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDownIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-b last:border-b-0', className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...props}
    >
      <div className={cn('pt-0 pb-4', className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

```

## components/ui/alert-dialog.tsx

```typescript
'use client'

import * as React from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

function AlertDialog({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(
          'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg',
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn('flex flex-col gap-2 text-center sm:text-left', className)}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn('text-lg font-semibold', className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action>) {
  return (
    <AlertDialogPrimitive.Action
      className={cn(buttonVariants(), className)}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel
      className={cn(buttonVariants({ variant: 'outline' }), className)}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}

```

## components/ui/alert.tsx

```typescript
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const alertVariants = cva(
  'relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current',
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        destructive:
          'text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight',
        className,
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed',
        className,
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }

```

## components/ui/aspect-ratio.tsx

```typescript
'use client'

import * as AspectRatioPrimitive from '@radix-ui/react-aspect-ratio'

function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
}

export { AspectRatio }

```

## components/ui/avatar.tsx

```typescript
'use client'

import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'

import { cn } from '@/lib/utils'

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        'relative flex size-8 shrink-0 overflow-hidden rounded-full',
        className,
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('aspect-square size-full', className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted flex size-full items-center justify-center rounded-full',
        className,
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }

```

## components/ui/badge.tsx

```typescript
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }

```

## components/ui/breadcrumb.tsx

```typescript
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { ChevronRight, MoreHorizontal } from 'lucide-react'

import { cn } from '@/lib/utils'

function Breadcrumb({ ...props }: React.ComponentProps<'nav'>) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5',
        className,
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn('hover:text-foreground transition-colors', className)}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('text-foreground font-normal', className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('[&>svg]:size-3.5', className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}

```

## components/ui/button.tsx

```typescript
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        destructive:
          'bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

```

## components/ui/calendar.tsx

```typescript
'use client'

import * as React from 'react'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react'
import { DayButton, DayPicker, getDefaultClassNames } from 'react-day-picker'

import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost',
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>['variant']
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        'bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent',
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString('default', { month: 'short' }),
        ...formatters,
      }}
      classNames={{
        root: cn('w-fit', defaultClassNames.root),
        months: cn(
          'flex gap-4 flex-col md:flex-row relative',
          defaultClassNames.months,
        ),
        month: cn('flex flex-col w-full gap-4', defaultClassNames.month),
        nav: cn(
          'flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between',
          defaultClassNames.nav,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          'size-(--cell-size) aria-disabled:opacity-50 p-0 select-none',
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          'size-(--cell-size) aria-disabled:opacity-50 p-0 select-none',
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          'flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)',
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          'w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5',
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn(
          'relative has-focus:border-ring border border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] rounded-md',
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn(
          'absolute bg-popover inset-0 opacity-0',
          defaultClassNames.dropdown,
        ),
        caption_label: cn(
          'select-none font-medium',
          captionLayout === 'label'
            ? 'text-sm'
            : 'rounded-md pl-2 pr-1 flex items-center gap-1 text-sm h-8 [&>svg]:text-muted-foreground [&>svg]:size-3.5',
          defaultClassNames.caption_label,
        ),
        table: 'w-full border-collapse',
        weekdays: cn('flex', defaultClassNames.weekdays),
        weekday: cn(
          'text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem] select-none',
          defaultClassNames.weekday,
        ),
        week: cn('flex w-full mt-2', defaultClassNames.week),
        week_number_header: cn(
          'select-none w-(--cell-size)',
          defaultClassNames.week_number_header,
        ),
        week_number: cn(
          'text-[0.8rem] select-none text-muted-foreground',
          defaultClassNames.week_number,
        ),
        day: cn(
          'relative w-full h-full p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none',
          defaultClassNames.day,
        ),
        range_start: cn(
          'rounded-l-md bg-accent',
          defaultClassNames.range_start,
        ),
        range_middle: cn('rounded-none', defaultClassNames.range_middle),
        range_end: cn('rounded-r-md bg-accent', defaultClassNames.range_end),
        today: cn(
          'bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none',
          defaultClassNames.today,
        ),
        outside: cn(
          'text-muted-foreground aria-selected:text-muted-foreground',
          defaultClassNames.outside,
        ),
        disabled: cn(
          'text-muted-foreground opacity-50',
          defaultClassNames.disabled,
        ),
        hidden: cn('invisible', defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return (
              <ChevronLeftIcon className={cn('size-4', className)} {...props} />
            )
          }

          if (orientation === 'right') {
            return (
              <ChevronRightIcon
                className={cn('size-4', className)}
                {...props}
              />
            )
          }

          return (
            <ChevronDownIcon className={cn('size-4', className)} {...props} />
          )
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        'data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 dark:hover:text-accent-foreground flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md [&>span]:text-xs [&>span]:opacity-70',
        defaultClassNames.day,
        className,
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }

```

## components/ui/card.tsx

```typescript
import * as React from 'react'

import { cn } from '@/lib/utils'

function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn('leading-none font-semibold', className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className,
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn('px-6', className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center px-6 [.border-t]:pt-6', className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}

```

## components/ui/carousel.tsx

```typescript
'use client'

import * as React from 'react'
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: 'horizontal' | 'vertical'
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error('useCarousel must be used within a <Carousel />')
  }

  return context
}

function Carousel({
  orientation = 'horizontal',
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === 'horizontal' ? 'x' : 'y',
    },
    plugins,
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext],
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)

    return () => {
      api?.off('select', onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === 'y' ? 'vertical' : 'horizontal'),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn('relative', className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          'flex',
          orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        'min-w-0 shrink-0 grow-0 basis-full',
        orientation === 'horizontal' ? 'pl-4' : 'pt-4',
        className,
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = 'outline',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        'absolute size-8 rounded-full',
        orientation === 'horizontal'
          ? 'top-1/2 -left-12 -translate-y-1/2'
          : '-top-12 left-1/2 -translate-x-1/2 rotate-90',
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = 'outline',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        'absolute size-8 rounded-full',
        orientation === 'horizontal'
          ? 'top-1/2 -right-12 -translate-y-1/2'
          : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90',
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}

```

## components/ui/chart.tsx

```typescript
'use client'

import * as React from 'react'
import * as RechartsPrimitive from 'recharts'

import { cn } from '@/lib/utils'

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: '', dark: '.dark' } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />')
  }

  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >['children']
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
          className,
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme || config.color,
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ||
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join('\n')}
}
`,
          )
          .join('\n'),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = 'dot',
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<'div'> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: 'line' | 'dot' | 'dashed'
    nameKey?: string
    labelKey?: string
  }) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = `${labelKey || item?.dataKey || item?.name || 'value'}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      !labelKey && typeof label === 'string'
        ? config[label as keyof typeof config]?.label || label
        : itemConfig?.label

    if (labelFormatter) {
      return (
        <div className={cn('font-medium', labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      )
    }

    if (!value) {
      return null
    }

    return <div className={cn('font-medium', labelClassName)}>{value}</div>
  }, [
    label,
    labelFormatter,
    payload,
    hideLabel,
    labelClassName,
    config,
    labelKey,
  ])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== 'dot'

  return (
    <div
      className={cn(
        'border-border/50 bg-background grid min-w-[8rem] items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl',
        className,
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload.map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || 'value'}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)
          const indicatorColor = color || item.payload.fill || item.color

          return (
            <div
              key={item.dataKey}
              className={cn(
                '[&>svg]:text-muted-foreground flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5',
                indicator === 'dot' && 'items-center',
              )}
            >
              {formatter && item?.value !== undefined && item.name ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <>
                  {itemConfig?.icon ? (
                    <itemConfig.icon />
                  ) : (
                    !hideIndicator && (
                      <div
                        className={cn(
                          'shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)',
                          {
                            'h-2.5 w-2.5': indicator === 'dot',
                            'w-1': indicator === 'line',
                            'w-0 border-[1.5px] border-dashed bg-transparent':
                              indicator === 'dashed',
                            'my-0.5': nestLabel && indicator === 'dashed',
                          },
                        )}
                        style={
                          {
                            '--color-bg': indicatorColor,
                            '--color-border': indicatorColor,
                          } as React.CSSProperties
                        }
                      />
                    )
                  )}
                  <div
                    className={cn(
                      'flex flex-1 justify-between leading-none',
                      nestLabel ? 'items-end' : 'items-center',
                    )}
                  >
                    <div className="grid gap-1.5">
                      {nestLabel ? tooltipLabel : null}
                      <span className="text-muted-foreground">
                        {itemConfig?.label || item.name}
                      </span>
                    </div>
                    {item.value && (
                      <span className="text-foreground font-mono font-medium tabular-nums">
                        {item.value.toLocaleString()}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = 'bottom',
  nameKey,
}: React.ComponentProps<'div'> &
  Pick<RechartsPrimitive.LegendProps, 'payload' | 'verticalAlign'> & {
    hideIcon?: boolean
    nameKey?: string
  }) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-4',
        verticalAlign === 'top' ? 'pb-3' : 'pt-3',
        className,
      )}
    >
      {payload.map((item) => {
        const key = `${nameKey || item.dataKey || 'value'}`
        const itemConfig = getPayloadConfigFromPayload(config, item, key)

        return (
          <div
            key={item.value}
            className={
              '[&>svg]:text-muted-foreground flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3'
            }
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: item.color,
                }}
              />
            )}
            {itemConfig?.label}
          </div>
        )
      })}
    </div>
  )
}

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string,
) {
  if (typeof payload !== 'object' || payload === null) {
    return undefined
  }

  const payloadPayload =
    'payload' in payload &&
    typeof payload.payload === 'object' &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === 'string'
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === 'string'
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config]
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
}

```

## components/ui/checkbox.tsx

```typescript
'use client'

import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { CheckIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

```

## components/ui/collapsible.tsx

```typescript
'use client'

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'

function Collapsible({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  )
}

function CollapsibleContent({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }

```

## components/ui/command.tsx

```typescript
'use client'

import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { SearchIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        'bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md',
        className,
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn('overflow-hidden p-0', className)}
        showCloseButton={showCloseButton}
      >
        <Command className="[&_[cmdk-group-heading]]:text-muted-foreground **:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-9 items-center gap-2 border-b px-3"
    >
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto',
        className,
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-sm"
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        'text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium',
        className,
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn('bg-border -mx-1 h-px', className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}

```

## components/ui/context-menu.tsx

```typescript
'use client'

import * as React from 'react'
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu'
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function ContextMenu({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return (
    <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />
  )
}

function ContextMenuGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

function ContextMenuPortal({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Portal>) {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

function ContextMenuSub({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

function ContextMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn(
        'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md',
          className,
        )}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        'text-foreground px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}

```

## components/ui/dialog.tsx

```typescript
"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}

```

## components/ui/drawer.tsx

```typescript
'use client'

import * as React from 'react'
import { Drawer as DrawerPrimitive } from 'vaul'

import { cn } from '@/lib/utils'

function Drawer({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
        className,
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          'group/drawer-content bg-background fixed z-50 flex h-auto flex-col',
          'data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b',
          'data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t',
          'data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm',
          'data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm',
          className,
        )}
        {...props}
      >
        <div className="bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        'flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left',
        className,
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn('mt-auto flex flex-col gap-2 p-4', className)}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn('text-foreground font-semibold', className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}

```

## components/ui/dropdown-menu.tsx

```typescript
'use client'

import * as React from 'react'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md',
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        'px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}

```

## components/ui/form.tsx

```typescript
'use client'

import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { Slot } from '@radix-ui/react-slot'
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form'

import { cn } from '@/lib/utils'
import { Label } from '@/components/ui/label'

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState } = useFormContext()
  const formState = useFormState({ name: fieldContext.name })
  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) {
    throw new Error('useFormField should be used within <FormField>')
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
)

function FormItem({ className, ...props }: React.ComponentProps<'div'>) {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn('grid gap-2', className)}
        {...props}
      />
    </FormItemContext.Provider>
  )
}

function FormLabel({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField()

  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn('data-[error=true]:text-destructive', className)}
      htmlFor={formItemId}
      {...props}
    />
  )
}

function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
}

function FormDescription({ className, ...props }: React.ComponentProps<'p'>) {
  const { formDescriptionId } = useFormField()

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

function FormMessage({ className, ...props }: React.ComponentProps<'p'>) {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? '') : props.children

  if (!body) {
    return null
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn('text-destructive text-sm', className)}
      {...props}
    >
      {body}
    </p>
  )
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}

```

## components/ui/hover-card.tsx

```typescript
'use client'

import * as React from 'react'
import * as HoverCardPrimitive from '@radix-ui/react-hover-card'

import { cn } from '@/lib/utils'

function HoverCard({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

function HoverCardContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-64 origin-(--radix-hover-card-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden',
          className,
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }

```

## components/ui/input-otp.tsx

```typescript
'use client'

import * as React from 'react'
import { OTPInput, OTPInputContext } from 'input-otp'
import { MinusIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        'flex items-center gap-2 has-disabled:opacity-50',
        containerClassName,
      )}
      className={cn('disabled:cursor-not-allowed', className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn('flex items-center', className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        'data-[active=true]:border-ring data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40 aria-invalid:border-destructive data-[active=true]:aria-invalid:border-destructive dark:bg-input/30 border-input relative flex h-9 w-9 items-center justify-center border-y border-r text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md data-[active=true]:z-10 data-[active=true]:ring-[3px]',
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }

```

## components/ui/input.tsx

```typescript
import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }

```

## components/ui/label.tsx

```typescript
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }

```

## components/ui/menubar.tsx

```typescript
'use client'

import * as React from 'react'
import * as MenubarPrimitive from '@radix-ui/react-menubar'
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        'bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs',
        className,
      )}
      {...props}
    />
  )
}

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none',
        className,
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = 'start',
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[12rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-md',
          className,
        )}
        {...props}
      />
    </MenubarPortal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        'px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[inset]:pl-8',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto h-4 w-4" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      className={cn(
        'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}

```

## components/ui/navigation-menu.tsx

```typescript
import * as React from 'react'
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { cva } from 'class-variance-authority'
import { ChevronDownIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
        className,
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        'group flex flex-1 list-none items-center justify-center gap-1',
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn('relative', className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  'group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1',
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), 'group', className)}
      {...props}
    >
      {children}{' '}
      <ChevronDownIcon
        className="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        'data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 top-0 left-0 w-full p-2 pr-2.5 md:absolute md:w-auto',
        'group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:duration-200 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div
      className={'absolute top-full left-0 isolate z-50 flex justify-center'}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          'origin-top-center bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border shadow md:w-[var(--radix-navigation-menu-viewport-width)]',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        'data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden',
        className,
      )}
      {...props}
    >
      <div className="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}

```

## components/ui/pagination.tsx

```typescript
import * as React from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn('flex flex-row items-center gap-1', className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, 'size'> &
  React.ComponentProps<'a'>

function PaginationLink({
  className,
  isActive,
  size = 'icon',
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        buttonVariants({
          variant: isActive ? 'outline' : 'ghost',
          size,
        }),
        className,
      )}
      {...props}
    />
  )
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn('gap-1 px-2.5 sm:pl-2.5', className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn('gap-1 px-2.5 sm:pr-2.5', className)}
      {...props}
    >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}

```

## components/ui/popover.tsx

```typescript
'use client'

import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'

import { cn } from '@/lib/utils'

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden',
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }

```

## components/ui/progress.tsx

```typescript
"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }

```

## components/ui/radio-group.tsx

```typescript
'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn('grid gap-3', className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }

```

## components/ui/resizable.tsx

```typescript
'use client'

import * as React from 'react'
import { GripVerticalIcon } from 'lucide-react'
import * as ResizablePrimitive from 'react-resizable-panels'

import { cn } from '@/lib/utils'

function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) {
  return (
    <ResizablePrimitive.PanelGroup
      data-slot="resizable-panel-group"
      className={cn(
        'flex h-full w-full data-[panel-group-direction=vertical]:flex-col',
        className,
      )}
      {...props}
    />
  )
}

function ResizablePanel({
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.Panel>) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.PanelResizeHandle
      data-slot="resizable-handle"
      className={cn(
        'bg-border focus-visible:ring-ring relative flex w-px items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0 data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90',
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div className="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border">
          <GripVerticalIcon className="size-2.5" />
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }

```

## components/ui/scroll-area.tsx

```typescript
'use client'

import * as React from 'react'
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area'

import { cn } from '@/lib/utils'

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn('relative', className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        'flex touch-none p-px transition-colors select-none',
        orientation === 'vertical' &&
          'h-full w-2.5 border-l border-l-transparent',
        orientation === 'horizontal' &&
          'h-2.5 flex-col border-t border-t-transparent',
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="bg-border relative flex-1 rounded-full"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

export { ScrollArea, ScrollBar }

```

## components/ui/select.tsx

```typescript
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { ChevronDown, ChevronUp, Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className,
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn("px-2 py-1.5 text-sm font-semibold", className)} {...props} />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className,
    )}
    {...props}
  >
    <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}

```

## components/ui/separator.tsx

```typescript
"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className)}
    {...props}
  />
))
Separator.displayName = SeparatorPrimitive.Root.displayName

export { Separator }

```

## components/ui/sheet.tsx

```typescript
'use client'

import * as React from 'react'
import * as SheetPrimitive from '@radix-ui/react-dialog'
import { XIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
        className,
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = 'right',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: 'top' | 'right' | 'bottom' | 'left'
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
          side === 'right' &&
            'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm',
          side === 'left' &&
            'data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm',
          side === 'top' &&
            'data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b',
          side === 'bottom' &&
            'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t',
          className,
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-header"
      className={cn('flex flex-col gap-1.5 p-4', className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn('mt-auto flex flex-col gap-2 p-4', className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn('text-foreground font-semibold', className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}

```

## components/ui/sidebar.tsx

```typescript
'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, VariantProps } from 'class-variance-authority'
import { PanelLeftIcon } from 'lucide-react'

import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_MOBILE = '18rem'
const SIDEBAR_WIDTH_ICON = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

type SidebarContextProps = {
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.')
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === 'function' ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open],
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? 'expanded' : 'collapsed'

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH,
              '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            'group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === 'none') {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          'bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer text-sidebar-foreground hidden md:block"
      data-state={state}
      data-collapsible={state === 'collapsed' ? collapsible : ''}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          'relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
          'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex',
          side === 'left'
            ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
            : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
          // Adjust the padding for floating and inset variants.
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn('size-7', className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<'button'>) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        'hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex',
        'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
        '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
        'hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full',
        '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
        '[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
        className,
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<'main'>) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        'bg-background relative flex w-full flex-1 flex-col',
        'md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2',
        className,
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn('bg-background h-8 w-full shadow-none', className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn('flex flex-col gap-2 p-2', className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn('flex flex-col gap-2 p-2', className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn('bg-sidebar-border mx-2 w-auto', className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        'flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn('relative flex w-full min-w-0 flex-col p-2', className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'div'

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        'text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        'group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        // Increases the hit area of the button on mobile.
        'after:absolute after:-inset-2 md:after:hidden',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn('w-full text-sm', className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn('flex w-full min-w-0 flex-col gap-1', className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn('group/menu-item relative', className)}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  'peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        outline:
          'bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]',
      },
      size: {
        default: 'h-8 text-sm',
        sm: 'h-7 text-xs',
        lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = 'default',
  size = 'default',
  tooltip,
  className,
  ...props
}: React.ComponentProps<'button'> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot : 'button'
  const { isMobile, state } = useSidebar()

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === 'string') {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== 'collapsed' || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<'button'> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        // Increases the hit area of the button on mobile.
        'after:absolute after:-inset-2 md:after:hidden',
        'peer-data-[size=sm]/menu-button:top-1',
        'peer-data-[size=default]/menu-button:top-1.5',
        'peer-data-[size=lg]/menu-button:top-2.5',
        'group-data-[collapsible=icon]:hidden',
        showOnHover &&
          'peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0',
        className,
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        'text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none',
        'peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground',
        'peer-data-[size=sm]/menu-button:top-1',
        'peer-data-[size=default]/menu-button:top-1.5',
        'peer-data-[size=lg]/menu-button:top-2.5',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<'div'> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn('flex h-8 items-center gap-2 rounded-md px-2', className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            '--skeleton-width': width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        'border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn('group/menu-sub-item relative', className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = 'md',
  isActive = false,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  asChild?: boolean
  size?: 'sm' | 'md'
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
        'data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground',
        size === 'sm' && 'text-xs',
        size === 'md' && 'text-sm',
        'group-data-[collapsible=icon]:hidden',
        className,
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}

```

## components/ui/skeleton.tsx

```typescript
import { cn } from '@/lib/utils'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('bg-accent animate-pulse rounded-md', className)}
      {...props}
    />
  )
}

export { Skeleton }

```

## components/ui/slider.tsx

```typescript
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("relative flex w-full touch-none select-none items-center", className)}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }

```

## components/ui/sonner.tsx

```typescript
'use client'

import { useTheme } from 'next-themes'
import { Toaster as Sonner, ToasterProps } from 'sonner'

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }

```

## components/ui/switch.tsx

```typescript
"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }

```

## components/ui/table.tsx

```typescript
'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn('w-full caption-bottom text-sm', className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn('[&_tr]:border-b', className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'bg-muted/50 border-t font-medium [&>tr]:last:border-b-0',
        className,
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors',
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn('text-muted-foreground mt-4 text-sm', className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}

```

## components/ui/tabs.tsx

```typescript
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className,
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className,
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }

```

## components/ui/textarea.tsx

```typescript
import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }

```

## components/ui/toast.tsx

```typescript
'use client'

import * as React from 'react'
import * as ToastPrimitives from '@radix-ui/react-toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'

import { cn } from '@/lib/utils'

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
      className,
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
  {
    variants: {
      variant: {
        default: 'border bg-background text-foreground',
        destructive:
          'destructive group border-destructive bg-destructive text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  )
})
Toast.displayName = ToastPrimitives.Root.displayName

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      'inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive',
      className,
    )}
    {...props}
  />
))
ToastAction.displayName = ToastPrimitives.Action.displayName

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      'absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600',
      className,
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
))
ToastClose.displayName = ToastPrimitives.Close.displayName

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn('text-sm font-semibold', className)}
    {...props}
  />
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn('text-sm opacity-90', className)}
    {...props}
  />
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}

```

## components/ui/toaster.tsx

```typescript
'use client'

import { useToast } from '@/hooks/use-toast'
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast'

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}

```

## components/ui/toggle-group.tsx

```typescript
'use client'

import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { toggleVariants } from '@/components/ui/toggle'

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({
  size: 'default',
  variant: 'default',
})

function ToggleGroup({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      className={cn(
        'group/toggle-group flex w-fit items-center rounded-md data-[variant=outline]:shadow-xs',
        className,
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        'min-w-0 flex-1 shrink-0 rounded-none shadow-none first:rounded-l-md last:rounded-r-md focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l',
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }

```

## components/ui/toggle.tsx

```typescript
'use client'

import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium hover:bg-muted hover:text-muted-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none transition-[color,box-shadow] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap",
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline:
          'border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-9 px-2 min-w-9',
        sm: 'h-8 px-1.5 min-w-8',
        lg: 'h-10 px-2.5 min-w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }

```

## components/ui/tooltip.tsx

```typescript
'use client'

import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'

import { cn } from '@/lib/utils'

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          'bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance',
          className,
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }

```

## components/ui/use-mobile.tsx

```typescript
import * as React from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return !!isMobile
}

```

## components/ui/use-toast.ts

```typescript
'use client'

// Inspired by react-hot-toast library
import * as React from 'react'

import type { ToastActionElement, ToastProps } from '@/components/ui/toast'

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: 'ADD_TOAST',
  UPDATE_TOAST: 'UPDATE_TOAST',
  DISMISS_TOAST: 'DISMISS_TOAST',
  REMOVE_TOAST: 'REMOVE_TOAST',
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType['ADD_TOAST']
      toast: ToasterToast
    }
  | {
      type: ActionType['UPDATE_TOAST']
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType['DISMISS_TOAST']
      toastId?: ToasterToast['id']
    }
  | {
      type: ActionType['REMOVE_TOAST']
      toastId?: ToasterToast['id']
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: 'REMOVE_TOAST',
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case 'UPDATE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t,
        ),
      }

    case 'DISMISS_TOAST': {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      }
    }
    case 'REMOVE_TOAST':
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, 'id'>

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: 'UPDATE_TOAST',
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id })

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: 'DISMISS_TOAST', toastId }),
  }
}

export { useToast, toast }

```

## lib/api-fallback.ts

```typescript
// Shared API fallback utility for OpenRouter calls
// Automatically tries backup models when rate limited (429) or model unavailable

// ============ TEXT-ONLY MODELS (for code gen, theme customizer, design enhancer) ============
const PRIMARY_MODEL = 'google/gemini-2.5-pro'

const BACKUP_MODELS = [
    'google/gemini-2.5-flash',
    'google/gemini-2.5-flash-lite',
    'google/gemini-3.1-pro-preview',
    'google/gemini-2.5-pro-exp-03-25',
    'google/gemini-3.1-flash-lite-preview',
    'google/gemini-2.5-flash-lite-preview-09-2025',
    'google/gemini-2.5-flash-preview-09-2025',
    'google/gemini-3-flash-preview',
    'google/gemma-7b-it',
    'google/gemma-3-27b-it:free',
    'google/gemma-3-12b-it:free',
    'google/gemma-3-4b-it:free',
    'meta-llama/llama-3.2-11b-vision-instruct:free',
    'qwen/qwen2.5-vl-32b-instruct:free',
    'nvidia/nemotron-nano-12b-2-vl:free',
]

const ALL_MODELS = [PRIMARY_MODEL, ...BACKUP_MODELS]

// ============ VISION-CAPABLE MODELS (for sketch analysis with images) ============
const PRIMARY_VISION_MODEL = 'google/gemini-2.5-pro'

const BACKUP_VISION_MODELS = [
    'google/gemini-2.5-flash',
    'google/gemini-2.5-flash-lite',
    'google/gemini-3.1-pro-preview',
    'google/gemini-2.5-pro-exp-03-25',
    'google/gemini-3.1-flash-lite-preview',
    'google/gemini-2.5-flash-lite-preview-09-2025',
    'google/gemini-2.5-flash-preview-09-2025',
    'google/gemini-3-flash-preview',
    'google/gemma-7b-it',
    'google/gemma-3-27b-it:free',
    'google/gemma-3-12b-it:free',
    'google/gemma-3-4b-it:free',
    'meta-llama/llama-3.2-11b-vision-instruct:free',
    'meta-llama/llama-3.2-90b-vision-instruct:free',
]

const ALL_VISION_MODELS = [PRIMARY_VISION_MODEL, ...BACKUP_VISION_MODELS]

// ============ SHARED TYPES ============
interface FallbackOptions {
    messages: Array<{ role: string; content: string }>
    maxTokens?: number
    temperature?: number
    apiKey: string
    preferredModel?: string // New: allow specifying a model to try first
}

interface FallbackVisionOptions {
    messages: Array<{ role: string; content: any }>  // content can be string or array with image_url
    maxTokens?: number
    temperature?: number
    apiKey: string
}

// ============ TEXT-ONLY FALLBACK (code gen, theme, design enhancer) ============
export async function callWithFallback(options: FallbackOptions): Promise<{
    content: string
    model: string
}> {
    const { messages, maxTokens = 8000, temperature = 0.3, apiKey, preferredModel } = options

    // Create the final list of models to try
    let modelsToTry = [...ALL_MODELS]
    if (preferredModel && !modelsToTry.includes(preferredModel)) {
        modelsToTry = [preferredModel, ...modelsToTry]
    } else if (preferredModel) {
        // Move preferred model to front
        modelsToTry = [preferredModel, ...modelsToTry.filter(m => m !== preferredModel)]
    }

    for (let i = 0; i < modelsToTry.length; i++) {
        const model = modelsToTry[i]
        console.log(`[API Fallback] Trying model ${i + 1}/${modelsToTry.length}: ${model}`)

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'Sketch2Code'
                },
                body: JSON.stringify({
                    model,
                    messages,
                    max_tokens: maxTokens,
                    temperature
                })
            })

            // If rate limited (429) or model unavailable (404), try next model
            if (response.status === 429 || response.status === 404) {
                const errorText = await response.text()
                console.warn(`[API Fallback] Model ${model} returned ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            // For other errors, try next model too
            if (!response.ok) {
                const errorText = await response.text()
                console.error(`[API Fallback] Model ${model} error ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            const data = await response.json()
            const content = data.choices?.[0]?.message?.content || ''

            if (!content) {
                console.warn(`[API Fallback] Model ${model} returned empty content, trying next...`)
                continue
            }

            console.log(`[API Fallback] ✅ Success with model: ${model}`)
            return { content, model }
        } catch (error) {
            console.error(`[API Fallback] Model ${model} network error:`, error)
            continue
        }
    }

    throw new Error('All AI models are rate limited or unavailable. Please try again in a few minutes.')
}

// ============ VISION FALLBACK (sketch analysis with image input) ============
export async function callWithFallbackVision(options: FallbackVisionOptions): Promise<{
    content: string
    model: string
}> {
    const { messages, maxTokens = 4000, temperature = 0.3, apiKey } = options

    for (let i = 0; i < ALL_VISION_MODELS.length; i++) {
        const model = ALL_VISION_MODELS[i]
        console.log(`[API Fallback Vision] Trying model ${i + 1}/${ALL_VISION_MODELS.length}: ${model}`)

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
                    'X-Title': 'Sketch2Code'
                },
                body: JSON.stringify({
                    model,
                    messages,
                    max_tokens: maxTokens,
                    temperature
                })
            })

            // If rate limited (429) or model unavailable (404), try next model
            if (response.status === 429 || response.status === 404) {
                const errorText = await response.text()
                console.warn(`[API Fallback Vision] Model ${model} returned ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            // For other errors, try next model too
            if (!response.ok) {
                const errorText = await response.text()
                console.error(`[API Fallback Vision] Model ${model} error ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            const data = await response.json()
            const content = data.choices?.[0]?.message?.content || ''

            if (!content) {
                console.warn(`[API Fallback Vision] Model ${model} returned empty content, trying next...`)
                continue
            }

            console.log(`[API Fallback Vision] ✅ Success with model: ${model}`)
            return { content, model }
        } catch (error) {
            console.error(`[API Fallback Vision] Model ${model} network error:`, error)
            continue
        }
    }

    throw new Error('All vision AI models are rate limited or unavailable. Please try again in a few minutes.')
}

export { PRIMARY_MODEL, BACKUP_MODELS, ALL_MODELS, PRIMARY_VISION_MODEL, BACKUP_VISION_MODELS, ALL_VISION_MODELS }

```

## lib/code-generator.tsx

```typescript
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
```

## lib/deepseek-analyzer.ts

```typescript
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
```

## lib/deepseek-code-generator.tsx

```typescript
// deepseek-code-generator.tsx
// Dynamic code generators that adapt to sketch content

import type { DeepSeekAnalysisResult, DeepSeekElement } from "./deepseek-analyzer"

// Main export - generates dynamic semantic layout based on detected elements
export function generateReactFromDeepSeek(analysis: DeepSeekAnalysisResult, nicheOverride?: string): string {
  const { elements } = analysis

  // Categorize elements by position and type  
  const headerY = 80 // Elements with y < 80 are definitely header
  const footerY = 450 // Elements below this might be footer

  const allText = elements.filter(el => el.type === 'text')
  const allButtons = elements.filter(el => el.type === 'button')
  const allCards = elements.filter(el => el.type === 'card' || el.type === 'container')
  const allHeaders = elements.filter(el => el.type === 'header')

  // Try to find header element and extract text from it
  const headerElement = allHeaders[0]
  let headerContentText = headerElement?.label || headerElement?.properties?.text || ''

  // More aggressive header Y threshold - include more content
  const effectiveHeaderY = headerElement ? (headerElement.y + headerElement.height) : 120

  // Also check for text elements that are in the header area
  const headerAreaText = allText.filter(el => el.y < effectiveHeaderY)

  // Parse brand and nav links from header content
  let brandName = 'Brand'
  let navLinks: string[] = []

  // Find common nav link patterns
  const navLinkPatterns = ['home', 'about', 'contact', 'services', 'products', 'pricing', 'blog', 'features', 'team', 'portfolio']

  headerAreaText.forEach(el => {
    const label = (el.label || el.properties?.text || '').trim()
    // Check if this looks like a nav link
    if (label.length > 1 && label.length < 15 && navLinkPatterns.some(p => label.toLowerCase().includes(p))) {
      if (!navLinks.includes(label)) {
        navLinks.push(label)
      }
    }
  })

  // Look for brand name - first capitalized text that's not a nav link
  const potentialBrandText = headerAreaText.find(el => {
    const label = el.label || el.properties?.text || ''
    if (label.length < 3 || label.length > 25) return false
    if (['Heading', 'Welcome', 'Card', 'Button', 'Sign in', 'Submit', 'Input'].includes(label)) return false
    if (navLinkPatterns.some(p => label.toLowerCase() === p)) return false
    // Check if it starts with a capital letter
    if (/^[A-Z][a-zA-Z0-9]+/.test(label)) return true
    return false
  })

  if (potentialBrandText) {
    brandName = potentialBrandText.label || potentialBrandText.properties?.text || 'Brand'
  } else if (headerContentText && headerContentText.length > 2) {
    // If header element itself has text
    const parts = headerContentText.split(/\s+/).filter(p => p.length > 0)
    brandName = parts[0] || 'Brand'
  }

  // If still no brand name, look for text containing "Logo" or any capitalized text
  if (brandName === 'Brand') {
    const logoText = allText.find(el =>
      (el.label || '').toLowerCase().includes('logo') ||
      (el.properties?.text || '').toLowerCase().includes('logo')
    )
    if (logoText) {
      brandName = logoText.label || logoText.properties?.text || 'Brand'
    }
  }

  // IMPROVED: Header buttons - look for buttons with "Sign", "Login", etc.
  const headerButtons = allButtons.filter(el => el.y < effectiveHeaderY)

  // Also check ALL buttons for sign in text pattern
  const signInButton = allButtons.find(el => {
    const label = (el.label || el.properties?.text || '').toLowerCase()
    return label.includes('sign') || label.includes('login') || label.includes('register') ||
      label.includes('get started') || label.includes('try')
  }) || headerButtons[0]

  const hasSignInButton = !!signInButton
  const signInText = signInButton?.label || signInButton?.properties?.text || 'Sign in'

  // Main content - text elements in body area
  const contentText = allText.filter(el => el.y >= effectiveHeaderY && el.y < footerY)

  // Find title - look for SHORT text that's clearly a heading (not the long description)
  // We want "Drive Your Dream Car" not the long paragraph
  const titleElement = contentText.find(el => {
    const label = el.label || el.properties?.text || ''
    // Skip very long text (that's likely description)
    if (label.length > 80) return false
    // Look for shorter prominent text
    if (label.length >= 10 && label.length <= 60) return true
    if (el.height > 30) return true // Larger text
    return false
  })

  // Find description - look for LONGER text that comes after title
  const descriptionElement = contentText.find(el => {
    const label = el.label || el.properties?.text || ''
    if (el === titleElement) return false
    // Description is typically 50+ characters
    if (label.length > 50) return true
    if (label.toLowerCase().includes('lorem ipsum')) return true
    return false
  })

  // USE EXACT TEXT from sketch - don't transform it
  let titleText = titleElement?.label || titleElement?.properties?.text || `Welcome to ${brandName}`
  const descriptionText = descriptionElement?.label || descriptionElement?.properties?.text || null

  // CTA button detection
  const ctaButton = allButtons.find(el =>
    el.y >= effectiveHeaderY && el.y < footerY && el !== signInButton
  )
  const ctaText = ctaButton?.label || ctaButton?.properties?.text || null

  // Hero image detection - ONLY detect if it's actually an image element type
  // NOT just any card in the upper area (that was causing false positives)
  const heroImage = elements.find(el =>
    el.type === 'image' &&
    el.y >= effectiveHeaderY &&
    el.y < 350
  )
  const hasHeroImage = !!heroImage

  // NICHE DETECTION based on brand name AND nav links AND all text
  const detectNiche = (brand: string, allText: string = ''): string => {
    const searchText = (brand + ' ' + allText).toLowerCase()

    // Restaurant detection (High-priority for specialized barebones template)
    if (searchText.includes('logo') && searchText.includes('menu') && !/\b(studio|project|team|about|tech|company|services)\b/.test(searchText) && searchText.length < 50) {
      return 'restaurant_no_name'
    }

    // Food detection - strict
    if (/\b(food|taste|restaurant|chef|dining|kitchen|cuisine|reservation)\b/.test(searchText) ||
      searchText.includes('eat') || searchText.includes('meal') || searchText.includes('flavor') ||
      searchText.includes('dish') || searchText.includes('bud') || searchText.includes('bite') ||
      searchText.includes('yum') || searchText.includes('delicious') ||
      searchText.includes('grill') || searchText.includes('pizza') || searchText.includes('burger') ||
      searchText.includes('cafe') || searchText.includes('bakery') ||
      searchText.includes('order') || searchText.includes('delivery')) {
        return 'food'
    }

    // Books detection
    if (searchText.includes('book') || searchText.includes('read') || searchText.includes('library') ||
      searchText.includes('author') || searchText.includes('literary') || searchText.includes('novel')) return 'books'

    // Automotive detection
    if (searchText.includes('car') || searchText.includes('auto') || searchText.includes('drive') ||
      searchText.includes('motor') || searchText.includes('vehicle') || searchText.includes('sedan') ||
      searchText.includes('suv') || searchText.includes('garage')) return 'automotive'

    // Real estate detection
    if (searchText.includes('home') || searchText.includes('real') || searchText.includes('property') ||
      searchText.includes('estate') || searchText.includes('house') || searchText.includes('apartment') ||
      searchText.includes('rent') || searchText.includes('buy')) return 'realestate'

    // Tech detection
    if (searchText.includes('tech') || searchText.includes('app') || searchText.includes('soft') ||
      searchText.includes('saas') || searchText.includes('api') || searchText.includes('code') ||
      searchText.includes('developer') || searchText.includes('startup')) return 'tech'

    // Auth detection
    if (searchText.includes('sign in') || searchText.includes('login') || searchText.includes('password') ||
      searchText.includes('email') || searchText.includes('auth') || searchText.includes('register') ||
      searchText.includes('sign up')) return 'auth'

    return 'general'
  };

  // Collect all text from elements for niche detection
  const allElementText = elements.map(el => el.label || el.properties?.text || '').join(' ')

  // Also include the extracted title and description for better detection
  const searchableText = allElementText + ' ' + (titleText || '') + ' ' + (descriptionText || '')

  // Use nicheOverride if provided by the user, otherwise auto-detect
  const niche = nicheOverride || detectNiche(brandName, searchableText)

  // Debug: log detected niche
  console.log('[Sketch2Code] Niche:', niche, nicheOverride ? '(USER SELECTED)' : '(auto-detected)', '| Brand:', brandName)

  // NICHE-SPECIFIC CARD LABELS
  const getNicheLabels = (niche: string, count: number): string[] => {
    const labels: Record<string, string[]> = {
      books: ['📚 Best Sellers', '✨ New Releases', '⭐ Top Rated', '🎁 Collections', '💡 Recommendations', '🔥 Trending'],
      automotive: ['🚗 Latest Models', '⚡ Performance', '🛡️ Safety Features', '💰 Special Offers', '🔧 Service', '📊 Compare'],
      food: ['🍕 Popular Dishes', '⚡ Quick Delivery', '🌱 Healthy Options', '🎁 Special Deals', '👨‍🍳 Chef\'s Pick', '⭐ Top Rated'],
      realestate: ['🏠 Featured Homes', '📍 Prime Locations', '💎 Luxury Living', '💰 Best Value', '🆕 New Listings', '⭐ Top Picks'],
      tech: ['⚡ Lightning Fast', '🔒 Secure', '🚀 Easy to Use', '💡 Smart Features', '🎯 Reliable', '✨ Premium'],
      ecommerce: ['🔥 Best Sellers', '✨ New Arrivals', '💰 Deals', '⭐ Top Rated', '🎁 Gift Ideas', '🛒 Popular'],
      general: ['✨ Feature One', '🚀 Feature Two', '💡 Feature Three', '🎯 Feature Four', '⭐ Feature Five', '🔥 Feature Six']
    }
    return labels[niche]?.slice(0, count) || labels.general.slice(0, count)
  }

  // SIMPLIFIED CARD DETECTION
  const allFeatureCards = allCards.filter(el => {
    const area = el.width * el.height
    if (area < 1500 || el.width < 30 || el.height < 30) return false
    if (el === heroImage) return false
    if (el.y < effectiveHeaderY) return false
    if (heroImage && el.y < 350 && el.x > 250) return false
    return true
  })

  // Group cards by Y position
  const yGroups: Map<number, DeepSeekElement[]> = new Map()
  allFeatureCards.forEach(card => {
    const yKey = Math.round(card.y / 80) * 80
    if (!yGroups.has(yKey)) yGroups.set(yKey, [])
    yGroups.get(yKey)!.push(card)
  })

  // Find the row with the most cards
  let bestRow: DeepSeekElement[] = []
  yGroups.forEach(row => {
    if (row.length > bestRow.length && row[0].y > 200) {
      bestRow = row
    }
  })

  // Count unique columns
  const xPositions = bestRow.map(c => Math.round(c.x / 100) * 100)
  const uniqueColumns = new Set(xPositions)
  const cardCount = Math.min(Math.max(uniqueColumns.size, bestRow.length, allFeatureCards.length > 0 ? 3 : 0), 6)

  // IMPROVED: Use niche-specific labels instead of "Card 1"
  const cardLabels = getNicheLabels(niche, cardCount)

  // Footer detection
  const footerTextElements = allText.filter(el => el.y >= footerY)
  const footerContent = footerTextElements.find(el =>
    el.label?.includes('©') ||
    el.label?.includes('@') ||
    el.label?.toLowerCase().includes('company')
  )?.label || (footerTextElements[0]?.label) || null

  // NICHE-SPECIFIC THEMING
  const getNicheTheme = (niche: string) => {
    const themes: Record<string, { bg: string, headerBg: string, accent: string, cardBg: string, textPrimary: string, textSecondary: string }> = {
      automotive: {
        bg: 'bg-slate-950',
        headerBg: 'bg-slate-900/95 backdrop-blur-md border-slate-800',
        accent: 'from-amber-500 to-orange-600',
        cardBg: 'bg-slate-900/80 border-slate-700',
        textPrimary: 'text-white',
        textSecondary: 'text-slate-400'
      },
      books: {
        bg: 'bg-amber-50',
        headerBg: 'bg-white/95 backdrop-blur-md border-amber-200',
        accent: 'from-amber-600 to-orange-500',
        cardBg: 'bg-white border-amber-100',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-600'
      },
      food: {
        bg: 'bg-orange-50',
        headerBg: 'bg-white/95 backdrop-blur-md border-orange-200',
        accent: 'from-orange-500 to-red-500',
        cardBg: 'bg-white border-orange-100',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-600'
      },
      realestate: {
        bg: 'bg-slate-50',
        headerBg: 'bg-white/95 backdrop-blur-md border-slate-200',
        accent: 'from-emerald-500 to-teal-600',
        cardBg: 'bg-white border-slate-200',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-600'
      },
      tech: {
        bg: 'bg-slate-950',
        headerBg: 'bg-slate-900/95 backdrop-blur-md border-slate-800',
        accent: 'from-violet-500 to-purple-600',
        cardBg: 'bg-slate-900/80 border-slate-700',
        textPrimary: 'text-white',
        textSecondary: 'text-slate-400'
      },
      ecommerce: {
        bg: 'bg-gray-50',
        headerBg: 'bg-white/95 backdrop-blur-md border-gray-200',
        accent: 'from-teal-500 to-emerald-600',
        cardBg: 'bg-white border-gray-200',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-600'
      },
      general: {
        bg: 'bg-gray-50',
        headerBg: 'bg-white/95 backdrop-blur-md border-gray-200',
        accent: 'from-blue-500 to-indigo-600',
        cardBg: 'bg-white border-gray-200',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-600'
      }
    }
    return themes[niche] || themes.general
  }

  const theme = getNicheTheme(niche)

  // NICHE-SPECIFIC CARD CONTENT (with descriptions and prices)
  const getNicheCardContent = (niche: string, count: number) => {
    const content: Record<string, { title: string, desc: string, badge?: string, price?: string }[]> = {
      automotive: [
        { title: '2026 Sports Sedan', desc: 'Experience pure driving excellence with 450HP twin-turbo engine', badge: 'NEW', price: '$55,000' },
        { title: 'Luxury SUV Elite', desc: 'Command the road with premium comfort and advanced safety', badge: 'POPULAR', price: '$72,000' },
        { title: 'Electric Performance', desc: 'Zero emissions, maximum thrills. 0-60 in 3.2 seconds', badge: 'ECO', price: '$68,000' }
      ],
      books: [
        { title: 'The Art of Innovation', desc: 'A groundbreaking guide to creative thinking by industry leaders', badge: 'BESTSELLER', price: '$24.99' },
        { title: 'Midnight Chronicles', desc: 'The thrilling conclusion to the award-winning fantasy series', badge: 'NEW', price: '$18.99' },
        { title: 'Mindful Living', desc: 'Transform your daily routine with proven wellness practices', badge: '⭐ 4.9', price: '$21.99' }
      ],
      food: [
        { title: 'Signature Wagyu Steak', desc: 'Premium A5 grade, served with truffle butter and seasonal vegetables', badge: "CHEF'S PICK", price: '$89' },
        { title: 'Ocean Fresh Platter', desc: 'Daily caught seafood selection with house-made sauces', badge: 'POPULAR', price: '$65' },
        { title: 'Garden Harvest Bowl', desc: 'Farm-to-table organic vegetables with quinoa and tahini', badge: '🌱 VEGAN', price: '$28' }
      ],
      realestate: [
        { title: 'Skyline Penthouse', desc: '3 bed, 2.5 bath with panoramic city views and private terrace', badge: 'LUXURY', price: '$2.4M' },
        { title: 'Suburban Family Home', desc: '4 bed, 3 bath on half-acre lot with modern amenities', badge: 'FEATURED', price: '$850K' },
        { title: 'Downtown Loft', desc: 'Open-concept living in historic building, walking distance to transit', badge: 'HOT', price: '$425K' }
      ],
      tech: [
        { title: 'Lightning Performance', desc: 'Process millions of requests per second with sub-millisecond latency', badge: '⚡ FAST' },
        { title: 'Enterprise Security', desc: 'Bank-grade encryption and SOC2 compliance built-in', badge: '🔒 SECURE' },
        { title: 'Seamless Integration', desc: 'Connect with 500+ tools via our REST API and webhooks', badge: '🔗 EASY' }
      ],
      ecommerce: [
        { title: 'Premium Wireless Headphones', desc: 'Active noise cancellation, 40hr battery, premium sound quality', badge: 'BEST SELLER', price: '$299.99' },
        { title: 'Smart Fitness Watch', desc: 'Track workouts, heart rate, sleep — all-day battery life', badge: 'NEW', price: '$199.99' },
        { title: 'Organic Cotton T-Shirt', desc: 'Sustainably made, ultra-soft comfort in 12 colors', badge: '🌱 ECO', price: '$49.99' }
      ],
      general: [
        { title: 'Premium Feature', desc: 'Experience the best-in-class functionality designed for professionals', badge: 'NEW' },
        { title: 'Smart Automation', desc: 'Save hours every week with intelligent workflow automation', badge: 'POPULAR' },
        { title: 'Analytics Dashboard', desc: 'Real-time insights and metrics at your fingertips', badge: '📊 PRO' }
      ]
    }
    return content[niche]?.slice(0, count) || content.general.slice(0, count)
  }

  const cardContent = getNicheCardContent(niche, cardCount)

  // ============================================================
  // DYNAMIC TEMPLATE GENERATION (user-selected niche)
  // Builds structure from detected sketch elements, applies niche theme
  // ============================================================
  const generateDynamicTemplate = () => {
    // Sort all elements by Y position to build sections in sketch order
    const sorted = [...elements].sort((a, b) => a.y - b.y)

    // Group elements into logical sections by Y proximity
    const sections: { type: string; elements: DeepSeekElement[]; yMin: number; yMax: number }[] = []
    let currentSection: typeof sections[0] | null = null
    const Y_GAP = 60 // gap threshold to split sections

    sorted.forEach(el => {
      if (!currentSection || el.y > currentSection.yMax + Y_GAP) {
        currentSection = { type: 'section', elements: [el], yMin: el.y, yMax: el.y + el.height }
        sections.push(currentSection)
      } else {
        currentSection.elements.push(el)
        currentSection.yMax = Math.max(currentSection.yMax, el.y + el.height)
      }
    })

    // Classify each section
    sections.forEach(sec => {
      const types = sec.elements.map(e => e.type)
      if (types.includes('header')) sec.type = 'header'
      else if (types.includes('footer')) sec.type = 'footer'
      else if (sec.elements.some(e => e.type === 'image' && e.width > 300 && e.height > 150)) sec.type = 'hero'
      else if (sec.elements.filter(e => e.type === 'card' || e.type === 'container').length >= 2) sec.type = 'cards'
      else if (sec.elements.some(e => e.type === 'input' || e.type === 'textarea')) sec.type = 'form'
      else sec.type = 'content'
    })

    // If first section has a large image/card, treat as hero
    if (sections.length > 1 && sections[0].type === 'header' && sections[1].type !== 'hero') {
      const sec1 = sections[1]
      const hasLargeVisual = sec1.elements.some(e =>
        (e.type === 'card' || e.type === 'container' || e.type === 'image') && e.width > 250 && e.height > 120
      )
      if (hasLargeVisual) sec1.type = 'hero'
    }

    // Extract accent color from theme for inline styles
    const accentColors: Record<string, { primary: string; primaryHover: string; primaryText: string; heroBg: string; heroText: string }> = {
      ecommerce: { primary: '#0d9488', primaryHover: '#0f766e', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0d9488, #059669)', heroText: '#fff' },
      fashion: { primary: '#be185d', primaryHover: '#9d174d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #be185d, #a21caf)', heroText: '#fff' },
      jewelry: { primary: '#b45309', primaryHover: '#92400e', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #b45309, #a16207)', heroText: '#fff' },
      electronics: { primary: '#2563eb', primaryHover: '#1d4ed8', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #2563eb, #4f46e5)', heroText: '#fff' },
      marketplace: { primary: '#0d9488', primaryHover: '#0f766e', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0d9488, #059669)', heroText: '#fff' },
      food: { primary: '#ea580c', primaryHover: '#c2410c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #ea580c, #dc2626)', heroText: '#fff' },
      cafe: { primary: '#92400e', primaryHover: '#78350f', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #92400e, #78350f)', heroText: '#fff' },
      bakery: { primary: '#db2777', primaryHover: '#be185d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #db2777, #e11d48)', heroText: '#fff' },
      realestate: { primary: '#059669', primaryHover: '#047857', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #059669, #0d9488)', heroText: '#fff' },
      architecture: { primary: '#334155', primaryHover: '#1e293b', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #334155, #1e293b)', heroText: '#fff' },
      automotive: { primary: '#dc2626', primaryHover: '#b91c1c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0f172a, #1e293b)', heroText: '#fff' },
      tech: { primary: '#7c3aed', primaryHover: '#6d28d9', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #7c3aed, #4f46e5)', heroText: '#fff' },
      saas: { primary: '#6366f1', primaryHover: '#4f46e5', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)', heroText: '#fff' },
      startup: { primary: '#2563eb', primaryHover: '#1d4ed8', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #2563eb, #7c3aed)', heroText: '#fff' },
      agency: { primary: '#0891b2', primaryHover: '#0e7490', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0891b2, #0d9488)', heroText: '#fff' },
      portfolio: { primary: '#8b5cf6', primaryHover: '#7c3aed', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #8b5cf6, #a855f7)', heroText: '#fff' },
      photography: { primary: '#1e293b', primaryHover: '#0f172a', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #1e293b, #334155)', heroText: '#fff' },
      music: { primary: '#e11d48', primaryHover: '#be123c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #e11d48, #9333ea)', heroText: '#fff' },
      gaming: { primary: '#7c3aed', primaryHover: '#6d28d9', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #6d28d9, #4f46e5)', heroText: '#fff' },
      wedding: { primary: '#be185d', primaryHover: '#9d174d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #fdf2f8, #fce7f3)', heroText: '#831843' },
      blog: { primary: '#0f766e', primaryHover: '#115e59', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #f0fdfa, #ccfbf1)', heroText: '#134e4a' },
      news: { primary: '#dc2626', primaryHover: '#b91c1c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #1e293b, #0f172a)', heroText: '#fff' },
      education: { primary: '#2563eb', primaryHover: '#1d4ed8', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #2563eb, #0891b2)', heroText: '#fff' },
      books: { primary: '#b45309', primaryHover: '#92400e', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #fef3c7, #fde68a)', heroText: '#78350f' },
      fitness: { primary: '#16a34a', primaryHover: '#15803d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #16a34a, #0d9488)', heroText: '#fff' },
      healthcare: { primary: '#0891b2', primaryHover: '#0e7490', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0891b2, #2563eb)', heroText: '#fff' },
      beauty: { primary: '#db2777', primaryHover: '#be185d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #fdf2f8, #f5d0fe)', heroText: '#86198f' },
      pets: { primary: '#ea580c', primaryHover: '#c2410c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #ea580c, #f59e0b)', heroText: '#fff' },
      travel: { primary: '#0284c7', primaryHover: '#0369a1', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #0284c7, #0d9488)', heroText: '#fff' },
      sports: { primary: '#dc2626', primaryHover: '#b91c1c', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #dc2626, #ea580c)', heroText: '#fff' },
      nonprofit: { primary: '#16a34a', primaryHover: '#15803d', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #16a34a, #0891b2)', heroText: '#fff' },
      general: { primary: '#4f46e5', primaryHover: '#4338ca', primaryText: '#fff', heroBg: 'linear-gradient(135deg, #4f46e5, #7c3aed)', heroText: '#fff' },
    }
    const colors = accentColors[niche] || accentColors.general

    // --- Render each section ---
    const renderSection = (sec: typeof sections[0], idx: number): string => {
      const textEls = sec.elements.filter(e => e.type === 'text')
      const btnEls = sec.elements.filter(e => e.type === 'button')
      const cardEls = sec.elements.filter(e => e.type === 'card' || e.type === 'container')
      const inputEls = sec.elements.filter(e => e.type === 'input' || e.type === 'textarea')
      const imgEls = sec.elements.filter(e => e.type === 'image')
      const listingEls = sec.elements.filter(e => (e.type as any) === 'listing')

      const getLabel = (el: DeepSeekElement) => el.label || el.properties?.text || ''

      if (sec.type === 'header') {
        // --- HEADER ---
        const headerTexts = textEls.map(e => getLabel(e)).filter(t => t.length > 0)
        const headerNavLinks = navLinks.length > 0 ? navLinks : headerTexts.filter(t => t.length < 15)
        return `
        <header style={{background: '#fff', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50}}>
          <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px'}}>
            <span style={{fontSize: '1.5rem', fontWeight: 700, color: '${colors.primary}'}}>${brandName}</span>
            <nav style={{display: 'flex', gap: '32px'}}>
              ${headerNavLinks.map(l => `<a href="#" style={{color: '#4b5563', textDecoration: 'none', fontWeight: 500}}>${l}</a>`).join('\n              ')}
            </nav>
            ${hasSignInButton ? `<button style={{background: '${colors.primary}', color: '${colors.primaryText}', padding: '8px 20px', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer'}}>${signInText}</button>` : ''}
          </div>
        </header>`
      }

      if (sec.type === 'hero') {
        // --- HERO IMAGE SECTION ---
        const heroTexts = textEls.map(e => getLabel(e)).filter(t => t.length > 0)
        const heroTitle = heroTexts.find(t => t.length >= 5 && t.length <= 80) || titleText || ''
        const heroDesc = heroTexts.find(t => t !== heroTitle && t.length > 10) || descriptionText || ''
        const heroBtns = btnEls.map(e => getLabel(e)).filter(t => t.length > 0)

        return `
        <section style={{background: '${colors.heroBg}', color: '${colors.heroText}', padding: '80px 24px'}}>
          <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '48px'}}>
            <div style={{flex: 1}}>
              ${heroTitle ? `<h1 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.1}}>${heroTitle}</h1>` : ''}
              ${heroDesc ? `<p style={{fontSize: '1.125rem', opacity: 0.9, marginBottom: '24px', lineHeight: 1.6}}>${heroDesc}</p>` : ''}
              ${heroBtns.length > 0 ? `<div style={{display: 'flex', gap: '12px'}}>
                ${heroBtns.map((b, i) => i === 0
          ? `<button style={{background: '#fff', color: '${colors.primary}', padding: '12px 32px', borderRadius: '8px', border: 'none', fontWeight: 600, fontSize: '1rem', cursor: 'pointer'}}>${b}</button>`
          : `<button style={{background: 'transparent', color: '${colors.heroText}', padding: '12px 32px', borderRadius: '8px', border: '2px solid rgba(255,255,255,0.4)', fontWeight: 600, fontSize: '1rem', cursor: 'pointer'}}>${b}</button>`
        ).join('\n                ')}
              </div>` : ''}
            </div>
            ${imgEls.length > 0 || cardEls.length > 0 ? `<div style={{flex: 1, minHeight: '300px', background: 'rgba(255,255,255,0.1)', borderRadius: '16px'}}></div>` : ''}
          </div>
        </section>`
      }

      if (sec.type === 'cards') {
        // --- CARD GRID ---
        const sectionHeading = textEls.find(e => getLabel(e).length >= 3 && getLabel(e).length <= 60)
        const cols = Math.min(cardEls.length, 4)

        return `
        <section style={{padding: '64px 24px'}}>
          <div style={{maxWidth: '1200px', margin: '0 auto'}}>
            ${sectionHeading ? `<h2 style={{fontSize: '2rem', fontWeight: 700, marginBottom: '32px', color: '#1e293b'}}>${getLabel(sectionHeading)}</h2>` : ''}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(${cols}, 1fr)', gap: '24px'}}>
              ${cardEls.map((card, i) => {
          const cardLabel = getLabel(card)
          const relatedText = textEls.filter(t => t !== sectionHeading && Math.abs(t.y - card.y) < 80 && t.x >= card.x - 20 && t.x <= card.x + card.width + 20)
          const cardTitle = cardLabel || (relatedText[0] ? getLabel(relatedText[0]) : cardContent[i]?.title || 'Item ' + (i + 1))
          const cardDesc = relatedText.length > 1 ? getLabel(relatedText[1]) : cardContent[i]?.desc || ''
          const cardPrice = relatedText.find(t => getLabel(t).includes('$') || getLabel(t).toLowerCase().includes('price'))
          const priceText = cardPrice ? getLabel(cardPrice) : cardContent[i]?.price || ''

          return `
              <div style={{background: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
                <div style={{height: '180px', background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <span style={{fontSize: '2rem', color: '#94a3b8'}}>[ Image ]</span>
                </div>
                <div style={{padding: '20px'}}>
                  <h3 style={{fontSize: '1.125rem', fontWeight: 600, marginBottom: '8px', color: '#1e293b'}}>${cardTitle}</h3>
                  ${cardDesc ? `<p style={{fontSize: '0.875rem', color: '#64748b', marginBottom: '12px'}}>${cardDesc}</p>` : ''}
                  ${priceText ? `<span style={{fontSize: '1.25rem', fontWeight: 700, color: '${colors.primary}'}}>${priceText}</span>` : ''}
                </div>
              </div>`
        }).join('')}
            </div>
          </div>
        </section>`
      }

      if (sec.type === 'form') {
        // --- FORM SECTION ---
        const formHeading = textEls.find(e => getLabel(e).length >= 3 && getLabel(e).length <= 60)
        return `
        <section style={{padding: '64px 24px', background: '#f8fafc'}}>
          <div style={{maxWidth: '600px', margin: '0 auto'}}>
            ${formHeading ? `<h2 style={{fontSize: '2rem', fontWeight: 700, marginBottom: '24px', color: '#1e293b', textAlign: 'center'}}>${getLabel(formHeading)}</h2>` : ''}
            <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
              ${inputEls.map(inp => `
              <input type="text" placeholder="${getLabel(inp) || 'Enter text...'}" style={{padding: '12px 16px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none'}} />`).join('')}
              ${btnEls.length > 0 ? `
              <button style={{background: '${colors.primary}', color: '${colors.primaryText}', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 600, fontSize: '1rem', cursor: 'pointer'}}>${getLabel(btnEls[0]) || 'Submit'}</button>` : ''}
            </div>
          </div>
        </section>`
      }

      if (sec.type === 'footer') {
        // --- FOOTER ---
        const footerTexts = textEls.map(e => getLabel(e)).filter(t => t.length > 0)
        const addressText = footerTexts.find(t => t.toLowerCase().includes('address') || t.includes('St') || t.includes('street')) || ''
        return `
        <footer style={{background: '#0f172a', color: '#fff', padding: '48px 24px'}}>
          <div style={{maxWidth: '1200px', margin: '0 auto', textAlign: 'center'}}>
            <span style={{fontSize: '1.25rem', fontWeight: 700}}>${brandName}</span>
            ${addressText ? `<p style={{color: '#94a3b8', marginTop: '8px', fontSize: '0.875rem'}}>${addressText}</p>` : ''}
            ${footerTexts.filter(t => t !== addressText).map(t => `<p style={{color: '#94a3b8', marginTop: '4px', fontSize: '0.875rem'}}>${t}</p>`).join('\n            ')}
            <p style={{color: '#64748b', marginTop: '16px', fontSize: '0.75rem'}}>\u00a9 ${new Date().getFullYear()} ${brandName}. All rights reserved.</p>
          </div>
        </footer>`
      }

      // --- GENERIC CONTENT SECTION ---
      // Headings, paragraphs, buttons, listings, images in order
      const heading = textEls.find(e => {
        const l = getLabel(e)
        return l.length >= 3 && l.length <= 80
      })
      const paras = textEls.filter(e => e !== heading && getLabel(e).length > 0)
      const hasImages = imgEls.length > 0 || cardEls.length > 0

      return `
        <section style={{padding: '64px 24px'}}>
          <div style={{maxWidth: '1200px', margin: '0 auto'${hasImages ? ", display: 'flex', gap: '48px', alignItems: 'center'" : ''}}}>
            ${hasImages ? `<div style={{flex: 1, minHeight: '250px', background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <span style={{color: '#94a3b8', fontSize: '1.25rem'}}>[ Image ]</span>
            </div>` : ''}
            <div${hasImages ? " style={{flex: 1}}" : ''}>
              ${heading ? `<h2 style={{fontSize: '2rem', fontWeight: 700, marginBottom: '16px', color: '#1e293b'}}>${getLabel(heading)}</h2>` : ''}
              ${paras.map(p => `<p style={{color: '#64748b', marginBottom: '12px', lineHeight: 1.7}}>${getLabel(p)}</p>`).join('\n              ')}
              ${listingEls.map(l => `<p style={{color: '#64748b', marginBottom: '4px'}}>${getLabel(l)}</p>`).join('\n              ')}
              ${btnEls.map(b => `<button style={{background: '${colors.primary}', color: '${colors.primaryText}', padding: '12px 28px', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer', marginTop: '16px', marginRight: '8px'}}>${getLabel(b) || 'Learn More'}</button>`).join('\n              ')}
            </div>
          </div>
        </section>`
    }

    // Build full component
    const sectionHtml = sections.map((sec, i) => renderSection(sec, i)).join('\n')

    return `// ${brandName} - Dynamic Layout
  export default function GeneratedComponent() {
    return (
      <div style={{minHeight: '100vh', fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif", margin: 0, color: '#1e293b'}}>
        ${sectionHtml}
      </div>
    );
  }`
  }

  // ============================================================
  // NICHE-SPECIFIC TEMPLATES (for auto-detected brands like BookyFy, AutoAura, TasteBud)
  // Each niche gets a COMPLETELY DIFFERENT design, not just color swap
  // ============================================================

  const generateNicheTemplate = () => {
    switch (niche) {
      // Automotive
      case 'automotive':
      case 'sports':
        return generateAutomotiveTemplate()
      // Books & Education
      case 'books':
      case 'education':
      case 'blog':
      case 'news':
        return generateBooksTemplate()
      // Food & Drink (All use the high-fidelity restaurant template now)
      case 'food':
      case 'cafe':
      case 'bakery':
        return generateRestaurantTemplate()
      // Tech & Business
      case 'tech':
      case 'saas':
      case 'startup':
      case 'agency':
        return generateTechTemplate()
      // Property
      case 'realestate':
      case 'architecture':
        return generateRealEstateTemplate()
      // E-Commerce & Shopping
      case 'ecommerce':
      case 'fashion':
      case 'jewelry':
      case 'electronics':
      case 'marketplace':
        return generateEcommerceTemplate()
      // Auth/Login
      case 'auth':
        return generateAuthTemplate()
      // Restaurant Without Name
      case 'restaurant_no_name':
        return generateRestaurantTemplate()
      // Creative, Lifestyle, Others → General
      case 'portfolio':
      case 'photography':
      case 'music':
      case 'gaming':
      case 'wedding':
      case 'fitness':
      case 'healthcare':
      case 'beauty':
      case 'pets':
      case 'travel':
      case 'nonprofit':
      case 'general':
      default:
        return generateGeneralTemplate()
    }
  }


  // ============ AUTOMOTIVE TEMPLATE ============
  // Dark showroom style with large hero, spec sheets, comparison
  const generateAutomotiveTemplate = () => `// AutoAura - Automotive Showroom Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Sticky Dark Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <span className="text-2xl font-black tracking-tighter">${brandName}</span>
          ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-8">
            ${navLinks.map(l => `<a href="#" className="text-zinc-400 hover:text-white text-sm uppercase tracking-wider">${l}</a>`).join('\n            ')}
          </nav>` : ''}
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 text-sm font-bold uppercase tracking-wider">Book Test Drive</button>
        </div>
      </header>

      {/* Full-Screen Hero with Car Showcase */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-black to-zinc-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-5"></div>
        <div className="relative z-10 text-center px-6">
          <p className="text-red-500 uppercase tracking-[0.3em] text-sm mb-4">New 2026 Collection</p>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6">${titleText || 'PURE POWER'}</h1>
          <p className="text-xl text-zinc-400 max-w-xl mx-auto mb-10">${descriptionText || 'Experience automotive excellence redefined'}</p>
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-wider hover:bg-zinc-200 transition-all">Explore Models</button>
            <button className="border-2 border-white px-10 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all">Configure Yours</button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="text-zinc-500">↓ Scroll to Explore</span>
        </div>
      </section>

      {/* Vehicle Showcase - Large Image Cards */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-16 text-center">THE LINEUP</h2>
          <div className="space-y-32">
            ${(cardContent.length > 0 ? cardContent : [
      { title: '2026 Sports Sedan', desc: 'Experience pure driving excellence with 450HP twin-turbo engine', badge: 'NEW', price: '$55,000' },
      { title: 'Luxury SUV Elite', desc: 'Command the road with premium comfort and advanced safety', badge: 'POPULAR', price: '$72,000' },
      { title: 'Electric Performance', desc: 'Zero emissions, maximum thrills. 0-60 in 3.2 seconds', badge: 'ECO', price: '$68,000' }
    ]).map((car, i) => `
            <div className="grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}">
              <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg flex items-center justify-center">
                <span className="text-zinc-600 text-xl">[ Vehicle Image ]</span>
              </div>
              <div>
                <span className="text-red-500 text-sm uppercase tracking-wider">${car.badge || 'New Model'}</span>
                <h3 className="text-4xl font-black mt-2 mb-4">${car.title}</h3>
                <p className="text-zinc-400 text-lg mb-6">${car.desc}</p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-zinc-800/50 rounded">
                    <span className="text-2xl font-bold">450</span>
                    <p className="text-xs text-zinc-500 uppercase">Horsepower</p>
                  </div>
                  <div className="text-center p-4 bg-zinc-800/50 rounded">
                    <span className="text-2xl font-bold">3.2s</span>
                    <p className="text-xs text-zinc-500 uppercase">0-60 mph</p>
                  </div>
                  <div className="text-center p-4 bg-zinc-800/50 rounded">
                    <span className="text-2xl font-bold">180</span>
                    <p className="text-xs text-zinc-500 uppercase">Top Speed</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-3xl font-black">${car.price || '$65,000'}</span>
                  <button className="bg-red-600 hover:bg-red-700 px-6 py-2 font-bold uppercase text-sm">Configure →</button>
                </div>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-black border-t border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-2xl font-black">${brandName}</span>
          <p className="text-zinc-500 mt-2">© ${new Date().getFullYear()} ${brandName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}`

  // ============ BOOKS TEMPLATE ============
  // Warm, cozy bookshelf aesthetic with book covers
  const generateBooksTemplate = () => `// BookyFy - Literary Haven Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-stone-100">
      {/* Warm Header with Search */}
      <header className="bg-stone-50 border-b-2 border-amber-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <span className="text-2xl font-serif font-bold text-amber-900">${brandName}</span>
          ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-8">
            ${navLinks.map(l => `<a href="#" className="text-stone-600 hover:text-amber-800 font-medium">${l}</a>`).join('\n            ')}
          </nav>` : `<nav className="hidden md:flex gap-8">
            <a href="#" className="text-stone-600 hover:text-amber-800 font-medium">Browse</a>
            <a href="#" className="text-stone-600 hover:text-amber-800 font-medium">Bestsellers</a>
            <a href="#" className="text-stone-600 hover:text-amber-800 font-medium">New Releases</a>
          </nav>`}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white border-2 border-amber-200 rounded-full px-4 py-2">
              <span className="text-amber-400 mr-2">🔍</span>
              <input type="text" placeholder="Search books..." className="bg-transparent outline-none text-sm w-40" />
            </div>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-full font-medium">🛒 Cart</button>
          </div>
        </div>
      </header>

      {/* Hero - Featured Book Banner */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-amber-600 font-medium text-sm uppercase tracking-wider">📚 This Week's Pick</span>
            <h1 className="text-5xl font-serif font-bold text-stone-900 mt-4 mb-6">${titleText || 'Discover Your Next Great Read'}</h1>
            <p className="text-xl text-stone-600 mb-8">${descriptionText || 'Curated collections for every mood and moment'}</p>
            <button className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg">Start Reading →</button>
          </div>
          <div className="flex gap-4">
            <div className="w-32 h-48 bg-amber-200 rounded-lg shadow-xl transform rotate-3"></div>
            <div className="w-32 h-48 bg-orange-200 rounded-lg shadow-xl transform -rotate-2 translate-y-4"></div>
            <div className="w-32 h-48 bg-amber-300 rounded-lg shadow-xl transform rotate-1"></div>
          </div>
        </div>
      </section>

      {/* Book Grid - Magazine Style */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-stone-900">Featured Books</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">All</button>
              <button className="px-4 py-2 hover:bg-stone-200 rounded-full text-sm text-stone-600">Fiction</button>
              <button className="px-4 py-2 hover:bg-stone-200 rounded-full text-sm text-stone-600">Non-Fiction</button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            ${(cardContent.length > 0 ? cardContent : [
      { title: 'The Art of Innovation', desc: 'A groundbreaking guide', badge: 'BESTSELLER', price: '$24.99' },
      { title: 'Midnight Chronicles', desc: 'Award-winning fantasy', badge: 'NEW', price: '$18.99' },
      { title: 'Mindful Living', desc: 'Transform your routine', badge: '⭐ 4.9', price: '$21.99' },
      { title: 'The Great Journey', desc: 'Epic adventure awaits', badge: 'HOT', price: '$16.99' }
    ]).map((book, i) => `
            <div className="group cursor-pointer">
              <div className="aspect-[2/3] bg-gradient-to-br ${i % 2 === 0 ? 'from-amber-200 to-orange-200' : 'from-stone-200 to-amber-100'} rounded-lg shadow-lg mb-4 group-hover:-translate-y-2 transition-all relative overflow-hidden">
                <div className="absolute top-2 right-2 bg-amber-600 text-white text-xs px-2 py-1 rounded">${book.badge || '⭐ 4.8'}</div>
                <div className="absolute inset-0 flex items-center justify-center text-stone-400">📖</div>
              </div>
              <h3 className="font-medium text-stone-900 group-hover:text-amber-700">${book.title}</h3>
              <p className="text-sm text-stone-500 mt-1">by Author Name</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-amber-600 text-sm">⭐⭐⭐⭐⭐</span>
                <span className="font-bold text-stone-900">${book.price || '$19.99'}</span>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      {/* Reading Club Banner */}
      <section className="bg-amber-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Join Our Book Club</h2>
          <p className="text-amber-200 mb-8">Get exclusive discounts, early access, and weekly recommendations</p>
          <div className="flex justify-center gap-4">
            <input type="email" placeholder="Your email" className="bg-white/20 border border-white/30 px-6 py-3 rounded-full w-64 placeholder-amber-200" />
            <button className="bg-white text-amber-800 px-8 py-3 rounded-full font-bold">Join Free</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-2xl font-serif">${brandName}</span>
          <p className="text-stone-400 mt-2">© ${new Date().getFullYear()} ${brandName}. Happy Reading! 📚</p>
        </div>
      </footer>
    </div>
  );
}`

  // ============ AUTH TEMPLATE ============
  // Precise centered card layout for login/signup
  const generateAuthTemplate = () => {
    // Find logo text
    const logoEl = elements.find(el => (el.label || el.properties?.text || '').toLowerCase().includes('logo'))
    const logoText = logoEl?.label || logoEl?.properties?.text || 'LOGO'

    // Find title (Sign in, etc.)
    const titleEl = elements.find(el => {
      const t = (el.label || el.properties?.text || '').toLowerCase()
      return t.includes('sign') || t.includes('login') || t.includes('welcome')
    })
    const authTitle = titleEl?.label || titleEl?.properties?.text || 'Sign in'

    // Find inputs
    const authInputs = elements.filter(el => el.type === 'input' || el.type === 'textarea')
    const emailProp = authInputs.find(el => (el.label || el.properties?.text || el.properties?.placeholder || '').toLowerCase().includes('email'))
    const passProp = authInputs.find(el => (el.label || el.properties?.text || el.properties?.placeholder || '').toLowerCase().includes('password'))

    // Find buttons
    const authButtons = elements.filter(el => el.type === 'button')
    const primaryBtn = authButtons.find(el => (el.label || el.properties?.text || '').toLowerCase().includes('sign in') || (el.label || el.properties?.text || '').toLowerCase().includes('login')) || authButtons[1]
    const secondaryBtn = authButtons.find(el => el !== primaryBtn) || authButtons[0]

    return `// GeneratedComponent - Auth Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      {/* Card */}
      <div className="w-[320px] bg-white border-2 border-gray-400 rounded-xl p-6 relative shadow-md">
        
        {/* Hamburger */}
        <div className="absolute top-4 right-4">
          <div className="space-y-1">
            <div className="w-5 h-[2px] bg-gray-700"></div>
            <div className="w-5 h-[2px] bg-gray-700"></div>
            <div className="w-5 h-[2px] bg-gray-700"></div>
          </div>
        </div>

        {/* Logo Circle */}
        <div className="flex justify-center mt-4">
          <div className="w-28 h-28 rounded-full border-4 border-indigo-400 flex items-center justify-center text-gray-700 font-semibold text-center px-2">
            ${logoText}
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-lg font-semibold text-gray-700">
          ${authTitle}
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="${emailProp?.label || emailProp?.properties?.placeholder || 'email'}"
          className="w-full mt-3 border-2 border-gray-400 rounded-md px-3 py-2 outline-none focus:border-indigo-400 transition-colors"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="${passProp?.label || passProp?.properties?.placeholder || 'password'}"
          className="w-full mt-3 border-2 border-gray-400 rounded-md px-3 py-2 outline-none focus:border-indigo-400 transition-colors"
        />

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button className="border-2 border-gray-500 px-4 py-1 rounded-md text-sm hover:bg-gray-50 transition-colors">
            ${secondaryBtn?.label || secondaryBtn?.properties?.text || 'Sign up'}
          </button>
          <button className="border-2 border-gray-500 px-4 py-1 rounded-md text-sm hover:bg-gray-50 transition-colors">
            ${primaryBtn?.label || primaryBtn?.properties?.text || 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
}`
  }

  // ============ FOOD TEMPLATE ============
  // Elegant menu style with categories
  const generateFoodTemplate = () => `// FoodHub - Restaurant Menu Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Elegant Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-5">
          <span className="text-3xl font-light tracking-wide text-neutral-800">${brandName}</span>
          ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-10">
            ${navLinks.map(l => `<a href="#" className="text-neutral-500 hover:text-orange-600 text-sm uppercase tracking-widest">${l}</a>`).join('\n            ')}
          </nav>` : `<nav className="hidden md:flex gap-10">
            <a href="#" className="text-neutral-500 hover:text-orange-600 text-sm uppercase tracking-widest">Menu</a>
            <a href="#" className="text-neutral-500 hover:text-orange-600 text-sm uppercase tracking-widest">Reservations</a>
            <a href="#" className="text-neutral-500 hover:text-orange-600 text-sm uppercase tracking-widest">About</a>
          </nav>`}
          <button className="bg-orange-600 text-white px-6 py-2 text-sm uppercase tracking-wider">Order Now</button>
        </div>
      </header>

      {/* Hero with Ambiance */}
      <section className="relative h-[70vh] bg-neutral-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
        <div className="relative z-20 text-center text-white px-6">
          <p className="text-orange-400 uppercase tracking-[0.4em] text-sm mb-4">Est. 2024</p>
          <h1 className="text-6xl md:text-7xl font-light tracking-wide mb-6">${titleText || 'Culinary Excellence'}</h1>
          <p className="text-xl text-neutral-300 max-w-xl mx-auto">${descriptionText || 'Fresh ingredients, timeless recipes'}</p>
        </div>
      </section>

      {/* Menu Section - Elegant List Style */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-center text-sm uppercase tracking-[0.3em] text-orange-600 mb-4">Our Selection</h2>
          <h3 className="text-center text-4xl font-light text-neutral-800 mb-16">Today's Menu</h3>
          
          <div className="space-y-12">
            ${(cardContent.length > 0 ? cardContent : [
      { title: 'Signature Wagyu Steak', desc: 'Premium A5 grade, served with truffle butter and seasonal vegetables', badge: "CHEF'S PICK", price: '$89' },
      { title: 'Ocean Fresh Platter', desc: 'Daily caught seafood selection with house-made sauces', badge: 'POPULAR', price: '$65' },
      { title: 'Garden Harvest Bowl', desc: 'Farm-to-table organic vegetables with quinoa and tahini', badge: '🌱 VEGAN', price: '$28' }
    ]).map((dish, i) => `
            <div className="border-b border-neutral-200 pb-8">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-xl font-medium text-neutral-800">${dish.title}</h4>
                    ${dish.badge ? `<span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">${dish.badge}</span>` : ''}
                  </div>
                  <p className="text-neutral-500 italic">${dish.desc}</p>
                </div>
                <span className="text-2xl font-light text-neutral-800">${dish.price || '$32'}</span>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="bg-orange-600 text-white py-20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-light mb-6">Reserve Your Table</h2>
          <p className="text-orange-200 mb-8">Experience dining like never before</p>
          <button className="bg-white text-orange-600 px-12 py-4 text-lg uppercase tracking-wider font-medium hover:bg-neutral-100 transition-all">Make Reservation</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12 text-center">
        <span className="text-2xl font-light">${brandName}</span>
        <p className="text-neutral-500 mt-2">© ${new Date().getFullYear()} | Fine Dining</p>
      </footer>
    </div>
  );
}`

  // ============ RESTAURANT TEMPLATE ============
  // High-fidelity restaurant design with sections and images
  const generateRestaurantTemplate = () => {
    // Find logo text
    const logoEl = elements.find(el => (el.label || el.properties?.text || '').toLowerCase().includes('logo'))
    const logoText = logoEl?.label || logoEl?.properties?.text || 'LOGO'

    return `// GeneratedComponent - High-Fidelity Restaurant Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      
      {/* ===== NAVBAR ===== */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">${logoText}</h1>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#" className="hover:text-indigo-600 transition-colors">Home</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Menu</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </nav>

          <button className="md:hidden text-2xl">☰</button>
        </div>
      </header>

      {/* ===== SEARCH ===== */}
      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search food..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
          />
          <span className="absolute right-4 top-3.5 text-gray-400">🔍</span>
        </div>
      </section>

      {/* ===== HERO ===== */}
      <section className="max-w-6xl mx-auto px-6 pb-16 pt-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">
            Delicious Food, <br/>
            <span className="text-indigo-600">Delivered Fresh</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Experience the best meals crafted with love and fresh ingredients.
            Order now and enjoy restaurant-quality food at home.
          </p>
          <div className="flex gap-4">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200 transition-all active:scale-95">
              View Menu
            </button>
            <button className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">
              Learn More
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Breakfast Bowl"
            className="rounded-3xl object-cover h-56 w-full shadow-md hover:scale-[1.02] transition-transform"
          />
          <img
            src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d"
            alt="Gourmet Burger"
            className="rounded-3xl object-cover h-56 w-full shadow-md mt-8 hover:scale-[1.02] transition-transform"
          />
        </div>
      </section>

      {/* ===== HOURS & LOCATION ===== */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          
          <div className="bg-indigo-50 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-indigo-900">
              <span className="text-2xl">⏰</span> Hours
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-indigo-100 pb-2">
                <span className="font-medium text-indigo-800">Mon–Fri</span>
                <span className="text-indigo-600 font-bold">10:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-indigo-800">Sat–Sun</span>
                <span className="text-indigo-600 font-bold">11:00 AM – 11:30 PM</span>
              </div>
            </div>
          </div>

          <div className="p-8 border-2 border-gray-100 rounded-3xl flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="text-2xl">📍</span> Location
            </h3>
            <p className="text-gray-600 text-lg mb-4">
              123 Food Street, Mumbai, India
            </p>
            <button className="text-indigo-600 font-bold hover:underline flex items-center gap-2">
              View on Maps →
            </button>
          </div>
        </div>
      </section>

      {/* ===== MENU PREVIEW ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold mb-4">
              👨‍🍳 Chef's Selection
            </div>
            <h3 className="text-4xl font-bold mb-8">Popular Menu</h3>

            <div className="space-y-6">
              {[
                { name: "Burger Deluxe", price: "₹199", desc: "Signature beef patty with secret sauce" },
                { name: "Margherita Pizza", price: "₹299", desc: "Fresh basil, mozzarella, and san marzano tomatoes" },
                { name: "Pasta Carbonara", price: "₹249", desc: "Creamy egg sauce with guanciale and pepper" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="group"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xl font-bold group-hover:text-indigo-600 transition-colors">\${item.name}</span>
                    <span className="text-indigo-600 font-extrabold text-xl">
                      \${item.price}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">\${item.desc}</p>
                  <div className="h-[1px] bg-gray-100 w-full mt-4"></div>
                </div>
              ))}
            </div>
            <button className="mt-10 text-gray-900 font-bold border-b-2 border-indigo-500 pb-1 hover:text-indigo-600 transition-all">
              See Full Menu
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-100 rounded-[2.5rem] -z-10 rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000"
              alt="Gourmet Dish"
              className="rounded-[2.5rem] object-cover w-full h-[32rem] shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          
          <div>
            <h3 className="text-4xl font-bold mb-6">Contact Us</h3>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Have questions or want to make a reservation? <br/>Our team is here to help you.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">📞</div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Call Us</p>
                  <p className="text-lg font-bold">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">✉️</div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Email Us</p>
                  <p className="text-lg font-bold">hello@restaurant.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=500"
                  alt="Team"
                  className="rounded-3xl object-cover w-full h-48 shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=500"
                  alt="Interior"
                  className="rounded-3xl object-cover w-full h-72 shadow-lg"
                />
             </div>
             <div className="space-y-4 pt-12">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=500"
                  alt="Dining"
                  className="rounded-3xl object-cover w-full h-72 shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=500"
                  alt="Cooking"
                  className="rounded-3xl object-cover w-full h-48 shadow-lg"
                />
             </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-white border-t border-gray-100 text-center py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-2xl font-black text-indigo-600 tracking-tighter">${logoText}</h2>
          <div className="flex gap-8 text-sm font-bold text-gray-400">
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <a href="#" className="hover:text-indigo-600">Careers</a>
          </div>
          <p className="text-sm text-gray-400 font-medium">
            © ${new Date().getFullYear()} ${logoText}. Specialized Restaurant Design.
          </p>
        </div>
      </footer>
    </div>
  );
}`
  };

  // ============ TECH/SAAS TEMPLATE ============
  // Clean, minimal, pricing-focused
  const generateTechTemplate = () => `// Tech SaaS - Minimal Clean Design
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-white">
      {/* Minimal Header */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <span className="text-xl font-bold text-gray-900">${brandName}</span>
          ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-8">
            ${navLinks.map(l => `<a href="#" className="text-gray-600 hover:text-gray-900 text-sm">${l}</a>`).join('\n            ')}
          </nav>` : `<nav className="hidden md:flex gap-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Features</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Docs</a>
          </nav>`}
          <div className="flex gap-3">
            <button className="text-gray-600 hover:text-gray-900 text-sm">Log in</button>
            <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800">Get Started</button>
          </div>
        </div>
      </header>

      {/* Hero - Clean and Direct */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-1 rounded-full text-sm mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Now in Public Beta
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight mb-6">${titleText || 'Build faster, ship sooner'}</h1>
          <p className="text-xl text-gray-600 mb-10">${descriptionText || 'The modern toolkit for developers who value simplicity'}</p>
          <div className="flex justify-center gap-4">
            <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800">Start Building →</button>
            <button className="border border-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50">View Demo</button>
          </div>
          <p className="text-sm text-gray-500 mt-6">Free tier available • No credit card required</p>
        </div>
      </section>

      {/* Feature Grid - Clean Icons */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Why choose ${brandName}?</h2>
          <div className="grid md:grid-cols-3 gap-10">
            ${cardContent.map((feature, i) => `
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">${i === 0 ? '⚡' : i === 1 ? '🔒' : '🔗'}</div>
              <h3 className="text-lg font-semibold mb-2">${feature.title}</h3>
              <p className="text-gray-600 text-sm">${feature.desc}</p>
            </div>`).join('')}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-600 text-center mb-16">No hidden fees. Cancel anytime.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-2">Starter</h3>
              <p className="text-4xl font-bold mb-6">$0 <span className="text-sm text-gray-500 font-normal">/mo</span></p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Up to 1,000 requests</li>
                <li>✓ Basic analytics</li>
                <li>✓ Community support</li>
              </ul>
              <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50">Get Started</button>
            </div>
            <div className="border-2 border-gray-900 rounded-2xl p-8 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1 rounded-full">Popular</span>
              <h3 className="text-lg font-semibold mb-2">Pro</h3>
              <p className="text-4xl font-bold mb-6">$29 <span className="text-sm text-gray-500 font-normal">/mo</span></p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Unlimited requests</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800">Get Started</button>
            </div>
            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
              <p className="text-4xl font-bold mb-6">Custom</p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ SLA guarantee</li>
                <li>✓ Dedicated support</li>
              </ul>
              <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <span className="font-bold">${brandName}</span>
          <p className="text-gray-500 text-sm">© ${new Date().getFullYear()} ${brandName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}`

  // ============ REAL ESTATE TEMPLATE ============
  const generateRealEstateTemplate = () => `// RealEstate - Property Showcase
export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <span className="text-2xl font-bold text-emerald-700">${brandName}</span>
          <nav className="hidden md:flex gap-8">
            ${navLinks.length > 0 ? navLinks.map(l => `<a href="#" className="text-slate-600 hover:text-emerald-600">${l}</a>`).join('\n            ') : `<a href="#" className="text-slate-600 hover:text-emerald-600">Listings</a>
            <a href="#" className="text-slate-600 hover:text-emerald-600">Sell</a>
            <a href="#" className="text-slate-600 hover:text-emerald-600">Agents</a>`}
          </nav>
          <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg">List Property</button>
        </div>
      </header>

      <section className="bg-emerald-800 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold mb-6">${titleText || 'Find Your Dream Home'}</h1>
          <p className="text-xl text-emerald-200 mb-10">${descriptionText || 'Browse thousands of properties in your area'}</p>
          <div className="bg-white rounded-xl p-4 flex flex-col md:flex-row gap-4 shadow-2xl">
            <input type="text" placeholder="Location" className="flex-1 px-4 py-3 rounded-lg border text-slate-800" />
            <select className="px-4 py-3 rounded-lg border text-slate-800">
              <option>Any Price</option>
            </select>
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-medium">Search</button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Featured Properties</h2>
          <div className="grid md:grid-cols-3 gap-8">
            ${cardContent.map((prop, i) => `
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all group">
              <div className="aspect-video bg-slate-200 relative">
                <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs px-2 py-1 rounded">${prop.badge || 'For Sale'}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">${prop.title}</h3>
                <p className="text-slate-500 text-sm mb-4">${prop.desc}</p>
                <div className="flex gap-4 text-sm text-slate-600 mb-4">
                  <span>🛏 3 beds</span>
                  <span>🚿 2 baths</span>
                  <span>📐 1,850 sqft</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-emerald-600">${prop.price || '$450,000'}</span>
                  <button className="text-emerald-600 font-medium">View →</button>
                </div>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12 text-center">
        <span className="text-xl font-bold">${brandName}</span>
        <p className="text-slate-400 mt-2">© ${new Date().getFullYear()} | Your Property Partner</p>
      </footer>
    </div>
  );
}`

  // ============ E-COMMERCE TEMPLATE ============
  // Product-focused shopping experience with cart, pricing, categories
  const generateEcommerceTemplate = () => `// ${brandName} - E-Commerce Store
  export default function GeneratedComponent() {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <span className="text-2xl font-bold text-slate-900">${brandName}</span>
            ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-8">
            ${navLinks.map(l => `<a href="#" className="text-gray-600 hover:text-teal-600 font-medium">${l}</a>`).join('\n            ')}
            </nav>` : `<nav className="hidden md:flex gap-8">
              <a href="#" className="text-gray-600 hover:text-teal-600 font-medium">Products</a>
              <a href="#" className="text-gray-600 hover:text-teal-600 font-medium">Categories</a>
              <a href="#" className="text-gray-600 hover:text-teal-600 font-medium">Deals</a>
              <a href="#" className="text-gray-600 hover:text-teal-600 font-medium">About</a>
            </nav>`}
            <div className="flex items-center gap-4">
              <button className="relative text-gray-600 hover:text-teal-600 text-xl">
                🛒
                <span className="absolute -top-1 -right-2 bg-teal-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="bg-slate-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-slate-800">Sign In</button>
            </div>
          </div>
        </header>

        <section className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-20">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
            <div className="max-w-lg">
              <span className="bg-white/20 text-sm px-4 py-1 rounded-full">✨ New Season Collection</span>
              <h1 className="text-5xl font-bold mt-4 mb-6">${titleText || 'Discover Premium Products'}</h1>
              <p className="text-teal-100 text-lg mb-8">${descriptionText || 'Shop the latest collection with free shipping on orders over $50'}</p>
              <div className="flex gap-4">
                <button className="bg-white text-teal-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all">Shop Now →</button>
                <button className="border-2 border-white/50 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">View Deals</button>
              </div>
            </div>
            <div className="hidden lg:block w-80 h-80 bg-white/10 rounded-2xl backdrop-blur-sm"></div>
          </div>
        </section>

        <section className="py-8 bg-white border-b">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-2">🚚 Free Shipping over $50</span>
            <span className="flex items-center gap-2">🔄 30-Day Returns</span>
            <span className="flex items-center gap-2">🔒 Secure Checkout</span>
            <span className="flex items-center gap-2">⭐ 10,000+ Reviews</span>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Featured Products</h2>
              <div className="flex gap-2">
                <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm">All</button>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200">Electronics</button>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200">Fashion</button>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200">Home</button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              ${cardContent.map((item, i) => `
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100">
              <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <span className="text-6xl">${i === 0 ? '🎧' : i === 1 ? '⌚' : '👕'}</span>
                ${item.badge ? `<span className="absolute top-3 left-3 bg-teal-500 text-white text-xs px-3 py-1 rounded-full font-medium">${item.badge}</span>` : ''}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity">❤️</button>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
                  <span className="text-xs text-gray-400">(${128 + i * 47})</span>
                </div>
                <h3 className="font-semibold text-lg text-slate-900 mb-1">${item.title}</h3>
                <p className="text-sm text-gray-500 mb-3">${item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-slate-900">${item.price || '$99.99'}</span>
                  <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors">Add to Cart</button>
                </div>
              </div>
            </div>`).join('')}
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
            <p className="text-slate-400 mb-8">Get 10% off your first order and stay updated on new arrivals</p>
            <div className="flex max-w-md mx-auto">
              <input className="flex-1 px-4 py-3 rounded-l-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500" placeholder="Enter your email" />
              <button className="bg-teal-600 text-white px-6 py-3 rounded-r-lg font-medium hover:bg-teal-700">Subscribe</button>
            </div>
          </div>
        </section>

        <footer className="bg-slate-950 text-white py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <span className="text-xl font-bold">${brandName}</span>
                <p className="text-slate-400 mt-2 text-sm">Your one-stop shop for premium products.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Shop</h4>
                <div className="space-y-2 text-sm text-slate-400">
                  <p className="hover:text-white cursor-pointer">New Arrivals</p>
                  <p className="hover:text-white cursor-pointer">Best Sellers</p>
                  <p className="hover:text-white cursor-pointer">Sale</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Support</h4>
                <div className="space-y-2 text-sm text-slate-400">
                  <p className="hover:text-white cursor-pointer">FAQ</p>
                  <p className="hover:text-white cursor-pointer">Shipping</p>
                  <p className="hover:text-white cursor-pointer">Returns</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Connect</h4>
                <div className="flex gap-3 text-xl">📷 💬 📧</div>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-6 text-center text-slate-500 text-sm">
              © ${new Date().getFullYear()} ${brandName}. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }`

  // ============ GENERAL TEMPLATE ============
  const generateGeneralTemplate = () => `// GeneratedComponent - Modern Design
  export default function GeneratedComponent() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">${brandName}</span>
            ${navLinks.length > 0 ? `<nav className="hidden md:flex gap-8">
            ${navLinks.map(l => `<a href="#" className="text-gray-600 hover:text-indigo-600">${l}</a>`).join('\n            ')}
          </nav>` : ''}
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full">Get Started</button>
          </div>
        </header>

        <section className="py-24 text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">${titleText || 'Welcome to ' + brandName}</h1>
            <p className="text-xl text-gray-600 mb-10">${descriptionText || 'Building something amazing together'}</p>
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-full font-medium shadow-xl hover:shadow-2xl hover:scale-105 transition-all">Explore Now →</button>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              ${cardContent.map((item, i) => `
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl text-white mb-6">${i === 0 ? '✨' : i === 1 ? '🚀' : '💡'}</div>
              <h3 className="text-xl font-semibold mb-3">${item.title}</h3>
              <p className="text-gray-600">${item.desc}</p>
            </div>`).join('')}
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 text-white py-12 text-center">
          <span className="text-xl font-bold">${brandName}</span>
          <p className="text-gray-400 mt-2">© ${new Date().getFullYear()} ${brandName}</p>
        </footer>
      </div>
    );
}`

  // Generate the appropriate template
  let componentCode: string
  if (niche === 'auth') {
    console.log('[Sketch2Code] Using specialized AUTH template')
    componentCode = generateAuthTemplate()
  } else if (niche === 'restaurant_no_name') {
    console.log('[Sketch2Code] Using specialized RESTAURANT template')
    componentCode = generateRestaurantTemplate()
  } else if (nicheOverride) {
    console.log('[Sketch2Code] Using DYNAMIC template (structure from sketch, theme from niche)')
    componentCode = generateDynamicTemplate()
  } else {
    console.log('[Sketch2Code] Using HARDCODED template for auto-detected niche:', niche)
    componentCode = generateNicheTemplate()
  }

  return componentCode
}

// Generate a single element with absolute positioning and modern styling
function generatePositionedElement(el: DeepSeekElement): string {
  const text = el.label || el.properties?.text || ''

  switch (el.type) {
    case 'header':
      return `      <header 
        className="absolute bg-white shadow-sm border-b border-gray-200"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
  <div className="flex items-center justify-between h-full px-6">
    ${text ? `<span className="text-xl font-bold text-gray-900">${text}</span>` : ''}
  </div>
      </header>
  `
    case 'footer':
      return `      <footer 
        className="absolute bg-gray-50 border-t border-gray-200"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
  <div className="flex items-center justify-center h-full px-6">
    ${text ? `<span className="text-sm text-gray-500">${text}</span>` : ''}
  </div>
      </footer>
  `
    case 'text':
      const isTitle = el.height > 30 || (text && text.toLowerCase().includes('welcome'))
      const textStyle = isTitle
        ? 'text-3xl font-bold text-gray-900 tracking-tight'
        : 'text-base text-gray-700'
      return `      <div 
        className="absolute flex items-center ${textStyle}"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
        ${text || 'Text'}
      </div>
  `
    case 'button':
      return `      <button 
        className="absolute bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
        ${text || 'Button'}
      </button>
  `
    case 'input':
      return `      <input 
        type="text"
        placeholder="${text || 'Enter text...'}"
        className="absolute border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      />
  `
    case 'card':
    case 'container':
      return `      <div 
        className="absolute bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
        ${text ? `<div className="p-5"><h3 className="font-semibold text-gray-900">${text}</h3></div>` : ''}
      </div>
  `
    case 'textarea':
      return `      <textarea 
        placeholder="${text || 'Enter text...'}"
        className="absolute border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-all"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      />
  `
    case 'checkbox':
      return `      <div 
        className="absolute flex items-center gap-3"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
  <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
        ${text ? `<label className="text-gray-700">${text}</label>` : ''}
      </div>
  `
    case 'image':
      return `      <div 
        className="absolute bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center rounded-lg border border-gray-200"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
  <span className="text-gray-400 text-sm">Image</span>
      </div>
  `
    default:
      return `      <div 
        className="absolute border border-gray-200 rounded-lg bg-white"
        style={{left: ${el.x}, top: ${el.y}, width: ${el.width}, height: ${el.height}}}
      >
        ${text || ''}
      </div>
  `
  }
}

// Legacy function - generates semantic layout (kept for backward compatibility)
export function generateSemanticReactFromDeepSeek(analysis: DeepSeekAnalysisResult): string {
  const { elements, colors } = analysis

  let componentCode = `import React from 'react';

export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-white">
      `

  const headerElements = elements.filter((el) => el.type === "header" || (el.type === "navigation" && el.y < 100))
  const footerElements = elements.filter((el) => el.type === "footer" || el.y > 500)
  const mainElements = elements.filter((el) => !headerElements.includes(el) && !footerElements.includes(el))

  // Header
  if (headerElements.length > 0) {
    componentCode += generateHeaderSection(headerElements)
  }

  // Main content
  componentCode += `      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">\n`
  componentCode += generateMainSection(mainElements, colors)
  componentCode += `      </main>\n`

  // Footer
  if (footerElements.length > 0) {
    componentCode += generateFooterSection(footerElements)
  }

  componentCode += `    </div>
  );
}`

  return componentCode
}

function generateHeaderSection(elements: DeepSeekElement[]): string {
  let jsx = `      <header className="border-b border-gray-200 bg-white">\n`
  jsx += `        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">\n`
  jsx += `          <div className="flex justify-between items-center h-16">\n`

  // Get all elements with text content (from either label or properties.text)
  const textElements = elements
    .filter((el) => el.label || el.properties.text)
    .sort((a, b) => a.x - b.x)

  const brandElement = textElements[0]
  const navElements = textElements.slice(1)

  if (brandElement) {
    const brandText = brandElement.label || brandElement.properties.text
    jsx += `            <h1 className="text-xl font-bold text-gray-900">\n`
    jsx += `              ${brandText}\n`
    jsx += `            </h1>\n`
  }

  if (navElements.length > 0) {
    jsx += `            <nav className="flex gap-6">\n`
    navElements.forEach((el) => {
      const navText = el.label || el.properties.text
      jsx += `              <button className="text-gray-700 hover:text-gray-900">\n`
      jsx += `                ${navText}\n`
      jsx += `              </button>\n`
    })
    jsx += `            </nav>\n`
  }

  jsx += `          </div>\n`
  jsx += `        </div>\n`
  jsx += `      </header>\n`

  return jsx
}

function generateMainSection(elements: DeepSeekElement[], colors: DeepSeekAnalysisResult["colors"]): string {
  let jsx = ""

  // Group elements by type
  const allText = elements.filter((el) => el.type === "text")
  const titles = allText.filter((el) => el.height > 30 || (el.label && el.label.length > 10))
  const regularText = allText.filter((el) => !titles.includes(el))
  const buttons = elements.filter((el) => el.type === "button")
  const inputs = elements.filter((el) => el.type === "input")
  const textareas = elements.filter((el) => el.type === "textarea")
  const checkboxes = elements.filter((el) => el.type === "checkbox")
  const radios = elements.filter((el) => el.type === "radio")
  const selects = elements.filter((el) => el.type === "select")
  const cards = elements.filter((el) => el.type === "card" || el.type === "container")
  const images = elements.filter((el) => el.type === "image")

  // Title section - use detected text
  if (titles.length > 0) {
    const mainTitle = titles.sort((a, b) => b.height - a.height)[0]
    const titleText = mainTitle.label || mainTitle.properties.text || "Welcome"
    jsx += `        <div className="text-center mb-8">\n`
    jsx += `          <h2 className="text-3xl font-bold text-gray-900 mb-4">\n`
    jsx += `            ${titleText}\n`
    jsx += `          </h2>\n`
    jsx += `        </div>\n`
  }

  // Regular text elements (labels, paragraphs, etc.)
  if (regularText.length > 0) {
    jsx += `        <div className="space-y-2 mb-6">\n`
    regularText.forEach((textEl) => {
      const text = textEl.label || textEl.properties.text || ""
      if (text) {
        jsx += `          <p className="text-gray-700">${text}</p>\n`
      }
    })
    jsx += `        </div>\n`
  }

  // Cards/Containers grid
  if (cards.length > 0) {
    const cols = Math.min(cards.length, 3)
    jsx += `        <div className="grid grid-cols-1 md:grid-cols-${cols} gap-6 mb-8">\n`
    cards.forEach((card) => {
      const cardText = card.label || card.properties.text
      jsx += `          <div className="border-2 border-gray-300 rounded-lg p-6 hover:shadow-lg transition-shadow">\n`
      if (cardText) {
        jsx += `            <h3 className="text-lg font-semibold mb-2">${cardText}</h3>\n`
      }
      jsx += `            <p className="text-gray-500">Card content goes here</p>\n`
      jsx += `          </div>\n`
    })
    jsx += `        </div>\n`
  }

  // Images
  if (images.length > 0) {
    jsx += `        <div className="grid grid-cols-1 md:grid-cols-${Math.min(images.length, 3)} gap-4 mb-8">\n`
    images.forEach((img) => {
      jsx += `          <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">\n`
      jsx += `            <span className="text-gray-400">Image Placeholder</span>\n`
      jsx += `          </div>\n`
    })
    jsx += `        </div>\n`
  }

  // Form elements
  if (inputs.length > 0 || textareas.length > 0 || checkboxes.length > 0 || radios.length > 0 || selects.length > 0) {
    jsx += `        <div className="max-w-md mx-auto space-y-4 mb-8">\n`

    inputs.forEach((input) => {
      const placeholder = input.properties.placeholder || input.properties.text || "Enter text"
      jsx += `          <div>\n`
      if (input.label) {
        jsx += `            <label className="block text-sm font-medium text-gray-700 mb-1">${input.label}</label>\n`
      }
      jsx += `            <input\n`
      jsx += `              type="text"\n`
      jsx += `              placeholder="${placeholder}"\n`
      jsx += `              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"\n`
      jsx += `            />\n`
      jsx += `          </div>\n`
    })

    textareas.forEach((textarea) => {
      const placeholder = textarea.properties.placeholder || textarea.properties.text || "Enter text"
      jsx += `          <div>\n`
      if (textarea.label) {
        jsx += `            <label className="block text-sm font-medium text-gray-700 mb-1">${textarea.label}</label>\n`
      }
      jsx += `            <textarea\n`
      jsx += `              placeholder="${placeholder}"\n`
      jsx += `              rows={4}\n`
      jsx += `              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"\n`
      jsx += `            />\n`
      jsx += `          </div>\n`
    })

    selects.forEach((select) => {
      jsx += `          <div>\n`
      if (select.label) {
        jsx += `            <label className="block text-sm font-medium text-gray-700 mb-1">${select.label}</label>\n`
      }
      jsx += `            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">\n`
      jsx += `              <option>Option 1</option>\n`
      jsx += `              <option>Option 2</option>\n`
      jsx += `              <option>Option 3</option>\n`
      jsx += `            </select>\n`
      jsx += `          </div>\n`
    })

    checkboxes.forEach((checkbox) => {
      const label = checkbox.properties.text || "Option"
      jsx += `          <div className="flex items-center gap-2">\n`
      jsx += `            <input type="checkbox" id="${checkbox.id}" className="rounded border-gray-300" />\n`
      jsx += `            <label htmlFor="${checkbox.id}" className="text-gray-700">${label}</label>\n`
      jsx += `          </div>\n`
    })

    radios.forEach((radio, index) => {
      const label = radio.properties.text || `Option ${index + 1}`
      jsx += `          <div className="flex items-center gap-2">\n`
      jsx += `            <input type="radio" name="radioGroup" id="${radio.id}" className="border-gray-300" />\n`
      jsx += `            <label htmlFor="${radio.id}" className="text-gray-700">${label}</label>\n`
      jsx += `          </div>\n`
    })

    jsx += `        </div>\n`
  }

  // Buttons
  if (buttons.length > 0) {
    jsx += `        <div className="flex flex-wrap gap-4 justify-center">\n`
    buttons.forEach((button) => {
      const text = button.properties.text || "Button"
      const variant = button.properties.variant || "primary"

      let className = "px-6 py-2 rounded-md font-medium transition-colors "
      if (variant === "primary") {
        className += "bg-blue-600 text-white hover:bg-blue-700"
      } else if (variant === "secondary") {
        className += "bg-gray-600 text-white hover:bg-gray-700"
      } else {
        className += "border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
      }

      jsx += `          <button className="${className}">\n`
      jsx += `            ${text}\n`
      jsx += `          </button>\n`
    })
    jsx += `        </div>\n`
  }

  return jsx
}

function generateFooterSection(elements: DeepSeekElement[]): string {
  let jsx = `      <footer className="border-t border-gray-200 bg-gray-50 mt-auto">\n`
  jsx += `        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">\n`

  const textElements = elements.filter((el) => el.properties.text)

  if (textElements.length > 0) {
    jsx += `          <div className="text-center space-y-2">\n`
    textElements.forEach((element) => {
      jsx += `            <p className="text-gray-600">${element.properties.text}</p>\n`
    })
    jsx += `          </div>\n`
  }

  jsx += `        </div>\n`
  jsx += `      </footer>\n`

  return jsx
}

export function generateHTMLFromDeepSeek(analysis: DeepSeekAnalysisResult): string {
  const { elements } = analysis

  let htmlCode = `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Generated from Sketch</title>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body class="min-h-screen bg-white">
          `

  const headerElements = elements.filter((el) => el.type === "header" || (el.type === "navigation" && el.y < 100))
  const footerElements = elements.filter((el) => el.type === "footer" || el.y > 500)
  const mainElements = elements.filter((el) => !headerElements.includes(el) && !footerElements.includes(el))

  // Header
  if (headerElements.length > 0) {
    htmlCode += generateHeaderHTML(headerElements)
  }

  // Main
  htmlCode += `    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">\n`
  htmlCode += generateMainHTML(mainElements)
  htmlCode += `    </main>\n`

  // Footer
  if (footerElements.length > 0) {
    htmlCode += generateFooterHTML(footerElements)
  }

  htmlCode += `</body>
      </html>`

  return htmlCode
}

function generateHeaderHTML(elements: DeepSeekElement[]): string {
  let html = `    <header class="border-b border-gray-200 bg-white">\n`
  html += `        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">\n`
  html += `            <div class="flex justify-between items-center h-16">\n`

  const textElements = elements.filter((el) => el.properties.text).sort((a, b) => a.x - b.x)
  const brandElement = textElements[0]
  const navElements = textElements.slice(1)

  if (brandElement?.properties.text) {
    html += `                <h1 class="text-xl font-bold text-gray-900">${brandElement.properties.text}</h1>\n`
  }

  if (navElements.length > 0) {
    html += `                <nav class="flex gap-6">\n`
    navElements.forEach((el) => {
      html += `                    <button class="text-gray-700 hover:text-gray-900">${el.properties.text}</button>\n`
    })
    html += `                </nav>\n`
  }

  html += `            </div>\n`
  html += `        </div>\n`
  html += `    </header>\n`

  return html
}

function generateMainHTML(elements: DeepSeekElement[]): string {
  let html = ""

  const buttons = elements.filter((el) => el.type === "button")
  const inputs = elements.filter((el) => el.type === "input")
  const cards = elements.filter((el) => el.type === "card" || el.type === "container")

  if (cards.length > 0) {
    const cols = Math.min(cards.length, 3)
    html += `        <div class="grid grid-cols-1 md:grid-cols-${cols} gap-6 mb-8">\n`
    cards.forEach((card) => {
      html += `            <div class="border-2 border-gray-300 rounded-lg p-6">\n`
      html += `                <p class="text-gray-500">${card.properties.text || "Card Content"}</p>\n`
      html += `            </div>\n`
    })
    html += `        </div>\n`
  }

  if (inputs.length > 0) {
    html += `        <div class="max-w-md mx-auto space-y-4 mb-8">\n`
    inputs.forEach((input) => {
      html += `            <input type="text" placeholder="${input.properties.placeholder || "Enter text"}" class="w-full px-3 py-2 border rounded-md" />\n`
    })
    html += `        </div>\n`
  }

  if (buttons.length > 0) {
    html += `        <div class="flex gap-4 justify-center">\n`
    buttons.forEach((button) => {
      const variant = button.properties.variant === "primary" ? "bg-blue-600 text-white" : "border border-gray-300"
      html += `            <button class="px-4 py-2 rounded-md ${variant}">${button.properties.text || "Button"}</button>\n`
    })
    html += `        </div>\n`
  }

  return html
}

function generateFooterHTML(elements: DeepSeekElement[]): string {
  let html = `    <footer class="border-t border-gray-200 bg-gray-50 mt-auto">\n`
  html += `        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">\n`

  elements.forEach((element) => {
    if (element.properties.text) {
      html += `            <p class="text-gray-600">${element.properties.text}</p>\n`
    }
  })

  html += `        </div>\n`
  html += `    </footer>\n`

  return html
}
```

## lib/design-enhancer.ts

```typescript
// design-enhancer.ts
// AI-powered enhancement - transforms sketches into PRODUCTION websites

import { callWithFallback } from "./api-fallback"

export class DesignEnhancer {
    private apiKey: string

    constructor(apiKey: string) {
        this.apiKey = apiKey
    }

    async enhanceCode(code: string, enhancementLevel: number = 1): Promise<string> {
        const prompt = this.buildEnhancementPrompt(code, enhancementLevel)

        try {
            const response = await this.callAI(prompt)
            let enhancedCode = response
                .replace(/```jsx\n?/g, '')
                .replace(/```javascript\n?/g, '')
                .replace(/```tsx\n?/g, '')
                .replace(/```typescript\n?/g, '')
                .replace(/```\n?/g, '')
                .trim()

            if (enhancedCode.includes('function') || enhancedCode.includes('const') || enhancedCode.includes('export')) {
                return enhancedCode
            }
            return code
        } catch (error) {
            console.error('Enhancement failed:', error)
            return code
        }
    }

    private buildEnhancementPrompt(code: string, level: number): string {
        // Detect niche from the code content
        const niche = this.detectNiche(code)

        // Get niche-specific enhancement instructions
        const nicheInstructions = this.getNicheEnhancementInstructions(niche)

        return `You are a WORLD-CLASS frontend developer. Transform this code into a STUNNING, PRODUCTION-READY website.

## DETECTED NICHE: ${niche.toUpperCase()}

${nicheInstructions}

## TECHNICAL REQUIREMENTS
- Use Tailwind CSS ONLY
- NO import statements
- NO external icon libraries - use emoji (⚡✨🚀→⭐🔥📚🚗🍕🏠) only
- Component name MUST be: \`export default function GeneratedComponent()\`
- Return ONLY valid JSX code, no explanations

## CRITICAL JSX SAFETY RULES (MUST FOLLOW):
- NEVER use inline SVG data URIs in className (like bg-[url('data:image/svg+xml,...')])
- NEVER embed quotes inside className strings
- NEVER use complex bg-[url()] patterns with embedded HTML
- For patterns, use simple gradients like bg-gradient-to-br or solid colors
- Use simple Tailwind classes only, no arbitrary values with special characters

Current Code to Transform:
\`\`\`jsx
${code}
\`\`\`

TRANSFORM this into a GRAND, ${niche}-specific production website. Return ONLY the React code.`
    }

    private detectNiche(code: string): string {
        const lowerCode = code.toLowerCase()

        // Helper to check for whole word match (avoids 'facebook' matching 'book')
        const hasWord = (text: string, word: string): boolean => {
            const regex = new RegExp(`\\b${word}\\b`, 'i')
            return regex.test(text)
        }

        // Extract brand name from comments or first significant text
        const brandMatch = code.match(/Brand:\s*(\w+)|className[^>]*>([A-Z][a-zA-Z]+)</)
        const brandName = (brandMatch?.[1] || brandMatch?.[2] || '').toLowerCase()

        console.log('[Enhance] Detecting niche - Brand:', brandName, '| Code sample:', lowerCode.substring(0, 200))

        // Check brand name FIRST for quick detection
        if (brandName.includes('auto') || brandName.includes('car') || brandName.includes('motor')) {
            console.log('[Enhance] Detected: automotive (from brand)')
            return 'automotive'
        }
        if (brandName.includes('book') || brandName.includes('read') || brandName.includes('library')) {
            console.log('[Enhance] Detected: books (from brand)')
            return 'books'
        }
        if (brandName.includes('food') || brandName.includes('taste') || brandName.includes('chef') ||
            brandName.includes('kitchen') || brandName.includes('dine')) {
            console.log('[Enhance] Detected: food (from brand)')
            return 'food'
        }
        if (brandName.includes('home') || brandName.includes('property') || brandName.includes('estate')) {
            console.log('[Enhance] Detected: realestate (from brand)')
            return 'realestate'
        }

        // Fall back to content analysis with word boundaries
        // Automotive
        if (hasWord(lowerCode, 'vehicle') || hasWord(lowerCode, 'sedan') || hasWord(lowerCode, 'suv') ||
            hasWord(lowerCode, 'horsepower') || hasWord(lowerCode, 'car') || hasWord(lowerCode, 'automotive')) {
            console.log('[Enhance] Detected: automotive (from content)')
            return 'automotive'
        }

        // Books
        if (hasWord(lowerCode, 'bestseller') || hasWord(lowerCode, 'author') || hasWord(lowerCode, 'literary') ||
            hasWord(lowerCode, 'novel') || hasWord(lowerCode, 'reading') || hasWord(lowerCode, 'books')) {
            console.log('[Enhance] Detected: books (from content)')
            return 'books'
        }

        // Food
        if (hasWord(lowerCode, 'restaurant') || hasWord(lowerCode, 'dining') || hasWord(lowerCode, 'cuisine') ||
            hasWord(lowerCode, 'chef') || hasWord(lowerCode, 'culinary') || hasWord(lowerCode, 'recipe') ||
            hasWord(lowerCode, 'dish') || hasWord(lowerCode, 'menu') && hasWord(lowerCode, 'food')) {
            console.log('[Enhance] Detected: food (from content)')
            return 'food'
        }

        // Real estate
        if (hasWord(lowerCode, 'property') || hasWord(lowerCode, 'bedroom') || hasWord(lowerCode, 'sqft') ||
            hasWord(lowerCode, 'listing') || hasWord(lowerCode, 'apartment')) {
            console.log('[Enhance] Detected: realestate (from content)')
            return 'realestate'
        }

        // Tech
        if (hasWord(lowerCode, 'saas') || hasWord(lowerCode, 'api') || hasWord(lowerCode, 'developer') ||
            hasWord(lowerCode, 'startup') || hasWord(lowerCode, 'integration')) {
            console.log('[Enhance] Detected: tech (from content)')
            return 'tech'
        }

        console.log('[Enhance] Detected: general (no match)')
        return 'general'
    }

    private getNicheEnhancementInstructions(niche: string): string {
        const instructions: Record<string, string> = {
            automotive: `
## AUTOMOTIVE SHOWROOM DESIGN

### Visual Style:
- Use PURE BLACK background (bg-black) with subtle zinc accents
- RED accent color (#dc2626) for CTAs and highlights
- HUGE typography: text-8xl font-black tracking-tighter for headlines
- Full-screen hero section with "Scroll to Explore" indicator

### Must-Have Sections:
1. **Full-Height Hero**: Dark gradient, massive headline, dual CTAs
2. **Vehicle Showcase**: Large alternating image/text layouts (NOT cards!)
3. **Spec Sheets**: Grid with Horsepower, 0-60, Top Speed stats
4. **Configurator CTA**: "Build Your Dream Car" section
5. **Dark Footer**: Minimal, uppercase links

### Style Rules:
- Uppercase tracking-wider for labels
- Large vehicle image placeholders (aspect-video)
- Price displayed prominently with "Configure →" button
- No rounded corners on buttons - use sharp edges
- Luxury car website feel (think Porsche, Tesla)`,

            books: `
## LITERARY BOOKSHOP DESIGN

### Visual Style:
- WARM color palette: stone-100 background, amber/orange accents
- SERIF fonts for headings (use font-serif class)
- Cozy, inviting atmosphere
- Book cover placeholders in 2:3 aspect ratio

### Must-Have Sections:
1. **Hero with Stacked Books**: Show 3 tilted book covers
2. **Category Tabs**: Fiction, Non-Fiction, Bestsellers filter buttons
3. **Book Grid**: 4-column magazine-style layout with star ratings
4. **Author Spotlight**: Featured author section
5. **Book Club Signup**: Email input with warm CTA
6. **Warm Footer**: "Happy Reading! 📚"

### Style Rules:
- Star ratings (⭐⭐⭐⭐⭐) on every book
- "by Author Name" under each title
- Price tags and "Add to Cart" buttons
- Search bar with 🔍 icon in header
- Rounded-full buttons with amber colors`,

            food: `
## ELEGANT RESTAURANT DESIGN

### Visual Style:
- MINIMAL, sophisticated design
- Light background (neutral-50) with DARK text
- Orange (#ea580c) accent for CTAs
- LIGHT font weights (font-light) for elegance
- Wide letter-spacing (tracking-widest) for labels

### Must-Have Sections:
1. **Atmospheric Hero**: 70vh height, dark overlay, elegant headline
2. **Menu List**: NOT cards! Use horizontal layout with dish name, description, price
3. **Chef's Specials**: Highlighted dishes with badges
4. **Reservation Section**: Orange CTA "Make Reservation"
5. **Gallery Strip**: Food image placeholders
6. **Minimal Footer**: "Est. 2024 | Fine Dining"

### Style Rules:
- Prices aligned to the right (flex justify-between)
- Italic descriptions for dishes
- "Est. 2024" badge in hero
- Uppercase section labels with tracking-[0.3em]
- Elegant dividers between menu items`,

            realestate: `
## PROPERTY LISTING DESIGN

### Visual Style:
- Clean, professional look
- EMERALD green (#059669) as primary accent
- White cards on slate-50 background
- Large property images

### Must-Have Sections:
1. **Search Hero**: Large search bar with Location, Price, Type filters
2. **Property Cards**: Image + specs (🛏 beds, 🚿 baths, 📐 sqft)
3. **Featured Listings**: "Hot", "New", "Reduced" badges
4. **Agent Contact**: Photo circle + contact form
5. **Neighborhood Guide**: Area highlights
6. **Trust Section**: "500+ Happy Homeowners"

### Style Rules:
- Property cards with shadow-lg and hover:shadow-xl
- "For Sale" / "For Rent" badges on images
- Price in large emerald text
- "Schedule Viewing" buttons
- Map placeholder section`,

            tech: `
## SAAS/TECH MINIMAL DESIGN

### Visual Style:
- ULTRA CLEAN white background
- Minimal black text, subtle gray-100 accents
- Sharp, modern typography (font-sans)
- NO gradients in main content - save for CTAs only

### Must-Have Sections:
1. **Clean Hero**: "Now in Public Beta" badge, minimal headline
2. **Logos Bar**: "Trusted by" with fake company names
3. **Feature Grid**: 6 features with emoji icons (⚡🔒🔗📊🚀✨)
4. **Pricing Table**: 3 tiers (Free $0, Pro $29, Enterprise Custom)
5. **FAQ Section**: 4-5 questions (static, not expandable)
6. **Final CTA**: "Ready to get started?" banner
7. **Minimal Footer**: Just logo, copyright, social links

### Style Rules:
- "Popular" badge on middle pricing tier
- Checkmarks (✓) for feature lists
- border-2 border-gray-900 on featured pricing card
- Green dot indicator for "Live" status
- Very subtle shadows (shadow-sm)`,

            general: `
## MODERN GRADIENT DESIGN

### Visual Style:
- Gradient background: from-indigo-50 via-white to-purple-50
- Purple/indigo accent colors
- Glassmorphism cards (bg-white/80 backdrop-blur)
- Rounded-full buttons

### Must-Have Sections:
1. **Gradient Hero**: Centered headline with gradient text
2. **Feature Cards**: 3 cards with emoji icons
3. **Stats Section**: "10,000+ Users", "99.9% Uptime"
4. **Testimonials**: 2-3 customer quotes
5. **CTA Banner**: Gradient button
6. **Full Footer**: 4-column layout

### Style Rules:
- Text gradients: bg-clip-text text-transparent bg-gradient-to-r
- Card hover: hover:-translate-y-1 hover:shadow-xl
- Smooth transitions on everything
- Mix of rounded-xl and rounded-full elements`
        }

        return instructions[niche] || instructions.general
    }


    private async callAI(prompt: string): Promise<string> {
        // Use shared fallback utility to cycle through models on rate limit
        const result = await callWithFallback({
            messages: [{ role: 'user', content: prompt }],
            maxTokens: 10000,
            temperature: 0.85,
            apiKey: this.apiKey
        })

        console.log('[Design Enhancer] Used model:', result.model)
        return result.content
    }
}


```

## lib/export-system.tsx

```typescript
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

```

## lib/sketch-analyzer.ts

```typescript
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
```

## lib/utils.ts

```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

```

## hooks/use-mobile.ts

```typescript
import * as React from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return !!isMobile
}

```

## hooks/use-toast.ts

```typescript
'use client'

// Inspired by react-hot-toast library
import * as React from 'react'

import type { ToastActionElement, ToastProps } from '@/components/ui/toast'

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: 'ADD_TOAST',
  UPDATE_TOAST: 'UPDATE_TOAST',
  DISMISS_TOAST: 'DISMISS_TOAST',
  REMOVE_TOAST: 'REMOVE_TOAST',
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType['ADD_TOAST']
      toast: ToasterToast
    }
  | {
      type: ActionType['UPDATE_TOAST']
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType['DISMISS_TOAST']
      toastId?: ToasterToast['id']
    }
  | {
      type: ActionType['REMOVE_TOAST']
      toastId?: ToasterToast['id']
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: 'REMOVE_TOAST',
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case 'UPDATE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t,
        ),
      }

    case 'DISMISS_TOAST': {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      }
    }
    case 'REMOVE_TOAST':
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, 'id'>

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: 'UPDATE_TOAST',
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id })

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: 'DISMISS_TOAST', toastId }),
  }
}

export { useToast, toast }

```

## styles/globals.css

```css
@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

```

