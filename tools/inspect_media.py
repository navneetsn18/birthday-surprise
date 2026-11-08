import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

media_list = boot["page"].get("E", [])
print(f"Total media items: {len(media_list)}")

media_map = {}
for m in media_list:
    m_id = m.get("id")
    m_type = m.get("type")
    files = m.get("files", [])
    if files:
        # best quality file
        best_file = files[-1].get("url")
        media_map[m_id] = {
            "type": m_type,
            "url": best_file,
            "width": files[-1].get("width"),
            "height": files[-1].get("height"),
            "mimeType": files[-1].get("mimeType")
        }

print("Sample media items:")
for k, v in list(media_map.items())[:10]:
    print(f"  {k}: {v}")

with open("media_map.json", "w") as f:
    json.dump(media_map, f, indent=2)
print("Saved media_map.json")
