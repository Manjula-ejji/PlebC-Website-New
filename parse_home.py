import re
import json

with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Fonts
font_matches = set(re.findall(r'font-family:[^;"]+', html, re.IGNORECASE))
print("--- FONT FAMILIES ---")
for fm in sorted(font_matches):
    print(fm)

# 2. Wix media files
wix_media = set(re.findall(r'https?://static\.wixstatic\.com/media/[a-zA-Z0-9_\.]+', html))
print("\n--- WIX MEDIA FILES (Count: %d) ---" % len(wix_media))
for wm in sorted(wix_media):
    print(wm)

# 3. Text content in sections
# Let's inspect sections or containers
sections = re.findall(r'<section[^>]*>.*?</section>', html, re.DOTALL)
print("\n--- SECTIONS (Count: %d) ---" % len(sections))
for idx, sec in enumerate(sections):
    sec_id = re.search(r'id=["\']([^"\']+)["\']', sec)
    sec_id_str = sec_id.group(1) if sec_id else f'section-{idx}'
    # extract clean text snippets
    clean_text = ' '.join(re.sub(r'<[^>]+>', ' ', sec).split())
    print(f"\nSECTION {idx} [ID: {sec_id_str}]:")
    print(clean_text[:400] + ('...' if len(clean_text) > 400 else ''))

# 4. Footer
footer_match = re.search(r'<footer[^>]*>.*?</footer>', html, re.DOTALL)
if footer_match:
    clean_footer = ' '.join(re.sub(r'<[^>]+>', ' ', footer_match.group(0)).split())
    print("\n--- FOOTER ---")
    print(clean_footer)

# 5. Header
header_match = re.search(r'<header[^>]*>.*?</header>', html, re.DOTALL)
if header_match:
    clean_header = ' '.join(re.sub(r'<[^>]+>', ' ', header_match.group(0)).split())
    print("\n--- HEADER ---")
    print(clean_header)
