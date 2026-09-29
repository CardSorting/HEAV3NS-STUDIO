'use client';
import { useEffect, useState } from 'react';
import { money } from '../../../src/commerce/types';
import type { PublicState } from '../client';
import { Arrow, Empty } from './shared';
export type CustomerDraft = { name: string; email: string; address: string };
function Quantity({
  value,
  max,
  title,
  busy,
  change,
}: {
  value: number;
  max: number;
  title: string;
  busy: boolean;
  change: (n: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  function commit() {
    const n = Number(draft);
    if (Number.isInteger(n) && n >= 1 && n <= max && n !== value) change(n);
    else setDraft(String(value));
  }
  return (
    <div className="commerce-stepper">
      <button
        aria-label={`Decrease quantity for ${title}`}
        disabled={busy || value <= 1}
        onClick={() => change(value - 1)}
      >
        −
      </button>
      <input
        aria-label={`Quantity for ${title}`}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft}
        disabled={busy}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          }
        }}
      />
      <button
        aria-label={`Increase quantity for ${title}`}
        disabled={busy || value >= max}
        onClick={() => change(value + 1)}
      >
        +
      </button>
    </div>
  );
}
export function Cart({
  state,
  busy,
  change,
  shop,
  submit,
  draft,
  setDraft,
}: {
  state: PublicState;
  busy: boolean;
  change: (id: string, n: number) => void;
  shop: () => void;
  submit: () => void;
  draft: CustomerDraft;
  setDraft: (draft: CustomerDraft) => void;
}) {
  const pending = state.checkout?.state === 'queued';
  return (
    <>
      <div className="commerce-section-heading">
        <h1>Your cart</h1>
        <button className="commerce-text" onClick={shop}>
          Continue shopping
        </button>
      </div>
      {state.checkout?.state === 'completed' && (
        <section className="commerce-receipt" aria-label="Order receipt">
          <div className="commerce-section-heading">
            <h2>
              {state.checkout.orderStatus === 'cancelled'
                ? 'Order cancelled'
                : state.checkout.orderStatus === 'fulfilled'
                  ? 'Order fulfilled'
                  : 'Order request received'}
            </h2>
            <span className="commerce-status">
              {state.checkout.orderStatus?.replaceAll('_', ' ')}
            </span>
          </div>
          <p className="commerce-muted">
            Reference <span className="commerce-reference">{state.checkout.orderId}</span>
          </p>
          {state.checkout.orderStatus === 'awaiting_payment' && (
            <p>
              Your request is saved. Payment and delivery will be arranged manually. No payment has
              been collected.
            </p>
          )}
          <ul>
            {state.checkout.receipt?.items.map((l) => (
              <li key={l.productId}>
                <span>
                  {l.quantity} × {l.title}
                </span>
                <strong>{money(l.quantity * l.price)}</strong>
              </li>
            ))}
          </ul>
          <div className="commerce-total">
            <span>Item subtotal</span>
            <strong>{money(state.checkout.receipt?.total ?? 0)}</strong>
          </div>
          <button className="commerce-text" onClick={() => window.print()}>
            Print receipt
          </button>
        </section>
      )}
      {state.checkout?.state === 'rejected' && (
        <div className="commerce-message commerce-error" role="alert">
          {state.checkout.error} Your cart is saved below.
        </div>
      )}
      {pending && (
        <div className="commerce-message" role="status">
          {state.checkout?.jobState === 'failed'
            ? 'This request needs operator attention. Your cart is saved. Contact the store with your checkout reference: ' +
              state.checkout.id
            : 'Processing your order request. You can return to this page to check its status.'}
        </div>
      )}
      {!state.cart.items.length ? (
        <Empty
          title={
            state.checkout?.state === 'completed' ? 'Keep exploring.' : 'Your cart is waiting.'
          }
        >
          <p>Find something worth taking into your world.</p>
          <button className="commerce-primary" onClick={shop}>
            Explore the catalog
            <Arrow />
          </button>
        </Empty>
      ) : (
        <div className="commerce-checkout">
          <section aria-label="Cart items">
            {state.cart.items.map((line) => {
              const p = state.cartProducts.find((p) => p.id === line.productId);
              const issue = state.issues.find((i) => i.productId === line.productId);
              return (
                <article className="commerce-cart-line" key={line.productId}>
                  <div>
                    <h2>{p?.title ?? 'Unavailable artifact'}</h2>
                    <p>{p ? `${money(p.price)} each` : 'Remove this item to continue'}</p>
                    <button
                      className="commerce-text"
                      disabled={busy || pending}
                      onClick={() => change(line.productId, 0)}
                    >
                      Remove
                    </button>
                  </div>
                  <div>
                    <span className="commerce-small">Quantity</span>
                    <Quantity
                      title={p?.title ?? line.productId}
                      value={line.quantity}
                      max={Math.min(p?.stock ?? 99, 99)}
                      busy={busy || pending}
                      change={(n) => change(line.productId, n)}
                    />
                  </div>
                  <strong>{money((p?.price ?? 0) * line.quantity)}</strong>
                  {issue && (
                    <p className="commerce-line-error" role="alert">
                      {issue.message}
                    </p>
                  )}
                </article>
              );
            })}
            <p className="commerce-muted">
              Items are reserved only when your order is accepted. Availability and prices are
              checked again at submission.
            </p>
          </section>
          <section className="commerce-checkout-form">
            <h2>Request your order</h2>
            <div className="commerce-total">
              <span>Item subtotal</span>
              <strong>{money(state.total)}</strong>
            </div>
            <dl className="commerce-costs">
              <div>
                <dt>Shipping & taxes</dt>
                <dd>Confirmed after review</dd>
              </div>
              <div>
                <dt>Due now</dt>
                <dd>$0.00</dd>
              </div>
            </dl>
            <p>
              No card required. Submitting sends an order request; payment and fulfillment are
              arranged manually.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <label>
                Full name <span>(required)</span>
                <input
                  name="name"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </label>
              <label>
                Email address <span>(required)</span>
                <input
                  name="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </label>
              <label>
                Delivery address <span>(required)</span>
                <textarea
                  name="address"
                  value={draft.address}
                  onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  autoComplete="street-address"
                  minLength={5}
                  maxLength={1000}
                  required
                  rows={3}
                />
              </label>
              <button
                className="commerce-primary"
                disabled={busy || pending || state.issues.length > 0}
              >
                {pending ? 'Processing…' : busy ? 'Saving…' : 'Submit order request'}
                <Arrow />
              </button>
              {state.issues.length > 0 && (
                <p className="commerce-line-error">
                  Resolve the items marked above before submitting.
                </p>
              )}
            </form>
          </section>
        </div>
      )}
    </>
  );
}
