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

  console.log('Finding cake clickable link on Page 2...');
  // Find all links on Page 2
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map(a => ({
      href: a.getAttribute('href'),
      className: a.className,
      rect: a.getBoundingClientRect(),
      innerHTML: a.innerHTML.slice(0, 100),
      parentTag: a.parentElement ? a.parentElement.tagName : '',
      parentId: a.parentElement ? a.parentElement.id : '',
    }));
  });
  console.log('Links on Page 2:', JSON.stringify(links, null, 2));

  // Click the cake link
  const cakeLink = await page.$('a[href="#page-2"]');
  if (cakeLink) {
    console.log('Clicking cake link...');
    await cakeLink.click();
    await page.waitForTimeout(1000);
    console.log('New URL after clicking cake:', page.url());
  }

  await browser.close();
})();

