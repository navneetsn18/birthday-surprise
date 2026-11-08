import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages = boot["page"]["Z"]["g"]
print(f"Total pages count: {len(pages)}")
for i, p in enumerate(pages):
    k_val = p.get('K')
    l_val = p.get('L')
    o_val = p.get('O')
    print(f"Page {i}: K={k_val}, path='{l_val}', title='{o_val}'")
