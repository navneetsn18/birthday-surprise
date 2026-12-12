/**
 * Birthday Website Configuration
 * --------------------------------
 * Easily customize all photos, text, and settings for your girlfriend!
 * Any photo can be replaced by changing the path below or using the built-in
 * "Customize" toolbar on the website.
 */

window.BDAY_CONFIG = {
  // Recipient details
  recipientName: "My Dearest Girl",

  // Custom Photo Slots
  // You can point these to your own image files in assets/media/ or any local folder
  photos: {
    // Page 1: Main Cover Photo inside the scalloped stamp frame
    coverPhoto: "assets/media/girl_cover.jpg",

    // Page 7: Gift 1 (Top denim frame on the right)
    gift1TopPhoto: "assets/media/girl_gift1_top.jpg",

    // Page 7: Gift 1 (Bottom denim frame on the right)
    gift1BottomPhoto: "assets/media/girl_gift1_bottom.jpg",

    // Page 8: Gift 2 (Top photo in the vintage film strip)
    gift2FilmTop: "assets/media/girl_gift2_top.jpg",

    // Page 8: Gift 2 (Middle photo in the vintage film strip)
    gift2FilmMiddle: "assets/media/girl_gift2_mid.jpg",

    // Page 8: Gift 2 (Bottom photo in the vintage film strip)
    gift2FilmBottom: "assets/media/girl_gift2_bot.jpg",

    // Page 9: Gift 3 (Left scrapbook page: Star tag photo with safety pin)
    gift3StarTagPhoto: "assets/media/girl_gift3_star.jpg",

    // Page 9: Gift 3 (Left scrapbook page: Photo inside the Tamagotchi screen)
    gift3TamagotchiPhoto: "assets/media/girl_gift3_tamagotchi.jpg",

    // Page 9: Gift 3 (Left scrapbook page: Photo inside the bottom scalloped frame)
    gift3ScrapbookPhoto: "assets/media/girl_gift3_scrapbook.jpg"
  },

  // Custom Letter Texts
  letters: {
    gift1Letter: `Dear Pallavi,
I've been trying to find the right words to tell you how much you mean to me, and I keep coming back to the simplest truth: you make my ordinary days feel extraordinary.

I love the little things about you that you probably don't even notice. The way you laugh, the way you care, the way you make everything feel okay just by being there. I love how I can talk to you about absolutely nothing and still never get bored. And even after all this time, you still give me butterflies in ways I can't really explain.

Thank you for being my favorite person to talk to, my favorite person to be quiet with, and my favorite person to build a life alongside. Every day with you feels like a gift I didn't know I needed until I had it.`,

    gift3Letter: `Happy birthday to the girl who makes my world brighter. I don't say it enough, but I'm endlessly grateful for your kindness, your beauty, and the way you love me so effortlessly.

Watching you grow, chase your dreams, and stay true to yourself inspires me every day. I hope this new year brings you success, peace, and all the joy you give so freely to others.

Thank you for being exactly who you are. I love you more than words could ever capture, my love.`
  },

  // Audio settings (continuous background music + synthesized SFX)
  soundEnabled: true
};
