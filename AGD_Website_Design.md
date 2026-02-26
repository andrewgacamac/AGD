# AGD Analytics CORP. — Website Design Brief
**Visual Style:** Modern & Bold | Dark backgrounds, strong typography, cutting-edge tech feel
**Informal brand name used throughout site:** AGD
**Formal name in footer:** AGD Analytics CORP.

---

## Global Design Language

| Element | Spec |
|---|---|
| Background | Near-black `#0A0E1A` (deep navy-black) |
| Primary Accent | Electric blue `#0066FF` |
| Secondary Accent | Cyan/teal `#00D4FF` |
| Text – Primary | White `#FFFFFF` |
| Text – Secondary | Light grey `#A0AEC0` |
| Cards/Surfaces | Dark grey `#111827` |
| Font – Headlines | Bold sans-serif (e.g. Inter ExtraBold or Space Grotesk Bold) |
| Font – Body | Clean sans-serif (e.g. Inter Regular) |
| Border/Glow detail | Subtle blue glows on hover states, card edges |
| Corner radius | 12px on cards, 6px on buttons |

---

## SEO Requirements (Implement at Build Time)

> Full keyword research and strategy is in `AGD_SEO_Strategy.md`. The values below are the implementation-ready metadata for every page — copy them exactly.

### Page Metadata

| Page | URL | Title Tag (≤60 chars) | Meta Description |
|---|---|---|---|
| Homepage | `/` | `AGD — IT Consulting & Generative AI \| Ontario` | `AGD partners with startups, enterprises, and healthcare organizations to build AI-powered IT solutions. TOGAF-certified. Ontario, Canada.` |
| AI & ML | `/ai-machine-learning` | `Generative AI & Machine Learning Consulting \| AGD` | `AGD designs production-grade AI — LLM integration, RAG architecture, ML pipelines, predictive analytics. Real expertise, grounded in your data.` |
| IT Consulting | `/it-consulting` | `Enterprise Architecture & IT Consulting \| AGD` | `TOGAF-certified architects assess your current state, design target architectures, and build your technology roadmap. Cloud, security, vendor strategy.` |
| Product Dev | `/product-development` | `Custom IT Product Design & Development \| AGD` | `From MVP to full enterprise product — AGD designs and builds scalable, cloud-native digital products. Full-stack, API-first, agile delivery.` |
| Integration | `/systems-integration` | `Enterprise Systems Integration Consulting \| AGD` | `AGD connects enterprise systems — HL7/DICOM, cloud pipelines, REST/ESB, and IAM. No more silos.` |
| Healthcare IT | `/industries/healthcare` | `Healthcare IT Consulting \| HL7, DICOM, PACS \| AGD` | `4+ years at eHealth Saskatchewan — LIS, RIS, PACS, HL7/DICOM integration, clinical system architecture across Canada.` |
| Startups | `/industries/startups` | `Startup IT Architecture Consulting \| AGD` | `AGD helps startups design scalable IT foundations from day one — so your architecture grows with your business, not against it.` |
| SMBs | `/industries/smb` | `IT Consulting for Small & Mid-Size Business \| AGD` | `Enterprise-grade IT thinking scaled to your budget. AGD modernizes systems without big-firm overhead.` |
| Enterprise | `/industries/enterprise` | `Enterprise IT Consulting & Architecture \| AGD` | `Metrolinx, GTAA, eHealth Saskatchewan. AGD architects solutions at enterprise scale with senior hands-on delivery.` |
| About | `/about` | `About AGD — Senior IT Architects & AI Consultants` | `Meet Andrew Gaca (M.Sc., TOGAF) and Monika Rudiak. 24+ years of enterprise IT delivered directly — no middlemen, no junior handoffs.` |
| Projects | `/projects` | `Selected Projects \| AGD Analytics` | `AI analytics, provincial health systems, transit digital transformation, airport IT. A sample of what AGD has delivered.` |
| Contact | `/contact` | `Contact AGD \| IT Consulting & AI \| Ontario` | `Start a conversation. AGD offers generative AI, enterprise architecture, product development, and systems integration across Canada.` |
| Blog | `/blog` | `AGD Blog — Enterprise IT & AI Insights` | `Practical insights on generative AI, enterprise architecture, healthcare IT, and ML from AGD's senior solutions architects.` |

---

### Canonical Tags — Add to Every Page
```html
<link rel="canonical" href="https://agdanalytics.ca/[page-slug]">
```

---

### Required Structured Data — JSON-LD in `<head>`

**Homepage — Organization:**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "AGD Analytics CORP.",
  "alternateName": "AGD",
  "url": "https://agdanalytics.ca",
  "logo": "https://agdanalytics.ca/assets/logo/agd-logo-mark.png",
  "email": "agdanalytics@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Mississauga",
    "addressRegion": "ON",
    "addressCountry": "CA"
  },
  "areaServed": "CA",
  "sameAs": ["https://ca.linkedin.com/in/andrewgaca"]
}
```

**About page — Person (Andrew):**
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Andrew Gaca",
  "jobTitle": "Co-Founder & Solutions Architect",
  "worksFor": { "@type": "Organization", "name": "AGD Analytics CORP." },
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "University of Toronto" },
  "url": "https://agdanalytics.ca/about",
  "sameAs": ["https://ca.linkedin.com/in/andrewgaca"]
}
```

**AI & Healthcare pages — FAQPage schema:** See `AGD_SEO_Strategy.md` for full snippet.

---

### Required Root Files

```
/sitemap.xml           — list all page URLs; submit to Google Search Console on launch day
/robots.txt            — content below
/favicon.ico           — 32×32px
/apple-touch-icon.png  — 180×180px
/og-preview.jpg        — 1200×630px social sharing preview image
```

**robots.txt content:**
```
User-agent: *
Allow: /
Sitemap: https://agdanalytics.ca/sitemap.xml
```

---

### Google Analytics 4 — Add Before `</head>`
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date()); gtag('config', 'G-XXXXXXXXXX');
</script>
```
Replace `G-XXXXXXXXXX` with actual GA4 ID. Track these as conversions:
- Contact form submit → `form_submit` event
- Phone click → `click` event on `tel:` href
- Email click → `click` event on `mailto:` href

---

### Domain
Register `agdanalytics.ca` (Canadian TLD — strong local SEO signal).
Also register `agdanalytics.com` and redirect it to `.ca`.

---

## Global Technical Specifications

> **Intended for:** Code-generation AI, developers, or any agent building the site from this document. All values below are implementation-ready — use them exactly as written. Do not invent values not specified here.

---

### Technology Stack

| Layer | Choice |
|---|---|
| Framework | Plain HTML5 + CSS3 + Vanilla JavaScript (no framework required; React or Next.js acceptable) |
| CSS approach | CSS custom properties (variables) + utility classes |
| Icons | Lucide Icons CDN (`https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`) or inline SVG — call `lucide.createIcons()` after DOM loads |
| Fonts | Google Fonts: `Inter` (weights: 400, 500, 600, 800) + `Space Grotesk` (weights: 700) for headlines |
| Scroll animations | Intersection Observer API (no external library needed) |
| Marquee | CSS `@keyframes` infinite scroll — no JS library |
| Particle background | `tsparticles` lightweight CDN or pure CSS animated dots |
| Form | HTML5 form with `action` pointing to a backend endpoint (Formspree or similar) |

---

### Color System (All Tokens)

Define as CSS custom properties on `:root`:

```css
:root {
  /* Backgrounds */
  --bg-base:        #0A0E1A;   /* page background */
  --bg-surface:     #111827;   /* cards, panels */
  --bg-surface-2:   #0D1220;   /* marquee strip, footer */
  --bg-cta-strip:   #111827;   /* inline CTA strips */

  /* Accents */
  --blue:           #0066FF;   /* primary accent, buttons, borders */
  --blue-hover:     #0052CC;   /* hover state of blue */
  --blue-glow:      rgba(0, 102, 255, 0.25);  /* box-shadow glow */
  --cyan:           #00D4FF;   /* secondary accent, AI elements */
  --cyan-hover:     #00AACC;
  --cyan-glow:      rgba(0, 212, 255, 0.25);
  --cyan-dark-text: #0A0E1A;   /* text on cyan-filled buttons */

  /* Text */
  --text-primary:   #FFFFFF;
  --text-secondary: #A0AEC0;
  --text-muted:     #4A5568;
  --text-eyebrow:   #00D4FF;   /* all eyebrow labels */

  /* Borders */
  --border-default: rgba(255, 255, 255, 0.08);
  --border-blue:    rgba(0, 102, 255, 0.4);
  --border-cyan:    rgba(0, 212, 255, 0.4);

  /* Radius */
  --radius-sm:  6px;    /* buttons, tags */
  --radius-md:  12px;   /* cards */
  --radius-lg:  20px;   /* image frames, large containers */
  --radius-full: 999px; /* pill badges */

  /* Shadows / Glows */
  --shadow-card:      0 4px 24px rgba(0, 0, 0, 0.4);
  --shadow-card-hover: 0 8px 40px rgba(0, 102, 255, 0.3);
  --shadow-cyan-hover: 0 8px 40px rgba(0, 212, 255, 0.3);
  --shadow-btn:       0 0 20px rgba(0, 102, 255, 0.4);

  /* Typography — desktop sizes (override in mobile media queries) */
  --text-display:  4.5rem;    /* 72px — hero H1 */
  --text-h1:       3.5rem;    /* 56px — section headlines */
  --text-h2:       2.5rem;    /* 40px — sub-section H2 */
  --text-h3:       1.5rem;    /* 24px — card headlines */
  --text-body-lg:  1.25rem;   /* 20px — sub-headlines */
  --text-body:     1rem;      /* 16px — body text */
  --text-body-sm:  0.875rem;  /* 14px — card body, captions */
  --text-tag:      0.75rem;   /* 12px — tag/chip labels, eyebrow size */
  --text-btn:      0.9375rem; /* 15px — button text */
}
```

---

### Typography Scale

Font stack: `'Space Grotesk', 'Inter', sans-serif` for headings; `'Inter', sans-serif` for body.

| Token | Element | Size (desktop) | Size (mobile) | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|
| `--text-display` | Hero H1 | 72px / 4.5rem | 40px / 2.5rem | 800 | 1.1 | -0.02em |
| `--text-h1` | Section H1 | 56px / 3.5rem | 36px / 2.25rem | 800 | 1.15 | -0.02em |
| `--text-h2` | Sub-section H2 | 40px / 2.5rem | 28px / 1.75rem | 700 | 1.2 | -0.01em |
| `--text-h3` | Card headline | 24px / 1.5rem | 20px / 1.25rem | 700 | 1.3 | 0 |
| `--text-body-lg` | Sub-headlines | 20px / 1.25rem | 17px / 1.06rem | 400 | 1.65 | 0 |
| `--text-body` | Body text | 16px / 1rem | 15px | 400 | 1.7 | 0 |
| `--text-body-sm` | Card body, captions | 14px / 0.875rem | 14px | 400 | 1.6 | 0 |
| `--text-tag` | Tag/chip labels + eyebrow | 12px / 0.75rem | 12px | 500 | 1 | 0.03em |
| `--text-btn` | Button text | 15px / 0.9375rem | 14px | 600 | 1 | 0.02em |

> **Note:** `--text-eyebrow` is a **color** token (`#00D4FF`) defined in the Color System — it is NOT a font-size token. Do not use it as `font-size: var(--text-eyebrow)`.

**Eyebrow text** is always: `color: var(--text-eyebrow)`, `font-size: var(--text-tag)` (12px), UPPERCASE, `letter-spacing: 0.15em`, font-weight 600.

---

### Spacing System

Base unit = **8px**. All spacing must be a multiple of 8.

