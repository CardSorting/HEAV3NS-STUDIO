# HEAV3NS — Experimental Media Lab

## HEAV3NS — v0.1

This ledger records the current website structure and verified behavior for HEAV3NS, an experimental media lab. The home experience retains its continuous scene document; the site also contains About, Manifesto, and self-activation routes.

### Current state

- The project is a Next.js 14 App Router web application with TypeScript.
- The home route contains ten viewport-scale scenes. About and Manifesto are longer-form experiences; Self-activation is a community field guide.
- The HEAV3NS public category is Experimental Media Lab. Media includes software, systems, images, writing, interfaces, physical production, and community artifacts.
- The visual language uses restrained ink/bone/silver neutrals with acid-chartreuse and red state accents, oversized condensed display typography, grotesk functional typography, and monospace metadata.
- Local photographs, SVG diagrams, interactive CSS artifacts, and a soundtrack form part of the site media.

### Verified entry points

- `app/page.tsx` — client-rendered composition and scene interaction.
- `app/about/page.tsx` — place, lab, instruments, and ACI experience.
- `app/manifesto/page.tsx` — thesis and Mandate document.
- `app/self-activate/page.tsx` — member and follower field guide.
- `app/layout.tsx` — metadata, global stylesheet import, and durable visual contract.
- `app/globals.css` — design tokens, scene composition, responsive rules, focus styles, and reduced-motion behavior.
- `src/domain/scenes.ts` — pure scene vocabulary and ordered scene metadata.
- `src/core/experience-state.ts` — pure gate and hash transition helpers.
- `BRAND.md` and `PRODUCT.md` — current language and product truth.

### Verification record

- `npm run typecheck` passed.
- `npm run build` passed and prerendered `/` as a static route.
- `node /Users/bozoegg/.agents/skills/impeccable/scripts/detect.mjs --json` completed with no detector findings; the external command audit advisory reported low intent coverage/high entropy for this highly visual greenfield surface and is not a TypeScript or build failure.
- Local smoke check returned HTTP 200 from `http://localhost:3000` and confirmed all ten scene signal labels in the server-rendered document.
