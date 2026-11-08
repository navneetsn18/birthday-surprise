import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

with open("media_map.json") as f:
    media_map = json.load(f)

# Let us map every image used across all 9 pages
pages_data = boot["page"]["A"]["A"]
pages_meta = boot["page"]["Z"]["g"]

used_media = []

for idx, page in enumerate(pages_data):
    pname = pages_meta[idx].get("L")
    elem0 = page["t"][0]
    for l_idx, layer in enumerate(elem0.get("E", [])):
        l_type = layer.get("A?")
        if l_type == "I":
            b_field = layer.get("B", {})
            if isinstance(b_field, dict):
                a_inner = b_field.get("A", {})
                if isinstance(a_inner, dict):
                    m_id = a_inner.get("A")
                    info = media_map.get(m_id, {})
                    url = info.get("url")
                    used_media.append({
                        "page": idx,
                        "page_name": pname,
                        "layer": l_idx,
                        "media_id": m_id,
                        "url": url,
                        "w": layer.get("C"),
                        "h": layer.get("D"),
                        "x": layer.get("A"),
                        "y": layer.get("B")
                    })
        elif l_type == "H":
            # Some shapes contain image fills!
            corner = layer.get("c", [])
            for c_item in corner:
                if isinstance(c_item, dict) and c_item.get("A?") == "I":
                    # shape image!
                    a_field = c_item.get("a", {}).get("B", {}).get("A", {})
                    if isinstance(a_field, dict):
                        m_id = a_field.get("A")
                        info = media_map.get(m_id, {})
                        used_media.append({
                            "page": idx,
                            "page_name": pname,
                            "layer": l_idx,
                            "shape_sub": True,
                            "media_id": m_id,
                            "url": info.get("url"),
                            "w": layer.get("C"),
                            "h": layer.get("D")
                        })

print(f"Total used media occurrences: {len(used_media)}")
# Group by media_id
from collections import defaultdict
by_media = defaultdict(list)
for u in used_media:
    by_media[u["url"]].append(u)

for url, occ in by_media.items():
    print(f"\nAsset: {url} (used {len(occ)} times)")
    for o in occ:
        print(f"   Page {o['page']} ({o['page_name']}) Layer {o['layer']} size=({o.get('w',0):.1f}x{o.get('h',0):.1f})")
