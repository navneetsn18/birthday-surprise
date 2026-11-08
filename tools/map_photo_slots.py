import re

# The user photos discovered earlier:
photos = {
    "8f4399ac68b4198a5ef2dcbb0eec4224.jpg": "coverPhoto",
    "0e621821ffcd5a75d8b03b90de1edbe0.jpg": "photo_flowers_or_cafe",
    "32d3ba5c073326b37a219420ed78f9b1.jpg": "photo_night_or_star",
    "7da49a0c2017342898c56fa7ea278d65.jpg": "photo_mirror_or_tamagotchi",
    "2d26fa6f4f5d96b95ccd30659d1fb414.jpg": "photo_paris_balcony",
    "f0bb9fd07a59b577b5f3dbd2c8c39f41.jpg": "photo_optional1",
    "7f01a6113e0c2307d986b2e32cf80270.jpg": "photo_optional2"
}

for p_num in range(1, 10):
    with open(f"extracted_sections/page_{p_num}.html") as f:
        content = f.read()
    
    found = []
    for ph_file, slot_name in photos.items():
        if ph_file in content:
            found.append((ph_file, slot_name))
    if found:
        print(f"Page {p_num} contains photos:")
        for ph_file, slot_name in found:
            print(f"   {slot_name}: {ph_file}")
