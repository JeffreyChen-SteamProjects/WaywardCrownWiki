---
title: "Éditeur de cartes et de campagnes"
description: "Comment créer une carte jouable ?"
---

## Comment créer une carte jouable ?

Placez le château et laissez un chemin de sa porte jusqu'à l'objectif. Enregistrez la carte et jouez-la. Une fois qu'un héros peut se tenir à côté de l'objectif, ajoutez des décors, des coffres et d'autres ennemis.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Cartes et terrain](../systems/maps.md)  ·  [Tutoriel du créateur](creator-tutorial.md)  ·  [Développement de plugins](plugins.md)

</nav>

1. Choisissez un pinceau, puis cliquez sur une case ou glissez sur la carte.

2. Pour les décorations et les styles de route, utilisez les outils décrits plus bas, dans *Embellir la ville*.

3. Maintenez le bouton droit de la souris et faites glisser pour déplacer la vue. Utilisez la molette pour zoomer.

## Éditeur de cartes

Ouvrez **Création et Workshop Steam** dans le menu principal et cliquez sur **Éditeur de cartes** en haut. Il s'ouvre sur une nouvelle carte et marche sans Steam. À côté, **Cartes et campagnes** liste vos cartes enregistrées dans son onglet **Cartes**. C'est là que vous pouvez les jouer, les modifier, les importer et les exporter.

Les cartes et les niveaux de campagne ont les mêmes objectifs, règles de défaite et déclencheurs. Chacun peut avoir jusqu'à trois plans de victoire au choix, avec quatre conditions par plan au plus. Vous ne pouvez pas enregistrer une carte dont une cible à protéger est absente, ou dont les vagues se lancent les unes les autres en boucle.

### Fonctionnalités

- **Peinture de terrain** : peignez un terrain avec un pinceau de taille 1 – 20, ou remplissez toute une zone.
- **Bâtiments et unités** : placez des bâtiments, des héros, des forteresses ennemies, des monstres et des coffres au trésor, déplacez le château, ou effacez. L'éditeur ne demande qu'un terrain libre : le niveau du château, la voie du château et les déblocages du niveau ne comptent pas ici. La route est un terrain, pas un bâtiment.
- **Le camp d'un héros** : en plus de la classe, choisissez Couronne, Alliée, Neutre ou Hostile.
- **Terrain aléatoire** : partez d'une carte faite au hasard.
- **Annuler / Rétablir** : jusqu'à 30 étapes (Ctrl+Z / Ctrl+Y). Changer la taille de la carte ouvre une carte vierge ; Annuler ramène l'ancienne.
- **Touches** : E prend la gomme, F active ou désactive Remplir, [ et ] rapetissent et agrandissent le pinceau, et Ctrl+S enregistre. Changez les quatre premières dans Paramètres > Touches. Elles peuvent être les mêmes que des touches utilisées en jeu.
- **Placer et effacer** : si quelque chose ne peut pas aller là, la ligne d'état dit pourquoi. Une case contient un coffre ou un monstre. La gomme est aussi large que le pinceau (taille 1 : une case).
- **Paramètres de la carte** : taille (100 – 1000 cases de côté), nom, auteur et autres détails, or de départ et une condition de victoire.
- **Enregistrer/Charger** : la carte est enregistrée sous son nom. Fermer, Échap et Nouveau demandent d'abord quoi faire des changements non enregistrés. Abandonner une campagne jamais enregistrée supprime aussi son dossier.
- **Objets…** : modifiez des classes de héros, des monstres, des bâtiments, des forteresses et des boss dans votre propre pack de contenu. Choisissez un de vos packs ou **Nouveau pack de contenu…**. Une fois le pack enregistré, vous pouvez placer ce qu'il définit. Une carte ou une campagne ne requiert un pack que si elle est enregistrée avec un de ses éléments.
- **Tester** : enregistre la carte, puis la lance dans une partie à part, avec seulement les packs de contenu qu'elle requiert. Pour une campagne, le test lance le niveau que vous modifiez.
- **Déclencheurs** : **Choisir sur la carte** cache l'éditeur de déclencheurs. Cliquez sur une case, et sa colonne et sa ligne se remplissent. Annuler demande confirmation avant d'abandonner vos changements.
- **Dessiner sur la carte** : dans l'éditeur d'expansion des repaires, choisissez une zone dans le tableau, appuyez sur **Tracer la zone sur la carte** et cliquez sur deux coins. Dans l'onglet Carte d'une campagne, choisissez un nœud dans le tableau et cliquez sur l'aperçu pour l'y déplacer.
- **Panneaux** : faites glisser un panneau de l'autre côté ou hors de la fenêtre, ou fermez-le. **Panneaux** le fait revenir.

Les héros et les monstres que vous placez sont là au début de la partie. D'autres héros sont recrutés et d'autres monstres apparaissent ensuite.

### Types de terrain

- Prairie, Forêt, Montagne, Eau, Désert, Route, Boue, Marécage, Neige, Collines, Terres arides, Pré fleuri

### Ce que garde une carte

Une carte enregistrée garde son terrain et ses hauteurs, la position du château, tout ce que vous avez placé, les détails de la carte, l'or de départ et la condition de victoire.

## Éditeur de campagnes

Dans **Cartes et campagnes**, l'onglet **Campagnes** sert à créer, ouvrir, importer et exporter des campagnes. **Campagnes perso** → **Gérer les fichiers…**, dans le menu principal, l'ouvre aussi. Ouvrir une campagne lance l'éditeur de cartes avec un panneau de campagne, où vous modifiez la carte et les réglages de chaque niveau.

