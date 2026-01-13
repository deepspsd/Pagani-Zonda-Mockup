# Pagani Zonda R Experience

A cinematic, scroll-driven landing experience inspired by Pagani design language.

## Features

- **Scroll-sequenced hero** (canvas frame animation) with a premium HUD/typography overlay.
- **Smooth scrolling** via Lenis.
- **Scroll mask reveal** section (Atelier) with parallax + micro-zoom.
- **Premium UI system** (carbon/glass surfaces, gold accents, micro-interactions).
- **Responsive navbar** with active-section highlighting + mobile drawer.

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS v4
- Framer Motion
- Lenis

## Local Development

From the `pagani-app` folder:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Project Structure

- `src/app/page.tsx`
  - Page composition (Hero sequence, Specs, Atelier reveal, Engineering, Footer)
- `src/components/`
  - `ZondaScrollCanvas` (frame-by-frame canvas)
  - `ZondaExperience` (scroll-driven hero overlays)
  - `SpecsGrid`, `ScrollMaskReveal`, `Features`, `Navbar`, `Footer`
- `public/frames/`
  - Hero sequence frames and reveal images

## Editing Content

- Copy/text content: `src/data/carData.ts`
- Reveal images:
  - `public/frames/Whisk_ido5mtn2etnjnwoy0sziltotemnhrtlzqtm30in.jpeg`
  - `public/frames/Whisk_1b04d3b344f55708fca42d5c5648d8c5dr.png`
