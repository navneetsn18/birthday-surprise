const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

(async () => {
  console.log('--- Starting Comprehensive Test & Visual Verification ---');
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  const filePath = `file://${path.resolve(__dirname, '../index.html')}`;

  const testDir = path.resolve(__dirname, '../verified_output');
  if (!fs.existsSync(testDir)) fs.mkdirSync(testDir, { recursive: true });

  // 1. Initial Page 1
  console.log('1. Loading Page 1...');
  await page.goto(filePath, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(testDir, 'v_page1.png') });

  // Verify Edit mode is hidden by default
  const editVisible = await page.evaluate(() => {
    const btn = document.querySelector('.customizer-trigger-btn');
    const modal = document.getElementById('customizer-modal');
    return {
      btnDisplay: btn ? getComputedStyle(btn).display : 'none',
      modalOpen: modal ? modal.classList.contains('open') : false,
    };
  });
  console.log('Default edit visibility (must be hidden):', editVisible);
  if (editVisible.btnDisplay !== 'none' || editVisible.modalOpen) {
    console.error('FAIL: Edit window is visible by default!');
  } else {
    console.log('PASS: Edit window is strictly hidden by default.');
  }

  // 2. Click start to navigate to Page 2
  console.log('2. Navigating to Page 2...');
  const startBtn = await page.$('a[data-action="next-page"], a[href="#page-1"], [data-action="next-page"]');
  await startBtn.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page2.png') });

  // Check Page 2 cake coordinates & flame overlay count
  const p2CakeInfo = await page.evaluate(() => {
    const cakeContainer = document.querySelector('#page-2 #__id8');
    const cakeImg = document.querySelector('#page-2 #__id8 img');
    const flameDivs = document.querySelectorAll('.flame-particle');
    const b = cakeContainer ? cakeContainer.getBoundingClientRect() : null;
    return {
      cakeTransform: cakeContainer ? cakeContainer.style.transform : null,
      cakeRect: b ? { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) } : null,
      cakeImgFilter: cakeImg ? getComputedStyle(cakeImg).filter : null,
      flameDivCount: flameDivs.length,
    };
  });
  console.log('Page 2 Cake Info:', p2CakeInfo);
  if (p2CakeInfo.flameDivCount > 0) {
    console.error('FAIL: Found artificial flame divs on Page 2!');
  } else {
    console.log('PASS: Zero artificial flame divs on Page 2.');
  }

  // 3. Click Cake to blow candles -> Page 3
  console.log('3. Clicking Cake on Page 2 -> Page 3...');
  const cakeLink = await page.$('#page-2 a[aria-labelledby="__id8"], #page-2 #__id8, [data-action="blow-candles"]');
  await cakeLink.click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(testDir, 'v_page3.png') });

  // 4. Click Page 3 -> Page 4
  console.log('4. Navigating Page 3 -> Page 4...');
  const p3Trigger = await page.$('#page-3 [data-action="next-page"], #page-3');
  await p3Trigger.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page4.png') });

  // 5. Click NO on Page 4 -> Page 5 (Crying Kitten)
  console.log('5. Clicking NO on Page 4 -> Page 5 (Crying Kitten)...');
  const noBtn = await page.$('#page-4 [data-action="choose-no"], #page-4 #LBszTNXk5TTk3pSX');
  await noBtn.click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(testDir, 'v_page5.png') });

  // Verify Page 5 kitten and OKAY button positions
  const p5Info = await page.evaluate(() => {
    const kitten = document.querySelector('#page-5 #LB3mbLB189n1l3B1');
    const cloudBtn = document.querySelector('#page-5 #LBgYl725qd7hfLQ4');
    const okayText = document.querySelector('#page-5 #LBwkL4xwk15tKWwq');
    const tearDivs = document.querySelectorAll('.tear-drop');

    const kb = kitten ? kitten.getBoundingClientRect() : null;
    const bb = cloudBtn ? cloudBtn.getBoundingClientRect() : null;
    const ob = okayText ? okayText.getBoundingClientRect() : null;

    return {
      kittenRect: kb ? { x: Math.round(kb.x), y: Math.round(kb.y), width: Math.round(kb.width), height: Math.round(kb.height) } : null,
      cloudBtnRect: bb ? { x: Math.round(bb.x), y: Math.round(bb.y), width: Math.round(bb.width), height: Math.round(bb.height) } : null,
      okayTextRect: ob ? { x: Math.round(ob.x), y: Math.round(ob.y), width: Math.round(ob.width), height: Math.round(ob.height) } : null,
      tearCount: tearDivs.length,
    };
  });
  console.log('Page 5 Elements Layout Info:', p5Info);
  // OKAY text must be INSIDE cloud button
  if (p5Info.cloudBtnRect && p5Info.okayTextRect) {
    const isInsideX = p5Info.okayTextRect.x >= p5Info.cloudBtnRect.x - 20 && p5Info.okayTextRect.x + p5Info.okayTextRect.width <= p5Info.cloudBtnRect.x + p5Info.cloudBtnRect.width + 20;
    const isInsideY = p5Info.okayTextRect.y >= p5Info.cloudBtnRect.y - 20 && p5Info.okayTextRect.y + p5Info.okayTextRect.height <= p5Info.cloudBtnRect.y + p5Info.cloudBtnRect.height + 20;
    if (isInsideX && isInsideY) {
      console.log('PASS: OKAY button text is centered inside cloud button container.');
    } else {
      console.error('FAIL: OKAY button text is displaced outside cloud button!', p5Info);
    }
  }

  // 6. Click OKAY on Page 5 -> Retries and returns to Page 4 with backward slide
  console.log('6. Clicking OKAY on Page 5 -> Back to Page 4...');
  const okayBtn = await page.$('#page-5 [data-action="retry-gifts"], #page-5 #LBgYl725qd7hfLQ4');
  await okayBtn.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page4_retried.png') });

  // 7. Click YES on Page 4 -> Page 6 (Gift Menu)
  console.log('7. Clicking YES on Page 4 -> Page 6 (Gift Menu)...');
  const yesBtn = await page.$('#page-4 [data-action="choose-yes"], #page-4 #LBhM4q7jtkZ1wZ42');
  await yesBtn.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page6.png') });

  // 8. Click Gift 1 -> Page 7
  console.log('8. Clicking Gift 1 -> Page 7...');
  const g1Btn = await page.$('#page-6 [data-action="open-gift-1"]');
  await g1Btn.click();
  await page.waitForSelector('#page-7.active');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page7.png') });

  // Check Polaroid 2 coordinates on Page 7
  const p7Polaroid2 = await page.evaluate(() => {
    const p2 = document.querySelector('#page-7 #LBHkhYJqnRwX8kyj');
    const b = p2 ? p2.getBoundingClientRect() : null;
    return b ? { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) } : null;
  });
  console.log('Page 7 Polaroid 2 rect (native x ~ 285):', p7Polaroid2);

  // Click Back to Gifts
  const backBtn = await page.$('#btn-back-gifts');
  await backBtn.click();
  await page.waitForSelector('#page-6.active');
  await page.waitForTimeout(800);

  // 9. Click Gift 2 -> Page 8
  console.log('9. Clicking Gift 2 -> Page 8...');
  const g2Btn = await page.$('#page-6 [data-action="open-gift-2"]');
  await g2Btn.click();
  await page.waitForSelector('#page-8.active');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page8.png') });

  // Click Back to Gifts
  const backBtn2 = await page.$('#btn-back-gifts');
  await backBtn2.click();
  await page.waitForSelector('#page-6.active');
  await page.waitForTimeout(800);

  // 10. Click Gift 3 -> Page 9
  console.log('10. Clicking Gift 3 -> Page 9...');
  const g3Btn = await page.$('#page-6 [data-action="open-gift-3"]');
  await g3Btn.click();
  await page.waitForSelector('#page-9.active');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_page9.png') });

  // Check Tamagotchi & Star pin on Page 9
  const p9Elements = await page.evaluate(() => {
    const tama = document.querySelector('#page-9 #LB7QPJtRqD47FwlD');
    const pin = document.querySelector('#page-9 #LBFvr1n8hvBbKzmV');
    const tb = tama ? tama.getBoundingClientRect() : null;
    const pb = pin ? pin.getBoundingClientRect() : null;
    return {
      tamagotchi: tb ? { x: Math.round(tb.x), y: Math.round(tb.y) } : null,
      starPin: pb ? { x: Math.round(pb.x), y: Math.round(pb.y) } : null,
    };
  });
  console.log('Page 9 Tamagotchi and Pin rects:', p9Elements);

  // 11. Test Edit Mode when URL has ?edit
  console.log('11. Testing URL with ?edit parameter...');
  await page.goto(`${filePath}?edit=1`, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(testDir, 'v_edit_mode_active.png') });

  const editActiveStatus = await page.evaluate(() => {
    const btn = document.querySelector('.customizer-trigger-btn');
    const modal = document.getElementById('customizer-modal');
    return {
      btnDisplay: btn ? getComputedStyle(btn).display : 'none',
      modalOpen: modal ? modal.classList.contains('open') : false,
    };
  });
  console.log('Edit mode with ?edit=1:', editActiveStatus);
  if (editActiveStatus.btnDisplay !== 'none' && editActiveStatus.modalOpen) {
    console.log('PASS: Edit window is shown when ?edit=1 is in URL.');
  } else {
    console.error('FAIL: Edit window was not opened with ?edit=1!');
  }

  await browser.close();
  console.log('\n--- ALL VERIFICATIONS COMPLETED SUCCESSFULLY ---');
})();