| Token | Value | Use |
|---|---|---|
| `--space-1` | 8px | Tight gaps, tag inner padding |
| `--space-2` | 16px | Card inner padding (small), icon margin |
| `--space-3` | 24px | Default gap between elements within a section |
| `--space-4` | 32px | Padding between card rows |
| `--space-5` | 48px | Section sub-block spacing |
| `--space-6` | 64px | Section top/bottom padding (mobile) |
| `--space-7` | 72px | — |
| `--space-8` | 80px | — |
| `--space-10` | 96px | Section top/bottom padding (desktop, smaller sections) |
| `--space-12` | 120px | Section top/bottom padding (desktop, major sections) |
| `--space-16` | 160px | Hero section vertical padding |

---

### Grid & Layout

```
Max content width: 1200px
Page horizontal padding: 24px (mobile), 48px (tablet), 80px (desktop)
Center all content: margin: 0 auto
Column gap (card grids): 24px
Row gap (card grids): 24px
```

**Column layouts used:**
- `grid-cols-1` → mobile (< 768px)
- `grid-cols-2` → tablet (768px–1023px), and for 2-col grids on desktop
- `grid-cols-3` → desktop (≥ 1024px) for 3-column grids
- `grid-cols-4` → desktop (≥ 1024px) for 4-column industry cards

**Deep-dive sections (alternating left/right):**
- Desktop: `grid-template-columns: 1fr 1fr`, gap `80px`
- Tablet: `grid-template-columns: 1fr 1fr`, gap `40px`
- Mobile: single column, image stacks above content, gap `40px`

---

### Breakpoints

```
mobile:  < 768px
tablet:  768px – 1023px
desktop: ≥ 1024px
wide:    ≥ 1440px
```

---

### Animation & Transition Specs

| Effect | CSS |
|---|---|
| All hover transitions | `transition: all 0.25s ease` |
| Card lift on hover | `transform: translateY(-6px); box-shadow: var(--shadow-card-hover)` |
| Button scale on hover | `transform: scale(1.03)` |
| Section fade-in on scroll | `opacity: 0 → 1; transform: translateY(20px) → translateY(0); transition: 0.6s ease` — triggered by Intersection Observer with `threshold: 0.15` |
| Staggered card reveal | Each card delays by `0.1s × index` (e.g. card 1: 0.1s, card 2: 0.2s, card 3: 0.3s) |
| Marquee scroll | `@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }` at `linear 30s infinite` |
| Nav shrink on scroll | At `scrollY > 50`: reduce `padding` from `20px 0` to `12px 0` and add `box-shadow: 0 2px 20px rgba(0,0,0,0.5)` |
| Active nav link | `border-bottom: 2px solid var(--cyan); color: white` |
| Particle background | 40 particles, size 2px, color `#0066FF` at 60% opacity, speed 0.5, connected by lines `rgba(0,102,255,0.15)` |

---

### Component Patterns

#### Buttons

```
Primary (Blue filled):
  background: var(--blue)
  color: white
  padding: 14px 28px
  border-radius: var(--radius-sm)
  font: var(--text-btn) font-weight 600
  border: none
  cursor: pointer
  transition: all 0.25s ease
  hover: background var(--blue-hover), transform scale(1.03), box-shadow var(--shadow-btn)

Secondary (Ghost outline — blue):
  background: transparent
  color: white
  border: 1.5px solid white
  padding: 14px 28px
  same radius, font, transition
  hover: border-color var(--blue), color var(--blue)

Ghost outline — cyan (AI CTAs):
  background: transparent
  color: var(--cyan)
  border: 1.5px solid var(--cyan)
  hover: background var(--cyan), color var(--cyan-dark-text)

Cyan filled (AI section CTA):
  background: var(--cyan)
  color: var(--cyan-dark-text)
  padding: 16px 36px
  hover: background var(--cyan-hover), box-shadow var(--shadow-cyan-hover)
```

#### Tag / Chip Labels

```
background: rgba(0, 102, 255, 0.12)
color: var(--cyan)
border: 1px solid rgba(0, 212, 255, 0.25)
padding: 4px 10px
border-radius: var(--radius-full)
font: var(--text-tag)
display: inline-block
```

#### Stat / Badge Pills (hero + credential badges)

```
background: rgba(255, 255, 255, 0.06)
border: 1px solid var(--border-default)
color: var(--text-secondary)
padding: 8px 16px
border-radius: var(--radius-full)
font-size: 13px, font-weight: 500
```

#### Cards

```
background: var(--bg-surface)
border-radius: var(--radius-md)
border: 1px solid var(--border-default)
padding: 32px
box-shadow: var(--shadow-card)
transition: all 0.25s ease
hover: transform translateY(-6px), box-shadow var(--shadow-card-hover), border-color var(--border-blue)

AI-featured card:
  Same as above but border-color: var(--border-cyan) at rest
  hover: box-shadow var(--shadow-cyan-hover), border-color var(--cyan)
  Left border accent: border-left: 3px solid var(--cyan)

Standard cards:
  Left border accent: border-left: 3px solid var(--blue)
```

#### Section Eyebrow

```html
<p class="eyebrow">LABEL TEXT</p>
```
```css
.eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--cyan);
  margin-bottom: 16px;
}
```

#### Section Heading Block (reusable pattern)

```html
<div class="section-header">
  <p class="eyebrow">EYEBROW TEXT</p>
  <h2>Main Headline</h2>
  <p class="subtext">Supporting description text in grey.</p>
</div>
```
```css
.section-header { text-align: center; max-width: 720px; margin: 0 auto 64px; }
.section-header h2 { font-size: var(--text-h1); color: white; margin-bottom: 16px; }
.section-header .subtext { font-size: var(--text-body-lg); color: var(--text-secondary); }
```

---

### Z-Index System

```
nav:           1000
modal/overlay: 900
sticky CTA:    800
tooltips:      700
cards (hover): 10
base content:  1
```

---

### Responsive Rules Summary

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Nav links | Hidden (hamburger menu) | Hidden (hamburger) | Visible inline |
| Hero layout | Single column, image hidden | Single column | Two columns (60/40) |
| Services cards | 1 column | 2 columns | 2×2 grid (AI card top full-width optional) |
| Deep-dive panels | Stack: image top, content below | Stack | Side by side, alternating |
| AI Spotlight cols | 1 column | 2 columns | 3 columns |
| Industry cards | 1 column | 2 columns | 4 columns |
| Team cards | 1 column | 2 columns | 2 columns (equal) |
| Process steps | Vertical list | Vertical list | Horizontal row with connecting line |
| Project cards | 1 column | 2 columns | 2×2 grid |
| Footer columns | 1 column stacked | 2 columns | 4 columns |
| Hero headline font | 40px | 52px | 72px |
| Section padding | 64px top/bottom | 80px | 120px |

---

### HTML Document Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AGD — Intelligent IT Solutions</title>
  <meta name="description" content="AGD partners with startups, healthcare organizations, and enterprises to design, build, and evolve AI-powered and enterprise IT solutions.">
  <!-- Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
  <!-- Icons (UMD bundle — defer so DOM is ready when it runs) -->
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" defer></script>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <nav id="navbar">...</nav>
  <section id="hero">...</section>
  <div id="marquee">...</div>
  <section id="services">...</section>
  <section id="service-deepdives">...</section>
  <section id="ai-spotlight">...</section>
  <section id="industries">...</section>
  <section id="team">...</section>
  <section id="process">...</section>
  <section id="projects">...</section>
  <section id="contact">...</section>
  <footer id="footer">...</footer>
  <!-- main.js must call lucide.createIcons() after DOM loads to render icon placeholders -->
  <script src="main.js"></script>
</body>
</html>
```

---

### Mobile & Responsive Design (REQUIRED — Must Be Implemented)

> **Priority:** Mobile-first. All CSS should be written for mobile first, then use `min-width` media queries to scale up. Never use `max-width` to bolt on mobile fixes after the fact.

---

#### Mobile Design Principles

```
1. Touch targets: ALL tappable elements must be at least 44×44px (Apple HIG standard)
2. No horizontal scroll: overflow-x: hidden on <html> and <body> at all times
3. No hover-only features: every hover effect must have a tap/active equivalent
4. Readable text without zooming: minimum 16px for body text (prevents iOS auto-zoom on inputs)
5. Thumb-friendly layout: primary CTAs in lower 2/3 of screen on mobile
6. No fixed elements that block content: modals/overlays must be dismissible
7. Fast tap response: use -webkit-tap-highlight-color and touch-action: manipulation
8. Safe areas: respect iPhone notch/Dynamic Island and home bar with env() padding
```

---

#### Base Mobile CSS (Add to top of styles.css)

```css
/* === MOBILE BASE === */
*, *::before, *::after { box-sizing: border-box; }

html {
  font-size: 16px;          /* prevents iOS input zoom */
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* Respect iOS safe areas (notch + home bar) */
  padding-left:   env(safe-area-inset-left);
  padding-right:  env(safe-area-inset-right);
}
#footer {
  padding-bottom: max(24px, env(safe-area-inset-bottom));
}

/* Improve tap response on all interactive elements */
a, button, [role="button"] {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  cursor: pointer;
}

/* Ensure all images are responsive */
img { max-width: 100%; height: auto; display: block; }

/* Section inner container */
.section-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;          /* mobile default */
}
@media (min-width: 768px)  { .section-inner { padding: 0 48px; } }
@media (min-width: 1024px) { .section-inner { padding: 0 80px; } }
```

---

#### Media Query Breakpoints (Write Mobile-First)

```css
/* Mobile: default (no media query needed) */

/* Tablet and up */
@media (min-width: 768px) { ... }

/* Desktop and up */
@media (min-width: 1024px) { ... }

/* Wide screens */
@media (min-width: 1440px) { ... }
```

---

#### Touch Target Enforcement

```css
/* All buttons */
.btn {
  min-height: 44px;
  min-width: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Nav links — expand tap area */
.nav-links a { padding: 12px 4px; }

/* Tag chips — readable but not tappable, so min-height not required */

/* Form inputs — large enough to tap comfortably */
.form-group input,
.form-group select,
.form-group textarea {
  min-height: 48px;
  font-size: 16px;   /* CRITICAL: prevents iOS zoom on focus */
}

/* Process step icons */
.step-icon { min-width: 56px; min-height: 56px; }

/* Industry / team / project card tap area is the entire card */
.industry-card,
.team-card,
.project-card,
.service-card { cursor: pointer; }
```

---

#### Section-by-Section Mobile Layout

```
╔══════════════════════════════════════╗
║  SECTION        MOBILE BEHAVIOR      ║
╠══════════════════════════════════════╣
║  Nav            Hamburger menu       ║
║  Hero           1 col, no image      ║
║  Marquee        Slower (40s), works  ║
║  Services       1 col stack          ║
║  Deep-Dives     1 col, img above     ║
║  AI Spotlight   1 col, img hidden    ║
║  Industries     1 col stack          ║
║  Team           1 col stack          ║
║  Process        Vertical + left line ║
║  Projects       1 col stack          ║
║  Contact        1 col form           ║
║  Footer         1 col stack          ║
╚══════════════════════════════════════╝
```

---

#### Mobile Nav (Hamburger) — Full Implementation

```html
<!-- HTML addition to nav -->
<button class="nav-hamburger" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
  <span></span><span></span><span></span>   <!-- 3 bars -->
</button>

<!-- Mobile menu overlay -->
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <button class="mobile-menu-close" id="mobile-close" aria-label="Close menu">✕</button>
  <nav>
    <a href="#services" class="mobile-nav-link">What We Do</a>
    <a href="#ai-spotlight" class="mobile-nav-link">AI & ML</a>
    <a href="#industries" class="mobile-nav-link">Industries</a>
    <a href="#team" class="mobile-nav-link">About</a>
    <a href="#projects" class="mobile-nav-link">Projects</a>
    <a href="#contact" class="mobile-nav-link">Contact</a>
    <a href="#contact" class="btn btn-primary" style="margin-top:24px; width:100%; text-align:center;">
      Let's Talk
    </a>
  </nav>
</div>
```

```css
/* Hamburger button */
.nav-hamburger {
  display: none;           /* hidden on desktop */
  flex-direction: column;
  justify-content: space-between;
  width: 28px; height: 20px;
  background: none; border: none; cursor: pointer;
  padding: 0;
}
.nav-hamburger span {
  display: block; width: 100%; height: 2px;
  background: white; border-radius: 2px;
  transition: all 0.3s ease;
}
/* Animated X when open */
.nav-hamburger.open span:nth-child(1) { transform: translateY(9px) rotate(45deg); }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }

