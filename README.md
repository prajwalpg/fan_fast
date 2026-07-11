# FanFest 2026 — Clone

A close recreation of [fan-fest-2026.vercel.app](https://fan-fest-2026.vercel.app/), a creator-recruitment landing page for a fictional fan convention. Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (custom design tokens, no UI kit)
- **Fonts:** Bebas Neue (display) + Space Grotesk (body), loaded from Google Fonts
- **Deployment target:** Vercel

## Features Recreated

- Sticky/blurred navbar with mobile hamburger menu
- Hero section with animated gradient "spotlight" background, headline, CTAs, and stat strip
- "What Is FanFest 2026" feature grid (6 cards)
- "What You Get" numbered perks grid (01–06)
- "Who Can Apply" niche pill grid
- 4-step application timeline (alternating left/right on desktop, stacked on mobile)
- Full multi-section creator application form with client-side validation, multi-select platform/interest toggles, and a success state
- FAQ accordion
- Footer
- Scroll-triggered reveal animations (respects `prefers-reduced-motion`)
- Fully responsive: mobile, tablet, and desktop breakpoints

## Getting Started Locally

**Requirements:** Node.js 18.17+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

To build and run a production build locally:

```bash
npm run build
npm run start
```

## Project Structure

```
src/
  app/
    layout.tsx       # Root layout, fonts, metadata
    page.tsx          # Assembles all sections
    globals.css        # Design tokens + global styles
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    Perks.tsx
    Eligibility.tsx
    Timeline.tsx
    Apply.tsx
    ApplyForm.tsx      # Form logic + validation
    FAQ.tsx
    Footer.tsx
    Reveal.tsx         # Scroll-reveal wrapper (IntersectionObserver)
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**. Vercel will give you a public URL.

Alternatively, using the Vercel CLI from the project root:

```bash
npm install -g vercel
vercel --prod
```

## Notes

- The application form is a front-end-only implementation (client-side validation + success state). No backend/database is wired up, since the reference site's form does not expose a public submission endpoint to replicate. It can be connected to any backend (e.g. a Next.js API route + database, or a form service like Formspree) by wiring up `handleSubmit` in `src/components/ApplyForm.tsx`.
- All copy is sourced directly from the reference site's visible content.
