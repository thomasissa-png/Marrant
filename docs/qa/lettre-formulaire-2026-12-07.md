# Formulaire de la lettre gratuite : fonctionne-t-il ? (QA, 07/12/2026)

Question de Thomas : le bloc lettre des articles a été vu 164 fois en 4 semaines pour 1 `lettre-envoi` et 1 `lettre-echec` (`docs/data/parcours-visiteur-2026-12-07.md`). Mission limitée : le formulaire marche-t-il techniquement ? Le texte du bloc n'est pas jugé ici (autre agent).

## Verdict

**Le formulaire fonctionne.** Aucun défaut technique trouvé qui empêche un visiteur de s'inscrire depuis un article : affichage, champ, case, bouton, validation, messages d'erreur, requête envoyée, mesure Umami, inscription en base, e-mail de confirmation et confirmation par le bouton marchent, à 390 et 1280 px, au milieu et en fin d'article.

**Correction de la donnée de départ** [LIVE, API Umami en lecture] : le seul `lettre-envoi` des 28 derniers jours vient du **quiz** (`emplacement: quiz`), pas d'un article. Sur les articles : **0 `lettre-envoi`, 0 `blog-lettre-envoi`, 1 `lettre-echec` (`raison: email`, `emplacement: article`)**, et **0 `lettre-confirmee`** sur tout le site. Personne, en 4 semaines, n'a rempli une adresse valide et coché la case dans un article. Ce n'est pas une panne : `lettre-envoi` part dans le navigateur dès que l'adresse et la case passent la vérification locale, AVANT tout appel au serveur (`use-lettre-inscription.ts` l. 128-131) ; une panne serveur, d'e-mail ou de confirmation ne peut donc pas expliquer l'absence de `lettre-envoi`. Le blocage est en amont du clic (envie de s'inscrire), donc hors technique.

## Ce que le bloc demande au visiteur

[EN COURS]

## Lecture du code (parcours complet)

[EN COURS]

## Preuves en production [LIVE, lecture seule]

[EN COURS]

## Parcours complet en local [LIVE local, faux Resend]

[EN COURS]

## D'où peut venir `lettre-echec`

[EN COURS]

## Friction technique constatée

[EN COURS]

## Correctifs proposés (non appliqués)

[EN COURS]
