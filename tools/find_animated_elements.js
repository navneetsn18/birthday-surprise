const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage();
  
  for (const pageName of ['page-1', 'page-2', 'page-3', 'page-4', 'page-5', 'page-6']) {
    const url = pageName === 'page-1' 
      ? 'https://mrdoleysholey.my.canva.site/dahxdltegpy/' 
      : `https://mrdoleysholey.my.canva.site/dahxdltegpy/${pageName}`;
    
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const matches = await page.evaluate(() => {
      const selectors = ['.pvtt_Q', '.h2RpLA', '.XeAMIg', '.MMDrBw', '.tEhdig', '.CSoSRg', '.PSfAYQ', '.RKPA2g', '.d5ffdQ', '.animation-container'];
      const found = [];
      for (const sel of selectors) {
        const els = document.querySelectorAll(sel);
        for (const el of els) {
          found.push({
            selector: sel,
            tag: el.tagName,
            id: el.id,
            className: el.className,
            parentTag: el.parentElement ? el.parentElement.tagName : null,
            parentId: el.parentElement ? el.parentElement.id : null,
            outerHTML: el.outerHTML.slice(0, 200)
          });
        }
      }
      return found;
    });

    console.log(`=== ${pageName} matches === (${matches.length})`);
    for (const m of matches) {
      console.log(`  ${m.selector} -> <${m.tag} id="${m.id}" class="${m.className}"> inside <${m.parentTag} id="${m.parentId}">`);
    }
  }

  await browser.close();
})();

