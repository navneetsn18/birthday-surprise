const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage();
  
  // Intercept scripts
  const scripts = [];
  page.on('response', async res => {
    const url = res.url();
    if (url.endsWith('.js') || url.includes('/_next/') || url.includes('canva.site') || url.includes('canva-core')) {
      try {
        const text = await res.text();
        scripts.push({ url, size: text.length, text });
      } catch (e) {}
    }
  });

  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/', { waitUntil: 'networkidle' });
  console.log(`Loaded ${scripts.length} scripts.`);

  // Search for transition names or animation names in scripts
  const keywords = ['Dissolve', 'Slide', 'Push', 'Wipe', 'Flow', 'Rise', 'Pan', 'Breathe', 'Pop', 'Tumble', 'typewriter', 'pageTransition'];
  for (const s of scripts) {
    const matches = [];
    for (const kw of keywords) {
      if (s.text.includes(kw)) {
        matches.push(kw);
      }
    }
    if (matches.length > 0) {
      console.log(`Script ${s.url.slice(-50)} matched: ${matches.join(', ')}`);
    }
  }

  // Also check window.__CANVA__ or similar globals
  const globals = await page.evaluate(() => {
    const keys = Object.keys(window).filter(k => k.toLowerCase().includes('canva') || k.toLowerCase().includes('presentation') || k.toLowerCase().includes('bootstrap') || k.toLowerCase().includes('page'));
    return keys;
  });
  console.log('Relevant window globals:', globals);

  await browser.close();
})();

