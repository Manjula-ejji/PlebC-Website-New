from bs4 import BeautifulSoup

with open('home_raw.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

contact_sec = soup.find(id='comp-ll8gxff6') or soup.find(id='comp-l1yo3rxl')
if contact_sec:
    for inp in contact_sec.find_all(['input', 'textarea', 'button', 'label', 'form']):
        print(inp.name, inp.attrs, inp.get_text().strip())
else:
    print("Not found direct id, searching by text Contact Us:")
    for h in soup.find_all(['h2', 'h1', 'p']):
        if 'contact us' in h.get_text().lower():
            parent = h.find_parent('section')
            if parent:
                print("Parent section:", parent.get('id'))
                for el in parent.find_all(['input', 'textarea', 'button', 'label', 'form', 'p']):
                    print("  ", el.name, el.attrs, el.get_text().strip())
