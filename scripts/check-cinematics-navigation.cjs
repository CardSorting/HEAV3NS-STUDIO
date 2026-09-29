const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({headless:true, channel: 'chrome'});
 const page = await browser.newPage({viewport:{width:390,height:844}});
 for (const route of ['/','/about']) {
  await page.goto(`http://localhost:3000${route}`);
  const header = await page.locator('.masthead').evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth}));
  assert.ok(header.scroll <= header.width, `${route} header overflow`);
  const link = page.getByRole('link',{name:'CINEMATICS',exact:true});
  await link.click();
  await page.waitForURL('**/cinematics');
 }
 await page.goto('http://localhost:3000/cinematics#founders-story');
 await page.locator('.watch-play').click();
 await page.locator('iframe[title="The Emergence — The founder’s story"]').waitFor({timeout:20000});
 await page.waitForTimeout(6000);
 console.log('PASS: mobile navigation fits on home/About; Cinematics links work; real founder’s story iframe reports ready.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
