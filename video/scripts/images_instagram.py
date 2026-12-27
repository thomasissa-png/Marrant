"""Images Instagram (carrousels de 2, 1080 x 1350) dans la même identité que les vidéos d'archive.
Usage : images_instagram.py <fiche.json> <dossier de sortie> [id ...]

fiche : {"sources": {nom: film converti (-net.mp4)}, "images": [{"id": "S02-C1", "vanne": texte avant la chute, "chute": texte, "technique", "explication",
         "photo1": [source, instant, x, y, zoom, clarté], "photo2": [...]}]}
Slide 1 : la vanne, chute dans le bandeau blanc. Slide 2 : la carte « La technique ». Textes repris à la virgule près de textes-grok.md.
"""
import base64
import html
import json
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
fiche, sortie, choix = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2]).resolve(), sys.argv[3:]
sortie.mkdir(parents=True, exist_ok=True)
travail = RACINE / 'out' / 'instagram'
travail.mkdir(parents=True, exist_ok=True)
L, H = 1080, 1350
RAMPE = [(0, 0x0D, 0x0D, 0x0D), (0.2, 0x2A, 0x26, 0x38), (0.45, 0x70, 0x6B, 0x7D), (0.7, 0xBF, 0xBC, 0xC8), (1, 0xF6, 0xF4, 0xFB)]  # la même que monter_archive.py
courbe = lambda k: ' '.join(f'{p[0]}/{p[k] / 255:.3f}' for p in RAMPE)


def photo(nom, hauteur, src, t, x, y, z, clarte=1):
    s = travail / f'{nom}.png'
    crop = f"crop=w='min(iw,ih*{L / hauteur})/{z}':h='min(ih,iw*{hauteur / L})/{z}':x='(iw-ow)*{x}':y='(ih-oh)*{y}'"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', fiche['sources'][src], '-frames:v', '1', '-vf',
                    f"crop=iw*0.95:ih*0.95,hqdn3d=2:2:0:0,{crop},scale={L}:{hauteur}:flags=lanczos,unsharp=7:7:0.5,eq=gamma={clarte},format=gray,normalize=smoothing=0:strength=0.6,"
                    f"curves=all='0/0 0.25/0.2 0.6/0.62 1/1',format=gbrp,curves=r='{courbe(1)}':g='{courbe(2)}':b='{courbe(3)}',noise=c0s=6", str(s)], check=True)
    return 'data:image/png;base64,' + base64.b64encode(s.read_bytes()).decode()


b64 = lambda p: base64.b64encode((RACINE / 'public' / p).read_bytes()).decode()
CSS = f"""
@font-face{{font-family:PJ;font-weight:700;src:url(data:font/ttf;base64,{b64('fonts/PlusJakartaSans-Bold.ttf')})}}
@font-face{{font-family:PJ;font-weight:800;src:url(data:font/ttf;base64,{b64('fonts/PlusJakartaSans-ExtraBold.ttf')})}}
*{{box-sizing:border-box;margin:0}} body{{width:{L}px;height:{H}px;background:#0D0D0D;font-family:PJ;color:#fff;overflow:hidden;position:relative}}
.sig{{position:absolute;left:72px;top:56px;height:44px;display:flex;align-items:center;gap:14px;font-weight:700;font-size:34px}} .sig img{{height:64px;margin:0 -10px 0 -18px}}
.page{{position:absolute;right:72px;top:56px;height:44px;line-height:44px;font-weight:700;font-size:34px;color:#A78BFA}}
.haut{{position:absolute;left:72px;right:72px;top:132px;bottom:0}} .haut.bas{{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start}}
.vanne{{font-weight:800;letter-spacing:-.02em;line-height:1.2;text-wrap:balance}}
.b{{display:inline;font-weight:800;letter-spacing:-.025em;line-height:1.36;background:#fff;color:#0D0D0D;padding:.06em .26em .1em;border-radius:.2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.bloc{{text-wrap:balance}} .v{{background:#6D28D9;color:#fff;box-shadow:0 0 0 7px #fff}}
.film{{position:absolute;left:0;bottom:0;width:{L}px;border-top:6px solid #7C3AED;overflow:hidden}} .film img{{width:100%;height:100%;object-fit:cover;display:block}}
"""
e = lambda t: html.escape(t).replace(' ?', '&nbsp;?').replace(' »', '&nbsp;»').replace('« ', '«&nbsp;')
sig = lambda n: f"<div class=sig><img src='data:image/png;base64,{b64('logo-d.png')}'>deviens-marrant.fr</div><div class=page>{n}/2</div>"
taches = []
for im in fiche['images']:
    if choix and im['id'] not in choix:
        continue
    n = len(im['vanne'])
    t1, tc = (62, 66) if n < 80 else (56, 62) if n < 125 else (52, 60)
    t1, tc = im.get('tailles', [t1, tc])
    h1, h2 = im.get('hauteur1', 690), 760
    p1, p2 = photo(im['id'] + '-1', h1, *im['photo1']), photo(im['id'] + '-2', h2, *im['photo2'])
    s1 = f"{sig(1)}<div class='haut bas' style='bottom:{h1 + 30}px;gap:22px'><div class=vanne style='font-size:{t1}px'>{e(im['vanne'])}</div><div class=bloc style='font-size:{tc}px'><span class=b>{e(im['chute'])}</span></div></div><div class=film style='height:{h1}px'><img src='{p1}'></div>"
    s2 = f"{sig(2)}<div class='haut bas' style='bottom:{h2 + 40}px;gap:26px'><div style='font-weight:700;font-size:46px;color:#C4B5FD'>La technique</div><div class=bloc style='font-size:84px;margin-left:7px'><span class='b v'>{e(im['technique'])}</span></div><div class=vanne style='font-size:50px;margin-top:8px'>{e(im['explication'])}</div></div><div class=film style='height:{h2}px'><img src='{p2}'></div>"
    for k, s in ((1, s1), (2, s2)):
        q = travail / f"{im['id']}-slide{k}.html"
        q.write_text(f"<!doctype html><meta charset=utf-8><style>{CSS}</style><body>{s}")
        taches.append([str(q), str(sortie / f"{im['id']}-slide{k}.png")])
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
for(const [a,s] of JSON.parse(process.argv[1])){await p.goto('file://'+a);await p.evaluate(()=>document.fonts.ready);
const d=await p.evaluate(()=>{const h=document.querySelector('.haut'),r=h.getBoundingClientRect();return Math.round(Math.min(...[...h.children].map(c=>c.getBoundingClientRect().top))-r.top)});
await p.screenshot({path:s});console.log(s.split('/').pop(),'marge haute',d);}await b.close()})()"""
subprocess.run(['node', '-e', js, json.dumps(taches)], check=True)
