'use client';
import { money } from '../../../src/commerce/types';
import type { PublicState } from '../client';
import { Arrow, Empty, Pagination, ProductArt, SearchField } from './shared';
export function Catalog({
  state,
  params,
  filter,
  busy,
  add,
}: {
  state: PublicState;
  params: URLSearchParams;
  filter: (patch: Record<string, string>) => void;
  busy: boolean;
  add: (id: string) => void;
}) {
  return (
    <>
      <section className="commerce-intro">
        <h1>{state.content.title}</h1>
        <div>
          <p>{state.content.body}</p>
          <span className="commerce-small">Published by HEAV3NS</span>
        </div>
      </section>
      <section aria-label="Catalog" aria-busy={busy}>
        <div className="commerce-toolbar">
          <SearchField
            value={params.get('q') || ''}
            label="Search catalog"
            placeholder="Search the catalog"
            onChange={(q) => filter({ q })}
          />
          <label>
            Category
            <select
              value={params.get('category') || ''}
              onChange={(e) => filter({ category: e.target.value })}
            >
              <option value="">All categories</option>
              {state.catalog.categories?.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Sort by
            <select
              value={params.get('sort') || 'title'}
              onChange={(e) => filter({ sort: e.target.value })}
            >
              <option value="title">Name, A–Z</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
          </label>
          <label className="commerce-checkbox">
            <input
              type="checkbox"
              checked={params.get('status') === 'available'}
              onChange={(e) => filter({ status: e.target.checked ? 'available' : '' })}
            />
            In stock only
          </label>
        </div>
        {(params.get('q') || params.get('category') || params.get('status')) && (
          <div className="commerce-filter-summary">
            <span>{state.catalog.total} matching artifacts</span>
            <button
              className="commerce-text"
              onClick={() => filter({ q: '', category: '', status: '' })}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="commerce-products">
          {state.products.map((p) => {
            const quantity = state.cart.items.find((l) => l.productId === p.id)?.quantity ?? 0;
            return (
              <article className="commerce-product" key={p.id}>
                <ProductArt product={p} />
                <div className="commerce-product-heading">
                  <h2>{p.title}</h2>
                  <span>{money(p.price)}</span>
                </div>
                <p>{p.description}</p>
                <div className="commerce-product-bottom">
                  <span className="commerce-small">
                    {p.stock > 0
                      ? `${p.stock} available${quantity ? ` · ${quantity} in cart` : ''}`
                      : 'Out of stock'}
                  </span>
                  <button
                    disabled={
                      busy ||
                      state.checkout?.state === 'queued' ||
                      quantity >= Math.min(p.stock, 99)
                    }
                    onClick={() => add(p.id)}
                  >
                    {p.stock ? 'Add to cart' : 'Sold out'}
                    <Arrow />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {!state.products.length && (
          <Empty
            title={
              params.get('q') || params.get('category')
                ? 'No matching artifacts.'
                : 'The next release starts here.'
            }
          >
            <p>Try another filter, or return when the next edition is published.</p>
            <button
              className="commerce-secondary"
              onClick={() => filter({ q: '', category: '', status: '', page: '1' })}
            >
              Reset catalog
            </button>
          </Empty>
        )}
        <Pagination
          data={state.catalog}
          onPage={(page) => filter({ page: String(page) })}
          busy={busy}
        />
      </section>
      <div className="commerce-footer-note">
        <span>WE ARE ALL BENEATH THE HEAV3NS.</span>
        <a href="/about">
          Meet the lab <Arrow />
        </a>
      </div>
    </>
  );
}
