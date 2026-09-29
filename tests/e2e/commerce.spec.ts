import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
const review = '.impeccable/review/commerce-v2';
test('shopping, recovery, workspace operations and accessible responsive layouts', async ({
  page,
}) => {
  await mkdir(review, { recursive: true });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/commerce');
  await expect(page.getByRole('heading', { name: 'Artifacts in circulation.' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeEnabled();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${review}/desktop.png`, fullPage: true });
  expect((await page.request.get('/api/commerce/admin')).status()).toBe(401);
  expect(
    (
      await page.request.post('/api/commerce/cart', {
        data: { productId: 'field-notes', quantity: 1, revision: 0 },
      })
    ).status(),
  ).toBe(403);
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.getByRole('status')).toContainText('Added to your cart');
  await page.getByRole('link', { name: /Your cart/ }).click();
  await expect(page).toHaveURL(/view=cart/);
  const quantity = page.getByRole('textbox', { name: /Quantity for/ });
  await quantity.fill('2');
  await quantity.press('Tab');
  await expect(page.getByRole('status')).toContainText('Cart updated');
  await expect(quantity).toHaveValue('2');
  await page.getByRole('button', { name: 'Remove', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Item removed');
  await page.getByRole('button', { name: 'Undo remove' }).click();
  await expect(quantity).toHaveValue('2');
  await page.getByLabel('Full name').fill('Commerce QA');
  await page.getByLabel('Email address').fill('qa@example.com');
  await page.getByLabel('Delivery address').fill('123 Test Street, Demo City');
  await page.screenshot({ path: `${review}/checkout.png`, fullPage: true });
  await page.getByRole('button', { name: 'Submit order request' }).click();
  await expect(page.getByRole('heading', { name: 'Order request received' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Order request received' })).toBeVisible();
  await page.getByRole('link', { name: 'Workspace', exact: true }).click();
  await page.getByLabel('Operator access token').fill('demo');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Create product' }).click();
  await page.getByLabel('Title (required)', { exact: true }).fill('QA Edition');
  await expect(page.getByLabel('Product ID (required)')).toHaveValue('qa-edition');
  await page.getByLabel('Price (USD)', { exact: true }).fill('12.50');
  await page.getByLabel('Available stock').fill('6');
  await page
    .getByLabel('Description (required)')
    .fill('A browser test edition, created in isolated test state.');
  await page.getByRole('link', { name: 'Orders Requests & fulfillment' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Go back' }).click();
  await expect(page.getByLabel('Title (required)', { exact: true })).toHaveValue('QA Edition');
  await page.getByRole('button', { name: 'Save product' }).click();
  await expect(page.getByRole('status')).toContainText('Product saved');
  await page.getByRole('checkbox', { name: 'Select QA Edition', exact: true }).check();
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Selected products published');
  await page.getByRole('button', { name: 'Edit QA Edition', exact: true }).click();
  await page.getByLabel('Description (required)').fill('Recovered draft description.');
  page.once('dialog', (dialog) => dialog.accept());
  await page.reload();
  await page.getByRole('button', { name: 'Restore draft' }).click();
  await expect(page.getByLabel('Description (required)')).toHaveValue(
    'Recovered draft description.',
  );
  await page.getByRole('button', { name: 'Save product' }).click();
  await expect(page.getByRole('status')).toContainText('Product saved');
  await page.getByRole('searchbox', { name: 'Search products' }).fill('QA Edition');
  await expect(page.getByRole('button', { name: 'QA Edition', exact: true })).toBeVisible();
  await expect(page.locator('tbody tr')).toHaveCount(1);
  await expect(page.locator('tbody')).toContainText('$12.50');
  await page.getByRole('searchbox', { name: 'Search products' }).fill('');
  await expect(page.locator('tbody tr')).toHaveCount(4);
  await page.screenshot({ path: `${review}/workspace.png`, fullPage: true });
  let accessibility = await new AxeBuilder({ page })
    .include('.commerce-shell')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  await page.getByRole('link', { name: 'Orders Requests & fulfillment' }).click();
  await page.getByText('Commerce QA', { exact: true }).click();
  await page.getByRole('button', { name: 'Cancel & restock', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel & restock' }).click();
  await expect(page.getByRole('status')).toContainText('Inventory restored');
  await page.getByRole('link', { name: /Your cart/ }).click();
  await expect(page.getByRole('heading', { name: 'Order cancelled' })).toBeVisible();
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/commerce?view=catalog');
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeEnabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: `${review}/mobile-${width}.png`, fullPage: true });
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('status')).toContainText('Added to your cart');
    await page.getByRole('link', { name: /Your cart/ }).click();
    await expect(page.getByLabel('Full name')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: `${review}/checkout-${width}.png`, fullPage: true });
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
    await page.screenshot({ path: `${review}/workspace-${width}.png`, fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  await page.goto('/commerce?view=catalog');
  accessibility = await new AxeBuilder({ page })
    .include('.commerce-shell')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  expect(errors).toEqual([]);
});
test('existing routes survive the framework upgrade', async ({ page }) => {
  for (const route of [
    '/',
    '/about',
    '/manifesto',
    '/self-activate',
    '/cinematics',
    '/cinematics/watch/intro',
    '/broadcast?frame=portrait',
  ]) {
    const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);
    await expect(page.locator('body')).not.toBeEmpty();
  }
});

test('session recovery, cookie ownership, expired access and empty-page navigation', async ({
  page,
  context,
}) => {
  const session = await page.request.get('/api/commerce/session');
  expect(session.headers()['set-cookie']).toBeUndefined();
  const health = await page.request.get('/api/commerce/health');
  expect(health.headers()['set-cookie']).toBeUndefined();
  let unavailable = true;
  await page.route('**/api/commerce/session', async (route) => {
    if (unavailable)
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Session temporarily unavailable.' }),
      });
    else await route.continue();
  });
  await page.goto('/commerce?view=products');
  await expect(page.locator('main').getByRole('alert')).toContainText(
    'Session temporarily unavailable',
  );
  unavailable = false;
  await page.getByRole('button', { name: 'Refresh data' }).click();
  await page.getByLabel('Operator access token').fill('demo');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
  await context.clearCookies({ name: 'heav3ns_operator' });
  await page.getByRole('link', { name: /Orders Requests/ }).click();
  await expect(page.getByLabel('Operator access token')).toBeVisible();
  await page.getByRole('link', { name: 'Back to catalog' }).click();
  await expect(page.locator('#commerce-main')).toBeFocused();
  await page.goto('/commerce?view=products&page=100000');
  await page.getByLabel('Operator access token').fill('demo');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('button', { name: 'Back to first page' }).click();
  await expect(page).toHaveURL(/page=1/);
  await expect(page.getByRole('button', { name: /^Edit / }).first()).toBeVisible();
});

test('unfinished drafts survive reload and saves freeze editors until acknowledged', async ({
  page,
}) => {
  await page.goto('/commerce?view=products');
  await page.getByLabel('Operator access token').fill('demo');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('button', { name: 'Create product' }).click();
  await page.getByLabel('Title (required)', { exact: true }).fill('Unfinished price');
  await page.getByLabel('Price (USD)', { exact: true }).fill('12.');
  page.once('dialog', (dialog) => dialog.accept());
  await page.reload();
  await page.getByRole('button', { name: 'Restore draft' }).click();
  await expect(page.getByLabel('Price (USD)', { exact: true })).toHaveValue('12.');
  await page.getByLabel('Price (USD)', { exact: true }).fill('12.25');
  await page.getByLabel('Description (required)').fill('Draft recovery regression.');
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/api/commerce/admin/product', async (route) => {
    await gate;
    await route.continue();
  });
  await page.getByRole('button', { name: 'Save product' }).click();
  await expect(page.getByLabel('Title (required)', { exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Close editor' })).toBeDisabled();
  release();
  await expect(page.getByRole('status')).toContainText('Product saved');
  await page.getByRole('link', { name: 'Storefront Headline & introduction' }).click();
  const headline = page.getByLabel('Headline (required)');
  const original = await headline.inputValue();
  await headline.fill('Temporary change');
  await headline.fill(original);
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem('heav3ns:content-draft:v1')))
    .toBeNull();
  await headline.fill('Confirmed save');
  let failReads = false;
  await page.route('**/api/commerce/admin/content', async (route) => {
    const response = await route.fetch();
    failReads = true;
    await route.fulfill({ response });
  });
  await page.route('**/api/commerce/admin?**', async (route) => {
    if (failReads)
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Read unavailable' }),
      });
    else await route.continue();
  });
  await page.getByRole('button', { name: 'Publish content' }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Changes were saved');
  await expect(page.getByRole('button', { name: 'Publish content' })).toBeDisabled();
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem('heav3ns:content-draft:v1')))
    .toBeNull();
});
