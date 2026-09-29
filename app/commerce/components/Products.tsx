'use client';
import { useEffect, useState } from 'react';
import type { ListQuery, Page } from '../../../src/commerce/queries';
import { money, type Product } from '../../../src/commerce/types';
import { downloadCsv, priceInCents, slugify } from '../../../src/commerce/presentation';
import { saveDraft, clearDraft, readDraft, productDraft, type ProductDraft } from '../drafts';
import { api, refreshAfterSave, type RunAction } from '../client';
import { Arrow, Confirm, Empty, Pagination, SearchField } from './shared';
const empty: Product = {
  id: '',
  title: '',
  description: '',
  category: 'Objects',
  price: 0,
  stock: 0,
  published: false,
  image: '',
  revision: 0,
};
const DRAFT_KEY = 'heav3ns:product-draft:v1';
function ProductEditor({
  initial,
  priceText,
  restored,
  busy,
  run,
  saved,
  close,
  dirtyChanged,
}: {
  initial: Product;
  priceText?: string;
  restored: boolean;
  busy: boolean;
  run: RunAction;
  saved: () => Promise<void>;
  close: () => void;
  dirtyChanged: (dirty: boolean) => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [price, setPrice] = useState(priceText ?? (initial.price / 100).toFixed(2));
  const [customId, setCustomId] = useState(!!initial.id);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const dirty =
    restored ||
    JSON.stringify(draft) !== JSON.stringify(initial) ||
    price !== (initial.price / 100).toFixed(2);
  useEffect(() => {
    dirtyChanged(dirty);
    if (dirty) saveDraft(DRAFT_KEY, { product: draft, priceText: price });
    else clearDraft(DRAFT_KEY);
    return () => dirtyChanged(false);
  }, [dirty, draft, price, dirtyChanged]);
  function discard() {
    clearDraft(DRAFT_KEY);
    dirtyChanged(false);
    close();
  }
  return (
    <section className="commerce-editor" aria-label="Product editor">
      <div className="commerce-section-heading">
        <div>
          <h2>{initial.revision ? 'Edit product' : 'New product'}</h2>
          <p className="commerce-muted">
            {initial.revision
              ? 'Changes go live when you save.'
              : 'Start with a draft. Publish when the product is ready.'}
          </p>
        </div>
        <button
          className="commerce-text"
          disabled={busy}
          onClick={() => (dirty ? setConfirmDiscard(true) : close())}
        >
          Close editor
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(async () => {
            await api('admin/product', { ...draft, price: priceInCents(price) });
            clearDraft(DRAFT_KEY);
            dirtyChanged(false);
            close();
            await refreshAfterSave(saved);
          }, 'Product saved.');
        }}
      >
        <fieldset className="commerce-editor-fields" disabled={busy}>
          <legend className="sr-only">Product details</legend>
          <div className="commerce-form-grid">
            <label>
              Title (required)
              <input
                autoFocus
                value={draft.title}
                maxLength={120}
                required
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    title: e.target.value,
                    ...(!customId && !initial.revision ? { id: slugify(e.target.value) } : {}),
                  })
                }
              />
            </label>
            <label>
              Product ID (required)
              <input
                value={draft.id}
                disabled={initial.revision > 0}
                pattern="[a-z0-9-]+"
                maxLength={80}
                required
                onChange={(e) => {
                  setCustomId(true);
                  setDraft({ ...draft, id: e.target.value });
                }}
              />
              <small>Used as the stable reference for this artifact.</small>
            </label>
            <label>
              Category (required)
              <input
                value={draft.category}
                maxLength={60}
                required
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              />
            </label>
            <label>
              Price (USD)
              <input
                aria-label="Price (USD)"
                aria-describedby="product-price-help"
                inputMode="decimal"
                value={price}
                required
                pattern="[0-9]+(\.[0-9]{1,2})?"
                onChange={(e) => setPrice(e.target.value)}
              />
              <small id="product-price-help">Enter dollars, for example 24.00.</small>
            </label>
            <label>
              Available stock
              <input
                type="number"
                min="0"
                max="1000000"
                value={draft.stock}
                required
                onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
              />
            </label>
            <label>
              Image path (optional)
              <input
                placeholder="/images/your-product.jpg"
                value={draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
              />
              <small>Use a file from the workspace’s public/images folder.</small>
            </label>
          </div>
          <label>
            Description (required)
            <textarea
              value={draft.description}
              maxLength={3000}
              rows={4}
              required
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </label>
          <label className="commerce-checkbox">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
            />
            Published in the catalog
          </label>
          <div className="commerce-savebar">
            <span>
              {dirty
                ? 'Unsaved changes'
                : initial.revision
                  ? 'All changes saved'
                  : 'Ready to create a draft'}
            </span>
            <div>
              <button
                type="button"
                className="commerce-secondary"
                disabled={busy}
                onClick={() => (dirty ? setConfirmDiscard(true) : close())}
              >
                Discard
              </button>
              <button
                className="commerce-primary"
                disabled={busy || (!dirty && initial.revision > 0)}
              >
                {busy ? 'Saving…' : 'Save product'}
                <Arrow />
              </button>
            </div>
          </div>
        </fieldset>
      </form>
      {confirmDiscard && (
        <Confirm
          title="Discard product changes?"
          confirm="Discard changes"
          onCancel={() => setConfirmDiscard(false)}
          onConfirm={discard}
        >
          <p>Your unsaved edits will be removed. The published product stays unchanged.</p>
        </Confirm>
      )}
    </section>
  );
}
export function Products({
  data,
  query,
  filter,
  busy,
  run,
  refresh,
  dirtyChanged,
}: {
  data: Page<Product>;
  query: ListQuery;
  filter: (patch: Record<string, string>) => void;
  busy: boolean;
  run: RunAction;
  refresh: () => Promise<void>;
  dirtyChanged: (dirty: boolean) => void;
}) {
  const [restoredPrice, setRestoredPrice] = useState<string>();
  const [restored, setRestored] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [recovered, setRecovered] = useState<ProductDraft | null>(null);
  useEffect(() => {
    try {
      setRecovered(productDraft(readDraft<unknown>(DRAFT_KEY)));
    } catch {
      /* Invalid draft can be discarded. */
    }
  }, []);
  useEffect(() => setSelected([]), [data]);
  function edit(p: Product) {
    if (!editing) {
      setRestored(false);
      setEditing({ ...p });
    }
  }
  const selection = data.items
    .filter((p) => selected.includes(p.id))
    .map(({ id, revision }) => ({ id, revision }));
  return (
    <>
      <div className="commerce-section-heading">
        <div>
          <h1>Products</h1>
          <p className="commerce-muted">Publish artifacts and keep inventory current.</p>
        </div>
        <div className="commerce-actions">
          <button
            className="commerce-secondary"
            disabled={!data.items.length}
            onClick={() =>
              downloadCsv('products-page.csv', [
                ['ID', 'Title', 'Status', 'Price USD', 'Available stock'],
                ...data.items.map((p) => [
                  p.id,
                  p.title,
                  p.published ? 'Published' : 'Draft',
                  (p.price / 100).toFixed(2),
                  p.stock,
                ]),
              ])
            }
          >
            Export page
          </button>
          <button className="commerce-primary" disabled={!!editing} onClick={() => edit(empty)}>
            Create product
            <Arrow />
          </button>
        </div>
      </div>
      {recovered && !editing && (
        <div className="commerce-message">
          <span>An unsaved product draft is available in this tab.</span>
          <button
            onClick={() => {
              setRestored(true);
              setEditing(recovered.product);
              setRestoredPrice(recovered.priceText);
              setRecovered(null);
            }}
          >
            Restore draft
          </button>
          <button
            onClick={() => {
              clearDraft(DRAFT_KEY);
              setRecovered(null);
            }}
          >
            Discard draft
          </button>
        </div>
      )}
      {editing && (
        <ProductEditor
          key={editing.id || 'new'}
          initial={editing}
          priceText={restored ? restoredPrice : undefined}
          restored={restored}
          busy={busy}
          run={run}
          saved={refresh}
          close={() => setEditing(null)}
          dirtyChanged={dirtyChanged}
        />
      )}
      <fieldset className="commerce-toolbar commerce-filter-fields" disabled={!!editing}>
        <SearchField
          value={query.q}
          label="Search products"
          placeholder="Search title, description, or ID"
          onChange={(q) => filter({ q })}
        />
        <label>
          Status
          <select value={query.status} onChange={(e) => filter({ status: e.target.value })}>
            <option value="all">All products</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="low">Low stock (under 5)</option>
          </select>
        </label>
        <label>
          Sort by
          <select value={query.sort} onChange={(e) => filter({ sort: e.target.value })}>
            <option value="title">Name, A–Z</option>
            <option value="stock">Stock, low to high</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
        </label>
      </fieldset>
      {selected.length > 0 && (
        <div className="commerce-bulkbar">
          <strong>{selected.length} selected on this page</strong>
          <button
            className="commerce-secondary"
            disabled={busy || !!editing}
            onClick={() =>
              void run(async () => {
                await api('admin/publish', { selection, published: true });
                await refreshAfterSave(refresh);
              }, 'Selected products published.')
            }
          >
            Publish
          </button>
          <button
            className="commerce-secondary"
            disabled={busy || !!editing}
            onClick={() =>
              void run(async () => {
                await api('admin/publish', { selection, published: false });
                await refreshAfterSave(refresh);
              }, 'Selected products moved to draft.')
            }
          >
            Move to draft
          </button>
          <button className="commerce-text" onClick={() => setSelected([])}>
            Clear selection
          </button>
        </div>
      )}
      <div className="commerce-table-wrap" tabIndex={0} role="region" aria-label="Products table">
        <table className="commerce-product-table">
          <caption className="sr-only">Product catalog and inventory</caption>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  aria-label="Select all products on this page"
                  checked={!!data.items.length && selected.length === data.items.length}
                  onChange={(e) => setSelected(e.target.checked ? data.items.map((p) => p.id) : [])}
                />
              </th>
              <th>Product</th>
              <th>Status</th>
              <th>Inventory</th>
              <th>Price</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((p) => (
              <tr key={p.id} className={selected.includes(p.id) ? 'is-selected' : ''}>
                <td>
                  <input
                    type="checkbox"
                    aria-label={`Select ${p.title}`}
                    checked={selected.includes(p.id)}
                    onChange={(e) =>
                      setSelected(
                        e.target.checked
                          ? [...selected, p.id]
                          : selected.filter((id) => id !== p.id),
                      )
                    }
                  />
                </td>
                <td>
                  <button
                    className="commerce-row-title"
                    disabled={!!editing}
                    onClick={() => edit(p)}
                  >
                    {p.title}
                  </button>
                  <small>
                    {p.id} · {p.category}
                  </small>
                </td>
                <td>
                  <span className={`commerce-status ${p.published ? 'is-live' : ''}`}>
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  {p.stock}
                  <small>
                    {p.stock === 0 ? 'Out of stock' : p.stock < 5 ? 'Low stock' : 'Available'}
                  </small>
                </td>
                <td>{money(p.price)}</td>
                <td>
                  <button
                    className="commerce-text"
                    disabled={!!editing}
                    aria-label={`Edit ${p.title}`}
                    onClick={() => edit(p)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!data.items.length && (
        <Empty title="No products in this view.">
          <p>Try another search or status, or create an artifact.</p>
          <button
            className="commerce-secondary"
            onClick={() => filter({ q: '', status: 'all', page: '1' })}
          >
            Clear filters
          </button>
        </Empty>
      )}
      <Pagination
        data={data}
        onPage={(page) => filter({ page: String(page) })}
        busy={busy || !!editing}
      />
    </>
  );
}
