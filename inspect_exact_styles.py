from bs4 import BeautifulSoup
import re
import json

with open('home_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

print("--- HEADER DETAILS ---")
header = soup.find('header')
if header:
    print("Header tag:", header.name, header.attrs)
    logo_img = header.find('img')
    if logo_img:
        print("Logo src:", logo_img.get('src'))
        print("Logo style:", logo_img.get('style'))
        print("Logo parent style:", logo_img.parent.get('style'))
    
    nav = header.find('nav')
    if nav:
        for a in nav.find_all('a'):
            print("Nav link text:", a.get_text().strip(), "| href:", a.get('href'), "| class:", a.get('class'))

print("\n--- SECTIONS IN MAIN/PAGE ---")
# Find all sections inside site-root or body
for sec in soup.find_all('section'):
    sec_id = sec.get('id', '')
    style = sec.get('style', '')
    classes = sec.get('class', [])
    text_snippet = ' '.join(sec.get_text().split())[:120]
    print(f"Section ID: #{sec_id} | Classes: {classes} | Snippet: {text_snippet}")

# Let's inspect style tags for fonts and colors
print("\n--- INLINE STYLES AND CSS SNIPPETS ---")
style_tags = soup.find_all('style')
for st in style_tags:
    st_text = st.string or ''
    # Find background-color declarations
    bg_colors = set(re.findall(r'background(?:-color)?:\s*([^;]+)', st_text))
    fonts = set(re.findall(r'font-family:\s*([^;]+)', st_text))
    if bg_colors:
        print("Found BG colors:", list(bg_colors)[:5])
    if fonts:
        print("Found fonts:", list(fonts)[:5])
