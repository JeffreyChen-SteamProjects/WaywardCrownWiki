---
title: "Tutoriel du créateur"
description: "Comment tester ma première mission ?"
---

## Comment tester ma première mission ?

Copiez un exemple et gardez une seule condition de victoire. Faites d'abord quelque chose qui ne doit pas faire gagner, puis remplissez l'objectif. Si seul le second fait gagner, ajoutez une autre vague.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Éditeur de cartes et de campagnes](editors.md)  ·  [Développement de plugins](plugins.md)  ·  [Localisation](i18n.md)

</nav>

**Exemple Frostfang (pack de contenu + carte)** → **Valider le contenu** → **Tester**

Commencez dans **Création et Workshop Steam** (menu principal, gestionnaire de cartes ou gestionnaire de plugins). Seule la publication demande Steam.

## Les étapes communes

1. **Nouveau projet** : choisissez un modèle, un nom et un dossier. La fenêtre montre où ira le projet.
2. **Modifier le projet** : modifiez-le, puis enregistrez. La validation, les tests et la publication utilisent les fichiers enregistrés.
   - Un plugin s'ouvre dans l'éditeur de plugins.
   - Une carte ou une campagne s'ouvre avec **Ouvrir l'éditeur de carte / campagne**, dans sa propre fenêtre, avec seulement le contenu que le projet requiert.
3. **Valider le contenu** : chaque problème dit où il se trouve. Double-cliquez dessus pour y ouvrir l'éditeur.
4. **Tester** : une partie à part, avec seulement ce projet et ce qu'il requiert. Le rapport liste ce qui s'est chargé. Pendant la partie, il note aussi le temps de tick, la mémoire et l'atlas de sprites, de correct à trop lourd.
5. **Exporter…** : enregistre un ZIP ou un dossier, à garder ou à partager. L'ID du projet reste le même.
6. **Publier sur le Workshop** : lancez d'abord Steam.
   - Choisissez **Privé** pour un premier test.
   - Cliquez sur **Vérifier et relire**, puis sur **Soumettre la publication**. Rien ne part vers Steam avant cela.
   - La publication ne teste pas si l'élément se charge. Trouvez-le dans **Parcourir le Workshop**, cliquez sur **S'abonner**, et attendez que **Abonnements** l'affiche comme disponible.

## Exemple Frostfang (un pack de contenu terminé et sa carte)

- Le pack a une classe de héros (le Gardien du givre), un monstre (le Yéti de givre), la guilde qui recrute la classe, la tanière d'où vient le monstre, deux compétences, une recherche et un boss nommé. Chacun a ses propres images et ses propres sons.
- La carte a besoin du pack. Vous gagnez en battant le boss.
- **Nouveau projet** propose aussi des exemples terminés d'autres catégories du Workshop, nommés **Exemple :** suivi de la catégorie. Chacun est copié comme votre propre projet.

1. Ouvrez la carte dans l'éditeur de terrain et appuyez sur **Objets…** pour voir sur quelle définition du jeu chacune est basée. Changez un nombre ou un nom, enregistrez, et placez le résultat sur la carte.
2. Appuyez sur **Tester**. La carte est enregistrée, puis lancée avec le pack et rien d'autre de vos contenus.
3. Publiez d'abord le pack, puis la carte. La fenêtre de publication propose l'élément Workshop du pack comme élément requis.

## Carte

Une carte de 32×32 avec un château, un coffre de 100 or deux cases à l'est et 500 or de départ. Vous gagnez en ramassant les coffres.

1. Dans l'éditeur de terrain, peignez le terrain et placez des bâtiments, des forteresses et des coffres. Enregistrez.
2. **Valider le contenu** vous avertit si les héros ne peuvent pas atteindre une forteresse, un coffre ou un boss depuis le château.
3. Augmentez **Version du projet** chaque fois que vous publiez un changement. Les sauvegardes faites avec l'ancienne version en gardent une copie.

## Campagne

Deux niveaux, chacun avec sa propre carte. Les deux cartes ont le même château et le même coffre. Le fichier de campagne fixe l'ordre, ainsi que le titre, l'histoire et l'or de départ de chaque niveau.

1. Ouvrez le panneau de campagne dans l'éditeur de terrain. Réglez l'ordre des niveaux, les victoires, l'histoire, ce qui est conservé et les déclencheurs.
2. **Tester** peut commencer à n'importe quel niveau.
3. Si un niveau utilise les unités d'un plugin, ajoutez le projet de ce plugin dans **Dépendances**, avec une plage de versions comme `>=1.0.0, <2.0.0`.

## Mission de royaume (un niveau : briefing, primes, vagues, boss)

Un niveau de royaume avec un briefing, une ville, un repaire, les drapeaux « Explorer », « Tuer » et « Défendre » de la couronne, deux vagues annoncées, un boss nommé et une découverte facultative. Ouvrez-le dans le panneau de campagne, puis suivez les étapes communes.

## Plugin

Le modèle a une classe de héros, un ennemi, un bâtiment qui recrute la classe, une forteresse qui envoie l'ennemi, une compétence, une recherche, un événement, un boss nommé, une apparence de case et un fichier de langue anglais. Tous utilisent l'espace de noms du projet.

