"""Monte des plans d'archive (domaine public) aux couleurs de la marque, calés sur la prise de voix.
Usage : monter_archive.py <fiche.json> [dose de violet 0-100] [suffixe]   ->   public/film/<id>.mp4 (muet, 1080 x 1360, 30 i/s)

fiche : {"id", "source": film, "duree": s, "plans": [{"a": instant dans la vidéo (s), "de": instant dans le film (s), "x": centre du cadrage 0-1, "zoom": 1 ou plus, "vitesse": 1, "clarte": 1}]}
Teinte : la luminance passe du noir de la charte au blanc par nos violets (même traitement pour toutes les archives).
"""
import json
import subprocess
import sys
from pathlib import Path

L, H = 1080, 1360
RACINE = Path(__file__).parent.parent
# Dosage retenu après jury (27/12) : le violet vit dans les ombres, les visages restent presque neutres, le blanc du bandeau reste le plus clair.
RAMPE = [(0, 0x0D, 0x0D, 0x0D), (0.2, 0x2B, 0x20, 0x4A), (0.45, 0x75, 0x69, 0x91), (0.7, 0xC0, 0xBA, 0xCE), (1, 0xF3, 0xF0, 0xFF)]
DOSE = float(sys.argv[2]) / 100 if len(sys.argv) > 2 else 1.0  # 0 : noir et blanc, 1 : tout violet
courbe = lambda k: ' '.join(f'{p[0]}/{p[0] + (p[k] / 255 - p[0]) * DOSE:.3f}' for p in RAMPE)
f = json.loads(Path(sys.argv[1]).read_text())
plans = f['plans']
entrees, filtres = [], []
for i, p in enumerate(plans):
    fin = plans[i + 1]['a'] if i + 1 < len(plans) else f['duree']
    n = round(fin * 30) - round(p['a'] * 30)
    entrees += ['-ss', str(p['de']), '-t', str(n / 30 * p.get('vitesse', 1) + 0.5), '-i', p.get('source', f['source'])]
    z = p.get('zoom', 1)
    crop = f"crop=w='ih*{L / H}/{z}':h='ih/{z}':x='(iw-ow)*{p.get('x', 0.5)}':y='(ih-oh)*{p.get('y', 0.4)}'"
    filtres.append(f'[{i}:v]setpts=PTS/{p.get('vitesse', 1)},fps=30,crop=iw*0.95:ih*0.95,hqdn3d=2:2:4:4,{crop},scale={L}:{H}:flags=lanczos,unsharp=5:5:0.6,'
                   f"eq=gamma={p.get('clarte', 1)}," f'trim=end_frame={n},setpts=PTS-STARTPTS,setsar=1[v{i}]')
fusion = ''.join(f'[v{i}]' for i in range(len(plans))) + f'concat=n={len(plans)}:v=1[c]'
teinte = f"[c]format=gray,normalize=smoothing=20:strength=0.6,curves=all='0/0 0.25/0.2 0.6/0.62 1/1',format=gbrp,curves=r='{courbe(1)}':g='{courbe(2)}':b='{courbe(3)}',format=yuv420p,noise=c0s=7:c0f=t[o]"
sortie = RACINE / 'public' / 'film' / f"{f['id']}{sys.argv[3] if len(sys.argv) > 3 else ''}.mp4"
subprocess.run(['ffmpeg', '-v', 'error', '-y', *entrees, '-filter_complex', ';'.join([*filtres, fusion, teinte]), '-map', '[o]', '-an',
                '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', str(sortie)], check=True)
print(sortie)
