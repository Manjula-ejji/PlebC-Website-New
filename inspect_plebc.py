import urllib.request
import re
import json

def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'})
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            return res.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

# Check robots.txt and sitemap.xml
robots = fetch('https://www.plebc.com/robots.txt')
print("--- ROBOTS.TXT ---")
print(robots)

sitemap = fetch('https://www.plebc.com/sitemap.xml')
print("--- SITEMAP.XML ---")
if sitemap:
    urls = re.findall(r'<loc>(.*?)</loc>', sitemap)
    print("Sitemap URLs:", len(urls))
    for u in urls:
        print(u)

# Fetch homepage
home = fetch('https://www.plebc.com/')
if home:
    with open('home_raw.html', 'w', encoding='utf-8') as f:
        f.write(home)
    print("Saved home_raw.html, size:", len(home))

    # Look for internal links
    links = set(re.findall(r'href=[\'"](https?://(?:www\.)?plebc\.com[^\'"]*|/[^\'"#\s]*)[\'"]', home))
    print("--- INTERNAL LINKS FROM HOME ---")
    for l in sorted(links):
        print(l)
