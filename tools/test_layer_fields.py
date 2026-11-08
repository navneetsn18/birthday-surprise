import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

page0 = boot["page"]["A"]["A"][0]["t"][0]["E"]
for i, l in enumerate(page0):
    print(f"Layer {i} (type {l.get('A?')}):")
    for k in ["a", "b", "c", "d", "e", "f", "B"]:
        if k in l:
            print(f"   {k}: {str(l[k])[:100]}")
