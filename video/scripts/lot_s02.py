"""Le lot S02 (1er au 7 janvier) : textes, programme et notice, tirés d'une seule source ; le script refuse un lot qui ne respecte pas les règles.
Usage : lot_s02.py   ->   docs/social/lot-2026-S02-v4/livraison-grok.md et programme.md
"""
from pathlib import Path

SORTIE = Path(__file__).resolve().parents[2] / 'docs/social/lot-2026-S02-v4'
# vanne : (installation, chute, technique, explication, légende)
V = {
    'ALEXA': ("J'ai dit à Alexa de me raconter une blague.", "Elle m'a lu mon historique de recherches.",
              "l'autodérision", "une machine rend son verdict", "Demander une blague à une machine, mauvaise idée. #humour #alexa #ia"),
    'PARENTS': ("Mes parents m'ont dit qu'ils étaient fiers de moi. J'ai demandé pourquoi.", "Ils ont cherché un moment.",
                "le timing", "une pause répond à la question", "La question à ne jamais poser à ses parents. #humour #parents #famille"),
    'ROBERT': ("Pour mon entretien, j'ai emprunté le costume de mon père. Son nom est cousu sur la manche. Le recruteur m'a appelé Robert toute l'heure.",
               "Robert commence en septembre.", "l'ironie de situation", "Robert a le poste, moi j'ai rendu le costume",
               "Un costume emprunté, un entretien, un malentendu. #humour #entretien #emploi"),
    'DISCRETION': ("Mon manager m'a félicité pour ma discrétion.", "Je n'ai pas su comment le remercier sans me faire remarquer.",
                   "le paradoxe", "remercier ferait perdre la qualité saluée", "Un compliment au bureau, et comment y survivre. #humour #bureau #manager"),
    'NOTE': ("Au boulot, on peut noter notre manager. C'est anonyme. Du coup, je me lâche : trois paragraphes. Le lendemain, elle pose mon texte sur mon bureau.",
             "Elle a corrigé les fautes.", "l'arroseur arrosé", "je devais la noter, j'ai eu douze", "Une évaluation parfaitement anonyme. #humour #bureau #manager"),
    'VAISSELLE': ("Samedi, en soirée, un type m'explique sa crypto depuis quarante minutes. Pour lui échapper, je dis : « Bon, je vais faire la vaisselle. » Je ferme la porte de la cuisine. Je respire. Je me retourne.",
                  "Il a pris un torchon.", "la fausse sortie", "j'ai fui la conversation, elle m'a suivi", "Comment échapper à quelqu'un en soirée. #humour #soiree #crypto"),
    'PLOTS': ("Dimanche, je cours mon premier dix kilomètres. Derrière moi, un type m'encourage. « Allez, c'est bien, lâche rien ! » Pendant toute la course. À l'arrivée, je me retourne pour le remercier.",
              "Il ramassait les plots.", "le quiproquo", "j'avais un fan, il voulait rentrer", "Mon premier dix kilomètres, et mon premier fan. #humour #running #course"),
    'WIFI': ("Ma voisine m'invite à dîner. Ça fait deux ans que je suis sur son wifi. Elle le sait pas. Elle est adorable, elle me ressert deux fois. Arrive le dessert.",
             "Elle me dit : « Faudrait regarder moins de séries. »", "le sous-entendu", "elle n'accuse pas, elle conseille", "Un dîner chez la voisine, tout se passe bien. #humour #voisins #wifi"),
    'BUS': ("Ce matin, je cours après mon bus. Je crie, je fais de grands signes. Le chauffeur me voit dans le rétro. Il baisse sa vitre.",
            "Il me fait coucou.", "la fausse piste", "la vitre qui descend promettait un arrêt", "Courir après son bus, en vain. #humour #bus #matin"),
    'LYON': ("En réunion, je comprends rien. Alors je hoche la tête. Je hoche même quand ils rient. À la fin, tout le monde me serre la main.",
             "Lundi, j'ouvre l'agence de Lyon.", "l'engrenage", "chaque oui coûte plus cher que le précédent", "Dire oui en réunion sans écouter. #humour #reunion #bureau"),
}
JOURS = ['Vendredi 1', 'Samedi 2', 'Dimanche 3', 'Lundi 4', 'Mardi 5', 'Mercredi 6', 'Jeudi 7']
P = {
    'LinkedIn': ['PARENTS', 'PLOTS', 'ALEXA', 'LYON', 'ROBERT', 'BUS', 'NOTE'],
    'X': ['DISCRETION', 'BUS', 'ROBERT', 'WIFI', 'VAISSELLE', 'NOTE', 'PLOTS'],
    'video': ['ALEXA', 'VAISSELLE', 'PARENTS', 'NOTE', 'WIFI', 'PLOTS', 'ROBERT'],
    'image': ['ROBERT', 'DISCRETION', 'LYON', 'BUS', 'ALEXA', 'VAISSELLE', 'PARENTS'],
}
FICHIER = {'ALEXA': 'alexa', 'VAISSELLE': 'vaisselle', 'PARENTS': 'noel', 'NOTE': 'note', 'WIFI': 'wifi', 'PLOTS': 'course', 'ROBERT': 'robert'}


