const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage();
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2', { waitUntil: 'networkidle' });

  const cssDetails = await page.evaluate(() => {
    const results = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.type === CSSRule.KEYFRAMES_RULE) {
            results.push({
              name: rule.name,
              cssText: rule.cssText
            });
          }
        }
      } catch (e) {}
    }
    return results;
  });

  console.log('Keyframes in Canva:');
  for (const kf of cssDetails) {
    console.log('---', kf.name, '---');
    console.log(kf.cssText);
  }

  // Also check all classes that use animation
  const animClasses = await page.evaluate(() => {
    const results = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.style && rule.style.animation) {
            results.push({
              selector: rule.selectorText,
              animation: rule.style.animation
            });
          }
        }
      } catch (e) {}
    }
    return results;
  });

  console.log('\nAnimation rules in Canva:');
  console.log(JSON.stringify(animClasses, null, 2));

  await browser.close();
})();

