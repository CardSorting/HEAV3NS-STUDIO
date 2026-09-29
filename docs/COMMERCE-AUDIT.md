# Commerce and workspace audit — 2026-09-29

Scope: commerce UX/data paths, the shared framework/development workflow, public media inventory, and smoke verification of existing lab routes. This pass preserves the HEAV3NS identity and sibling package implementations. It does not certify every legacy component or a hosted deployment.

## Implemented findings

| Priority | Evidence in the original implementation | Implemented resolution |
| --- | --- | --- |
| P1 | Next 14 / PostCSS online audit findings | Next 16.3.7, React 19.3.0, matching types and async route API migration; online audit clean |
| P1 | Every shopping read called `snapshot()`, fetching all private orders | Separate bounded catalog/order/content/ID read methods and server-only RPCs |
| P1 | PostgreSQL used one advisory lock for all commerce writes | Per-checkout idempotency lock plus ordered product row locks; verified with concurrent clients |
| P1 | Cart quantity persisted on each keystroke | Editable local value, blur/Enter commit, steppers, retained server revision protection |
| P1 | Product/content edits disappeared when leaving the view | Unsaved-change confirmation, unload protection, recoverable per-tab CMS drafts |
| P1 | Mobile CMS table hid key actions offscreen | Responsive product rows keep status, price, stock and Edit visible |
| P2 | Navigation existed only in React state | URL-backed section/filter/sort/page, working refresh/back/direct entry |
| P2 | Existing operator cookies did not restore the workspace | Server-validated session discovery and sign-in state restoration |
| P2 | Unbounded CMS lists lacked filtering/bulk operations | 24-row pages, server search/filter/sort, revision-checked atomic bulk publication |
| P2 | Price editing exposed raw cents | Dollar input with exact decimal-to-cent conversion |
| P2 | Removal had no recovery; receipt was only a banner | Undo removal, item issues, itemized receipt, print action, current order status |
| P2 | Queue polled while hidden/failed and shutdown emitted closing errors | Visibility/offline-aware polling and worker-stop-before-queue-close lifecycle |
| P2 | Every startup invoked a process-killing script | Safe default startup, explicit diagnostics and cache-only cleanup |
| P2 | Monolithic UI and hard-coded external Playwright path | Feature components, shared typed client/controls, local Playwright/axe tooling, formatting gate |
| P2 | Missing shared route recovery pages | Branded error/404 routes with clear recovery links |

## Quality assessment

| Dimension | Assessment | Evidence and limits |
| --- | --- | --- |
| Accessibility | 3/4 | Automated axe WCAG A/AA checks pass on exercised storefront/CMS states; labeled forms, dialogs, live notices, keyboard controls. Not a full screen-reader/device certification. |
| Performance | 3/4 | Bounded database responses, indexed local lookups, lazy images, visibility-aware refresh. No production throughput or Core Web Vitals benchmark claimed. |
| Responsive behavior | 4/4 within tested widths | Desktop, 390px and 320px flows; CMS rows adapt; checkout and storefront have no document overflow. |
| Theming | 3/4 | Incumbent ink/bone/acid and fonts preserved. Detector advisories identify incomplete token metadata, documented in the updated scoped design record. |
| Implementation integrity | 3/4 | Explicit demo/manual-payment semantics, real persistence and transactional tests; legacy global styles remain outside the commerce refactor. |
| Total | 16/20, scoped internal assessment | A bounded quality assessment, not an accessibility or enterprise-readiness certification. |

The mechanical design scan produced palette/type-ramp documentation advisories. These were reviewed against existing code-defined colors and sizes rather than interpreted as requests to redesign the identity. The scoped design record now enumerates the actual surface values. No second detector run is represented as a clean result.

## Verification evidence

- Production build and TypeScript checks after framework migration.
- Ten domain regressions, including 1,000-product pagination and cross-page cart hydration.
- PostgreSQL migration/rollback/access assertions, plus eight concurrent retries, eight competing buyers, and a disjoint-product lock test.
- Playwright purchase-request/CMS/cancellation/session/draft/filter flows, mobile layouts, axe checks, and seven existing routes.
- Static asset inventory: all media accounted for; font license preserved.

## Familiar patterns used

[Shopify index tables](https://shopify.dev/docs/api/app-home/v1.0/patterns/compositions/index-table) informed searchable/filterable lists, selection, bulk actions, and narrow-screen adaptation. [Baymard's quantity-control research](https://baymard.com/research-articles/auto-update-users-quantity-changes) informed direct steppers and editable quantities. These are interaction precedents; no third-party branding or unsupported capability claims were copied. The framework migration follows [Next's upgrade guidance](https://nextjs.org/docs/app/guides/upgrading/version-16).

## Retained limits

Supabase credentials and real merchandise remain unconfigured. Orders are manual-payment requests, not card charges. BroccoliDB/BROCCOLIQUEUE remain single-process. Multi-user staff identity, external payment reconciliation, and horizontal hosting are not implied by the UX or dependency update. See [the operating guide](COMMERCE.md) and [workspace scale boundary](WORKSPACE.md).

## Follow-up resilience pass

The follow-up fixes failure paths rather than changing the visual identity:

- Only shopping endpoints issue cart cookies. Session discovery, health probes, and operator reads no longer race the initial shopping response to replace an anonymous cart identity.
- Client requests retain their 20-second deadline even with navigation cancellation. The deadline covers response-body parsing; malformed successful responses are treated as unconfirmed failures, never successful saves.
- Failed session discovery can be retried through Refresh data. An expired session during an operator mutation returns to sign-in; existing per-tab CMS draft recovery remains available.
- Section navigation focuses the main landmark. Both home links protect unsaved edits while preserving modified-click behavior. Out-of-range pagination offers a direct first-page recovery action. Changed image URLs reset a previous failed-image fallback.
- Failed runtime startup shuts down before releasing its ownership lock. Concurrent close callers share the same shutdown promise. If shutdown fails, ownership remains reserved rather than admitting another writer.
- Workspace tools verify the app manifest before cleanup and diagnostics check every required commerce migration.

The navigation work follows [WAI focus-order guidance](https://www.w3.org/WAI/WCAG21/Understanding/focus-order); draft protection retains the familiar explicit save/leave behavior described by [Shopify's Save Bar](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/save-bar-api).

Follow-up verification adds startup-failure, shared-shutdown, malformed-response, timeout-with-cancellation, session-recovery, cookie-ownership, expired-access, focus and pagination regressions. No database schema changes are needed for this pass. The changed UI files produced no mechanical design-detector findings; this is narrower than a full accessibility certification. The previously documented hosting, payment and identity limits still apply.

## Editor integrity pass

A further inspection identified edits accepted while a save was already in flight, unfinished decimal drafts rejected during recovery, obsolete recovery data after reverting changes, and confirmed content saves retaining an obsolete revision when the subsequent read failed.

Product and content forms now disable their fields during submission. Product recovery stores form text separately from the validated numeric model, accepts the previous draft format, and checks draft shape before rendering. Reverting changes clears recovery data. The content endpoint returns its normalized, committed revision; the editor adopts that baseline before refreshing. Confirmed mutations whose follow-up reads fail explicitly report that the changes were saved and offer refresh, instead of implying the write failed.

Regression coverage includes unfinished-price reload recovery, delayed-save field locking, reverted draft cleanup, and a committed content write followed by an injected read failure. The design detector found no issues in the changed editor components. This pass does not change database schema, payment semantics, or the single-process deployment boundary.
