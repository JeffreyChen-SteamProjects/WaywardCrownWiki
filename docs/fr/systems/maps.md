---
title: "Cartes et terrain"
---

La carte est vue de haut et de biais, en cases en losange, et compte de nombreux types de terrain.

---

## Spécifications de la carte

| Propriété | Valeur |
|-----------|--------|
| Taille par défaut | 1000 x 1000 cases |
| Plage ajustable | 250 ~ 1000 cases |

---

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
Plus le nombre est bas, plus le déplacement est rapide. La Route et la Ville ont le coût de déplacement le plus bas (1), tandis que la Montagne et le Marécage ont le plus élevé (3). Bien utiliser les routes peut considérablement améliorer l'efficacité des déplacements des aventuriers.
:::

---

## Brouillard de guerre

La carte comporte trois niveaux de visibilité :

| État | Aspect | Description |
|------|------------|-------------|
| **Inexploré** | Complètement sombre | Jamais vu par aucun aventurier ou bâtiment |
| **Exploré** | Assombri | Déjà vu mais pas actuellement dans le champ de vision |
| **Visible** | Pleinement éclairé | Actuellement dans le champ de vision d'un aventurier ou d'un bâtiment |

**Ce qui est dessiné, et où.** Ce qui est à vous est toujours dessiné : bâtiments, héros, villageois, percepteurs, caravanes et drapeaux de prime, même sur un terrain que personne ne voit. Un repaire ou des ruines antiques sont dessinés dès qu’une partie en a été vue, et le restent. Dès lors, les héros connaissent eux aussi le repaire et peuvent s’y attaquer d’eux-mêmes. Les monstres ne sont dessinés que tant qu’un héros les voit. Les portails d’une faille dimensionnelle sont dessinés comme des anneaux de lumière violette dès que leur terrain a été vu.

### Sources de vision

| Source | Portée de vision |
|--------|------------------|
| Château | 30 cases |
| Aventurier (base) | 8 cases |
| Mage (à distance) | 12 cases |
| Rôdeur (à distance) | 11 cases |
| Bâtiment défensif (Tour à flèches) | 16 cases |
| Bâtiment ordinaire | 7 cases |
| Structure de forteresse ennemie | 10 cases |

:::note[Vision des aventuriers à distance]
Les Mages et les Rôdeurs voient exactement aussi loin qu'ils peuvent attaquer (12 et 11 cases), afin que les joueurs voient les cibles qu'ils attaquent.
:::

---

## Génération de carte

Les cartes du mode bac à sable sont créées au hasard à chaque fois :

1. Le terrain est disposé
2. Le sol reçoit ses hauteurs : les montagnes s'élèvent de leur pied vers le cœur de la chaîne, les collines montent vers les montagnes qu'elles entourent et les pentes sont adoucies : les hauteurs se lisent comme des pentes et non comme des marches. Un niveau dont la carte n'a pas ses propres hauteurs (le tutoriel, le royaume de la démo, les expéditions) les tire de son terrain de la même façon. Un bâtiment construit sur une pente ou une montagne repose sur un sol nivelé à la hauteur moyenne de son emprise.
3. Le Château et sa zone de Ville sont placés à un endroit aléatoire de la moitié centrale de la carte
4. Les coffres au trésor sont dispersés dans la nature : 250 sur une carte de 1000 × 1000 cases, moins sur une carte plus petite en proportion de sa surface, jamais moins de 10
5. Les forteresses ennemies sont placées loin du Château

---

## Coffres au trésor

| Propriété | Valeur |
|-----------|--------|
| Nombre initial | 250 sur une carte de 1000 × 1000, en proportion sur une plus petite, au moins 10 |
| Plage d'or | 20 ~ 55 po |
| Emplacement | Zones praticables en dehors des Villes |

Les aventuriers ramassent automatiquement les coffres au trésor lorsqu'ils marchent dessus. Avec la compétence de recherche « Sens du trésor », l'or est augmenté de +50 %. Un coffre ouvert reste en place, couvercle rabattu, pendant deux minutes de jeu, puis disparaît. Il ne gêne aucun chantier, et le bâtiment posé dessus le fait disparaître.
