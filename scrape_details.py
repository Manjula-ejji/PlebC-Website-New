from bs4 import BeautifulSoup
import re
import json
import urllib.request
import os

with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

print("Page title:", soup.title.string if soup.title else "No title")

# Inspect all images
print("\n--- IMAGES IN HOMEPAGE ---")
os.makedirs('downloaded_assets', exist_ok=True)

# Find all img tags
img_tags = soup.find_all('img')
print(f"Total img tags: {len(img_tags)}")
for idx, img in enumerate(img_tags):
    src = img.get('src') or img.get('data-src') or ''
    alt = img.get('alt', '')
    parent_id = img.parent.get('id', '') if img.parent else ''
    print(f"[{idx}] src: {src[:90]} | alt: '{alt}' | parent: {img.parent.name}#{parent_id}")

# Find all background images in inline styles or style tags
bg_images = set(re.findall(r'url\(["\']?(https?://static\.wixstatic\.com/media/[^"\'\)]+)["\']?\)', html))
print(f"\n--- BACKGROUND IMAGES ({len(bg_images)}) ---")
for bg in bg_images:
    print(bg)

# Find all sections and their exact HTML structure
print("\n--- SECTION DETAILS ---")
sections = soup.find_all('section')
for s_idx, sec in enumerate(sections):
    sec_id = sec.get('id', f'sec-{s_idx}')
    print(f"\n================ SECTION {s_idx}: #{sec_id} ================")
    # Find all headings, paragraphs, images in this section
    for child in sec.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'img', 'a', 'button', 'input']):
        if child.name == 'img':
            print(f"  [IMG] alt: '{child.get('alt')}' src: {child.get('src', '')[:80]}")
        elif child.name in ['input', 'button']:
            print(f"  [{child.name.upper()}] type: {child.get('type')} placeholder: '{child.get('placeholder')}' value: '{child.get('value')}' text: '{child.get_text().strip()}'")
        elif child.name == 'a':
            print(f"  [A] href: {child.get('href')} text: '{child.get_text().strip()}'")
        else:
            text = child.get_text().strip()
            # print only if it has direct text or short
            if text and len(child.find_all(['p', 'span', 'h1', 'h2', 'h3'])) <= 1:
                print(f"  [{child.name}] {text}")
