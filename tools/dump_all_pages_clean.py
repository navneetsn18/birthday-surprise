import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

with open("media_map.json") as f:
    media_map = json.load(f)

fonts_list = boot["page"].get("B", [])
font_map = {f.get("A"): f.get("C") for f in fonts_list}

pages_meta = boot["page"]["Z"]["g"]
pages_data = boot["page"]["A"]["A"]

for idx, (meta, page) in enumerate(zip(pages_meta, pages_data)):
    print(f"\n==================== PAGE {idx}: {meta.get('L')} ({meta.get('O')}) ====================")
    elem0 = page["t"][0]
    layers = elem0.get("E", [])
    for l_idx, layer in enumerate(layers):
        l_type = layer.get("A?")
        x = layer.get("A")
        y = layer.get("B")
        w = layer.get("C")
        h = layer.get("D")
        rot = layer.get("E", 0)
        
        # Link
        link = layer.get("G")
        if not link and "f" in layer and isinstance(layer["f"], list):
            import re
            m = re.findall(r'"#page-\d+"', json.dumps(layer["f"]))
            if m:
                link = m[0].strip('"')
                
        # Image
        img_id = None
        img_url = None
        if l_type == "I":
            b_field = layer.get("B", {})
            if isinstance(b_field, dict):
                a_inner = b_field.get("A", {})
                if isinstance(a_inner, dict):
                    img_id = a_inner.get("A")
                    if img_id in media_map:
                        img_url = media_map[img_id].get("url")
                        
        # Text
        texts = []
        if l_type == "K":
            c_field = layer.get("C", {})
            if isinstance(c_field, dict):
                raw_texts = c_field.get("A", [])
                styles = c_field.get("C", [])
                for t_idx, t in enumerate(raw_texts):
                    st = styles[t_idx] if t_idx < len(styles) else {}
                    fk = st.get("C", "").split(",")[0]
                    fn = font_map.get(fk, fk)
                    fs = st.get("G")
                    col = st.get("M")
                    texts.append(f"{t.strip()} (font: {fn}, size: {fs}, color: {col})")
                    
        # Shape / Group
        info = f"pos=({x:.1f}, {y:.1f}) size=({w:.1f}x{h:.1f}) rot={rot:.1f}"
        if link:
            info += f" LINK={link}"
        if img_url:
            info += f" IMG={img_url} (id={img_id})"
        if texts:
            info += f" TEXTS={texts}"
        print(f"  L{l_idx:02d} [{l_type}]: {info}")
