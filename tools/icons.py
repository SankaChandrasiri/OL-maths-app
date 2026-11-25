"""Render the app icons (PNG) from one SVG design with headless Chrome.
Run: python3 tools/icons.py  (needs playwright + chrome)."""
import os, base64
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
font = base64.b64encode(open(os.path.join(root, 'fonts/plus-jakarta-sans-latin-800-normal.woff2'), 'rb').read()).decode()
def svg(size, maskable=False, rounded=True):
    r = 0 if (maskable or not rounded) else size * 0.22
    s = 0.72 if maskable else 1.0  # keep the mark inside the maskable safe zone
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 100 100">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14808F"/><stop offset="1" stop-color="#083C45"/></linearGradient></defs>
<rect width="100" height="100" rx="{r*100/size}" fill="url(#g)"/>
<g transform="translate(50 50) scale({s}) translate(-50 -50)">
<path d="M70 18 L86 18 L86 34 Z" fill="#F2A93B"/>
<text x="50" y="62" text-anchor="middle" font-family="J" font-weight="800" font-size="40" fill="#fff" letter-spacing="-1">OL</text>
<rect x="28" y="70" width="44" height="7" rx="3.5" fill="#F2A93B"/>
</g></svg>'''
html = lambda s: f'<html><head><style>@font-face{{font-family:J;src:url(data:font/woff2;base64,{font})}}body{{margin:0;background:transparent}}</style></head><body>{s}</body></html>'
out = [('icon-192.png',192,False,True),('icon-512.png',512,False,True),('maskable-512.png',512,True,False),('apple-touch-icon.png',180,False,False),('favicon-32.png',32,False,True),('icon-1024.png',1024,False,False)]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name, size, mask, rnd in out:
        pg = b.new_page(viewport={'width': size, 'height': size})
        pg.set_content(html(svg(size, mask, rnd))); pg.wait_for_timeout(250)
        pg.screenshot(path=os.path.join(root, 'icons', name), omit_background=True, clip={'x':0,'y':0,'width':size,'height':size})
    b.close()
open(os.path.join(root,'icons','icon.svg'),'w').write(svg(512).replace('font-family="J"','font-family="Plus Jakarta Sans,Arial,sans-serif"'))
print('ok')
