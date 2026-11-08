import json, re

with open("canva_bootstrap.json") as f:
    boot = json.load(f)

def search_keys_and_values(obj, path=""):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if any(term in k.lower() for term in ["link", "url", "action", "click", "nav", "target", "anim"]):
                print(f"Match key: {path}.{k} = {str(v)[:100]}")
            if isinstance(v, str) and any(term in v.lower() for term in ["page-", "http", "www", "click"]):
                print(f"Match value: {path}.{k} = {v[:100]}")
            search_keys_and_values(v, f"{path}.{k}")
    elif isinstance(obj, list):
        for idx, item in enumerate(obj):
            search_keys_and_values(item, f"{path}[{idx}]")

search_keys_and_values(boot)
