const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }
  });

  console.log('Navigating to live Canva site...');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Take screenshot 0
  await page.screenshot({ path: 'live_nav_0ms.png' });

  // Click the main link
  const link = await page.$('a[href*="page-1"], a[href*="page-2"]');
  console.log('Found link:', await link.evaluate(el => el.outerHTML));

  // We want to capture screenshots every 50ms for 1 second after click to see the transition!
  console.log('Clicking and capturing transition frames...');
  await link.click();

  for (let i = 1; i <= 10; i++) {
    await page.waitForTimeout(100);
    await page.screenshot({ path: `live_nav_${i * 100}ms.png` });
  }

  console.log('Final URL:', page.url());
  await browser.close();
})();

