const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const baseURL = process.env.BASE_URL || 'http://localhost:3002';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${baseURL}/manifesto`);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.locator('.masthead').evaluate(el => [...el.querySelectorAll('a, button')].filter(node => node.getClientRects().length).every(node => node.getBoundingClientRect().right <= innerWidth)), 'Header controls fit');
    if (width < 760) {
      await page.getByRole('button', { name: 'Choose manifesto chapter' }).click();
      await page.locator('.chapter-dropdown-item').last().click();
    }
    for (const id of ['chapter-01-lab', 'chapter-09-utah', 'chapter-11-mandate']) {
      await page.locator(`#${id} .manifesto-doctrine-prose`).first().scrollIntoViewIfNeeded();
      await page.waitForFunction(id => document.getElementById(id).classList.contains('is-revealed'), id);
      const prose = page.locator(`#${id} .manifesto-doctrine-prose`).first();
      assert.ok(await prose.evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), `Prose fits ${id} at ${width}`);
      await page.screenshot({ path: `.impeccable/review/doctrine-${id}-${width}.png` });
    }
    const ending = page.locator('#chapter-11-mandate');
    assert.match(await ending.innerText(), /call for the delegation of responsibility/);
    assert.equal(await page.getByRole('button', { name: /STAMP TO ENDORSE/ }).count(), 0);
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'COPY THE MANDATE', exact: true }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(copied, /BILLIONS\. MUST\. COMPUTE\./);
    assert.match(copied, /self-activate/);
    await page.getByRole('link', { name: 'NAME MY FIRST ACT' }).click();
    await page.waitForURL('**/self-activate#activation-note');
    await page.getByRole('heading', { name: 'Give your vow a first act.' }).waitFor();
  }
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('PASS: doctrine readable at desktop/mobile, chapter rendering, real clipboard content, actionable pact link, no page errors.');
})().catch(error => { console.error(error); process.exit(1); });
