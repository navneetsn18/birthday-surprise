const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true
  });

  const page = await browser.newPage({
    viewport: { width: 638, height: 391 },
    deviceScaleFactor: 2
  });

  const html = `
<!DOCTYPE html>
<html>
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Oswald:wght@700&family=Playfair+Display:wght@900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: transparent;
      width: 638px;
      height: 391px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .container {
      display: flex;
      align-items: center;
      gap: 32px;
      transform: translateY(30px) rotate(6deg);
    }
    .word {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .tile {
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 2px 4px 10px rgba(0,0,0,0.35), 0 1px 3px rgba(0,0,0,0.2);
      font-weight: 900;
      user-select: none;
    }

    /* M */
    .tile-m {
      width: 72px;
      height: 90px;
      background: #e2ded8 linear-gradient(135deg, #d8d3cb 0%, #ece8e1 100%);
      color: #111;
      font-family: 'Playfair Display', serif;
      font-size: 66px;
      transform: rotate(-6deg);
      border-radius: 2px;
    }

    /* Y */
    .tile-y {
      width: 62px;
      height: 98px;
      background: #f7f3ea;
      color: #111;
      font-family: 'Anton', sans-serif;
      font-size: 72px;
      transform: rotate(12deg) translateY(-4px);
      clip-path: polygon(4% 2%, 96% 0%, 100% 98%, 2% 95%);
    }

    /* G */
    .tile-g {
      width: 76px;
      height: 88px;
      background: #181818;
      color: #fff;
      font-family: 'Archivo Black', sans-serif;
      font-size: 64px;
      transform: rotate(-8deg);
      border: 3.5px solid #282828;
      outline: 2.5px solid #e5e0d8;
      outline-offset: -7px;
    }

    /* I */
    .tile-i {
      width: 48px;
      height: 96px;
      background: #fbf8f0;
      color: #111;
      font-family: 'Playfair Display', serif;
      font-size: 68px;
      transform: rotate(4deg);
      border-radius: 1px;
    }

    /* R */
    .tile-r {
      width: 68px;
      height: 88px;
      background: #ebe5dc linear-gradient(180deg, #f4efe7 0%, #ded7cb 100%);
      color: #111;
      font-family: 'Anton', sans-serif;
      font-size: 68px;
      transform: rotate(-4deg);
      clip-path: polygon(0 4%, 98% 0, 94% 96%, 3% 100%);
    }

    /* L */
    .tile-l {
      width: 64px;
      height: 102px;
      background: #222;
      color: #f7f3ea;
      font-family: 'Oswald', sans-serif;
      font-size: 72px;
      transform: rotate(9deg) translateY(-3px);
      clip-path: polygon(3% 0%, 97% 3%, 95% 97%, 0% 95%);
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="word">
      <div class="tile tile-m">M</div>
      <div class="tile tile-y">Y</div>
    </div>
    <div class="word">
      <div class="tile tile-g">G</div>
      <div class="tile tile-i">I</div>
      <div class="tile tile-r">R</div>
      <div class="tile tile-l">L</div>
    </div>
  </div>
</body>
</html>
  `;

  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const outPath = path.resolve(__dirname, '../assets/media/my_girl_ransom.png');
  await page.screenshot({
    path: outPath,
    omitBackground: true
  });

  console.log('Saved:', outPath);
  await browser.close();
})();

