#!/usr/bin/env python3
"""Google Play store pictures for EduLab OL, in English, Sinhala and Tamil, taken from the real app.
Writes store/play/<lang>/: phone-1..8.png (1080 x 1920, captioned), feature-graphic.png (1024 x 500), in en/ also tablet7-*.png and tablet10-*.png,
and store/play/icon-512.png. Run after `node tools/build.js && node tools/pack-web.js`. Needs Pillow and Playwright with Chrome.
Usage: python3 tools/play-assets.py [en si ta]"""
import base64, os, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent; OUT = ROOT / 'store/play'; PORT = '8841'; TMP = '/tmp/ol-play'
CAP = {
  'en': ['O/L Maths and Science in one place', 'Cue cards chosen for you every day', 'Turn every idea in 3D', 'Look inside the human body', 'Predict first, then watch', 'Every step explained', 'Try practicals on your phone', 'See what to improve next'],
  'si': ['සා/පෙළ ගණිතය සහ විද්‍යාව එකම තැනක', 'දිනපතා ඔබටම තේරූ කාඩ්පත්', 'සෑම අදහසක්ම ත්‍රිමාණව', 'මිනිස් සිරුර ඇතුළත බලන්න', 'පළමුව සිතන්න, පසුව බලන්න', 'සෑම පියවරක්ම පැහැදිලිව', 'දුරකථනයේම ප්‍රායෝගික පරීක්ෂණ', 'ඊළඟට දියුණු කළ යුතු දේ'],
  'ta': ['சா/த கணிதமும் விஞ்ஞானமும் ஒரே இடத்தில்', 'தினமும் உங்களுக்கான அட்டைகள்', 'ஒவ்வொரு கருத்தும் 3D இல்', 'மனித உடலின் உள்ளே பாருங்கள்', 'முதலில் ஊகியுங்கள், பின் பாருங்கள்', 'ஒவ்வொரு படியும் விளக்கத்துடன்', 'தொலைபேசியிலேயே செய்முறைகள்', 'அடுத்து எதை மேம்படுத்துவது'],
}
FEAT = {'en': 'O/L Maths and Science for Grades 10 and 11', 'si': 'සා/පෙළ ගණිතය සහ විද්‍යාව, 10 සහ 11 ශ්‍රේණි', 'ta': 'சா/த கணிதமும் விஞ்ஞானமும், தரம் 10, 11'}
NAME = {'en': 'Nimali', 'si': 'නිමාලි', 'ta': 'நிலா'}
FONT = "@font-face{font-family:Cav;src:url(/fonts/caveat-700.woff2)}@font-face{font-family:G;font-weight:400 900;src:url(/fonts/gabarito.woff2)}@font-face{font-family:S;font-weight:700;src:url(/fonts/noto-sans-sinhala-sinhala-700-normal.woff2)}@font-face{font-family:T;font-weight:700;src:url(/fonts/noto-sans-tamil-tamil-700-normal.woff2)}*{font-family:G,S,T,sans-serif;box-sizing:border-box}body{margin:0}"
BACK = ['#CFE4FF,#8FBEFA', '#FFE9DA,#FFC3A0', '#E7E2FA,#BDB4EE']
B64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
SEED = "if(!localStorage.getItem('ol-users')){const L=localStorage;L.setItem('ol-lang','%s');L.setItem('ol-grade','10');L.setItem('ol-onboarded','1');L.setItem('ol-agreed','1');L.setItem('ol-motion','full');L.setItem('ol-users',JSON.stringify([{id:'t1',name:'%s',color:'#2F67CF',grade:'10',examYear:'2028'}]));L.setItem('ol-user','t1')}"
# example progress of an invented student, so the charts are not empty
FAKE = """()=>{const D=864e5,now=Date.now(),P=OL.st.P,S=OL.sci,Q=S.P();OL.LIST.slice(0,38).forEach((x,i)=>{const s=[9,8,6,10,7,5,8,9][i%8];P.viewed[x.id]=now-(40-i)*D;P.best[x.id]=s;P.log[x.id]=[];for(let k=0;k<10;k++)P.log[x.id].push([now-(40-i)*D+k*1000,k<s?1:0,'t']);P.attempts.push({id:x.id,s,t:now-(40-i)*D});if(i%2)P.cue[x.id]={step:2+i%3,due:now+(i%5-1)*D,reps:2,lapses:0,last:now-(3+i%6)*D,r:2}});
  S.secsOf('10','sci').slice(0,44).forEach((s,i)=>{const b=[90,80,60,100,70,85][i%6];Q.viewed[s.id]=now-(45-i)*D;Q.best[s.id]=b;if(b>=70)Q.done[s.id]=now-(45-i)*D;Q.log[s.id]=[];for(let k=0;k<8;k++)Q.log[s.id].push([now-(45-i)*D+k*1000,k*12<b?1:0]);Q.hist.push({sj:'sci',pc:b,k:'test',id:s.id,t:now-(45-i)*D});(s.c||[]).forEach((c,j)=>{Q.cue[s.id+'~'+j]={step:2,due:now+(j===0&&i%7===1?-1:3+i%4)*D,n:2,last:now-(3+i%5)*D}})});
  for(let d=0;d<12;d++){const k=S.dayKey?S.dayKey(new Date(now-d*D)):'';if(k&&Q.days)Q.days[k]=(Q.days[k]||0)+2+d%3;if(P.days&&OL.dayKey)P.days[OL.dayKey(new Date(now-d*D))]=2+d%3}OL.save();S.save()}"""

