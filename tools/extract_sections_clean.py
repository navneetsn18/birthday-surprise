import re, os

# Map image filenames to slots
# Boy photos:
# 8f4399ac68b4198a5ef2dcbb0eec4224.jpg -> coverPhoto (Page 1)
# 0e621821ffcd5a75d8b03b90de1edbe0.jpg -> gift1Photo1 (Page 7) & gift2Film3 (Page 8)
# 32d3ba5c073326b37a219420ed78f9b1.jpg -> gift1Photo2 (Page 7) & gift3StarPhoto (Page 9)
# 7da49a0c2017342898c56fa7ea278d65.jpg -> gift2Film1 (Page 8) & gift3TamagotchiPhoto (Page 9)
# 2d26fa6f4f5d96b95ccd30659d1fb414.jpg -> gift2Film2 (Page 8)

for p_num in range(1, 10):
    fpath = f"rendered_dom/page-{p_num}.html"
    with open(fpath) as f:
        html = f.read()
    
    # Extract the main section
    m = re.search(r'(<section\s+id="[^"]+"\s+class="[^"]+"[^>]*>.*?</section>)', html, re.DOTALL)
    if not m:
        print(f"Failed to find section in page-{p_num}")
        continue
    sec_html = m.group(1)
    
    # Replace external URLs with local asset paths
    sec_html = sec_html.replace("https://mrdoleysholey.my.canva.site/dahxdltegpy/_assets/", "assets/")
    sec_html = sec_html.replace("_assets/", "assets/")
    
    # Save clean section
    os.makedirs("extracted_sections", exist_ok=True)
    with open(f"extracted_sections/page_{p_num}.html", "w") as out:
        out.write(sec_html)
    print(f"Extracted page_{p_num}.html ({len(sec_html)} chars)")
