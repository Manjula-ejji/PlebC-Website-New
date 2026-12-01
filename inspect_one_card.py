from bs4 import BeautifulSoup

with open('blog_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

cards = soup.find_all(attrs={'data-hook': 'post-list-item'})
if not cards:
    cards = soup.find_all('article')

print(f"Cards found: {len(cards)}")
if cards:
    print("--- CARD 0 STRUCTURE ---")
    c = cards[0]
    for tag in c.find_all(['h2', 'h3', 'p', 'span', 'a', 'img']):
        txt = tag.get_text().strip()
        if tag.name == 'img':
            print(f"  [IMG] src={tag.get('src')[:70]} alt={tag.get('alt')}")
        elif tag.name == 'a':
            print(f"  [A] href={tag.get('href')} text={txt[:60]}")
        elif txt:
            print(f"  [{tag.name}] {txt[:80]}")