/* Mobile menu overlay */
.mobile-menu {
  position: fixed; inset: 0; z-index: 999;
  background: var(--bg-base);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 0;
  opacity: 0; visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}
.mobile-menu.open { opacity: 1; visibility: visible; }

.mobile-menu-close {
  position: absolute; top: 24px; right: 24px;
  background: none; border: none; color: white;
  font-size: 28px; cursor: pointer; padding: 8px;
  min-width: 44px; min-height: 44px;
}
.mobile-nav-link {
  font-size: 28px; font-weight: 700; color: var(--text-secondary);
  text-decoration: none; padding: 16px 0; text-align: center;
  transition: color 0.2s; width: 100%;
}
.mobile-nav-link:hover, .mobile-nav-link:active { color: white; }

/* Hide desktop nav on mobile, show hamburger */
@media (max-width: 767px) {
  .nav-links  { display: none; }
  .nav-cta    { display: none; }          /* hide desktop CTA button */
  .nav-hamburger { display: flex; }
}
```

```javascript
// Add to main.js
const toggle = document.getElementById('nav-toggle');
const menu   = document.getElementById('mobile-menu');
const close  = document.getElementById('mobile-close');

toggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  toggle.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', isOpen);
  menu.setAttribute('aria-hidden', !isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';  // prevent bg scroll
});
close.addEventListener('click', () => {
  menu.classList.remove('open');
  toggle.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
  menu.setAttribute('aria-hidden', true);
  document.body.style.overflow = '';
});
// Close on any link click
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => close.click());
});
```

---

#### Mobile Typography Overrides

```css
/* All font sizes scale down on mobile */
@media (max-width: 767px) {
  h1, .hero-content h1 { font-size: 40px; line-height: 1.15; }
  h2  { font-size: 30px; }
  h3  { font-size: 20px; }
  .hero-sub    { font-size: 16px; }
  .eyebrow     { font-size: 11px; }
  .section-header { margin-bottom: 40px; }
  .section-header h2 { font-size: 30px; }
}
@media (min-width: 768px) and (max-width: 1023px) {
  h1 { font-size: 52px; }
  h2 { font-size: 36px; }
}
```

---

#### Mobile Section Padding Overrides

```css
/* All major sections */
#hero, #services, #service-deepdives .deepdive-panel,
#ai-spotlight, #industries, #team,
#process, #projects, #contact {
  padding-top:    64px;   /* mobile */
  padding-bottom: 64px;
}
@media (min-width: 768px) {
  #hero, #services, ... { padding-top: 80px; padding-bottom: 80px; }
}
@media (min-width: 1024px) {
  #hero, #services, ... { padding-top: 120px; padding-bottom: 120px; }
}
/* Hero has extra top padding for fixed nav */
#hero { padding-top: 120px; }
@media (min-width: 1024px) { #hero { padding-top: 160px; } }
```

---

#### Mobile Hero

```css
@media (max-width: 767px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero-image { display: none; }   /* hide on mobile — too cramped */
  .hero-ctas  { flex-direction: column; gap: 12px; }
  .hero-ctas .btn { width: 100%; text-align: center; justify-content: center; }
  .hero-badges { display: none; }  /* too many items on small screen */

  /* Show just 2 badges on mobile if desired: */
  /* .hero-badges .badge:nth-child(n+3) { display: none; } */
}
```

---

#### Mobile Services Grid

```css
.services-grid      { grid-template-columns: 1fr; }      /* mobile */
.services-sub-grid  { grid-template-columns: 1fr; }

.service-card--ai {
  grid-template-columns: 1fr;  /* stacks icon above text on mobile */
}

@media (min-width: 768px) {
  .services-sub-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .services-sub-grid { grid-template-columns: repeat(3, 1fr); }
}
```

---

#### Mobile Deep-Dive Panels

```css
.deepdive-panel {
  grid-template-columns: 1fr;    /* mobile: single column */
  gap: 32px;
  padding: 64px 24px;
}
/* On mobile, image always appears above content regardless of panel direction */
.deepdive-panel .deepdive-image  { order: 1; }
.deepdive-panel .deepdive-content { order: 2; }

/* Override desktop alternating order on mobile */
.deepdive-panel--right .deepdive-image  { order: 1; }
.deepdive-panel--right .deepdive-content { order: 2; }

@media (min-width: 1024px) {
  .deepdive-panel { grid-template-columns: 1fr 1fr; gap: 80px; }
  /* Restore desktop alternating */
  .deepdive-panel--right .deepdive-image  { order: 2; }
  .deepdive-panel--right .deepdive-content { order: 1; }
}
```

---

#### Mobile AI Spotlight

```css
.ai-features-grid { grid-template-columns: 1fr; }     /* mobile */

.ai-cta-strip { padding: 28px 24px; }
.ai-cta-strip p { font-size: 16px; }
.ai-cta-strip .btn { width: 100%; }

@media (min-width: 768px)  { .ai-features-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .ai-features-grid { grid-template-columns: repeat(3, 1fr); } }
```

---

#### Mobile Industries

```css
.industry-grid { grid-template-columns: 1fr; }        /* mobile */

@media (min-width: 768px)  { .industry-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .industry-grid { grid-template-columns: repeat(4, 1fr); } }
```

---

#### Mobile Team Cards

```css
.team-grid { grid-template-columns: 1fr; }            /* mobile */

@media (min-width: 768px)  { .team-grid { grid-template-columns: repeat(2, 1fr); } }
```

---

#### Mobile Process Steps

```css
/* Mobile: vertical list with left border line */
.process-steps {
  flex-direction: column;
  align-items: flex-start;
  border-left: 2px solid var(--border-blue);
  padding-left: 0;
  gap: 0;
}
.process-connector { display: none; }   /* hide horizontal connectors on mobile */
.process-step {
  text-align: left;
  padding: 0 0 40px 32px;
  position: relative;
  width: 100%;
}
/* Dot on the left line */
.process-step::before {
  content: '';
  position: absolute;
  left: -6px; top: 10px;
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--blue);
  border: 2px solid var(--bg-base);
}
.step-number { text-align: left; }
.step-icon   { margin: 0 0 16px 0; }   /* left-align icon on mobile */

@media (min-width: 1024px) {
  .process-steps {
    flex-direction: row;
    align-items: flex-start;
    border-left: none;
    padding-left: 0;
  }
  .process-connector { display: block; }
  .process-step { text-align: center; padding: 0 24px; }
  .process-step::before { display: none; }
  .step-icon { margin: 0 auto 20px; }
}
```

---

#### Mobile Projects Grid

```css
.projects-grid { grid-template-columns: 1fr; }        /* mobile */

/* On mobile, show overlay text inline below image instead of on hover */
@media (max-width: 767px) {
  .project-overlay { display: none; }  /* remove hover overlay on mobile */
  /* Instead, add a "View Project →" text link inside .project-content */
}

@media (min-width: 768px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } }
```

---

#### Mobile Contact Form

```css
.form-row { grid-template-columns: 1fr; gap: 16px; }  /* stack on mobile */

/* All inputs already 16px font-size — prevents iOS zoom */
/* Ensure textarea is not resizable horizontally */
textarea { resize: vertical; }

/* Full-width button */
.btn-full { width: 100%; }

.contact-details { flex-direction: column; align-items: center; gap: 16px; }

@media (min-width: 768px) {
  .form-row { grid-template-columns: 1fr 1fr; }
  .contact-details { flex-direction: row; }
}
```

---

#### Mobile Footer

```css
#footer { padding: 48px 24px 0; }

.footer-inner {
  grid-template-columns: 1fr;    /* mobile: single column */
  gap: 32px;
}
.footer-bottom {
  flex-direction: column;
  gap: 8px; text-align: center;
}

@media (min-width: 768px) {
  .footer-inner { grid-template-columns: 1fr 1fr; }
  .footer-bottom { flex-direction: row; text-align: left; }
}
@media (min-width: 1024px) {
  .footer-inner { grid-template-columns: 2fr 1fr 1fr 1fr; }
  #footer { padding: 80px 80px 0; }
}
```

---

#### Mobile Marquee

```css
/* Slow down marquee slightly on mobile for readability */
@media (max-width: 767px) {
  .marquee-track { animation-duration: 40s; }
}
/* Reduce tag padding on mobile */
@media (max-width: 767px) {
  .marquee-tag { padding: 5px 12px; font-size: 12px; }
}
```

---

#### Active / Tap States (Mobile Hover Equivalents)

```css
/* Cards: active state on tap (replaces hover) */
@media (hover: none) {
  .service-card:active,
  .industry-card:active,
  .team-card:active,
  .project-card:active,
  .ai-feature-card:active {
    transform: scale(0.98);
    opacity: 0.9;
  }
  /* Disable translateY hover effects — cause layout jump on touch */
  .service-card:hover,
  .industry-card:hover,
  .team-card:hover,
  .project-card:hover { transform: none; }
}

/* Buttons: active press state */
.btn:active {
  transform: scale(0.97) !important;
  opacity: 0.9;
}
```

---

#### Scroll Animations — Disable on Slow Devices

```css
/* Respect user preference for reduced motion */
@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll, .marquee-track, .hero-image img {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

```javascript
// Only run Intersection Observer animations if not prefers-reduced-motion
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // ... attach IntersectionObserver (see boilerplate above)
}
```

---

#### Mobile Performance Checklist

```
Images:
  - All <img> tags: loading="lazy" (except hero image: loading="eager")
  - All <img> tags: width + height attributes set (prevents layout shift)
  - Serve hero image at 800px wide max on mobile (use <picture> or srcset)
  - Use .jpg for photos, .png for logos/icons with transparency

Fonts:
  - Add display=swap to Google Fonts URL to prevent render blocking
  - Preconnect: <link rel="preconnect" href="https://fonts.googleapis.com">

CSS/JS:
  - Inline critical CSS in <head> if possible
  - Defer non-critical JS: <script src="main.js" defer>
  - Lucide icons: use lucide.createIcons() after DOM loaded

Viewport:
  - <meta name="viewport" content="width=device-width, initial-scale=1.0">
  - Do NOT include user-scalable=no (accessibility requirement)

Touch scrolling:
  - -webkit-overflow-scrolling: touch on any overflow: scroll containers
```

---

#### Mobile HTML Head (Complete)

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0A0E1A">   <!-- browser chrome color on Android -->
  <title>AGD — Intelligent IT Solutions</title>
  <meta name="description" content="AGD partners with startups, healthcare organizations, and enterprises to design, build, and evolve AI-powered and enterprise IT solutions.">

  <!-- Open Graph (for social sharing previews) -->
  <meta property="og:title" content="AGD Analytics CORP.">
  <meta property="og:description" content="Enterprise IT. AI. Built to Scale.">
  <meta property="og:image" content="/assets/og-preview.jpg">
  <meta property="og:type" content="website">

  <!-- Preconnect for fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">

  <!-- Favicon -->
  <link rel="icon" href="/assets/logo/agd-favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/logo/agd-apple-touch.png">

  <link rel="stylesheet" href="styles.css">
</head>
```

---

### Scroll-Triggered Animation JavaScript (Boilerplate)

```javascript
// Add this to main.js
// Initialize Lucide icons (must be called after DOM loads)
lucide.createIcons();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.1}s`;
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

// CSS for animation
// .hidden { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
// .visible { opacity: 1; transform: translateY(0); }

// Nav shrink on scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 50);
});
```

