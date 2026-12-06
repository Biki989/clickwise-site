# Clickwise Website — Project Handoff

## Summary
Implemented the Clickwise studio website in `d:\Codeflare\clickwise-site` using Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, self-hosted Clash Display & Satoshi WOFF2 fonts (`public/fonts/`), custom crisp-edge SVG pixel graphics, and GSAP + ScrollTrigger choreography.

## Key Files
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/icon.svg`
- `src/lib/config.ts` — configurable contact destination (`NEXT_PUBLIC_CONTACT_URL` / `SITE_CONFIG.contactHref`)
- `src/lib/animations.ts` — centralized GSAP durations, easings, staggers, breakpoints
- `src/lib/projects.ts` — demonstration project slots for the spiral gallery (`SPIRAL_PROJECTS`)
- `src/components/layout/Navbar.tsx` — responsive desktop/mobile header & accessible drawer
- `src/components/sections/Hero.tsx` — distinct Desktop & Mobile hero compositions + GSAP timelines
- `src/components/sections/SpiralGallery.tsx` — mathematical `r = a + b*theta` spiral gallery (desktop ScrollTrigger pin+scrub, mobile touch/button exhibition, reduced-motion stable grid)
- `src/components/sections/Services.tsx`, `WhyClickwise.tsx`, `Process.tsx`, `FinalCTA.tsx`
- `src/components/animations/MotionProvider.tsx`, `PixelCursor.tsx`, `AnimatedStroke.tsx`
- `src/components/ui/Button.tsx`, `ServiceCard.tsx`, `ProjectTile.tsx`, `PixelGraphics.tsx`
- `src/hooks/useReducedMotion.ts`, `useMediaQuery.ts`

## Open Content / Configuration Items
1. **Contact destination**: Configure `NEXT_PUBLIC_CONTACT_URL` (or `SITE_CONFIG.contactHref` in `src/lib/config.ts`) with the real intake form URL or studio `mailto:` address.
2. **Spiral Gallery assets**: The prompt attachments did not include a visual screenshot of the spiral gallery or real client project assets; replace the 6 demonstration items in `src/lib/projects.ts` (`isDemonstration: true`, `url: null`) with verified project screenshots and case study URLs when ready.

## Verification Passed
- `npx.cmd tsc --noEmit` & `npm.cmd run build` (Next.js 15.5.29, static prerender, `First Load JS: 161 kB`).
- Playwright headless Chromium checks across `360, 390, 430, 768, 1024, 1280, 1440, 1920` viewports: zero horizontal overflow, zero console/page errors, `LCP 2092ms`, `CLS 0`, keyboard nav & mobile drawer verified, `prefers-reduced-motion` stable grid verified.

## Suggested Skills
- `deployments-cicd` or `canary-watch` — when deploying to Vercel and running post-deploy smoke checks.
- `frontend-patterns` — when wiring genuine client project pages or CMS data into `src/lib/projects.ts`.
