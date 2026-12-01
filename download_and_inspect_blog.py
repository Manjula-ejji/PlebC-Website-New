import urllib.request
import re
import json
import os
from bs4 import BeautifulSoup

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}

def fetch(url):
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            return res.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

# Fetch blog main page
print("Fetching https://www.plebc.com/blog ...")
blog_html = fetch('https://www.plebc.com/blog')
if blog_html:
    with open('blog_raw.html', 'w', encoding='utf-8') as f:
        f.write(blog_html)
    print("Saved blog_raw.html, size:", len(blog_html))
    soup = BeautifulSoup(blog_html, 'html.parser')
    print("Blog page title:", soup.title.string if soup.title else "")

    # Look for blog post links or feed
    blog_links = set(re.findall(r'href=[\'"](https?://www\.plebc\.com/post/[^\'"]+|/post/[^\'"#\s]*)[\'"]', blog_html))
    print(f"Found {len(blog_links)} blog post links on /blog")
    for bl in sorted(blog_links):
        print(" ", bl)

# Fetch all blog post URLs from sitemap
sitemap_posts = [
    'https://www.plebc.com/post/keeping-healthcare-workers-safe-application-of-tele-robot-in-the-isolation-ward-for-covid-19',
    'https://www.plebc.com/post/scope-of-robotics-in-laparoscopic-surgery',
    'https://www.plebc.com/post/can-you-have-pain-during-the-ultrasound-procedure',
    'https://www.plebc.com/post/diagnostic-services-post-covid-a-study',
    'https://www.plebc.com/post/how-important-is-ultrasound-for-a-radiologist-in-his-practice',
    'https://www.plebc.com/post/why-should-ultrasound-be-a-point-of-care-service-and-its-relevance-in-primary-care',
    'https://www.plebc.com/post/how-do-i-prepare-for-an-ultrasound',
    'https://www.plebc.com/post/robotic-assisted-jejunostomy-tube-placement',
    'https://www.plebc.com/post/importance-of-ultrasound-scans-during-pregnancy',
    'https://www.plebc.com/post/pregnancy-ultrasound-when-and-why',
    'https://www.plebc.com/post/teleoperated-robotic-arm-for-echographic-diagnosis-in-obstetrics-and-gynecology',
    'https://www.plebc.com/post/ultrasound-as-a-diagnostic-tool-for-women',
    'https://www.plebc.com/post/role-of-telemedicine-in-early-diagnosis-of-medical-conditions',
    'https://www.plebc.com/post/robotic-assistance-in-interventional-radiology',
    'https://www.plebc.com/post/significance-of-ultrasound-in-early-diagnosis-of-cancers',
    'https://www.plebc.com/post/all-you-need-to-know-about-focused-assessment-with-sonography-in-trauma-fast',
    'https://www.plebc.com/post/why-should-you-do-pregnancy-ultrasound'
]

os.makedirs('posts_data', exist_ok=True)
posts_summary = []

for post_url in sitemap_posts:
    slug = post_url.split('/post/')[-1]
    post_html = fetch(post_url)
    if not post_html:
        continue
    with open(f'posts_data/{slug}.html', 'w', encoding='utf-8') as f:
        f.write(post_html)
    
    psoup = BeautifulSoup(post_html, 'html.parser')
    title = psoup.title.string if psoup.title else slug
    # Find post title, author, date, images
    # Wix blog typically embeds schema.org Article or BlogPosting JSON-LD!
    ld_json = None
    for s in psoup.find_all('script', type='application/ld+json'):
        try:
            d = json.loads(s.string)
            if isinstance(d, dict) and d.get('@type') in ['Article', 'BlogPosting']:
                ld_json = d
                break
            elif isinstance(d, list):
                for item in d:
                    if isinstance(item, dict) and item.get('@type') in ['Article', 'BlogPosting']:
                        ld_json = item
                        break
        except:
            pass

    posts_summary.append({
        'slug': slug,
        'url': post_url,
        'title': title,
        'ld_json': ld_json
    })
    print(f"Fetched post: {slug} | LD title: {ld_json.get('headline') if ld_json else 'None'}")

with open('posts_summary.json', 'w', encoding='utf-8') as f:
    json.dump(posts_summary, f, indent=2)

print(f"\nDone! Saved {len(posts_summary)} posts summary.")
