# Modèle « Au micro » : la vanne racontée comme du stand-up

Remplace « Les trois coups », écarté par Thomas le 26/12 : « les voix ne sont pas bonnes », « c'est beaucoup trop téléphoné dans la manière dont c'est monté », « il faudrait se raconter comme du stand-up : le ton, la tonalité ». Statut : essai, en attente de son avis.

## Le principe
1. **La vanne est racontée, pas lue.** Texte parlé, situé (un jour, un lieu), avec une attitude. Partitions : `partitions-orales.md`. La mécanique et le dernier mot de la chute ne changent pas.
2. **Rien n'annonce la chute.** Plan unique, même lumière, mêmes sous-titres, aucun effet, aucun coup, aucune musique avant. Le rire arrive après.
3. **La prise mène.** Jamais coupée ni étirée. Le sous-titre s'affiche quand la voix repart, jamais avant.
4. **La technique** passe en petit, en bas, pendant le rire. La musique ne vient qu'à la sortie.

## Comment c'est fait
- Prise : `video/scripts/preparer_prise.py` (accepte une voix humaine enregistrée au téléphone), puis composition `Club`.
- Voix d'essai : synthèse VoxCPM2 (Apache 2.0) d'après deux voix données pour cet usage (CC0, dépôt `kyutai/tts-voices` : `voice-donations/SSA150803` et `unmute-prod-website/developpeuse-3`).
- Rires : enregistrement réel, USC / Sunset Editorial, CC0 (`archive.org/details/SSE_Library_CROWDS`, « Polite crowd laughter »).

## À trancher par Thomas
- Les mots ajoutés à l'oral (« Mardi soir », « c'est où j'en suis », « À Noël, entre le fromage et la bûche ») : la vanne écrite du catalogue reste inchangée, la version dite est nouvelle.
- Des rires enregistrés sous une voix, oui ou non.
- Voix de synthèse (étiquette IA obligatoire sur TikTok, contraire à « jamais de mention IA ») ou voix humaine.
