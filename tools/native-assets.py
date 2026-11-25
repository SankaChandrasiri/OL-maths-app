"""Put the EduLab OL Maths icon and splash screen into the Android and iOS projects.
Run after `npx cap add android` / `npx cap add ios`: python3 tools/native-assets.py"""
import os, glob
from PIL import Image, ImageDraw
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = Image.open(os.path.join(root, 'resources/icon.png')).convert('RGBA')   # 1024, full-bleed square
TEAL = (15, 94, 107, 255); BG = (244, 246, 250, 255)
def rounded(im, r):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.size[0]-1, im.size[1]-1], r, fill=255)
    out = Image.new('RGBA', im.size, (0, 0, 0, 0)); out.paste(im, (0, 0), m); return out
def circle(im):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse([0, 0, im.size[0]-1, im.size[1]-1], fill=255)
    out = Image.new('RGBA', im.size, (0, 0, 0, 0)); out.paste(im, (0, 0), m); return out
res = os.path.join(root, 'android/app/src/main/res')
if os.path.isdir(res):
    for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
        folder = os.path.join(res, 'mipmap-' + d); os.makedirs(folder, exist_ok=True)
        ic = src.resize((s, s), Image.LANCZOS)
        rounded(ic, int(s * .2)).save(os.path.join(folder, 'ic_launcher.png'))
        circle(ic).save(os.path.join(folder, 'ic_launcher_round.png'))
        f = int(s * 108 / 48)          # adaptive foreground: 108dp canvas, art inside the 66dp safe circle
        fg = Image.new('RGBA', (f, f), TEAL); art = src.resize((int(f * .64),) * 2, Image.LANCZOS)
        fg.paste(art, ((f - art.size[0]) // 2,) * 2)
        fg.save(os.path.join(folder, 'ic_launcher_foreground.png'))
    bgx = os.path.join(res, 'values/ic_launcher_background.xml')
    open(bgx, 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0F5E6B</color>\n</resources>\n')
    for f in glob.glob(os.path.join(res, 'drawable*/splash.png')):
        w, h = Image.open(f).size; sp = Image.new('RGBA', (w, h), BG); k = int(min(w, h) * .28)
        sp.paste(rounded(src.resize((k, k), Image.LANCZOS), int(k * .22)), ((w - k) // 2, (h - k) // 2), rounded(src.resize((k, k)), int(k * .22)))
        sp.convert('RGB').save(f)
ios = os.path.join(root, 'ios/App/App/Assets.xcassets')
if os.path.isdir(ios):
    for f in glob.glob(os.path.join(ios, 'AppIcon.appiconset/*.png')):
        w, h = Image.open(f).size; src.resize((w, h), Image.LANCZOS).convert('RGB').save(f)
    for f in glob.glob(os.path.join(ios, 'Splash.imageset/*.png')):
        w, h = Image.open(f).size; sp = Image.new('RGB', (w, h), BG[:3]); k = int(min(w, h) * .22)
        ic = rounded(src.resize((k, k), Image.LANCZOS), int(k * .22)); sp.paste(ic, ((w - k) // 2, (h - k) // 2), ic); sp.save(f)
print('native icons and splash updated')
