import os
import json
import re
from bs4 import BeautifulSoup

posts_final = []

for pf in sorted(os.listdir('posts_data')):
    if not pf.endswith('.html'):
        continue
    slug = pf[:-5]
    filepath = os.path.join('posts_data', pf)
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    soup = BeautifulSoup(html, 'html.parser')

    # 1. Headline / Title
    h1 = soup.find('h1')
    title = h1.get_text().strip() if h1 else slug.replace('-', ' ').title()

    # 2. Author, Date, Read time
    # Check for ld+json
    ld = None
    for s in soup.find_all('script', type='application/ld+json'):
        try:
            d = json.loads(s.string)
            if isinstance(d, dict) and d.get('@type') in ['Article', 'BlogPosting']:
                ld = d
                break
        except:
            pass

    author_name = "Dr Tarangini V"
    publish_date = "May 24, 2022"
    read_time = "3 min read"
    description = ""
    article_body = ""
    cover_image = f"/assets/blog/{slug}_cover.jpg"

    # check if cover file exists as png
    if not os.path.exists(f"public/assets/blog/{slug}_cover.jpg"):
        if os.path.exists(f"public/assets/blog/{slug}_cover.png"):
            cover_image = f"/assets/blog/{slug}_cover.png"

    if ld:
        if ld.get('headline'):
            title = ld.get('headline')
        if ld.get('description'):
            description = ld.get('description')
        if ld.get('articleBody'):
            article_body = ld.get('articleBody')
        if ld.get('author') and isinstance(ld.get('author'), dict):
            author_name = ld.get('author').get('name', author_name)
        if ld.get('datePublished'):
            # format date
            raw_date = ld.get('datePublished')
            try:
                # e.g. 2022-05-24T...
                from datetime import datetime
                dt = datetime.fromisoformat(raw_date.replace('Z', '+00:00'))
                publish_date = dt.strftime('%b %d, %Y')
            except:
                publish_date = raw_date[:10]

    # Calculate read time based on word count
    words = len(article_body.split())
    if words > 0:
        mins = max(1, round(words / 200))
        read_time = f"{mins} min read"

    # Look for content in article or blog post container
    post_article = soup.find('article')
    html_content = ""
    if post_article:
        # extract paragraph elements
        paras = post_article.find_all(['p', 'h2', 'h3', 'ul', 'ol', 'blockquote', 'img'])
        html_content = ''.join([str(p) for p in paras])
    
    if not html_content and article_body:
        html_content = ''.join([f'<p class="mb-4 leading-relaxed text-[#333333] text-[16px]">{p.strip()}</p>' for p in article_body.split('\n\n') if p.strip()])

    posts_final.append({
        'slug': slug,
        'title': title,
        'author': author_name,
        'date': publish_date,
        'readTime': read_time,
        'cover': cover_image,
        'description': description or (article_body[:180] + '...' if article_body else ''),
        'content': html_content or article_body,
        'articleBody': article_body
    })

with open('src/data/blogPosts.json', 'w', encoding='utf-8') as f:
    json.dump(posts_final, f, indent=2)

print(f"Saved {len(posts_final)} rich blog posts into src/data/blogPosts.json")
