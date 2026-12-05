---
title: "Premiers pas"
---

## Votre rôle

Vous êtes le gestionnaire de Wayward Crown. Vous **ne pouvez pas** contrôler directement les déplacements ou les attaques d'un aventurier — ils agissent de manière autonome en fonction de leur personnalité, de leurs besoins et de leur état actuel.

Ce que vous pouvez faire :

- Placer des **drapeaux de prime** pour attirer les aventuriers vers des emplacements spécifiques avec des récompenses en or
- Construire des **bâtiments** pour recruter des classes spécifiques et fournir équipement et lieux de repos
- Ordonner des **ouvrages de terrain** case par case depuis la page Terrain : routes, montagnes, creusement sous terre, herbe, arbres et fleurs, faits par les villageois, les nains et les druides
- Rechercher des compétences à la **Bibliothèque** pour renforcer tous les aventuriers
- Gérer l'**économie** pour maintenir l'équilibre entre revenus et dépenses afin que la guilde reste opérationnelle

---

## Votre première partie

Le menu principal a deux colonnes. Chaque entrée est une tuile : une image avec une courte légende dessous. Passez la souris dessus pour lire son nom complet et la touche chiffrée qui l'ouvre. **Jouer** vient en premier, en trois cartes : **Pour commencer** (le tutoriel et la campagne), **Modes de jeu** (les défis, les associations de combat, les défis de boss, l'expédition, Campagnes et le jeu libre) et **Reprendre** (Charger). **Outils** a sa propre carte avec les éditeurs, les plugins, le Workshop et la visionneuse de ressources. Paramètres, Licences et Quitter sont en bas, sur une rangée de boutons plus petits. **Campagnes** affiche toutes celles que tu as ; choisis-en une et elle s'ouvre sur sa carte en parchemin. Au clavier, les flèches passent d'un bouton à l'autre, Entrée en ouvre un, 1 à 9 ouvrent les neuf premiers, et Échap te demande avant de quitter, tout comme le bouton Quitter.

### 1. Construction initiale

Vous commencez la partie avec **1 500 pièces d'or** et un château. Construisez dans cet ordre :

1. **Caserne** (150g) — Recrute des guerriers, votre force de combat la plus basique
2. **Marché** (300g) — Fournit un revenu fiscal régulier
3. **Auberge** (120g) — Permet aux aventuriers blessés de se reposer et de récupérer des HP
4. **Poste de garde** (120g) — Recrute des gardes pour patrouiller et protéger les bâtiments

Dans le menu de construction (F1), chaque bâtiment tient sur une ligne courte : image, nom et prix. Laisse le pointeur dessus pour lire à quoi il sert, ou active **Détails** à côté de la recherche pour le voir sous chaque nom.

:::tip[Conseils de placement des bâtiments]
Un aperçu du plan apparaît lors du placement des bâtiments : **bleu** signifie que l'emplacement est valide, **rouge** signifie qu'il ne l'est pas. Les bâtiments exigent un terrain exploré et sec, à au moins 14 cases du Château et à 3 cases des autres bâtiments.
:::

### 2. Publier des primes

Ouvrez la page Primes à gauche (F2) pour placer des drapeaux sur la carte :

- **Prime d'exploration** — Révèle le brouillard de guerre et découvre de nouvelles zones
- **Prime d'élimination** — Envoie des aventuriers éliminer une cible désignée
- **Prime de défense** — Assigne des aventuriers à patrouiller et garder l'un de vos bâtiments ou le Château

:::note[Récompenses de prime]
Plus la récompense est élevée, plus les aventuriers seront disposés à l'accepter. Mais gardez un œil sur votre budget !
:::

### 3. Observer et s'adapter

Les aventuriers vont automatiquement :

- Acheter des potions et de l'équipement dans les boutiques près du château
- Accepter les primes qui correspondent à leur personnalité
- Engager le combat avec les ennemis rencontrés
- Retourner se reposer lorsque leurs HP sont bas
- Explorer les zones inconnues et piller les coffres au trésor

