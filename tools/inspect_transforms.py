import re

with open("rendered_dom/page-2.html") as f:
    html = f.read()

# search for inline styles with transform or width
transforms = re.findall(r'style="([^"]*transform[^"]*)"', html)
print(f"Found {len(transforms)} style with transform")
for t in transforms[:15]:
    print(" ", t)
