import json, os, urllib.request

with open("discovered_assets.json") as f:
    assets = json.load(f)

os.makedirs("assets/media", exist_ok=True)
os.makedirs("assets/fonts", exist_ok=True)
os.makedirs("assets/css", exist_ok=True)

success = 0
failed = 0

for url in assets:
    clean_url = url.split("?")[0]
    filename = os.path.basename(clean_url)
    
    if ".woff" in clean_url:
        target_dir = "assets/fonts"
    elif ".css" in clean_url:
        target_dir = "assets/css"
    elif any(ext in clean_url for ext in [".png", ".jpg", ".webp", ".svg"]):
        target_dir = "assets/media"
    else:
        continue
        
    target_path = os.path.join(target_dir, filename)
    if os.path.exists(target_path):
        success += 1
        continue
        
    try:
        req = urllib.request.Request(
            url, 
            headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"}
        )
        with urllib.request.urlopen(req, timeout=10) as resp, open(target_path, "wb") as out:
            out.write(resp.read())
        success += 1
    except Exception as e:
        failed += 1
        print(f"Failed {filename}: {e}")

print(f"Downloaded: {success}, Failed: {failed}")