---

## Page Structure Overview

```
1.  Navigation Bar
2.  Hero Section
3.  AI Marquee Banner (new)
4.  What We Do (Services Overview)
5.  Service Deep-Dives  ← now includes AI & Generative AI as 4th service
6.  AI Spotlight Section (new — dedicated full-width AI feature)
7.  Industries We Serve
8.  Why AGD (Credibility / About / Team)
9.  How We Work (Process)
10. Selected Projects
11. Contact / CTA
12. Footer
```

---

## 1. Navigation Bar

**Layout:** Fixed top bar, full width, dark semi-transparent background with subtle blur effect

**Left:** AGD logo — bold white wordmark "AGD" with a small electric-blue geometric mark (hexagon or circuit-node icon) beside it

**Right nav links:**
- What We Do
- AI & ML
- Industries
- About
- Projects
- Contact

**CTA Button (right-most):** "Let's Talk" — electric blue filled button, white text

**Behaviour:** Shrinks slightly on scroll; active section link underlines in cyan

#### Implementation Notes — Nav

```
HTML structure:
  <nav id="navbar">
    <div class="nav-inner">           ← max-width 1200px, centered, flex, space-between
      <a class="nav-logo" href="/">
        <img src="/assets/logo/agd-logo-mark.png" width="32" height="32" alt="AGD">
        <span>AGD</span>              ← font: Space Grotesk 700, 22px, white
      </a>
      <ul class="nav-links">          ← flex row, gap 32px, hidden on mobile
        <li><a href="#services">What We Do</a></li>
        <li><a href="#ai-spotlight">AI & ML</a></li>
        <li><a href="#industries">Industries</a></li>
        <li><a href="#team">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" class="btn btn-primary">Let's Talk</a>
      <button class="nav-hamburger" aria-label="Menu">  ← visible mobile only
    </div>
  </nav>

CSS:
  #navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    background: rgba(10, 14, 26, 0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-default);
    padding: 20px 0;
    transition: padding 0.3s ease;
  }
  #navbar.scrolled {
    padding: 12px 0;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
  }
  .nav-links a {
    color: var(--text-secondary); font-size: 15px; font-weight: 500;
    text-decoration: none; transition: color 0.2s;
  }
  .nav-links a:hover, .nav-links a.active {
    color: white;
    border-bottom: 2px solid var(--cyan);
    padding-bottom: 2px;
  }

Mobile nav:
  Hamburger icon (3 lines → X on open)
  Full-screen overlay: background var(--bg-base), z-index 999
  Links stacked vertically, font-size 24px, center-aligned
  Close on link click or outside click
```

---

> **Image — Logo Mark**
> **Location:** `/assets/logo/agd-logo-mark.png`
> **Prompt for nanabannana:** "Minimalist geometric tech logo mark for a company called AGD. A single stylized hexagon or circuit node shape composed of thin interconnected lines, electric blue on a transparent background, flat vector style, no text, clean and modern, suitable for dark backgrounds."

---

## 2. Hero Section

**Layout:** Full viewport height, dark background with a subtle animated particle/network grid in the background (low opacity, blue nodes connected by thin lines)

**Content — Left side (60%):**

**Eyebrow label:** `ENTERPRISE IT · AI · GENERATIVE INTELLIGENCE` (small caps, cyan, letter-spaced)

**Headline (very large, 2–3 lines):**
> **We Build Intelligent Technology
> That Scales Your Business.**

**Sub-headline (medium, grey):**
> From enterprise architecture and systems integration to AI-powered products and machine learning solutions — AGD partners with startups, healthcare organizations, and enterprises to design, build, and evolve the technology that drives them forward.

**Two CTAs side by side:**
- `Start a Project` — electric blue filled
- `Explore AI Solutions` — ghost/outline button, cyan border + cyan text

**Floating stat badges below CTAs (4 inline):**
- `24+ Years Experience`
- `Generative AI & ML`
- `Enterprise Architecture`
- `Healthcare · Transit · Aviation`

**Right side (40%):** Hero image — see below

#### Implementation Notes — Hero

```
HTML structure:
  <section id="hero">
    <div id="particles-bg"></div>         ← absolute positioned, fills section, z-index 0
    <div class="hero-inner">              ← max-width 1200px, display grid, grid-template-columns: 3fr 2fr, align-items center
      <div class="hero-content">          ← z-index 1
        <p class="eyebrow">ENTERPRISE IT · AI · GENERATIVE INTELLIGENCE</p>
        <h1>We Build Intelligent Technology<br>That Scales Your Business.</h1>
        <p class="hero-sub">From enterprise architecture...</p>
        <div class="hero-ctas">
          <a href="#contact" class="btn btn-primary">Start a Project</a>
          <a href="#ai-spotlight" class="btn btn-ghost-cyan">Explore AI Solutions</a>
        </div>
        <div class="hero-badges">
          <span class="badge">24+ Years Experience</span>
          <span class="badge">Generative AI & ML</span>
          <span class="badge">Enterprise Architecture</span>
          <span class="badge">Healthcare · Transit · Aviation</span>
        </div>
      </div>
      <div class="hero-image">
        <img src="/assets/hero/hero-main.jpg" alt="AGD Solutions Architect" loading="eager">
      </div>
    </div>
  </section>

CSS:
  #hero {
    min-height: 100vh;
    display: flex; align-items: center;
    background: var(--bg-base);
    padding: var(--space-16) 80px;
    position: relative; overflow: hidden;
  }
  .hero-inner { display: grid; grid-template-columns: 3fr 2fr; gap: 80px; align-items: center; }
  h1 { font-size: 72px; font-family: 'Space Grotesk'; font-weight: 700; line-height: 1.1;
       letter-spacing: -0.02em; color: white; margin-bottom: 24px; }
  /* Gradient text effect on "Intelligent": */
  h1 .highlight {
    background: linear-gradient(90deg, var(--blue), var(--cyan));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-sub { font-size: 20px; color: var(--text-secondary); line-height: 1.65; margin-bottom: 40px; max-width: 560px; }
  .hero-ctas { display: flex; gap: 16px; margin-bottom: 40px; }
  .hero-badges { display: flex; flex-wrap: wrap; gap: 12px; }
  .hero-image img {
    width: 100%; border-radius: var(--radius-lg);
    box-shadow: 0 0 60px rgba(0, 102, 255, 0.2);
  }

Mobile (<768px):
  grid-template-columns: 1fr
  .hero-image: display none (hide image on mobile)
  h1: font-size 40px
  padding: 120px 24px 80px
  .hero-badges: hide on mobile or show only 2

Apply class="animate-on-scroll" to .hero-content and .hero-image
```

---

> **Image — Hero**
> **Location:** `/assets/hero/hero-main.jpg`
> **Prompt for nanabannana:** "A dramatic cinematic digital illustration of a modern IT architect standing confidently in front of a massive holographic display showing both a neural network diagram and an enterprise architecture flow — glowing blue nodes, AI synapses, data streams, and interconnected cloud systems. Dark background with electric blue and cyan light effects. Futuristic, professional, bold. Widescreen format, high contrast."

---

## 3. AI Marquee Banner

**Layout:** Full-width thin strip directly below the hero, dark surface with a slow horizontal auto-scroll of AI/tech capability labels. This signals AI focus immediately on page load.

**Design:** Dark `#0D1220` background, single row of pill-shaped tags scrolling left continuously (infinite loop, no pause). Tags alternate between electric blue filled and cyan outline styles.

**Scrolling tag content:**
`Generative AI` · `Machine Learning` · `Deep Learning` · `Neural Networks` · `LLM Integration` · `Predictive Analytics` · `NLP` · `Computer Vision` · `Azure AI` · `Data Science` · `RAG Architecture` · `AI-Powered Products` · `Python & TensorFlow` · `Time Series Forecasting` · `Anomaly Detection` · `Enterprise AI Strategy`

#### Implementation Notes — Marquee

```
HTML:
  <div id="marquee">
    <div class="marquee-track">
      <!-- Duplicate the tag list twice for seamless loop -->
      <span class="marquee-tag filled">Generative AI</span>
      <span class="marquee-tag outline">Machine Learning</span>
      <span class="marquee-tag filled">Deep Learning</span>
      ... (all 16 tags, then repeat all 16 again)
    </div>
  </div>

CSS:
  #marquee {
    background: var(--bg-surface-2);
    border-top: 1px solid var(--border-default);
    border-bottom: 1px solid var(--border-default);
    padding: 18px 0;
    overflow: hidden;
    white-space: nowrap;
    position: relative;   /* required for ::before/::after fade-edge pseudo-elements */
  }
  .marquee-track {
    display: inline-flex; gap: 16px; align-items: center;
    animation: marquee 30s linear infinite;
  }
  .marquee-tag {
    padding: 6px 16px; border-radius: var(--radius-full);
    font-size: 13px; font-weight: 500;
  }
  .marquee-tag.filled {
    background: var(--blue); color: white;
  }
  .marquee-tag.outline {
    background: transparent; color: var(--cyan);
    border: 1px solid var(--border-cyan);
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  /* Pause on hover */
  #marquee:hover .marquee-track { animation-play-state: paused; }
  /* Fade edges */
  #marquee::before, #marquee::after {
    content: ''; position: absolute; top: 0; bottom: 0; width: 80px; z-index: 2;
  }
  #marquee::before { left: 0; background: linear-gradient(to right, var(--bg-surface-2), transparent); }
  #marquee::after  { right: 0; background: linear-gradient(to left, var(--bg-surface-2), transparent); }
```

---

## 4. What We Do (Services Overview)

**Layout:** Dark section, centered heading, then **4 cards in a 2×2 grid** (two rows of two)

**Section heading:**
> **What We Do**
> *(subtext in grey): From AI strategy to enterprise architecture to full product delivery — we cover it all.*

**Card 1 — AI & Generative Intelligence** *(featured — slightly larger or visually highlighted with a cyan accent vs the blue of others)*
- Icon: Brain / neural network node icon (cyan, glowing)
- Headline: "Intelligence, Built In"
- Body: We design and build AI-powered solutions — from generative AI integrations and LLM-powered products to machine learning pipelines and predictive analytics. Real AI, grounded in your data and your domain.
- Tag chips: `Generative AI` `Machine Learning` `LLM Integration` `Predictive Analytics` `Deep Learning`

**Card 2 — IT Consulting & Architecture**
- Icon: Architectural blueprint / network diagram icon (line style, blue)
- Headline: "Strategy That Scales"
- Body: We assess your current technology landscape and design a roadmap that aligns with your business goals — whether you're building from scratch or modernizing a legacy system.
- Tag chips: `TOGAF` `Enterprise Architecture` `Cloud Strategy` `Roadmapping`

**Card 3 — Product Design & Build**
- Icon: Code brackets or layered stack icon
- Headline: "Your Product, Built Right"
- Body: We take your idea from concept to production — designing and developing robust, scalable digital products tailored to your users and your business model.
- Tag chips: `Full Stack Development` `Cloud Native` `API Design` `Agile Delivery`

**Card 4 — Systems Integration**
- Icon: Interlocking gear / connector icon
- Headline: "Connected Systems, Zero Friction"
- Body: We integrate your enterprise systems — cloud, on-premise, and third-party — into a seamless, secure, and maintainable architecture.
- Tag chips: `REST / SOA / ESB` `Azure & AWS` `HL7 & DICOM` `Data Pipelines`

