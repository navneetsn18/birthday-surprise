const fs = require('fs');
const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const rootDir = path.resolve(__dirname, '..');

(async () => {
  try {
    const browser = await playwright.chromium.launch({
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      headless: true,
      args: ['--allow-file-access-from-files', '--disable-web-security']
    });
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

    console.log('Loading Page 1 via file:// with allow-file-access-from-files...');
    await page.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page1.png') });

    console.log('Navigating to Page 7...');
    await page.evaluate(() => window.goToPage(7));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page7.png') });

    console.log('Navigating to Page 8...');
    await page.evaluate(() => window.goToPage(8));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page8.png') });

    console.log('Navigating to Page 9...');
    await page.evaluate(() => window.goToPage(9));
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page9.png') });

    console.log('Done screenshots! Closing browser.');
    await browser.close();
  } catch (err) {
    console.error('Test error:', err);
  }
})();

