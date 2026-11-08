const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');
const https = require('https');

const pages = [
  { name: 'page-1', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/' },
  { name: 'page-2', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2' },
  { name: 'page-3', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-3' },
  { name: 'page-4', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-4' },
  { name: 'page-5', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-5' },
  { name: 'page-6', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-6' },
  { name: 'page-7', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-7' },
  { name: 'page-8', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-8' },
  { name: 'page-9', url: 'https://mrdoleysholey.my.canva.site/dahxdltegpy/page-9' },
];

(async () => {
  console.log('Launching Chrome...');
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();

  const assetUrls = new Set();
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('_assets/') || url.includes('.png') || url.includes('.jpg') || url.includes('.webp') || url.includes('.svg') || url.includes('.mp3') || url.includes('.mp4')) {
      assetUrls.add(url);
    }
  });

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    console.log(`Navigating to ${p.name} (${p.url})...`);
    try {
      await page.goto(p.url, { waitUntil: 'networkidle', timeout: 30000 });
      // wait a bit for any entry animations
      await page.waitForTimeout(2500);

      const screenshotPath = path.join(__dirname, 'screenshots', `${p.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`Saved screenshot ${screenshotPath}`);

      const html = await page.content();
      fs.writeFileSync(path.join(__dirname, 'rendered_dom', `${p.name}.html`), html);
    } catch (err) {
      console.error(`Error on ${p.name}:`, err.message);
    }
  }

  fs.writeFileSync(path.join(__dirname, 'discovered_assets.json'), JSON.stringify([...assetUrls], null, 2));
  console.log(`Saved ${assetUrls.size} discovered assets.`);

  await browser.close();
  console.log('Done!');
})();
