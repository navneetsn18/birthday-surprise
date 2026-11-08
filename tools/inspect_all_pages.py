import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

with open("media_map.json") as f:
    media_map = json.load(f)

# Fonts map
fonts_list = boot["page"].get("B", [])
font_map = {}
for f in fonts_list:
    fid = f.get("A")
    fname = f.get("C")
    font_map[fid] = fname
print("Fonts:", font_map)

# Page dimensions
design_meta = boot["page"]["A"]["C"]
print("Design Dimensions:", design_meta) # usually 1366 x 768 or similar

pages_meta = boot["page"]["Z"]["g"]
pages_data = boot["page"]["A"]["A"]

def parse_page(idx):
    meta = pages_meta[idx]
    page = pages_data[idx]
    elem0 = page["t"][0]
    
    print(f"\n=======================================================")
    print(f"PAGE {idx}: Path='{meta.get('L')}', Title='{meta.get('O')}', PageID={meta.get('K')}")
    print(f"=======================================================")
    
    layers = elem0.get("E", [])
    for l_idx, layer in enumerate(layers):
        l_type = layer.get("A?") # I: image, K: text, H: shape/container, J: group/svg
        x = layer.get("A")
        y = layer.get("B")
        w = layer.get("C")
        h = layer.get("D")
        rot = layer.get("E", 0)
        opacity = layer.get("F", 1.0)
        
        # Check link
        link = None
        if "G" in layer and isinstance(layer["G"], str) and layer["G"].startswith("#"):
            link = layer["G"]
        elif "f" in layer and isinstance(layer["f"], list):
            for item in layer["f"]:
                if isinstance(item, dict):
                    # deep search Q
                    s = json.dumps(item)
                    import re
                    m = re.findall(r'"#page-\d+"', s)
                    if m:
                        link = m[0].strip('"')
        
        # Check animation
        anim = layer.get("W")
        
        # Image info
        img_info = None
        if l_type == "I":
            b_field = layer.get("B", {})
            if isinstance(b_field, dict):
                a_inner = b_field.get("A", {})
                if isinstance(a_inner, dict):
                    img_id = a_inner.get("A")
                    if img_id in media_map:
                        img_info = media_map[img_id]
                    else:
                        img_info = {"id": img_id}
                # Check clip / crop
                crop = b_field.get("B")
                flip_h = b_field.get("G", False)
                flip_v = b_field.get("H", False)
        
        # Text info
        text_info = []
        if l_type == "K":
            # Text runs
            c_field = layer.get("C", {})
            if isinstance(c_field, dict):
                texts = c_field.get("A", [])
                styles = c_field.get("C", [])
                for t_idx, txt in enumerate(texts):
                    style = styles[t_idx] if t_idx < len(styles) else {}
                    font_key = style.get("C", "").split(",")[0]
                    font_name = font_map.get(font_key, font_key)
                    font_size = style.get("G")
                    color = style.get("M")
                    align = style.get("c")
                    weight = style.get("q")
                    text_info.append({
                        "text": txt.strip(),
                        "font": font_name,
                        "size": font_size,
                        "color": color,
                        "align": align,
                        "weight": weight
                    })
        
        # Shape info
        shape_info = None
        if l_type == "H":
            # shape color in b or similar
            shape_info = {
                "color": layer.get("b"),
                "border": layer.get("y"),
                "corner_radius": layer.get("c")
            }
            
        print(f"Layer {l_idx:2d} [{l_type}]: pos=({x}, {y}) size=({w}x{h}) rot={rot} link={link} anim={anim}")
        if img_info:
            print(f"   Image: {img_info.get('url')} ({img_info.get('width')}x{img_info.get('height')})")
        if text_info:
            for ti in text_info:
                print(f"   Text: \"{ti['text']}\" [{ti['font']}, {ti['size']}, color={ti['color']}, align={ti['align']}]")
        if shape_info and any(shape_info.values()):
            print(f"   Shape: {shape_info}")

for i in range(len(pages_data)):
    parse_page(i)
