"""Une musique différente pour chaque vidéo (Thomas, 27/12), fabriquée de zéro : libre de droits, jamais détectée comme un titre du commerce.

Usage : musique_video.py <id de la vidéo> [style] [--essai]
Sans style : le premier style absent des dernières vidéos. Un même style ne revient pas avant 5 vidéos ;
quand il revient, tonalité, tempo et mélodie changent (graine tirée de l'id). Registre : fiches/musiques.json.
Écrit public/son/musique/<id>-boucle.wav (16 s, sous la voix) et <id>-reprise.wav (5 s, sortie).
"""
import json
import sys
import zlib
from pathlib import Path

import numpy as np

import musique as M
from musique import SR, balai, claquement, contrebasse, f0, piano, poser
from son_scene import ecrire, filtre, reverb

RACINE = Path(__file__).resolve().parent.parent
REGISTRE = RACINE / 'fiches' / 'musiques.json'
rng = np.random.default_rng(1)


def note(m, duree, partiels, chute, attaque=0.003, vib=0.0):
    n = int(duree * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * f0(m) * t + (vib * np.sin(2 * np.pi * 5.2 * t) if vib else 0)
    s = sum(g * np.sin(k * ph) * np.exp(-t * chute * (1 + 0.35 * (k - 1))) for k, g in partiels if k * f0(m) < 15000)
    return s * np.minimum(1, t / attaque) * np.minimum(1, (duree - t) / 0.03)


celesta = lambda m, d, g=1: g * note(m, max(d, 0.9), [(1, 1), (3, .12), (4.02, .22), (6.1, .05)], 3.6)
vibra = lambda m, d, g=1: g * note(m, max(d, 1.3), [(1, 1), (4, .16), (10, .03)], 1.7) * (1 + 0.22 * np.sin(2 * np.pi * 5.5 * np.arange(int(max(d, 1.3) * SR)) / SR))
marimba = lambda m, d, g=1: g * note(m, 0.5, [(1, 1), (3.9, .3), (9.2, .08)], 9)
clarinette = lambda m, d, g=1: g * filtre(note(m, d, [(1, 1), (3, .42), (5, .2), (7, .1), (2, .05)], 0.6, 0.03, 0.10), haut=2600)
orgue = lambda m, d, g=1: g * 0.6 * note(m, d, [(1, 1), (2, .6), (3, .35), (4, .25), (6, .12)], 0.25, 0.012, 0.16)


def pizz(m, d, g=1):
    return g * filtre(contrebasse(m, min(0.45, max(d, .3)), 1.0) * np.exp(-np.arange(int(min(0.45, max(d, .3)) * SR)) / SR * 7), bas=90)


def guitare(m, d, g=1):
    return g * filtre(contrebasse(m, max(d, 0.35), 1.3) * np.exp(-np.arange(int(max(d, 0.35) * SR)) / SR * 3.5), bas=140)


def bois(aigu=1.0):
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 820 * aigu * t) + 0.5 * np.sin(2 * np.pi * 1310 * aigu * t)) * np.exp(-t * 75)


def grelots():
    n = int(0.20 * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((4100, 0), (5230, 1), (6480, 2), (7350, .5)))
    return s / 4 * np.exp(-t * 20) + 0.25 * filtre(rng.standard_normal(n), bas=5000, haut=9000) * np.exp(-t * 35)


def caisse():
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    return filtre(rng.standard_normal(n), bas=900, haut=6500) * np.exp(-t * 38) * 0.8


# Chaque style : tempo, temps par mesure, swing (place du contretemps), 4 mesures d'accords (notes MIDI), et qui joue quoi.
# basse : [(temps, degré dans l'accord, durée)] ; accords : temps où ils tombent ; air : [(mesure, temps, note de l'accord, octave)].
Dm, Gm, A7, C, F, Bb, Em, G, D, Am, E7, Fm, Cm, Eb = ([2, 5, 9], [7, 10, 14], [9, 13, 16, 19], [0, 4, 7], [5, 9, 12], [10, 14, 17], [4, 7, 11],
                                                   [7, 11, 14], [2, 6, 9], [9, 12, 16], [4, 8, 11, 14], [5, 8, 12], [0, 3, 7], [3, 7, 10])
