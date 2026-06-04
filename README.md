# Aurelia — Restaurant Website

Production-grade restaurant website built with **Astro 4** and **Tailwind CSS**.
Designed for Fine Dining: warm-black + antique gold palette, Fraunces serif display + Manrope body,
choreographed page-load animations, View Transitions between routes, full DE/EN i18n.

---

## Quick start

```bash
# 1. Install dependencies (Node 18+ required)
npm install

# 2. Run the dev server
npm run dev
# → opens at http://localhost:4321

# 3. Build for production
npm run build
# → outputs to ./dist/
```

---

## Project structure

```
aurelia-restaurant/
├── src/
│   ├── pages/                # File-based routing
│   │   ├── index.astro       # /  (DE home)
│   │   ├── about.astro
│   │   ├── menu/index.astro
│   │   ├── reserve.astro
│   │   ├── contact.astro
│   │   └── en/               # /en/* mirror routes
│   ├── layouts/
│   │   └── BaseLayout.astro  # <head>, header, footer, animations, view-transitions
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Reveal.astro
│   │   └── SignatureCard.astro
│   ├── content/
│   │   ├── config.ts         # Zod schema for menu collection
│   │   └── menu/
│   │       ├── de.json       # ← Edit menu here (German)
│   │       └── en.json       # ← Edit menu here (English)
│   ├── i18n/
│   │   └── strings.ts        # All translatable UI strings
│   └── styles/
│       └── global.css        # Tailwind layers + design tokens
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── astro.config.mjs
├── tailwind.config.mjs
└── tsconfig.json
```

---

## How to edit content

### Change brand name "Aurelia"

Search & replace `Aurelia` across the project — it appears in:
- `src/i18n/strings.ts` (UI strings, address lines, footer)
- `src/components/Header.astro` (logo)
- `src/components/Footer.astro` (oversized decorative wordmark)
- `src/layouts/BaseLayout.astro` (title suffix)
- `public/favicon.svg`

### Change the menu

Edit `src/content/menu/de.json` and `src/content/menu/en.json`. Each file is a structured list of
courses → dishes. Schema lives in `src/content/config.ts` — Zod validates on build, so you get a
clear error if you break the structure. Save → dev server hot-reloads automatically.

### Change UI text (nav, buttons, headings, etc.)

Edit `src/i18n/strings.ts`. Both languages live in one file. Every page reads from this dictionary.

### Change contact details (phone, email, address, hours)

`src/i18n/strings.ts` → `contact.address.lines`, `contact.hours.lines`
`src/components/Footer.astro` → phone & email
`src/pages/reserve.astro` → phone in sidebar (search `+41 44 123 45 67`)

### Replace placeholder chef portrait

`src/pages/about.astro` — search for `<!-- Placeholder: replace with real chef portrait -->`.
Use Astro's `<Image>` component for automatic optimization:
```astro
import chefPortrait from '~/assets/chef.jpg';
import { Image } from 'astro:assets';
<Image src={chefPortrait} alt="Léon Maurer" widths={[400, 800, 1200]} sizes="(min-width: 768px) 40vw, 100vw" />
```

### Replace map placeholder

`src/pages/contact.astro` — the decorative div block can be replaced with any embedded map.
Suggested: Mapbox (best design control) or OpenStreetMap iframe (no API key needed):
```html
<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=8.541,47.371,8.545,47.374&layer=mapnik&marker=47.3725,8.5429" loading="lazy" class="absolute inset-0 w-full h-full"></iframe>
```

---

## Reservation form

The form on `/reserve` is wired to [Web3Forms](https://web3forms.com) — a free,
no-signup-required form-to-email service.

**To activate it:**
1. Go to https://web3forms.com
2. Enter the email address that should receive reservations
3. They send you an access key
4. Open `src/pages/reserve.astro` and `src/pages/en/reserve.astro`
5. Replace `YOUR_WEB3FORMS_KEY` with your real key

**Alternative services** (drop-in replacements — just change `FORM_ACTION` and the field names):
- [Formspree](https://formspree.io) — free tier, paid for higher volume
- [Tally](https://tally.so) — form builder with email delivery
- Own backend — set `FORM_ACTION` to your `/api/reserve` endpoint and write an Astro API route

---

## Deployment

### Cloudflare Pages (recommended — free, global CDN)
1. Push to GitHub
2. Cloudflare Dashboard → Pages → Create project → connect repo
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Done. Custom domain: Pages → Custom domains → add your domain

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
Drag-and-drop the `dist/` folder onto https://app.netlify.com/drop, or connect via Git.

### Static export to any host
`npm run build` produces a fully static `dist/` folder. Upload via FTP/SFTP to any web host.

---

## Design system

| Token | Value | Use |
|---|---|---|
| `ink` | `#0F0E0C` | Primary text, dark sections, buttons |
| `ink-stone` | `#2A2620` | Secondary dark |
| `ink-muted` | `#5A5249` | Body text, secondary copy |
| `gold` | `#B8924C` | Accent — italic display, hover states, CTAs |
| `gold-light` | `#D4B074` | Lighter gold for dark backgrounds |
| `cream` | `#F5F1EA` | Page background |
| `cream-light` | `#FAF8F3` | Card backgrounds, light text on dark |
| `cream-warm` | `#EDE6D7` | Section alternation |

**Fonts:** Fraunces (variable, opsz 9..144, both italic styles) for display + Manrope for body.
Both load from Google Fonts, preloaded in `<head>`.

**Motion principles:**
- Page load: orchestrated stagger (100ms → 250ms → 400ms → 800ms → 1000ms → 1400ms)
- Scroll reveals: IntersectionObserver, fires once, 28px upward shift + opacity over 1.1s
- Transitions: `cubic-bezier(0.22, 1, 0.36, 1)` (custom `ease-editorial` token)
- View Transitions API on navigation — 600ms cross-fade
- All animations honor `prefers-reduced-motion: reduce`
- Only `transform` and `opacity` are animated (GPU-accelerated, no layout thrash)

---

## Performance budget

Target Lighthouse scores: **95+ on Mobile**, 100 on Desktop.

- Zero client-side JS on most pages (Astro Islands — JS only where needed: header scroll, form, reveals)
- Fonts preconnected + preloaded
- Single noise overlay SVG inlined (no extra request)
- No layout shift — reveals use `transform`, not `display`
- No web fonts blocking render (Manrope + Fraunces use `font-display: swap` via Google Fonts URL)

---

## License

Proprietary — © Aurelia Restaurant.
