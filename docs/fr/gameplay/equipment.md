---
title: "Équipement et boutiques"
description: "Quand les recettes arrivent-elles au trésor ?"
---

## Quand les recettes arrivent-elles au trésor ?

Les héros paient avec leur propre or, et seule votre part est à vous. Elle attend dans la caisse de la boutique jusqu'à ce qu'un percepteur la rapporte au château. Vous pouvez alors la dépenser.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Bâtiments](buildings.md)  ·  [Recherche et compétences](../systems/research.md)  ·  [Événements aléatoires](../systems/events.md)

</nav>

1. Sélectionnez une boutique pour voir sa caisse. Survolez l'or en haut de l'écran pour voir ce qui attend dans toutes les caisses et ce que portent les percepteurs.

2. Pour faire vider une boutique en premier, cliquez sur **Percevoir maintenant** dans son panneau.

3. Sur la page Royaume (K), *Or retenu* montre où l'or est bloqué. Cliquez sur une ligne pour y aller.

## Comportement d'achat

Les héros achètent d'eux-mêmes quand ils s'arrêtent à 7 cases ou moins d'un **Marché** ou d'une **Forge**.

Au Marché, dans cet ordre :

1. Boire une potion de soin s'ils sont blessés
2. Acheter un Anneau anti-mort (Marché Niv. 3)
3. Avoir 3 potions sur eux
4. Avoir 2 Potions de vitesse (Marché Niv. 2)

À la Forge, ils achètent le rang d'arme suivant et le rang d'armure suivant, s'ils peuvent payer. C'est un rang par visite, jusqu'au niveau de la Forge.

Le château, les guildes ordinaires et les auberges ne vendent rien.

:::note[Revenus fiscaux]
Vous recevez **20 %** de l'or que les héros dépensent (équipement, potions, études) et de celui qu'ils gagnent (monstres tués, coffres). C'est 30 % pendant une Hausse d'impôts, et rien pendant un Marché noir.
:::

## Système d'équipement

Une **Forge** vend des armes et des armures jusqu'à son propre niveau. Les héros achètent chaque niveau séparément.

| Niveau | ATQ de l'arme | DÉF de l'armure | Prix de l'arme | Prix de l'armure |
|--------|-------------|---------------|---------------|-----------------|
| 1 | +3 | +2 | 100 or | 100 or |
| 2 | +6 | +4 | 200 or | 200 or |
| 3 | +9 | +6 | 300 or | 300 or |

## Consommables

| Objet | Prix | Effet | Un héros en porte | Où |
|-------|------|--------|------|------|
| **Potion de soin** | 100 or | Rend 40 PV | 3 au plus | Marché |
| **Herbe** | Gratuit | Rend 20 PV | 3 au plus | À côté des Maisons de village |
| **Potion de vitesse** | 200 or | Plus rapide pendant 12 secondes | 2 au plus | Marché Niv. 2 |
| **Anneau anti-mort** | 500 or | Bloque un coup mortel | 1 | Marché Niv. 3 |

- Sous 50 % de PV, un héros mange d'abord une herbe. Il ne boit une potion que s'il n'a pas d'herbe.
- Les villageois font pousser les herbes. Un héros cueille une herbe mûre en marchant dessus.
- Un héros sans herbe ni potion fait un détour de 60 cases au plus pour une herbe. En allant acheter des potions, il en cueille une si elle n'est pas plus loin que le marché.
- Un héros au repos qui n'a pas de potion et pas de quoi en payer une en reçoit une de sa guilde, au plus toutes les 2 minutes.

## L'or du royaume

### Caisses

- Votre part va dans la caisse du bâtiment où l'or a été dépensé. L'impôt sur le butin d'un héros va dans la caisse de sa guilde. Un Marché met aussi ses propres revenus dans sa caisse.
- Une caisse contient 600 or. Ce qui dépasse est perdu. Si le bâtiment est détruit, l'or de sa caisse est perdu aussi.
- Une prime paie exactement ce qu'elle contient. Le multiplicateur d'or et les traits des héros ne changent que le butin et les coffres.

### Percepteurs

- Un percepteur va à la caisse la plus pleine qui contient au moins 40 or, en prend 400 au plus et les rapporte au château.
- Le château a un percepteur au niveau 1, deux au niveau 2 et trois au niveau 3. Chacun va à une caisse différente. Le panneau du château montre où ils sont.
- Les percepteurs fuient les monstres et ne se battent jamais. Dans le château, ils ne risquent rien.
- Si l'un d'eux est tué, l'or qu'il portait reste sur place dans un coffre. Un nouveau sort du château une minute plus tard.
- Un **Bureau des impôts** coûte 280 or, et chacun coûte plus cher que le précédent. Il a son propre percepteur, qui y rapporte l'or, et cet or est aussitôt à vous. Un percepteur perdu est remplacé après 60 secondes.
- Les percepteurs qui logent à 40 cases ou moins d'une caisse y vont à tour de rôle. Les caisses loin du château sont laissées au Bureau des impôts le plus proche : construisez-en un là-bas.