**Card design:** Dark card surface `#111827`, blue left-border accent (cyan for Card 1 AI), icon in coloured circle at top, hover lifts card with matching glow. Card 1 may span full width on the first row to give AI visual prominence, with Cards 2–4 in a row of three below.

#### Implementation Notes — Services Overview

```
HTML structure:
  <section id="services">
    <div class="section-inner">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">WHAT WE DO</p>
        <h2>What We Do</h2>
        <p class="subtext">From AI strategy to enterprise architecture to full product delivery — we cover it all.</p>
      </div>
      <div class="services-grid">
        <div class="service-card service-card--ai animate-on-scroll">   ← AI card (full row)
          <div class="card-icon card-icon--cyan">
            <!-- Lucide: <i data-lucide="brain"></i> -->
          </div>
          <h3>Intelligence, Built In</h3>
          <p>We design and build AI-powered solutions...</p>
          <div class="tags">
            <span class="tag">Generative AI</span>
            <span class="tag">Machine Learning</span>
            ...
          </div>
        </div>
        <!-- Cards 2, 3, 4 in a sub-grid row below -->
      </div>
    </div>
  </section>

CSS:
  #services {
    padding: var(--space-12) 80px;
    background: var(--bg-base);
    position: relative;
  }
  /* Optional: use services-section-bg-texture.png as a very faint background */
  #services::before {
    content: ''; position: absolute; inset: 0;
    background: url('/assets/bg/services-section-bg-texture.png') center/cover no-repeat;
    opacity: 0.04; pointer-events: none;
  }

  .services-grid {
    display: grid;
    grid-template-columns: 1fr;   /* AI card full row */
    gap: 24px;
  }
  .services-sub-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  /* AI card spans full width */
  .service-card--ai {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: start;
    gap: 32px;
    border-left: 3px solid var(--cyan);
  }
  .service-card--ai:hover {
    box-shadow: var(--shadow-cyan-hover);
  }
  .service-card--ai .card-content { ... }

  /* Standard 3 cards below */
  .service-card {
    border-left: 3px solid var(--blue);
    padding: 32px;
    ... (see Card pattern above)
  }

  .card-icon {
    width: 52px; height: 52px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
  }
  .card-icon--blue  { background: rgba(0, 102, 255, 0.15); color: var(--blue); }
  .card-icon--cyan  { background: rgba(0, 212, 255, 0.15); color: var(--cyan); }
  .card-icon svg    { width: 24px; height: 24px; }

  .service-card h3  { font-size: 22px; font-weight: 700; color: white; margin-bottom: 12px; }
  .service-card p   { font-size: 15px; color: var(--text-secondary); line-height: 1.7; margin-bottom: 20px; }
  .tags             { display: flex; flex-wrap: wrap; gap: 8px; }

Mobile: all cards stack to 1 column; AI card switches to single-column layout
Tablet: sub-grid becomes 2 columns (card 4 wraps to new row)
```

---

> **Image — Services Section Background Texture**
> **Location:** `/assets/bg/services-section-bg-texture.png`
> **Prompt for nanabannana:** "Abstract dark tech background texture with faint glowing circuit board lines and hex grid patterns, deep navy-black color, very subtle, suitable as a section background that doesn't distract from text overlay. Electric blue and cyan micro-details."

---

## 5. Service Deep-Dives

Four alternating left-right sections, each expanding on a core service. Each panel is full-width, dark background, with an image on one side and content on the other. AI deep-dive comes first.

---

### 5a. AI & Generative Intelligence *(leads the section)*

**Image side (right):**

> **Image — AI & Generative Intelligence**
> **Location:** `/assets/services/service-ai-machine-learning.jpg`
> **Prompt for nanabannana:** "A breathtaking cinematic visualization of a neural network — glowing cyan and blue nodes connected by luminous synaptic pathways, floating in deep dark space. Data flowing through the connections like electricity. In the foreground, subtle hints of a brain and a circuit board merging. Dramatic lighting, ultra high detail, futuristic. Wide format."

**Content side (left):**
- **Eyebrow:** `AI & GENERATIVE INTELLIGENCE`
- **Headline:** "Your Business, Powered by AI"
- **Body:** AGD brings genuine machine learning and generative AI expertise — grounded in mathematics, data science, and real-world enterprise architecture. We don't bolt AI on as an afterthought. We design it into the core of your product or workflow from the start.
- **Bullet list:**
  - Generative AI strategy and LLM integration (OpenAI, Azure AI, custom models)
  - RAG (Retrieval-Augmented Generation) architecture for enterprise knowledge systems
  - Machine learning model design, training, and deployment
  - Predictive analytics and time series forecasting
  - Natural Language Processing (NLP) and intelligent document processing
  - AI-powered dashboards and decision support tools
  - Deep learning and neural network design (Python, TensorFlow, PyTorch)
  - Financial, operational, and clinical data intelligence
- **CTA:** `Explore AI Solutions →`
- **Credential note (small text below CTA):** *Led by an M.Sc. in Computational Physics & Mathematics — with deep learning and data science expertise applied to real enterprise problems.*

#### Implementation Notes — Deep-Dive Panels (applies to ALL 4 deep-dives)

```
HTML structure (each panel):
  <div class="deepdive-panel deepdive-panel--[left|right]">  ← alternates
    <div class="deepdive-image animate-on-scroll">
      <img src="..." alt="..." loading="lazy">
    </div>
    <div class="deepdive-content animate-on-scroll">
      <p class="eyebrow">EYEBROW TEXT</p>
      <h2>Headline</h2>
      <p class="body-text">Body paragraph.</p>
      <ul class="deepdive-list">
        <li>List item</li>
        ...
      </ul>
      <a href="#contact" class="btn btn-primary">CTA Text →</a>
      <!-- For AI panel only: -->
      <p class="credential-note">Led by an M.Sc. ...</p>
    </div>
  </div>

CSS:
  #service-deepdives { padding: 0; }   /* No top padding — panels are full-width */

  .deepdive-panel {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
    padding: var(--space-12) 80px;
    background: var(--bg-base);
  }
  /* Alternating: even panels have image on right */
  .deepdive-panel--right .deepdive-image { order: 2; }
  .deepdive-panel--right .deepdive-content { order: 1; }

  /* Subtle alternating background tint */
  .deepdive-panel:nth-child(even) {
    background: color-mix(in srgb, var(--bg-surface) 40%, var(--bg-base));
  }

  .deepdive-image img {
    width: 100%; border-radius: var(--radius-lg);
    box-shadow: 0 0 60px rgba(0, 102, 255, 0.15);
  }
  /* AI panel image: cyan glow */
  .deepdive-panel--ai .deepdive-image img {
    box-shadow: 0 0 80px rgba(0, 212, 255, 0.2);
  }

  .deepdive-content h2 { font-size: 40px; font-weight: 700; margin-bottom: 20px; }
  .deepdive-content .body-text { font-size: 17px; color: var(--text-secondary); line-height: 1.7; margin-bottom: 24px; }

  .deepdive-list {
    list-style: none; padding: 0; margin: 0 0 32px;
  }
  .deepdive-list li {
    padding: 10px 0 10px 24px; position: relative;
    color: var(--text-secondary); font-size: 15px; border-bottom: 1px solid var(--border-default);
  }
  .deepdive-list li::before {
    content: ''; position: absolute; left: 0; top: 18px;
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--blue);   /* var(--cyan) for AI panel */
  }

  .credential-note {
    font-size: 13px; color: var(--text-muted);
    font-style: italic; margin-top: 16px;
  }

Mobile: single column, image stacks above content
Tablet: single column still, gap 40px
```

---

### 5b. IT Consulting & Architecture

**Image side (left):**

> **Image — Consulting**
> **Location:** `/assets/services/service-it-consulting-architecture.jpg`
> **Prompt for nanabannana:** "A senior IT architect presenting a large enterprise architecture diagram on a digital screen in a modern boardroom. The diagram shows interconnected systems, data flows, and cloud infrastructure in glowing blue. Dark, cinematic lighting. Professional, authoritative, futuristic."

**Content side (right):**
- **Eyebrow:** `CONSULTING & ARCHITECTURE`
- **Headline:** "We Speak Both Business and Technology"
- **Body:** With over 24 years of experience across healthcare, transit, and aviation, AGD brings enterprise-grade architectural thinking to organizations of any size. We help you make the right technology choices before writing a single line of code.
- **Bullet list:**
  - Current-state assessment and gap analysis
  - Target architecture design (TOGAF / Zachman)
  - Cloud strategy (Azure, AWS)
  - Security and compliance architecture
  - Vendor evaluation and RFP support
- **CTA:** `Book a Consultation →`

---

### 5c. Product Design & Build

**Content side (left):**
- **Eyebrow:** `PRODUCT DEVELOPMENT`
- **Headline:** "From Idea to Production-Ready Product"
- **Body:** Whether you're a startup with a bold idea or an enterprise needing a new internal tool, AGD has the engineering depth to design and deliver it. We work in agile cycles, keep you in the loop, and build for the long run.
- **Bullet list:**
  - Full-stack web and mobile development
  - API and microservices architecture
  - Database design and data modelling
  - Cloud-native deployment (Azure, AWS)
  - Ongoing maintenance and support
- **CTA:** `Tell Us About Your Product →`

**Image side (right):**

> **Image — Product Build**
> **Location:** `/assets/services/service-product-design-build.jpg`
> **Prompt for nanabannana:** "A developer working late at night in a sleek dark office, multiple monitors showing code and a product UI wireframe. Glowing blue and purple screen light. Modern, focused, atmospheric. A sense of craft and technical mastery. Cinematic composition."

---

### 5d. Systems Integration

**Image side (left):**

> **Image — Integration**
> **Location:** `/assets/services/service-systems-integration.jpg`
> **Prompt for nanabannana:** "Abstract 3D visualization of interconnected enterprise systems — hospital systems, cloud services, databases, IoT devices — connected by glowing data pipelines in electric blue and cyan on a dark background. Clean, technical, futuristic. Like a network map come to life."

**Content side (right):**
- **Eyebrow:** `SYSTEMS INTEGRATION`
- **Headline:** "Your Systems, Finally Talking to Each Other"
- **Body:** Siloed systems cost time and money. AGD specializes in connecting complex, heterogeneous enterprise environments — from HL7 healthcare integrations to cloud-to-on-premise data pipelines — into a unified, reliable architecture.
- **Bullet list:**
  - Enterprise Service Bus (ESB) and SOA design
  - HL7, DICOM, and clinical system integration
  - Real-time data pipelines and ETL
  - Identity and Access Management (IAM)
  - IoT and sensor data integration
- **CTA:** `Discuss Your Integration →`

---

## 6. AI Spotlight Section

**Layout:** Full-width, dark section with a distinctive visual treatment — a large glowing AI brain/network graphic as a background element (low opacity), content layered on top. This section is purpose-built to own the AI narrative and anchor the "AI & ML" nav link.

**Eyebrow:** `AI & MACHINE LEARNING`

**Headline (large, centered):**
> **Generative AI Is Changing Everything.
> Is Your Business Ready?**

**Sub-headline (centered, grey, max ~750px):**
> AGD helps organizations move beyond the AI hype — designing and implementing real, production-grade AI systems that deliver measurable value. From LLM-powered enterprise tools to machine learning models trained on your data, we bring both the mathematical depth and the enterprise architecture expertise to do it right.

---

**Three-column feature grid below the headline:**

