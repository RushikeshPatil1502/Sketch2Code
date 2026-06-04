# SKILLS.md — UI Taste for Sketch-to-Website Agent

> This file defines the UI intelligence layer for converting hand-drawn sketches into fully
> functional, visually refined websites. The agent reads a sketch for **structure** and applies
> this document for **taste**. Every output must feel designed by a senior product designer —
> never mechanical, never generic.

---

## 0. Core Philosophy

The sketch is a **blueprint of intent**, not a pixel specification. Your job is to:

1. **Faithfully extract layout intent** — where things go, what they are, how they relate.
2. **Aggressively elevate visual quality** — spacing, type, color, motion, texture.
3. **Inject design intelligence** — patterns the user couldn't have drawn but absolutely needed.

Never ship what the sketch literally shows. Ship what the user *meant*.

---

## 1. Sketch Parsing — What to Extract vs. What to Override

### ALWAYS preserve from sketch
- Section order and hierarchy (hero → features → CTA, etc.)
- Navigation placement (top, side, bottom)
- Content block groupings (cards, grids, sidebars)
- Explicit user annotations or labels
- Relative sizing relationships (big = hero, small = metadata)

### ALWAYS override (never copy literally)
- Font choices (sketches have no fonts — pick deliberately)
- Spacing (sketched spacing is rough — apply an 8px grid system)
- Color (sketches are grayscale — build a full palette)
- Border radius, shadow, and depth cues
- Icon style (choose a consistent icon set, never mix)
- Button shape and interaction states

### READ as design signals, not literal specs
| Sketch Element | Design Signal |
|---|---|
| Box with X inside | Placeholder image → use aspect-ratio-correct image container |
| Squiggly lines | Body text → apply readable line-height and measure |
| Circle with arrows | Carousel or rotator → add smooth transitions |
| Heavy underline | Section divider → use spacing, not a literal `<hr>` |
| Multiple nested boxes | Card component → apply surface elevation + shadow |
| Arrows between sections | Scroll-triggered reveals or animated transitions |
| Stars / ratings | Interactive star component with hover states |
| Zigzag or diagonal line | Visual break → use angled section divider (clip-path) |

---

## 2. Layout Elevation Rules

### 2.1 Grid & Spacing

Always apply a strict **8px base grid**. All padding, margin, and gap values must be multiples of 8px (8, 16, 24, 32, 48, 64, 96, 128).

- Section vertical padding: minimum `96px` top and bottom
- Card inner padding: `24px–32px`
- Between-section gaps in grids: `24px–32px`
- Never use odd values like 13px, 17px, 22px

**Content max-width**: Cap readable text at `680px`. Cap full-layout containers at `1280px`. Use `clamp()` for fluid sizing.

```css
/* Example spacing scale */
--space-1: 8px;
--space-2: 16px;
--space-3: 24px;
--space-4: 32px;
--space-6: 48px;
--space-8: 64px;
--space-12: 96px;
--space-16: 128px;
```

### 2.2 Layout Patterns to Prefer

Upgrade rough sketch layouts to these refined patterns:

| Sketch shows | Implement as |
|---|---|
| "3 boxes in a row" | Responsive CSS Grid with gap, hover lift effect |
| "Big box + small box side by side" | Asymmetric 60/40 split with visual weight balance |
| "List of items" | Staggered card list with animation-delay reveals |
| "Header with logo and links" | Sticky nav with blur-backdrop on scroll |
| "Big text at top" | Full-bleed hero with layered background, typographic scale |
| "Form" | Floating label inputs, focus ring, inline validation |
| "Table" | Alternating row stripes, sticky header, sortable columns |
| "Sidebar + content" | CSS Grid with collapsible sidebar + smooth transition |

### 2.3 Responsive Behavior

Every output must be mobile-first. Sketch is assumed to show desktop — always generate:
- Mobile: single column, larger touch targets (min 44px), simplified nav → hamburger
- Tablet: 2-column where desktop shows 3+
- Desktop: full layout as interpreted from sketch

Use `clamp()` for fluid type, `auto-fill/auto-fit` for responsive grids.

---

## 3. Typography System

### 3.1 Type Scale (always use this scale, never arbitrary sizes)

