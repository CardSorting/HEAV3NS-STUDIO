const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
 const browser = await chromium.launch({headless:true, channel: 'chrome'});
 const page = await browser.newPage();
 for (const [name,width,height] of [['desktop',1440,1000],['mobile',390,844]]) {
  await page.setViewportSize({width,height});
  await page.goto('http://localhost:3000/cinematics/watch/intro');
  await page.locator('.watch-play').waitFor();
  await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));});
  console.log(name, await page.locator('.cinema-player').innerText());
  await page.screenshot({path:`.impeccable/review/watch-${name}.png`,fullPage:true});
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
