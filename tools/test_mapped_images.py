import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

with open("media_map.json") as f:
    media_map = json.load(f)

pages_data = boot["page"]["A"]["A"]
pages_meta = boot["page"]["Z"]["g"]

all_mapped = []

for idx, page in enumerate(pages_data):
    pname = pages_meta[idx].get("L")
    elem0 = page["t"][0]
    for l_idx, layer in enumerate(elem0.get("E", [])):
        l_type = layer.get("A?")
        x = layer.get("A")
        y = layer.get("B")
        w = layer.get("C")
        h = layer.get("D")
        rot = layer.get("E", 0)
        
        m_ids = []
        # check layer['a']
        a_val = layer.get("a")
        if isinstance(a_val, dict):
            # check a_val['B']['A']['A']
            inner = a_val.get("B", {})
            if isinstance(inner, dict):
                sub_a = inner.get("A", {})
                if isinstance(sub_a, dict) and "A" in sub_a:
                    m_ids.append(sub_a["A"])
                sub_i = inner.get("I", {})
                if isinstance(sub_i, dict) and "A" in sub_i:
                    m_ids.append(sub_i["A"])
        elif l_type == "H":
            # check corner radius or shapes
            c_val = layer.get("c", [])
            for c_item in c_val:
                if isinstance(c_item, dict):
                    inner = c_item.get("a", {}).get("B", {})
                    if isinstance(inner, dict):
                        sub_a = inner.get("A", {})
                        if isinstance(sub_a, dict) and "A" in sub_a:
                            m_ids.append(sub_a["A"])
                        sub_i = inner.get("I", {})
                        if isinstance(sub_i, dict) and "A" in sub_i:
                            m_ids.append(sub_i["A"])
                    # also check c_item['b']
                    b_list = c_item.get("b", [])
                    for b_elem in b_list:
                        if isinstance(b_elem, dict):
                            b_inner = b_elem.get("B", {}).get("B", {})
                            if isinstance(b_inner, dict):
                                sub_a = b_inner.get("A", {})
                                if isinstance(sub_a, dict) and "A" in sub_a:
                                    m_ids.append(sub_a["A"])
        
        for mid in m_ids:
            url = media_map.get(mid, {}).get("url")
            all_mapped.append({
                "page": idx,
                "page_name": pname,
                "layer": l_idx,
                "media_id": mid,
                "url": url,
                "pos": (x, y),
                "size": (w, h),
                "rot": rot
            })

print(f"Total mapped images: {len(all_mapped)}")
for item in all_mapped[:30]:
    print(f"Page {item['page']} ({item['page_name']}) L{item['layer']}: ID={item['media_id']} -> {item['url']} {item['size']}")
