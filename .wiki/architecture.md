# Architecture Ledger

HEAV3NS is an experimental media lab. This ledger describes the website machinery; it does not replace deeper technical records or historical provenance.

## Layer map

### Domain

`src/domain/scenes.ts` contains only scene identifiers, labels, and ordered metadata. It has no React, browser, network, or filesystem dependency.

### Core

`src/core/experience-state.ts` contains pure state transitions for the gate and pure validation of scene hashes. It coordinates presentation intent without rendering or I/O.

### UI

`app/page.tsx` owns the ten-scene home experience. `app/about/page.tsx` and `app/manifesto/page.tsx` own their narrative surfaces. `app/self-activate/page.tsx` renders the community field guide and composes the local activation-note tool from `src/components/self-activation/ActivationNote.tsx`. `app/globals.css` owns the visual system and responsive presentation. The UI imports Domain/Core contracts and does not call external services.

### Infrastructure

`next.config.mjs`, `package.json`, and the Next.js runtime provide the application shell. There are currently no remote services, persistence adapters, or infrastructure integrations.

## Interaction contract

- Scene index buttons scroll to a scene and write its hash.
- The IntersectionObserver updates the active scene and polite live readout while scrolling.
- The Gate action toggles `DORMANT` / `SIGNAL ACQUIRED` through the Core helper and returns the visitor to the Field.
- The self-activation note is held in component state and copied to the visitor's clipboard on request; it is not submitted or persisted.
- `prefers-reduced-motion: reduce` disables authored animation, transitions, and smooth scrolling.
