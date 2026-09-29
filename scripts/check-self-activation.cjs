const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const baseURL = process.env.BASE_URL || 'http://localhost:3000';
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [width, motion] of [[1440, 'no-preference'], [390, 'no-preference'], [320, 'reduce']]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: motion });
    await page.goto(`${baseURL}/self-activate`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `.impeccable/review/activation-${width}.png`, fullPage: true });
    const nav = page.getByRole('navigation', { name: 'On this page' });
    await nav.getByRole('link', { name: 'The pact', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('a[href="#activation-practice"][aria-current="location"]'));
    await page.waitForFunction(() => Math.abs(document.querySelector('#activation-practice').getBoundingClientRect().top - 126) < 3);
    assert.ok(await nav.evaluate(el => Math.abs(el.getBoundingClientRect().top - 54) < 2), 'Navigation remains visible');
    await nav.getByRole('link', { name: 'Your vow' }).click();
    await page.getByRole('radio', { name: 'Gather Bring people together' }).check();
    await page.getByLabel('What will your first act be?').fill('A working prototype');
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'COPY MY PACT' }).click();
    await page.getByRole('button', { name: 'COPIED' }).waitFor();
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /A working prototype/);
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /MY CALLING: GATHER/);
    await page.getByLabel('Who will you invite?').fill('A collaborator');
    await page.getByRole('button', { name: 'COPY MY PACT' }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No horizontal overflow');
    if (motion === 'reduce') {
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
      assert.equal(await page.evaluate(() => document.querySelector('.activation-hero__image-wrap').getAnimations().length), 0);
    }
    await page.screenshot({ path: `.impeccable/review/activation-note-${width}.png` });
  }
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.goto(`${baseURL}/self-activate`);
  assert.ok(await staticPage.getByRole('heading', { name: 'A pact beneath the same sky.' }).isVisible());
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('PASS: desktop/mobile, section navigation, sticky position, copy feedback, reduced motion, visible content without JavaScript, no overflow or page errors.');
})().catch(error => { console.error(error); process.exit(1); });
