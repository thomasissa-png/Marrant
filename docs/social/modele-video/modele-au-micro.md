# Modèle « Au micro » : la vanne racontée comme du stand-up

Remplace « Les trois coups », écarté par Thomas le 26/12 : « les voix ne sont pas bonnes », « c'est beaucoup trop téléphoné dans la manière dont c'est monté », « il faudrait se raconter comme du stand-up : le ton, la tonalité ». Statut : essai. Premier retour de Thomas : « Mieux ».

## Le principe
1. **La vanne est racontée, pas lue.** Texte parlé, situé (un jour, un lieu), avec une attitude. Partitions : `partitions-orales.md`. La mécanique et le dernier mot de la chute ne changent pas.
2. **Rien n'annonce la chute.** Plan unique, même lumière, mêmes sous-titres, aucun effet, aucun coup. Une musique très basse est admise si elle s'éteint pendant le silence (Thomas, 27/12).
3. **Mais on marque un temps avant la chute** (Thomas, 26/12 : « on marque pas assez la pause, du coup ça fait pas chute, attention à pas trop la marquer non plus »). Ce silence doit être nettement plus long que les autres silences de la phrase : environ 1 s quand les autres font 0,4 à 0,7 s. Réglage : dernier argument de `preparer_prise.py`. L'ambiance de salle doit rester à peine audible (au moins 30 dB sous la voix) : au premier essai elle n'était qu'à 4 dB et bouchait la pause.
4. **La chute sonne comme une fin** (Thomas, 27/12 : « la façon dont le temps est fait, on s'attend à une autre phrase en plus »). La voix descend de 5 demi-tons ou plus et se pose sur le dernier mot, phrase dite en 1,3 à 1,7 s. Contrôle : `video/scripts/ton.py`. La première version remontait et durait 0,8 s : à rejeter.
5. **La chute tient en deux petites phrases** (Thomas, 27/12 : « ça fait une vraie chute », « beaucoup plus naturel »), avec le plus long silence entre les deux :
   - la relance **après** : « Ils ont cherché un moment. / Puis rien. »
   - la question **avant** : « Là, tu sais ce qu'elle fait ? / Elle me lit mon historique de recherches. »
   - **Alterner les deux, et ne rien ajouter quand la vanne l'a déjà** (« Il a noté. », « Robert commence en septembre. », « Je cherche quelqu'un qui me déteste. ») : répété partout, le procédé se voit et la chute redevient téléphonée.
   - La phrase ajoutée apporte un fait ou un silence, jamais une explication de la vanne.
6. **Après la chute, un seul bruit, tiré de la situation** (une horloge pendant que les parents cherchent, le signal d'une enceinte). **Jamais de rires** (Thomas, 26/12 : « vraiment naze »).
7. **Un temps, puis la voix dit l'explication** (Thomas, 27/12) : « Ça, c'est ce qu'on appelle le timing. Une pause répond à la question. » Le nom de la technique et sa phrase s'affichent en bas quand ils sont dits. La musique ne vient qu'à la sortie.
8. **La voix n'est jamais étirée** (seule retouche admise : la mélodie d'un ou deux mots qui montent à tort, comme « Puis rien. », avec `ton.py`) : on n'assemble que dans les silences, et le plus long est celui d'avant la chute.

## Comment c'est fait
- Prise : `video/scripts/preparer_prise.py` (accepte une voix humaine enregistrée au téléphone), puis composition `Club`.
- Voix d'essai : synthèse VoxCPM2 (Apache 2.0) d'après deux voix données pour cet usage (CC0, dépôt `kyutai/tts-voices` : `voice-donations/SSA150803` et `unmute-prod-website/developpeuse-3`).
- Bruitages : `video/scripts/bruitages.py`. Horloge : freesound 339069, CC0. Signal d'enceinte : fabriqué, aucun son de marque.

## À trancher par Thomas
- Trois versions dites à valider comme étalons avant d'étendre aux autres vannes (voisine en visio, l'appart du père, la discrétion au bureau).
- Les mots ajoutés à l'oral (« Mardi soir », « c'est où j'en suis », « À Noël, entre le fromage et la bûche ») : la vanne écrite du catalogue reste inchangée, la version dite est nouvelle.
- Durée : 13 à 15 s avec l'explication dite, contre 11 s sans.
- Voix de synthèse (étiquette IA obligatoire sur TikTok, contraire à « jamais de mention IA ») ou voix humaine.