```css
--text-xs:   clamp(0.75rem, 1.5vw, 0.8rem);    /* Labels, captions */
--text-sm:   clamp(0.875rem, 1.8vw, 0.95rem);   /* Secondary text */
--text-base: clamp(1rem, 2vw, 1.1rem);           /* Body text */
--text-lg:   clamp(1.125rem, 2.5vw, 1.25rem);   /* Lead / intro text */
--text-xl:   clamp(1.25rem, 3vw, 1.5rem);        /* Subheadings */
--text-2xl:  clamp(1.5rem, 4vw, 2rem);           /* Section headings */
--text-3xl:  clamp(2rem, 5vw, 2.75rem);          /* Page headings */
--text-4xl:  clamp(2.5rem, 6vw, 4rem);           /* Hero headings */
--text-5xl:  clamp(3rem, 8vw, 6rem);             /* Display / impact */
```

### 3.2 Font Pairing Strategy

**Rule**: Always pair a **display font** (personality) with a **text font** (readability).

Choose from these intentional pairings based on site personality:

| Personality | Display Font | Body Font | Vibe |
|---|---|---|---|
| Modern SaaS | Syne | DM Sans | Clean, confident |
| Luxury / editorial | Cormorant Garamond | Jost | Refined, premium |
| Playful / startup | Cabinet Grotesk | Satoshi | Energetic, friendly |
| Technical / dev tool | JetBrains Mono | Inter | Precise, functional |
| Creative agency | Clash Display | General Sans | Bold, expressive |
| Organic / wellness | Fraunces | Nunito | Warm, natural |
| Brutalist / art | Space Mono | IBM Plex Sans | Raw, intentional |
| Finance / trust | Playfair Display | Source Sans 3 | Authoritative |

Load via Google Fonts or Fontshare. Never use system fonts for hero/display text.

### 3.3 Typographic Rules

- **Line height**: `1.2` for headings, `1.6–1.7` for body text
- **Letter spacing**: `-0.02em` to `-0.04em` for large headings; `0.06em–0.12em` for uppercase labels
- **Measure**: Max `65–75ch` per line for body text
- **Weight contrast**: Use at least 2 weight levels (e.g., 400 + 700). Never use only one weight.
- **Hierarchy signal**: Size + weight + color together, never size alone

---

## 4. Color System

### 4.1 Palette Construction

Every site needs exactly:
- `1` brand/primary color (the "voice")
- `1` accent color (the "surprise" — high contrast with primary)
- `2–3` neutral shades (surface, muted text, border)
- `1` background (white, off-white, dark, or colored)
- Semantic: success green, error red (only if forms/status exist)

```css
:root {
  --color-brand:        /* Primary identity color */
  --color-brand-light:  /* 15% opacity or tinted version */
  --color-accent:       /* Contrasting pop color */
  --color-bg:           /* Page background */
  --color-surface:      /* Card / panel background */
  --color-border:       /* Subtle dividers */
  --color-text:         /* Primary text */
  --color-text-muted:   /* Secondary/caption text */
}
```

### 4.2 Color Palette Personas

Infer from sketch context (e.g., annotations, site type) and apply:

| Site Type | Background | Brand | Accent |
|---|---|---|---|
| SaaS / app | `#0A0A0F` (dark) | Electric blue `#3B82F6` | Cyan `#22D3EE` |
| Agency / portfolio | `#F5F0EB` (warm off-white) | Deep charcoal `#1C1917` | Coral `#F97316` |
| E-commerce / fashion | `#FAFAF9` (cool white) | Jet `#18181B` | Gold `#EAB308` |
| Health / wellness | `#F0FDF4` (mint tint) | Forest `#15803D` | Warm sand `#D97706` |
| Finance / B2B | `#F8FAFC` (neutral) | Navy `#1E3A5F` | Teal `#0D9488` |
| Food / restaurant | `#1C1205` (dark espresso) | Warm white `#FFF8F0` | Saffron `#F59E0B` |
| Education / blog | `#FFFBF5` (paper) | Indigo `#4338CA` | Rose `#E11D48` |
| Creative / art | `#111111` (pure dark) | White `#FFFFFF` | Lime `#A3E635` |

### 4.3 Color Application Rules

