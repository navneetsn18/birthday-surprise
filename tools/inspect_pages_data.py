import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages_data = boot["page"]["A"]["A"]
print(f"Number of page entries: {len(pages_data)}")

for i, p in enumerate(pages_data):
    print(f"--- Page index {i} ---")
    print("Keys:", list(p.keys()))
    print("Id/Key:", p.get("A"), p.get("B"), p.get("C"))
    # Let's inspect sub-keys
    for k in p:
        val = p[k]
        if isinstance(val, list):
            print(f"  {k} (list): len={len(val)}")
        elif isinstance(val, dict):
            print(f"  {k} (dict): keys={list(val.keys())[:10]}")
        else:
            print(f"  {k} = {val}")