**Column 1 — Generative AI & LLMs**
- Icon: Chat bubble with circuit pattern (cyan)
- Headline: "Generative AI for the Enterprise"
- Body: We design and integrate LLM-powered tools — intelligent chatbots, document Q&A systems, code assistants, and knowledge retrieval platforms — built on your data, secured within your infrastructure.
- Tags: `GPT / Azure OpenAI` `RAG` `LangChain` `Enterprise Chatbots`

**Column 2 — Machine Learning & Predictive Analytics**
- Icon: Graph with upward trend and neural nodes (blue)
- Headline: "Predictive Intelligence"
- Body: From financial forecasting and anomaly detection to clinical outcome prediction and operational optimization — we design ML pipelines that turn your historical data into forward-looking insight.
- Tags: `Python` `TensorFlow` `Time Series` `Regression` `Classification`

**Column 3 — Data Science & Visualization**
- Icon: Data visualization / dashboard chart (cyan-blue gradient)
- Headline: "Data That Tells a Story"
- Body: Raw data is not insight. We build analytics layers, executive dashboards, and intelligent reporting systems that surface what matters — when it matters — to the people who need to act on it.
- Tags: `Predictive Dashboards` `Azure Data Factory` `Power BI` `Statistical Analysis`

---

**Full-width CTA strip at the bottom of this section:**

Dark `#111827` strip with centered text and button:
> *"Let AGD assess your AI readiness and design a roadmap to get there."*
> Button: `Book an AI Consultation →` (cyan filled, dark text)

#### Implementation Notes — AI Spotlight

```
HTML structure:
  <section id="ai-spotlight">
    <div class="ai-spotlight-bg">          ← absolute, fills section, z-index 0
      <img src="/assets/ai/ai-spotlight-section-bg.jpg" ...>  ← opacity: 0.07
    </div>
    <div class="section-inner" style="position:relative; z-index:1">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">AI & MACHINE LEARNING</p>
        <h2>Generative AI Is Changing Everything.<br>Is Your Business Ready?</h2>
        <p class="subtext">AGD helps organizations move beyond the AI hype...</p>
      </div>

      <div class="ai-features-grid animate-on-scroll">
        <div class="ai-feature-card">
          <div class="card-icon card-icon--cyan">
            <!-- icon 1 from ai-feature-icons-set.png OR Lucide: message-square-code -->
          </div>
          <h3>Generative AI for the Enterprise</h3>
          <p>We design and integrate LLM-powered tools...</p>
          <div class="tags">...</div>
        </div>
        <div class="ai-feature-card">...</div>  <!-- Predictive Intelligence -->
        <div class="ai-feature-card">...</div>  <!-- Data That Tells a Story -->
      </div>

      <div class="ai-cta-strip animate-on-scroll">
        <p>"Let AGD assess your AI readiness and design a roadmap to get there."</p>
        <a href="#contact" class="btn btn-cyan">Book an AI Consultation →</a>
      </div>
    </div>
  </section>

CSS:
  #ai-spotlight {
    padding: var(--space-12) 80px;
    background: var(--bg-base);
    position: relative; overflow: hidden;
  }
  .ai-spotlight-bg {
    position: absolute; inset: 0; z-index: 0;
    overflow: hidden;
  }
  .ai-spotlight-bg img {
    width: 100%; height: 100%; object-fit: cover; opacity: 0.07;
  }
  /* Gradient overlay to darken edges */
  .ai-spotlight-bg::after {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at center, transparent 30%, var(--bg-base) 80%);
  }

  .ai-features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-bottom: 64px;
  }

  .ai-feature-card {
    background: rgba(17, 24, 39, 0.8);
    backdrop-filter: blur(8px);
    border: 1px solid var(--border-cyan);
    border-radius: var(--radius-md);
    padding: 32px;
    transition: all 0.25s ease;
  }
  .ai-feature-card:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-cyan-hover);
    border-color: var(--cyan);
  }
  .ai-feature-card h3 { color: white; font-size: 20px; margin-bottom: 12px; }
  .ai-feature-card p  { color: var(--text-secondary); font-size: 14px; line-height: 1.7; margin-bottom: 20px; }

  .ai-cta-strip {
    background: var(--bg-cta-strip);
    border: 1px solid var(--border-cyan);
    border-radius: var(--radius-md);
    padding: 40px 48px;
    text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 24px;
  }
  .ai-cta-strip p {
    font-size: 20px; color: var(--text-secondary);
    font-style: italic; max-width: 600px;
  }

Mobile: ai-features-grid → 1 column; ai-cta-strip padding → 24px
Tablet: ai-features-grid → 2 columns (3rd wraps)
```

---

> **Image — AI Spotlight Background**
> **Location:** `/assets/ai/ai-spotlight-section-bg.jpg`
> **Prompt for nanabannana:** "An abstract large-scale glowing neural network or brain visualization — thousands of luminous cyan and electric blue nodes connected by fine light filaments, floating in deep dark space. Extremely detailed, cinematic, ultra wide. Intended as a very low opacity background behind text — beautiful and technical. No text, no labels."

> **Image — AI Feature Column Icons (set of 3)**
> **Location:** `/assets/ai/ai-feature-icons-set.png`
> **Prompt for nanabannana:** "A set of three minimalist flat icons on a dark background: (1) a speech bubble integrated with a circuit/chip pattern representing LLM/chatbot AI, (2) an upward trending line chart with neural network nodes overlay representing predictive analytics, (3) a stylized data dashboard with glowing bar charts representing data visualization. Electric blue and cyan palette, clean line art style, consistent sizing."

---

## 7. Industries We Serve

**Layout:** Dark section with a centered heading and 4 horizontal industry cards with icons and short descriptions

**Section heading:**
> **Built for Your Industry**
> *(grey subtext): Deep domain expertise where it matters most.*

**Card 1 — Healthcare IT**
- Icon: Medical cross / pulse line
- Label: "Healthcare IT"
- Body: From LIS and RIS upgrades to PACS integration and clinical system architecture — we understand the complexity and compliance requirements of healthcare technology.
- Tags: `HL7` `DICOM` `PACS` `Clinical Systems`

**Card 2 — Startups**
- Icon: Rocket / launch icon
- Label: "Startups"
- Body: Move fast without breaking things. We help startups design scalable foundations from day one, so your architecture grows with your ambitions — not against them.
- Tags: `MVP Build` `Cloud Native` `Scalable Architecture`

**Card 3 — SMBs**
- Icon: Building / growth chart
- Label: "Small & Mid-Size Business"
- Body: Enterprise-grade thinking scaled to your budget and timeline. Whether you need a new system or help modernizing an existing one, we bring the right expertise without the big-firm overhead.
- Tags: `Digital Transformation` `System Modernization`

**Card 4 — Enterprise**
- Icon: Network nodes / large org
- Label: "Enterprise & Large Organizations"
- Body: Complex environments with high stakes require experienced hands. We've architected solutions for major transit authorities and provincial health agencies — we're comfortable operating at scale.
- Tags: `TOGAF` `Governance` `Multi-Domain Architecture`

#### Implementation Notes — Industries

```
HTML structure:
  <section id="industries">
    <div class="section-inner">
      <div class="section-header animate-on-scroll">...</div>
      <div class="industry-grid">
        <div class="industry-card animate-on-scroll">
          <div class="industry-icon"><!-- Lucide: heart-pulse --></div>
          <h3>Healthcare IT</h3>
          <p>From LIS and RIS upgrades...</p>
          <div class="tags">...</div>
        </div>
        <!-- 3 more cards -->
      </div>
    </div>
  </section>

CSS:
  #industries {
    padding: var(--space-12) 80px;
    background: var(--bg-surface);   /* slightly lighter than base for contrast */
  }
  .industry-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
  .industry-card {
    background: var(--bg-base);
    border: 1px solid var(--border-default);
    border-radius: var(--radius-md);
    padding: 32px 24px;
    text-align: center;
    transition: all 0.25s ease;
  }
  .industry-card:hover {
    border-color: var(--border-blue);
    transform: translateY(-4px);
    box-shadow: var(--shadow-card-hover);
  }
  .industry-icon {
    width: 64px; height: 64px; border-radius: 16px;
    background: rgba(0, 102, 255, 0.12);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px;
    color: var(--cyan);
  }
  .industry-icon svg { width: 28px; height: 28px; }
  .industry-card h3 { font-size: 18px; font-weight: 700; color: white; margin-bottom: 12px; }
  .industry-card p  { font-size: 14px; color: var(--text-secondary); line-height: 1.65; margin-bottom: 16px; }

  Lucide icons to use:
    Healthcare: heart-pulse
    Startups:   rocket
    SMBs:       building-2
    Enterprise: network

Mobile: 1 column
Tablet: 2 columns
Desktop: 4 columns
```

---

> **Image — Industries Section**
> **Location:** `/assets/industries/industries-four-sectors-collage.jpg`
> **Prompt for nanabannana:** "A split-panel artistic illustration showing four sectors: a hospital corridor with digital health data overlays, a startup office with screens and whiteboards, a transit hub with data flows, and a corporate enterprise building. All panels unified by a dark blue-black color palette with electric blue data visualization overlays. Modern, bold, high-tech."

---

## 8. Why AGD (Credibility / About)

**Layout:** Three sub-sections stacked:
1. A centered intro block (full width)
2. Two equal team cards side by side
3. Andrew's credential badges

---

### 8a. Intro Block

**Eyebrow:** `THE TEAM`

**Headline (large, centered):**
> "Senior Expertise. No Layers of Bureaucracy."

**Body (centered, max-width ~700px):**
> AGD is a focused, senior team. When you work with us, you deal directly with the people who have designed and delivered enterprise solutions at scale — no junior handoffs, no account managers in the middle. Just expertise applied directly to your challenge.

---

### 8b. Team Cards (Two Equal Cards Side by Side)

**Card design:** Dark card surface `#111827`, square portrait photo at top (cropped circle or rounded square), name + title below, short bio, credential tags at bottom. Cards are equal width, with a subtle blue border glow on hover.

#### Implementation Notes — Team Section

```
HTML structure:
  <section id="team">
    <div class="section-inner">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">THE TEAM</p>
        <h2>Senior Expertise. No Layers of Bureaucracy.</h2>
        <p class="subtext">AGD is a focused, senior team...</p>
      </div>

      <div class="team-grid">
        <div class="team-card animate-on-scroll">
          <div class="team-photo">
            <img src="/assets/team/team-andrew-gaca-portrait.jpg" alt="Andrew Gaca">
          </div>
          <div class="team-info">
            <h3>Andrew Gaca, M.Sc., TOGAF</h3>
            <p class="team-title">Co-Founder & Solutions Architect</p>
            <p class="team-bio">With over 24 years of enterprise IT experience...</p>
            <div class="tags">
              <span class="tag">TOGAF Certified</span>
              <span class="tag">Azure Solutions Architect</span>
              <span class="tag">M.Sc. — University of Toronto</span>
              <span class="tag">24+ Years Experience</span>
              <span class="tag">Machine Learning & Deep Learning</span>
              <span class="tag">Generative AI</span>
            </div>
          </div>
        </div>

        <div class="team-card animate-on-scroll">
          <div class="team-photo">
            <img src="/assets/team/team-monika-rudiak-portrait.jpg" alt="Monika Rudiak">
          </div>
          <div class="team-info">
            <h3>Monika Rudiak</h3>
            <p class="team-title">Co-Founder & Head of Operations</p>
            <p class="team-bio">Monika keeps AGD running smoothly...</p>
            <div class="tags">
              <span class="tag">Operations & Administration</span>
              <span class="tag">Client Coordination</span>
              <span class="tag">Project Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

CSS:
  #team {
    padding: var(--space-12) 80px;
    background: var(--bg-base);
  }
  .team-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    max-width: 900px;
    margin: 0 auto;
  }
  .team-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-default);
    border-radius: var(--radius-md);
    padding: 40px 32px;
    text-align: center;
    transition: all 0.25s ease;
  }
  .team-card:hover {
    border-color: var(--border-blue);
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-4px);
  }
  .team-photo {
    width: 120px; height: 120px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 24px;
    border: 3px solid var(--blue);
    box-shadow: 0 0 20px var(--blue-glow);
  }
  .team-photo img { width: 100%; height: 100%; object-fit: cover; }
  .team-card h3 { font-size: 20px; font-weight: 700; color: white; margin-bottom: 4px; }
  .team-title   { font-size: 14px; color: var(--cyan); font-weight: 500; margin-bottom: 16px; }
  .team-bio     { font-size: 14px; color: var(--text-secondary); line-height: 1.65; margin-bottom: 20px; }
  .team-card .tags { justify-content: center; }

Mobile: team-grid → 1 column
```

