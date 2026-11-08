const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }
  });

  console.log('--- Page 2 element motion ---');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2', { waitUntil: 'domcontentloaded' });

  // Record style mutations for 2 seconds
  const mutations = await page.evaluate(async () => {
    const list = [];
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.attributeName === 'style') {
          list.push({
            id: r.target.id,
            tag: r.target.tagName,
            className: r.target.className,
            style: r.target.getAttribute('style'),
            time: Math.round(performance.now())
          });
        }
      }
    });
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style'] });
    await new Promise(res => setTimeout(res, 2500));
    observer.disconnect();
    return list;
  });

  // Group mutations by element id
  const byId = {};
  for (const m of mutations) {
    const key = m.id || m.tag + '.' + m.className.slice(0, 20);
    byId[key] = (byId[key] || 0) + 1;
  }
  console.log('Elements with dynamic style updates on Page 2:', JSON.stringify(byId, null, 2));

  // Sample a few mutations for each element
  const samples = {};
  for (const m of mutations) {
    const key = m.id || m.tag + '.' + m.className.slice(0, 20);
    if (!samples[key]) samples[key] = [];
    if (samples[key].length < 3) samples[key].push({ time: m.time, style: m.style });
  }
  console.log('Sample updates:', JSON.stringify(samples, null, 2));

  console.log('\n--- Page 5 element motion ---');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-5', { waitUntil: 'domcontentloaded' });
  const p5Mutations = await page.evaluate(async () => {
    const list = [];
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.attributeName === 'style') {
          list.push({
            id: r.target.id,
            style: r.target.getAttribute('style'),
            time: Math.round(performance.now())
          });
        }
      }
    });
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style'] });
    await new Promise(res => setTimeout(res, 2500));
    observer.disconnect();
    return list;
  });

  const p5ById = {};
  for (const m of p5Mutations) {
    p5ById[m.id] = (p5ById[m.id] || 0) + 1;
  }
  console.log('Elements with dynamic style updates on Page 5:', JSON.stringify(p5ById, null, 2));

  await browser.close();
})();

