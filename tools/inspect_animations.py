import json

with open("detailed_pages_report.json") as f:
    pages = json.load(f)

for p in pages:
    print(f"\n=== PAGE {p['page_idx']} ({p['path']}) ===")
    if p.get("page_anim"):
        print("  Page animation:", p.get("page_anim"))
    for l in p["layers"]:
        if l.get("anim"):
            print(f"  Layer {l['layer_idx']} ({l['type']}) anim:", l["anim"])
        if l.get("link"):
            print(f"  Layer {l['layer_idx']} ({l['type']}) link:", l["link"])
