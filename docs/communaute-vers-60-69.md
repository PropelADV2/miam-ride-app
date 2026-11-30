# Communauté : sécurité et sorties, vers 60 à 69 (30 novembre au 1er décembre 2026)

> Suite de `communaute-reseau-social.md`, `regles-securite-communaute.md` et `feuille-de-route-communaute.md`. Dernière version de la maquette : **vers 69** (`Miam ride osm - vers 69 Verre.html`, dépôt `maquettes/osm-vers-69-verre.html`).

## Décisions du fondateur
- **Allègement** (vers 61) : « ça reste du vélo ». Le compte Jeune complet (profil privé, zone de confidentialité réglable, groupe non mixte, messages restreints, signalements à plusieurs niveaux) de la vers 60 a été **retiré**. Le fichier de règles `regles-securite-communaute.md` décrit encore la version complète : il sert de base pour l'avocat, pas de description de la maquette.
- **Ce qui est gardé** : date de naissance à l'inscription (jamais affichée), badge **« Adulte vérifié »** sur les sorties, un mineur ne rejoint que des sorties avec ce badge, bouton **« Je ne me sens pas à l'aise »**.
- **Pas de numéros d'urgence** dans l'application (« tout le monde les connaît »).
- **Pas de notification** pour un message épinglé.

## Ce que fait la maquette (vers 69)
- **Inscription communauté** : charte + date de naissance obligatoire (âge entre 5 et 110 ans). Un ancien compte sans date est interrogé à la prochaine ouverture.
- **Discussion de la sortie** (vers 62) : ouverte dès l'inscription à une sortie (dimanche ou groupe), réservée aux inscrits, avec l'organisateur marqué. Bouton « Discussion de la sortie » tant qu'on est inscrit.
- **Message épinglé** (vers 63) : l'organisateur épingle un message, affiché en haut de la discussion et sur la carte de la sortie. L'organisateur est celui qui crée la sortie ; un bouton de démo permet d'essayer.
- **« Je ne me sens pas à l'aise »** (vers 64 à 67) : visible seulement pendant la sortie (15 min avant le rendez-vous jusqu'à 8 h après), sur la sortie du dimanche, les sorties de groupe et la discussion. Trois actions : prévenir discrètement l'organisateur, prévenir le contact de confiance avec la position (une fois), quitter la sortie. Un bouton de démo simule le départ.
- **Contact de confiance** (vers 65) : prénom et téléphone dans Profil > Compte.
- **Sorties jeunes, option 1** (vers 68) : 15 à 17 ans, **adulte référent vérifié inscrit et joignable mais pas forcément avec le groupe**. Carte en haut du fil pour les 15-17 ans, groupe « Jeunes rouleurs Versailles ». Un adulte voit « Sortie réservée aux 15 à 17 ans » avec l'option « J'accompagne mon enfant » (les parents sont acceptés). Un moins de 15 ans est invité à revenir à 15 ans.

## À faire plus tard
- **Option 3 : sorties de jeunes sans aucun adulte.** Notée pour plus tard : question d'assurance et de responsabilité (Q2) à poser à un avocat avant tout.
- **Critères de « l'adulte vérifié »** à définir (Q12 de `questions-avocat.md`).
- Envoi réel des alertes (SMS, notification) et position : prestataire à choisir, coût à prévoir.
- Branchement de la maquette au serveur Supabase (couche d'accès aux données), puis coller `communaute.sql` (demander d'abord à l'utilisateur).
- Questions juridiques : toutes dans `questions-avocat.md`.

## Contrôle du 1er décembre
- Syntaxe vérifiée. Parcours testés dans un navigateur de test (version normale et Verre) : inscription avec date, sorties du dimanche et de groupe, discussion, épingle, bouton « pas à l'aise » avant et pendant, sorties jeunes (ado, adulte, parent), groupe jeunes, contact de confiance dans le profil, ancien compte sans date. Aucune erreur de code.
- Corrigé en vers 69 : un ancien compte sans date de naissance n'était jamais interrogé ; une date absurde (nouveau-né) était acceptée.
- Les tests d'origine des vers 64 et 65 sont obsolètes (le bouton n'apparaît plus avant le départ depuis la vers 66).