def frame(b, shot, cap, lang, path, n):
    g = b.new_page(viewport={'width': 1080, 'height': 1920}, bypass_csp=True); g.goto(f'http://localhost:{PORT}/privacy.html')
    g.set_content(f"""<html lang="{lang}"><style>{FONT}.f{{width:1080px;height:1920px;background:linear-gradient(165deg,{BACK[n % 3]});position:relative;overflow:hidden}}
    h1{{position:absolute;left:64px;right:64px;top:80px;height:210px;display:flex;align-items:center;justify-content:center;color:#13275F;font-size:76px;line-height:1.16;text-align:center;margin:0;font-weight:800;text-wrap:balance}}html:lang(si) h1,html:lang(ta) h1{{font-size:60px;line-height:1.34;font-weight:700}}
    img{{position:absolute;left:110px;top:336px;width:860px;border-radius:74px 74px 0 0;border:14px solid #13275F;border-bottom:0;box-shadow:0 30px 90px #13275F55}}</style><div class="f"><h1>{cap}</h1><img src="data:image/png;base64,{B64(shot)}"></div>""")
    g.wait_for_timeout(500); g.screenshot(path=path); g.close()

def icon(size):
    return (ROOT / 'icons/icon.svg').read_text()

def feature(b, lang, path):
    g = b.new_page(viewport={'width': 1024, 'height': 500}, bypass_csp=True); g.goto(f'http://localhost:{PORT}/privacy.html')
    g.set_content(f"""<html lang="{lang}"><style>{FONT}.f{{width:1024px;height:500px;background:linear-gradient(120deg,#DCEBFF,#A9CDFF 60%,#FFD2B5);position:relative;overflow:hidden;color:#13275F}}.t{{position:absolute;left:56px;top:0;height:500px;width:470px;display:flex;flex-direction:column;justify-content:center}}
    .i svg{{width:104px;height:104px;border-radius:26px;box-shadow:0 10px 30px #13275F33;display:block}}h1{{font:700 88px/1 Cav;margin:20px 0 10px}}p{{font-size:31px;line-height:1.3;font-weight:700;margin:0 0 12px}}html:lang(si) p,html:lang(ta) p{{font-size:25px;text-wrap:balance;line-height:1.45}}small{{font-size:23px;font-weight:500}}
    img{{position:absolute;width:232px;border:6px solid #13275F;border-radius:30px;box-shadow:0 18px 50px #13275F55}}</style>
    <div class="f"><div class="t"><div class="i">{icon(104)}</div><h1>EduLab OL</h1><p>{FEAT[lang]}</p><small>English · සිංහල · தமிழ்</small></div><img style="left:548px;top:96px;transform:rotate(-6deg)" src="data:image/png;base64,{B64(f'{TMP}/{lang}4.png')}"><img style="left:766px;top:36px;transform:rotate(5deg)" src="data:image/png;base64,{B64(f'{TMP}/{lang}1.png')}"></div>""")
    g.wait_for_timeout(500); g.screenshot(path=path); g.close()

