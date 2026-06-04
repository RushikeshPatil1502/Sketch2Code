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
      
      // Food/Restaurant — includes menu, price, hours (common restaurant sketch words)
      if (/\b(food|taste|restaurant|chef|dining|kitchen|cuisine|reservation|menu|price|hours|appetizer|dessert|entree|recipe|dish|grill|pizza|burger|cafe|bakery|delivery)\b/.test(lower)) return 'food'
      
      // Generic words that might mean restaurant ONLY if the sketch is extremely barebones ("LOGO" and "MENU" only)
      if (lower.includes('logo') && lower.includes('menu') && !/\b(studio|project|team|about|tech|company|services)\b/.test(lower) && lower.length < 50) return 'restaurant_no_name'
      
      // Real estate — "home" alone is NOT enough (it's a common nav link), needs stronger signals
      if (/\b(property|estate|apartment|realty|listing|mortgage|realtor|sqft)\b/.test(lower)) return 'realestate'
      if (/\b(home|house|buy)\b/.test(lower) && /\b(find|dream|search|browse|explore)\b/.test(lower) && !lower.includes('menu')) return 'realestate'
      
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

