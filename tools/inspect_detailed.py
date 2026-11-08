import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

pages_meta = boot["page"]["Z"]["g"]
pages_data = boot["page"]["A"]["A"]

def dump_all():
    report = []
    for idx, (meta, page) in enumerate(zip(pages_meta, pages_data)):
        p_path = meta.get("L")
        p_id = meta.get("K")
        p_title = meta.get("O")
        
        elem0 = page["t"][0]
        page_trans = elem0.get("W")
        
        layers_report = []
        for l_idx, layer in enumerate(elem0.get("E", [])):
            l_type = layer.get("A?")
            # Link target
            # Let's inspect where links point:
            link_target = None
            for key in ["a", "b", "c", "d", "e", "f", "Q", "S", "W"]:
                val = layer.get(key)
                if isinstance(val, dict):
                    # Check if val has page link
                    sval = json.dumps(val)
                    if "page-" in sval or "PB" in sval:
                        link_target = sval
            
            # Animation
            anim = layer.get("W")
            
            # Images
            img_id = None
            if l_type == "I": # Image
                img_data = layer.get("B", {})
                # usually img_data['A']['A'] is the media ID
                if isinstance(img_data, dict):
                    inner_a = img_data.get("A", {})
                    if isinstance(inner_a, dict):
                        img_id = inner_a.get("A")
            
            # Text
            text_runs = []
            if l_type == "K": # Text
                # Text runs are in layer.get('id') or layer['b'] or layer['C']
                # let's find the text string in layer
                def get_strings(obj):
                    res = []
                    if isinstance(obj, dict):
                        if "A" in obj and isinstance(obj["A"], list) and obj["A"] and isinstance(obj["A"][0], str):
                            res.extend(obj["A"])
                        for k, v in obj.items():
                            res.extend(get_strings(v))
                    elif isinstance(obj, list):
                        for x in obj:
                            res.extend(get_strings(x))
                    return res
                text_runs = get_strings(layer)
                text_runs = [t.strip() for t in text_runs if t.strip()]
                
            layers_report.append({
                "layer_idx": l_idx,
                "type": l_type,
                "x": layer.get("A"),
                "y": layer.get("B"),
                "w": layer.get("C"),
                "h": layer.get("D"),
                "rot": layer.get("E"),
                "anim": anim,
                "link": link_target,
                "img_id": img_id,
                "texts": text_runs,
                "raw_keys": list(layer.keys())
            })
            
        report.append({
            "page_idx": idx,
            "path": p_path,
            "id": p_id,
            "page_anim": page_trans,
            "layers": layers_report
        })
    return report

rep = dump_all()
with open("detailed_pages_report.json", "w") as f:
    json.dump(rep, f, indent=2)
print("Saved detailed_pages_report.json")
