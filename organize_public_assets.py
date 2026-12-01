import os
import shutil
import json

os.makedirs('public/assets', exist_ok=True)
os.makedirs('public/assets/home', exist_ok=True)
os.makedirs('public/assets/partners', exist_ok=True)
os.makedirs('public/assets/blog', exist_ok=True)
os.makedirs('src/data', exist_ok=True)

# 1. Copy home assets
home_assets = {
    'logo': 'fcdab9_2b984a7c82904369ae796467715d2d0e~mv2.png',
    'hero_bg': '11062b_c18db2b1461b46f2ad31bae61009fee1f000.jpg',
    'hero_graphic': 'fcdab9_c07b56372dae44a289ef005a38ca19d9~mv2.png',
    'our_why_ultrasound': '11062b_e0af101851d748fd8d66c42b7cbd04b7~mv2.jpg',
    'mission_arm': 'fcdab9_6d7638c31f094ad894a3efc77bde93e5~mv2.png',
    'mission_poster': 'fcdab9_28d4bb9475c040b19eb0832ea16efdbff000.jpg',
    'one_doctor': 'fcdab9_fd7ece5c55534788a5d42175b98ca7c6~mv2.jpg',
    'access_healthcare': 'fcdab9_de779eb0123c4913860fbb04f69085fd~mv2.jpg',
    'instagram': 'fdcfaba150fc427da298a00cb09d91c1.png',
    'linkedin': '8efda6398c724b5ea342287bfe3f5ed0.png',
    'youtube': '71ac09a5a92848cc943bf2ca2a09a6d0.png'
}

for name, fname in home_assets.items():
    src_file = os.path.join('assets_downloaded/home', fname)
    ext = os.path.splitext(fname)[1]
    dest_file = f"public/assets/home/{name}{ext}"
    if os.path.exists(src_file):
        shutil.copyfile(src_file, dest_file)
        print(f"Copied {src_file} -> {dest_file}")
    else:
        print(f"Missing home asset: {src_file}")

# 2. Copy 12 partner logos in exact order
partner_filenames = [
    'fcdab9_106c3964c35d4b87ab75e989539f5946~mv2.png',
    'fcdab9_e6e2bea69f474b129e909cb42b7cba32~mv2.png',
    'fcdab9_57aa4e9efbc4434682be4b1a79bbe971~mv2.jpeg',
    'fcdab9_f69005ea7f244912b5b074616f324bde~mv2.png',
    'fcdab9_00d497859d0f416f8b60172462149691~mv2.png',
    'fcdab9_ba55e1e6701e4e3ea96a98bdd4693199~mv2.png',
    'fcdab9_8bfd16627ff642a2af3f4a690a2e74df~mv2.png',
    'fcdab9_87121dfd4d9d49f3a8f73f99ee40b11f~mv2.png',
    'fcdab9_fb33a79103b445dba34a41c00d4ab5ff~mv2.png',
    'fcdab9_7efcd4572af64789beb25175588e0704~mv2.png',
    'fcdab9_2c600b033230487e9c38c20d780bbe36~mv2.avif',
    'fcdab9_96f3cd007c974e3f95dcba47e85e4e43~mv2.png'
]

partner_list = []
for idx, pf in enumerate(partner_filenames):
    src_file = os.path.join('assets_downloaded/home', pf)
    ext = os.path.splitext(pf)[1]
    dest_name = f"partner_{idx+1}{ext}"
    dest_path = f"public/assets/partners/{dest_name}"
    if os.path.exists(src_file):
        shutil.copyfile(src_file, dest_path)
        partner_list.append(f"/assets/partners/{dest_name}")
        print(f"Copied partner {idx+1}: {dest_path}")
    else:
        print(f"Missing partner file: {src_file}")

# 3. Copy blog cover images
blog_dir = 'assets_downloaded/blog'
for bf in os.listdir(blog_dir):
    src_file = os.path.join(blog_dir, bf)
    dest_file = os.path.join('public/assets/blog', bf)
    shutil.copyfile(src_file, dest_file)

# 4. Generate clean src/data/blogData.js with all 17 posts
with open('posts_extracted.json', 'r', encoding='utf-8') as f:
    posts = json.load(f)

for p in posts:
    if p.get('local_cover'):
        p['cover'] = '/assets/blog/' + os.path.basename(p['local_cover'])
    else:
        p['cover'] = ''

with open('src/data/blogData.json', 'w', encoding='utf-8') as f:
    json.dump(posts, f, indent=2)

with open('src/data/partners.json', 'w', encoding='utf-8') as f:
    json.dump(partner_list, f, indent=2)

print("Assets organized successfully!")
