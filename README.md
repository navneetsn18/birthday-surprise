# 🎂 Birthday Experience Website (Reverse-Engineered & Customizable)

A pixel-perfect reverse-engineered recreation of the interactive Canva birthday website (`https://mrdoleysholey.my.canva.site/dahxdltegpy/page-2`), built with standalone HTML, CSS, JavaScript, Canva-grade slide deck transitions, staggered entrance reveals, micro-animations, continuous looping background music, and custom offline Web Audio API sound synthesis.

---

## 🚀 Quick Start

To run the website locally:

```bash
# Using Python
python3 -m http.server 8000

# OR using Node.js / npx
npx serve .
```

Then open your browser to:
👉 **[http://localhost:8000](http://localhost:8000)** (or the port displayed).

---

## 🔒 Edit Mode & Settings (Hidden by Default)

To keep the birthday presentation clean, beautiful, and distraction-free for the recipient, **all edit settings, banners, and customization triggers are completely hidden by default**.

### How to Access the Edit Settings:
1. **URL Parameter (Recommended)**: Append `?edit` to the URL in your browser:
   - **`http://localhost:8000/?edit`** (or `index.html?edit`)
   - The edit modal window will **automatically open**, revealing the photo replacements and letter editors!
   - A floating "Customize Photos & Text" button and top indicator banner will remain visible while in edit mode.
2. **Secret Keyboard Shortcut**: Press **`Ctrl + Shift + E`** (or **`Cmd + Shift + E`** on Mac) anytime to toggle Edit Mode on or off instantly.

---

## 🌟 Presentation Transitions & Animations

The website features authentic Canva presentation physics:

### 1. Directional Slide-Deck Transitions
- **Forward Navigation** (e.g., Page 1 → 2, 2 → 3, 3 → 4, 4 → 6, 6 → 7/8/9):
  - Current page smoothly slides out to the left (`slide-out-left`).
  - Next page slides into view from the right (`slide-in-right`).
- **Backward Navigation** (e.g., Retry: Page 5 → 4, or Back to Gifts: Page 7/8/9 → 6, Replay: Page 1):
  - Current page smoothly slides out to the right (`slide-out-right`).
  - Previous page slides into view from the left (`slide-in-left`).
- Features smooth cubic-bezier easing (`cubic-bezier(0.22, 1, 0.36, 1)`) with GPU hardware acceleration.

### 2. Staggered Entrance Reveal
Whenever a page slides in, elements drop in dynamically:
- **Titles & Headings**: Drop down with an organic spring overshoot.
- **Main Subjects**: Pop in with a friendly scale bounce (`scale(0.84) → scale(1.035) → scale(1)`).
- **Stickers & Buttons**: Staggered pop-in with rotation bounce.

### 3. Continuous Ambient Animations Across All 9 Pages

| Page | Title / Scene | Interactive Elements & Continuous Animations |
| :--- | :--- | :--- |
| **Page 1** | **Cover ("MY GIRL")** | • Dancing raccoon rhythmic sway & groove (`#LBrwpsDBrQsDhkdq`)<br>• Cover photo stamp anti-gravity float (`#LBGjYxJ04r2Xf12L`)<br>• Comic badges wobble pulse (`#LBXwyL3S8HCLhyqm`, `#LBdjM3pr2gQXRLZv`)<br>• Star sparkle twinkling light pulse (`#LBlcswg3ZyXGJcd7`) |
| **Page 2** | **"Blow out the Candles !!!"** | • Birthday cake with authentic candlelight glow filter & pulse (`#__id8 img`)<br>• Left and right disco balls swaying side-to-side (`#LBQ5lxfHkNlVf5Qy img`, `#LBGqlql2pWF2cd8P img`)<br>• Conga line puppies joyfully hopping up and down (`#LBjFScP3XnQRsKnV img`, `#LB0Vny1spdPW41D7 img`)<br>• "Click on the cake" pulsating prompt badge |
| **Page 3** | **"Yay!! Happy Birthdayyy"** | • Blown-out candles with realistic rising smoke streamers (`.smoke-streamer`)<br>• Full-screen multi-color confetti cannon celebration<br>• Celebration party horn audio synthesis<br>• Disco balls swing & puppies cheering party hops |
| **Page 4** | **"Accept your gifts?"** | • Kitten holding balloons with continuous anti-gravity floating (`#LBHgSvNpyg0rmM8r img`)<br>• **YES Cloud Button**: Inviting glowing hover scale & lift (`#LBhM4q7jtkZ1wZ42`)<br>• **NO Cloud Button**: Hesitant shy hover scale (`#LBszTNXk5TTk3pSX`) |
| **Page 5** | **"Please try again"** | • Crying kitten with gentle weeping sob breathing (`#LB3mbLB189n1l3B1 img`)<br>• Sad low chime sound effect<br>• **OKAY Button**: Perfectly centered cloud retry button with hover bounce (`#LBgYl725qd7hfLQ4`) |
| **Page 6** | **"Yay! Choose your gift"** | • 3 Floating gift boxes with staggered wave hover (`#__id0 img`, `#__id4 img`, `#page-6 #__id8 img`)<br>• 3D lift & shadow expansion on cursor hover<br>• Click any gift to open |
| **Page 7** | **Gift 1: Clipboard Love Letter** | • Polaroid frames swaying gently in the breeze (`#LBxQHKnc3Ldz7mMM img`, `#LBHkhYJqnRwX8kyj img`)<br>• Vintage clipboard paper entrance drop<br>• Authentic typewriter typing effect with blinking caret<br>• Floating navigation pill to return to gifts |
| **Page 8** | **Gift 2: Flowers & Film Strip** | • Blushing kitten with floral bouquet tilting & floating (`#LBwM3G1Xz63cfZgS img`)<br>• Rhythmic beating heart animation (`#LB7C5lgRhY13170K`)<br>• 14 Floating heart bubbles (`🌸`, `💖`, `✨`, `💐`, `💕`) drifting upward across the canvas<br>• Vintage film strip with 3 photo slots |
| **Page 9** | **Gift 3: Scrapbook Journal** | • Star tag dangling and swinging from safety pin (`#LBFvr1n8hvBbKzmV img`)<br>• Tamagotchi device keychain sway (`#LB7QPJtRqD47FwlD img`)<br>• Heartfelt typewriter letter typing directly onto scrapbook paper |

### 4. Continuous Looping Background Music & Speaker Button
- **Continuous Background Loop**: Plays `assets/audio/happy_birthday.mp3` smoothly across all 9 presentation pages without restarting or stuttering during slide transitions.
- **Minimalist Floating Speaker Button**: A clean, circular glassmorphism speaker button (`🔊` / `🔇`) pinned to the bottom-right corner:
  - Active playback: displays `🔊`.
  - Click to mute: stops playback, displays `🔇`, and applies muted styling.
  - Click again to unmute: instantly resumes playback and restores `🔊`.
  - Harmonizes with the Web Audio API synthesis effects (candle blowing, party horns, sparkles).

---

## 📸 How to Customize Photos & Text

You can swap out all 9 personal photos and customize the letters using **two simple methods**:

### Method A: In-Browser Live Customizer
1. Open the website with **`?edit`** (e.g. `http://localhost:8000/?edit` or press `Ctrl+Shift+E`).
2. The customization window will appear with all 9 photo preview slots:
   - Slot 1: Cover Photo Stamp (Page 1)
   - Slot 2: Polaroid Top Photo (Page 7)
   - Slot 3: Polaroid Bottom Photo (Page 7)
   - Slot 4: Film Strip Top Photo (Page 8)
   - Slot 5: Film Strip Middle Photo (Page 8)
   - Slot 6: Film Strip Bottom Photo (Page 8)
   - Slot 7: Star Tag Photo (Page 9)
   - Slot 8: Tamagotchi Screen Photo (Page 9)
   - Slot 9: Scrapbook Polka-Dot Frame Photo (Page 9)
3. Click "Change Photo" on any slot to upload your own picture from your computer. Changes appear immediately!
4. Edit the love letter and scrapbook note directly in the text boxes.
5. Click **"Export config.js"** to download the configuration file to keep your changes permanent!

### Method B: Edit `config.js` Directly
Open [`config.js`](file:///Users/navneetsn18/Downloads/bday/config.js) in any text editor and update the photo paths or messages:

```javascript
window.BDAY_CONFIG = {
  recipientName: "My Dearest Girl",
  photos: {
    coverPhoto: "assets/media/girl_cover.jpg",
    gift1TopPhoto: "assets/media/girl_gift1_top.jpg",
    gift1BottomPhoto: "assets/media/girl_gift1_bottom.jpg",
    gift2FilmTop: "assets/media/girl_gift2_top.jpg",
    gift2FilmMiddle: "assets/media/girl_gift2_mid.jpg",
    gift2FilmBottom: "assets/media/girl_gift2_bot.jpg",
    gift3StarTagPhoto: "assets/media/girl_gift3_star.jpg",
    gift3TamagotchiPhoto: "assets/media/girl_gift3_tamagotchi.jpg",
    gift3ScrapbookPhoto: "assets/media/girl_gift3_scrapbook.jpg"
  },
  letters: {
    gift1Letter: `Your custom message for Gift 1...`,
    gift3Letter: `Happy birthday to the girl who makes my world brighter...`
  },
  soundEnabled: true
};
```

---

## 📁 File Structure

- [`index.html`](file:///Users/navneetsn18/Downloads/bday/index.html): The complete 9-page presentation canvas with stage container, continuous background music loop, confetti overlay, and floating controls.
- [`styles.css`](file:///Users/navneetsn18/Downloads/bday/styles.css): Directional slide-deck keyframes (`canvaSlideInRight`, `canvaSlideOutLeft`, etc.), staggered reveals, ambient keyframes, circular speaker toggle button, and edit mode rules.
- [`app.js`](file:///Users/navneetsn18/Downloads/bday/app.js): Core presentation engine: directional page router, continuous background music engine, Web Audio synthesizer (blowing sound, party horns, chimes, sparkles), confetti engine, typewriter effect, URL `?edit` detection, and photo manager.
- [`config.js`](file:///Users/navneetsn18/Downloads/bday/config.js): Default configuration for the 8 photo slots and custom letter texts.
- [`canva-bundle.css`](file:///Users/navneetsn18/Downloads/bday/canva-bundle.css): Extracted coordinate layouts and local typography.
- `assets/audio/happy_birthday.mp3`: Background birthday melody playing continuously on loop.
- `assets/media/`: All 66 original sticker, background, frame, and graphic assets.
- `assets/fonts/`: 10 original font families (Arimo, Crafty Girls, Anaktoria, Lazydog, Pony Club, Railey, Canva Sans).
- `transition_tests/`: Screenshots proving verified default mode (no edit UI), `?edit` auto-open modal, and smooth navigation across all 9 pages.
