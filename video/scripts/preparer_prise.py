"""Monte une vanne racontée : l'installation, un temps, la chute, un temps (le bruitage s'y pose), l'explication.

Usage : preparer_prise.py <fiche.json>
La fiche : id, installation {wav, mots, texte}, chute, explication {wav}, pause, respiration (secondes).
- texte de l'installation : « | » sépare les sous-titres ; mots : [[mot, début, fin, ...], ...] (transcription horodatée).
- pause : silence avant la chute. Il doit dépasser les autres silences, sinon la chute ne s'entend pas (Thomas, 26/12).
- chute {prises, textes, silence} : deux petites phrases (« Ils ont cherché un moment. » / « Puis rien. », ou
  « Là, tu sais ce qu'elle fait ? » / « Elle me lit… »), séparées par `silence` secondes, le plus long blanc de la vidéo
  (Thomas, 27/12). Une seule phrase reste possible : une prise, un texte.
- chute : une prise où la voix DESCEND et se pose. Si elle remonte, on attend une phrase de plus (Thomas, 27/12) ;
  à contrôler avec scripts/ton.py.
- explication : « Ça, c'est ce qu'on appelle <la technique>. <L'explication>. » ; la coupe se fait sur son plus grand silence.
Les prises peuvent (et devraient) être une voix humaine. Écrit public/son/prise/<id>.wav et src/prise/<id>.json.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

RACINE = Path(__file__).resolve().parent.parent
SR = 48000
PAS = SR // 100


def lire(p):
    with wave.open(str(p)) as w:
        x = np.frombuffer(w.readframes(-1), '<i2').astype(float) / 32768
        x = x.reshape(-1, w.getnchannels()).mean(1)
        n = int(len(x) * SR / w.getframerate())
        X, Y = np.fft.rfft(x), np.zeros(n // 2 + 1, complex)
        k = min(len(X), len(Y))
        Y[:k] = X[:k]
        return np.fft.irfft(Y, n) * n / len(x)


def sono(x, rng=np.random.default_rng(3)):
    """Micro de scène dans une petite salle : proximité, compression douce, salle courte."""
    f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    g = 1 / (1 + (80 / f) ** 4)
    g *= 1 + 0.25 * np.exp(-(np.log2(f / 160) / 0.7) ** 2) + 0.2 * np.exp(-(np.log2(f / 3000) / 0.9) ** 2)
    x = np.fft.irfft(np.fft.rfft(x) * g, len(x))
    env = np.sqrt(np.convolve(x ** 2, np.ones(1400) / 1400, 'same')) + 1e-6
    x = x * np.minimum(1, (0.4 * np.percentile(env, 95) / env) ** 0.3)
    n = int(0.6 * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 11)
    ir[: int(0.009 * SR)] = 0
    F = np.fft.rfftfreq(n, 1 / SR)
    ir = np.fft.irfft(np.fft.rfft(ir) / (1 + (F / 4200) ** 2), n)
    ir /= np.sqrt(np.sum(ir ** 2))
    L = len(x) + n
    return np.r_[x, np.zeros(n)] + 0.16 * np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)


def regrouper(liste):
    r = []
    for m, a, b, *_ in liste:
        if r and (m.startswith(("'", '’', '-')) or r[-1][0].endswith(("'", '’'))):
            r[-1] = [r[-1][0] + m, r[-1][1], b]
        else:
            r.append([m, a, b])
    return r


def niveaux(x):
    return np.array([np.sqrt(np.mean(x[i:i + PAS] ** 2)) for i in range(0, len(x) - PAS, PAS)])


def parole(p):
    """La prise sans ses blancs de début et de fin, ramenée à un niveau commun ; et ce qui a été retiré au début."""
    x = lire(p)
    e = niveaux(x)
    vif = np.flatnonzero(e > 0.03 * e.max())
    a, b = max(0, vif[0] - 3), min(len(e), vif[-1] + 6)
    y = x[a * PAS: b * PAS].copy()
    y[:240] *= np.linspace(0, 1, 240)
    y[-960:] *= np.linspace(1, 0, 960)
    return y * 0.1 / np.sqrt(np.mean(y[np.abs(y) > 0.05 * np.abs(y).max()] ** 2)), a / 100


def grand_blanc(x):
    """Le plus long silence à l'intérieur d'une prise : (durée, instant où la voix reprend), en centièmes."""
    e = niveaux(x)
    muet, mieux, k = e < 0.05 * e.max(), (0, 0), 0
    while k < len(e):
        f = k
        while f < len(e) and muet[f]:
            f += 1
        if 20 < k and f < len(e) - 10 and f - k > mieux[0]:
            mieux = (f - k, f)
        k = max(f, k + 1)
    return mieux


def sous_titres(x, retrait, mots, texte):
    W = [w for w in regrouper(json.load(open(mots))) if any(c.isalnum() for c in w[0])]
    groupes = [g.split() for g in texte.split('|')]
    compte = [sum(any(c.isalnum() for c in m) for m in g) for g in groupes]
    if len(W) < sum(compte):
        sys.exit(f'{len(W)} mots entendus pour {sum(compte)} attendus : ' + ' '.join(w[0] for w in W))
    e = niveaux(x)
    muet, blocs, i = e < 0.03 * e.max(), [], 0
    for g, n in zip(groupes, compte):
        # la transcription date souvent un mot dès le silence qui le précède : on attend que la voix reparte
        k, fin = int((W[i][1] - retrait) * 100), int((W[i][2] - retrait) * 100)
        j = max(0, k - 5)
        while i and j <= fin:
            f = j
            while f < len(e) and muet[f]:
                f += 1
            if f - j >= 8 and f > k:
                k = f
                break
            j = max(f, j + 1)
        blocs.append({'texte': ' '.join(g), 'debut': round(max(0, k / 100), 2)})
        i += n
    return blocs


if __name__ == '__main__':
    F = json.load(open(sys.argv[1]))
    inst, retrait = parole(F['installation']['wav'])
    # une ou deux petites phrases ; entre les deux, le plus long blanc de la vidéo
    phrases = [parole(p)[0] for p in F['chute']['prises']]
    chute, reprise = phrases[0], 0
    if len(phrases) == 2:
        reprise = len(chute) / SR + F['chute']['silence']
        chute = np.r_[chute, np.zeros(int(F['chute']['silence'] * SR)), phrases[1]]
    expl, _ = parole(F['explication']['wav'])
    blocs = sous_titres(inst, retrait, F['installation']['mots'], F['installation']['texte'])
    blanc = lambda s: np.zeros(int(s * SR))
    t_chute = len(inst) / SR + F['pause']
    fin_chute = t_chute + len(chute) / SR
    t_expl = fin_chute + F['respiration']
    for t, d in zip(F['chute']['textes'], (0.03, reprise + 0.03)):
        blocs.append({'texte': t, 'debut': round(t_chute + d, 2)})
    mieux = grand_blanc(expl)  # la coupe entre le nom de la technique et sa phrase
    # dans l'explication, le blanc reste court : le seul grand silence de la vidéo est celui d'avant la chute
    if mieux[0] > 50:
        trop, f = mieux[0] - 50, mieux[1]
        milieu = (f - mieux[0] // 2) * PAS
        expl = np.r_[expl[: milieu - trop * PAS // 2], expl[milieu + (trop - trop // 2) * PAS:]]
        mieux = (50, f - trop)
    y = sono(np.r_[inst, blanc(F['pause']), chute, blanc(F['respiration']), expl])
    y *= min(10 ** (-16 / 20) / np.sqrt(np.mean(y[np.abs(y) > 0.01] ** 2)), 0.8 / np.abs(y).max())
    dossier = RACINE / 'public' / 'son' / 'prise'
    dossier.mkdir(parents=True, exist_ok=True)
    with wave.open(str(dossier / f"{F['id']}.wav"), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((y * 32767).astype('<i2').tobytes())
    s = {'id': F['id'], 'blocs': blocs, 'finChute': round(fin_chute, 2), 'technique': round(t_expl, 2),
         'explication': round(t_expl + mieux[1] / 100, 2), 'fin': round(t_expl + len(expl) / SR, 2)}
    (RACINE / 'src' / 'prise').mkdir(exist_ok=True)
    (RACINE / 'src' / 'prise' / f"{F['id']}.json").write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n')
    print(json.dumps(s, ensure_ascii=False))
