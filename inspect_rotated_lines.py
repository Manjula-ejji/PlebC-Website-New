with open('home_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
matches = re.findall(r'(\.comp-kn4o4tj(?:w1|r1)[^\{]*\{[^}]+\})', html)
for m in matches:
    print(m)

# Also search for transform: rotate
rotations = re.findall(r'\[data-mesh-id="comp-kn4o4tj(?:w1|r1)-rotated-wrapper"\][^\{]*\{[^}]+\}', html)
for r in rotations:
    print(r)