### 4. Répondre aux menaces

Au fur et à mesure de la partie, divers événements aléatoires se produiront :

- **Invasion de monstres** : Une grande vague d'ennemis attaque le château
- **Lune de sang** : La puissance d'attaque des ennemis augmente
- **Réveil du nid de dragons** : Un nid de dragons apparaît au loin et doit être détruit

Assurez-vous d'avoir suffisamment de combattants et de tours à flèches pour défendre !

---

## Gestion économique

### Sources de revenus

| Source | Montant | Fréquence |
|--------|---------|-----------|
| Revenu du marché | 30g × niveau du Marché | Toutes les 72 secondes de temps de jeu |
| Taxe | 20% de ce que les aventuriers dépensent ou gagnent | Lorsque les aventuriers achètent, étudient, éliminent ou ouvrent des coffres |

Les taxes et le revenu du marché attendent dans la caisse du bâtiment jusqu'à ce qu'un percepteur les porte au château.

### Dépenses principales

| Poste | Coût |
|-------|------|
| Construction de bâtiments | 0 – 300g (chaque exemplaire supplémentaire d'un type coûte 50 % de plus) |
| Améliorations de bâtiments | 140 – 600g |
| Récompenses de primes | Personnalisé (par défaut 200g) |
| Recherche de compétences | 150 – 900g |
| Ouvrages de terrain | 4 – 25 or la case (tout est rendu si vous annulez avant les travaux) |

:::caution[Avertissement]
La guilde ne peut pas fonctionner si les dépenses dépassent les revenus. Priorisez la construction de Marchés pour assurer un flux de revenus stable.
:::

---

## Paramètres de difficulté

Vous pouvez ajuster les paramètres suivants au lancement d'une nouvelle partie :

| Paramètre | Description | Par défaut |
|-----------|-------------|---------|
| Ratio d'ennemis | Nombre d'ennemis par aventurier | 2 |
| Multiplicateur HP des ennemis | Multiplicateur de HP des ennemis | 1.0x |
| Multiplicateur d'or | Multiplicateur de gains en or | 1.0x |
| Forteresses ennemies | Nombre de forteresses ennemies sur la carte | 3 |
| Taille de la carte | Longueur du bord de la carte (250 – 1000) | 1000 |
| Race des forteresses du bac à sable | Limite les forteresses générées à une seule race | N'importe lequel |
| Difficulté du bac à sable | Facile, Normal ou Difficile : un pillard de moins ou deux de plus à chaque raid de repaire | Normal |
| Défi de boss | Le Chef Croc-Grinçant vient une fois, après 20 minutes | Désactivé |

Facile et difficile ne changent jamais la santé des ennemis : facile retire un pillard à chaque raid de repaire, difficile en ajoute deux ; dans un niveau de campagne, dont la difficulté se choisit sur l'écran de mission, une vague scénarisée fait aussi 75 % ou 125 % de sa taille et le niveau commence avec 125 % ou 85 % de son or. Sans guilde et sans or pour en bâtir une, la couronne comble la différence (au plus une fois toutes les cinq minutes). La difficulté fixe aussi le temps dont dispose le royaume pour se préparer aux pressions qu'il s'attire, le début tranquille comme l'avertissement avant l'arrivée d'une meute : 125 % du temps habituel en facile, 80 % en difficile. L'avertissement vient toujours.

---

## Contrôles

| Action | Description |
|--------|-------------|
| Molette de défilement | Zoomer sur la carte |
| Clic droit glisser | Déplacer la caméra |
| Clic gauche sur une entité | Afficher les informations détaillées |
| Clic gauche glisser sur vos unités | Sélectionner plusieurs de vos héros, villageois, porteurs et ouvriers de la couronne (pour les regarder, pas pour leur donner des ordres) ; leurs portraits s'alignent au bas de la carte : un clic ne prend que lui, Maj + clic le retire |
| Maj + clic gauche ou glisser | Ajouter au groupe, ou en retirer un |
| Ctrl + clic gauche sur une de vos unités | Sélectionner tous ceux de ce type à l'écran |
| Clic gauche sur la carte | Placer un bâtiment / une prime |
| Clic gauche glisser | Tracer une route (avec l'outil route) |
| Clic droit sans glisser | Ouvrir le menu des primes |
| Espace | Pause / reprise |
| 1 / 2 / 3 | Vitesse du jeu (reprend aussi une partie en pause) |
| Échap | Annuler le placement d'un bâtiment ou d'une prime ; sinon ouvrir le menu de la couronne, que le bouton **Couronne** à droite de la barre du haut ouvre aussi (sauvegarder, charger, paramètres, recommencer le niveau, retour au menu principal). La partie attend tant qu'il est ouvert, et si tu as joué depuis ta dernière sauvegarde, il te demande avant de partir Une page ouverte sur la droite de la carte (recherche, voies du château, bilan, sauvegardes à charger) se range d'abord. Les réglages sont le menu de pause : le jeu attend tant qu'ils sont ouverts, leurs onglets sont Général, Affichage, Son et Touches, et chaque ligne dit si un changement s'applique tout de suite ou au prochain lancement. |
| Maj + clic gauche | Placer un bâtiment et le garder sélectionné |
| Double-clic sur la carte | Poser la prime qui correspond à ce qui s'y trouve |
| Ctrl+S / Ctrl+O | Sauvegarder / charger la partie (le menu de chargement liste aussi les trois dernières sauvegardes auto, faites toutes les cinq minutes de jeu) |
| Clic sur la minicarte | Aller à cet emplacement |
| Origine | Montrer le château |
| ← ↑ → ↓ | Déplacer la vue (tant que maintenue) |
| P | La fenêtre des voies du château (cartes avec voies) |
| K / C | La vue d'ensemble du royaume / la chronique |
| L | Les registres : chaque héros, l'équipe, chaque guilde, chantier et revenu de chaque bâtiment, avec des filtres |
| I | Sélection : ce que vous avez choisi, où il en est, ce qu'il lui faut et ce que vous pouvez en faire (*Voir le détail* déplie tout le reste) |
| N | La chronique sur les événements du royaume |
| V | Salle du butin |
| J | La chronique sur le journal d'événements |
| X | Héros tombés |
| Y | Les registres sur les héros (qui fait quoi, à quel point il est blessé, qui est sous terre) |
| U | Les registres sur l'équipe : les bâtisseurs de la guilde et les ouvriers de la couronne |
| F1 / F2 / F3 / F4 | Les pages des ordres, à gauche : bâtiments, primes, sorts royaux, ouvrages de terrain ; c'étaient Shift+A, Shift+Q et Shift+T avant, et une touche que vous avez choisie vous-même reste la vôtre |
| O | Paramètres |
| M | Les calques de la carte : ravitaillement, or en chemin, travaux, menaces connues, portée des sorts |
| Z | Sous terre et retour à la surface |
| Alt+Enter | Plein écran ou pas, partout (le menu principal aussi). Paramètres > Affichage propose le plein écran, une fenêtre sans bordure ou une fenêtre avec cadre ; le jeu démarre en plein écran tant que tu n'as rien choisi d'autre |
| Clic gauche sur une icône d'avis (sous la barre du haut) | Lire ses avis, le plus récent d'abord ; un avis sur un lieu peut le montrer, et la croix × à côté de chacun écarte cet avis seul (lire n'en retire aucun). Une crise (un raid, un boss, le château ou le trésor en danger) est un écu à huit côtés marqué « ! » et passe en premier, ce qui attend ta décision un sceau rond marqué « ? », les nouvelles un simple carré ; une rangée pleine laisse partir les nouvelles avant une crise |
| Clic droit sur une icône d'avis | Écarter sans le lire son avis le plus récent, un par clic |
| Clic gauche sur une marque dorée au bord de la carte | Aller à une bannière de crise hors de vue. Chaque crise en un lieu y dresse la haute bannière rouge de la couronne jusqu'à ce que vous écartiez son avis ; la marque en montre une hors de l'écran |
| Retour arrière | Aller à la bannière de la crise la plus récente. L'infobulle de la marque dorée nomme sa crise, et la minicarte signale chaque bannière par un petit fanion rouge |
| Un clic que le jeu refuse (un drapeau, un sort royal) | La raison s'affiche juste au pointeur |
| Clic sur l'or | Ouvrir la vue d'ensemble du royaume |
| F | Chercher dans le menu de construction |
| Q / W | Préparer le premier / second sort royal |
| A / S / D / G / H | Prendre un type de prime, dans l'ordre où le panneau les énumère (la même touche le repose) |
| B | Reprendre le dernier bâtiment placé |
| F6, puis Tab | Amener le clavier au panneau suivant et parcourir ses commandes (Échap revient à la carte) |
| Clic sur une icône du bord gauche ou droit | Ouvrir cette page (à gauche les ordres ; à droite les rapports et les gens) ; l'icône de la page ouverte replie le panneau. Les deux panneaux sont repliés au départ, quelle que soit la taille de la fenêtre, et ne s'ouvrent jamais d'eux-mêmes ; l'infobulle de chaque icône dit ce que contient sa page. Tant qu'un sort royal attend sa cible, l'icône des sorts porte à côté le nom de la page en gras. Dans une fenêtre étroite (1280 × 720, ou une mise à l'échelle de 150 % sur un écran 1080p), un seul panneau s'ouvre à la fois ; une fenêtre 21:9 donne à la chronique, une fois ouverte, toute la largeur au-delà du 16:9 ; sous 1600 pixels de large, un panneau se pose sur le bord de la carte au lieu de la rétrécir, et la minicarte, le cadre des objectifs et les avis s'écartent de lui |

**Quand quelque chose vous attend.** La vue d'ensemble du royaume (K) s'ouvre sur une carte pour chaque lieu attaqué : depuis quand, son dernier coup, ce qu'il a perdu et si le combat continue ou comment il a fini. Dessous, *En attente* liste au plus trois affaires encore réglables, la plus pressante d'abord : un drapeau que personne ne prend (depuis combien de temps et pourquoi les héros le laissent, selon leur propre jugement), une guilde qui ne recrute personne, un bâtiment très abîmé. Chacune dit l'étape suivante, montre le lieu au clic et peut être mise de côté jusqu'à ce qu'elle change. Une nouvelle attaque est annoncée une fois, sur place. Dans les réglages, le jeu peut se mettre en pause une fois par crise quand le château perd vite de la vie ou que deux lieux sont attaqués à la fois ; c'est désactivé tant que vous ne l'activez pas.

Toutes les touches ci-dessus sauf Échap se changent dans Paramètres > Touches ; une touche donnée à deux actions sert à la première de la liste, et les paramètres le signalent ; une touche déjà prise est refusée. Un chiffre du pavé numérique compte comme le chiffre. Une touche maintenue n'agit qu'une fois.

Un court conseil vient la première fois qu'une chose nouvelle devient possible : un chantier, une caisse à vider, une prime que personne ne prend, un château prêt à monter, une voie à prendre, une spécialité à choisir, un sort prêt. Chacun vient une fois, reste dans la chronique pour être relu, le réglage du conseiller le tient hors des avis, et Paramètres > Remontrer les conseils les fait tous revenir. Les suivantes viennent avec les systèmes auxquels elles appartiennent : les calques de la carte dès qu'un repaire est connu, l'ordre des travaux de l'équipe quand les travaux s'accumulent, l'or retenu, une pression que le royaume s'est attirée, un héros dont la guilde a disparu, un héros qui pense à partir.
