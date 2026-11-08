import json, re

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

# Search for animation configs in bootstrap
pages_data = boot["page"]["A"]["A"]
for i, p in enumerate(pages_data):
    elem0 = p["t"][0]
    print(f"Page {i}:")
    # inspect any animation properties
    for k in ["W", "X", "Y", "Z", "K"]:
        if k in elem0 and elem0[k]:
            print(f"  elem0[{k}] = {elem0[k]}")
    for j, l in enumerate(elem0.get("E", [])):
        for k in ["W", "X", "T"]:
            if k in l and l[k]:
                print(f"  layer {j}[{k}] = {l[k]}")
