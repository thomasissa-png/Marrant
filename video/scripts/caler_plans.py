"""Cale les plans d'une archive sur les mots de la prise : on écrit « au mot X, tel plan », le script calcule les instants.
Usage : caler_plans.py <decoupage.json> [id ...]   ->   fiches/archive-<id>.json (à monter avec monter_archive.py)

decoupage : {id: {"source", "origine", "plans": [[repère, instant dans le film, x, y, zoom, vitesse, rôle], ...]}}
repère : 0 (début), "mot" (première fois), "mot#2" (deuxième fois), "mot>" (0,35 s après la fin du mot, pour le silence), "fin" (0,15 s après le dernier mot),
         "silence+0.6" (0,6 s après le dernier mot qui précède la chute) ; une image d'avance sur le mot, la coupe se voit mieux ainsi.
"""
import json
import re
import sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
D = json.loads(Path(sys.argv[1]).read_text())
net = lambda m: re.sub(r"[^\wàâçéèêëîïôûùüœ']", '', m.lower())
for i in sys.argv[2:] or D:
    d, p = D[i], json.loads((R / f'src/prise/{i}.json').read_text())
    mots = [m for ph in p['phrases'] for m in ph]
    fin_a, chute = p['phrases'][-4][-1]['fin'], p['phrases'][-3][0]['debut']

    def instant(r):
        if isinstance(r, (int, float)):
            return r
        if r == 'fin':
            return mots[-1]['fin'] + 0.15 + 1 / 6
        if r.startswith('silence'):
            return fin_a + float(r[7:] or 0) + 1 / 6
        if r == 'chute':
            return chute + 1 / 6 - 1 / 30
        if r.startswith('bruit'):
            return p['finChute'] + float(r[5:] or 0) + 1 / 6
        apres = r.endswith('>')
        mot, _, n = r.rstrip('>').partition('#')
        t = [m for m in mots if net(m['mot']) == mot][int(n or 1) - 1]
        return (t['fin'] + 0.35 if apres else t['debut'] - 1 / 30) + 1 / 6

    plans = [dict(a=round(instant(q[0]), 2), de=q[1], x=q[2], y=q[3], zoom=q[4], vitesse=q[5], role=q[6], **(q[7] if len(q) > 7 else {})) for q in d['plans']]
    duree = round(p['fin'] + 2.2, 2)
    for a, b in zip(plans, plans[1:]):
        if not 0.5 <= b['a'] - a['a'] <= 3.05:
            print(i, 'plan de', round(b['a'] - a['a'], 2), 's :', a['role'])
    (R / f'fiches/archive-{i}.json').write_text(json.dumps(dict(id=i, source=d['source'], origine=d['origine'], duree=duree, plans=plans), ensure_ascii=False, indent=1))
    print(i, 'durée', duree, '|', ' '.join(f"{q['a']}" for q in plans))
