with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
videos = set(re.findall(r'video\.wixstatic\.com/video/[a-zA-Z0-9_\.]+', html))
print('Videos found:', len(videos))
for v in videos:
    print(v)

# Also check for mp4 or webm
mp4s = set(re.findall(r'https?://[^\s"\'\)]+\.mp4[^\s"\'\)]*', html))
print('MP4s found:', len(mp4s))
for m in mp4s:
    print(m)
