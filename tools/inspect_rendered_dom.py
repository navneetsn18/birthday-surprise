import re
from bs4 import BeautifulSoup

with open("rendered_dom/page-2.html") as f:
    soup = BeautifulSoup(f.read(), "html.parser")

# Find images and elements
print("Title:", soup.title.string if soup.title else "No title")
elements = soup.find_all(style=True)
print(f"Total styled elements: {len(elements)}")

for el in elements[:15]:
    st = el.get("style", "")
    if any(k in st for k in ["transform", "width", "left", "top"]):
        print(f"<{el.name} class='{el.get('class')}'>: {st[:100]}")