STYLES = {
    'valse-de-fete': dict(bpm=152, n=3, sw=.5, acc=[F, Bb, C, F], basse=[(0, 0, .9)], coups=[1, 2], qui=(contrebasse, celesta, celesta), oct=(36, 60, 72),
                          air=[(0, 0, 2), (0, 2, 1), (1, 0, 2), (1, 1, 1), (1, 2, 0), (2, 0, 1), (2, 2, 2), (3, 0, 0)], perc=[(0, 'grelots', .5), (1, 'grelots', .28), (2, 'grelots', .28), (1, 'balai', .5), (2, 'balai', .5)]),
    'automate': dict(bpm=120, n=4, sw=.5, acc=[Cm, Cm, Fm, G], basse=[(0, 0, .4), (1, 2, .4), (2, 0, .4), (3, 1, .4)], coups=[.5, 1.5, 2.5, 3.5], qui=(pizz, marimba, clarinette), oct=(36, 60, 48),
                     air=[(0, 0, 0), (0, 1.5, 1), (0, 2, 2), (2, 0, 2), (2, 1.5, 1), (2, 2, 0), (3, 2, 1)], perc=[(0, 'bois', .5), (1, 'bois-aigu', .35), (2, 'bois', .5), (3, 'bois-aigu', .35), (.5, 'balai', .5), (1.5, 'balai', .5), (2.5, 'balai', .5), (3.5, 'balai', .7)]),
    'petit-club': dict(bpm=112, n=4, sw=2 / 3, acc=[Dm, Gm, Dm, A7], basse=[(0, 0, 1), (1, 1, 1), (2, 2, 1), (3, 1, 1)], coups=[1 + 2 / 3], qui=(contrebasse, piano, vibra), oct=(36, 60, 72),
                       air=[(1, 2, 1), (3, 0, 2), (3, 2, 1)], perc=[(1, 'doigts', .5), (3, 'doigts', .5), (0, 'balai', .5), (1, 'balai', .8), (2, 'balai', .5), (3, 'balai', .8)]),
    'bossa-de-bureau': dict(bpm=132, n=4, sw=.5, acc=[Am, Dm, G, C], basse=[(0, 0, 1.3), (1.5, 2, .5), (2, 2, 1.3), (3.5, 0, .5)], coups=[0, 1, 2.5, 3.5], qui=(contrebasse, guitare, vibra), oct=(36, 60, 72),
                            air=[(0, 1, 2), (0, 2.5, 1), (1, 1, 2), (2, 0, 2), (2, 2.5, 0), (3, 1, 1)], perc=[(0, 'bois', .3), (1.5, 'bois', .3), (3, 'bois', .3), (.5, 'balai', .4), (1, 'balai', .4), (2, 'balai', .4), (2.5, 'balai', .4), (3.5, 'balai', .4)]),
    'enquete': dict(bpm=96, n=4, sw=2 / 3, acc=[Em, Em, C, A7], basse=[(0, 0, .9), (2 / 3, 0, .3), (2, 2, .9), (3, 1, .9)], coups=[3], qui=(contrebasse, vibra, clarinette), oct=(36, 60, 60),
                    air=[(0, 1, 0), (0, 1 + 2 / 3, 1), (0, 2, 2), (2, 1, 2), (2, 2, 1), (3, 2, 0)], perc=[(1, 'doigts', .55), (3, 'doigts', .55), (0, 'balai', .35), (2, 'balai', .35)]),
    'marche-de-quartier': dict(bpm=126, n=2, sw=.5, acc=[G, G, D, G], basse=[(0, 0, .5), (1, 2, .5)], coups=[.5, 1.5], qui=(pizz, guitare, clarinette), oct=(36, 60, 72),
                               air=[(0, 0, 0), (0, 1, 1), (1, 0, 2), (2, 0, 1), (2, 1, 2), (3, 0, 0)], perc=[(0, 'caisse', .4), (1, 'caisse', .55), (1.5, 'caisse', .25)]),
    'orgue-de-gala': dict(bpm=138, n=4, sw=2 / 3, acc=[C, Am, F, G], basse=[(0, 0, 1), (1, 1, 1), (2, 2, 1), (3, 1, 1)], coups=[0, 1 + 2 / 3, 3], qui=(contrebasse, orgue, orgue), oct=(36, 60, 72),
                          air=[(1, 2, 2), (1, 2 + 2 / 3, 1), (3, 0, 1), (3, 1 + 2 / 3, 2)], perc=[(0, 'balai', .5), (1, 'doigts', .4), (2, 'balai', .5), (3, 'doigts', .4), (3 + 2 / 3, 'balai', .4)]),
    'manege': dict(bpm=168, n=3, sw=.5, acc=[Dm, Dm, Gm, A7], basse=[(0, 0, .8)], coups=[1, 2], qui=(pizz, guitare, celesta), oct=(36, 60, 72),
                   air=[(0, 0, 2), (0, 1, 1), (0, 2, 2), (1, 0, 0), (2, 0, 1), (2, 1, 0), (2, 2, 1), (3, 0, 2)], perc=[(0, 'bois', .35), (1, 'balai', .5), (2, 'balai', .5)]),
}
PERC = {'grelots': grelots, 'balai': lambda: balai(0.14), 'bois': bois, 'bois-aigu': lambda: bois(1.35), 'doigts': claquement, 'caisse': caisse}


