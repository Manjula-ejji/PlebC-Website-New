from bs4 import BeautifulSoup
import re
import json

# Let's see if bs4 is installed or we can parse with regex/html.parser
try:
    from bs4 import BeautifulSoup
    has_bs4 = True
except ImportError:
    has_bs4 = False

with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

print("bs4 available:", has_bs4)

# Let's inspect wix media with their context/alt/role
matches = re.findall(r'<([a-zA-Z0-9]+)[^>]*?(?:src|href|style|data-image-info)=[^>]*?>', html)

# Let's extract all image tags and wix-image custom components
wix_imgs = re.findall(r'<wow-image[^>]*>.*?</wow-image>|<img[^>]*>', html, re.DOTALL)
print(f"Total img/wow-image: {len(wix_imgs)}")

# Let's extract JSON data embedded in wix pages (like site model, masterPage, etc.)
json_scripts = re.findall(r'<script[^>]*type=["\']application/json["\'][^>]*>(.*?)</script>', html, re.DOTALL)
print(f"Total JSON scripts: {len(json_scripts)}")
for idx, js in enumerate(json_scripts):
    print(f"JSON script {idx} length: {len(js)}")
    try:
        data = json.loads(js)
        # print keys
        if isinstance(data, dict):
            print(f"  Keys: {list(data.keys())[:10]}")
    except:
        pass
