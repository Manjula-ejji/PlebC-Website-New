with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
matches = re.findall(r'<a[^>]+href=["\'](https?://[^"\']+)["\'][^>]*>', html)
for m in matches:
    if any(s in m for s in ['instagram', 'linkedin', 'youtube', 'facebook', 'twitter', 't.me']):
        print("Social link:", m)
