from bs4 import BeautifulSoup
import json

with open('home_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

partner_sec = soup.find(id='comp-mttoh8zh')
if partner_sec:
    imgs = partner_sec.find_all('img')
    print(f"Partner images count: {len(imgs)}")
    for idx, img in enumerate(imgs):
        print(f"Partner [{idx}]: alt='{img.get('alt')}' src='{img.get('src')}'")
