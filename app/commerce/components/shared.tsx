'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Page } from '../../../src/commerce/queries';
import type { Product } from '../../../src/commerce/types';
export function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export function ProductArt({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [product.image]);
  const variant = Array.from(product.id).reduce((n, c) => n + c.charCodeAt(0), 0) % 3;
  return (
    <div className={`commerce-art commerce-art-${variant}`}>
      {product.image && !failed ? (
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="commerce-type-art" aria-hidden="true">
          <span>
            HEAV3NS
            <br />
            {product.category.toUpperCase()}
          </span>
          <strong>{product.title.split(' / ')[0]}</strong>
          <span>EXPERIMENTAL MEDIA LAB</span>
        </div>
      )}
      <span className="commerce-edition">{product.category}</span>
    </div>
  );
}
export function Pagination({
  data,
  onPage,
  busy = false,
}: {
  data: Page<unknown>;
  onPage: (page: number) => void;
  busy?: boolean;
}) {
  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  return (
    <nav className="commerce-pagination" aria-label="Pagination">
      <span>
        {data.page > pages
          ? 'This page is no longer available.'
          : data.total
            ? `${Math.min((data.page - 1) * data.pageSize + 1, data.total)}–${Math.min(data.page * data.pageSize, data.total)} of ${data.total}`
            : '0 results'}
      </span>
      <div>
        {data.page > pages && (
          <button disabled={busy} onClick={() => onPage(1)}>
            Back to first page
          </button>
        )}
        <button disabled={busy || data.page <= 1} onClick={() => onPage(data.page - 1)}>
          Previous
        </button>
        <span>
          {data.page <= pages
            ? `Page ${data.page} of ${pages}`
            : `${pages} ${pages === 1 ? 'page' : 'pages'} available`}
        </span>
        <button disabled={busy || data.page >= pages} onClick={() => onPage(data.page + 1)}>
          Next
        </button>
      </div>
    </nav>
  );
}
export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="commerce-empty">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Confirm({
  title,
  children,
  confirm,
  onConfirm,
  onCancel,
}: {
  title: string;
  children: ReactNode;
  confirm: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      className="commerce-dialog"
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
    >
      <h2 id="confirm-title">{title}</h2>
      <div>{children}</div>
      <div className="commerce-actions">
        <button className="commerce-secondary" autoFocus onClick={onCancel}>
          Go back
        </button>
        <button className="commerce-primary" onClick={onConfirm}>
          {confirm}
        </button>
      </div>
    </dialog>
  );
}
export function SearchField({
  value,
  onChange,
  label = 'Search',
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder: string;
}) {
  const [draft, setDraft] = useState(value);
  const current = useRef(onChange);
  current.current = onChange;
  const lastSent = useRef(value);
  useEffect(() => {
    if (value !== lastSent.current) {
      lastSent.current = value;
      setDraft(value);
    }
  }, [value]);
  useEffect(() => {
    if (draft === value) return;
    const timer = setTimeout(() => {
      lastSent.current = draft;
      current.current(draft);
    }, 300);
    return () => clearTimeout(timer);
  }, [draft, value]);
  return (
    <label className="commerce-search">
      <span className="sr-only">{label}</span>
      <input
        type="search"
        placeholder={placeholder}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
    </label>
  );
}
