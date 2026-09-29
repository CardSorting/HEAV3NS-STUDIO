# HEAV3NS commerce and CMS

Open `/commerce` for the storefront. The **Workspace** button opens the CMS in the same application. The existing lab website stays intact, with a Catalog link added to its navigation.

## Run locally

Requires Node.js 22.12+ and the sibling `BroccoliDB` and `BROCCOLIQUEUE` packages with their `dist/` builds. Both are linked through `file:` dependencies, not reimplemented or modified.

```sh
npm install
npm run commerce:dev
```

Open `http://localhost:3000/commerce`. Without Supabase configuration, development runs a clearly labeled local demo. Use `demo` as the workspace access token unless `COMMERCE_ADMIN_TOKEN` is configured. This shortcut is disabled in production and whenever Supabase is configured. Demo products are illustrative; production starts with an empty catalog.

`npm run dev` and `npm run commerce:dev` never kill existing processes. Use `npm run doctor` to inspect setup and state ownership. `npm run clean -- --dry-run` previews generated-cache cleanup; it never removes commerce state or sibling repositories.

## Connect Supabase PostgreSQL

1. Apply all three files in `supabase/migrations/` in numeric order, or use your existing Supabase CLI migration workflow. Existing installations apply only `202609290002_commerce_queries.sql` and `202609290003_commerce_concurrency.sql`.
2. Copy the settings in `.env.commerce.example` into `.env.local`. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and a random `COMMERCE_ADMIN_TOKEN` of at least 32 characters (`openssl rand -hex 32`). Never prefix these secrets with `NEXT_PUBLIC_`.
3. Restart the Node server. The CMS and footer identify Supabase mode. Sign in with the operator token and create/publish real products.
4. Build with `npm run build` and serve with `npm start`. Use HTTPS in production; session cookies are Secure there. Production fails closed if Supabase is absent unless you explicitly select `COMMERCE_MODE=demo`.

