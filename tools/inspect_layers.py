import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages_data = boot["page"]["A"]["A"]
for page_idx in [0, 1]:
    elem0 = pages_data[page_idx]["t"][0]
    e_list = elem0.get("E", [])
    print(f"\n--- Page {page_idx} layers ({len(e_list)}) ---")
    for j, layer in enumerate(e_list):
        l_type = layer.get("A?")
        l_id = layer.get("a")
        print(f"  Layer {j}: type={l_type}, id={l_id}, keys={list(layer.keys())}")
        # print some info about texts, images, etc.
        if "C" in layer:
            print(f"    C: {layer['C']}")
        if "D" in layer:
            print(f"    D: {layer['D']}")
        if "g" in layer:
            print(f"    g: {layer['g']}")
        if "K" in layer:
            print(f"    K: {layer['K']}")
