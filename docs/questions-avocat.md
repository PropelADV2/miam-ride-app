# Questions pour l'avocat avant le lancement (1er décembre 2026)

> Document de préparation, pas un avis juridique. Il rassemble **toutes les questions d'ordre juridique** qui sont apparues pendant la construction de Miam Ride, pour une seule consultation (ou deux : numérique et assurance). Les réponses sont à noter au fur et à mesure. Les documents sources : `regles-securite-communaute.md` (règles de sécurité, avec les sources web) et `questions-juridiques-notation.md` (notation des boulangeries).

## À qui s'adresser
- **Droit du numérique et données personnelles** (RGPD, mineurs, DSA, avis en ligne, CGU) : sections 1, 2, 4, 5, 6.
- **Assurance et responsabilité** (courtier ou assureur, avec un avocat si besoin) : section 3.
- **Droit commercial** (contrat boulangeries, abonnement) : section 7.

## Ce que fait la maquette aujourd'hui (vers 68), à présenter à l'avocat
- Date de naissance demandée à l'inscription (jamais affichée), sans autre séparation des comptes.
- Sorties avec badge **« Adulte vérifié »**. Un mineur ne peut rejoindre que ces sorties. Les critères de vérification **ne sont pas encore définis**.
- **Sorties jeunes (15 à 17 ans)** : les jeunes roulent entre eux, avec un **adulte référent vérifié inscrit et joignable**, mais pas forcément avec le groupe. Les parents peuvent accompagner.
- Discussion propre à chaque sortie, ouverte aux inscrits ; message épinglé par l'organisateur.
- Bouton **« Je ne me sens pas à l'aise »** pendant la sortie : prévient discrètement l'organisateur, envoie la position à un contact de confiance, ou quitte la sortie.
- Contact de confiance (prénom et téléphone) enregistré dans Profil > Compte.
- Signalement et blocage. Rien n'est encore envoyé à un serveur : tout est simulé.

## 1. Mineurs et âge
- **Q1. Âge minimum.** 15 ans (consentement numérique en France) ou 13 ans avec accord parental ? Quelles preuves faut-il conserver ?
- **Q1bis. Vérification de l'âge.** La date de naissance déclarative suffit-elle ? À partir de quand faut-il un service tiers de vérification ? (La Commission européenne et la CNIL jugent le déclaratif insuffisant.)
- **Q8. Loi d'interdiction des réseaux sociaux aux moins de 15 ans** (adoptée le 21 juillet 2026, censurée le 14 août 2026 d'après un cabinet d'avocats, nouvelle rédaction visée pour 2027). Une application de sorties de groupe avec discussions est-elle un « réseau social » au sens de ce texte ? À re-vérifier avant le lancement.
- **Q10. Accord parental.** Pour une sortie jeunes, faut-il une autorisation parentale écrite (par e-mail ?) et conservée ? Pour chaque sortie ou une fois pour toutes ?
- **Q11. Parent accompagnateur.** Un parent peut s'inscrire à une sortie jeunes pour accompagner son enfant. Cela pose-t-il un problème pour les autres mineurs (accès à leurs données, à la discussion) ?

## 2. Sorties jeunes : l'option 3, notée pour plus tard
**Contexte.** Aujourd'hui, une sortie jeunes a un **adulte référent vérifié** inscrit et joignable (option retenue). Une autre option a été envisagée : une **sortie jeunes sans aucun adulte**, comme les ados s'organisent déjà entre eux, parce que l'autonomie fait partie de l'attrait du vélo pour eux. Elle n'est **pas retenue pour l'instant**, en attendant l'avis juridique.
- **Q2. Sorties de mineurs seuls.** Miam Ride peut-il proposer, publier ou héberger une sortie réservée aux 15 à 17 ans sans aucun adulte référent ? Quelle est alors sa responsabilité (organisateur, simple mise en relation) ? Quelles mentions (CGU, décharge parentale) la rendraient possible ?
- **Q2bis. Capitaine jeune.** Un jeune de 17 ans ou plus peut-il « mener » une sortie, avec un adulte joignable mais absent ?
- **Q5. Contrôle d'honorabilité.** Pour un adulte référent de sorties avec mineurs : ce que la loi impose ou permet (extrait de casier, fichier des auteurs d'infractions sexuelles, contrôle d'honorabilité des éducateurs sportifs) et comment l'appliquer à un bénévole.
- **Q12. Critères de « l'adulte vérifié ».** Quels critères minimum (pièce d'identité, casier, charte, expérience) et par quel prestataire ? À définir avec l'avocat avant de les écrire dans l'application.

## 3. Responsabilité et assurance
- **Q7. Rôle de Miam Ride.** Il met des cyclistes en relation, il n'organise pas. Que faut-il écrire dans les CGU (« tu roules sous ta responsabilité ») pour que ce soit opposable ? Cela change-t-il pour les sorties du dimanche proposées par Miam Ride lui-même (tracé et rendez-vous proposés par l'application) ?
- **Q13. Assurance.** Quelle assurance de responsabilité civile professionnelle faut-il pour l'éditeur ? Une assurance spécifique pour les sorties de groupe ou avec mineurs ? Les participants doivent-ils justifier de leur propre assurance ?
- **Q14. Accident ou malaise.** Que doit faire l'application et que ne doit-elle pas faire ? Le bouton « Je ne me sens pas à l'aise » crée-t-il une obligation de réaction de notre part ou de l'organisateur ? Comment l'écrire pour ne pas promettre une prise en charge qu'on ne peut pas assurer ?
- **Q15. Rendez-vous physiques.** Obligations quand l'application organise des rencontres entre inconnus (lieux publics, charte, exclusion d'un participant).

