from bs4 import BeautifulSoup
import re

with open('home_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

def analyze_section(sec_id):
    sec = soup.find(id=sec_id)
    if not sec:
        print(f"Section {sec_id} not found")
        return
    print(f"\n=================== ANALYZING #{sec_id} ===================")
    for tag in sec.find_all(['h1', 'h2', 'h3', 'p', 'span', 'img', 'div', 'button', 'a']):
        text = tag.get_text().strip()
        style = tag.get('style')
        if style:
            print(f"<{tag.name}> style='{style}' | text: '{text[:60]}'")
        elif tag.name == 'img':
            print(f"<img src='{tag.get('src')[:80]}' alt='{tag.get('alt')}' style='{tag.get('style')}' />")

# Let's analyze key sections
for sid in [
    'comp-ll8gxfew', # Hero
    'comp-kn4o4ti6', # Hero columns
    'comp-ll8gxfew1', # Our Why
    'comp-kn4o4tjj2', # Our Why columns
    'comp-ll8gxfex', # Mission
    'comp-kn4o4tkg', # Mission columns
    'comp-kn4o4tld', # One Doctor
    'comp-kn4o4tlv', # Access to healthcare
    'comp-mttoh8zh', # Partners
    'comp-ll8gxff6', # Contact Us
    'comp-ll8gxff7', # Contact details & Subscribe
    'SITE_FOOTER'    # Footer
]:
    analyze_section(sid)