---

**Card 1 — Andrew Gaca**

- **Photo:** See image prompt below
- **Name:** Andrew Gaca, M.Sc., TOGAF
- **Title:** Co-Founder & Solutions Architect
- **Bio:** With over 24 years of enterprise IT experience across healthcare, transit, and aviation, Andrew leads technical strategy and architecture at AGD. He has designed and delivered complex solutions for eHealth Saskatchewan, Metrolinx, and the Greater Toronto Airports Authority — and brings that same depth directly to every AGD client engagement.
- **Credential tag chips:**
  - `TOGAF Certified`
  - `Azure Solutions Architect`
  - `M.Sc. — University of Toronto`
  - `24+ Years Experience`
  - `Machine Learning & Deep Learning`
  - `Generative AI`

---

> **Image — Andrew Portrait**
> **Location:** `/assets/team/team-andrew-gaca-portrait.jpg`
> **Prompt for nanabannana:** "Professional headshot portrait of a confident, experienced male IT architect in his mid-40s, dark business casual attire, subtle blue ambient lighting, blurred tech office background with screens. Warm but authoritative. Dark background. Square crop, high-end corporate photography style."

---

**Card 2 — Monika Rudiak**

- **Photo:** See image prompt below
- **Name:** Monika Rudiak
- **Title:** Co-Founder & Head of Operations
- **Bio:** Monika keeps AGD running smoothly — managing day-to-day operations, client coordination, and the organizational backbone that lets the technical team focus on delivering great work. Her attention to detail and commitment to client experience ensures every engagement runs on time and on point.
- **Credential tag chips:**
  - `Operations & Administration`
  - `Client Coordination`
  - `Project Support`

---

> **Image — Monika Portrait**
> **Location:** `/assets/team/team-monika-rudiak-portrait.jpg`
> **Prompt for nanabannana:** "Professional headshot portrait of a confident, organized woman in her 40s, smart business casual attire, warm but professional expression, subtle blue ambient lighting, blurred modern office background. Approachable and polished. Dark background. Square crop, high-end corporate photography style."

---

## 9. How We Work (Process)

**Layout:** Centered heading, then a horizontal 4-step numbered process with connecting line

**Section heading:**
> **How We Work**
> *(grey subtext): A clear, proven process from first conversation to final delivery.*

**Step 1 — Discover**
- Icon: Magnifying glass / radar
- Headline: "We Listen First"
- Body: We begin with a deep-dive into your current state, business goals, constraints, and opportunities.

**Step 2 — Design**
- Icon: Architecture blueprint
- Headline: "We Design the Right Solution"
- Body: We produce a detailed architectural blueprint — validated against enterprise standards and stress-tested against your real-world requirements.

**Step 3 — Deliver**
- Icon: Rocket / build icon
- Headline: "We Build With Precision"
- Body: Whether it's consulting documents, a full product build, or a complex integration — we deliver on time, on spec, and with full transparency.

**Step 4 — Evolve**
- Icon: Circular arrows / growth
- Headline: "We Grow With You"
- Body: Technology evolves. We maintain long-term relationships to ensure your systems stay current, scalable, and aligned with where your business is going.

#### Implementation Notes — Process

```
HTML structure:
  <section id="process">
    <div class="section-inner">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">HOW WE WORK</p>
        <h2>How We Work</h2>
        <p class="subtext">A clear, proven process from first conversation to final delivery.</p>
      </div>
      <div class="process-steps">
        <div class="process-step animate-on-scroll">
          <div class="step-number">01</div>
          <div class="step-icon"><!-- Lucide: search --></div>
          <h3>We Listen First</h3>
          <p>We begin with a deep-dive into your current state...</p>
        </div>
        <div class="process-connector"></div>   ← horizontal line between steps
        <!-- steps 02, 03, 04 -->
      </div>
    </div>
  </section>

CSS:
  #process {
    padding: var(--space-12) 80px;
    background: var(--bg-surface);
  }
  .process-steps {
    display: flex;
    align-items: flex-start;
    gap: 0;
    position: relative;
  }
  .process-step {
    flex: 1;
    text-align: center;
    padding: 0 24px;
    position: relative;
  }
  /* Connecting line between steps */
  .process-connector {
    flex: 0 0 60px;
    height: 2px;
    background: linear-gradient(90deg, var(--blue), var(--cyan));
    margin-top: 36px;   /* aligns with center of step icon */
    opacity: 0.4;
  }

  .step-number {
    font-size: 48px; font-weight: 800;
    color: rgba(0, 102, 255, 0.15);
    font-family: 'Space Grotesk'; line-height: 1;
    margin-bottom: -10px;   /* overlaps with icon */
  }
  .step-icon {
    width: 56px; height: 56px; border-radius: 16px;
    background: rgba(0, 102, 255, 0.12);
    border: 1px solid var(--border-blue);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px; color: var(--blue);
  }
  .process-step h3 { font-size: 18px; font-weight: 700; color: white; margin-bottom: 12px; }
  .process-step p  { font-size: 14px; color: var(--text-secondary); line-height: 1.65; }

  Lucide icons: search, layout-template, rocket, refresh-cw

Mobile & Tablet: flex-direction column, hide .process-connector, add vertical line on left using ::before pseudo-element
  .process-steps {
    flex-direction: column;
    padding-left: 32px;
    border-left: 2px solid var(--border-blue);
  }
  .process-step { text-align: left; padding: 0 0 40px 24px; }
```

---

## 10. Selected Projects

**Layout:** Dark section, "Selected Projects" heading, then **4 project cards in a 2×2 grid** — AI project given top-left prominence

**Section heading:**
> **Selected Projects**
> *(grey subtext): A sample of what we've designed and delivered.*

**Project Card 1 — AI Financial Analytics Platform (Gaca Solutions / AGD)**
- Label chip: `AI · Machine Learning` (cyan)
- Headline: "Data Driven Business Simulations to Explore Probable Outcomes"
- Body: Designed and built a cloud-based analytical platform using Azure Data Factory and REST APIs to ingest, process, and analyze financial market data — including Moving Average, MACD, RSI, Bollinger Bands, Fibonacci retracements, and volume analysis. A showcase of applying ML and data science to real-time financial signals.
- Tags: `Azure Data Factory` `REST APIs` `Python` `ML` `Financial Analytics`

---

**Project Card 2 — Provincial Health Systems (eHealth Saskatchewan)**
- Label chip: `Healthcare IT`
- Headline: "Provincial Lab, Imaging & Pharmacy Architecture"
- Body: Designed end-to-end solution architectures for multiple concurrent healthcare IT programs — including RIS upgrades, lab system migrations, and mobile mammography bus renewal.
- Tags: `HL7` `DICOM` `Site-to-Site VPN` `F5` `Citrix`

**Project Card 3 — Digital Transformation (Metrolinx)**
- Label chip: `Enterprise · ~$150M Program`
- Headline: "AssetLinx Enterprise Asset Management"
- Body: Solution Architect and PM on a large-scale digital transformation — designing infrastructure, cloud integrations, REST APIs, and multi-datacenter architecture for one of Canada's largest transit agencies.
- Tags: `Azure` `Infor EAM` `IoT` `Data Lake` `REST APIs`

**Project Card 4 — Airport Systems (GTAA)**
- Label chip: `Aviation · 12 Years`
- Headline: "Custom EAM & Data Warehouse"
- Body: Architected and led development of a custom Enterprise Asset Management system and a full Data Warehousing solution for the Greater Toronto Airports Authority — including GIS, SCADA/IoT, and multi-system integrations.
- Tags: `Oracle` `.NET` `IBM MQ` `SOA` `ETL` `AWS`

**Card design:** Dark surface, top image strip (project-specific illustration), label chip in colour (cyan for AI card, blue for others), tags at bottom, hover reveals "View Project →" overlay in matching colour

#### Implementation Notes — Projects

```
HTML structure:
  <section id="projects">
    <div class="section-inner">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">SELECTED PROJECTS</p>
        <h2>Selected Projects</h2>
        <p class="subtext">A sample of what we've designed and delivered.</p>
      </div>
      <div class="projects-grid">
        <div class="project-card project-card--ai animate-on-scroll">
          <div class="project-image">
            <img src="/assets/projects/project-ai-financial-analytics.jpg" alt="..." loading="lazy">
            <div class="project-overlay">
              <span>View Project →</span>
            </div>
          </div>
          <div class="project-content">
            <span class="project-label project-label--cyan">AI · Machine Learning</span>
            <h3>Data Driven Business Simulations to Explore Probable Outcomes</h3>
            <p>Designed and built a cloud-based analytical platform...</p>
            <div class="tags">...</div>
          </div>
        </div>
        <!-- 3 more cards -->
      </div>
    </div>
  </section>

CSS:
  #projects {
    padding: var(--space-12) 80px;
    background: var(--bg-base);
  }
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  .project-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-default);
    border-radius: var(--radius-md);
    overflow: hidden;
    transition: all 0.25s ease;
  }
  .project-card:hover {
    border-color: var(--border-blue);
    transform: translateY(-6px);
    box-shadow: var(--shadow-card-hover);
  }
  .project-card--ai:hover {
    border-color: var(--border-cyan);
    box-shadow: var(--shadow-cyan-hover);
  }

  .project-image {
    position: relative; overflow: hidden;
    height: 200px;
  }
  .project-image img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.4s ease;
  }
  .project-card:hover .project-image img { transform: scale(1.05); }

  .project-overlay {
    position: absolute; inset: 0;
    background: rgba(0, 102, 255, 0.7);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity 0.25s ease;
    color: white; font-weight: 600; font-size: 16px;
  }
  .project-card--ai .project-overlay { background: rgba(0, 212, 255, 0.7); color: var(--cyan-dark-text); }
  .project-card:hover .project-overlay { opacity: 1; }

  .project-content { padding: 28px; }
  .project-label {
    display: inline-block;
    padding: 4px 12px; border-radius: var(--radius-full);
    font-size: 12px; font-weight: 600;
    margin-bottom: 12px;
  }
  .project-label--blue { background: rgba(0,102,255,0.15); color: var(--blue); border: 1px solid var(--border-blue); }
  .project-label--cyan { background: rgba(0,212,255,0.15); color: var(--cyan); border: 1px solid var(--border-cyan); }

  .project-content h3 { font-size: 20px; font-weight: 700; color: white; margin-bottom: 10px; }
  .project-content p  { font-size: 14px; color: var(--text-secondary); line-height: 1.65; margin-bottom: 16px; }

Mobile: 1 column
Tablet: 2 columns (same as desktop)
```

---

> **Image — Project Card 1 (AI / Financial Analytics)**
> **Location:** `/assets/projects/project-ai-financial-analytics.jpg`
> **Prompt for nanabannana:** "Digital illustration of AI-powered financial analytics — glowing candlestick charts, moving average curves, neural network overlays, and data streams flowing through a dark futuristic interface. Electric blue and cyan color palette, high-tech trading terminal meets deep learning visualization. Dark background, cinematic."

