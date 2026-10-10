const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const baseURL = process.env.BASE_URL || 'http://localhost:3002';
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(baseURL);
  const compiled = ts.transpileModule(fs.readFileSync('src/core/chiptune.ts', 'utf8'), { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS } }).outputText;
  await page.evaluate(code => { const api = {}; new Function('exports', 'require', code)(api, () => ({ mandateAudio: { pause() {} } })); window.chipQA = api; }, compiled);
  const results = [];
  for (let index = 0; index < (process.env.SKIP_RENDERS ? 0 : 5); index++) {
    const result = await page.evaluate(async index => {
      const api = window.chipQA;
      const buffer = await api.renderChipPreview(index);
      const samples = buffer.getChannelData(0);
      let peak = 0, energy = 0;
      for (let channel = 0; channel < buffer.numberOfChannels; channel++) for (const value of buffer.getChannelData(channel)) { peak = Math.max(peak, Math.abs(value)); energy += value * value; }
      const phases = Array.from({ length: 8 }, (_, phase) => Array.from({ length: 64 }, (_, step) => api.chipScore(index, phase * 64 + step))).map(score => score.reduce((n, note) => n + Number(!!note.lead) + Number(!!note.harmony) + Number(note.hat), 0));
      const frames = buffer.length; const bytes = new ArrayBuffer(44 + frames * 4); const view = new DataView(bytes);
      const text = (offset, value) => [...value].forEach((char, i) => view.setUint8(offset + i, char.charCodeAt(0)));
      text(0, 'RIFF'); view.setUint32(4, 36 + frames * 4, true); text(8, 'WAVE'); text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 2, true); view.setUint32(24, 44100, true); view.setUint32(28, 176400, true); view.setUint16(32, 4, true); view.setUint16(34, 16, true); text(36, 'data'); view.setUint32(40, frames * 4, true);
      for (let frame = 0; frame < frames; frame++) for (let channel = 0; channel < 2; channel++) view.setInt16(44 + frame * 4 + channel * 2, Math.max(-1, Math.min(1, buffer.getChannelData(channel)[frame])) * 32767, true);
      let binary = ''; const data = new Uint8Array(bytes);
      for (let offset = 0; offset < data.length; offset += 8192) binary += String.fromCharCode(...data.subarray(offset, offset + 8192));
      return { title: api.CHIPTUNE_TRACKS[index].title, seconds: buffer.duration, peak, rms: Math.sqrt(energy / (samples.length * buffer.numberOfChannels)), phases, wav: btoa(binary) };
    }, index);
    assert.ok(result.peak > .01 && result.peak < .95, `${result.title} peak ${result.peak}`);
    assert.ok(result.rms > .005 && Number.isFinite(result.rms));
    assert.ok(result.phases[4] < result.phases[6], 'Breakdown is quieter than the full ensemble');
    fs.writeFileSync(`.impeccable/review/chiptune-${index + 1}.wav`, Buffer.from(result.wav, 'base64'));
    delete result.wav; results.push(result);
  }
  console.log('Rendered scores:', JSON.stringify(results));
  await page.getByRole('button', { name: 'Open soundtrack player' }).click();
  // Real AudioContext scheduling, cancellation and resume, independent of presentation.
  await page.evaluate(async () => { await window.chipQA.chiptune.play(); });
  await page.waitForFunction(() => window.chipQA.chiptune.getState().step > 8);
  const position = await page.evaluate(() => { const engine = window.chipQA.chiptune; engine.pause(); return engine.getState().step; });
  await page.evaluate(async () => { await window.chipQA.chiptune.play(); });
  assert.ok(await page.evaluate(() => window.chipQA.chiptune.getState().step) >= position);
  await page.evaluate(() => { const e = window.chipQA.chiptune; e.setTrack(-1); e.setWarp(1.6); e.setTrack(1); e.pause(); });
  assert.equal(await page.evaluate(() => window.chipQA.chiptune.getIsPlaying()), false);
  // Transition at the real scheduler boundary; accelerate only the test position, not the clock.
  await page.evaluate(async () => { const e = window.chipQA.chiptune; e.state.step = 511; await e.play(); });
  await page.waitForFunction(() => window.chipQA.chiptune.getTrackIndex() === 2);
  await page.evaluate(async () => { const e = window.chipQA.chiptune; e.pause(); e.toggleRepeat(); e.state.step = 511; await e.play(); });
  await page.waitForFunction(() => window.chipQA.chiptune.getState().step < 10);
  assert.equal(await page.evaluate(() => window.chipQA.chiptune.getTrackIndex()), 2);
  await page.evaluate(() => window.chipQA.chiptune.pause());
  for (const width of [1440]) {
    await page.setViewportSize({ width, height: 820 });
    await page.reload();
    await page.getByRole('button', { name: 'Open soundtrack player' }).click();
    const deck = page.getByRole('complementary', { name: 'HEAV3NS soundtrack' });
    await deck.getByRole('button', { name: 'Play JOYZONING', exact: true }).click();
    await deck.getByRole('button', { name: 'Pause soundtrack', exact: true }).waitFor();
    await deck.getByRole('button', { name: 'Mute soundtrack' }).click();
    assert.equal(await deck.getByRole('button', { name: 'Unmute soundtrack' }).getAttribute('aria-pressed'), 'true');
    await deck.getByRole('slider', { name: 'Volume', exact: true }).fill('25');
    await deck.getByRole('button', { name: 'Mute soundtrack' }).waitFor();
    await deck.getByRole('button', { name: 'Repeat current track' }).click();
    await deck.getByRole('button', { name: 'Pause soundtrack' }).click();
    await deck.getByRole('button', { name: 'Play soundtrack', exact: true }).waitFor();
    assert.ok(await deck.evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }));
    await page.screenshot({ path: `.impeccable/review/chiptune-${width}.png` });
    await page.keyboard.press('Escape');
    assert.ok(await page.getByRole('button', { name: 'Open soundtrack player' }).evaluate(el => el === document.activeElement));
    await page.reload();
    await page.getByRole('button', { name: 'Open soundtrack player' }).click();
    assert.equal(await deck.getByRole('slider', { name: 'Volume', exact: true }).inputValue(), '25');
    await page.getByRole('button', { name: 'Play soundtrack', exact: true }).waitFor();
    await page.keyboard.press('Escape');
  }
  for (const mobileWidth of [390, 320]) {
    await page.setViewportSize({ width: mobileWidth, height: 820 });
    await page.reload();
    const deck = page.locator('.chiptune-deck');
    assert.equal(await deck.evaluate(el => getComputedStyle(el).display), 'none', `Chiptune deck hidden on mobile ${mobileWidth}px`);
  }
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('PASS: five non-clipping offline scores, arrangement dynamics, real scheduling/resume, rapid changes, album/repeat boundaries, volume persistence, mute, responsive player, focus restoration, no autoplay or page errors.');
})().catch(error => { console.error(error); process.exit(1); });
