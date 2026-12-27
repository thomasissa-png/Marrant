"""Ajoute à src/prise/<id>.json l'instant de chaque mot écrit, d'après une transcription horodatée de la prise finie.
Usage : caler_mots.py <id> <mots.json> "<explication dite, en deux phrases séparées par |>"
"""
import json
import sys
from pathlib import Path

from preparer_prise import RACINE, regrouper

ident, transcription, explication = sys.argv[1:4]
p = RACINE / 'src' / 'prise' / f'{ident}.json'
d = json.loads(p.read_text())
W = [w for w in regrouper(json.load(open(transcription))) if any(c.isalnum() for c in w[0])]
phrases = [b['texte'] for b in d['blocs']] + explication.split('|')
debuts = [b['debut'] for b in d['blocs']] + [d['technique'], d['explication']]
i, sortie = 0, []
for n, (texte, debut) in enumerate(zip(phrases, debuts)):
    mots = []
    for m in texte.split():
        if any(c.isalnum() for c in m):
            mots.append({'mot': m, 'debut': W[i][1], 'fin': W[i][2]})
            i += 1
        elif m == '«':
            mots.append({'mot': m, 'debut': -1, 'fin': -1})
        else:
            mots[-1]['mot'] += '\u00a0' + m
    # guillemet ouvrant collé au mot suivant
    colle = []
    for m in mots:
        if colle and colle[-1]['debut'] < 0:
            colle[-1] = {**m, 'mot': colle[-1]['mot'] + '\u00a0' + m['mot']}
        else:
            colle.append(m)
    if n:  # le début de phrase vient du son, jamais de la transcription (elle anticipe et dévoilerait la chute)
        colle[0]['debut'] = max(colle[0]['debut'], debut)
        for a, b in zip(colle, colle[1:]):
            b['debut'] = max(b['debut'], round(a['debut'] + 0.08, 2))
    sortie.append(colle)
if i != len(W):
    sys.exit(f'{len(W)} mots entendus, {i} écrits')
d['phrases'] = sortie
p.write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
print(ident, [[(m['mot'], m['debut']) for m in ph] for ph in sortie][-4:])
