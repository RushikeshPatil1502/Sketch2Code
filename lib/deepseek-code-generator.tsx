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

    // Food/Restaurant detection — MUST come before realestate since "home" is a common nav link
    // Count food-related keyword matches for confidence
    const foodKeywords = ['food', 'taste', 'restaurant', 'chef', 'dining', 'kitchen', 'cuisine',
      'reservation', 'eat', 'meal', 'flavor', 'dish', 'bud', 'bite', 'yum', 'delicious',
      'grill', 'pizza', 'burger', 'cafe', 'bakery', 'order', 'delivery',
      'menu', 'price', 'hours', 'appetizer', 'dessert', 'entree', 'recipe',
      'ingredients', 'serve', 'dine', 'table', 'view menu', 'menu item']
    const foodMatches = foodKeywords.filter(k => searchText.includes(k)).length
    if (foodMatches >= 1) return 'food'

    // Books detection
    if (searchText.includes('book') || searchText.includes('read') || searchText.includes('library') ||
      searchText.includes('author') || searchText.includes('literary') || searchText.includes('novel')) return 'books'

    // Automotive detection
    if (searchText.includes('car') || searchText.includes('auto') || searchText.includes('drive') ||
      searchText.includes('motor') || searchText.includes('vehicle') || searchText.includes('sedan') ||
      searchText.includes('suv') || searchText.includes('garage')) return 'automotive'

    // Real estate detection — require STRONG signals, not just "home" (which is a common nav link)
    const realestateStrong = ['property', 'estate', 'apartment', 'rent', 'listing', 'mortgage',
      'bedroom', 'sqft', 'square feet', 'realtor', 'realty']
    const hasStrongRealestate = realestateStrong.some(k => searchText.includes(k))
    // "home" or "house" alone only count if paired with another signal
    const hasWeakRealestate = searchText.includes('home') || searchText.includes('house') || searchText.includes('buy')
    if (hasStrongRealestate || (hasWeakRealestate && /\b(find|dream|search|browse|explore)\b/.test(searchText) && !searchText.includes('menu'))) return 'realestate'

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