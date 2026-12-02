const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const rootDir = path.resolve(__dirname, '..');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--allow-file-access-from-files', '--disable-web-security']
  });

  // 1. Desktop 1440x900
  const dPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await dPage.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
  await dPage.waitForTimeout(500);

  for (const p of [7, 8, 9]) {
    await dPage.evaluate((num) => window.goToPage(num), p);
    await dPage.waitForTimeout(2200);
    await dPage.screenshot({ path: path.join(__dirname, `debug_desktop_p${p}.png`) });
    const info = await dPage.evaluate((num) => {
      const pageEl = document.getElementById(`page-${num}`);
      const tw = pageEl.querySelector('.custom-typewriter-box');
      const rect = tw ? tw.getBoundingClientRect() : null;
      const scrollInfo = tw ? { scrollH: tw.scrollHeight, clientH: tw.clientHeight, textLen: tw.textContent.length } : null;
      const origHidden = Array.from(pageEl.querySelectorAll('p, .a_GcMg')).filter(el => getComputedStyle(el).visibility !== 'hidden').map(el => ({ tag: el.tagName, text: el.textContent.slice(0, 40) }));
      return { rect, scrollInfo, visibleOrigCount: origHidden.length, visibleOrigSample: origHidden.slice(0, 5) };
    }, p);
    console.log(`DESKTOP Page ${p}:`, JSON.stringify(info));
  }

  // 2. Mobile 390x844
  const mPage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mPage.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
  await mPage.waitForTimeout(500);

  for (const p of [7, 8, 9]) {
    await mPage.evaluate((num) => window.goToPage(num), p);
    await mPage.waitForTimeout(1800);
    await mPage.screenshot({ path: path.join(__dirname, `debug_mobile_p${p}_left.png`) });
    await mPage.click('#mobile-spread-toggle .spread-tab[data-half="1"]');
    await mPage.waitForTimeout(600);
    await mPage.screenshot({ path: path.join(__dirname, `debug_mobile_p${p}_right.png`) });
  }

  await browser.close();
})();
