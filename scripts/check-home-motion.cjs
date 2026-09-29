const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const strict = require('node:assert/strict');
const failures = [];
const assert = Object.fromEntries(['ok', 'equal', 'deepEqual'].map(method => [method, (...args) => {
  try { strict[method](...args); } catch (error) { failures.push(error.message); }
}]));
const { mkdir } = require('node:fs/promises');
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const review = '.impeccable/review/motion';

async function sequenceTime(page) {
  return page.locator('.h3-progress__fill').evaluate(element => Number(element.getAnimations()[0]?.currentTime));
}
async function seek(page, time) {
  await page.locator('.h3-sequence').evaluate((element, value) => {
    element.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = value; });
  }, time);
}
async function ready(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode().catch(() => {})));
  });
}

(async () => {
  await mkdir(review, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const errors = [];
  try {
    for (const [width, height, motion] of [[1440, 900, 'no-preference'], [390, 844, 'no-preference'], [320, 740, 'reduce'], [768, 1024, 'no-preference']]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: motion });
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(baseURL);
      await ready(page);
      const root = page.locator('.h3-sequence');
      if (motion !== 'reduce') {
        await page.locator('[data-sequence-ready=true]').waitFor();
        await seek(page, 7200);
      }
      assert.ok(await page.getByRole('heading', { name: 'HEAV3NS', exact: true }).isVisible(), 'Semantic title is visible');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px document has no horizontal overflow`);
      assert.ok(await page.locator('.home-masthead').evaluate(element => element.scrollWidth <= element.clientWidth), 'Header fits');
      assert.ok(await root.evaluate(element => element.scrollWidth <= element.clientWidth + 1), 'Broadcast typography fits');
      console.log('LAYOUT', width, await root.evaluate(element => ({ width: element.clientWidth, scroll: element.scrollWidth, height: element.clientHeight,
        title: { width: element.querySelector('h1').clientWidth, scroll: element.querySelector('h1').scrollWidth, font: getComputedStyle(element.querySelector('h1')).fontSize },
        photo: element.querySelector('.h3-landscape__window').getBoundingClientRect().toJSON() })));
      for (const name of ['CINEMATICS', 'MANIFESTO', 'SELF-ACTIVATE', /UTAH/]) {
        const bounds = await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name }).boundingBox();
        assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width, `Navigation ${name} stays in view`);
      }
      await page.screenshot({ path: `${review}/home-${width}.png` });
      await page.locator('#return').screenshot({ path: `${review}/home-complete-${width}.png` });
      if (motion === 'reduce') {
        assert.equal(await root.evaluate(element => element.getAnimations({ subtree: true }).length), 0, 'Reduced motion has a composed still frame');
        assert.equal(await page.locator('.h3-shutter--top').evaluate(element => getComputedStyle(element).transform), 'matrix(1, 0, 0, 0, 0, 0)');
      }
      if (width === 1440) {
        await page.getByRole('button', { name: 'Replay opening sequence' }).click();
        await page.waitForTimeout(1100);
        const running = await sequenceTime(page);
        assert.ok(running > 600 && running < 2500, 'Replay restarts the score');
        await page.getByRole('button', { name: 'Pause motion', exact: true }).click();
        await page.waitForTimeout(100);
        const paused = await sequenceTime(page);
        await page.waitForTimeout(250);
        assert.ok(Math.abs(await sequenceTime(page) - paused) < 1, 'Pause freezes the native clock');
        await page.getByRole('button', { name: 'Resume motion', exact: true }).click();
        await page.waitForTimeout(200);
        assert.ok(await sequenceTime(page) > paused, 'Resume continues the clock');
        await page.locator('#objects').evaluate(element => element.scrollIntoView({ behavior: 'instant' }));
        await page.waitForTimeout(200);
        const offscreen = await sequenceTime(page);
        await page.waitForTimeout(200);
        assert.ok(Math.abs(await sequenceTime(page) - offscreen) < 1, 'Offscreen sequence suspends');
        await page.locator('.obj-tab').nth(1).click();
        assert.equal(await page.locator('.obj-tab').nth(1).getAttribute('aria-pressed'), 'true');
        await page.locator('.objects__display-case').screenshot({ path: `${review}/material-index.png` });
        await page.getByRole('button', { name: 'Return to HEAV3NS title' }).click();
        await page.waitForTimeout(900);
        await page.getByRole('button', { name: 'Pause motion', exact: true }).click();
        await page.reload();
        await ready(page);
        await page.getByRole('button', { name: 'Resume motion', exact: true }).waitFor();
        await page.locator('[data-sequence-ready=true]').waitFor();
        assert.ok(await sequenceTime(page) >= 7200, 'Persisted pause starts on the readable final frame');
      }
      if (width === 390) {
        await page.getByRole('button', { name: 'EXPLORE THE LAB' }).click();
        await page.waitForTimeout(900);
        assert.equal(new URL(page.url()).hash, '#joyzoning');
        await page.getByRole('combobox', { name: 'Jump to a composition' }).selectOption('objects');
        await page.waitForTimeout(900);
        assert.equal(new URL(page.url()).hash, '#objects');
        await page.getByRole('button', { name: 'Open soundtrack player' }).click();
        await page.getByRole('button', { name: 'Minimize soundtrack player' }).waitFor();
        await page.keyboard.press('Escape');
        assert.ok(await page.getByRole('button', { name: 'Open soundtrack player' }).evaluate(element => element === document.activeElement));
      }
      console.log(`PASS: ${width} × ${height}, ${motion}`);
      await page.close();
    }
    for (const [frame, viewport] of [['landscape', { width: 1280, height: 720 }], ['portrait', { width: 720, height: 1280 }]]) {
      const page = await browser.newPage({ viewport });
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${baseURL}/broadcast?frame=${frame}&capture=1`);
      await page.locator('[data-sequence-ready=true]').waitFor();
      await ready(page);
      for (const time of frame === 'landscape' ? [0, 1100, 2500, 3600, 7200] : [7200]) {
        await seek(page, time);
        await page.screenshot({ path: `${review}/broadcast-${frame}-${time}.png` });
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight), 'Capture frame fits the viewport');
      await page.close();
    }
    const staticPage = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    await staticPage.goto(baseURL);
    assert.ok(await staticPage.getByRole('heading', { name: 'HEAV3NS', exact: true }).isVisible(), 'Content survives without JavaScript');
    assert.equal(await staticPage.locator('.h3-landscape__image').evaluate(element => getComputedStyle(element).opacity), '1');
    await staticPage.close();
    assert.deepEqual(errors, [], 'No browser exceptions');
    strict.deepEqual(failures, [], 'All motion and responsive checks pass');
    console.log('PASS: pause, replay, persisted still frame, offscreen suspension, reduced motion, responsive navigation, soundtrack, artifact selection, film frames, SSR fallback.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
