const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const rootDir = path.resolve(__dirname, '..');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--allow-file-access-from-files', '--disable-web-security']
  });

  // 1. Mobile Portrait (390x844)
  const mPage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mErrors = [];
  const mFailed = [];
  mPage.on('console', msg => { if (msg.type() === 'error') mErrors.push(msg.text()); });
  mPage.on('pageerror', err => mErrors.push(err.message));
  mPage.on('requestfailed', req => mFailed.push(req.url()));

  await mPage.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
  await mPage.waitForTimeout(800);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p1_left.png') });

  // Switch to Right Page on Page 1
  await mPage.click('#mobile-spread-toggle .spread-tab[data-half="1"]');
  await mPage.waitForTimeout(600);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p1_right.png') });

  // Page 2
  await mPage.click('#mobile-action-dock .mobile-btn-primary');
  await mPage.waitForTimeout(900);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p2.png') });

  // Page 6
  await mPage.evaluate(() => window.goToPage(6));
  await mPage.waitForTimeout(900);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p6.png') });

  // Page 7
  await mPage.evaluate(() => window.goToPage(7));
  await mPage.waitForTimeout(1200);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p7.png') });

  // Page 9
  await mPage.evaluate(() => window.goToPage(9));
  await mPage.waitForTimeout(1200);
  await mPage.screenshot({ path: path.join(__dirname, 'mobile_after_p9.png') });

  const mMetrics = await mPage.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const btns = Array.from(document.querySelectorAll('#mobile-action-dock .mobile-btn, #btn-sound-toggle'));
    const minHeight = Math.min(...btns.map(b => b.getBoundingClientRect().height));
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      minButtonHeight: minHeight,
      isMobileClass: document.body.classList.contains('mobile-portrait')
    };
  });

  console.log('MOBILE 390x844 metrics:', mMetrics);
  console.log('MOBILE console errors:', mErrors);
  console.log('MOBILE failed requests:', mFailed);

  // 2. Desktop (1440x900)
  const dPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const dErrors = [];
  const dFailed = [];
  dPage.on('console', msg => { if (msg.type() === 'error') dErrors.push(msg.text()); });
  dPage.on('pageerror', err => dErrors.push(err.message));
  dPage.on('requestfailed', req => dFailed.push(req.url()));

  await dPage.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
  await dPage.waitForTimeout(800);
  await dPage.screenshot({ path: path.join(__dirname, 'desktop_after_p1.png') });

  console.log('DESKTOP console errors:', dErrors);
  console.log('DESKTOP failed requests:', dFailed);

  await browser.close();
})();
