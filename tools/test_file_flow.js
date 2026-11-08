const fs = require("fs");
const path = require("path");
const playwright = require("/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core");

async function run() {
  const browser = await playwright.chromium.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  fs.mkdirSync("flow_tests", { recursive: true });

  const fileUrl = `file://${path.resolve("index.html")}`;
  console.log("1. Loading Page 1 (Cover) via file:// ...", fileUrl);
  await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: "flow_tests/01_page1_cover.png" });

  console.log("2. Transitioning to Page 2 (Cake)...");
  await page.click('#page-1 [data-action="next-page"]', { force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "flow_tests/02_page2_cake.png" });

  console.log("3. Blowing out candles on Page 2...");
  await page.click('#page-2 [data-action="blow-candles"]', { force: true });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "flow_tests/03_page3_blown_candles.png" });

  console.log("4. Moving to Page 4 (Accept Gifts?)...");
  await page.click('#page-3 [data-action="next-page"]', { force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "flow_tests/04_page4_decision.png" });

  console.log("5. Testing NO button -> Page 5 (Crying Kitten)...");
  await page.click('#page-4 [data-action="choose-no"]', { force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "flow_tests/05_page5_crying_kitten.png" });

  console.log("6. Testing OKAY retry button -> Back to Page 4...");
  await page.click('#page-5 [data-action="retry-gifts"]', { force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "flow_tests/06_page4_after_retry.png" });

  console.log("7. Testing YES button -> Page 6 (Choose Gift)...");
  await page.click('#page-4 [data-action="choose-yes"]', { force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "flow_tests/07_page6_gift_menu.png" });

  console.log("8. Testing Gift 1 -> Page 7 (Clipboard Letter)...");
  await page.click('#page-6 [data-action="open-gift-1"]', { force: true });
  await page.waitForTimeout(2000); // allow typewriter to type
  await page.screenshot({ path: "flow_tests/08_page7_letter.png" });

  console.log("9. Going back to Gift Menu...");
  await page.click('#btn-back-gifts', { force: true });
  await page.waitForTimeout(800);

  console.log("10. Testing Gift 2 -> Page 8 (Flower Bouquet & Film Strip)...");
  await page.click('#page-6 [data-action="open-gift-2"]', { force: true });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "flow_tests/09_page8_flowers.png" });

  console.log("11. Going back to Gift Menu...");
  await page.click('#btn-back-gifts', { force: true });
  await page.waitForTimeout(800);

  console.log("12. Testing Gift 3 -> Page 9 (Scrapbook Journal)...");
  await page.click('#page-6 [data-action="open-gift-3"]', { force: true });
  await page.waitForTimeout(2500); // allow typewriter to type
  await page.screenshot({ path: "flow_tests/10_page9_scrapbook.png" });

  console.log("13. Testing Customizer Modal...");
  await page.click('#btn-customize', { force: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: "flow_tests/11_customizer_modal.png" });

  console.log("SUCCESS: All flows and screenshots captured cleanly!");
  await browser.close();
}

run().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
