# Workspace guide

## Find the right owner

| Area | Source of truth |
| --- | --- |
| Lab identity, motion, films, manifesto | `app/`, `src/components/`, `src/domain/`, `PRODUCT.md` |
| Route structure, layouts, system pages | `app/` |
| Component implementations & motion | `src/components/`, `src/domain/` |
| Audio and experience state | `src/core/` |
| Browser verification & smoke tests | `tests/`, `playwright.config.ts` |
| Media and license notices | `public/` |
| Dated technical history | `.wiki/`, `docs/` |

## Daily commands

| Command | Result |
| --- | --- |
| `npm run dev` | Starts the application; never kills a process to free a port |
| `npm run dev -- --port 3014` | Uses an explicit alternative port |
| `npm run doctor` | Checks runtime versions, environment files, and build cache status |
| `npm run check` | Typecheck and scoped formatting verification |
| `npm run test:e2e` | Chrome smoke tests and route verification |
| `npm run build` | Production compilation and route generation |
| `npm run format` | Formats tooling and test files |
| `npm run assets:audit` | Read-only media reference and size inventory |
| `npm run clean -- --dry-run` | Lists generated cache files eligible for cleanup |
| `npm run clean` | Removes only `.next` and `tsconfig.tsbuildinfo` |

`dev:clean` cleans generated cache and starts Next. The legacy `clean:ports` command remains an explicitly invoked process-management tool; it is not part of startup.

## Storage and verification hygiene

`.next/`, browser traces/screenshots, reports, OS metadata, and dependency directories are ignored as generated/private state. Never commit `.env.local` or secrets. Existing screenshots are evidence, not source assets; they are preserved locally and ignored for source control.

## Curation findings

The static media inventory found references to all 17 media/font binaries. `public/fonts/OFL-Barlow.txt` is a required license companion and is retained. Dynamic references can evade static analysis, so the report never deletes media automatically. Root `.DS_Store` was removed and future OS metadata is ignored. Legacy application styles and dated design documents remain in place; wholesale replacement would discard existing lab experiences.
