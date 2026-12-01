import urllib.request

urls = [
    'http://localhost:4173/',
    'http://localhost:4173/blog',
    'http://localhost:4173/post/how-do-i-prepare-for-an-ultrasound',
    'http://localhost:4173/post/keeping-healthcare-workers-safe-application-of-tele-robot-in-the-isolation-ward-for-covid-19',
    'http://localhost:4173/assets/home/logo.png',
    'http://localhost:4173/assets/home/hero_bg.jpg',
    'http://localhost:4173/assets/partners/partner_1.png',
    'http://localhost:4173/assets/blog/how-do-i-prepare-for-an-ultrasound_cover.jpg'
]

for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5) as res:
            print(f"URL: {u} -> Status: {res.status}, Length: {len(res.read())}")
    except Exception as e:
        print(f"URL: {u} -> Failed: {e}")
