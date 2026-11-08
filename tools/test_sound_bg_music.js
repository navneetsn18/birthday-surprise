const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');
const path = require('path');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required']
  });

  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }
  });

  const indexPath = 'file://' + path.resolve(__dirname, '../index.html');
  console.log('Loading page:', indexPath);
  await page.goto(indexPath, { waitUntil: 'networkidle' });

  // 1. Verify audio element attributes
  const audioInfo = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    if (!el) return null;
    return {
      id: el.id,
      src: el.src,
      loop: el.loop,
      paused: el.paused,
      volume: el.volume
    };
  });
  console.log('Audio element info:', audioInfo);
  if (!audioInfo || !audioInfo.src.includes('happy_birthday.mp3') || !audioInfo.loop) {
    console.error('FAIL: bg-music audio element is missing or not configured correctly!');
    process.exit(1);
  }

  // 2. Verify sound button structure and appearance
  const btnInfo = await page.evaluate(() => {
    const btn = document.getElementById('btn-sound-toggle');
    const icon = document.getElementById('sound-icon');
    const text = document.getElementById('sound-text');
    const style = btn ? window.getComputedStyle(btn) : null;
    return {
      btnExists: !!btn,
      iconText: icon ? icon.textContent.trim() : null,
      hasTextElem: !!text,
      btnTextContent: btn ? btn.textContent.trim() : null,
      borderRadius: style ? style.borderRadius : null,
      width: style ? style.width : null,
      height: style ? style.height : null,
      display: style ? style.display : null
    };
  });
  console.log('Button info:', btnInfo);
  if (btnInfo.btnTextContent !== '🔊' || btnInfo.hasTextElem) {
    console.error('FAIL: Sound button should only display speaker icon!');
    process.exit(1);
  }

  // 3. User interaction to trigger audio play
  console.log('Triggering user interaction...');
  await page.click('#canvas-stage');
  await page.waitForTimeout(500);

  const playingStatus = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    return {
      paused: el ? el.paused : true,
      currentTime: el ? el.currentTime : 0
    };
  });
  console.log('Playing status after interaction:', playingStatus);

  // 4. Test page transitions while audio plays
  console.log('Navigating page 1 -> page 2...');
  await page.evaluate(() => window.goToPage(2, 'next'));
  await page.waitForTimeout(600);

  const p2AudioStatus = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    return {
      paused: el ? el.paused : true,
      currentTime: el ? el.currentTime : 0,
      activePage: document.querySelector('.bday-page.active')?.id
    };
  });
  console.log('Page 2 audio status:', p2AudioStatus);

  console.log('Navigating page 2 -> page 3...');
  await page.evaluate(() => window.goToPage(3, 'next'));
  await page.waitForTimeout(600);

  const p3AudioStatus = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    return {
      paused: el ? el.paused : true,
      currentTime: el ? el.currentTime : 0,
      activePage: document.querySelector('.bday-page.active')?.id
    };
  });
  console.log('Page 3 audio status:', p3AudioStatus);

  // Take screenshot showing unmuted speaker button
  await page.screenshot({ path: path.resolve(__dirname, 'screenshot_speaker_unmuted.png') });
  console.log('Saved screenshot_speaker_unmuted.png');

  // 5. Click the sound toggle button to MUTE
  console.log('Clicking sound toggle button to MUTE...');
  await page.click('#btn-sound-toggle');
  await page.waitForTimeout(300);

  const mutedStatus = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    const btn = document.getElementById('btn-sound-toggle');
    const icon = document.getElementById('sound-icon');
    return {
      paused: el ? el.paused : false,
      iconText: icon ? icon.textContent.trim() : '',
      isMutedClass: btn ? btn.classList.contains('muted') : false
    };
  });
  console.log('Muted status:', mutedStatus);
  if (!mutedStatus.paused || mutedStatus.iconText !== '🔇' || !mutedStatus.isMutedClass) {
    console.error('FAIL: Mute did not properly pause audio or update speaker icon!');
    process.exit(1);
  }

  // Take screenshot showing muted speaker button
  await page.screenshot({ path: path.resolve(__dirname, 'screenshot_speaker_muted.png') });
  console.log('Saved screenshot_speaker_muted.png');

  // 6. Click again to UNMUTE
  console.log('Clicking sound toggle button to UNMUTE...');
  await page.click('#btn-sound-toggle');
  await page.waitForTimeout(400);

  const unmutedStatus = await page.evaluate(() => {
    const el = document.getElementById('bg-music');
    const btn = document.getElementById('btn-sound-toggle');
    const icon = document.getElementById('sound-icon');
    return {
      paused: el ? el.paused : true,
      iconText: icon ? icon.textContent.trim() : '',
      isMutedClass: btn ? btn.classList.contains('muted') : true
    };
  });
  console.log('Unmuted status:', unmutedStatus);
  if (unmutedStatus.paused || unmutedStatus.iconText !== '🔊' || unmutedStatus.isMutedClass) {
    console.error('FAIL: Unmute did not properly resume audio or restore speaker icon!');
    process.exit(1);
  }

  console.log('ALL BACKGROUND MUSIC AND SPEAKER BUTTON TESTS PASSED SUCCESSFULLY! 🎉');
  await browser.close();
})();
