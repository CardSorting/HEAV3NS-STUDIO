import { NextRequest, NextResponse } from 'next/server';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { runtime as getRuntime } from '../../../../src/commerce/runtime';
import { listQuery } from '../../../../src/commerce/queries';
import { CommerceError, integer, productInput, text } from '../../../../src/commerce/types';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const CART = 'heav3ns_cart';
const ADMIN = 'heav3ns_operator';
const limits = new Map<string, { count: number; until: number }>();
function equal(a: string, b: string) {
  const aa = Buffer.from(a),
    bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}
function adminToken() {
  const token = process.env.COMMERCE_ADMIN_TOKEN;
  if (token) {
    if (token.length < 32)
      throw new CommerceError(
        'The configured operator token must contain at least 32 characters.',
        503,
      );
    return token;
  }
  if (process.env.NODE_ENV !== 'production' && !process.env.SUPABASE_URL) return 'demo';
  throw new CommerceError(
    'CMS access is not configured. Set COMMERCE_ADMIN_TOKEN to at least 32 characters.',
    503,
  );
}
function signature(exp: string) {
  return createHmac('sha256', adminToken()).update(`operator:${exp}`).digest('hex');
}
function requireAdmin(req: NextRequest) {
  const [exp = '', sig = ''] = (req.cookies.get(ADMIN)?.value || '').split('.');
  if (!/^\d+$/.test(exp) || Number(exp) < Date.now() || !equal(sig, signature(exp)))
    throw new CommerceError('Sign in to the CMS to continue.', 401);
}
function limit(key: string, max: number) {
  const now = Date.now();
  for (const [k, v] of Array.from(limits)) if (v.until < now) limits.delete(k);
  const entry = limits.get(key) || { count: 0, until: now + 60000 };
  if (++entry.count > max)
    throw new CommerceError('Too many requests. Wait a minute and try again.', 429);
  if (limits.size > 10000) throw new CommerceError('Commerce is busy. Try again shortly.', 503);
  limits.set(key, entry);
}
async function body(req: NextRequest) {
  if (!req.headers.get('content-type')?.startsWith('application/json'))
    throw new CommerceError('Send JSON.', 415);
  const reader = req.body?.getReader();
  if (!reader) throw new CommerceError('Request body is required.');
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 20000) {
      await reader.cancel();
      throw new CommerceError('Request is too large.', 413);
    }
    chunks.push(value);
  }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString());
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error();
    return value as Record<string, unknown>;
  } catch {
    throw new CommerceError('Request must be a JSON object.');
  }
}
async function handle(req: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  try {
    const route = (await context.params).path.join('/');
    const post = req.method === 'POST';
    if (post && req.headers.get('origin') !== req.nextUrl.origin)
      throw new CommerceError('The request origin does not match this site.', 403);
    let cartId = req.cookies.get(CART)?.value;
    if (!cartId || !/^[0-9a-f-]{36}$/.test(cartId)) cartId = randomUUID();
    const response = (value: unknown, status = 200) => {
      const res = NextResponse.json(value, { status, headers: { 'Cache-Control': 'no-store' } });
      if (['state', 'cart', 'checkout'].includes(route))
        res.cookies.set(CART, cartId!, {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: 30 * 86400,
        });
      return res;
    };
    if (route === 'login' && post) {
      limit('login', 30);
      const input = await body(req);
      if (typeof input.token !== 'string' || !equal(input.token, adminToken()))
        throw new CommerceError('Incorrect access token.', 401);
      const exp = String(Date.now() + 8 * 3600000);
      const res = response({ ok: true });
      res.cookies.set(ADMIN, `${exp}.${signature(exp)}`, {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        path: '/api/commerce',
        maxAge: 8 * 3600,
      });
      return res;
    }
    if (route === 'session' && !post) {
      let authenticated = false;
      try {
        requireAdmin(req);
        authenticated = true;
      } catch {
        /* No active operator session. */
      }
      return response({
        authenticated,
        demoAccess:
          process.env.NODE_ENV !== 'production' &&
          !process.env.SUPABASE_URL &&
          !process.env.COMMERCE_ADMIN_TOKEN,
      });
    }
    if (route === 'logout' && post) {
      const res = response({ ok: true });
      res.cookies.set(ADMIN, '', { path: '/api/commerce', maxAge: 0 });
      return res;
    }
    if (route.startsWith('admin')) requireAdmin(req);
    if (post) {
      limit('writes', 600);
      limit(cartId, 60);
    }
    const r = await getRuntime();
    if (route === 'health' && !post) {
      const health = r.queue.getHealth();
      return response(
        { status: health.status, mode: r.mode },
        health.status === 'healthy' ? 200 : 503,
      );
    }
    if (route === 'state' && !post)
      return response(await r.publicState(cartId, listQuery(req.nextUrl.searchParams)));
    if (route === 'cart' && post) {
      const input = await body(req);
      await r.setCart(
        cartId,
        text(input.productId, 1, 80, 'Product ID'),
        integer(input.quantity, 0, 99, 'Quantity'),
        integer(input.revision, 0, 100000000, 'Revision'),
      );
      return response(await r.publicState(cartId, listQuery(req.nextUrl.searchParams)));
    }
    if (route === 'checkout' && post) {
      await r.checkout(cartId, await body(req));
      return response(await r.publicState(cartId, listQuery(req.nextUrl.searchParams)), 202);
    }
    if (route === 'admin' && !post) {
      const query = listQuery(req.nextUrl.searchParams);
      const section = req.nextUrl.searchParams.get('view') || 'products';
      const [products, orders, content] = await Promise.all([
        section === 'products' ? r.repo.catalog(query, false) : null,
        section === 'orders' ? r.repo.orders(query) : null,
        section === 'content' ? r.repo.content() : null,
      ]);
      return response({
        mode: r.mode,
        products,
        orders,
        content,
        queue: section === 'jobs' ? r.queue.getOverview() : null,
        jobs:
          section === 'jobs'
            ? r.queue.getJobs({ limit: 50 }).map((j) => ({
                id: j.id,
                state: j.state,
                attempts: j.attemptsMade,
                createdAt: j.createdAt,
                error: j.lastError
                  ? 'Processing failed. Check service configuration, then retry.'
                  : undefined,
              }))
            : [],
      });
    }
    if (route === 'admin/publish' && post) {
      const input = await body(req);
      if (
        !Array.isArray(input.selection) ||
        input.selection.length < 1 ||
        input.selection.length > 24 ||
        typeof input.published !== 'boolean'
      )
        throw new CommerceError('Select between 1 and 24 products.');
      const selection = input.selection.map((item) => {
        if (!item || typeof item !== 'object')
          throw new CommerceError('Invalid product selection.');
        return {
          id: text(item.id, 1, 80, 'Product ID'),
          revision: integer(item.revision, 1, 100000000, 'Revision'),
        };
      });
      if (new Set(selection.map((p) => p.id)).size !== selection.length)
        throw new CommerceError('Select each product only once.');
      await r.repo.publish(selection, input.published);
      return response({ ok: true });
    }
    if (route === 'admin/product' && post) {
      await r.repo.saveProduct(productInput(await body(req)));
      return response({ ok: true });
    }
    if (route === 'admin/content' && post) {
      const input = await body(req);
      const content = {
        title: text(input.title, 1, 120, 'Title'),
        body: text(input.body, 1, 3000, 'Body'),
        revision: integer(input.revision, 1, 100000000, 'Revision'),
      };
      await r.repo.saveContent(content);
      return response({ ...content, revision: content.revision + 1 });
    }
    if (route === 'admin/order' && post) {
      const input = await body(req);
      if (input.status !== 'fulfilled' && input.status !== 'cancelled')
        throw new CommerceError('Choose fulfilled or cancelled.');
      await r.repo.transition(text(input.id, 1, 80, 'Order ID'), input.status);
      return response({ ok: true });
    }
    if (route === 'admin/retry' && post) {
      const input = await body(req);
      const result = await r.queue.retry(text(input.id, 1, 100, 'Job ID'));
      if (!result.retried) throw new CommerceError('Only failed jobs can be retried.', 409);
      return response({ ok: true });
    }
    throw new CommerceError('Route not found.', 404);
  } catch (e) {
    if (!(e instanceof CommerceError)) console.error('Commerce request failed:', e);
    return NextResponse.json(
      {
        error:
          e instanceof CommerceError
            ? e.message
            : 'Commerce is unavailable. Check service configuration and try again.',
      },
      {
        status: e instanceof CommerceError ? e.status : 503,
        headers: {
          'Cache-Control': 'no-store',
          ...(e instanceof CommerceError && e.status === 429 ? { 'Retry-After': '60' } : {}),
        },
      },
    );
  }
}
export const GET = handle;
export const POST = handle;
