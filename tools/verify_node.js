
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }
  });

  const failedRequests = [];
  page.on('requestfailed', request => {
    failedRequests.push({ url: request.url(), error: request.failure().errorText });
  });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  fs.mkdirSync('verified_screenshots', { recursive: true });

  for (let p = 1; p <= 9; p++) {
    console.log(`Checking page ${p}...`);
    await page.goto(`http://localhost:8080/index.html#page-${p}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `verified_screenshots/page_${p}.png` });
  }

  console.log(`Total Failed Requests: ${failedRequests.length}`);
  if (failedRequests.length > 0) {
    console.log('Sample failed requests:', failedRequests.slice(0, 5));
  }
  console.log(`Total Console Errors: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    console.log('Console errors:', consoleErrors);
  }

  await browser.close();
  console.log('Verification finished successfully!');
})();
