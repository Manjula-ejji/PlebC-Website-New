import os
import re
import json
import urllib.request
from bs4 import BeautifulSoup
from urllib.parse import urlparse, unquote

os.makedirs('assets_downloaded', exist_ok=True)
os.makedirs('assets_downloaded/home', exist_ok=True)
os.makedirs('assets_downloaded/blog', exist_ok=True)
os.makedirs('assets_downloaded/partners', exist_ok=True)

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

def download_file(url, target_path):
    if os.path.exists(target_path) and os.path.getsize(target_path) > 0:
        return True
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=20) as res, open(target_path, 'wb') as f:
            f.write(res.read())
        print(f"Downloaded: {target_path} ({os.path.getsize(target_path)} bytes)")
        return True
    except Exception as e:
        print(f"Error downloading {url} -> {target_path}: {e}")
        return False

# 1. Extract and download all images from home_raw.html
with open('home_raw.html', 'r', encoding='utf-8') as f:
    home_html = f.read()

# Wix media pattern
# Example: https://static.wixstatic.com/media/fcdab9_2b984a7c82904369ae796467715d2d0e~mv2.png/v1/crop/...
wix_urls = set(re.findall(r'https?://static\.wixstatic\.com/media/[^\s"\'\),]+', home_html))
print(f"Found {len(wix_urls)} wix media URLs in home")

home_asset_map = {}
for u in sorted(wix_urls):
    # clean base url or full url
    base = u.split('/v1/')[0] if '/v1/' in u else u
    filename = base.split('/')[-1]
    if not any(filename.lower().endswith(ext) for ext in ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.avif', '.webp']):
        # check if it has ~mv2
        if '~mv2' in filename:
            ext = filename.split('~mv2.')[-1]
            filename = filename.replace('~mv2.' + ext, '.' + ext)
        else:
            filename = filename + '.jpg'
    target = os.path.join('assets_downloaded/home', filename)
    if download_file(base, target) or download_file(u, target):
        home_asset_map[u] = target

# 2. Extract and download all images and content from all 17 blog posts
posts_extracted = []
for p_file in sorted(os.listdir('posts_data')):
    if not p_file.endswith('.html'):
        continue
    slug = p_file[:-5]
    with open(os.path.join('posts_data', p_file), 'r', encoding='utf-8') as f:
        p_html = f.read()
    
    psoup = BeautifulSoup(p_html, 'html.parser')
    
    # Try finding ld+json
    ld = None
    for s in psoup.find_all('script', type='application/ld+json'):
        try:
            d = json.loads(s.string)
            if isinstance(d, dict) and d.get('@type') in ['Article', 'BlogPosting']:
                ld = d
                break
        except:
            pass
    
    title = ""
    date = ""
    author = "PlebC Team"
    cover_image = ""
    article_body = ""
    description = ""
    
    if ld:
        title = ld.get('headline', '')
        date = ld.get('datePublished', '')
        author = ld.get('author', {}).get('name', 'PlebC Team') if isinstance(ld.get('author'), dict) else 'PlebC Team'
        img = ld.get('image', '')
        if isinstance(img, list) and img:
            cover_image = img[0]
        elif isinstance(img, dict):
            cover_image = img.get('url', '')
        elif isinstance(img, str):
            cover_image = img
        description = ld.get('description', '')
        article_body = ld.get('articleBody', '')
    
    if not title:
        h1 = psoup.find('h1')
        title = h1.get_text().strip() if h1 else slug.replace('-', ' ').title()

    # Look for post content container in html if article_body is empty
    post_container = psoup.find(attrs={'data-hook': 'post-description'}) or psoup.find('article')
    content_html = ""
    if post_container:
        content_html = str(post_container)
    elif article_body:
        # turn paragraphs
        content_html = ''.join(f'<p>{p.strip()}</p>' for p in article_body.split('\n\n') if p.strip())
    
    # Download cover image if present
    local_cover = ""
    if cover_image:
        c_base = cover_image.split('/v1/')[0] if '/v1/' in cover_image else cover_image
        c_name = f"{slug}_cover" + os.path.splitext(c_base.split('/')[-1])[1]
        if not os.path.splitext(c_name)[1]:
            c_name += '.jpg'
        target = os.path.join('assets_downloaded/blog', c_name)
        if download_file(c_base, target) or download_file(cover_image, target):
            local_cover = target

    posts_extracted.append({
        'slug': slug,
        'title': title,
        'date': date,
        'author': author,
        'cover_image': cover_image,
        'local_cover': local_cover,
        'description': description,
        'content_html': content_html,
        'article_body': article_body
    })

with open('posts_extracted.json', 'w', encoding='utf-8') as f:
    json.dump(posts_extracted, f, indent=2)

print(f"Extracted and saved {len(posts_extracted)} blog posts details.")
