---
title: "Éditeurs de cartes et de campagnes"
description: "Comment créer une carte jouable ?"
---

## Comment créer une carte jouable ?

1. Choisissez un ouvrage, puis cliquez sur une case ou glissez sur la carte.

2. Choisissez une décoration pour la placer, ou glissez puis relâchez pour peindre des routes. Utilisez Sélectionner → Déplacer pour repositionner un objet. R pivote, Échap annule, Suppr retire la décoration sélectionnée, et Ctrl+Z / Ctrl+Y annulent ou rétablissent les styles de route sans effacer les nouvelles routes. L'éditeur de cartes partage ces outils ; les décorations placées dans l'éditeur ne sont pas remboursées.

3. Caméra : maintenez le bouton droit de la souris et faites glisser pour déplacer la vue. Utilisez la molette pour zoomer.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Cartes et terrain](../systems/maps.md)  ·  [Tutoriel du créateur](creator-tutorial.md)  ·  [Développement de plugins](plugins.md)

</nav>

## Éditeur de cartes

Le bouton **Éditeur de cartes**, en haut de **Créateur et Atelier Steam** (menu principal), ouvre l'éditeur sur une nouvelle carte ; les boutons voisins ouvrent « Cartes et campagnes » et le « Gestionnaire de plugins », et l'espace de travail fonctionne sans Steam. Les cartes sauvegardées sont listées, jouées, modifiées, importées et exportées dans l'onglet Cartes du gestionnaire de cartes, qu'ouvre le bouton **Campagnes** du menu principal.


Cartes indépendantes et campagnes partagent objectifs, défaites, déclencheurs et jusqu’à trois plans de victoire de quatre conditions chacun. Sauvegarder et rouvrir conserve ces règles ; annuler garde les identifiants des cibles protégées. Les cibles absentes et les vagues cycliques empêchent l’écrasement.

### Fonctionnalités

- **Peinture de terrain** — Sélectionnez un type de terrain et peignez-le sur la carte avec un pinceau (taille 1 – 20), ou remplissez une zone d'un seul coup
- **Bâtiments et unités** — Placez des bâtiments du joueur, des héros de la couronne, des forteresses ennemies, des monstres et des coffres au trésor, déplacez le Château, ou effacez. L'éditeur ne demande qu'un terrain libre : ce pour quoi un royaume aurait d'abord besoin d'un niveau de château, d'une voie du château ou de l'accord d'un niveau se place librement. La route est un terrain, pas un bâtiment
- **Génération aléatoire** — Générez une carte aléatoire comme point de départ
- **Annuler / Rétablir** — Jusqu'à 30 étapes (Ctrl+Z / Ctrl+Y) ; les boutons sont grisés quand il n'y a rien à annuler ou à rétablir, et choisir une autre taille de carte démarre une carte vierge, l'ancienne restant à un Annuler près
- **Touches et retours** — E sélectionne Effacer, F active ou désactive Remplir, [ et ] rapetissent et agrandissent le pinceau, et Ctrl+S enregistre ; l'infobulle de chaque bouton de pinceau dit ce qu'il fait. Elles se changent dans Paramètres > Touches, dans un groupe à part ; les touches du jeu sont vérifiées séparément, si bien qu'une touche peut lancer un sort en partie et servir de pinceau dans l'éditeur. Un placement refusé en donne la raison dans la ligne d'état, un coffre ou un monstre se pose un par case quelle que soit la longueur du glisser, et Effacer porte aussi loin que peint le pinceau (taille 1 = une case). L'enregistrement s'annonce dans la ligne d'état, et **Tester** enregistre d'abord la carte.
- **Paramètres de la carte** — Taille (100 – 1000 cases de côté), nom, auteur et autres détails, or de départ et une condition de victoire
- **Sauvegarder/Charger** — Sauvegardez la carte sous son nom ; Fermer, Échap et Nouveau demandent avant d'abandonner des modifications non enregistrées (Enregistrer / Abandonner / Annuler), et abandonner une campagne jamais enregistrée supprime son dossier
- **Objets…** — Modifiez classes de héros, monstres, bâtiments, forteresses et boss dans un pack de contenu à vous, dans l'éditeur d'objets. Le bouton liste vos packs et **Nouveau pack de contenu…**, sans avoir besoin d'une carte enregistrée. Un pack est un plugin autonome ; l'enregistrer recharge le contenu, ce qu'il définit peut donc être placé aussitôt. Une carte ou une campagne n'exige un pack qu'une fois enregistrée avec quelque chose de ce pack dessus
- **Tester** — Lance la carte enregistrée, ou la campagne au niveau en cours d'édition, dans une partie à part, avec les packs de contenu qu'elle exige et rien d'autre de vos contenus
- **Déclencheurs** — L'éditeur de déclencheurs nomme les conditions, les actions et leurs champs dans la langue du jeu. **Choisir sur la carte** le masque jusqu'à ce que vous cliquiez sur une case, dont il remplit la colonne et la ligne, et son bouton Annuler demande confirmation avant d'abandonner vos modifications.
- **Dessiner sur la carte** — Dans l'éditeur d'expansion des repaires, **Tracer la zone sur la carte** le masque jusqu'à ce que vous cliquiez sur deux coins de la carte, et la zone choisie dans son tableau prend ce rectangle. Dans l'onglet Carte d'une campagne, un clic sur l'aperçu place le nœud choisi dans le tableau à l'endroit cliqué, et l'aperçu est redessiné.
- **Panneaux** — Les pinceaux et les règles de la carte (ou la campagne) sont des panneaux à onglets à côté de la carte : faites-en glisser un de l'autre côté ou hors de la fenêtre, fermez-le, puis rappelez-le avec **Panneaux**. Terrains, bâtiments, forteresses et boss se choisissent par leur image, et l'éditeur et les fenêtres qu'il ouvre (l'éditeur d'objets, l'éditeur de déclencheurs, les détails de la carte) peuvent être agrandis au maximum