## 4. Données personnelles
- **Q16. Position partagée avec le contact de confiance.** Base légale, information, durée de conservation, consentement. Faut-il une analyse d'impact (AIPD) ? (Localisation et mineurs : oui, à confirmer.)
- **Q17. Données du contact de confiance.** On enregistre le prénom et le téléphone d'une tierce personne qui n'a pas consenti. Quelles obligations (information de cette personne, limitation) ?
- **Q18. Envoi de SMS ou notifications d'alerte.** Contrat avec le prestataire, localisation des données dans l'UE.
- **Q9. Durées de conservation et politique de confidentialité**, à rédiger avec le juriste. Droits RGPD (export, suppression sous 30 jours).
- **Q19. Date de naissance.** Conservation, protection (jamais affichée, calculée côté serveur).

## 5. Modération et contenus
- **Q3. Qui modère, à quelle heure, avec quel statut ?** Un humain doit lire les signalements. Délais visés : contenu grave sous 24 h, autre sous 72 h. Quelle responsabilité d'hébergeur ?
- **Q20. Statut d'hébergeur et signalement.** Procédure de notification des contenus illicites (LCEN, DSA). Signalement à Pharos et aux autorités.
- **Q21. Photos de tiers et de mineurs.** Obligations quand un utilisateur publie la photo d'une autre personne ou d'un enfant.

## 6. Groupes et CGU
- **Q6. Groupes non mixtes** (« Filles à vélo ») : légalité, formulation dans les CGU, déclaration du genre (donnée sensible ?). Cette fonction n'est **plus dans la maquette** (retirée en vers 61) mais le groupe existe en démonstration.
- **Q22. CGU et charte de la communauté** : rédaction, acceptation, sanctions (avertissement, suspension, exclusion) et recours.
- **Q4. Prestataire de vérification d'âge et d'identité** (coût à l'usage) : lequel est conforme ?

## 7. Notation des boulangeries et contrats (questions déjà posées)
- **Q23 (ex Q1 notation).** Consulter à la main la note Google comme critère parmi d'autres pour marquer une boulangerie « validée », sans l'enregistrer.
- **Q24 (ex Q2 notation).** Afficher la note Google via l'API officielle (carte non Google, conservation, filtre ≥ 4/5).
- **Q25 (ex Q3 notation).** Mentions légales et modération des avis de nos utilisateurs (notes par QR) : authenticité, droit de réponse des boulangeries, RGPD.
- **Q26. Contrat avec les boulangeries.** Abonnement, offres de fidélité et réductions, conditions générales, qui est responsable des offres.

## Pour la consultation
1. Apporter le lien de la maquette (vers 68) et ce document.
2. Demander dans l'ordre : Q1, Q2 (et option 3), Q5/Q12, Q7, Q14, Q16, Q3.
3. Noter chaque réponse ci-dessous avec la date et l'interlocuteur.

| N° | Réponse | Date | Interlocuteur |
|---|---|---|---|
| Q1 |  |  |  |
| Q2 / option 3 |  |  |  |
| Q5 / Q12 |  |  |  |
| Q7 |  |  |  |
| Q14 |  |  |  |
| Q16 |  |  |  |
| Q3 |  |  |  |

## Mise à jour du suivi
Le projet de règles `regles-securite-communaute.md` décrit un compte Jeune complet (profil privé, zone de 1 km, pas de messagerie, etc.). Il a été **volontairement allégé** en vers 61 à la demande du fondateur (« ça reste du vélo »). Ce qui est conservé : date de naissance, sorties avec adulte vérifié, bouton « Je ne me sens pas à l'aise ». À re-décider avec l'avocat quelles protections sont obligatoires.

## 8. Guidage GPS et mode hors ligne (ajouté le 6 décembre 2026)
- **Q27. Responsabilité du guidage.** L'application indique « tourne à gauche » et affiche un tracé calculé sur des données OpenStreetMap. Quelle mention (CGU, écran de démarrage du guidage) pour dire que le cycliste reste responsable du code de la route et de sa sécurité, et que le tracé peut contenir des erreurs ou des passages dangereux ? Que dit la loi sur l'utilisation d'un téléphone au guidon (support, annonces vocales) ?
- **Q28. Position en continu.** Le guidage lit la position GPS pendant la sortie, **uniquement sur l'appareil** pour l'instant. Si elle est envoyée plus tard à un serveur (suivi, contact de confiance, enregistrement des sorties), base légale, consentement et durée de conservation (voir aussi Q16).
- **Q29. Données stockées sur l'appareil.** Les tracés « hors ligne » sont gardés dans le téléphone. Information à donner et possibilité de les supprimer (c'est déjà possible dans l'application).
