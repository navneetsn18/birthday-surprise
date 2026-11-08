import os

pages_html = []
for p_num in range(1, 10):
    fpath = f"extracted_sections/page_{p_num}_tagged.html"
    with open(fpath) as f:
        content = f.read()
    
    active_class = " active" if p_num == 1 else ""
    page_block = f"""
    <!-- ================= PAGE {p_num} ================= -->
    <div class="bday-page{active_class}" id="page-{p_num}" data-page="{p_num}">
      {content}
    </div>
    """
    pages_html.append(page_block)

all_pages_markup = "\n".join(pages_html)

index_template = f"""<!DOCTYPE html>
<html lang="en" class="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Happy Birthday! 🎂✨</title>
  <!-- Original Canva Font & Utility Styles -->
  <link rel="stylesheet" href="canva-bundle.css" />
  <!-- Enhanced Animations & Interactive Overlay Styles -->
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="light">
  <div id="app-viewport">
    <div id="canvas-stage">
      <!-- Full Canvas Confetti Overlay -->
      <canvas id="confetti-canvas"></canvas>

      <!-- Pages Container -->
      {all_pages_markup}

      <!-- Dynamic Interactive Overlays (Candle Flames, Falling Tears, Particles) -->
      <div id="interactive-overlays"></div>

      <!-- Floating Navigation Pill for Sub-Pages -->
      <div id="nav-pill" class="nav-pill-container" style="display: none;">
        <button id="btn-back-gifts" class="nav-pill-btn" onclick="goToPage(6)">
          <span>🎁</span> Choose Another Gift
        </button>
        <button id="btn-start-over" class="nav-pill-btn" onclick="goToPage(1)">
          <span>🔄</span> Replay
        </button>
      </div>
    </div>
  </div>

  <!-- Bottom Left Trigger: Photo & Letter Customizer -->
  <button id="btn-open-customizer" class="customizer-trigger-btn" onclick="openCustomizer()">
    <span>✨</span> Customize Photos & Text
  </button>

  <!-- Bottom Right Trigger: Sound Toggle -->
  <button id="btn-sound-toggle" class="sound-toggle-btn" onclick="toggleSound()">
    <span id="sound-icon">🔊</span> <span id="sound-text">Sound ON</span>
  </button>

  <!-- Photo & Letter Customizer Modal -->
  <div id="customizer-modal">
    <div class="customizer-card">
      <div class="customizer-header">
        <h2>✨ Customize Birthday Website</h2>
        <button class="customizer-close" onclick="closeCustomizer()">&times;</button>
      </div>
      <div class="customizer-body">
        <div class="customizer-section-title">
          <span>📸</span> Replace Photos (8 Slots)
        </div>
        <p style="font-size: 13px; color: #718096; margin-bottom: 16px;">
          Click "Change Photo" or drag and drop any image to replace it. Changes take effect immediately!
        </p>
        
        <div class="photo-grid">
          <!-- Slot 1: Cover Photo -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Page 1: Cover Stamp</div>
            <img class="photo-slot-preview" data-preview-slot="coverPhoto" src="assets/media/8f4399ac68b4198a5ef2dcbb0eec4224.jpg" alt="Cover Photo" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'coverPhoto')" />
            </label>
          </div>

          <!-- Slot 2: Gift 1 Top -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 1: Top Denim Frame</div>
            <img class="photo-slot-preview" data-preview-slot="gift1TopPhoto" src="assets/media/9a36de7b4d225b5be0850dbaf7ed1314.jpg" alt="Gift 1 Top" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift1TopPhoto')" />
            </label>
          </div>

          <!-- Slot 3: Gift 1 Bottom -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 1: Bottom Denim Frame</div>
            <img class="photo-slot-preview" data-preview-slot="gift1BottomPhoto" src="assets/media/7f01a6113e0c2307d986b2e32cf80270.jpg" alt="Gift 1 Bottom" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift1BottomPhoto')" />
            </label>
          </div>

          <!-- Slot 4: Gift 2 Film Top -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 2: Film Strip Top</div>
            <img class="photo-slot-preview" data-preview-slot="gift2FilmTop" src="assets/media/f0bb9fd07a59b577b5f3dbd2c8c39f41.jpg" alt="Gift 2 Film Top" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift2FilmTop')" />
            </label>
          </div>

          <!-- Slot 5: Gift 2 Film Middle -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 2: Film Strip Middle</div>
            <img class="photo-slot-preview" data-preview-slot="gift2FilmMiddle" src="assets/media/32d3ba5c073326b37a219420ed78f9b1.jpg" alt="Gift 2 Film Middle" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift2FilmMiddle')" />
            </label>
          </div>

          <!-- Slot 6: Gift 2 Film Bottom -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 2: Film Strip Bottom</div>
            <img class="photo-slot-preview" data-preview-slot="gift2FilmBottom" src="assets/media/2d26fa6f4f5d96b95ccd30659d1fb414.jpg" alt="Gift 2 Film Bottom" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift2FilmBottom')" />
            </label>
          </div>

          <!-- Slot 7: Gift 3 Star Tag -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 3: Star Tag Photo</div>
            <img class="photo-slot-preview" data-preview-slot="gift3StarTagPhoto" src="assets/media/e8a101a5be2899986c90e2f872443a05.jpg" alt="Gift 3 Star Tag" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift3StarTagPhoto')" />
            </label>
          </div>

          <!-- Slot 8: Gift 3 Tamagotchi -->
          <div class="photo-slot-card">
            <div class="photo-slot-title">Gift 3: Tamagotchi Photo</div>
            <img class="photo-slot-preview" data-preview-slot="gift3TamagotchiPhoto" src="assets/media/0e621821ffcd5a75d8b03b90de1edbe0.jpg" alt="Gift 3 Tamagotchi" />
            <label class="photo-slot-btn">
              Change Photo
              <input type="file" class="photo-slot-file-input" accept="image/*" onchange="handlePhotoUpload(event, 'gift3TamagotchiPhoto')" />
            </label>
          </div>
        </div>

        <div class="customizer-section-title">
          <span>💌</span> Customize Letters & Messages
        </div>

        <div style="margin-bottom: 16px;">
          <label style="font-size: 13px; font-weight: 600; color: #4a5568; display: block; margin-bottom: 6px;">
            Recipient Name:
          </label>
          <input type="text" id="cust-recipient-name" value="My Dearest [Name]" style="width: 100%; padding: 8px 12px; border: 1.5px solid #cbd5e0; border-radius: 8px; font-size: 14px;" oninput="updateRecipientName(this.value)" />
        </div>

        <div style="margin-bottom: 16px;">
          <label style="font-size: 13px; font-weight: 600; color: #4a5568; display: block; margin-bottom: 6px;">
            Gift 1 Letter Text:
          </label>
          <textarea id="cust-letter-1" rows="5" style="width: 100%; padding: 8px 12px; border: 1.5px solid #cbd5e0; border-radius: 8px; font-size: 13px; line-height: 1.5;" oninput="updateLetter1(this.value)"></textarea>
        </div>

        <div style="margin-bottom: 16px;">
          <label style="font-size: 13px; font-weight: 600; color: #4a5568; display: block; margin-bottom: 6px;">
            Gift 3 Scrapbook Letter Text:
          </label>
          <textarea id="cust-letter-3" rows="5" style="width: 100%; padding: 8px 12px; border: 1.5px solid #cbd5e0; border-radius: 8px; font-size: 13px; line-height: 1.5;" oninput="updateLetter3(this.value)"></textarea>
        </div>
      </div>

      <div class="customizer-footer">
        <button class="btn-secondary" onclick="resetDefaults()">Reset to Defaults</button>
        <button class="btn-secondary" onclick="exportConfig()">Export config.js</button>
        <button class="btn-primary" onclick="closeCustomizer()">Done & Enjoy</button>
      </div>
    </div>
  </div>

  <!-- Load Config & Application Engine -->
  <script src="config.js"></script>
  <script src="app.js"></script>
</body>
</html>
"""

with open("index.html", "w") as out:
    out.write(index_template)

print(f"Generated index.html ({len(index_template)} chars)")
