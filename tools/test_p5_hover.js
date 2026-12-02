const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const rootDir = path.resolve(__dirname, '..');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--allow-file-access-from-files', '--disable-web-security']
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`file://${rootDir}/index.html`, { waitUntil: 'load' });
  await page.waitForTimeout(400);

  // Navigate 1 -> 4 -> 5 just like a real user clicking NO on Page 4
  await page.evaluate(() => window.goToPage(4));
  await page.waitForTimeout(800);
  await page.click('#page-4 [data-action="choose-no"]', { force: true });
  await page.waitForTimeout(900);

  // Hover over OKAY button on Page 5
  const okayBox = await page.locator('#page-5 #LBgYl725qd7hfLQ4').boundingBox();
  console.log('Page 5 OKAY box:', okayBox);
  await page.mouse.move(okayBox.x + okayBox.width / 2, okayBox.y + okayBox.height / 2);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(__dirname, 'p5_hover.png') });

  // Move mouse away (unhover)
  await page.mouse.move(50, 50);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(__dirname, 'p5_unhover.png') });

  await browser.close();
})();
