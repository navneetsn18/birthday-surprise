const http = require('http');
const fs = require('fs');
const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const PORT = 8097;
const rootDir = path.resolve(__dirname, '..');

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0].split('#')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(rootDir, reqPath);

  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.mp3': 'audio/mpeg',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
  };

  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  try {
    const browser = await playwright.chromium.launch({
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      headless: true
    });
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

    console.log('Loading Page 1...');
    await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page1.png') });

    console.log('Navigating to Page 7 (Gift 1 - Letter & Polaroids)...');
    await page.evaluate(() => window.goToPage(7));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page7.png') });

    console.log('Navigating to Page 8 (Gift 2 - Film strip)...');
    await page.evaluate(() => window.goToPage(8));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page8.png') });

    console.log('Navigating to Page 9 (Gift 3 - Scrapbook with cutout frame)...');
    await page.evaluate(() => window.goToPage(9));
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(__dirname, 'v_girl_page9.png') });

    console.log('Done screenshots! Closing browser.');
    await browser.close();
  } catch (err) {
    console.error('Test error:', err);
  } finally {
    server.close();
  }
});
