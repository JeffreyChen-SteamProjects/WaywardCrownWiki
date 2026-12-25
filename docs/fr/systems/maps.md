---
title: "Cartes et terrain"
description: "Pourquoi la cible est-elle inaccessible ?"
---

## Pourquoi la cible est-elle inaccessible ?

Vérifiez le chemin de la porte du château jusqu'à une case libre à côté de la cible. Envoyez quelqu'un revoir l'endroit avant de commander des travaux de terrain : le sol exploré reste sur la carte, mais les ennemis ont pu bouger.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Bâtiments](../gameplay/buildings.md)  ·  [Forteresses ennemies](enemy-buildings.md)  ·  [Éditeur de cartes et de campagnes](../development/editors.md)

</nav>

1. Maintenez le bouton droit de la souris et faites glisser pour déplacer la vue. Utilisez la molette pour zoomer.

2. Le terrain sombre est inexploré. Les héros le découvrent en marchant, et les rôdeurs vont le plus loin. Vous ne voyez les monstres que là où votre royaume voit en ce moment.

3. Cliquez sur Calques (M) pour voir sur la carte les menaces connues, le ravitaillement, l'or en transit, les travaux de l'équipe et la portée des sorts.

## Ouvrages de terrain

Choisissez des travaux, puis cliquez sur une case ou glissez sur la carte. Les ouvriers qu'il faut viennent les faire. Vous payez quand vous marquez une case. Annulez avant le début des travaux et tout vous est rendu.

| Nom | Fonction |
| --- | --- |
| Route | Les villageois la posent en terrain libre et sans bâtiment. |
| Herbe | Les druides changent sable, neige, boue, pré fleuri ou forêt en prairie. |
| Arbre | Les druides changent la case en forêt. Elle ralentit la marche et cache la vue. |
| Plantes | Les druides plantent des fleurs et des buissons en terrain libre. |
| Montagne | Les nains changent un terrain libre en montagne, lente à traverser. Des cases de montagne côte à côte montent plus haut. |
| Creuser | Les nains creusent la roche à côté d'un tunnel ou d'une autre case marquée. Passez d'abord sous terre. |
| Mine | Une montagne rapporte 20 or par saison pendant six saisons. |
| Tunnel | Perce une route à travers une case de montagne. |
| Col fortifié | Pave un passage entre deux montagnes. Un Poste de garde ou une Tour à flèches proche ralentit les ennemis. Un Fanal porte plus loin, un Bastion les ralentit davantage. |
| Pont-levis | Cliquez sur une rive devant 1 à 4 cases d'eau. Levez ou abaissez le pont depuis la vue d'ensemble du Royaume. Réparez-le depuis la même rive après quatre saisons. |

## Types de terrain

| Terrain | Praticable | Coût de déplacement | Relief | Apparition d'ennemis |
|---------|------------|---------------------|-------------------|----------------------|
| **Prairie** | Oui | 1 | Plat | Rat géant, Bandit, Harpie |
| **Forêt** | Oui | 2 | Un peu surélevé | Slime, Zombie, Loup sinistre, Cultiste sombre, Araignée géante, Sapeur, Chaman gobelin, Saboteur bandit, Lie-sorts |
| **Montagne** | Oui | 3 | Haut | Gobelin, Squelette, Dragon, Brute orque, Archer gobelin, Troll, Piquier, Porte-bouclier, Bête de siège, Nécromancien ennemi, Chasseur spectral, Chauve-souris vampire |
| **Eau** | Non | -- | Bas | -- |
| **Ville** | Oui | 1 | Plat | -- |
| **Route** | Oui | 1 | Plat | -- |
| **Marécage** | Oui | 3 | Un peu enfoncé | Cracheur de venin, Gelée fissile |
| **Désert** | Oui | 2 | Un peu surélevé | Spectre des sables, Scorpion venimeux, Gardien de grès |
| **Boue** | Oui | 2 | Un peu enfoncé | -- |
| **Neige** | Oui | 1 | Un peu surélevé | Comme la Prairie |
| **Collines** | Oui | 1 | Surélevé | Comme la Prairie |
| **Terres arides** | Oui | 2 | Un peu surélevé | Comme le Désert |
| **Pré fleuri** | Oui | 1 | Plat | Comme la Prairie |
| **Hautes herbes** | Oui | 1 | Plat | Comme la Prairie |

:::tip[Coût de déplacement]
Plus il est bas, plus on va vite. Une route fait passer le coût de sa case à 1 : elle aide surtout en montagne et dans les marécages (3).
:::

## Coffres au trésor

| Propriété | Valeur |
|-----------|--------|
| Nombre initial | 250 sur une carte de 1000 × 1000, moins sur une plus petite, au moins 10 |
| Or par coffre | 20 ~ 55 or |
| Emplacement | Zones praticables en dehors des Villes |

Les héros ouvrent un coffre en marchant dessus. Avec la recherche « Sens du trésor », ils reçoivent 50 % d'or en plus. Un coffre ouvert disparaît après deux minutes de jeu, et vous pouvez construire dessus.

## Spécifications de la carte

| Propriété | Valeur |
|-----------|--------|
| Taille par défaut | 1000 × 1000 cases |
| Plage ajustable | 250 ~ 1000 cases |

## Génération de carte

Chaque carte du Mode bac à sable est faite au hasard :

- Le château et sa Ville sont à un endroit au hasard dans la moitié centrale de la carte. Certaines formes du pays les placent ailleurs
- Les forteresses ennemies sont loin du château
- Les montagnes sont plus hautes vers le milieu de la chaîne, et les collines montent vers les montagnes voisines
- Un bâtiment sur une pente ou une montagne aplanit le sol sous lui

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Forme du pays

| Forme du pays | |
| --- | --- |
| Au hasard | Une des huit formes du pays est tirée au départ. |
| Pays ouvert | Les ennemis peuvent venir de tous les côtés. |
| Île | Le château est sur une île. Trois ou quatre ponts de terre sont les seuls passages. |
| Col de montagne | Des montagnes coupent la carte et un seul col les traverse. Les invasions ne viennent que de l'autre côté. |
| Grand fleuve | Un fleuve coupe la carte. On ne le passe qu'à trois gués. |
| Vallée | Le château est entre deux chaînes de montagnes. La vallée n'est ouverte qu'à ses deux bouts. |
| Côte | La mer est derrière le château. On ne peut pas y construire et aucun ennemi n'en vient. |
| Marais | Marais et étangs couvrent la carte, et on marche lentement dans le marais. Cinq routes sèches mènent du château aux bords. |
| Désert | Sable et roche couvrent la carte, et on marche lentement dans le sable. Forêt et herbe ne poussent qu'aux oasis. |
<!-- land-shapes:end -->

## À lire ensuite

- [Pourquoi ce chantier est-il à l’arrêt ?](../gameplay/buildings.md)
- [Comment arrêter les raids ?](enemy-buildings.md)
- [Comment créer une carte jouable ?](../development/editors.md)
- [Wayward Crown](../index.md)
