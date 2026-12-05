# Guidage GPS et mode hors ligne (vers 70, 6 décembre 2026)

> Version : `Miam ride osm - vers 70 Verre.html` (dépôt : `maquettes/osm-vers-70-verre.html`). Code : `outils/com/guide.js` et `guide.css`, assemblés par `outils/build_osm70.py`.

## Ce que fait la maquette
- **Bouton « Guidage GPS · rouler sans réseau »** sous le bouton principal de l'accueil, visible dès qu'un tracé existe, qu'une sortie est enregistrée ou que le téléphone est hors ligne.
- **Fenêtre de lancement** : tracé actuel, sorties enregistrées sur le téléphone (5 maximum, suppression possible).
- **Écran de guidage** (plein écran, fond sombre lisible au soleil) :
  - bandeau de la prochaine manœuvre : flèche, distance (« Dans 250 m »), texte (« Tourne à gauche »), manœuvre suivante ;
  - carte dessinée par l'application (tracé, parties faites en gris, pauses boulangerie, position et direction, orientée dans le sens de la marche), zoom avant et arrière ;
  - distance restante, heure d'arrivée estimée, vitesse, barre de progression, prochaine pause ;
  - **sortie de tracé** : si on s'éloigne de plus de 45 m (ou 1,5 fois la précision du GPS) trois relevés de suite, le bandeau devient orange, avec une ligne pointillée vers le point le plus proche du tracé ;
  - **pause** : à moins de 120 m d'une boulangerie du tracé, une carte rappelle de préparer le QR code (partenaires) et propose « Repartir » ;
  - **annonces vocales** (500 m, 200 m, 40 m, pause, sortie de tracé), avec un bouton pour les couper ;
  - écran maintenu allumé (si le téléphone le permet) ; arrivée détectée avec un écran « Tu es arrivé ! ».
- **Mode hors ligne** : le tracé, les pauses et les manœuvres sont **enregistrés dans le téléphone** au démarrage du guidage. Le guidage n'utilise que le GPS, il marche sans réseau. Un bandeau « Hors ligne » apparaît en haut de l'appli quand le réseau coupe.
- **Démo** (visible en mode présentation) : « simuler la sortie » avec vitesse ×5, ×20, ×60, et « sortir du tracé ».

## Comment les manœuvres sont calculées
Elles sont déduites de la **forme du tracé** (virages de plus de 35° sur 35 m de chaque côté), sans appel réseau. Avantage : cela marche hors ligne, avec n'importe quel tracé (y compris le tronçon de train). Limite : **pas de nom de rue** ni de « rond-point, 2e sortie ».

## Limites connues et suite
- **Pas de fond de carte hors ligne** : seuls le tracé, les pauses et la position s'affichent sans réseau. Pour télécharger les tuiles de carte le long du tracé et rendre l'appli installable (PWA avec service worker), **il faut un hébergement en https** : cela ne marche pas depuis un fichier local. À faire avec le lien hébergé.
- **Noms de rues et ronds-points** : possible en demandant les instructions à OpenRouteService (`instructions: true`). Enrichit le guidage quand le tracé est généré en ligne.
- **Recalcul du retour** quand on est sorti du tracé : non fait (on indique seulement le point le plus proche du tracé).
- **Lien avec l'enregistrement de la sortie** (page Enregistrer, XP, historique) : non branché. Le guidage est pour l'instant indépendant ; l'écran « Tu es arrivé ! » ne crée pas encore l'entrée d'historique.
- **Test réel** : les tests ont utilisé une position simulée et un tracé fictif. À valider sur le terrain, avec un vrai GPS, sur téléphone (autorisation de localisation, iPhone et Android, lecture au soleil).
- Questions juridiques liées : section 8 de `questions-avocat.md`.
