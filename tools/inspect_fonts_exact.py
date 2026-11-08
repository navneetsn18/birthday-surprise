import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

fonts = boot["page"].get("I", {}).get("A", [])
print(f"Total font definitions: {len(fonts)}")

for font in fonts:
    fid = font.get("A")
    version = font.get("B", 0)
    canonical = font.get("C")
    css_name = f"{fid}_{version}"
    print(f"\nFont ID: {fid}, Version: {version} => CSS font-family: '{css_name}' or '{canonical}'")
    variants = font.get("D", [])
    for v in variants:
        style = v.get("style")
        weight = v.get("weight")
        files = v.get("files", [])
        for fi in files:
            print(f"   style={style}, weight={weight}, url={fi.get('url')}")