def jouer(s, duree, ton, graine):
    r = np.random.default_rng(graine)
    T, n = 60 / s['bpm'], s['n']
    basse, acc, air, perc = (np.zeros(int(duree * SR)) for _ in range(4))
    b_, a_, m_ = s['qui']
    ob, oa, om = s['oct']
    variante = {k: int(r.integers(0, 3)) for k in range(len(s['air']))} if graine % 3 else {}
    for mes in range(int(duree / T / n) + 1):
        ch, t0 = s['acc'][mes % 4], mes * n * T
        humain = lambda: float(r.normal(0, 0.004))
        for t, d, l in s['basse']:
            poser(basse, b_(ob + ton + ch[d % len(ch)] % 12, l * T, 0.95 if t == 0 else 0.82), max(0, t0 + t * T + humain()))
        for t in s['coups']:
            x = a_([oa + ton + k for k in ch], 0.8 * T) if a_ is piano else sum(a_(oa + ton + k, 0.8 * T) for k in ch) / len(ch)
            poser(acc, x, max(0, t0 + t * T + humain()), 0.8)
        for k, (q, t, d) in enumerate(s['air']):
            if q == mes % 4 and not (mes // 4 % 2 and variante.get(k) == 0):  # la deuxième fois, l'air respire
                h = om + ton + ch[(d + (variante.get(k, 0) == 2)) % len(ch)] % 12
                poser(air, m_([h], 0.9 * T) if m_ is piano else m_(h, 0.9 * T), max(0, t0 + t * T + humain()))
        for t, q, g in s['perc']:
            poser(perc, PERC[q](), max(0, t0 + t * T + humain()), g)
    niv = lambda x, v: x * v / (np.sqrt(np.mean(x ** 2)) + 1e-9)
    k = len(basse)
    # la voix d'abord : creux autour de 1 à 4 kHz sur tout ce qui n'est pas la basse
    haut = reverb(niv(acc, .55) + niv(air, .60) + niv(perc, .22), 1.0, 0.25)[:k]
    F = np.fft.rfftfreq(k, 1 / SR) + 1e-9
    haut = np.fft.irfft(np.fft.rfft(haut) * (1 - 0.45 * np.exp(-(np.log2(F / 2000) / 0.9) ** 2)), k)
    return niv(basse, 1.0) + haut


def caler(nom, x, rms=-22.0):
    """Toutes les musiques au même niveau moyen, pour que la voix garde la même place d'une vidéo à l'autre."""
    c = 20 * np.log10(np.abs(x).max() / np.sqrt(np.mean(x ** 2)))
    if rms + c > -1:  # écrête en douceur les pointes
        s = np.abs(x).max() * 10 ** ((-1 - rms - c) / 20)
        x = s * np.tanh(x / s)
        c = 20 * np.log10(np.abs(x).max() / np.sqrt(np.mean(x ** 2)))
    ecrire(nom, x, min(-1, rms + c))


def fabriquer(ident, nom):
    s, g = STYLES[nom], zlib.crc32(ident.encode())
    ton = [0, 2, -2, 3, -1][g % 5]
    s = {**s, 'bpm': s['bpm'] * [1, 1.04, .96][g // 5 % 3]}
    (RACINE / 'public' / 'son' / 'musique').mkdir(exist_ok=True)
    caler(f'musique/{ident}-boucle.wav', jouer(s, 16.0, ton, g))
    # sortie : deux mesures puis l'accord final qui reste
    T = 60 / s['bpm']
    d, x = 5.0, np.zeros(int(5.0 * SR))
    deb = jouer({**s, 'acc': [s['acc'][3], s['acc'][0]] * 2}, s['n'] * T, ton, g)
    poser(x, deb * np.minimum(1, (len(deb) - np.arange(len(deb))) / (0.03 * SR)), 0)
    fin, t = s['acc'][0], s['n'] * T
    pic = np.abs(deb).max()
    poser(x, contrebasse(s['oct'][0] + ton + fin[0] % 12, 2.2, 1.0), t, 0.9 * pic)
    m_ = s['qui'][2]
    for i, k in enumerate(fin[:3]):
        h = s['oct'][2] + ton + k
        poser(x, m_([h], 2.0) if m_ is piano else m_(h, 2.0), t + i * 0.05, 0.25 * pic)
    caler(f'musique/{ident}-reprise.wav', x * np.minimum(1, (d - np.arange(len(x)) / SR) / 1.2), -25.0)


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    ident = args[0]
    reg = json.loads(REGISTRE.read_text()) if REGISTRE.exists() else []
    recents = [r['style'] for r in reg if r['id'] != ident][-5:]
    nom = args[1] if len(args) > 1 else next(k for k in STYLES if k not in recents)
    if nom in recents and '--essai' not in sys.argv:
        sys.exit(f'« {nom} » a servi il y a moins de 5 vidéos : {recents}')
    fabriquer(ident, nom)
    if '--essai' not in sys.argv:
        reg = [r for r in reg if r['id'] != ident] + [{'id': ident, 'style': nom}]
        REGISTRE.write_text(json.dumps(reg, ensure_ascii=False, indent=1) + '\n')
    print(ident, nom)
