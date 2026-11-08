with open('styles.css', 'r', encoding='utf-8') as f:
    content = f.read()

start_marker = "/* ==========================================================================\n   Staggered Entrance Reveal Animations on Page Activation (Canva Reveal)\n   ========================================================================== */"
end_marker = "/* Floating Helper Navigation Pill */"

if start_marker not in content:
    raise ValueError("start_marker not found!")
if end_marker not in content:
    raise ValueError("end_marker not found!")

start_idx = content.index(start_marker)
end_idx = content.index(end_marker)

replacement = """/* ==========================================================================
   Smooth Fade-in on Page Activation
   ========================================================================== */
.bday-page .DF_utQ {
  will-change: opacity, transform;
}

/* Subtle content fade on slide */
.bday-page.slide-in-right .DF_utQ,
.bday-page.slide-in-left .DF_utQ {
  animation: canvaContentFade 0.45s ease-out both;
}

@keyframes canvaContentFade {
  0% {
    opacity: 0.85;
  }
  100% {
    opacity: 1;
  }
}

/* Interactive Elements Cursor & Hover */
[data-action] {
  cursor: pointer !important;
}

[data-action]:hover {
  filter: drop-shadow(0 6px 16px rgba(48, 66, 84, 0.3));
}

/* ==========================================================================
   Continuous Ambient Animations Across All 9 Pages (Child Elements Only)
   ========================================================================== */

/* --- Page 1: Cover --- */
/* Raccoon Dancing Groove (applied to child img only) */
#page-1 #LBrwpsDBrQsDhkdq img {
  animation: raccoonDance 3.2s ease-in-out infinite alternate;
  transform-origin: center bottom;
}

@keyframes raccoonDance {
  0%, 100% {
    transform: rotate(0deg) translateY(0);
  }
  50% {
    transform: rotate(5deg) translateY(-6px) scale(1.03);
  }
}

/* Post Stamp Subtle Float (applied to child img only) */
#page-1 #LB7n9rtdV18qB4y3 img {
  animation: stampFloat 4s ease-in-out infinite alternate;
}

@keyframes stampFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

/* Subtle Sticker Wobble */
#page-1 #LBXwyL3S8HCLhyqm img,
#page-1 #LBdjM3pr2gQXRLZv img {
  animation: stickerWobble 3.5s ease-in-out infinite alternate;
}

@keyframes stickerWobble {
  0%, 100% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(3deg) scale(1.03);
  }
}

/* Star Pin Twinkle */
#page-1 #LBlcswg3ZyXGJcd7 img {
  animation: starTwinkle 2.4s ease-in-out infinite alternate;
}

@keyframes starTwinkle {
  0%, 100% {
    transform: scale(1);
    filter: drop-shadow(0 0 2px rgba(255, 215, 0, 0.4));
  }
  50% {
    transform: scale(1.08);
    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8));
  }
}

/* --- Page 2: Blow out the Candles --- */
/* Authentic candlelight glow and breathing pulse applied directly to child cake image */
#page-2 #__id8 img {
  animation: cakeGlow 2.5s ease-in-out infinite alternate;
  transform-origin: center center;
}

@keyframes cakeGlow {
  0%, 100% {
    filter: drop-shadow(0 -4px 12px rgba(255, 185, 20, 0.45));
    transform: scale(1);
  }
  50% {
    filter: drop-shadow(0 -8px 24px rgba(255, 195, 30, 0.8));
    transform: scale(1.02);
  }
}

#page-2 #__id8:hover img {
  transform: scale(1.05) translateY(-4px) !important;
  filter: drop-shadow(0 -10px 30px rgba(255, 200, 40, 0.95)) !important;
  transition: transform 0.25s ease, filter 0.25s ease;
}

/* Disco Balls Swinging */
#page-2 #LBQ5lxfHkNlVf5Qy img,
#page-3 #LBnQ3kQDSxdmqQnB img {
  animation: discoSwingLeft 3.6s ease-in-out infinite alternate;
  transform-origin: top center;
}

#page-2 #LBGqlql2pWF2cd8P img,
#page-3 #LBm7YSClNr3LhF2J img {
  animation: discoSwingRight 3.2s ease-in-out infinite alternate;
  transform-origin: top center;
}

@keyframes discoSwingLeft {
  0%, 100% {
    transform: rotate(-5deg);
  }
  50% {
    transform: rotate(5deg);
  }
}

@keyframes discoSwingRight {
  0%, 100% {
    transform: rotate(5deg);
  }
  50% {
    transform: rotate(-5deg);
  }
}

/* Conga Line Puppies Rhythmic Hop */
#page-2 #LBjFScP3XnQRsKnV img,
#page-3 #LB1hpdhXrQ87zRDT img {
  animation: puppyHop 1.4s ease-in-out infinite;
}

#page-2 #LB0Vny1spdPW41D7 img,
#page-3 #LBKynv5XS7h6Xs57 img {
  animation: puppyHop 1.4s ease-in-out infinite 0.25s;
}

@keyframes puppyHop {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* "Click on the cake" Prompt Pulse (applied to text container) */
#page-2 #LB2tCCZmRxCS9L7W .aF9o6Q {
  animation: promptPulse 2s ease-in-out infinite;
}

@keyframes promptPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.9;
  }
  50% {
    transform: scale(1.06);
    opacity: 1;
  }
}

/* --- Page 4: Choose Yes / No --- */
/* Balloon Float */
#page-4 #LBHgSvNpyg0rmM8r img {
  animation: balloonFloat 3.5s ease-in-out infinite alternate;
}

@keyframes balloonFloat {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(2deg);
  }
}

/* Yes & No Cloud Buttons Interactive Feedback */
#page-4 #LBhM4q7jtkZ1wZ42,
#page-4 #LBszTNXk5TTk3pSX {
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease;
}

#page-4 #LBhM4q7jtkZ1wZ42:hover {
  transform: translate(319.724px, 566.228px) scale(1.08) !important;
  filter: drop-shadow(0 12px 24px rgba(100, 160, 240, 0.5));
}

#page-4 #LBszTNXk5TTk3pSX:hover {
  transform: translate(805.668px, 566.228px) scale(1.08) !important;
  filter: drop-shadow(0 12px 24px rgba(255, 120, 140, 0.5));
}

/* --- Page 5: Crying Kitten --- */
/* Crying Kitten Subtle Sob Breathing (applied strictly to child image) */
#page-5 #LB3mbLB189n1l3B1 img {
  animation: kittenSob 2.4s ease-in-out infinite;
}

@keyframes kittenSob {
  0%, 100% {
    transform: scale(1) translateY(0);
  }
  50% {
    transform: scale(0.99) translateY(2px);
  }
}

/* OKAY Retry Button Interactive Hover (applied to parent button container with native coordinates) */
#page-5 #LBgYl725qd7hfLQ4 {
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease;
}

#page-5 #LBgYl725qd7hfLQ4:hover {
  transform: translate(567.8px, 587.726px) scale(1.08) !important;
  filter: drop-shadow(0 12px 24px rgba(74, 163, 240, 0.5));
}

/* --- Page 6: Choose a Gift (3 Gifts Menu) --- */
#page-6 #__id0 img {
  animation: giftFloat 3.2s ease-in-out infinite alternate;
}

#page-6 #__id4 img {
  animation: giftFloat 3.6s ease-in-out infinite alternate 0.4s;
}

#page-6 #__id8 img {
  animation: giftFloat 3.4s ease-in-out infinite alternate 0.8s;
}

@keyframes giftFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

#page-6 #__id0:hover img,
#page-6 #__id4:hover img,
#page-6 #__id8:hover img {
  transform: translateY(-12px) scale(1.06) !important;
  transition: transform 0.25s ease;
}

[data-action="open-gift-1"]:hover,
[data-action="open-gift-2"]:hover,
[data-action="open-gift-3"]:hover {
  filter: drop-shadow(0 15px 30px rgba(48, 66, 84, 0.45)) !important;
}

/* --- Page 7: Gift 1 (Polaroids & Clipboard Love Letter) --- */
#page-7 #LBxQHKnc3Ldz7mMM img {
  animation: polaroidSway 4.5s ease-in-out infinite alternate;
  transform-origin: top center;
}

#page-7 #LBHkhYJqnRwX8kyj img {
  animation: polaroidSway 4.2s ease-in-out infinite alternate-reverse;
  transform-origin: top center;
}

@keyframes polaroidSway {
  0%, 100% {
    transform: rotate(-2.5deg);
  }
  50% {
    transform: rotate(2.5deg);
  }
}

/* --- Page 8: Gift 2 (Kitten, Flowers & Film Strip) --- */
#page-8 #LBwM3G1Xz63cfZgS img {
  animation: kittenBouquetFloat 3.8s ease-in-out infinite alternate;
}

@keyframes kittenBouquetFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* Beating Heart Icon */
.pulsing-heart,
#page-8 #LB7C5lgRhY13170K {
  animation: heartBeating 1.2s ease-in-out infinite !important;
  transform-origin: center center;
}

@keyframes heartBeating {
  0%, 100% { transform: scale(1); }
  15% { transform: scale(1.18); }
  30% { transform: scale(1); }
  45% { transform: scale(1.14); }
}

/* Floating Heart Bubble Particles for Page 8 */
.floating-heart-bubble {
  position: absolute;
  pointer-events: none;
  opacity: 0;
  filter: drop-shadow(0 2px 8px rgba(255, 105, 180, 0.4));
  animation: heartBubbleRise 6.5s cubic-bezier(0.25, 1, 0.5, 1) infinite;
  z-index: 50;
}

@keyframes heartBubbleRise {
  0% {
    transform: translateY(0) scale(0.6) rotate(0deg);
    opacity: 0;
  }
  20% {
    opacity: 0.85;
  }
  80% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-720px) scale(1.25) rotate(35deg);
    opacity: 0;
  }
}

/* --- Page 9: Gift 3 (Scrapbook, Star Pin & Tamagotchi) --- */
#page-9 #LBFvr1n8hvBbKzmV img {
  animation: starPinSwing 3s ease-in-out infinite alternate;
  transform-origin: top center;
}

@keyframes starPinSwing {
  0%, 100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: rotate(4deg);
  }
}

#page-9 #LB7QPJtRqD47FwlD img {
  animation: tamagotchiSway 3.5s ease-in-out infinite alternate;
}

@keyframes tamagotchiSway {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-6px) scale(1.02);
  }
}

/* Typewriter caret animation */
.typewriter-caret {
  display: inline-block;
  width: 2.5px;
  height: 1.1em;
  background-color: var(--primary-blue);
  margin-left: 2px;
  vertical-align: text-bottom;
  animation: blink 0.8s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

"""

new_content = content[:start_idx] + replacement + content[end_idx:]
with open('styles.css', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('Successfully patched styles.css!')

