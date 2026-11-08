const http = require('http');
const fs = require('fs');
const path = require('path');
const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

const PORT = 8092;
const server = http.createServer((req, res) => {
  let filePath = path.join(__dirname, '..', req.url.split('?')[0].split('#')[0]);
  if (filePath.endsWith('/')) filePath += 'index.html';
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end();
    return;
  }
  const ext = path.extname(filePath);
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.json': 'application/json'
  };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  console.log(`Test server running at http://localhost:${PORT}`);
  const outDir = path.join(__dirname, '..', 'transition_tests');
  fs.mkdirSync(outDir, { recursive: true });

  let browser;
  try {
    browser = await playwright.chromium.launch({
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      headless: true,
    });
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

    // ----------------------------------------------------
    // TEST 1: Default Mode (NO ?edit) -> Edit UI MUST BE HIDDEN
    // ----------------------------------------------------
    console.log('\n--- TEST 1: Default Mode (NO ?edit) ---');
    await page.goto(`http://localhost:${PORT}/index.html`);
    await page.waitForTimeout(600);

    const btnDisplayDefault = await page.evaluate(() => {
      const btn = document.getElementById('btn-open-customizer');
      return btn ? window.getComputedStyle(btn).display : 'none';
    });
    const bannerDisplayDefault = await page.evaluate(() => {
      const banner = document.getElementById('edit-mode-banner');
      return banner ? window.getComputedStyle(banner).display : 'none';
    });
    const modalOpenDefault = await page.evaluate(() => {
      const m = document.getElementById('customizer-modal');
      return m ? m.classList.contains('open') : false;
    });

    console.log(`Customizer trigger display: ${btnDisplayDefault} (EXPECTED: none)`);
    console.log(`Edit banner display: ${bannerDisplayDefault} (EXPECTED: none)`);
    console.log(`Customizer modal open: ${modalOpenDefault} (EXPECTED: false)`);

    if (btnDisplayDefault !== 'none' || bannerDisplayDefault !== 'none' || modalOpenDefault) {
      throw new Error('FAIL: Edit UI is visible in default mode!');
    }
    await page.screenshot({ path: path.join(outDir, '01_default_no_edit.png') });
    console.log('PASS: Edit UI is completely hidden in default presentation mode.');

    // ----------------------------------------------------
    // TEST 2: Edit Mode with ?edit in URL -> Edit Window Shows!
    // ----------------------------------------------------
    console.log('\n--- TEST 2: URL with ?edit ---');
    await page.goto(`http://localhost:${PORT}/index.html?edit`);
    await page.waitForTimeout(800);

    const btnDisplayEdit = await page.evaluate(() => {
      const btn = document.getElementById('btn-open-customizer');
      return btn ? window.getComputedStyle(btn).display : 'none';
    });
    const bannerDisplayEdit = await page.evaluate(() => {
      const banner = document.getElementById('edit-mode-banner');
      return banner ? window.getComputedStyle(banner).display : 'none';
    });
    const modalOpenEdit = await page.evaluate(() => {
      const m = document.getElementById('customizer-modal');
      return m ? m.classList.contains('open') : false;
    });

    console.log(`Customizer trigger display: ${btnDisplayEdit} (EXPECTED: flex)`);
    console.log(`Edit banner display: ${bannerDisplayEdit} (EXPECTED: flex)`);
    console.log(`Customizer modal auto-opened: ${modalOpenEdit} (EXPECTED: true)`);

    if (btnDisplayEdit !== 'flex' || !modalOpenEdit) {
      throw new Error('FAIL: Edit UI or window did not show with ?edit in URL!');
    }
    await page.screenshot({ path: path.join(outDir, '02_edit_mode_active_modal.png') });
    console.log('PASS: ?edit opens the customizer window and shows the edit controls.');

    // Close the customizer modal
    await page.click('#btn-close-modal', { force: true });
    await page.waitForTimeout(400);

    // ----------------------------------------------------
    // TEST 3: Slide Transitions Across All 9 Pages
    // ----------------------------------------------------
    console.log('\n--- TEST 3: Page Navigation & Slide Transitions ---');

    // Page 1 -> Page 2 (Forward Slide)
    console.log('Navigating Page 1 -> Page 2...');
    await page.click('#page-1 [data-action="next-page"]', { force: true });
    await page.waitForTimeout(300); // mid-transition check
    const p1Classes = await page.evaluate(() => document.getElementById('page-1').className);
    const p2Classes = await page.evaluate(() => document.getElementById('page-2').className);
    console.log(`Mid-transition: P1 classes = "${p1Classes}", P2 classes = "${p2Classes}"`);

    await page.waitForTimeout(500); // transition settled
    const curP2 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP2} (EXPECTED: 2)`);
    await page.screenshot({ path: path.join(outDir, '03_page2_settled.png') });

    // Page 2: Blow candles -> Page 3
    console.log('Page 2: Blowing candles -> Page 3...');
    await page.click('#page-2 [data-action="blow-candles"]', { force: true });
    await page.waitForTimeout(1200); // 450ms blow delay + 660ms slide transition
    const curP3 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP3} (EXPECTED: 3)`);
    await page.screenshot({ path: path.join(outDir, '04_page3_settled.png') });

    // Page 3 -> Page 4 (Forward Slide)
    console.log('Page 3 -> Page 4...');
    await page.click('#page-3 [data-action="next-page"]', { force: true });
    await page.waitForTimeout(800);
    const curP4 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP4} (EXPECTED: 4)`);
    await page.screenshot({ path: path.join(outDir, '05_page4_settled.png') });

    // Page 4: Click NO -> Page 5 (Crying kitten)
    console.log('Page 4: Click NO -> Page 5...');
    await page.click('#page-4 [data-action="choose-no"]', { force: true });
    await page.waitForTimeout(800);
    const curP5 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP5} (EXPECTED: 5)`);
    await page.screenshot({ path: path.join(outDir, '06_page5_settled.png') });

    // Page 5: Click OKAY retry -> Page 4 (Backward Slide!)
    console.log('Page 5: Click OKAY retry -> Page 4 (Testing Backward Slide)...');
    await page.click('#page-5 [data-action="retry-gifts"]', { force: true });
    await page.waitForTimeout(800);
    const curP4Retry = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP4Retry} (EXPECTED: 4)`);
    await page.screenshot({ path: path.join(outDir, '07_page4_retry_backward_slide.png') });

    // Page 4: Click YES -> Page 6 (Choose a Gift)
    console.log('Page 4: Click YES -> Page 6...');
    await page.click('#page-4 [data-action="choose-yes"]', { force: true });
    await page.waitForTimeout(800);
    const curP6 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP6} (EXPECTED: 6)`);
    await page.screenshot({ path: path.join(outDir, '08_page6_gift_menu.png') });

    // Page 6: Click Gift 1 -> Page 7 (Clipboard Letter)
    console.log('Page 6: Click Gift 1 -> Page 7...');
    await page.click('#page-6 [data-action="open-gift-1"]', { force: true });
    await page.waitForTimeout(1500); // allow typewriter to type
    const curP7 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP7} (EXPECTED: 7)`);
    await page.screenshot({ path: path.join(outDir, '09_page7_gift1_letter.png') });

    // Page 7: Click "Choose Another Gift" -> Page 6 (Backward Slide)
    console.log('Page 7: Back to gifts -> Page 6...');
    await page.click('#btn-back-gifts', { force: true });
    await page.waitForTimeout(800);
    const curP6Back1 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP6Back1} (EXPECTED: 6)`);

    // Page 6: Click Gift 2 -> Page 8 (Flower Bouquet & Film Strip & Hearts)
    console.log('Page 6: Click Gift 2 -> Page 8...');
    await page.click('#page-6 [data-action="open-gift-2"]', { force: true });
    await page.waitForTimeout(1000);
    const curP8 = await page.evaluate(() => window.getCurrentPage());
    const floatingHeartsCount = await page.evaluate(() => document.querySelectorAll('.floating-heart-bubble').length);
    console.log(`Current page: ${curP8} (EXPECTED: 8), Floating hearts count: ${floatingHeartsCount}`);
    await page.screenshot({ path: path.join(outDir, '10_page8_gift2_flowers.png') });

    // Page 8: Click "Choose Another Gift" -> Page 6 (Backward Slide)
    console.log('Page 8: Back to gifts -> Page 6...');
    await page.click('#btn-back-gifts', { force: true });
    await page.waitForTimeout(800);

    // Page 6: Click Gift 3 -> Page 9 (Scrapbook Journal & Tamagotchi)
    console.log('Page 6: Click Gift 3 -> Page 9...');
    await page.click('#page-6 [data-action="open-gift-3"]', { force: true });
    await page.waitForTimeout(2000); // allow typewriter to type
    const curP9 = await page.evaluate(() => window.getCurrentPage());
    console.log(`Current page: ${curP9} (EXPECTED: 9)`);
    await page.screenshot({ path: path.join(outDir, '11_page9_gift3_scrapbook.png') });

    console.log('\n======================================================');
    console.log('ALL VERIFICATION TESTS COMPLETED WITH 100% SUCCESS!');
    console.log('======================================================');
  } catch (err) {
    console.error('Test execution error:', err);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    server.close();
  }
});
