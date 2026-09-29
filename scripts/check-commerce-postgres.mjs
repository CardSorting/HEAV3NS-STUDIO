// Concurrency checks against an isolated, migrated LOCAL PostgreSQL database.
// Never uses Supabase/production credentials. Fixtures have unique IDs and are removed in finally.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';
const port = process.env.COMMERCE_TEST_PG_PORT || '55439';
if (!/^\d+$/.test(port)) throw new Error('Invalid local test port');
const args = ['-h', '127.0.0.1', '-p', port, '-d', 'postgres', '-At', '-v', 'ON_ERROR_STOP=1'];
const quote = (value) => `'${String(value).replaceAll("'", "''")}'`;
function run(sql, onOutput) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.PSQL_BIN || 'psql', args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '',
      errors = '';
    child.stdout.on('data', (data) => {
      output += data;
      onOutput?.(String(data));
    });
    child.stderr.on('data', (data) => (errors += data));
    child.on('error', reject);
    child.on('close', (code) =>
      code === 0 ? resolve(output.trim()) : reject(new Error(errors.trim())),
    );
    child.stdin.end(sql);
  });
}
const prefix = `concurrency-${randomUUID()}`;
const ids = [`${prefix}-a`, `${prefix}-b`];
const checkoutIds = [];
function checkout(product, id = randomUUID()) {
  checkoutIds.push(id);
  return {
    id,
    items: [{ productId: product, quantity: 1 }],
    expectedTotal: 100,
    email: 'isolated-test@example.com',
    name: 'Concurrency test',
    address: 'Test only',
  };
}
const rpc = (c) => `select public.commerce_checkout(${quote(JSON.stringify(c))}::jsonb);`;
try {
  for (const id of ids)
    await run(
      `select public.commerce_save_product(${quote(JSON.stringify({ id, title: id, description: 'Temporary concurrent transaction test', category: 'Test', price: 100, stock: 1, published: true, image: '', revision: 0 }))}::jsonb);`,
    );
  const c = checkout(ids[0]);
  const duplicates = await Promise.all(Array.from({ length: 8 }, () => run(rpc(c))));
  assert.equal(
    new Set(duplicates.map((x) => JSON.parse(x).id)).size,
    1,
    'Retry created a duplicate order',
  );
  const buyers = await Promise.allSettled(
    Array.from({ length: 8 }, () => run(rpc(checkout(ids[1])))),
  );
  assert.equal(buyers.filter((r) => r.status === 'fulfilled').length, 1, 'Stock oversold');
  // Hold A while transacting B. A global commerce lock would block B.
  await run(
    `update public.commerce_products set data=jsonb_set(data,'{stock}','10') where id in (${ids.map(quote).join(',')});`,
  );
  let lockedResolve;
  const locked = new Promise((resolve) => (lockedResolve = resolve));
  const holder = run(
    `begin;select id from public.commerce_products where id=${quote(ids[0])} for update;select 'ROW_LOCK_READY';select pg_sleep(2);rollback;`,
    (out) => {
      if (out.includes('ROW_LOCK_READY')) lockedResolve();
    },
  );
  await locked;
  const before = Date.now();
  await run(rpc(checkout(ids[1])));
  const elapsed = Date.now() - before;
  assert.ok(elapsed < 1500, `Disjoint product checkout blocked for ${elapsed}ms`);
  await holder;
  console.log(
    'PASS: concurrent retries deduplicate; competing buyers cannot oversell; disjoint product checkouts proceed independently.',
  );
} finally {
  await run(
    `delete from public.commerce_orders where checkout_id in (${checkoutIds.map(quote).join(',') || 'null'});delete from public.commerce_products where id in (${ids.map(quote).join(',')});`,
  );
}
