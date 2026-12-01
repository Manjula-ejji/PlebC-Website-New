from bs4 import BeautifulSoup
import re

with open('blog_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

print("Blog Title:", soup.title.string if soup.title else "")

# Find all headings, categories, search bar
h1_tags = soup.find_all('h1')
print("H1 tags:", [h.get_text().strip() for h in h1_tags])

# Look for search input
search_inp = soup.find('input', attrs={'type': re.compile(r'search|text')})
if search_inp:
    print("Search input:", search_inp.attrs)

# Find categories or tabs
tabs = soup.find_all(attrs={'data-hook': re.compile(r'category|tab|filter')})
print("Category elements:", [t.get_text().strip() for t in tabs[:10]])

# Look for post cards
post_cards = soup.find_all(attrs={'data-hook': re.compile(r'post-list-item|post-card')})
print(f"Found {len(post_cards)} post card items")
