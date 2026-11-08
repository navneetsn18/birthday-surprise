import json

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

page_a = boot["page"]["A"]
print("page.A keys:", list(page_a.keys()))

for k in page_a:
    val = page_a[k]
    if isinstance(val, (dict, list)):
        print(f"page.A[{k}] ({type(val).__name__}): len={len(val)}")
    else:
        print(f"page.A[{k}] = {val}")
