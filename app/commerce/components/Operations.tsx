'use client';
import { useEffect, useState } from 'react';
import { money, type Content, type Order } from '../../../src/commerce/types';
import type { ListQuery, Page } from '../../../src/commerce/queries';
import { downloadCsv } from '../../../src/commerce/presentation';
import { readDraft, saveDraft, clearDraft } from '../drafts';
import { api, refreshAfterSave, type AdminState, type RunAction } from '../client';
import { Arrow, Confirm, Empty, Pagination, SearchField } from './shared';
export function ContentEditor({
  content,
  busy,
  run,
  refresh,
  dirtyChanged,
}: {
  content: Content;
  busy: boolean;
  run: RunAction;
  refresh: () => Promise<void>;
  dirtyChanged: (dirty: boolean) => void;
}) {
  const [baseline, setBaseline] = useState(content);
  const [draft, setDraft] = useState(() => {
    const saved = readDraft<Content>('heav3ns:content-draft:v1');
    return saved &&
      typeof saved.title === 'string' &&
      typeof saved.body === 'string' &&
      Number.isInteger(saved.revision)
      ? saved
      : content;
  });
  const dirty = JSON.stringify(baseline) !== JSON.stringify(draft);
  useEffect(() => {
    dirtyChanged(dirty);
    if (dirty) saveDraft('heav3ns:content-draft:v1', draft);
    else clearDraft('heav3ns:content-draft:v1');
    return () => dirtyChanged(false);
  }, [dirty, draft, dirtyChanged]);
  return (
    <>
      <div className="commerce-section-heading">
        <div>
          <h1>Storefront content</h1>
          <p className="commerce-muted">
            Set the headline and introduction visitors see in your catalog.
          </p>
        </div>
      </div>
      <section className="commerce-editor">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void run(async () => {
              const saved = await api<Content>('admin/content', draft);
              setBaseline(saved);
              setDraft(saved);
              clearDraft('heav3ns:content-draft:v1');
              dirtyChanged(false);
              await refreshAfterSave(refresh);
            }, 'Storefront content published.');
          }}
        >
          <fieldset className="commerce-editor-fields" disabled={busy}>
            <legend className="sr-only">Storefront content</legend>
            <label>
              Headline (required)
              <input
                value={draft.title}
                required
                maxLength={120}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </label>
            <label>
              Introduction (required)
              <textarea
                value={draft.body}
                required
                maxLength={3000}
                rows={6}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              />
            </label>
            <div className="commerce-savebar">
              <span>{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
              <div>
                <button
                  type="button"
                  className="commerce-secondary"
                  disabled={!dirty || busy}
                  onClick={() => {
                    clearDraft('heav3ns:content-draft:v1');
                    setDraft(baseline);
                  }}
                >
                  Discard
                </button>
                <button className="commerce-primary" disabled={!dirty || busy}>
                  {busy ? 'Publishing…' : 'Publish content'}
                  <Arrow />
                </button>
              </div>
            </div>
          </fieldset>
        </form>
      </section>
      <section className="commerce-content-preview" aria-label="Content preview">
        <h2>Preview</h2>
        <h3>{draft.title}</h3>
        <p>{draft.body}</p>
      </section>
    </>
  );
}
export function Orders({
  data,
  query,
  filter,
  busy,
  run,
  refresh,
}: {
  data: Page<Order>;
  query: ListQuery;
  filter: (patch: Record<string, string>) => void;
  busy: boolean;
  run: RunAction;
  refresh: () => Promise<void>;
}) {
  const [confirm, setConfirm] = useState<{
    order: Order;
    status: 'fulfilled' | 'cancelled';
  } | null>(null);
  return (
    <>
      <div className="commerce-section-heading">
        <div>
          <h1>Orders</h1>
          <p className="commerce-muted">Review requests, arrange payment, and track fulfillment.</p>
        </div>
        <div className="commerce-actions">
          <button className="commerce-secondary" disabled={busy} onClick={() => void run(refresh)}>
            Refresh
          </button>
          <button
            className="commerce-secondary"
            disabled={!data.items.length}
            onClick={() =>
              downloadCsv('orders-page.csv', [
                ['Reference', 'Created', 'Customer', 'Email', 'Status', 'Item subtotal USD'],
                ...data.items.map((o) => [
                  o.id,
                  o.createdAt,
                  o.name,
                  o.email,
                  o.status,
                  (o.total / 100).toFixed(2),
                ]),
              ])
            }
          >
            Export page
          </button>
        </div>
      </div>
      <div className="commerce-toolbar">
        <SearchField
          value={query.q}
          label="Search orders"
          placeholder="Search reference, customer, or email"
          onChange={(q) => filter({ q })}
        />
        <label>
          Status
          <select value={query.status} onChange={(e) => filter({ status: e.target.value })}>
            <option value="all">All orders</option>
            <option value="awaiting_payment">Awaiting payment</option>
            <option value="fulfilled">Fulfilled</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>
      </div>
      <div className="commerce-order-list">
        {data.items.map((o) => (
          <details className="commerce-order-row" key={o.id}>
            <summary>
              <span>
                <strong>{o.name}</strong>
                <small>
                  {new Date(o.createdAt).toLocaleDateString()} · {o.id.slice(0, 8).toUpperCase()}
                </small>
              </span>
              <span className="commerce-status">{o.status.replaceAll('_', ' ')}</span>
              <strong>{money(o.total)}</strong>
              <span className="commerce-details-label">Details</span>
            </summary>
            <div className="commerce-order-details">
              <p className="commerce-reference">Order {o.id}</p>
              <div className="commerce-order-grid">
                <div>
                  <h2>Customer & delivery</h2>
                  <a href={`mailto:${o.email}`}>{o.email}</a>
                  <p className="commerce-address">{o.address}</p>
                </div>
                <div>
                  <h2>Order items</h2>
                  {o.items.map((l) => (
                    <p key={l.productId}>
                      {l.quantity} × {l.title}
                      <strong>{money(l.price * l.quantity)}</strong>
                    </p>
                  ))}
                  <p>
                    Item subtotal<strong>{money(o.total)}</strong>
                  </p>
                </div>
              </div>
              {o.status === 'awaiting_payment' && (
                <div className="commerce-actions">
                  <button
                    className="commerce-primary"
                    disabled={busy}
                    onClick={() => setConfirm({ order: o, status: 'fulfilled' })}
                  >
                    Mark fulfilled
                  </button>
                  <button
                    className="commerce-text"
                    disabled={busy}
                    onClick={() => setConfirm({ order: o, status: 'cancelled' })}
                  >
                    Cancel & restock
                  </button>
                  <span className="commerce-muted">
                    Confirm payment outside the app before fulfillment.
                  </span>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
      {!data.items.length && (
        <Empty title="No orders in this view.">
          <p>Order requests will appear here after processing. Try another search or status.</p>
        </Empty>
      )}
      <Pagination data={data} onPage={(page) => filter({ page: String(page) })} busy={busy} />
      {confirm && (
        <Confirm
          title={
            confirm.status === 'cancelled' ? 'Cancel this order?' : 'Mark this order fulfilled?'
          }
          confirm={confirm.status === 'cancelled' ? 'Cancel & restock' : 'Confirm fulfillment'}
          onCancel={() => setConfirm(null)}
          onConfirm={() => {
            const value = confirm;
            setConfirm(null);
            void run(
              async () => {
                await api('admin/order', { id: value.order.id, status: value.status });
                await refreshAfterSave(refresh);
              },
              value.status === 'cancelled'
                ? 'Order cancelled. Inventory restored.'
                : 'Order marked fulfilled.',
            );
          }}
        >
          <p>
            {confirm.status === 'cancelled'
              ? `This closes ${confirm.order.name}’s order and returns all items to inventory. This does not issue a payment refund.`
              : 'Confirm that payment has been arranged and every item in this order has been fulfilled. This action closes the order.'}
          </p>
        </Confirm>
      )}
    </>
  );
}
export function Jobs({
  admin,
  busy,
  run,
  refresh,
}: {
  admin: AdminState;
  busy: boolean;
  run: RunAction;
  refresh: () => Promise<void>;
}) {
  const [status, setStatus] = useState('all');
  const jobs = admin.jobs.filter((j) => status === 'all' || j.state === status);
  return (
    <>
      <div className="commerce-section-heading">
        <div>
          <h1>Processing</h1>
          <p className="commerce-muted">
            BROCCOLIQUEUE is {admin.queue?.health.status}. Showing the latest 50 jobs.
          </p>
        </div>
        <button className="commerce-secondary" disabled={busy} onClick={() => void run(refresh)}>
          Refresh queue
        </button>
      </div>
      <div className="commerce-queue-totals">
        {Object.entries(admin.queue?.totals ?? {}).map(([key, value]) => (
          <button
            key={key}
            aria-pressed={status === key}
            onClick={() => setStatus(status === key ? 'all' : key)}
          >
            {key}
            <strong>{value}</strong>
          </button>
        ))}
      </div>
      <div className="commerce-table-wrap" tabIndex={0} role="region" aria-label="Checkout jobs">
        <table>
          <caption className="sr-only">Checkout processing jobs</caption>
          <thead>
            <tr>
              <th>Job</th>
              <th>State</th>
              <th>Attempts</th>
              <th>Recovery</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id}>
                <td>
                  <small>{j.id}</small>
                  {new Date(j.createdAt).toLocaleString()}
                </td>
                <td>
                  <span className="commerce-status">{j.state}</span>
                </td>
                <td>{j.attempts}</td>
                <td>
                  {j.state === 'failed' ? (
                    <button
                      className="commerce-secondary"
                      disabled={busy}
                      onClick={() =>
                        void run(async () => {
                          await api('admin/retry', { id: j.id });
                          await refreshAfterSave(refresh);
                        }, 'Checkout queued for retry.')
                      }
                    >
                      Retry checkout
                    </button>
                  ) : (
                    'No action needed'
                  )}
                  {j.error && <small>{j.error}</small>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!jobs.length && (
        <Empty title="No jobs in this view.">
          <p>Submitted checkouts are processed automatically. Failed jobs can be retried here.</p>
        </Empty>
      )}
    </>
  );
}
