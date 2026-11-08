import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

fonts = boot["page"].get("I", {}).get("A", [])
print(f"Fonts in bootstrap.page.I.A: {len(fonts)}")

font_faces = []
for f in fonts:
    family = f.get("C")
    variants = f.get("D", [])
    for v in variants:
        style = v.get("style", "NORMAL")
        weight = v.get("weight", 400)
        files = v.get("files", [])
        for fi in files:
            url = fi.get("url")
            # get base filename
            base = url.split("/")[-1]
            font_faces.append({
                "family": family,
                "weight": weight,
                "style": "italic" if "ITALIC" in style else "normal",
                "file": f"assets/fonts/{base}"
            })

for ff in font_faces:
    print(ff)
