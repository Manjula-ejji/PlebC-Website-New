from bs4 import BeautifulSoup
import re
import json

with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Wix pro gallery often stores items in data-hook or JSON
gallery_data = re.findall(r'(\{\"items\":\[\{.*?\}\]\})', html)
print("Found gallery JSON matches:", len(gallery_data))
for g in gallery_data:
    try:
        data = json.loads(g)
        items = data.get('items', [])
        print(f"Gallery with {len(items)} items:")
        for it in items:
            print("  Title:", it.get('title'), "| mediaUrl:", it.get('mediaUrl', '')[:50])
    except:
        pass
