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
  await page.waitForTimeout(500);

  const cakeInfo = await page.evaluate(() => {
    // Find the element with id containing LBX6vmbKvHWHhfj2 or img with MAHXD0-rbZk / 09a443278b31bd865cae4542ae22295b
    const cakeImg = document.querySelector('img[src*="09a443278b31bd865cae4542ae22295b"]');
    if (!cakeImg) return { error: 'cakeImg not found' };

    let el = cakeImg;
    const hierarchy = [];
    while (el && el !== document.body) {
      hierarchy.push({
        tag: el.tagName,
        id: el.id,
        className: el.className,
        style: el.getAttribute('style'),
        animations: (el.getAnimations ? el.getAnimations() : []).map(a => ({
          name: a.animationName || 'unknown',
          playState: a.playState,
          duration: a.effect ? a.effect.getTiming().duration : null,
          keyframes: a.effect && a.effect.getKeyframes ? a.effect.getKeyframes() : null,
        }))
      });
      el = el.parentElement;
    }

    return { hierarchy };
  });

  console.log('Cake element hierarchy on live Canva:');
  console.log(JSON.stringify(cakeInfo, null, 2));

  await browser.close();
})();