Une carte conserve les héros et les monstres que vous placez : ils s'y tiennent au début de la partie. D'autres héros sont recrutés et d'autres monstres apparaissent en cours de partie.

### Types de terrain

- Prairie, Forêt, Montagne, Eau, Désert, Route, Boue, Marécage, Neige, Collines, Terres arides, Pré fleuri

### Ce que garde une carte

Une carte enregistrée garde :

- Son terrain
- Ses altitudes
- Bâtiments, forteresses ennemies, coffres au trésor, ainsi que les héros et les monstres placés
- Position du Château
- Détails de la carte, or de départ et condition de victoire

## Éditeur de campagnes

Les campagnes sont créées, ouvertes, importées et exportées dans l'onglet Campagnes du gestionnaire de cartes (le bouton **Campagnes** du menu principal). Ouvrir une campagne lance l'éditeur de cartes avec un panneau de campagne, pour modifier au même endroit la carte de chaque niveau et ses paramètres.

### Fonctionnalités

- **Ordre des niveaux** — Montez ou descendez les niveaux avec les boutons fléchés
- **Conditions de victoire** — Définissez les conditions de victoire pour chaque niveau, y compris le type de forteresse pour *Détruire chaque structure d'un type*
- **Texte narratif** — Définissez le texte d'introduction et de fin
- **Ressources de départ** — Définissez l'or initial pour chaque niveau
- **Report** — Conservez l'or, les héros et les recherches du niveau précédent
- **Restrictions de bâtiments** — Limitez les types de bâtiments disponibles pour le joueur
- **Déclencheurs** — Messages scriptés et déblocages de bâtiments pour un niveau
- **Champs de royaume** — Le niveau de château au départ, la limite de temps, le conseil du briefing et jusqu'à deux découvertes facultatives
- **Objectifs supplémentaires et défaites** — D'autres conditions de victoire, requises ou facultatives, et d'autres façons de perdre (héros tombés, bâtiments ou caravanes perdus), dans deux tableaux avec Ajouter et Retirer
- **Origine de la cible** — Sous une cible de victoire : si le boss est placé sur la carte ou lancé par un déclencheur, et si le type de place forte vient du jeu ou d'une extension et combien se dressent sur la carte ; la cible d'un objectif supplémentaire dit la même chose dans son infobulle

### Options de conditions de victoire

Les éditeurs les listent par leur nom, dans votre langue.

