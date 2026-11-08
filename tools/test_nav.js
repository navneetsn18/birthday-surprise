const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  
  await page.goto('http://localhost:8080/index.html');
  await page.waitForTimeout(500);
  
  let p1Active = await page.$eval('#page-1', el => el.classList.contains('active'));
  let p2Active = await page.$eval('#page-2', el => el.classList.contains('active'));
  console.log('Initially:', { p1Active, p2Active });

  console.log('Calling goToPage(2)...');
  await page.evaluate(() => window.goToPage(2));
  await page.waitForTimeout(500);

  p1Active = await page.$eval('#page-1', el => el.classList.contains('active'));
  p2Active = await page.$eval('#page-2', el => el.classList.contains('active'));
  console.log('After goToPage(2):', { p1Active, p2Active });

  await page.screenshot({ path: 'test_page_2.png' });
  await browser.close();
})();