def controler():
    e = []
    for r, l in P.items():
        if len(set(l)) != 7:
            e.append(f'{r} : une vanne revient')
    for k in range(7):
        if len({l[k] for l in P.values()}) != 4:
            e.append(f'{JOURS[k]} : la même vanne deux fois')
    for a, x in enumerate(P['video']):
        if x in P['image'] and abs(P['image'].index(x) - a) < 3:
            e.append(f'Instagram : {x} revient à moins de trois jours')
    if {'ALEXA', 'PARENTS'} & set(P['X']) or 'DISCRETION' in P['LinkedIn']:
        e.append('vanne déjà passée sur ce réseau')
    for n, (i, c, t, x, l) in V.items():
        if '—' in i + c + t + x + l or '–' in i + c + t + x + l:
            e.append(f'{n} : tiret long')
        if len(l.split('#')[0].strip()) > 80 or l.count('#') > 4:
            e.append(f'{n} : légende')
        if n in P['X'] and len(texte_x(n)) > 270:
            e.append(f'{n} sur X : {len(texte_x(n))} signes')
    return e


def texte_x(n):
    i, c, t, x, _ = V[n]
    long = f'{i}\n{c}\n\nTechnique : {t}, {x}.'
    return long if len(long) <= 270 else f'{i}\n{c}\n\nTechnique : {t}.'


if __name__ == '__main__':
    fautes = controler()
    if fautes:
        raise SystemExit('\n'.join(fautes))
    SORTIE.mkdir(exist_ok=True)
    o = ["""# Lot du 1er au 7 janvier 2027 : tout est prêt, il n'y a plus qu'à publier

Les 7 vidéos et les 14 images sont terminées, dans ce dossier. Elles remplacent tout ce qui a été prévu avant pour cette semaine, y compris `textes-lot-2027-S02-valides.md` : ne rien fabriquer.

**Attention aux noms** : l'ancien dossier `lot-2027-S02-v2` contient des fichiers qui portent les mêmes noms (`S02-C1-slide1.png`, etc.). Ne rien prendre là-bas. Tout ce qui se publie vient de ce dossier-ci, `lot-2027-S02-v4`. Si des posts de cette semaine sont déjà programmés dans Buffer avec les anciens fichiers, les remplacer.

- **Horaires** : LinkedIn 8h15, X 12h30, vidéo en Reel 15h05 puis TikTok 18h (même fichier), images Instagram 19h30.
- **Vidéos** : publier le fichier tel quel. Le son est dedans (voix, musique, bruitage) : n'ajouter ni musique TikTok ou Instagram, ni texte, ni autocollant, ni sous-titres automatiques. Ne pas recouper.
- **Étiquette « contenu généré par IA »** : l'activer sur chaque vidéo, dans TikTok et dans Instagram (la voix est une voix de synthèse). Ne rien écrire à ce sujet dans la légende.
- **Couverture** : la première image de la vidéo, sans texte ajouté.
- **Images** : slide 1 puis slide 2, sans filtre ni recadrage (1080 x 1350).
- **Textes** : à copier exactement, ponctuation comprise.
- **Contrôle avant publication** : la vidéo se lit jusqu'au bout avec le son. Si un fichier manque ou ne se lit pas, ne pas publier autre chose à la place : le signaler dans `Social/`.
"""]
    for k, j in enumerate(JOURS):
        n = k + 1
        i, c, t, x, _ = V[P['LinkedIn'][k]]
        o.append(f"## {j.upper()} JANVIER\n\nL{n}, LinkedIn 8h15 :\n{i}\n{c}\n\nLa technique : {t}, {x}.\n\nX{n}, X 12h30 :\n{texte_x(P['X'][k])}\n\n"
                 f"V{n}, Reel 15h05 et TikTok 18h (S02-V{n}.mp4) :\nVidéo terminée, à publier telle quelle.\nLégende : {V[P['video'][k]][4]}\n\n"
                 f"C{n}, Instagram image 19h30 (S02-C{n}-slide1.png et S02-C{n}-slide2.png) :\nDeux images terminées, à publier dans cet ordre.\nLégende : {V[P['image'][k]][4]}\n")
    (SORTIE / 'livraison-grok.md').write_text('\n'.join(o))
    t = ['# Programme du 1er au 7 janvier 2027 (lot S02, version 4)\n', 'Dix vannes validées par Thomas sur texte le 27/12. Contrôlé par `video/scripts/lot_s02.py`.\n',
         '| Jour | LinkedIn 8h15 | X 12h30 | Vidéo 15h05 et 18h | Image Instagram 19h30 |', '|---|---|---|---|---|']
    t += [f"| {j} | " + ' | '.join(P[r][k] for r in ('LinkedIn', 'X', 'video', 'image')) + ' |' for k, j in enumerate(JOURS)]
    (SORTIE / 'programme.md').write_text('\n'.join(t) + '\n')
    print('\n'.join(t), '\nX :', {n: len(texte_x(n)) for n in P['X']})