| Condition de victoire | Description |
|------|-------------|
| **Aucun objectif** | Mode libre, aucune condition de victoire |
| **Détruire chaque structure ennemie** | Détruire tous les avant-postes ennemis |
| **Survivre un temps** | Survivre pendant une durée spécifiée |
| **Accumuler de l'or** | Accumuler une quantité d'or spécifiée |
| **Détruire chaque structure d'un type** | Détruire un type spécifique d'avant-poste |
| **Garder le château en vie un temps** | Défendre le Château pendant une durée spécifiée |
| **Ouvrir chaque coffre** | Collecter tous les coffres au trésor |
| **Vaincre un boss nommé** | Vaincre un boss nommé, placé sur la carte ou lancé par un déclencheur |
| **Allers-retours de caravanes et aucune structure ennemie restante** | Faire aboutir un nombre d'allers-retours de caravane et détruire tous les avant-postes ennemis |
| **Revenir d'un souterrain avec du butin** | Faire revenir un groupe d'un souterrain avec son butin un certain nombre de fois |
| **Accomplir les tâches obligatoires** | Gagné dès que chaque tâche posée par les déclencheurs du niveau est faite |

### Ce que garde une campagne

Une campagne garde ensemble, dans un dossier à elle, son nom, son auteur et sa description, les paramètres de chaque niveau et une carte pour chaque niveau ; le gestionnaire de cartes l'exporte et l'importe en entier.

## Partage de contenu personnalisé

- Les cartes et les campagnes se partagent avec l'export et l'import du gestionnaire de cartes
- Une carte importée figure dans l'onglet Cartes, prête à être jouée depuis le menu principal
- Une campagne importée figure dans l'onglet Campagnes et parmi les campagnes du menu principal
- Quand le jeu tourne avec Steam, **Publier sur le Workshop** du gestionnaire de cartes met l'une de vos cartes ou campagnes sur le Workshop Steam, et celles auxquelles vous êtes abonné apparaissent dans ses listes marquées [Workshop]. Steam les tient à jour : elles ne peuvent être ni modifiées, ni renommées, ni supprimées ; **Dupliquer** crée votre propre carte
- Un pack de contenu s'installe seul : publiez-le ou partagez son ZIP à part, et quiconque l'installe retrouve ses classes, monstres, bâtiments et forteresses dans ses propres parties, sans aucune carte. Une carte ou une campagne qui place quelque chose d'un pack exige ce plugin : publiez d'abord le pack (la fenêtre de publication propose alors l'élément Workshop du pack comme élément requis)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellir la ville

**Outils**

Seize décorations coûtent chacune 10, 25 ou 50 or à prix fixe. Huit styles de route sont gratuits. Déplacer, tourner et recolorer ne coûtent rien ; retirer rembourse la moitié du prix payé, arrondie à l'entier inférieur par objet.

Décoration : aucun service, collision, revenu ou bonus de combat, mais chaque pièce voit un peu autour d'elle. Déplacement et rotation gratuits.

Fontaines, jardins et beffrois figurent avec leur icône et leur prix dans Embellir la ville → Décorations. Leur sélection suit le placement habituel des bâtiments et conserve leurs effets, leur prix et leurs conditions de déblocage. La route standard se trouve dans Routes gratuites.

Choisissez une décoration pour la placer, ou glissez puis relâchez pour peindre des routes. Utilisez Sélectionner → Déplacer pour repositionner un objet. R pivote, Échap annule, Suppr retire la décoration sélectionnée, et Ctrl+Z / Ctrl+Y annulent ou rétablissent les styles de route sans effacer les nouvelles routes. L'éditeur de cartes partage ces outils ; les décorations placées dans l'éditeur ne sont pas remboursées.

Les styles de route gratuits conservent la vitesse normale. Glissez puis relâchez pour peindre ; effacer un style laisse la route intacte. Le revêtement épouse les pentes et le relief.
<!-- town-beautification:end -->

Le pinceau de héros permet de choisir Couronne, Amicale, Neutre ou Hostile séparément de la classe ; la sauvegarde et les actions annuler/rétablir conservent cette identité.

## À lire ensuite

- [Pourquoi la cible est-elle inaccessible ?](../systems/maps.md)
- [Comment tester ma première mission ?](creator-tutorial.md)
- [Pourquoi les changements restent-ils invisibles ?](plugins.md)
- [Wayward Crown](../index.md)
