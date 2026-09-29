'use client';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { defaultQuery, listQuery } from '../../src/commerce/queries';
import {
  api,
  ApiError,
  views,
  type AdminState,
  type PublicState,
  type RunAction,
  type View,
} from './client';
import { Catalog } from './components/Catalog';
import { Cart, type CustomerDraft } from './components/Cart';
import { Products } from './components/Products';
import { ContentEditor, Jobs, Orders } from './components/Operations';
import { Arrow, Confirm } from './components/shared';
const sections: { view: View; label: string; hint: string }[] = [
  { view: 'products', label: 'Products', hint: 'Catalog & inventory' },
  { view: 'orders', label: 'Orders', hint: 'Requests & fulfillment' },
  { view: 'content', label: 'Storefront', hint: 'Headline & introduction' },
  { view: 'jobs', label: 'Processing', hint: 'Queue & recovery' },
];
export default function CommerceApp() {
  const search = useSearchParams();
  const router = useRouter();
  const searchKey = search.toString();
  const view = views.includes(search.get('view') as View)
    ? (search.get('view') as View)
    : 'catalog';
  const isAdmin = ['products', 'orders', 'content', 'jobs'].includes(view);
  const query = (() => {
    try {
      return listQuery(new URLSearchParams(searchKey));
    } catch {
      return defaultQuery;
    }
  })();
  const [state, setState] = useState<PublicState | null>(null);
  const [admin, setAdmin] = useState<AdminState | null>(null);
  const [session, setSession] = useState<{ authenticated: boolean; demoAccess: boolean } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [offline, setOffline] = useState(false);
  const [token, setToken] = useState('');
  const [dirty, setDirty] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);
  const [customer, setCustomer] = useState<CustomerDraft>({ name: '', email: '', address: '' });
  const [undo, setUndo] = useState<{ id: string; quantity: number } | null>(null);
  const publicSequence = useRef(0);
  const adminSequence = useRef(0);
  const inFlight = useRef(false);
  const previousView = useRef(view);
  const publicQuery = view === 'catalog' ? searchKey : '';
  const refreshPublic = useCallback(
    async (signal?: AbortSignal) => {
      const seq = ++publicSequence.current;
      const data = await api<PublicState>(`state?${publicQuery}`, undefined, signal);
      if (seq === publicSequence.current) setState(data);
    },
    [publicQuery],
  );
  const refreshAdmin = useCallback(
    async (signal?: AbortSignal) => {
      if (!isAdmin || !session?.authenticated) return;
      const seq = ++adminSequence.current;
      const data = await api<AdminState>(`admin?${searchKey}`, undefined, signal);
      if (seq === adminSequence.current) setAdmin(data);
    },
    [isAdmin, session?.authenticated, searchKey],
  );
  const refreshSession = useCallback(async () => {
    const next = await api<{ authenticated: boolean; demoAccess: boolean }>('session');
    setSession(next);
  }, []);
  const refresh = useCallback(async () => {
    await Promise.all([refreshPublic(), refreshAdmin(), ...(!session ? [refreshSession()] : [])]);
  }, [refreshPublic, refreshAdmin, session, refreshSession]);
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  useEffect(() => {
    void refreshSession().catch((e) => setError(e.message));
  }, [refreshSession]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    void Promise.all([refreshPublic(controller.signal), refreshAdmin(controller.signal)])
      .catch((e) => {
        if (e.name !== 'AbortError') {
          setError(e.message);
          if (e instanceof ApiError && e.status === 401)
            setSession((s) => (s ? { ...s, authenticated: false } : s));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [refreshPublic, refreshAdmin]);
  useEffect(() => {
    const update = () => {
      setOffline(!navigator.onLine);
      if (navigator.onLine && !dirty && !inFlight.current)
        void refreshRef.current().catch(() => {});
    };
    const visible = () => {
      if (document.visibilityState === 'visible') update();
    };
    setOffline(!navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    window.addEventListener('focus', update);
    document.addEventListener('visibilitychange', visible);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
      window.removeEventListener('focus', update);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [dirty]);
  useEffect(() => {
    if (state?.checkout?.state !== 'queued' || state.checkout.jobState === 'failed') return;
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine)
        void refreshPublic().catch((e) => setError(e.message));
    }, 2000);
    return () => clearInterval(timer);
  }, [state?.checkout?.state, state?.checkout?.jobState, refreshPublic]);
  useEffect(() => {
    if (!dirty) return;
    const protect = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', protect);
    return () => window.removeEventListener('beforeunload', protect);
  }, [dirty]);
  useEffect(() => {
    document.title = `${view === 'catalog' ? 'Circulation' : view === 'cart' ? 'Your cart' : sections.find((s) => s.view === view)?.label} — HEAV3NS`;
    setNotice('');
    setUndo(null);
    if (previousView.current !== view) {
      previousView.current = view;
      document.getElementById('commerce-main')?.focus({ preventScroll: true });
    }
  }, [view]);
  const run: RunAction = async (task, message = '') => {
    if (inFlight.current) return false;
    inFlight.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await task();
      setNotice(message);
      return true;
    } catch (e) {
      if (e instanceof ApiError && e.status === 401 && isAdmin) {
        setSession((s) => (s ? { ...s, authenticated: false } : s));
        setAdmin(null);
      }
      setError(e instanceof Error ? e.message : 'The request failed. Retry when ready.');
      return false;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };
  function guarded(task: () => void) {
    if (dirty) setPendingNavigation(() => task);
    else task();
  }
  function navigate(next: View) {
    guarded(() => {
      setDirty(false);
      router.push(`/commerce?view=${next}`, { scroll: false });
    });
  }
  function follow(e: MouseEvent<HTMLAnchorElement>, next: View) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(next);
  }
  function filter(patch: Record<string, string>) {
    guarded(() => {
      const p = new URLSearchParams(searchKey);
      p.set('view', view);
      if (!('page' in patch)) p.delete('page');
      for (const [key, value] of Object.entries(patch)) value ? p.set(key, value) : p.delete(key);
      router.replace(`/commerce?${p}`, { scroll: false });
    });
  }
  async function changeCart(id: string, quantity: number) {
    if (!state) return;
    const removed = state.cart.items.find((l) => l.productId === id);
    const ok = await run(
      async () => {
        await api('cart', { productId: id, quantity, revision: state.cart.revision });
        await refreshRef.current();
      },
      quantity === 0 ? 'Item removed from your cart.' : 'Cart updated.',
    );
    if (ok) setUndo(quantity === 0 && removed ? { id, quantity: removed.quantity } : null);
  }
  const count = state?.cart.items.reduce((sum, l) => sum + l.quantity, 0) ?? 0;
  const navDisabled = busy || offline;
  return (
    <div className={`commerce-shell ${isAdmin ? 'commerce-is-workspace' : ''}`}>
      <a className="commerce-skip" href="#commerce-main">
        Skip to content
      </a>
      <header className="commerce-header">
        <Link
          href="/"
          className="commerce-brand"
          aria-label="HEAV3NS home"
          onClick={(e) => {
            if (dirty && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              guarded(() => router.push('/'));
            }
          }}
        >
          HEAV3NS<span>Experimental media lab</span>
        </Link>
        <nav aria-label="Commerce navigation">
          <a
            href="/commerce?view=catalog"
            aria-current={view === 'catalog' ? 'page' : undefined}
            onClick={(e) => follow(e, 'catalog')}
          >
            Catalog
          </a>
          <a
            href="/commerce?view=cart"
            aria-current={view === 'cart' ? 'page' : undefined}
            onClick={(e) => follow(e, 'cart')}
          >
            Your cart <span className="commerce-count">{count}</span>
          </a>
          <a
            href="/commerce?view=products"
            aria-current={isAdmin ? 'page' : undefined}
            onClick={(e) => follow(e, 'products')}
          >
            Workspace
            <Arrow />
          </a>
        </nav>
      </header>
      {state?.mode === 'demo' && (
        <div className="commerce-demo">
          Demo store<span>Explore freely. Illustrative inventory, local orders, no charges.</span>
        </div>
      )}
      {offline && (
        <div className="commerce-message commerce-error" role="status">
          You’re offline. Your open form is preserved. Reconnect to save changes.
        </div>
      )}
      <div className={isAdmin && session?.authenticated ? 'commerce-workspace-layout' : ''}>
        {isAdmin && session?.authenticated && (
          <aside className="commerce-sidebar">
            <strong>Workspace</strong>
            <nav aria-label="Workspace sections">
              {sections.map((s) => (
                <a
                  key={s.view}
                  href={`/commerce?view=${s.view}`}
                  aria-current={view === s.view ? 'page' : undefined}
                  onClick={(e) => follow(e, s.view)}
                >
                  {s.label}
                  <small>{s.hint}</small>
                </a>
              ))}
            </nav>
            <a href="/commerce?view=catalog" onClick={(e) => follow(e, 'catalog')}>
              View store
              <Arrow />
            </a>
            <button
              className="commerce-text"
              disabled={busy}
              onClick={() =>
                guarded(() => {
                  void run(async () => {
                    await api('logout', {});
                    setSession((s) => (s ? { ...s, authenticated: false } : s));
                    setAdmin(null);
                    setDirty(false);
                  });
                })
              }
            >
              Sign out
            </button>
          </aside>
        )}
        <main id="commerce-main" tabIndex={-1} className="commerce-main" aria-busy={loading}>
          {error && (
            <div className="commerce-message commerce-error" role="alert">
              <span>{error}</span>
              <button disabled={busy} onClick={() => void run(refresh)}>
                Refresh data
              </button>
            </div>
          )}
          {notice && (
            <div className="commerce-message" role="status">
              <span>{notice}</span>
              {undo ? (
                <button disabled={busy} onClick={() => void changeCart(undo.id, undo.quantity)}>
                  Undo remove
                </button>
              ) : view === 'catalog' ? (
                <a href="/commerce?view=cart" onClick={(e) => follow(e, 'cart')}>
                  View cart
                </a>
              ) : null}
              <button
                aria-label="Dismiss notification"
                onClick={() => {
                  setNotice('');
                  setUndo(null);
                }}
              >
                Dismiss
              </button>
            </div>
          )}
          {loading && !state && !error && (
            <div className="commerce-loading" role="status">
              Opening the store…
            </div>
          )}
          {isAdmin && !session && <p role="status">Checking your workspace session…</p>}
          {isAdmin && session && !session.authenticated && (
            <section className="commerce-login">
              <h1>Your publishing workspace.</h1>
              <p>Manage the catalog, keep stock current, and move orders into the world.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void run(async () => {
                    await api('login', { token });
                    setToken('');
                    setSession((s) => (s ? { ...s, authenticated: true } : s));
                  });
                }}
              >
                <label>
                  Operator access token
                  <input
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </label>
                <button className="commerce-primary" disabled={navDisabled}>
                  {busy ? 'Signing in…' : 'Sign in'}
                  <Arrow />
                </button>
              </form>
              {session.demoAccess && (
                <p className="commerce-muted">
                  For this local demo, use <code>demo</code>.
                </p>
              )}
              <a href="/commerce?view=catalog" onClick={(e) => follow(e, 'catalog')}>
                Back to catalog
              </a>
            </section>
          )}
          {view === 'catalog' && state && (
            <Catalog
              state={state}
              params={new URLSearchParams(searchKey)}
              filter={filter}
              busy={navDisabled || loading}
              add={(id) => {
                const quantity = state.cart.items.find((l) => l.productId === id)?.quantity ?? 0;
                void run(async () => {
                  await api('cart', {
                    productId: id,
                    quantity: quantity + 1,
                    revision: state.cart.revision,
                  });
                  await refreshRef.current();
                }, 'Added to your cart.');
              }}
            />
          )}
          {view === 'cart' && state && (
            <Cart
              state={state}
              busy={navDisabled}
              change={(id, n) => void changeCart(id, n)}
              shop={() => navigate('catalog')}
              draft={customer}
              setDraft={setCustomer}
              submit={() => {
                void run(async () => {
                  await api('checkout', {
                    ...customer,
                    expectedTotal: state.total,
                    revision: state.cart.revision,
                  });
                  await refreshRef.current();
                  setUndo(null);
                }, 'Order request submitted. Checking its status…');
              }}
            />
          )}
          {isAdmin && session?.authenticated && (
            <>
              {view === 'products' && admin?.products ? (
                <Products
                  data={admin.products}
                  query={query}
                  filter={filter}
                  busy={navDisabled}
                  run={run}
                  refresh={refresh}
                  dirtyChanged={setDirty}
                />
              ) : view === 'orders' && admin?.orders ? (
                <Orders
                  data={admin.orders}
                  query={query}
                  filter={filter}
                  busy={navDisabled}
                  run={run}
                  refresh={refresh}
                />
              ) : view === 'content' && admin?.content ? (
                <ContentEditor
                  key={admin.content.revision}
                  content={admin.content}
                  busy={navDisabled}
                  run={run}
                  refresh={refresh}
                  dirtyChanged={setDirty}
                />
              ) : view === 'jobs' && admin?.queue ? (
                <Jobs admin={admin} busy={navDisabled} run={run} refresh={refresh} />
              ) : !error ? (
                <div className="commerce-loading" role="status">
                  Loading workspace…
                </div>
              ) : null}
            </>
          )}
        </main>
      </div>
      <footer className="commerce-footer">
        <Link
          href="/"
          onClick={(e) => {
            if (dirty && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              guarded(() => router.push('/'));
            }
          }}
        >
          HEAV3NS
        </Link>
        <span>KEEP BUILDING.</span>
        <span>{state?.mode === 'supabase' ? 'Connected to Supabase' : 'Local workspace'}</span>
      </footer>
      {pendingNavigation && (
        <Confirm
          title="Leave without saving?"
          confirm="Leave this page"
          onCancel={() => setPendingNavigation(null)}
          onConfirm={() => {
            const task = pendingNavigation;
            setPendingNavigation(null);
            setDirty(false);
            task();
          }}
        >
          <p>
            You have unsaved changes. Stay to save them before leaving. Product drafts can be
            recovered in this tab.
          </p>
        </Confirm>
      )}
    </div>
  );
}
