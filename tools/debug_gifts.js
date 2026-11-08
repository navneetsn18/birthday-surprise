const http = require("http");
const fs = require("fs");
const path = require("path");
const playwright = require("/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core");

const PORT = 8089;
const server = http.createServer((req, res) => {
  let filePath = path.join(__dirname, req.url.split("?")[0].split("#")[0]);
  if (filePath.endsWith("/")) filePath += "index.html";
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end();
    return;
  }
  const ext = path.extname(filePath);
  const types = { 
    ".html": "text/html", 
    ".css": "text/css", 
    ".js": "text/javascript", 
    ".png": "image/png", 
    ".jpg": "image/jpeg", 
    ".woff": "font/woff" 
  };
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  try {
    const browser = await playwright.chromium.launch({
      executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      headless: true,
    });
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    
    page.on("console", msg => console.log("PAGE LOG:", msg.type(), msg.text()));
    page.on("pageerror", err => console.error("PAGE ERROR:", err));

    await page.goto(`http://localhost:${PORT}/index.html#page-6`);
    await page.waitForTimeout(600);
    
    let p = await page.evaluate(() => window.currentPage);
    console.log("Current page at start:", p);

    const count = await page.locator('#page-6 [data-action="open-gift-1"]').count();
    console.log("Found [data-action=\"open-gift-1\"] count:", count);

    for (let i = 0; i < count; i++) {
      const el = page.locator('#page-6 [data-action="open-gift-1"]').nth(i);
      const box = await el.boundingBox();
      console.log(`Element ${i} box:`, box);
    }

    console.log("Clicking element 0...");
    await page.click('#page-6 [data-action="open-gift-1"]', { force: true });
    await page.waitForTimeout(500);

    p = await page.evaluate(() => window.currentPage);
    console.log("Current page after click 0:", p);

    if (p === 6) {
      console.log("Clicking element 1...");
      await page.locator('#page-6 [data-action="open-gift-1"]').nth(1).click({ force: true });
      await page.waitForTimeout(500);
      p = await page.evaluate(() => window.currentPage);
      console.log("Current page after click 1:", p);
    }

    await browser.close();
  } catch (err) {
    console.error("Test failed:", err);
  } finally {
    server.close();
  }
});
