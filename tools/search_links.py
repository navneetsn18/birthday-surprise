import json, re

with open("canva_bootstrap.json") as f:
    text = f.read()

# search for references to pages
page_ids = [
    "PB76RX1t193LlHP0",
    "PByXTwmx9thXkHgx",
    "PBxcnmWNZxvDyGmt",
    "PBBBFPfh3zLDd9R8",
    "PBhb3shwYyztPjp8",
    "PBJ2c9lGthTvDpNx",
    "PBsmgrQxK4343GKY",
    "PB0mNB6D162BXLS2",
    "PBKBTlpj3M7kwdZ7"
]

boot = json.loads(text)

# Find all occurrences of each page id in the whole JSON
for pid in page_ids:
    count = text.count(pid)
    print(f"Page ID {pid} appears {count} times")