1. Modifiez dans l'onglet **Objets**.
   - Choisissez un type dans la barre. Les définitions sont listées avec le nom et l'image que le jeu leur donne, et celle qui est sélectionnée a un aperçu.
   - **Nouveau…** ajoute une définition : choisissez sur quoi elle est basée et donnez-lui un nom.
   - Choisissez ou importez les images et les sons dans les lignes de la définition.
   - Dans le formulaire des propriétés, les valeurs grises viennent de la définition de base. Une valeur hors des limites du jeu est aussitôt signalée.
   - Chaque langue du plugin a une ligne sous le nom. **Ajouter une langue** ajoute une langue au plugin.
   - Une voie du château a des tableaux pour ses effets et ses spécialités, et des lignes pour ses autres textes.
   - **Avancé** montre la ligne pour ajouter par ID et le JSON de la définition.
2. Déposez des images dans l'onglet **Ressources**. Chacune est comparée aux limites de taille et de mémoire. L'apparence de case du modèle utilise `preview.png` comme image d'exemple ; remplacez-la ici.
3. Remplacez le contenu du jeu si vous en avez besoin.
   - **Copier un élément du jeu…** ajoute une copie complète d'une unité ou d'un bâtiment du jeu sous son ID d'origine. Votre copie remplace l'original partout où il est utilisé.
   - Une définition avec un ID intégré (par exemple `SLIME` avec la base `SLIME`) change le slime du jeu tant que le plugin est actif.
   - **Profils de contenu** montre quel plugin l'emporte.
4. Réglez les versions. **Version du projet** est celle du projet. **Versions de jeu prises en charge** est la plage de versions du jeu qu'il accepte (`*` pour toutes).

## Tutoriel de boss (plugin + campagne à deux niveaux)

Un dossier avec un plugin et une campagne de deux niveaux qui en a besoin. Vous gagnez le second niveau en battant le boss nommé du plugin.

1. Les **Dépendances** de la campagne nomment le projet et la version du plugin : un test charge donc aussi le plugin.
2. Publiez d'abord le plugin, puis la campagne. La fenêtre de publication propose l'élément Workshop du plugin comme élément requis.
3. Augmentez la **Version du projet** du plugin à chaque changement. Gardez la plage de versions de la campagne assez large pour l'accepter.

## Données facultatives de ruines

Une carte ou un niveau de campagne peut avoir jusqu'à deux ruines. Réglez-les dans l'éditeur de ruines (**Branches des ruines**).

- Un site est un phare ancien, une tombe scellée ou un relais perdu, posé sur un bâtiment déjà présent sur la carte.
- Un site propose au plus deux décisions, parmi ses options fixes. Tout le reste est refusé.
- Trouver un site ne coûte rien et ne lance aucun délai.

## Logistique gobeline facultative

Une carte ou un niveau de campagne peut laisser jusqu'à quatre de ses Camps gobelins construire des avant-postes. Un camp que vous ne choisissez pas fait des raids comme d'habitude.

Ce que font les gobelins :

- Un coursier et son escorte marchent jusqu'au site. Les travaux commencent quand le coursier arrive, et il faut un ouvrier vivant.
- Les convois, les escortes, les défenseurs et les raids partagent une même limite d'unités : quatre cycles et 64 nouvelles unités par source au plus.
- Les joueurs peuvent poser une prime « Tuer » sur un coursier qu'ils ont repéré. Le tuer annule cette cargaison et retarde la production. Son escorte continue le combat.
- Un avant-poste peut être attaqué pendant sa construction. Il n'a pas de nouveaux défenseurs avant d'être terminé.
- Détruire un avant-poste retarde et affaiblit les raids qui ne sont pas encore partis. Ils se rassemblent de nouveau au repaire principal.
- Détruire le repaire principal arrête toute nouvelle production. Les unités en vie et les avant-postes restent.
- Les avant-postes et leurs ruines ne comptent pas pour la victoire.

Réglez tout cela dans le formulaire **Expansion des repaires**, dans l'éditeur de cartes ou de campagnes :

- Choisissez jusqu'à quatre Camps gobelins déjà sur la carte.
- Réglez les durées de protection, de préparation, de livraison, de construction, de rassemblement et d'attente, en secondes de jeu et par pas de 0,2.
- Réglez les cycles, la limite d'unités commune et les escortes.
- Marquez jusqu'à huit rectangles interdits par source.
- Réglez la limite d'avant-postes sur la carte, de un à quatre. Un convoi prend une place avant de partir, et un avant-poste la garde jusqu'à sa destruction. Sans place libre, les autres sources attendent et n'envoient aucune unité.
- Videz toutes les sources d'une carte pour désactiver l'expansion.
- Un niveau de campagne peut désactiver l'expansion même si sa carte l'a activée. S'il ne le fait pas et que sa propre liste est vide, il utilise les réglages de la carte.
- Les sources absentes ou en double et les rectangles hors de la carte sont refusés avant l'enregistrement.

Une compétence annoncée d'un monstre ou d'un boss peut avoir une portée de lancement (1–32 cases) pour choisir sa cible. Le rayon reste la zone touchée. Si le lanceur meurt, l'avertissement est annulé.

Le calque **Renseignements sur le ravitaillement ennemi** montre les repaires, les avant-postes, les convois et les routes tels que le royaume les a vus la dernière fois, avec seize points par route au plus. Une nouvelle reconnaissance le met à jour.

En Mode bac à sable, **Les gobelins bâtissent des avant-postes** est activé par défaut. Les campagnes utilisent leurs propres réglages.

## Ce qu'un modèle ne contient jamais

Un modèle n'a aucun vrai ID d'élément Workshop, aucun compte Steam et aucun chemin absolu. Votre ordinateur crée l'ID du projet, et les noms de fichiers sont relatifs au projet.

## À lire ensuite

- [Comment créer une carte jouable ?](editors.md)
- [Pourquoi les changements restent-ils invisibles ?](plugins.md)
- [Comment changer de langue ?](i18n.md)
- [Wayward Crown](../index.md)
