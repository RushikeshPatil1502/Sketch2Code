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