The Supabase adapter uses native fetch and PostgREST RPC. No browser service-role key is exposed. The migration enables RLS, removes anonymous/authenticated table privileges, and grants RPC execution only to `service_role`. All requests pass through the server API; operator mutations additionally require a signed HttpOnly session cookie. This follows [Supabase's database function guidance](https://supabase.com/docs/guides/database/functions) and [server-side secret guidance](https://supabase.com/docs/guides/database/secure-data).

A hosted Supabase instance was not configured during implementation. The migration and transaction/access assertions were verified against a temporary local PostgreSQL instance; the production REST connection still requires your project credentials.

## What each system owns

| System | Responsibility |
| --- | --- |
| BroccoliDB | Durable anonymous carts, revisions, checkout request outbox, and queue records |
| BROCCOLIQUEUE | Checkout execution, bounded concurrency, exponential retry, leases, failed-job recovery |
| Supabase PostgreSQL | Published and draft catalog, storefront copy, inventory, order snapshots, and atomic checkout/cancellation |
| Local demo repository | One BroccoliDB record containing demo catalog, content, inventory, and orders |

The app never treats BroccoliDB's mutex transaction as a rollback-capable SQL transaction. The demo inventory and order are committed in one WAL record. PostgreSQL checkout serializes retries per checkout ID and locks affected products in a stable order. Inventory edits, bulk publishing, checkout, and cancellation coordinate through those row locks; disjoint product orders can proceed concurrently. Product creation uses a per-ID advisory lock. A real concurrent PostgreSQL test verifies idempotency, oversell protection, and progress on a second product while the first product is locked.

Cart cookies contain a random opaque ID. Browsers cannot choose a cart ID through request parameters. Cart writes require the current revision to avoid lost updates across tabs. Adding an item does not reserve stock. Checkout requires the displayed subtotal and revision; the authoritative repository rechecks publication, stock, and price before decrementing inventory and creating an order. Prices are integer USD cents.

A checkout ID is durable before enqueue. Startup replays pending requests that were persisted before a crash interrupted enqueue. The queue's delivery is at least once, so PostgreSQL also has a permanent unique checkout ID. A retry after an ambiguous timeout returns the existing order, with no second stock deduction. Cart/checkouts are reconciled at startup following a partial local handoff. Worker success drains the cart; a business rejection unlocks it for correction. Transient infrastructure failures retry eight times and then appear in the CMS queue for operator retry.

Cancelling an open order returns stock once. Fulfilled/cancelled orders are terminal. Inventory changes increment product revisions, so a stale editor cannot restore stock already sold. Product retirement uses the published toggle; records referenced by historical orders are preserved.

## Deployment contract

Run **exactly one long-lived Node.js process** with a durable, writable volume for `COMMERCE_STATE_DIR`. Do not deploy this embedded-queue host as serverless, a Next.js multi-worker cluster, or multiple replicas sharing a directory. The exclusive `commerce.lock` file rejects duplicate owners. The worker starts lazily with the first commerce API request and continues in that process. After a restart, use `/api/commerce/health` for readiness to resume pending work immediately. It returns 503 when the queue is not healthy.

Default storage is `.commerce-state/demo` or `.commerce-state/supabase`, separating demo from connected mode. Use a distinct `COMMERCE_STATE_DIR` for each Supabase project; never repoint pending state at another project's database. The shutdown handler stops workers before closing the queue, flushes the database, and releases the lock. A host that forces process termination can interrupt this handler; the startup outbox reconciliation remains necessary. Following a hard kill, verify the recorded PID is no longer running before manually removing `commerce.lock`. Never delete a live owner's lock or edit WAL records.

Back up the state directory while stopped. It contains customer contact/delivery data in checkout records, as does Supabase in orders; restrict volume access and establish retention/export/deletion practices appropriate for your deployment. Queue jobs retain 30 days of history. Cart/outbox/order records are not automatically purged in this first release. Clearing a browser cookie disconnects that browser from its anonymous cart and order receipt.

The API caps JSON bodies and mutation rates, uses same-origin checks on mutations, and never returns order/customer lists to public callers. Rate limits are process-local and conservative; put deployment-level abuse protection in front of public checkout. Configure your reverse proxy to preserve the public request origin. Operator tokens are shared-admin credentials, not multi-user identity; rotate the token to invalidate all sessions. Supabase Auth staff roles can replace this gateway when multi-user administration is needed.

## Scope and payment behavior

Included: product creation/editing, drafts/publication, product image paths, catalog search/categories, stock editing, storefront copy, durable carts, order submission, stock enforcement, order desk, cancellation/restock, fulfillment marking, and queue inspection/retry. Product images reference files you place under `public/images/`.

Checkout collects an **order request for manual payment and fulfillment**. It does not accept cards, charge customers, calculate tax/shipping, send mail, or claim a payment is complete. Orders start as `awaiting_payment`; operators should confirm payment outside the app before marking fulfilled. Shipping and taxes are arranged manually. There are no automatic reservation expirations, refunds, discounts, product variants, media uploads, or customer accounts in this release. Add a payment provider and verified idempotent webhooks before enabling automated paid checkout.

## Query and UI behavior

Catalog and order responses contain at most 24 rows. The server performs filtering, sorting, and pagination, and PostgreSQL has product/title/publication and order/status/date indexes. Public state fetches only the displayed product page, the cart's product IDs, content, and the current cart owner's receipt. It never reads the full order history. BroccoliDB checkout lookups use cart/state indexes. The demo repository intentionally remains an embedded single-record fixture; use Supabase for growing commercial data.

Filters, sort order, page, and current section are encoded in `/commerce?view=...` URLs. Existing operator sessions are restored through the server. CMS drafts are saved in per-tab session storage; customer details and operator tokens are not persisted there. Unsaved edits get in-app confirmation and browser unload protection. Products can be selected for all-or-nothing bulk publication, with revision checks to prevent stale actions. CSV exports cover the current page and neutralize formula-like cells.

Quantity controls commit on blur/Enter or via increment/decrement buttons, and removal has an undo action. Server-returned item issues block invalid checkout. Network errors keep the form visible; background refresh pauses while the editor is dirty, and checkout polling pauses in hidden/offline tabs or after terminal job failure. Order receipts survive refresh through the cart cookie and reflect cancellation/fulfillment. The CMS uses expandable order rows and explicit confirmation dialogs for irreversible status transitions.

## Verification

```sh
npm run check
npm run build
npm run test:e2e
npm audit
```

`check` runs type checking, ten commerce regression tests, and scoped formatting checks. Tests include oversell protection, duplicate requests, rollback, restocking, stale edits, anonymous ownership, restart recovery, a 1,000-product catalog, bounded pagination, cart hydration across pages, bulk conflict rollback, and safe price/CSV handling.

The maintained Playwright suite starts its own server on port 3016 with isolated temporary demo state. It verifies catalog/cart/checkout, quantity edits and undo, session restoration, draft recovery, unsaved navigation confirmation, publication, search, cancellation, authorization, CSRF, desktop/mobile overflow, and automated axe checks. It also smoke-tests the existing lab routes after the Next.js upgrade. Install Google Chrome for the configured channel, or adapt the Playwright channel to your installed browser. Screenshots live in `.impeccable/review/commerce-v2/`; traces are retained only on failure. `scripts/check-commerce.cjs` forwards to this maintained suite.

For PostgreSQL, apply all migrations to an isolated local database containing the Supabase role names (`anon`, `authenticated`, and `service_role` with BYPASSRLS). Run `tests/commerce-postgres.sql` and `tests/commerce-queries-postgres.sql` with `psql -v ON_ERROR_STOP=1`; both roll fixtures back. `npm run test:postgres` runs real concurrent clients against local port 55439 (override `COMMERCE_TEST_PG_PORT`) and removes its unique fixtures in `finally`. It never reads Supabase credentials.

## Dependency baseline

The workspace now uses Next.js 16.3.7 and React 19.3.0. Async route parameters, matching React types, and the motion-ref signature were migrated. The online npm audit returned zero known vulnerabilities after upgrade. This is a point-in-time dependency result, not a blanket security certification.

See [workspace maintenance](WORKSPACE.md) and the [audit/change record](COMMERCE-AUDIT.md) for the wider cleanup pass and retained constraints.
