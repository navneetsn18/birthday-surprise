import glob, re

for fpath in sorted(glob.glob("rendered_dom/*.html")):
    with open(fpath) as f:
        html = f.read()
    sections = re.findall(r'<section\s+id="([^"]+)"[^>]*>', html)
    print(f"{fpath}: sections found = {sections}")
