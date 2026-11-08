import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages_data = boot["page"]["A"]["A"]
for i, p in enumerate(pages_data):
    t_list = p.get("t", [])
    print(f"\n================ Page {i} (id: {p.get('a')}) ================")
    print("t elements count:", len(t_list))
    for j, elem in enumerate(t_list):
        print(f"  Element {j}: keys={list(elem.keys())}")
        for k in elem:
            val = elem[k]
            if isinstance(val, (dict, list)):
                print(f"    {k} ({type(val).__name__}) len={len(val)}")
            else:
                print(f"    {k} = {val}")
