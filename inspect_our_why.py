with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

from bs4 import BeautifulSoup
soup = BeautifulSoup(html, 'html.parser')
our_why = soup.find(id='comp-kn4o4tjj2')
if our_why:
    for tag in our_why.find_all(['div', 'p', 'h2', 'span', 'img']):
        t = tag.get_text().strip()
        s = tag.get('style')
        c = tag.get('class')
        i = tag.get('id')
        if t or s or tag.name == 'img':
            print(f"<{tag.name} id='{i}' class='{c}' style='{s}'> {t[:80]}")
