/**
 * Birthday Experience Interactive Application Engine
 * ----------------------------------------------------
 * Handles responsive 1366x768 scaling, presentation-grade directional slide transitions,
 * candle blowing & smoke, confetti explosions, crying kitten tears,
 * typewriter love letters, floating hearts, Web Audio synthesis, and real-time photo replacement!
 */

(function () {
  'use strict';

  // --- 1. Sound Engine (Background Music & Web Audio SFX) ---
  let audioCtx = null;
  let isSoundEnabled = true;
  let bgMusic = null;

  function getBgMusic() {
    if (!bgMusic) {
      bgMusic = document.getElementById('bg-music');
      if (bgMusic) {
        bgMusic.loop = true;
        bgMusic.volume = 0.55;
      }
    }
    return bgMusic;
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function startBgMusic() {
    if (!isSoundEnabled) return;
    const music = getBgMusic();
    if (music && music.paused) {
      const playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Playback started successfully
        }).catch((err) => {
          // Autoplay waiting for user gesture
          console.debug('Autoplay waiting for user gesture:', err);
        });
      }
    }
  }

  function setupAudioAutoStart() {
    const unlockEvents = ['click', 'touchstart', 'pointerdown', 'keydown'];
    const unlockHandler = function (e) {
      if (e.target && (e.target.closest('#btn-sound-toggle') || e.target.id === 'btn-sound-toggle')) {
        return;
      }
      initAudio();
      if (isSoundEnabled) {
        startBgMusic();
      }
      const music = getBgMusic();
      if (music && !music.paused) {
        unlockEvents.forEach(evt => window.removeEventListener(evt, unlockHandler, true));
      }
    };

    unlockEvents.forEach(evt => {
      window.addEventListener(evt, unlockHandler, { capture: true, passive: true });
    });

    // Also attempt direct playback immediately if permitted
    startBgMusic();
  }

  function playBlowSound() {
    if (!isSoundEnabled || !audioCtx) return;
    try {
      const bufferSize = audioCtx.sampleRate * 1.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 1.2);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.8, audioCtx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.4);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      whiteNoise.start();
    } catch (e) {
      console.warn('Audio error:', e);
    }
  }

  function playChimeSound(freq = 523.25, duration = 0.5) {
    if (!isSoundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playSparkleSound() {
    if (!isSoundEnabled || !audioCtx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => playChimeSound(freq, 0.4), idx * 80);
    });
  }

  function playHornSound() {
    if (!isSoundEnabled || !audioCtx) return;
    const notes = [392.0, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        try {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.6);
        } catch (e) {}
      }, idx * 110);
    });
  }

  window.toggleSound = function (e) {
    if (e && e.stopPropagation) e.stopPropagation();
    initAudio();
    isSoundEnabled = !isSoundEnabled;

    const music = getBgMusic();
    const btn = document.getElementById('btn-sound-toggle');
    const iconOn = document.getElementById('sound-icon-on');
    const iconOff = document.getElementById('sound-icon-off');

    if (isSoundEnabled) {
      if (music) {
        music.play().catch(() => {});
      }
      if (iconOn) iconOn.style.display = 'block';
      if (iconOff) iconOff.style.display = 'none';
      if (btn) {
        btn.classList.remove('muted');
        btn.title = 'Mute Sound';
        btn.setAttribute('aria-label', 'Mute background music');
      }
    } else {
      if (music) {
        music.pause();
      }
      if (iconOn) iconOn.style.display = 'none';
      if (iconOff) iconOff.style.display = 'block';
      if (btn) {
        btn.classList.add('muted');
        btn.title = 'Unmute Sound';
        btn.setAttribute('aria-label', 'Play background music');
      }
    }
  };

  // --- 2. Canvas Confetti Particle Engine ---
  const confettiCanvas = document.getElementById('confetti-canvas');
  let confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiParticles = [];
  let confettiAnimationId = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = 1366;
    confettiCanvas.height = 768;
  }

  const CONFETTI_COLORS = ['#ff718d', '#fdbb2d', '#22c1c3', '#bfd4eb', '#a18cd1', '#fbc2eb', '#4facfe'];

  function fireConfettiBurst(count = 120, originX = 683, originY = 384) {
    resizeConfetti();
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 14 + 6;
      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: Math.random() * 8 + 5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 14,
        opacity: 1,
        life: 1.0,
        decay: Math.random() * 0.008 + 0.004,
      });
    }
    if (!confettiAnimationId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28; // gravity
      p.vx *= 0.985;
      p.rotation += p.rotationSpeed;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > 768 + 50) {
        confettiParticles.splice(i, 1);
        continue;
      }

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      confettiCtx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimationId = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // --- 3. Viewport Responsive Scaling & Mobile Portrait Shell ---
  const canvasStage = document.getElementById('canvas-stage');
  const stageFrame = document.getElementById('stage-frame');
  const SPREAD_PAGES = new Set([1, 7, 8, 9]);
  const PAGE_TITLES = {
    1: 'Cover',
    2: 'Make a Wish',
    3: 'Happy Birthday',
    4: 'A Question',
    5: 'Pretty Please',
    6: 'Your Gifts',
    7: 'Love Letter',
    8: 'Flowers',
    9: 'Scrapbook',
  };

  let currentPage = 1;
  let mobileSpreadHalf = 0; // 0 = Left Page (0..683), 1 = Right Page (683..1366)
  let isMobilePortrait = false;

  function detectMobilePortrait() {
    return window.innerWidth <= 768 && window.innerHeight > window.innerWidth * 1.05;
  }

  function applyMobileTransform(frameWidth) {
    if (!canvasStage || !stageFrame) return;
    const isSpread = SPREAD_PAGES.has(currentPage);
    if (isSpread) {
      const scale = frameWidth / 683;
      const frameHeight = Math.round(768 * scale);
      stageFrame.style.width = `${frameWidth}px`;
      stageFrame.style.height = `${frameHeight}px`;
      const offsetX = mobileSpreadHalf === 1 ? -683 * scale : 0;
      canvasStage.style.transform = `translate3d(${offsetX}px, 0, 0) scale(${scale})`;
    } else {
      const scale = frameWidth / 1366;
      const frameHeight = Math.round(768 * scale);
      stageFrame.style.width = `${frameWidth}px`;
      stageFrame.style.height = `${frameHeight}px`;
      canvasStage.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
    }
  }

  function resizeStage() {
    if (!canvasStage) return;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    isMobilePortrait = detectMobilePortrait();

    document.documentElement.classList.toggle('mobile-portrait', isMobilePortrait);
    document.body.classList.toggle('mobile-portrait', isMobilePortrait);

    if (isMobilePortrait) {
      const frameWidth = Math.min(windowWidth - 24, 440);
      applyMobileTransform(frameWidth);
    } else {
      if (stageFrame) {
        stageFrame.style.width = '';
        stageFrame.style.height = '';
      }
      const pad = windowWidth >= 1024 ? 28 : 12;
      const scaleX = (windowWidth - pad) / 1366;
      const scaleY = (windowHeight - pad) / 768;
      const scale = Math.min(scaleX, scaleY);
      canvasStage.style.transform = `scale(${scale})`;
    }
  }

  window.setMobileSpreadHalf = function (half) {
    mobileSpreadHalf = half === 1 ? 1 : 0;
    document.querySelectorAll('#mobile-spread-toggle .spread-tab').forEach((tab) => {
      tab.classList.toggle('active', Number(tab.dataset.half) === mobileSpreadHalf);
    });
    if (isMobilePortrait) {
      const frameWidth = Math.min(window.innerWidth - 24, 440);
      applyMobileTransform(frameWidth);
    }
  };

  window.toggleMobileLetterExpand = function () {
    const card = document.getElementById('mobile-letter-card');
    const btn = document.getElementById('mobile-letter-toggle');
    if (!card || !btn) return;
    const expanded = card.classList.toggle('expanded');
    btn.textContent = expanded ? 'Collapse' : 'Expand';
  };

  function setupMobileSwipe() {
    if (!stageFrame) return;
    let touchStartX = 0;
    let touchStartY = 0;
    stageFrame.addEventListener('touchstart', (e) => {
      if (!isMobilePortrait || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    stageFrame.addEventListener('touchend', (e) => {
      if (!isMobilePortrait || !SPREAD_PAGES.has(currentPage) || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0 && mobileSpreadHalf === 0) {
          window.setMobileSpreadHalf(1);
        } else if (dx > 0 && mobileSpreadHalf === 1) {
          window.setMobileSpreadHalf(0);
        }
      }
    }, { passive: true });
  }

  window.addEventListener('resize', resizeStage);
  window.addEventListener('orientationchange', resizeStage);
  resizeStage();

  // --- 4. Page Router & Directional Canva Slide Transitions ---
  let transitionTimer = null;

  window.getCurrentPage = function () {
    return currentPage;
  };

  function showInitialPage(pageNum) {
    currentPage = pageNum;
    window.location.hash = `#page-${pageNum}`;

    document.querySelectorAll('.bday-page').forEach((p) => {
      p.classList.remove('active', 'slide-in-right', 'slide-out-left', 'slide-in-left', 'slide-out-right');
    });

    const pageEl = document.getElementById(`page-${pageNum}`);
    if (pageEl) {
      pageEl.classList.add('active');
    }

    updateNavPill(pageNum);
    updateMobileShell(pageNum);
    onPageEnter(pageNum);
  }

  function updateMobileShell(pageNum) {
    const badge = document.getElementById('mobile-page-badge');
    if (badge) {
      badge.textContent = `${pageNum} / 9 · ${PAGE_TITLES[pageNum] || ''}`;
    }

    const spreadToggle = document.getElementById('mobile-spread-toggle');
    if (spreadToggle) {
      spreadToggle.style.display = SPREAD_PAGES.has(pageNum) ? 'inline-flex' : 'none';
    }

    // Default to Left Page on new spread entry
    mobileSpreadHalf = 0;
    document.querySelectorAll('#mobile-spread-toggle .spread-tab').forEach((tab) => {
      tab.classList.toggle('active', Number(tab.dataset.half) === 0);
    });

    const letterCard = document.getElementById('mobile-letter-card');
    const letterBody = document.getElementById('mobile-letter-body');
    const letterToggle = document.getElementById('mobile-letter-toggle');
    if (letterCard && letterBody) {
      if (pageNum === 7 && window.BDAY_CONFIG?.letters?.gift1Letter) {
        letterCard.style.display = 'flex';
        letterCard.classList.remove('expanded');
        if (letterToggle) letterToggle.textContent = 'Expand';
        letterBody.textContent = window.BDAY_CONFIG.letters.gift1Letter;
      } else if (pageNum === 9 && window.BDAY_CONFIG?.letters?.gift3Letter) {
        letterCard.style.display = 'flex';
        letterCard.classList.remove('expanded');
        if (letterToggle) letterToggle.textContent = 'Expand';
        letterBody.textContent = window.BDAY_CONFIG.letters.gift3Letter;
      } else {
        letterCard.style.display = 'none';
      }
    }

    const dock = document.getElementById('mobile-action-dock');
    if (dock) {
      const actionsByPage = {
        1: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(2)">Open Your Card →</button>
            <div class="mobile-spread-hint">Swipe card or tap "Right Page" to see full cover</div>`,
        2: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="triggerCakeBlow()">🕯️ Blow Out Candles</button>`,
        3: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(4)">Open Your Gifts →</button>`,
        4: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(6)">YES, Show Me! 💖</button>
            <button type="button" class="mobile-btn mobile-btn-soft" onclick="goToPage(5)">No</button>`,
        5: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(4)">Okay, Let Me See! 🥺</button>`,
        6: `<button type="button" class="mobile-btn mobile-btn-soft" onclick="goToPage(7)">🎁 Gift 1</button>
            <button type="button" class="mobile-btn mobile-btn-soft" onclick="goToPage(8)">💐 Gift 2</button>
            <button type="button" class="mobile-btn mobile-btn-soft" onclick="goToPage(9)">📖 Gift 3</button>`,
        7: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(6, 'backward')">🎁 Another Gift</button>
            <button type="button" class="mobile-btn" onclick="goToPage(1, 'backward')">🔄 Replay</button>`,
        8: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(6, 'backward')">🎁 Another Gift</button>
            <button type="button" class="mobile-btn" onclick="goToPage(1, 'backward')">🔄 Replay</button>`,
        9: `<button type="button" class="mobile-btn mobile-btn-primary" onclick="goToPage(6, 'backward')">🎁 Another Gift</button>
            <button type="button" class="mobile-btn" onclick="goToPage(1, 'backward')">🔄 Replay</button>`,
      };
      dock.innerHTML = actionsByPage[pageNum] || '';
    }

    if (isMobilePortrait) {
      const frameWidth = Math.min(window.innerWidth - 24, 440);
      applyMobileTransform(frameWidth);
    }
  }

  window.triggerCakeBlow = function () {
    initAudio();
    playBlowSound();
    const cakeImg = document.querySelector('#page-2 #__id8 img');
    if (cakeImg) {
      cakeImg.style.transition = 'transform 0.3s cubic-bezier(0.2, 1, 0.3, 1), filter 0.3s ease';
      cakeImg.style.transform = 'scale(0.92)';
      cakeImg.style.filter = 'drop-shadow(0 0 4px rgba(255, 180, 0, 0.3))';
    }
    setTimeout(() => {
      goToPage(3);
    }, 350);
  };

  function updateNavPill(pageNum) {
    const navPill = document.getElementById('nav-pill');
    if (navPill) {
      if (pageNum === 7 || pageNum === 8 || pageNum === 9) {
        navPill.style.display = 'flex';
      } else {
        navPill.style.display = 'none';
      }
    }
  }

  let isTransitioning = false;
  window.goToPage = function (pageNum, overrideDirection = null) {
    if (pageNum < 1 || pageNum > 9) return;
    if (pageNum === currentPage || isTransitioning) return;

    initAudio();
    isTransitioning = true;

    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    const prevPage = currentPage;
    currentPage = pageNum;
    window.location.hash = `#page-${pageNum}`;

    // Determine transition direction: forward (slide left) vs backward (slide right)
    let direction = overrideDirection;
    if (!direction) {
      if (prevPage === 5 && pageNum === 4) {
        direction = 'backward';
      } else if (prevPage >= 7 && prevPage <= 9 && pageNum === 6) {
        direction = 'backward';
      } else if (pageNum === 1 && prevPage > 1) {
        direction = 'backward';
      } else {
        direction = pageNum > prevPage ? 'forward' : 'backward';
      }
    }

    const oldPageEl = document.getElementById(`page-${prevPage}`);
    const newPageEl = document.getElementById(`page-${pageNum}`);

    if (!oldPageEl || !newPageEl) {
      showInitialPage(pageNum);
      isTransitioning = false;
      return;
    }

    // Reset old transition classes across all pages
    document.querySelectorAll('.bday-page').forEach((p) => {
      p.classList.remove('slide-in-right', 'slide-out-left', 'slide-in-left', 'slide-out-right');
    });

    if (direction === 'forward') {
      oldPageEl.classList.remove('active');
      oldPageEl.classList.add('slide-out-left');
      newPageEl.classList.add('slide-in-right', 'active');
    } else {
      oldPageEl.classList.remove('active');
      oldPageEl.classList.add('slide-out-right');
      newPageEl.classList.add('slide-in-left', 'active');
    }

    updateNavPill(pageNum);
    updateMobileShell(pageNum);

    // After animation duration (650ms), settle the page state
    transitionTimer = setTimeout(() => {
      oldPageEl.classList.remove('slide-out-left', 'slide-out-right');
      newPageEl.classList.remove('slide-in-right', 'slide-in-left');
      transitionTimer = null;
      isTransitioning = false;
    }, 660);

    // Trigger page-specific animations
    onPageEnter(pageNum);
  };

  function onPageEnter(pageNum) {
    const overlays = document.getElementById('interactive-overlays');
    if (overlays) overlays.innerHTML = '';

    if (pageNum === 2) {
      // Page 2: Warm ambient candlelight glow is handled via cakeGlow CSS
    } else if (pageNum === 3) {
      // Blown out candles & celebratory confetti burst
      playHornSound();
      fireConfettiBurst(150, 683, 384);
      setTimeout(() => fireConfettiBurst(100, 400, 300), 400);
      setTimeout(() => fireConfettiBurst(100, 950, 300), 800);
      setupCandleSmoke();
    } else if (pageNum === 5) {
      // Page 5: Crying kitten authentic artwork & sob breathing
    } else if (pageNum === 7) {
      // Typewriter Love Letter
      playSparkleSound();
      typewriterEffect('cust-letter-1-display', window.BDAY_CONFIG.letters.gift1Letter);
    } else if (pageNum === 8) {
      // Beating heart sound, animation & floating heart bubbles
      playSparkleSound();
      setupHeartPulse();
      setupFloatingHearts();
    } else if (pageNum === 9) {
      // Typewriter Scrapbook Letter
      playSparkleSound();
      typewriterEffect('cust-letter-3-display', window.BDAY_CONFIG.letters.gift3Letter);
    }
  }

  // --- 5. Interactive Visual Effects & Particles ---

  // Candle Smoke on Page 3
  function setupCandleSmoke() {
    const overlays = document.getElementById('interactive-overlays');
    if (!overlays) return;

    const smokePositions = [
      { x: 578, y: 340 },
      { x: 618, y: 320 },
      { x: 654, y: 310 },
      { x: 693, y: 315 },
      { x: 730, y: 335 },
    ];

    smokePositions.forEach((pos, idx) => {
      const smoke = document.createElement('div');
      smoke.className = 'smoke-streamer';
      smoke.style.left = `${pos.x}px`;
      smoke.style.top = `${pos.y}px`;
      smoke.style.animationDelay = `${idx * 0.4}s`;
      overlays.appendChild(smoke);
    });
  }

  // Heart Pulse on Page 8
  function setupHeartPulse() {
    const heartImgs = document.querySelectorAll('#page-8 img[src*="73a9709dcf18778b4be72fe2440889dc"]');
    heartImgs.forEach((img) => img.classList.add('pulsing-heart'));
  }

  // Floating Heart Bubbles on Page 8
  function setupFloatingHearts() {
    const overlays = document.getElementById('interactive-overlays');
    if (!overlays) return;

    const hearts = ['🌸', '💖', '✨', '💐', '💕', '🐱'];
    for (let i = 0; i < 14; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'floating-heart-bubble';
      bubble.textContent = hearts[i % hearts.length];
      bubble.style.left = `${80 + Math.random() * 1200}px`;
      bubble.style.bottom = `${-20 - Math.random() * 40}px`;
      bubble.style.fontSize = `${16 + Math.random() * 18}px`;
      bubble.style.animationDelay = `${Math.random() * 4.5}s`;
      bubble.style.animationDuration = `${5.5 + Math.random() * 3.5}s`;
      overlays.appendChild(bubble);
    }
  }

  // Typewriter Letter Animation
  let typewriterTimeouts = [];
  function typewriterEffect(containerId, text) {
    typewriterTimeouts.forEach(clearTimeout);
    typewriterTimeouts = [];

    const pageId = currentPage === 7 ? 'page-7' : 'page-9';
    const pageEl = document.getElementById(pageId);
    if (!pageEl) return;

    let letterBox = pageEl.querySelector('.custom-typewriter-box');
    if (!letterBox) {
      letterBox = document.createElement('div');
      letterBox.className = 'custom-typewriter-box';
      letterBox.id = containerId;

      if (currentPage === 7) {
        letterBox.style.cssText = `
          position: absolute;
          top: 135px;
          left: 110px;
          width: 440px;
          height: 520px;
          font-family: 'Crafty Girls', cursive, sans-serif;
          font-size: 14.5px;
          line-height: 1.65;
          color: #243342;
          white-space: pre-wrap;
          overflow-y: auto;
          z-index: 50;
          pointer-events: auto;
          text-shadow: 0 0 1px rgba(0,0,0,0.1);
        `;
      } else {
        letterBox.style.cssText = `
          position: absolute;
          top: 260px;
          left: 745px;
          width: 330px;
          height: 380px;
          font-family: 'Crafty Girls', cursive, sans-serif;
          font-size: 13.5px;
          line-height: 1.6;
          color: #243342;
          white-space: pre-wrap;
          overflow-y: auto;
          z-index: 50;
          pointer-events: auto;
          text-shadow: 0 0 1px rgba(0,0,0,0.1);
        `;
      }
      pageEl.appendChild(letterBox);
    }

    // Hide original static spans on that page so typewriter text shines cleanly
    if (currentPage === 7) {
      const origSpans = pageEl.querySelectorAll('p, .a_GcMg');
      origSpans.forEach((s) => (s.style.visibility = 'hidden'));
    } else if (currentPage === 9) {
      const origSpans = pageEl.querySelectorAll('.a_GcMg');
      origSpans.forEach((s) => (s.style.visibility = 'hidden'));
    }

    letterBox.innerHTML = '';
    let currentIdx = 0;

    function typeNextChar() {
      if (currentIdx < text.length) {
        letterBox.textContent = text.slice(0, currentIdx + 1);
        const caret = document.createElement('span');
        caret.className = 'typewriter-caret';
        letterBox.appendChild(caret);
        currentIdx++;
        const delay = text[currentIdx] === '\n' ? 120 : text[currentIdx] === '.' ? 200 : 18;
        const tid = setTimeout(typeNextChar, delay);
        typewriterTimeouts.push(tid);
      } else {
        letterBox.innerHTML = text.replace(/\n/g, '<br/>') + '<span class="typewriter-caret"></span>';
      }
    }
    typeNextChar();
  }

  // --- 6. Event Delegation for Interactive Triggers ---
  document.addEventListener('click', function (e) {
    initAudio();

    // 1. Next Page Trigger (e.g. Page 1, Page 3)
    const nextPageTrigger = e.target.closest('[data-action="next-page"]');
    if (nextPageTrigger || (currentPage === 1 && e.target.closest('#page-1')) || (currentPage === 3 && e.target.closest('#page-3'))) {
      if (currentPage === 1) {
        playChimeSound(659.25);
        goToPage(2);
        return;
      } else if (currentPage === 3) {
        playChimeSound(659.25);
        goToPage(4);
        return;
      }
    }

    // 2. Blow Candles Cake Trigger (Page 2)
    const cakeTrigger =
      e.target.closest('[data-action="blow-candles"]') ||
      (currentPage === 2 &&
        (e.target.closest('#__id8') ||
          e.target.closest('a[aria-labelledby="__id8"]') ||
          e.target.closest('img[src*="09a443278b31bd865cae4542ae22295b"]')));
    if (cakeTrigger && currentPage === 2) {
      playBlowSound();
      const cakeImg = document.querySelector('#page-2 #__id8 img');
      if (cakeImg) {
        cakeImg.style.transition = 'transform 0.3s cubic-bezier(0.2, 1, 0.3, 1), filter 0.3s ease';
        cakeImg.style.transform = 'scale(0.92)';
        cakeImg.style.filter = 'drop-shadow(0 0 4px rgba(255, 180, 0, 0.3))';
      }
      setTimeout(() => {
        goToPage(3);
      }, 350);
      return;
    }

    // 3. Accept gifts YES button (Page 4 -> 6)
    const yesTrigger =
      e.target.closest('[data-action="choose-yes"]') ||
      (currentPage === 4 &&
        (e.target.closest('#LBhM4q7jtkZ1wZ42') ||
          (e.target.textContent && e.target.textContent.trim().toUpperCase() === 'YES')));
    if (yesTrigger && currentPage === 4) {
      playSparkleSound();
      goToPage(6);
      return;
    }

    // 4. Accept gifts NO button (Page 4 -> 5)
    const noTrigger =
      e.target.closest('[data-action="choose-no"]') ||
      (currentPage === 4 &&
        (e.target.closest('#LBszTNXk5TTk3pSX') ||
          (e.target.textContent && e.target.textContent.trim().toUpperCase() === 'NO')));
    if (noTrigger && currentPage === 4) {
      playChimeSound(261.63, 0.7); // sad low tone
      goToPage(5);
      return;
    }

    // 5. Retry OKAY button (Page 5 -> 4)
    const okayTrigger =
      e.target.closest('[data-action="retry-gifts"]') ||
      (currentPage === 5 &&
        (e.target.closest('#LBwkL4xwk15tKWwq') ||
          (e.target.textContent && e.target.textContent.trim().toUpperCase() === 'OKAY')));
    if (okayTrigger && currentPage === 5) {
      playChimeSound(523.25);
      goToPage(4);
      return;
    }

    // 6. Gift 1 Trigger (Page 6 -> 7)
    const gift1 =
      e.target.closest('[data-action="open-gift-1"]') ||
      e.target.closest('#__id0') ||
      (currentPage === 6 &&
        (e.target.closest('img[src*="84f183d31e507d60154c8f05c853342b"]') ||
          (e.target.textContent && e.target.textContent.includes('Gift 1'))));
    if (gift1 && currentPage === 6) {
      playSparkleSound();
      goToPage(7);
      return;
    }

    // 7. Gift 2 Trigger (Page 6 -> 8)
    const gift2 =
      e.target.closest('[data-action="open-gift-2"]') ||
      e.target.closest('#__id4') ||
      (currentPage === 6 &&
        (e.target.closest('img[src*="ced864723a93b0b35f4b2fc51ccf1656"]') ||
          (e.target.textContent && e.target.textContent.includes('Gift 2'))));
    if (gift2 && currentPage === 6) {
      playSparkleSound();
      goToPage(8);
      return;
    }

    // 8. Gift 3 Trigger (Page 6 -> 9)
    const gift3 =
      e.target.closest('[data-action="open-gift-3"]') ||
      e.target.closest('#__id8') ||
      (currentPage === 6 &&
        (e.target.closest('img[src*="d8408c52ddb203fde5ed3224b5364b42"]') ||
          (e.target.textContent && e.target.textContent.includes('Gift 3'))));
    if (gift3 && currentPage === 6) {
      playSparkleSound();
      goToPage(9);
      return;
    }

    // 9. Back to Gifts / Start Over
    const backToGifts = e.target.closest('[data-action="back-to-gifts"]');
    if (backToGifts) {
      playChimeSound(659.25);
      goToPage(6, 'backward');
      return;
    }

    const backToHome = e.target.closest('[data-action="back-to-home"]');
    if (backToHome) {
      playChimeSound(523.25);
      goToPage(1, 'backward');
      return;
    }
  });

  // --- 7. Photo Replacement & Customizer Logic ---
  function applyPhotoConfig() {
    const cfg = window.BDAY_CONFIG;
    if (!cfg || !cfg.photos) return;

    // Load any saved overrides from localStorage
    try {
      const saved = localStorage.getItem('bday_custom_photos');
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(cfg.photos, parsed);
      }
      const savedLetters = localStorage.getItem('bday_custom_letters');
      if (savedLetters) {
        const parsedLetters = JSON.parse(savedLetters);
        Object.assign(cfg.letters, parsedLetters);
      }
      const savedName = localStorage.getItem('bday_custom_name');
      if (savedName) {
        cfg.recipientName = savedName;
      }
    } catch (e) {}

    // Apply to images
    Object.keys(cfg.photos).forEach((slot) => {
      const src = cfg.photos[slot];
      const imgs = document.querySelectorAll(`img[data-slot="${slot}"]`);
      imgs.forEach((img) => {
        img.src = src;
      });
      const preview = document.querySelector(`img[data-preview-slot="${slot}"]`);
      if (preview) {
        preview.src = src;
      }
    });

    // Apply text to customizer inputs
    const nameInput = document.getElementById('cust-recipient-name');
    if (nameInput) nameInput.value = cfg.recipientName;

    const l1Input = document.getElementById('cust-letter-1');
    if (l1Input) l1Input.value = cfg.letters.gift1Letter;

    const l3Input = document.getElementById('cust-letter-3');
    if (l3Input) l3Input.value = cfg.letters.gift3Letter;
  }

  window.handlePhotoUpload = function (event, slot) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      window.BDAY_CONFIG.photos[slot] = dataUrl;

      // Update canvas image
      const imgs = document.querySelectorAll(`img[data-slot="${slot}"]`);
      imgs.forEach((img) => (img.src = dataUrl));

      // Update preview
      const preview = document.querySelector(`img[data-preview-slot="${slot}"]`);
      if (preview) preview.src = dataUrl;

      // Persist in localStorage
      try {
        localStorage.setItem('bday_custom_photos', JSON.stringify(window.BDAY_CONFIG.photos));
      } catch (err) {
        console.warn('LocalStorage limit reached for photo, still applied in-memory:', err);
      }

      playSparkleSound();
    };
    reader.readAsDataURL(file);
  };

  window.updateRecipientName = function (val) {
    window.BDAY_CONFIG.recipientName = val;
    localStorage.setItem('bday_custom_name', val);
  };

  window.updateLetter1 = function (val) {
    window.BDAY_CONFIG.letters.gift1Letter = val;
    localStorage.setItem('bday_custom_letters', JSON.stringify(window.BDAY_CONFIG.letters));
    if (currentPage === 7) {
      typewriterEffect('cust-letter-1-display', val);
      const mobileBody = document.getElementById('mobile-letter-body');
      if (mobileBody) mobileBody.textContent = val;
    }
  };

  window.updateLetter3 = function (val) {
    window.BDAY_CONFIG.letters.gift3Letter = val;
    localStorage.setItem('bday_custom_letters', JSON.stringify(window.BDAY_CONFIG.letters));
    if (currentPage === 9) {
      typewriterEffect('cust-letter-3-display', val);
      const mobileBody = document.getElementById('mobile-letter-body');
      if (mobileBody) mobileBody.textContent = val;
    }
  };

  window.resetDefaults = function () {
    if (confirm('Reset all photos and letter texts back to defaults?')) {
      localStorage.removeItem('bday_custom_photos');
      localStorage.removeItem('bday_custom_letters');
      localStorage.removeItem('bday_custom_name');
      location.reload();
    }
  };

  window.exportConfig = function () {
    const code = `/**
 * Custom Birthday Configuration File
 * Generated from Birthday Website Customizer
 */
window.BDAY_CONFIG = ${JSON.stringify(window.BDAY_CONFIG, null, 2)};
`;
    const blob = new Blob([code], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'config.js';
    a.click();
    URL.revokeObjectURL(url);
  };

  window.openCustomizer = function () {
    const modal = document.getElementById('customizer-modal');
    if (modal) modal.classList.add('open');
  };

  window.closeCustomizer = function () {
    const modal = document.getElementById('customizer-modal');
    if (modal) modal.classList.remove('open');
  };

  // --- 8. Edit Mode URL Detection & Hotkey Toggle ---
  function initEditMode() {
    // Check if ?edit is present in URL query, hash, or pathname
    const searchParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash.toLowerCase();
    const href = window.location.href.toLowerCase();

    const isEditRequested =
      searchParams.has('edit') ||
      searchParams.get('edit') === '1' ||
      searchParams.get('edit') === 'true' ||
      hash.includes('edit') ||
      href.includes('?edit');

    if (isEditRequested) {
      document.body.classList.add('edit-mode-active');
      // If ?edit is in URL, automatically show the edit window as requested
      setTimeout(() => {
        window.openCustomizer();
      }, 500);
    }

    // Secret shortcut: Ctrl+Shift+E / Cmd+Shift+E to toggle edit mode anytime
    window.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        document.body.classList.toggle('edit-mode-active');
        const isActive = document.body.classList.contains('edit-mode-active');
        if (isActive) {
          window.openCustomizer();
        } else {
          window.closeCustomizer();
        }
      }
    });
  }

  // --- 9. Initialization on Load ---
  window.addEventListener('DOMContentLoaded', function () {
    applyPhotoConfig();
    initEditMode();
    setupAudioAutoStart();
    setupMobileSwipe();
    resizeStage();

    // Check URL hash for initial page
    let initialPage = 1;
    if (window.location.hash) {
      const match = window.location.hash.match(/#page-(\d+)/);
      if (match) {
        const p = parseInt(match[1], 10);
        if (p >= 1 && p <= 9) {
          initialPage = p;
        }
      }
    }
    showInitialPage(initialPage);
  });
})();