### Réglages des impôts

- Dans le panneau d'un bâtiment, décochez **Percevoir ici** et les percepteurs n'y vont plus. Sa caisse se remplit alors, et le reste est perdu.
- **Percevoir maintenant** y envoie d'abord le prochain percepteur libre, même pour un peu d'or.
- Sur la page Royaume, réglez combien d'or une caisse doit contenir pour qu'un percepteur y aille : 20, 40 ou 150 or.
- Réglez à quelle distance d'un monstre les percepteurs, les caravanes et l'équipe s'enfuient : 9, 6 ou 4 cases. S'ils fuient tôt, vous en perdez moins, mais il rentre moins d'or.
- *Politique fiscale* règle les deux à la fois. *Prudente* : caisses pleines seulement, et ils fuient tôt. *Régulière* : les tournées habituelles. *Active* : petites caisses aussi, et ils fuient tard.
- Les percepteurs laissent pour plus tard une caisse qui a un monstre à côté.

### Comptoirs commerciaux et caravanes

- Il vous faut un château de niveau 2. Un Comptoir commercial doit être à 45 cases du château au moins, sur un terrain accessible à pied. Vous pouvez en construire autant que vous voulez, chacun plus cher que le précédent.
- Sa caravane marche jusqu'au château, décharge et revient. Chaque aller-retour met 0,6 or par case de distance dans la caisse du comptoir. Un comptoir plus loin rapporte plus, mais sa caravane est en danger plus longtemps.
- Les caravanes avancent de 2,5 cases par seconde, 5 sur une route.
- Une caravane qui voit un monstre court jusqu'au bout de sa route le plus proche et attend. On vous dit où elle a été blessée.
- Une caravane perdue est remplacée après 80 secondes.

### Boutiques

- Un héros va à la boutique la plus proche qui a quelque chose de nouveau pour lui. Une boutique avec un monstre à 8 cases ou moins compte comme si elle était 40 cases plus loin.
- Les héros ne paient qu'au comptoir. Si la boutique est détruite, pleine ou en amélioration pendant qu'ils sont en route, ils ne perdent rien.
- Une Bibliothèque enseigne une étude par niveau. Chaque héros achète une étude une seule fois.
- Le panneau d'une boutique montre ce que les héros y ont dépensé, qui est en route et les six derniers clients. Il montre aussi le nombre total de visites, le trajet moyen et les attaques.

## Pages et calques de la carte

### Royaume (K)

- Cette page montre le trésor, les revenus et les dépenses, l'or dans les caisses et en chemin, les caravanes et les ventes de chaque boutique. **Voir le détail** ouvre tous les chiffres.
- *À surveiller* : le château peut être amélioré, aucun percepteur n'est dehors, une caravane est perdue, une boutique a un monstre à proximité, une caisse est pleine, ou les héros veulent quelque chose qu'aucun bâtiment ne vend.
- *Or retenu* : la caisse la plus pleine que vous faites ignorer par les percepteurs, les caisses trop petites pour valoir le trajet, et la plus grosse prime que personne n'a prise en deux minutes.
- Cliquez sur un nom pour le sélectionner et y aller.

### Registres (L)

- Les registres montrent chaque héros, l'équipe, les guildes, les travaux et les revenus. Vous pouvez chercher et filtrer : héros inactifs ou blessés, guildes avec de la place, bâtiments endommagés, caisses avec de l'or.
- Cliquez sur une ligne pour la voir sur la carte, double-cliquez pour ouvrir ses détails.
- Cliquez sur le titre d'une colonne pour trier, encore une fois pour inverser l'ordre, une troisième fois pour revenir à l'ordre habituel.

### Calques de la carte (M)

- *Ravitaillement* trace un cercle autour de chaque boutique, auberge, temple et bibliothèque. Un monstre à l'intérieur fait fuir les clients.
- *Or en transit* montre l'or de chaque caisse, les trajets des percepteurs et les routes des caravanes.
- *Travaux* numérote les tâches de l'équipe dans l'ordre où elles seront faites.
- *Menaces connues* marque les repaires que vous avez trouvés. Une ligne vers le château veut dire qu'un raid s'y prépare.
- *Portée des sorts* montre où vous pouvez lancer les sorts royaux.
- Vert : tout va bien. Ambre : à surveiller. Rouge : des ennuis.

### Chronique (C)

