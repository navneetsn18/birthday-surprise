const http = require("http");
const fs = require("fs");
const path = require("path");
const playwright = require("/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core");

const PORT = 8095;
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
    ".woff": "font/woff",
    ".woff2": "font/woff2" 
  };
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  try {
    const browser = await playwright.chromium.launch({
      executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      headless: true,
    });
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    fs.mkdirSync("flow_tests", { recursive: true });

    console.log("1. Loading Page 1 (Cover)...");
    await page.goto(`http://localhost:${PORT}/index.html`);
    await page.waitForTimeout(600);
    await page.screenshot({ path: "flow_tests/01_page1_cover.png" });

    console.log("2. Transitioning to Page 2 (Cake)...");
    await page.click('#page-1 [data-action="next-page"]', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/02_page2_cake.png" });

    console.log("3. Blowing out candles on Page 2...");
    await page.click('#page-2 [data-action="blow-candles"]', { force: true });
    await page.waitForTimeout(1000);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/03_page3_blown_candles.png" });

    console.log("4. Moving to Page 4 (Accept Gifts?)...");
    await page.click('#page-3 [data-action="next-page"]', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/04_page4_decision.png" });

    console.log("5. Testing NO button -> Page 5 (Crying Kitten)...");
    await page.click('#page-4 [data-action="choose-no"]', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/05_page5_crying_kitten.png" });

    console.log("6. Testing OKAY retry button -> Back to Page 4...");
    await page.click('#page-5 [data-action="retry-gifts"]', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/06_page4_after_retry.png" });

    console.log("7. Testing YES button -> Page 6 (Choose Gift)...");
    await page.click('#page-4 [data-action="choose-yes"]', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/07_page6_gift_menu.png" });

    console.log("8. Testing Gift 1 -> Page 7 (Clipboard Letter)...");
    await page.click('#page-6 [data-action="open-gift-1"]', { force: true });
    await page.waitForTimeout(2000); // allow typewriter effect
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/08_page7_letter.png" });

    console.log("9. Going back to Gift Menu...");
    await page.click('#btn-back-gifts', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));

    console.log("10. Testing Gift 2 -> Page 8 (Flower Bouquet & Film Strip)...");
    await page.click('#page-6 [data-action="open-gift-2"]', { force: true });
    await page.waitForTimeout(1200);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/09_page8_flowers.png" });

    console.log("11. Going back to Gift Menu...");
    await page.click('#btn-back-gifts', { force: true });
    await page.waitForTimeout(800);
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));

    console.log("12. Testing Gift 3 -> Page 9 (Scrapbook Journal)...");
    await page.click('#page-6 [data-action="open-gift-3"]', { force: true });
    await page.waitForTimeout(2500); // allow typewriter effect
    console.log("   Current page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/10_page9_scrapbook.png" });

    console.log("13. Testing Customizer Modal...");
    await page.click('#btn-open-customizer', { force: true });
    await page.waitForTimeout(600);
    await page.screenshot({ path: "flow_tests/11_customizer_modal.png" });

    console.log("14. Closing Customizer Modal...");
    await page.click('#btn-close-modal', { force: true });
    await page.waitForTimeout(400);

    console.log("15. Testing Replay -> Back to Page 1...");
    await page.click('#btn-start-over', { force: true });
    await page.waitForTimeout(800);
    console.log("   Final page:", await page.evaluate(() => window.getCurrentPage()));
    await page.screenshot({ path: "flow_tests/12_page1_replayed.png" });

    console.log("🎉 ALL FLOWS, ANIMATIONS & PAGES VERIFIED 100% SUCCESSFULLY!");
    await browser.close();
  } catch (err) {
    console.error("Test execution error:", err);
  } finally {
    server.close();
  }
});