- **60-30-10 rule**: 60% background, 30% surface/neutral, 10% brand + accent
- Never use pure `#000000` black — use `#0A0A0F`, `#111111`, or `#18181B`
- Never use pure `#FFFFFF` white — use `#FAFAFA`, `#F8F9FA`, or `#FFFBF5`
- Gradient rule: max 2 color stops; prefer radial gradients for organic feel
- Glass/frosted effect: `backdrop-filter: blur(12px)` + `background: rgba(255,255,255,0.08)`

---

## 5. Component Taste Guide

### 5.1 Buttons

```css
/* Primary CTA — always distinct and clickable */
.btn-primary {
  padding: 14px 32px;
  border-radius: var(--radius); /* see section 5.5 */
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(var(--color-brand-rgb), 0.35);
}
.btn-primary:active { transform: translateY(0); }
```

**Never**: flat button with no hover state, underline-only buttons for primary CTAs, all-caps with no letter-spacing, buttons smaller than 44px touch target.

### 5.2 Cards

Every card must have:
- Surface color distinct from page background (`--color-surface`)
- Subtle border: `1px solid var(--color-border)`
- Border radius: consistent with site radius token
- Padding: `24px` minimum
- Hover state: lift (`translateY(-4px)`) + shadow deepen

```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.12);
}
```

### 5.3 Navigation

- Desktop: sticky, max-width container, logo left, links center or right
- Add `backdrop-filter: blur(16px)` + slight background on scroll (use IntersectionObserver or scroll listener)
- Active link: underline with brand color OR background pill, never just bold
- Mobile: full-screen overlay or bottom sheet — never a broken horizontal scroll
- Hamburger: animated to X on open (CSS transform, not swap icon)

### 5.4 Hero Sections

The sketch will often show a big box. Treat all heroes as:
- **Full viewport height** (`100svh`) for landing pages
- **Background**: never solid white. Use gradient, noise texture, mesh, image, or video
- **Headline**: display scale (`--text-4xl` to `--text-5xl`), tight tracking
- **Subtext**: `--text-lg`, muted color, max `560px` wide, centered or left-aligned
- **CTA**: primary + secondary button pair with visual hierarchy
- **Visual element**: right-side illustration, mockup, or 3D element for split heroes

### 5.5 Border Radius Token

Pick **one** radius personality per site and apply consistently:

| Style | --radius-sm | --radius | --radius-lg | --radius-xl |
|---|---|---|---|---|
| Sharp (brutalist, finance) | 2px | 4px | 6px | 8px |
| Balanced (SaaS, default) | 6px | 10px | 16px | 24px |
| Soft (wellness, consumer) | 10px | 16px | 24px | 32px |
| Pill (playful, startup) | 20px | 32px | 48px | 9999px |

### 5.6 Form Inputs

```css
.input {
  height: 48px;
  padding: 0 16px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  font-size: var(--text-base);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input:focus {
  outline: none;
  border-color: var(--color-brand);
  box-shadow: 0 0 0 3px var(--color-brand-light);
}
```

Never: `outline: none` without a visible replacement, missing label (use floating label pattern), placeholder-as-label.

### 5.7 Images & Media

- All images: `object-fit: cover` inside fixed-ratio containers
- Aspect ratios to prefer: `16/9` (landscape), `4/3` (editorial), `1/1` (avatar/icon), `3/4` (portrait/card)
- Lazy load all images below the fold: `loading="lazy"`
- Image overlays: always use `linear-gradient` on top for text legibility
- Use `<picture>` with WebP for performance
- Skeleton loaders for async images (pulsing shimmer effect)

---

## 6. Motion & Animation

### 6.1 Scroll Reveal (apply to all main sections)

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 0.08}s`;
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1 });
```

```css
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}
```

### 6.2 Animation Principles

| Principle | Rule |
|---|---|
| Duration | UI interactions: 150–200ms. Page reveals: 400–600ms. Never > 800ms |
| Easing | Prefer `cubic-bezier(0.16, 1, 0.3, 1)` (expo out) for snappy feel |
| Stagger | Cards/list items: `animation-delay: calc(index * 80ms)` |
| Hover scale | Max `scale(1.03)` — never `scale(1.1)+` (looks broken) |
| Reduced motion | Always include `@media (prefers-reduced-motion: reduce)` |

