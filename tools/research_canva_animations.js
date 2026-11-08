const playwright = require('/usr/local/lib/node_modules/rea-agents/node_modules/playwright-core');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();

  console.log('Navigating to Canva site Page 1...');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/', { waitUntil: 'networkidle' });

  // Evaluate animations on Page 1
  const animInfoP1 = await page.evaluate(() => {
    // Check all CSS animations and transitions currently active
    const animations = document.getAnimations ? document.getAnimations() : [];
    const active = animations.map(a => ({
      animationName: a.animationName || (a.effect ? a.effect.constructor.name : 'unknown'),
      targetTag: a.effect && a.effect.target ? a.effect.target.tagName : 'unknown',
      targetClass: a.effect && a.effect.target ? a.effect.target.className : 'unknown',
      targetId: a.effect && a.effect.target ? a.effect.target.id : 'unknown',
      playState: a.playState,
      duration: a.effect && a.effect.getTiming ? a.effect.getTiming().duration : null,
    }));

    // Find all style sheets with keyframes
    const keyframes = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.type === CSSRule.KEYFRAMES_RULE) {
            keyframes.push(rule.name);
          }
        }
      } catch (e) {}
    }

    return {
      title: document.title,
      url: location.href,
      activeAnimations: active,
      keyframesFound: keyframes,
      bodyClasses: document.body.className,
    };
  });

  console.log('Page 1 animation info:', JSON.stringify(animInfoP1, null, 2));

  // Let's see what happens on click to navigate from Page 1 to Page 2
  console.log('Clicking button to go to Page 2...');
  // Find clickable elements
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button, [role="button"]')).map(el => ({
      tag: el.tagName,
      href: el.href || el.getAttribute('href'),
      text: el.innerText.trim(),
      className: el.className,
      rect: el.getBoundingClientRect(),
    }));
  });
  console.log('Links found on Page 1:', JSON.stringify(links, null, 2));

  // Now let's navigate to Page 2
  console.log('\nNavigating to Page 2 directly...');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const animInfoP2 = await page.evaluate(() => {
    const animations = document.getAnimations ? document.getAnimations() : [];
    const active = animations.map(a => ({
      animationName: a.animationName || (a.effect ? a.effect.constructor.name : 'unknown'),
      targetTag: a.effect && a.effect.target ? a.effect.target.tagName : 'unknown',
      targetClass: a.effect && a.effect.target ? a.effect.target.className : 'unknown',
      targetId: a.effect && a.effect.target ? a.effect.target.id : 'unknown',
      targetHTML: a.effect && a.effect.target ? a.effect.target.outerHTML.slice(0, 150) : '',
      playState: a.playState,
      duration: a.effect && a.effect.getTiming ? a.effect.getTiming().duration : null,
    }));

    return {
      title: document.title,
      url: location.href,
      activeAnimations: active,
    };
  });
  console.log('Page 2 animation info:', JSON.stringify(animInfoP2, null, 2));

  // Check Page 5
  console.log('\nNavigating to Page 5 directly...');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/page-5', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const p5Details = await page.evaluate(() => {
    const animations = document.getAnimations ? document.getAnimations() : [];
    const active = animations.map(a => ({
      animationName: a.animationName || (a.effect ? a.effect.constructor.name : 'unknown'),
      targetTag: a.effect && a.effect.target ? a.effect.target.tagName : 'unknown',
      targetClass: a.effect && a.effect.target ? a.effect.target.className : 'unknown',
      targetId: a.effect && a.effect.target ? a.effect.target.id : 'unknown',
      targetHTML: a.effect && a.effect.target ? a.effect.target.outerHTML.slice(0, 150) : '',
      playState: a.playState,
      duration: a.effect && a.effect.getTiming ? a.effect.getTiming().duration : null,
    }));

    // Find kitten element and button element
    const allDivs = Array.from(document.querySelectorAll('div, img, p, span, a'));
    const kitten = allDivs.find(el => el.querySelector && el.querySelector('img[src*="crying"]') || (el.tagName === 'IMG' && el.src.includes('crying')));
    const buttons = Array.from(document.querySelectorAll('a, button')).map(b => ({
      tag: b.tagName,
      href: b.href,
      text: b.innerText,
      rect: b.getBoundingClientRect(),
      style: b.getAttribute('style'),
      computedTransform: getComputedStyle(b).transform,
    }));

    return {
      activeAnimations: active,
      buttons,
    };
  });
  console.log('Page 5 info:', JSON.stringify(p5Details, null, 2));

  // Now let's test clicking on Page 1 to see transition animation!
  console.log('\nTesting transition animation from Page 1 to Page 2...');
  await page.goto('https://mrdoleysholey.my.canva.site/dahxdltegpy/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  // Monitor DOM mutations / class changes / style changes during click
  await page.evaluate(() => {
    window.__transitionLogs = [];
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes') {
          window.__transitionLogs.push({
            type: 'attr',
            target: m.target.tagName + (m.target.id ? '#' + m.target.id : '') + (m.target.className ? '.' + m.target.className : ''),
            attr: m.attributeName,
            newVal: m.target.getAttribute(m.attributeName),
            time: performance.now()
          });
        }
      }
    });
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style', 'class'] });
  });

  // Click the button
  const startBtn = await page.$('a[href*="page-2"], button');
  if (startBtn) {
    console.log('Clicking start button...');
    await startBtn.click();
    await page.waitForTimeout(1500);
    const logs = await page.evaluate(() => window.__transitionLogs.slice(0, 30));
    console.log('Transition mutation logs:', JSON.stringify(logs, null, 2));
    console.log('Current URL after click:', page.url());
  }

  await browser.close();
})();

