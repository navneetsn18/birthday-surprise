import re

slots_mapping = {
    # Page 1
    "8f4399ac68b4198a5ef2dcbb0eec4224.jpg": "coverPhoto",
    # Page 7
    "9a36de7b4d225b5be0850dbaf7ed1314.jpg": "gift1TopPhoto",
    "7f01a6113e0c2307d986b2e32cf80270.jpg": "gift1BottomPhoto",
    # Page 8
    "f0bb9fd07a59b577b5f3dbd2c8c39f41.jpg": "gift2FilmTop",
    "32d3ba5c073326b37a219420ed78f9b1.jpg": "gift2FilmMiddle",
    "2d26fa6f4f5d96b95ccd30659d1fb414.jpg": "gift2FilmBottom",
    # Page 9
    "e8a101a5be2899986c90e2f872443a05.jpg": "gift3StarTagPhoto",
    "0e621821ffcd5a75d8b03b90de1edbe0.jpg": "gift3TamagotchiPhoto"
}

for p_num in range(1, 10):
    with open(f"extracted_sections/page_{p_num}.html") as f:
        html = f.read()
    
    # Tag photo images with data-slot
    for filename, slot in slots_mapping.items():
        if filename in html:
            # Add data-slot attribute to the img tag
            pattern = re.compile(rf'(<img\b[^>]*src="[^"]*{re.escape(filename)}"[^>]*)>', re.IGNORECASE)
            html = pattern.sub(rf'\1 data-slot="{slot}">', html)
            print(f"Tagged {slot} in page_{p_num}")
            
    # Also tag interactive elements
    if p_num == 1:
        # Click anywhere on page 1
        html = html.replace('<section ', '<section data-action="next-page" style="cursor: pointer;" ')
    elif p_num == 2:
        # Cake image: 09a443278b31bd865cae4542ae22295b.png
        html = re.sub(
            r'(<img\b[^>]*src="[^"]*09a443278b31bd865cae4542ae22295b\.png"[^>]*)>',
            r'\1 data-action="blow-candles" style="cursor: pointer; transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);">',
            html
        )
    elif p_num == 3:
        # Cake blown out: b1dee7f2cea3aa95b9dc54d5a8ccc1fa.png
        html = html.replace('<section ', '<section data-action="next-page" style="cursor: pointer;" ')
    elif p_num == 4:
        # YES button (around #page-5 in Canva) and NO button (around #page-4 in Canva)
        # Let us find the links
        html = html.replace('href="#page-5"', 'href="javascript:void(0)" data-action="choose-yes"')
        html = html.replace('href="#page-4"', 'href="javascript:void(0)" data-action="choose-no"')
    elif p_num == 5:
        # OKAY button
        html = html.replace('href="#page-3"', 'href="javascript:void(0)" data-action="retry-gifts"')
    elif p_num == 6:
        # Gift 1, Gift 2, Gift 3
        html = html.replace('href="#page-6"', 'href="javascript:void(0)" data-action="open-gift-1"')
        html = html.replace('href="#page-7"', 'href="javascript:void(0)" data-action="open-gift-2"')
        html = html.replace('href="#page-8"', 'href="javascript:void(0)" data-action="open-gift-3"')
    elif p_num in [7, 8, 9]:
        # Return to gifts menu
        html = html.replace('href="#page-5"', 'href="javascript:void(0)" data-action="back-to-gifts"')
        html = html.replace('href="#page-0"', 'href="javascript:void(0)" data-action="back-to-home"')

    with open(f"extracted_sections/page_{p_num}_tagged.html", "w") as out:
        out.write(html)

print("Tagged all sections!")