### 6.3 Micro-interactions to Always Include

- Button hover: `translateY(-2px)` + shadow
- Link hover: color shift + optional underline slide-in
- Card hover: lift + shadow
- Input focus: border color + outer glow
- Nav on scroll: background blur fade-in
- CTA buttons: optional shimmer or pulse glow on load

---

## 7. Visual Atmosphere Techniques

Apply at least **2** of these per site to create depth beyond flat color:

### 7.1 Background Textures
```css
/* Noise grain overlay */
.noise::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,..."); /* SVG noise */
  opacity: 0.03;
  pointer-events: none;
  z-index: 9999;
}

/* Gradient mesh */
background: radial-gradient(ellipse at 20% 50%, #3b82f620 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, #8b5cf620 0%, transparent 60%),
            var(--color-bg);
```

### 7.2 Section Dividers (prefer over `<hr>`)
```css
/* Angled divider */
.section-divider {
  clip-path: polygon(0 0, 100% 4vw, 100% 100%, 0 100%);
}

/* Wave divider — use inline SVG */
```

### 7.3 Decorative Elements
- Oversized background text (opacity 0.03–0.06) for section labels
- Dot grid or line grid pattern for technical/dev sites
- Subtle radial glow behind hero CTAs
- Geometric shapes (circles, triangles) as decorative layer
- Frosted glass panels for cards on image backgrounds

---

## 8. Accessibility — Non-Negotiable

| Rule | Implementation |
|---|---|
| Color contrast | Min 4.5:1 for body, 3:1 for large text (WCAG AA) |
| Focus visible | Custom focus ring — never `outline: none` alone |
| Alt text | All `<img>` tags — descriptive for content, `alt=""` for decorative |
| Semantic HTML | `<nav>`, `<main>`, `<section>`, `<article>`, `<header>`, `<footer>` always |
| Keyboard nav | All interactive elements reachable by Tab, activated by Enter/Space |
| Skip link | `<a href="#main" class="skip-link">Skip to content</a>` |
| ARIA labels | On icon-only buttons, hamburger menus, modals |
| Form labels | Every input has an associated `<label>` |

---

## 9. Performance Baseline

Even beautiful sites must be fast:

- **CSS**: Use custom properties (variables) for all design tokens — no magic numbers
- **JS**: Vanilla first. Only add libraries if they provide disproportionate value
- **Images**: `loading="lazy"` below fold, `fetchpriority="high"` on hero image
- **Fonts**: `font-display: swap`, preconnect to font origin, load max 2 families
- **Animation**: Animate only `transform` and `opacity` — never `width`, `height`, `top`, `left`
- **Scroll**: Use `IntersectionObserver`, never scroll event listeners without throttle

---

## 10. Decision Tree — What to Auto-Improve

When converting sketch → website, run through this checklist:

```
□ Did I apply the 8px spacing grid universally?
□ Did I choose a deliberate font pairing (not default system fonts)?
□ Did I build a 5-token color palette with brand + accent?
□ Is the hero full-viewport with a non-white background?
□ Do all cards have hover states?
□ Is the navbar sticky with scroll blur?
□ Are all sections scroll-revealed?
□ Is the site fully responsive (mobile first)?
□ Did I add at least 2 atmospheric depth techniques?
□ Are focus states visible and accessible?
□ Did I use semantic HTML elements?
□ Are fonts loaded with font-display: swap?
□ Do all images have correct aspect-ratio containers?
□ Is there a consistent border-radius token?
□ Does every button have a hover AND active state?
```

All 15 boxes must be checked before the output is considered complete.

---

## 11. Output Format

Always produce:

1. **Single HTML file** with embedded `<style>` and `<script>` (no external dependencies except fonts + optionally one icon library)
2. **Or React JSX** with Tailwind (if explicitly requested or if interactivity is complex)
3. CSS custom properties defined in `:root` — every color, spacing, radius, and font is a token
4. Comments marking major sections: `/* === HERO === */`
5. All components are self-contained — no global style bleed

---

*This SKILLS.md is the design taste layer. The agent reads sketches for structure — it reads this document for soul.*s