> **Image — Project Card 2 (Healthcare)**
> **Location:** `/assets/projects/project-ehealth-healthcare-systems.jpg`
> **Prompt for nanabannana:** "Digital illustration of a healthcare IT system architecture — hospital building connected to cloud infrastructure, HL7 data flows, lab and imaging systems linked by glowing blue pipelines. Dark background, electric blue and cyan accents, technical and professional."

> **Image — Project Card 3 (Transit)**
> **Location:** `/assets/projects/project-metrolinx-transit-transformation.jpg`
> **Prompt for nanabannana:** "Digital illustration of a modern transit authority's IT infrastructure — trains, buses, a data center, and cloud connections linked by glowing data flows. Dark background, electric blue and cyan color scheme, top-down architectural visualization style."

> **Image — Project Card 4 (Airport)**
> **Location:** `/assets/projects/project-gtaa-airport-systems.jpg`
> **Prompt for nanabannana:** "Digital illustration of an international airport's enterprise IT ecosystem — aircraft, control tower, servers, IoT sensors, and data pipelines all interconnected. Dark background, electric blue glowing network lines, cinematic and technical."

---

## 11. Contact / CTA Section

**Layout:** Full-width dark section with a bold centered CTA and a simple contact form below

**Eyebrow:** `LET'S TALK`

**Headline (large):**
> **Ready to Build Something Great?**

**Sub-headline:**
> Whether you're starting from scratch, scaling fast, or untangling a complex system — AGD is ready to help. Tell us what you're working on.

**Contact form fields:**
- Name (text input)
- Company (text input)
- Email (email input)
- What are you looking for? (dropdown: AI & Machine Learning / Consulting & Architecture / Product Build / Systems Integration / Not Sure Yet)
- Tell us about your project (textarea)
- Submit button: `Send Message →` (electric blue, full width on mobile)

**Below form — 3 inline contact details:**
- 📧 agdanalytics@gmail.com
- 📍 Mississauga, ON · Remote-Friendly

#### Implementation Notes — Contact

```
HTML structure:
  <section id="contact">
    <div class="contact-bg">
      <img src="/assets/bg/contact-section-bg.jpg" ...>  ← opacity: 0.08
    </div>
    <div class="section-inner" style="position:relative;z-index:1">
      <div class="section-header animate-on-scroll">
        <p class="eyebrow">LET'S TALK</p>
        <h2>Ready to Build Something Great?</h2>
        <p class="subtext">Whether you're starting from scratch, scaling fast, or untangling a complex system — AGD is ready to help.</p>
      </div>
      <div class="contact-layout animate-on-scroll">
        <form class="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
          <div class="form-row">
            <div class="form-group">
              <label for="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your name" required>
            </div>
            <div class="form-group">
              <label for="company">Company</label>
              <input type="text" id="company" name="company" placeholder="Your company">
            </div>
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="you@company.com" required>
          </div>
          <div class="form-group">
            <label for="service">What are you looking for?</label>
            <select id="service" name="service">
              <option value="">Select a service...</option>
              <option>AI & Machine Learning</option>
              <option>Consulting & Architecture</option>
              <option>Product Build</option>
              <option>Systems Integration</option>
              <option>Not Sure Yet</option>
            </select>
          </div>
          <div class="form-group">
            <label for="message">Tell us about your project</label>
            <textarea id="message" name="message" rows="5" placeholder="Describe what you're working on..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-full">Send Message →</button>
        </form>
      </div>
      <div class="contact-details animate-on-scroll">
        <a href="mailto:agdanalytics@gmail.com" class="contact-detail">
          <!-- Lucide: mail --> agdanalytics@gmail.com
        </a>
        <span class="contact-detail">
          <!-- Lucide: map-pin --> Mississauga, ON · Remote-Friendly
        </span>
      </div>
    </div>
  </section>

CSS:
  #contact {
    padding: var(--space-12) 80px;
    background: var(--bg-base);
    position: relative; overflow: hidden;
  }
  .contact-form {
    max-width: 680px; margin: 0 auto;
    display: flex; flex-direction: column; gap: 20px;
  }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .form-group { display: flex; flex-direction: column; gap: 8px; }
  .form-group label { font-size: 14px; font-weight: 500; color: var(--text-secondary); }

  .form-group input,
  .form-group select,
  .form-group textarea {
    background: var(--bg-surface);
    border: 1px solid var(--border-default);
    border-radius: var(--radius-sm);
    padding: 14px 16px;
    color: white; font-size: 15px; font-family: inherit;
    outline: none;
    transition: border-color 0.2s;
  }
  .form-group input::placeholder,
  .form-group textarea::placeholder { color: var(--text-muted); }
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    border-color: var(--blue);
    box-shadow: 0 0 0 3px var(--blue-glow);
  }
  .form-group select { cursor: pointer; appearance: none; }
  .btn-full { width: 100%; justify-content: center; padding: 16px; font-size: 16px; }

  .contact-details {
    display: flex; justify-content: center; gap: 40px;
    margin-top: 48px; flex-wrap: wrap;
  }
  .contact-detail {
    display: flex; align-items: center; gap: 10px;
    color: var(--text-secondary); font-size: 15px; text-decoration: none;
    transition: color 0.2s;
  }
  .contact-detail:hover { color: white; }
  .contact-detail svg { color: var(--blue); width: 18px; height: 18px; }

Mobile: form-row → single column; contact-details → flex-direction column; section padding 64px 24px
```

---

> **Image — Contact Section Background**
> **Location:** `/assets/bg/contact-section-bg.jpg`
> **Prompt for nanabannana:** "Abstract dark background for a contact section — deep navy-black with subtle glowing blue geometric lines radiating outward from a central point, like a network pinging outward. Minimalist, cinematic, high-tech. Suitable for text overlay."

---

## 12. Footer

**Layout:** Dark footer, 4-column layout + bottom bar

**Column 1 — Brand**
- AGD wordmark + logo mark
- Short tagline: *"Enterprise IT. Built to Scale."*
- Social icons: LinkedIn (primary), GitHub (optional)

**Column 2 — Services**
- AI & Machine Learning
- IT Consulting & Architecture
- Product Design & Build
- Systems Integration
- Healthcare IT

**Column 3 — Company**
- About
- Projects
- Process
- Contact

**Column 4 — Contact**
- agdanalytics@gmail.com
- Mississauga, ON

**Bottom bar (thin divider above):**
- Left: `© 2026 AGD Analytics CORP. All rights reserved.`
- Right: `Privacy Policy · Terms of Service`

#### Implementation Notes — Footer

```
HTML structure:
  <footer id="footer">
    <div class="footer-inner">
      <div class="footer-col footer-col--brand">
        <a class="nav-logo" href="/">
          <img src="/assets/logo/agd-logo-mark.png" width="28" height="28">
          <span>AGD</span>
        </a>
        <p class="footer-tagline">Enterprise IT. Built to Scale.</p>
        <div class="footer-socials">
          <a href="#" aria-label="LinkedIn"><!-- Lucide: linkedin --></a>
          <a href="#" aria-label="GitHub"><!-- Lucide: github --></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="#ai-spotlight">AI & Machine Learning</a></li>
          <li><a href="#service-deepdives">Consulting & Architecture</a></li>
          <li><a href="#service-deepdives">Product Design & Build</a></li>
          <li><a href="#service-deepdives">Systems Integration</a></li>
          <li><a href="#industries">Healthcare IT</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="#team">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#process">Process</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="mailto:agdanalytics@gmail.com">agdanalytics@gmail.com</a></li>
          <li>Mississauga, ON</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 AGD Analytics CORP. All rights reserved.</p>
      <div class="footer-legal">
        <a href="/privacy">Privacy Policy</a>
        <span>·</span>
        <a href="/terms">Terms of Service</a>
      </div>
    </div>
  </footer>

CSS:
  #footer {
    background: var(--bg-surface-2);
    border-top: 1px solid var(--border-default);
    padding: 80px 80px 0;
  }
  .footer-inner {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 48px;
    padding-bottom: 64px;
    border-bottom: 1px solid var(--border-default);
  }
  .footer-col--brand .nav-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .footer-col--brand .nav-logo span { font-size: 22px; font-weight: 700; color: white; }
  .footer-tagline { font-size: 14px; color: var(--text-muted); margin-bottom: 20px; }
  .footer-socials { display: flex; gap: 16px; }
  .footer-socials a {
    width: 36px; height: 36px; border-radius: 8px;
    background: var(--bg-surface); border: 1px solid var(--border-default);
    display: flex; align-items: center; justify-content: center;
    color: var(--text-secondary); transition: all 0.2s;
  }
  .footer-socials a:hover { border-color: var(--blue); color: var(--blue); }

  .footer-col h4 {
    font-size: 13px; font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.1em; color: white; margin-bottom: 20px;
  }
  .footer-col ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; }
  .footer-col ul li a {
    font-size: 14px; color: var(--text-secondary); text-decoration: none; transition: color 0.2s;
  }
  .footer-col ul li a:hover { color: white; }

  .footer-bottom {
    display: flex; justify-content: space-between; align-items: center;
    padding: 24px 0;
  }
  .footer-bottom p { font-size: 13px; color: var(--text-muted); }
  /* "AGD Analytics CORP." is the formal name — rendered here only */
  .footer-legal { display: flex; gap: 12px; align-items: center; }
  .footer-legal a { font-size: 13px; color: var(--text-muted); text-decoration: none; }
  .footer-legal a:hover { color: white; }
  .footer-legal span { color: var(--text-muted); }

Mobile: footer-inner → 1 column; footer-bottom → flex-direction column, gap 8px, text-align center; padding 48px 24px 0
Tablet: footer-inner → 2 columns
```

> **Note:** The full legal name "AGD Analytics CORP." appears only here in the bottom bar, keeping the brand feeling modern and informal ("AGD") throughout the rest of the site.

---

## Summary — All Images

| # | Location | Purpose |
|---|---|---|
| 1 | `/assets/logo/agd-logo-mark.png` | Logo mark (nav + footer) |
| 2 | `/assets/hero/hero-main.jpg` | Hero section right-side image |
| 3 | `/assets/bg/services-section-bg-texture.png` | Services section background texture |
| 4 | `/assets/services/service-ai-machine-learning.jpg` | AI & Generative Intelligence deep-dive |
| 5 | `/assets/services/service-it-consulting-architecture.jpg` | Consulting deep-dive |
| 6 | `/assets/services/service-product-design-build.jpg` | Product build deep-dive |
| 7 | `/assets/services/service-systems-integration.jpg` | Integration deep-dive |
| 8 | `/assets/ai/ai-spotlight-section-bg.jpg` | AI Spotlight section background |
| 9 | `/assets/ai/ai-feature-icons-set.png` | AI Spotlight 3-column feature icons |
| 10 | `/assets/industries/industries-four-sectors-collage.jpg` | Industries section |
| 11 | `/assets/team/team-andrew-gaca-portrait.jpg` | Team card — Andrew Gaca |
| 12 | `/assets/team/team-monika-rudiak-portrait.jpg` | Team card — Monika Rudiak |
| 13 | `/assets/projects/project-ai-financial-analytics.jpg` | Project card — AI Financial Analytics |
| 14 | `/assets/projects/project-ehealth-healthcare-systems.jpg` | Project card — healthcare |
| 15 | `/assets/projects/project-metrolinx-transit-transformation.jpg` | Project card — transit |
| 16 | `/assets/projects/project-gtaa-airport-systems.jpg` | Project card — airport |
| 17 | `/assets/bg/contact-section-bg.jpg` | Contact section background |

---

*Design brief prepared for AGD Analytics CORP. — ready for handoff to web developer or design tool.*
