"""Cherche les sauts d'image hors des coupes prévues (plan parasite resté au début ou à la fin d'un plan).
Usage : verifier_coupes.py <id> [...]
"""
import json
import subprocess
import sys

import numpy as np

for i in sys.argv[1:]:
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'public/film/{i}.mp4', '-vf', 'scale=54:68,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    x = np.frombuffer(b, np.uint8).reshape(-1, 68, 54).astype(float)
    d = np.abs(np.diff(x, axis=0)).mean((1, 2))
    c = {round(p['a'] * 30) for p in json.load(open(f'fiches/archive-{i}.json'))['plans']}
    print(i, len(x), 'images ; sauts imprévus :', [(int(k) + 1, round(float(d[k]), 1)) for k in np.where(d > 30)[0] if int(k) + 1 not in c] or 'aucun')
