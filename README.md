# CUET Career Club Website — Phase 1 (Frontend Demo & Visual Foundation)

A modern, responsive, component-based React frontend for **CUET Career Club**, built with Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Pages Implemented

| Route | Page | Key Interactive Features |
|---|---|---|
| `/` | Home | Cinematic logo reveal video + fallback, parallax hero, About editorial split, animated Impact stats, Events showcase + category filters + modal, Committee preview, Alumni preview, Job Portal preview + quick search, Leadership quote carousel, Partner marquee |
| `/events` | Events | Timeline filter (`All` / `Upcoming` / `Past`), category pills, live search, spotlight featured event, Event Details modal with demo RSVP |
| `/executive-committee` | Executive Committee | Session switcher (`2026–2027 (Demo)` / `2025–2026 (Demo)`), grouped leadership directory |
| `/alumni` | Alumni | Search by name/role/org/city, filter by batch & department |
| `/job-portal` | Job Portal | Search, category filter, location filter, employment type pills, Job Details modal |
| `/about` | About Us | Editorial intro, Mission & Vision, strategic objectives, history timeline, activities, achievements, partners |
| `/contact` | Contact Us | Demo contact cards, social channels, map placeholder, validated inquiry / join form |
| `*` | Not Found | Editorial 404 page |

---

## Asset Replacement Guide (Phase 2)

All media paths are centralized in **`src/config/assets.js`** so you never need to hunt through JSX components when swapping real club assets.

- **`clubLogo`** (`src/assets/images/club-logo.jpg`) — Already copied from `Data/logo.jpg`. Replace with a higher-res PNG/SVG with transparent background if available.
- **`heroVideo`** (`public/assets/videos/logo-reveal.mp4`) — Already copied from `Data/logo revel.mp4`. Replace the file directly (or update `heroVideo` in `src/config/assets.js`).
- **`heroPoster`** (`src/assets/images/hero-campus.jpg`) — Replace with official CUET campus photography.
- **`aboutImage`** (`src/assets/images/about-editorial.jpg`) — Replace with an official club photo.
- **`eventImages`** (`src/assets/images/event-*.jpg`) — Keys: `summit`, `workshop`, `networking`, `careerFair`, `default`.
- **`committeeImages`**, **`alumniImages`**, **`leadershipImages`** — Populate with imported portraits mapped by member/profile ID (e.g. `{ 'ec-01': member01Img }`). Until provided, dignified monogram placeholders render automatically.
- **`partnerLogos`** — Populate with partner logo images mapped by partner ID (e.g. `{ 'partner-1': edfLogo }`).

---

## Replacing Mock Data (Phase 2 & 3)

All mock data is isolated inside **`src/data/`**:

- `src/data/navigation.js` — Navigation links, social links, contact placeholders
- `src/data/impact.js` — Animated impact statistics
- `src/data/events.js` — Events list and categories
- `src/data/committee.js` — Executive committee sessions, groups, and members
- `src/data/alumni.js` — Alumni directory entries
- `src/data/jobs.js` — Job portal listings and filter options
- `src/data/leadership.js` — Leadership quotation profiles (demo statements only)
- `src/data/partners.js` — Partner clubs placeholder data
- `src/data/about.js` — Mission, vision, objectives, history, activities, achievements

In Phase 3, swap these static imports with API fetches or a CMS client without redesigning the UI components.

---

## Brand Palette & Typography (DUEDC Exact Reference)

- **Royal Purple & Deep Indigo:** Primary `#4C148A` · Violet `#6D28D9` · Dark `#231942` · Void `#0B0026` · Mist `#DDD6FE`
- **Crisp White & Lavender Surfaces:** White `#FFFFFF` · Soft Tint `#F4F1FF` · Lavender `#F6F0FC`
- **Electric Orange Accent:** Primary `#FF6002` · Bright `#F97316` · Glow `#FFB96D` · Dark `#C84300`
- **Supporting Neutrals:** Ink `#1B1433` · Muted Slate `#62748E` · Line `#E2DCF0`
- **Typography:** `Fraunces` (editorial headings & quotes) + `Plus Jakarta Sans` (body, navigation & UI)

All styles and CSS theme tokens live in `src/styles/index.css`.

---

## Demo Content Notice

Phase 1 uses clearly labeled **demo** names, metrics, venues, contacts, partner clubs, and leadership quotations. No fabricated statements or data are attributed to real individuals or organizations.
