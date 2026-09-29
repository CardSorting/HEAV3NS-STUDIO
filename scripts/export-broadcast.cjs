/** Capture the native score at exact frame times. Requires Playwright, Chrome and ffmpeg. */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { spawn } = require('node:child_process');
const { mkdir } = require('node:fs/promises');
const { resolve, dirname } = require('node:path');
const { once } = require('node:events');

async function main() {
  const args = process.argv.slice(2);
  const portrait = args.includes('--portrait');
  const unmarked = args.includes('--unmarked');
  const outputFlag = args.indexOf('--output');
  if (outputFlag >= 0 && !args[outputFlag + 1]) throw new Error('--output requires an MP4 path.');
  const output = resolve(outputFlag < 0
    ? `artifacts/heav3ns-horizon-${portrait ? 'portrait' : 'landscape'}${unmarked ? '-unmarked' : ''}.mp4`
    : args[outputFlag + 1]);
  if (!output.endsWith('.mp4')) throw new Error('Output must end in .mp4.');
  await mkdir(dirname(output), { recursive: true });
  const viewport = portrait ? { width: 720, height: 1280 } : { width: 1280, height: 720 };
  const url = new URL('/broadcast', process.env.BASE_URL || 'http://127.0.0.1:3000');
  url.searchParams.set('capture', '1');
  if (portrait) url.searchParams.set('frame', 'portrait');
  if (unmarked) url.searchParams.set('brand', '0');
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  let encoder;
  try {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    await page.goto(url.href);
    await page.locator('[data-sequence-ready=true]').waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, image => image.decode()));
      document.getAnimations().forEach(animation => animation.pause());
    });
    encoder = spawn('ffmpeg', ['-n', '-loglevel', 'error', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', '30',
      '-i', 'pipe:0', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', output],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = once(encoder, 'close');
    let encoderError;
    encoder.on('error', error => { encoderError = error; });
    encoder.stdin.on('error', error => { encoderError = error; });
    for (let frame = 0; frame < 240; frame++) {
      if (encoderError) throw encoderError;
      if (encoder.exitCode !== null) throw new Error(`ffmpeg stopped with code ${encoder.exitCode}. The output may already exist.`);
      await page.evaluate(time => {
        document.querySelector('.h3-sequence').getAnimations({ subtree: true }).forEach(animation => {
          animation.pause();
          animation.currentTime = time;
        });
      }, frame / 30 * 1000);
      const buffer = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!encoder.stdin.write(buffer)) await once(encoder.stdin, 'drain');
      if (frame % 60 === 0) console.log(`Captured ${frame / 30}s / 8s`);
    }
    encoder.stdin.end();
    const [code] = await closed;
    if (code !== 0) throw new Error(`ffmpeg exited with ${code}.`);
    console.log(`Exported ${output} (${viewport.width} × ${viewport.height}, 30 fps, 8 seconds)`);
  } finally {
    if (encoder && encoder.exitCode === null) encoder.kill();
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
