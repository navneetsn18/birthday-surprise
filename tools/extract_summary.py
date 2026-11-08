import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages_meta = boot["page"]["Z"]["g"]
pages_data = boot["page"]["A"]["A"]

print(f"Total pages: {len(pages_data)}")

full_summary = []

for idx, (meta, page) in enumerate(zip(pages_meta, pages_data)):
    p_info = {
        "index": idx,
        "path": meta.get("L"),
        "id": meta.get("K"),
        "title": meta.get("O"),
        "layers": []
    }
    
    t_list = page.get("t", [])
    if t_list:
        elem0 = t_list[0]
        # check page animation or transitions
        p_info["W"] = elem0.get("W")
        p_info["K"] = elem0.get("K")
        p_info["animation"] = elem0.get("C") # or similar
        layers = elem0.get("E", [])
        for l_idx, layer in enumerate(layers):
            layer_info = {
                "layer_idx": l_idx,
                "type": layer.get("A?"), # e.g. 'K' for text, 'I' for image, 'H' for shape/rect, 'J' for svg/icon
                "pos_x": layer.get("A"),
                "pos_y": layer.get("B"),
                "width": layer.get("C"),
                "height": layer.get("D"),
                "rotation": layer.get("E"),
                "opacity": layer.get("F"),
                "animation": layer.get("W"), # animation field
            }
            # check link
            if "a" in layer and isinstance(layer["a"], dict):
                layer_info["link"] = layer["a"]
            if "b" in layer and isinstance(layer["b"], dict):
                layer_info["link_b"] = layer["b"]
                
            # Text content
            # In Layer K (text), text strings are in layer['id']['C']['A'] or layer['b']['C']['A']
            # Let's search recursively for text strings
            texts = []
            def find_texts(obj):
                if isinstance(obj, dict):
                    for k, v in obj.items():
                        if k == "A" and isinstance(v, list) and v and isinstance(v[0], str):
                            texts.extend(v)
                        else:
                            find_texts(v)
                elif isinstance(obj, list):
                    for item in obj:
                        find_texts(item)
            find_texts(layer)
            if texts:
                layer_info["texts"] = [t.strip() for t in texts if t.strip()]
            p_info["layers"].append(layer_info)
            
    full_summary.append(p_info)

with open("website_pages_summary.json", "w") as out:
    json.dump(full_summary, out, indent=2)

print("Saved website_pages_summary.json")
for p in full_summary:
    all_txt = []
    for l in p["layers"]:
        if "texts" in l:
            all_txt.extend(l["texts"])
    print(f"Page {p['index']} ('{p['path']}'): {len(p['layers'])} layers, texts: {all_txt[:4]}")
