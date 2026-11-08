import re

for i in range(1, 10):
    fpath = f"rendered_dom/page-{i}.html"
    with open(fpath) as f:
        html = f.read()
    
    # extract the section
    m = re.search(r'(<section\s+id="[^"]+"\s+class="[^"]+"[^>]*>.*?</section>)', html, re.DOTALL)
    if m:
        sec = m.group(1)
        print(f"page-{i}: section length = {len(sec)}")
        # count images inside section
        imgs = re.findall(r'<img[^>]+src="([^"]+)"', sec)
        print(f"  Images in section: {len(imgs)}")
        for img in imgs[:5]:
            print(f"    src: {img}")
    else:
        print(f"page-{i}: No section match")