- Elle garde le briefing de la mission : l'histoire, comment on gagne ou perd, et ce que vous pouvez construire.
- Dessous, il y a tout ce qui s'est passé, le plus récent d'abord, avec l'heure et un lien vers le lieu. Elle garde 60 entrées, puis retire la plus ancienne des moins importantes.
- Vous pouvez n'afficher qu'un sujet : menaces, héros, or, château, conseils, événements du royaume ou journal d'événements.
- Dans les paramètres, vous pouvez retirer des avis les conseils et les petites nouvelles. Les pertes et les boss s'affichent toujours.

### Résultats

- À la fin d'une partie, vous voyez pourquoi vous avez gagné ou perdu, les objectifs, vos héros, l'or, les monstres tués, les bâtiments et le temps.
- Un niveau gagné peut recevoir trois marques : l'objectif est atteint, au plus un héros sur quatre est mort, aucun bâtiment n'est perdu. Le temps ne compte pas.
- **Enregistrer le bilan (page web)** le range comme page web dans le dossier `recaps`, à côté des paramètres. Cliquez sur le chemin pour l'ouvrir.

## Découvertes facultatives

Un niveau peut en cacher deux au plus. Vous n'en avez pas besoin pour gagner. Les trois missions de la démo en ont une, une et deux.

- **Convoi de ravitaillement** : un chariot cassé entouré de monstres. Il tient six minutes après sa découverte. Tuez les monstres et amenez-y un héros, et le trésor reçoit 300 or.
- **Cache** : son gardien est deux fois plus résistant que les autres de son espèce. Une prime « Tuer » est posée sur lui pour vous. Le coffre de 400 or va aux héros.
- **Trésor** : il est sous un repaire qui n'envoie pas de raids. Détruisez le repaire et il reste un coffre de 500 or.

Vous n'en entendez parler qu'après avoir vu le lieu. Ensuite, ils sont sous *Facultatif* dans la chronique.

Dans les niveaux de la démo, seuls des slimes, des rats géants, des gobelins, des archers gobelins, des loups sinistres, des bandits, des brutes orques et des trolls se promènent sur la carte. Les événements aléatoires n'y amènent jamais d'ennemis en plus.

## Icônes et sons

- Une petite icône apparaît là où il se passe quelque chose : un achat, une tournée des impôts, un nouveau héros, un niveau gagné, une réparation, un coffre ouvert. Si de l'or change de mains, elle montre le montant, par exemple `+120`.
- Un drapeau doré avec une coche verte au-dessus d'un héros : il a pris la prime. Un drapeau gris avec une croix rouge : il a refusé.
- Un repaire qui prépare un raid a un anneau rouge et un cor sur la carte, et un cadre clignotant sur la mini-carte. Le cor, les tambours de guerre et les boss s'entendent de partout.
- Les autres sons baissent avec la distance. Vous entendez toujours la mort d'un des vôtres.
- Sélectionnez un héros : le haut de son panneau montre ce qu'il dit. Vous savez ainsi s'il est blessé, au combat, en route, au repos, à court de quelque chose ou libre.

## Boss et monstres

- Tant qu'un boss est sur la carte, la barre d'état montre ses PV, sa phase et quand commence la suivante, son bouclier, les effets qu'il subit et les attaques qu'il prépare, avec les secondes qui restent.
- La carte montre où une telle attaque va tomber, avec les secondes.
- Les détails d'un boss donnent les attaques de chaque phase, sa défense, de combien les ralentissements et les silences durent moins sur lui, et quand son armure se brise.
- Si un boss arrive hors de vue, un message vous prévient. Cliquez dessus pour y aller.
- Survolez la ligne des objectifs pour voir chaque objectif, obligatoire ou facultatif, et si vous êtes près de perdre.
- Les détails d'un monstre disent s'il tire et de quelle distance, sa vitesse et sa vue, combien il frappe les bâtiments, ce que font ses attaques et ce qui en guérit.
- Plus l'équipement d'un héros ennemi est bon, plus il frappe fort les caravanes, les percepteurs et les ouvriers.

## Préparer une expédition

- Les détails d'une expédition disent si le groupe est prêt, combien de compétences de soin et de bouclier il a apprises, et quelles boutiques de potions et quels lieux de repos il peut atteindre. Cliquez sur un nom pour y aller.
- Les chiffres se mettent à jour toutes les quelques secondes, et tout de suite quand quelqu'un s'engage, récupère ou part.

## À lire ensuite

- [Pourquoi ce chantier est-il à l’arrêt ?](buildings.md)
- [Où acheter une recherche ?](../systems/research.md)
- [Quelle décision peut attendre ?](../systems/events.md)
- [Wayward Crown](../index.md)
