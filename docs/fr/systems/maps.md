---
title: "Cartes et terrain"
description: "Pourquoi la cible est-elle inaccessible ?"
---

## Pourquoi la cible est-elle inaccessible ?

1. Caméra : maintenez le bouton droit de la souris et faites glisser pour déplacer la vue. Utilisez la molette pour zoomer.

2. Le terrain sombre est inexploré. Les héros dissipent le brouillard en marchant, et les rôdeurs vont le plus loin. Le terrain révélé demeure sur la carte, mais les monstres n'apparaissent que là où un héros les voit actuellement.

3. Votre royaume a repéré un repaire. Cliquez sur Calques (M) pour afficher les surcouches de carte : menaces connues, ravitaillement, or en transit, travaux de l'équipe et portée des sorts.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Bâtiments](../gameplay/buildings.md)  ·  [Forteresses ennemies](enemy-buildings.md)  ·  [Éditeurs de cartes et de campagnes](../development/editors.md)

</nav>

## ouvrages de terrain

Marquez des cases sur la carte et les ouvriers compétents se chargent du reste. L'or est versé au marquage et intégralement remboursé en cas d'annulation avant le début des travaux.

Choisissez un ouvrage, puis cliquez sur une case ou glissez sur la carte.

| Nom | Fonction |
| --- | --- |
| Route | Les villageois pavent une route de pierre sur un terrain libre et non bâti. |
| Herbe | Les druides rendent sable, neige, boue, pré fleuri ou forêt à la prairie ouverte. |
| Arbre | Les druides font lever des arbres, changeant la case en forêt qui ralentit la marche et coupe la vue. |
| Plantes | Les druides sèment fleurs sauvages et broussailles sur terrain libre. |
| Montagne | Les nains élèvent un terrain libre en montagnes lentes à franchir. Les cases de montagne adjacentes montent plus haut ensemble. |
| Creuser | Les nains creusent la roche adjacente à un tunnel ou à une autre case marquée. Passez en vue souterraine pour marquer. |
| Mine | Une montagne rapporte 20 pièces par saison pendant six saisons. |
| Tunnel | Percez une route sur une case de montagne. |
| Col fortifié | Pavez un col. Postes et tours freinent les ennemis. Les balises étendent la portée et les bastions renforcent l’effet. |
| Pont-levis | Choisissez la rive pour franchir 1 à 4 cases. Commandez le pont depuis le bilan et réparez-le sur cette rive après quatre saisons. |

## Types de terrain

| Terrain | Praticable | Coût de déplacement | Relief | Apparition d'ennemis |
|---------|------------|---------------------|-------------------|----------------------|
| **Prairie** | Oui | 1 | Plat | Rat géant, Bandit, Harpie |
| **Forêt** | Oui | 2 | Un peu surélevé | Slime, Zombie, Loup sinistre, Araignée géante, Cultiste sombre |
| **Montagne** | Oui | 3 | Haut | Gobelin, Squelette, Dragon, Brute orque, Archer gobelin, Troll |
| **Eau** | Non | -- | Bas | -- |
| **Ville** | Oui | 1 | Plat | -- |
| **Route** | Oui | 1 | Plat | -- |
| **Marécage** | Oui | 3 | Un peu enfoncé | -- |
| **Désert** | Oui | 2 | Un peu surélevé | Spectre des sables |
| **Boue** | Oui | 2 | Un peu enfoncé | -- |
| **Neige** | Oui | 1 | Un peu surélevé | Rat géant, Bandit, Harpie |
| **Collines** | Oui | 1 | Surélevé | Rat géant, Bandit, Harpie |
| **Terres arides** | Oui | 2 | Un peu surélevé | Spectre des sables |
| **Pré fleuri** | Oui | 1 | Plat | Rat géant, Bandit, Harpie |
| **Hautes herbes** | Oui | 1 | Plat | Rat géant, Bandit, Harpie |

:::tip[Coût de déplacement]
Plus le nombre est bas, plus le déplacement est rapide. La Route et la Ville ont le coût de déplacement le plus bas (1), tandis que la Montagne et le Marécage ont le plus élevé (3). Bien utiliser les routes peut considérablement améliorer l'efficacité des déplacements des héros.
:::

## Coffres au trésor

| Propriété | Valeur |
|-----------|--------|
| Nombre initial | 250 sur une carte de 1000 × 1000, en proportion sur une plus petite, au moins 10 |
| Plage d'or | 20 ~ 55 po |
| Emplacement | Zones praticables en dehors des Villes |

Les héros ramassent automatiquement les coffres au trésor lorsqu'ils marchent dessus. Avec la compétence de recherche « Sens du trésor », l'or est augmenté de +50 %. Un coffre ouvert reste en place, couvercle rabattu, pendant deux minutes de jeu, puis disparaît. Il ne gêne aucun chantier, et le bâtiment posé dessus le fait disparaître.

## Spécifications de la carte

| Propriété | Valeur |
|-----------|--------|
| Taille par défaut | 1000 x 1000 cases |
| Plage ajustable | 250 ~ 1000 cases |

## Génération de carte

Les cartes du mode bac à sable sont créées au hasard à chaque fois :

1. Le terrain est disposé
2. Le sol reçoit ses hauteurs : les montagnes s'élèvent de leur pied vers le cœur de la chaîne, les collines montent vers les montagnes qu'elles entourent et les pentes sont adoucies : les hauteurs se lisent comme des pentes et non comme des marches. Un niveau dont la carte n'a pas ses propres hauteurs (le tutoriel, le royaume de la démo, les expéditions) les tire de son terrain de la même façon. Un bâtiment construit sur une pente ou une montagne repose sur un sol nivelé à la hauteur moyenne de son emprise.
3. Le Château et sa zone de Ville sont placés à un endroit aléatoire de la moitié centrale de la carte (les autres formes du pays le placent selon leur propre règle)
4. Les coffres au trésor sont dispersés dans la nature : 250 sur une carte de 1000 × 1000 cases, moins sur une carte plus petite en proportion de sa surface, jamais moins de 10
5. Les forteresses ennemies sont placées loin du Château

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
| Côte | La mer est derrière le château. Rien ne s'y construit et aucun ennemi n'en vient. |
| Marais | Marais et étangs couvrent la carte, et on marche lentement dans le marais. Cinq routes sèches mènent du château aux bords. |
| Désert | Sable et roche couvrent la carte, et on marche lentement dans le sable. Forêt et herbe ne poussent qu'aux oasis. |
<!-- land-shapes:end -->

## À lire ensuite

- [Pourquoi ce chantier est-il à l’arrêt ?](../gameplay/buildings.md)
- [Comment arrêter les raids ?](enemy-buildings.md)
- [Comment créer une carte jouable ?](../development/editors.md)
- [Wayward Crown](../index.md)