def open_app(b, lang, w, h, dpr):
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, service_workers='block'); c.add_init_script(SEED % (lang, NAME[lang]))
    g = c.new_page(); g.on('pageerror', lambda e: print('ERR', str(e)[:200])); g.goto(f'http://localhost:{PORT}/index.html?tier=2'); g.wait_for_timeout(1200); g.evaluate(FAKE); g.reload(); g.wait_for_timeout(900); return c, g
def to(g, h, w): g.evaluate("h=>{location.hash=h}", h); g.wait_for_timeout(w)
def nxt(g, n):
    for _ in range(n): g.click('[data-m="1"]'); g.wait_for_timeout(450)
FAR = "s=>{const e=document.querySelector(s);if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-84)}"
LOW = FAR.replace('-84', '-150')   # below the lesson's tab bar

def scenes(g):
    """the eight screens, in the order of the captions"""
    def home(): to(g, '#home', 1200); g.evaluate(FAR, '.hello'); g.wait_for_timeout(500)
    def cards(): to(g, '#sci/cards', 1800); g.evaluate(FAR, '.cs-today'); g.wait_for_timeout(1200)
    def m3(): to(g, '#set/s10-6-2', 900); nxt(g, 2); g.wait_for_timeout(4500)
    def body(): to(g, '#3d/heart', 5500); g.evaluate(FAR, '.title'); g.wait_for_timeout(700)
    def poe(): to(g, '#sci/l/s10-2-7/3d', 4500); g.evaluate(LOW, '.cs-3d'); g.wait_for_timeout(800)
    def ex(): to(g, '#u15-1/examples', 1500); g.evaluate("()=>{for(let i=0;i<2;i++){const b=[...document.querySelectorAll('#exStage button')].find(x=>/pri/.test(x.className)&&!x.disabled&&x.offsetWidth);if(b)b.click()}}"); g.evaluate(LOW, '#exQ'); g.wait_for_timeout(1200)
    def lab(): to(g, '#sci/lab/' + g.evaluate("()=>{const L=OL.sci.labs.ofGrade('10');return (L.find(l=>l.kind==='sim'||l.scene||l.cols)||L[0]).id}"), 1800); g.evaluate(FAR, '.title'); g.wait_for_timeout(700)
    def prog(): to(g, '#sci/progress', 2000)
    return [home, cards, m3, body, poe, ex, lab, prog]

def main():
    os.makedirs(TMP, exist_ok=True); langs = sys.argv[1:] or ['en', 'si', 'ta']
    sv = subprocess.Popen([sys.executable, '-m', 'http.server', PORT, '-d', str(ROOT / 'www')], stdout=-3, stderr=-3); time.sleep(1)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--use-gl=swiftshader', '--enable-webgl', '--enable-unsafe-swiftshader'])
            for lang in langs:
                (OUT / lang).mkdir(parents=True, exist_ok=True); c, g = open_app(b, lang, 390, 735, 2.4)
                for i, f in enumerate(scenes(g)): f(); s = f'{TMP}/{lang}{i + 1}.png'; g.screenshot(path=s); frame(b, s, CAP[lang][i], lang, str(OUT / lang / f'phone-{i + 1}.png'), i)
                c.close(); feature(b, lang, str(OUT / lang / 'feature-graphic.png')); print(lang, 'done', flush=True)
            if 'en' in langs:
                for name, w, h in [('tablet7', 600, 960), ('tablet10', 800, 1280)]:
                    c, g = open_app(b, 'en', w, h, 2); S = scenes(g)
                    for n, k in enumerate([0, 1, 2, 3, 7]): S[k](); g.screenshot(path=str(OUT / 'en' / f'{name}-{n + 1}.png'))
                    c.close(); print(name, 'done', flush=True)
            # Google Play rounds the corners itself, so the store icon is a full square
            g = b.new_page(viewport={'width': 512, 'height': 512}); import re
            svg = re.sub(r'(<rect[^>]*?) rx="[^"]*"', r'\1', (ROOT / 'icons/icon.svg').read_text(), count=1); g.set_content(f'<style>body{{margin:0}}svg{{width:512px;height:512px;display:block}}</style>{svg}'); g.screenshot(path=str(OUT / 'icon-512.png')); b.close()
    finally: sv.kill()
    for f in OUT.rglob('*.png'):
        im = Image.open(f).convert('RGB'); im.save(f)
if __name__ == '__main__': main()
