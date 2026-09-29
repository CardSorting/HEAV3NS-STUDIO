/* Browser contract checks: run against `npm run start` with PLAYWRIGHT_MODULE set to an installed Playwright module. */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.__players = [];
    window.YT = { Player: class {
      constructor(target, options) {
        this.options = options; this.seconds = options.playerVars.start; this.duration = 120;
        this.frame = document.createElement('iframe'); target.replaceWith(this.frame);
        window.__players.push(this);
        setTimeout(() => { options.events.onReady({ target: this }); options.events.onStateChange({ data: 1 }); }, 10);
      }
      getCurrentTime() { return this.seconds; } getDuration() { return this.duration; }
      getPlayerState() { return 1; } getIframe() { return this.frame; }
      seekTo(value) { this.seconds = value; } playVideo() { this.options.events.onStateChange({ data: 1 }); }
      destroy() { this.frame.remove(); }
    } };
  });
  await page.goto('http://localhost:3000/cinematics');
  await page.getByRole('link', { name: 'Play the intro', exact: true }).click();
  await page.waitForURL('**/cinematics/watch/intro');
  const ready = async () => { const play = page.locator('.watch-play'); if (await play.count()) await play.click({position: {x: 12, y: 12}}); await page.locator('iframe[title]').waitFor(); };
  await page.getByRole('button', { name: 'Start over', exact: true }).click();
  await ready();
  assert.equal(await page.evaluate(() => window.__players.at(-1).options.playerVars.start), 0);
  assert.equal(await page.locator('dialog').count(), 0);
  await page.evaluate(() => { const p = window.__players.at(-1); p.seconds = 37; p.options.events.onStateChange({ data: 2 }); });
  await page.reload(); await ready();
  assert.equal(await page.evaluate(() => window.__players.at(-1).options.playerVars.start), 37);
  await page.getByRole('button', { name: 'Start over', exact: true }).click();
  assert.equal(await page.evaluate(() => window.__players.at(-1).seconds), 0);
  const standardWidth = await page.locator('.cinema-player__screen').evaluate(el => el.clientWidth);
  await page.getByRole('button', { name: 'Theater mode', exact: true }).click();
  assert.ok(await page.locator('.cinema-player__screen').evaluate(el => el.clientWidth) > standardWidth + 100);
  await page.getByText('Playback shortcuts', { exact: true }).click();
  await page.getByText('Back / forward 10 seconds', { exact: true }).waitFor();
  assert.equal(await page.getByRole('button', { name: 'Standard view' }).getAttribute('aria-pressed'), 'true');
  await page.screenshot({ path: '.impeccable/review/watch-theater.png', fullPage: true });
  await page.evaluate(() => { const p = window.__players.at(-1); p.seconds = 120; p.options.events.onStateChange({ data: 0 }); });
  await page.getByText('Episode complete. Continue with the next episode below.').waitFor();
  await page.getByRole('link', { name: 'The Emergence The founder’s story Play next episode' }).waitFor();
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.locator('.watch-end').evaluate(el => el.scrollHeight <= el.clientHeight), 'End screen fits');
    if (width === 390) await page.screenshot({ path: '.impeccable/review/watch-complete-mobile.png', fullPage: true });
  }
  await page.getByRole('button', { name: 'Watch again', exact: true }).click();
  assert.equal(await page.evaluate(() => window.__players.at(-1).seconds), 0);
  await page.getByRole('link', { name: 'Next episode → The Emergence' }).click();
  await page.waitForURL('**/watch/founders-story'); await ready();
  assert.equal(await page.evaluate(() => window.__players.at(-1).options.videoId), 'QodPtKa62KQ');
  await page.goBack(); await page.waitForURL('**/watch/intro'); await ready();
  await page.goForward(); await page.waitForURL('**/watch/founders-story'); await ready();
  await page.evaluate(() => { const p = window.__players.at(-1); p.seconds = 48; p.options.events.onStateChange({ data: 2 }); p.options.events.onError(); });
  await page.getByRole('heading', { name: 'This film couldn’t load here.' }).waitFor();
  await page.getByRole('button', { name: 'Try again', exact: true }).click(); await ready();
  assert.equal(await page.evaluate(() => window.__players.at(-1).options.playerVars.start), 48);
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy episode link' }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'http://localhost:3000/cinematics/watch/founders-story');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}: ${await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1).map(el => el.className).join(', '))}`);
    if (width < 901) assert.ok(await page.locator('.watch-stage').evaluate(el => el.getBoundingClientRect().top) < await page.locator('.watch-rail').evaluate(el => el.getBoundingClientRect().top));
  }
  await page.goto('http://localhost:3000/cinematics#founders-story');
  await page.waitForURL('**/watch/founders-story'); await ready();
  await page.addInitScript(() => localStorage.setItem('heav3ns.cinematics.progress.v1', '{broken'));
  await page.reload(); await ready();
  assert.equal(await page.evaluate(() => window.__players.at(-1).options.playerVars.start), 0);
  const response = await page.goto('http://localhost:3000/cinematics/watch/missing');
  assert.equal(response.status(), 404);
  assert.deepEqual(errors, []);
  const live = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await live.goto('http://localhost:3000/cinematics/watch/intro');
  await live.getByRole('button', { name: 'Play GALX EMERGES', exact: true }).click();
  await live.waitForFunction(() => {
    const restart = [...document.querySelectorAll('button')].find(button => button.textContent === 'Start over');
    return restart && !restart.disabled;
  }, null, { timeout: 25000 });
  assert.equal(await live.locator('iframe[title="GALX EMERGES — The intro"]').count(), 1);
  console.log('PASS: real YouTube iframe ready after explicit play. Audio/video rendering still depends on browser and network.');
  await browser.close();
  console.log('PASS: dedicated routes, no modal, reload/resume, restart, theater mode, completion, episode navigation, Back/Forward, retry, sharing, legacy links, invalid routes, corrupt storage and responsive layout. YouTube API mocked.');
})().catch(error => { console.error(error); process.exit(1); });
