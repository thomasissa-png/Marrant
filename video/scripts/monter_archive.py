"""Monte des plans d'archive (domaine public) aux couleurs de la marque, calés sur la prise de voix.
Usage : monter_archive.py <fiche.json> [dose de violet 0-100] [suffixe]   ->   public/film/<id>.mp4 (muet, 1080 x 1360, 30 i/s)

fiche : {"id", "source": film, "duree": s, "plans": [{"a": instant dans la vidéo (s), "de": instant dans le film (s), "x": centre du cadrage 0-1, "zoom": 1 ou plus, "vitesse": 1, "clarte": 1}]}
Source : le fichier d'origine (.mpeg) converti une fois, sinon les coupes tombent à la demi-seconde près :
  ffmpeg -i film.mpeg -vf "bwdif=0,scale=960:720:flags=lanczos,setsar=1" -an -c:v libx264 -crf 14 -g 1 -pix_fmt yuv420p film-net.mp4
Teinte : la luminance passe du noir de la charte au blanc par nos violets (même traitement pour toutes les archives).
"""
import json
import subprocess
import sys
from pathlib import Path

L, H = 1080, 1360
RACINE = Path(__file__).parent.parent
# Dosage retenu après quatre relectures (27/12) : vrai noir et blanc, une pointe de violet dans les ombres.
# Le violet franc est réservé au mot dit, au filet, à la signature et à l'étiquette : c'est lui qu'on doit reconnaître.
RAMPE = [(0, 0x0D, 0x0D, 0x0D), (0.2, 0x2A, 0x26, 0x38), (0.45, 0x70, 0x6B, 0x7D), (0.7, 0xBF, 0xBC, 0xC8), (1, 0xF6, 0xF4, 0xFB)]
DOSE = float(sys.argv[2]) / 100 if len(sys.argv) > 2 else 1.0  # 0 : noir et blanc, 1 : tout violet
courbe = lambda k: ' '.join(f'{p[0]}/{p[0] + (p[k] / 255 - p[0]) * DOSE:.3f}' for p in RAMPE)
f = json.loads(Path(sys.argv[1]).read_text())
plans = f['plans']
entrees, filtres = [], []
for i, p in enumerate(plans):
    fin = plans[i + 1]['a'] if i + 1 < len(plans) else f['duree']
    n = round(fin * 30) - round(p['a'] * 30)
    entrees += ['-ss', str(p['de']), '-t', str(n / 30 * p.get('vitesse', 1) + 0.2), '-i', p.get('source', f['source'])]
    z = p.get('zoom', 1)
    crop = f"crop=w='ih*{L / H}/{z}':h='ih/{z}':x='(iw-ow)*{p.get('x', 0.5)}':y='(ih-oh)*{p.get('y', 0.4)}'"
    v = p.get('vitesse', 1)
    # ralenti marqué : images intermédiaires calculées (après le cadrage, sinon c'est interminable), sinon le mouvement saute
    temps = f'setpts=PTS/{v},' + ('minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1' if v < 0.5 else 'fps=30')
    filtres.append(f"[{i}:v]crop=iw*0.95:ih*0.95,hqdn3d=1.5:1.5:5:5,{crop},{temps},scale={L}:{H}:flags=lanczos,unsharp=7:7:0.5,"
                   f"eq=gamma={p.get('clarte', 1)},trim=end_frame={n},setpts=PTS-STARTPTS,setsar=1[v{i}]")
fusion = ''.join(f'[v{i}]' for i in range(len(plans))) + f'concat=n={len(plans)}:v=1[c]'
teinte = f"[c]format=gray,normalize=smoothing=20:strength=0.6,curves=all='0/0 0.25/0.2 0.6/0.62 1/1',format=gbrp,curves=r='{courbe(1)}':g='{courbe(2)}':b='{courbe(3)}',format=yuv420p,noise=c0s=7:c0f=t[o]"
sortie = RACINE / 'public' / 'film' / f"{f['id']}{sys.argv[3] if len(sys.argv) > 3 else ''}.mp4"
subprocess.run(['ffmpeg', '-v', 'error', '-y', *entrees, '-filter_complex', ';'.join([*filtres, fusion, teinte]), '-map', '[o]', '-an',
                '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', str(sortie)], check=True)
print(sortie)
