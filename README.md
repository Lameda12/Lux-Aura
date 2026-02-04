# AURORA LUXE TRAVEL

A single-page (plus optional destination detail route) website for **Aurora Luxe Travel**—a fictional ultra-premium, concierge-level travel brand. Futuristic luxury theme: dark mode, glassmorphism, neon accents, and premium typography.

## What it is

- **Landing page**: Hero, Destinations grid, Signature Experiences, Membership Tiers, Testimonials, and a Concierge request form.
- **Destination detail**: `/destinations/[slug]` for each of the six destinations.
- **No backend**: All data is mock; the concierge form shows a “Request received” toast and resets (no API).

## How to run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm start
```

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (scroll/entrance animations)
- next/image for optimized remote images

## Image credits

Images are loaded from **Unsplash** (and optionally Pexels) via remote URLs. No image assets are committed to the repo.

- **Unsplash**: [unsplash.com](https://unsplash.com) — photos used via their API/source URLs under the [Unsplash License](https://unsplash.com/license).
- **Pexels**: [pexels.com](https://pexels.com) — free to use; see [Pexels License](https://www.pexels.com/license/).

Footer credit line: *“Images via Unsplash Source / Pexels.”*

## Project structure

- `app/` — layout, home page, destination detail route
- `components/` — Navbar, Hero, DestinationGrid, ExperienceList, Tiers, Testimonials, ConciergeForm, Footer, FloatingCTA
- `data/` — typed mock data (destinations, experiences, tiers, testimonials)
- `lib/utils.ts` — `cn()` classname helper
- `types/` — shared TypeScript interfaces
