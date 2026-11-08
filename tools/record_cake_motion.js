const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }
  });

  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2', { waitUntil: 'networkidle' });

  // Record bounding rect of the cake over 2 seconds (every 50ms)
  const rects = [];
  for (let i = 0; i < 40; i++) {
    const r = await page.evaluate(() => {
      const el = document.querySelector('a[href="#page-2"]');
      if (!el) return null;
      const b = el.getBoundingClientRect();
      const style = el.parentElement ? el.parentElement.getAttribute('style') : null;
      return { x: b.x, y: b.y, width: b.width, height: b.height, style };
    });
    rects.push({ t: i * 50, ...r });
    await page.waitForTimeout(50);
  }

  console.log('Rect samples:');
  for (let i = 0; i < rects.length; i += 4) {
    console.log(rects[i]);
  }

  await browser.close();
})();