### Fonctionnalités

- **Ordre des niveaux** : montez et descendez les niveaux avec les flèches.
- **Conditions de victoire** : fixez-en une par niveau. *Détruire tous les bâtiments d'un type* demande aussi un type de forteresse.
- **Histoire** : écrivez le texte de début et le texte de fin.
- **Ressources de départ** : fixez l'or de départ de chaque niveau.
- **Conservé** : gardez l'or, les héros et les recherches du niveau précédent.
- **Restrictions de bâtiments** : choisissez les bâtiments que le joueur peut utiliser.
- **Déclencheurs** : affichez des messages et débloquez des bâtiments pendant un niveau.
- **Champs de royaume** : fixez le niveau du château au départ, la limite de temps, le conseil du briefing et jusqu'à deux découvertes facultatives.
- **Autres objectifs et défaites** : ajoutez des conditions de victoire, chacune requise ou facultative, et d'autres façons de perdre : héros tombés, bâtiments perdus ou caravanes perdues.
- **Origine de la cible** : sous une cible de victoire, voyez si le boss est placé sur la carte ou lancé par un déclencheur. Pour un type de forteresse, voyez s'il vient du jeu ou d'un plugin et combien il y en a sur la carte. Un objectif supplémentaire le montre dans l'infobulle de sa cible.

### Options de conditions de victoire

| Condition de victoire | Description |
|------|-------------|
| **Aucun objectif** | Mode libre, rien à gagner |
| **Détruire tous les bâtiments ennemis** | Détruire toutes les forteresses ennemies |
| **Survivre un temps** | Survivre pendant le temps fixé |
| **Accumuler de l'or** | Mettre de côté la somme d'or fixée |
| **Détruire tous les bâtiments d'un type** | Détruire toutes les forteresses d'un type |
| **Garder le château debout un certain temps** | Défendre le château pendant le temps fixé |
| **Ouvrir chaque coffre** | Ouvrir tous les coffres au trésor |
| **Vaincre un boss nommé** | Battre un boss placé sur la carte ou lancé par un déclencheur |
| **Trajets de caravane et plus aucun bâtiment ennemi** | Se faire payer le nombre fixé d'allers-retours de caravane et détruire toutes les forteresses ennemies |
| **Revenir d'un souterrain avec du butin** | Ramener un groupe d'un souterrain avec du butin, le nombre de fois fixé |
| **Accomplir les tâches obligatoires** | Finir toutes les tâches fixées par les déclencheurs du niveau |

### Ce que garde une campagne

Une campagne garde son nom, son auteur, sa description, les réglages de ses niveaux et une carte par niveau dans son propre dossier. Le gestionnaire de cartes exporte et importe le dossier entier.

## Partage de contenu personnalisé

- Utilisez **Importer** et **Exporter** dans **Cartes et campagnes**. Les cartes importées sont dans l'onglet **Cartes**. Les campagnes importées sont dans l'onglet **Campagnes** et dans **Campagnes perso** du menu principal.
- Pour mettre une carte ou une campagne sur le Workshop Steam, lancez le jeu depuis Steam et cliquez sur **Publier sur le Workshop** dans **Cartes et campagnes**.
- Les éléments auxquels vous êtes abonné sont marqués [Workshop]. Steam les tient à jour, donc vous ne pouvez pas les modifier, les renommer ni les supprimer. **Dupliquer** en fait une copie à vous.
- Un pack de contenu se partage seul : publiez-le ou envoyez son ZIP. Les joueurs qui l'installent ont ses classes, ses monstres, ses bâtiments et ses forteresses dans leurs propres parties, sans carte.
- Une carte ou une campagne qui utilise un élément d'un pack requiert ce pack. Publiez d'abord le pack. La fenêtre de publication propose ensuite son élément Workshop comme élément requis.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellir la ville

**Outils**

Il y a 16 décorations, à prix fixe : 10, 25 ou 50 or. Le poteau à lanterne et le pigeonnier coûtent 10 or, la charrette de récolte et la sphère armillaire en laiton 25 or. Ces quatre-là se tournent dans quatre directions. Les huit styles de route sont gratuits, comme déplacer, tourner et recolorer. Retirer une décoration rend la moitié du prix, arrondie à l'entier inférieur.

Les décorations font joli. Elles ne bloquent pas le passage et ne donnent ni or ni force, mais chacune voit un peu autour d'elle. Les déplacer et les tourner est gratuit.

Les fontaines, jardins et beffrois sont dans Embellir la ville → Décorations, avec icônes et prix. Placez-les comme un bâtiment. Leurs effets, prix et conditions n'ont pas changé. La route standard est dans Routes gratuites.

Choisissez une décoration et cliquez pour la placer. Pour les routes, glissez puis relâchez. Pour bouger la vue, glissez avec le bouton droit. Sélectionner → Déplacer change un objet de place. R pivote, Échap annule, Suppr retire la décoration sélectionnée. Ctrl+Z / Ctrl+Y annulent ou rétablissent les styles de route, mais les nouvelles routes restent. L'éditeur de cartes a les mêmes outils. Les décorations de l'auteur ne sont pas remboursées.

Les styles de route sont gratuits et ne changent pas la vitesse. Glissez puis relâchez pour peindre. Effacer un style garde la route. Les routes suivent les pentes.
<!-- town-beautification:end -->

## À lire ensuite

- [Pourquoi la cible est-elle inaccessible ?](../systems/maps.md)
- [Comment tester ma première mission ?](creator-tutorial.md)
- [Pourquoi les changements restent-ils invisibles ?](plugins.md)
- [Wayward Crown](../index.md)
