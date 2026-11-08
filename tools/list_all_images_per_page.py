import re

for p_num in range(1, 10):
    with open(f"extracted_sections/page_{p_num}.html") as f:
        content = f.read()
    
    srcs = re.findall(r'<img[^>]+src="([^"]+)"', content)
    print(f"\n--- Page {p_num} ({len(srcs)} images) ---")
    for s in srcs:
        fname = s.split("/")[-1]
        print(f"  {fname}")
