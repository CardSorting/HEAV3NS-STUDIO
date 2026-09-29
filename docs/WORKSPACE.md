# Workspace guide

## Find the right owner

| Area | Source of truth |
| --- | --- |
| Lab identity, motion, films, manifesto | `app/`, `src/components/`, `src/domain/`, `PRODUCT.md` |
| Commerce shell and URL/session coordination | `app/commerce/CommerceApp.tsx` |
| Catalog, cart, editor, orders, reusable controls | `app/commerce/components/` |
| Commerce contracts, validation, paging, repository, queue host | `src/commerce/` |
| HTTP authentication and commerce boundary | `app/api/commerce/[...path]/route.ts` |
| PostgreSQL schema, bounded queries, concurrency | `supabase/migrations/` (apply in order) |
| Domain, database, and browser verification | `tests/`, `playwright.config.ts` |
| Broccoli packages | `BroccoliDB/`, `BROCCOLIQUEUE/` (independent package boundaries) |
| Media and license notices | `public/` |
| Dated technical history | `.wiki/`, `docs/` |

## Daily commands

| Command | Result |
| --- | --- |
| `npm run dev` | Starts the application; never kills a process to free a port |
| `npm run dev -- --port 3014` | Uses an explicit alternative port |
| `npm run doctor` | Checks versions, package builds, migration presence, state ownership, and env-file presence |
| `npm run check` | Types, commerce regression tests, and scoped formatting |
| `npm run test:e2e` | Chrome flows, responsive checks, axe scans, and existing-route smoke tests in isolated state |
| `npm run build` | Production compilation and route generation |
| `npm run format` | Formats commerce/tooling files; avoids reformatting historical/sibling code |
| `npm run assets:audit` | Read-only media reference and size inventory |
| `npm run clean -- --dry-run` | Lists generated cache files eligible for cleanup |
| `npm run clean` | Removes only `.next` and `tsconfig.tsbuildinfo`; refuses active owners/dev locks |

`dev:clean` now cleans generated cache and starts Next. The legacy `clean:ports` command remains an explicitly invoked process-management tool; it is not part of startup. No command automatically deletes commerce records, source media, license notices, `.wiki`, or sibling packages.

## Storage and verification hygiene

`.commerce-state/`, `.next/`, browser traces/screenshots, reports, OS metadata, and dependency directories are ignored as generated/private state. `.env.commerce.example` documents variable names only. Never commit `.env.local` or customer records. Existing screenshots are evidence, not source assets; they are preserved locally and ignored for source control.

Playwright creates its own temporary state directory per run and refuses to reuse an existing server on its test port. The browser test never submits orders to the configured Supabase project. Temporary state is retained outside the workspace for failure diagnosis; normal OS temp-directory lifecycle applies.

A stale `commerce.lock` is reported, never silently stolen. Verify the PID is absent and no other host owns the directory before removing that one file. The workspace is deliberately not configured for distributed BroccoliDB writers.

## Curation findings

The static media inventory found references to all 17 media/font binaries. `public/fonts/OFL-Barlow.txt` is a required license companion and is retained. Dynamic references can evade static analysis, so the report never deletes media automatically. Root `.DS_Store` was removed and future OS metadata is ignored. Legacy application styles and dated design documents remain in place; wholesale replacement would discard existing lab experiences.

## Next scale boundary

Database read payloads and write contention are improved, but there is no claim of unbounded scale. PostgreSQL uses offset pagination and bounded literal substring search; a large multi-million-item catalog should adopt keyset pagination, indexed full-text search, and query-plan/load testing. The embedded queue remains single-owner. Horizontal application replicas require moving that host behind a dedicated service or using a distributed queue/cart store. Staff roles, audit trails, automated tax/shipping, payment capture/refunds, and retention policies need their own explicit product and operational design.

### Failure recovery contract

Run maintenance commands from the app root; they verify the manifest before operating. `doctor` checks all commerce migrations and reports state ownership without reading secret values. Never delete a lock merely because a request failed: stop or verify its owner first. Runtime startup failures now clean up their resources and release ownership only after successful shutdown. A shutdown failure deliberately retains the lock for investigation. Keep application state out of cache cleanup and preserve sibling repositories and provenance artifacts.
