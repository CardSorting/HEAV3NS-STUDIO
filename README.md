# HEAV3NS — Experimental Media Lab

HEAV3NS is an experimental media lab. We build software, systems, media, and physical artifacts for the agent age. We make things, release them, and study what survives contact with the world.

This repository contains the HEAV3NS website: a continuous interactive composition, a place-based About experience, the ACI and Mandate record, and a self-activation field guide for members and followers.

## Explore the work

- **Catalog & CMS** — storefront, carts, checkout, inventory, and publishing at `/commerce`. See [commerce setup and architecture](docs/COMMERCE.md).
- **Home** — the interactive artifact field at `/`.
- **Broadcast** — the replayable horizon-acquisition score at `/broadcast`, with landscape, portrait, and unmarked views.
- **About** — the lab, its place, instruments, and ACI at `/about`.
- **Manifesto** — the operating thesis and Mandate at `/manifesto`.
- **Self-activation** — practical individual and collective ways to begin at `/self-activate`.

Media is used expansively here. Software, code, agents, images, writing, interfaces, physical objects, research artifacts, and community practices can all carry an idea or capability into another encounter.

## Find the machinery

- `app/` — Next.js routes, document shell, metadata, and shared styles.
- `src/components/compositions/` — interactive home artifacts.
- `src/components/motion/` and `src/domain/motion.ts` — the shared HEAV3NS motion system and broadcast score.
- `src/components/about/` and `src/components/manifesto/` — the longer-form experiences.
- `src/domain/` — scene, chapter, place, and artifact vocabulary.
- `src/core/` — experience state, audio, and interaction machinery.
- `public/images/` and `public/music/` — media artifacts used by the site.
- `.wiki/` — architecture notes and dated change history.
- `BRAND.md` — current positioning and public language.
- `PRODUCT.md` — confirmed product purpose, users, and constraints.

The code and its implementation history are part of the artifact. Inspect, reproduce, modify, and build on it. Protect credentials, personal information, and private third-party information.

## Run the site

Requires Node.js 22.12+ and npm. The workspace runs Next.js 16 and React 19.

```sh
git clone --recurse-submodules https://github.com/CardSorting/HEAV3NS-STUDIO.git
cd HEAV3NS-STUDIO
npm ci
npm exec -- tsc -p BROCCOLIQUEUE/tsconfig.json
npm run dev
```

BroccoliDB and BROCCOLIQUEUE are pinned Git submodules. For an existing clone, run `git submodule update --init --recursive` before installing dependencies. BroccoliDB includes its compiled distribution; the command above builds the queue from its pinned source using the workspace TypeScript compiler.

The local site runs at `http://localhost:3000`.

## Project checks

```sh
npm run check
npm run build
npm run test:e2e
```

The application uses Next.js App Router, React, and TypeScript. Commerce adds BroccoliDB and BROCCOLIQUEUE persistence, plus a configurable Supabase PostgreSQL repository. See `docs/COMMERCE.md` for setup and the single-process deployment contract.

For motion vocabulary, accessibility behavior, and deterministic MP4 export, see [HEAV3NS Motion System](docs/HEAV3NS-MOTION.md). Browser checks are in `scripts/check-home-motion.cjs`; they use an existing Playwright installation via `PLAYWRIGHT_MODULE` and a running local server via `BASE_URL`.

## Workspace maintenance

`npm run doctor` inspects configuration and state locks without exposing secrets. `npm run assets:audit` reports media references without deleting files. `npm run clean -- --dry-run` previews generated-cache cleanup. See [workspace guide](docs/WORKSPACE.md) and [commerce audit](docs/COMMERCE-AUDIT.md).
