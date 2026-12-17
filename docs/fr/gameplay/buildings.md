---
title: "Bâtiments"
description: "Pourquoi ce chantier est-il à l’arrêt ?"
---

## Pourquoi ce chantier est-il à l’arrêt ?

1. Les bâtiments placés commencent comme chantiers. L'équipe de la couronne les achève un par un, épaulée par les bâtisseurs. Sélectionnez un chantier pour le rendre prioritaire ou l'annuler.

2. Des chantiers sont en attente. L'équipe traite une tâche à la fois : ouvrez l'onglet Royaume (K) pour régler la priorité entre constructions, réparations et améliorations, ou marquez un chantier comme prioritaire.

3. Les châteaux peuvent être améliorés. Chaque niveau exige une ville plus vaste, des héros en vie et des impôts rentrés au trésor ; sélectionnez le château pour voir ce qui manque encore. Les niveaux supérieurs ajoutent des percepteurs, et le niveau 2 débloque le Comptoir commercial, la Voie du château et la reconnaissance royale.

4. Votre château peut désormais choisir une voie. Sélectionnez-le pour comparer chaque voie avant un choix définitif.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Équipement et boutiques](equipment.md)  ·  [Recherche et compétences](../systems/research.md)  ·  [Cartes et terrain](../systems/maps.md)

</nav>

Caméra : maintenez le bouton droit de la souris et faites glisser pour déplacer la vue. Utilisez la molette pour zoomer.

Choisissez une décoration pour la placer, ou glissez puis relâchez pour peindre des routes. Utilisez Sélectionner → Déplacer pour repositionner un objet. R pivote, Échap annule, Suppr retire la décoration sélectionnée, et Ctrl+Z / Ctrl+Y annulent ou rétablissent les styles de route sans effacer les nouvelles routes. L'éditeur de cartes partage ces outils ; les décorations placées dans l'éditeur ne sont pas remboursées.

## Règles de placement des bâtiments

- Ne peut pas être placé sur l'**eau** ni sur un terrain inexploré
- Doit laisser au moins 3 cases entre son bord et tout autre bâtiment
- Ne peut pas être placé à moins de 14 cases du **Château**
- Ne peut pas chevaucher des **coffres au trésor**, des aventuriers, des ennemis ou des forteresses ennemies
- Un aperçu du plan est affiché lors du placement (bleu = constructible, rouge = non constructible)
- Un emplacement refusé est barré, la raison à côté ; s'il manque de l'or, elle donne le prix et ce qui manque, et tant que le jeu est occupé l'aperçu affiche *Vérification…* au lieu de paraître constructible. En traçant une route, tu vois combien de cases elle pose et la première qu'elle ne peut pas, avec la raison (inexploré, eau, déjà une route, terrain du château) ; en traçant un mur, chaque pièce que l'or atteint dans l'ordre, le total et la première qui ne peut pas être dressée
- *Pas encore débloqué*, replié sous les boutons de construction, liste chaque bâtiment que tu ne peux pas encore placer, avec son usage et ce qui lui manque : plus tard sur ce niveau, une voie du château encore possible, celle d'une autre voie, pas sur ce niveau ou pas dans cette édition
- Les boutons de construction sont des lignes courtes : l'image, le nom et le prix de chaque bâtiment. Laisse le pointeur dessus pour voir à quoi il sert et ce qu'il fait, ou active *Détails* à côté de la recherche pour afficher son rôle sous chaque nom ; le jeu retient ton choix

## Améliorations de bâtiments

Certains bâtiments peuvent être améliorés jusqu'au **Nv. 3** :

- **Marché** — Augmente les revenus
- **Forge** — Propose de l'équipement de niveau supérieur
- **Bibliothèque** — Débloque des compétences de recherche plus avancées
- **Caserne**, **Tour de mage**, **Cabane du rôdeur**, **Poste de garde** (Niveau 3), **Guilde des bâtisseurs** (Niveau 2) — Chaque niveau débloque les recherches suivantes de la guilde
- **Auberge** — Place pour 3 / 4 / 5 occupants selon le niveau, qui guérissent ×1 / ×1,2 / ×1,5 plus vite (le château et les bâtiments de classe en logent 3 au rythme de base)
- **Tour à flèches** — Augmente la puissance d'attaque
- **Temple**, **Entrepôt** — Effet renforcé ; **Guilde des voleurs** — Le Nv. 2 débloque la recherche Lames empoisonnées (300g) : le coup d'un voleur empoisonne 5 s, 1 % des HP max par seconde, sans cumul ; **Maison de village** — Ne peut pas être améliorée ; **Rempart** — jusqu'au Nv. 2

Chaque niveau ajoute 50 % des HP de base du bâtiment. Une amélioration conserve la part de santé du bâtiment (à moitié de ses PV avant, à moitié après) : ce n'est pas une réparation. Un bâtiment amélioré se voit aussi sur la carte : chaque niveau ajoute davantage de ce qu'est le bâtiment (le marché gagne des étals et des fanions, la forge une seconde cheminée et des armures sur leurs supports, la bibliothèque un globe puis un télescope), un rempart amélioré reçoit un chemin de ronde couvert et le château gagne des tours et, à son dernier niveau, une grande salle.

:::note[Coût de construction]
Chaque bâtiment d'un type que vous possédez déjà ajoute 50 % du prix de base (le deuxième coûte 1,5×, le troisième 2× ; sauf les décorations), puis les Entrepôts appliquent leur réduction.
:::

## Dégâts et réparation des bâtiments

- Les bâtiments subissent des dégâts des ennemis et sont détruits lorsque les HP atteignent 0
- Les bâtiments endommagés affichent une barre de vie ; sous la moitié de leur vie, une fumée noire s'élève du toit, et sous le quart ils brûlent
- Les **Bâtisseurs** se déplacent automatiquement vers les bâtiments endommagés pour les réparer
- Les bâtiments ne se régénèrent pas d'eux-mêmes
- **Chantiers** : un bâtiment que vous placez est un chantier jusqu'à la fin des travaux. Il est debout dès qu'il est payé et peut être attaqué, défendu et réparé, mais il ne sert personne, ne recrute personne et ne tire pas avant d'être terminé. L'équipe de la couronne termine un chantier à la fois (20 points de vie par seconde pour chaque ouvrier sur place), celui marqué *Construire ceci d'abord* avant le plus ancien, et les bâtisseurs travaillent sur les chantiers comme sur tout bâtiment endommagé, attirés d'abord par un chantier prioritaire ; personne ne travaille avec des monstres à proximité, et un bâtisseur rentre quand l'un d'eux arrive. Annuler un chantier rend 75 % de son prix ; un chantier détruit avant d'être achevé (par des monstres ou un événement) vous rend la moitié de ce que vous avez payé. Les routes, les décorations et les bâtiments placés par une carte sont terminés aussitôt, et les prix comme la règle du comptoir unique comptent les chantiers. L’équipe se voit au travail : ses ouvriers au bleu de la couronne marchent du château jusqu’à ce chantier, martèlent sa façade et rentrent quand il est fini ; le chantier n’avance qu’une fois l’un d’eux arrivé, un chantier éloigné attend donc leur marche. Les ouvriers se reposent dans le château tant qu'il n'y a pas de travail. Un ouvrier rentre en courant devant un monstre et ne se bat jamais ; un monstre à côté de lui peut le tuer, et le château en engage un autre une minute plus tard, jusqu'à ce que l'équipe soit de nouveau au complet. Le panneau du château a une ligne pour l'équipe qui dit où se trouve chaque ouvrier. Le château garde deux ouvriers et un de plus pour chacun de ses niveaux au-dessus du premier, et tous font un travail à la fois, dans cet ordre : le chantier marqué en premier ; un bâtiment achevé sous 30 % de ses points de vie ; le chantier le plus ancien ; la plus ancienne amélioration en cours ; tout bâtiment endommagé, le plus atteint d'abord. Une amélioration est aussi un travail : elle se paie à la commande, le bâtiment sert entre-temps à son niveau actuel, et le niveau monte quand l'équipe a fourni un travail égal à la moitié des points de vie de base du bâtiment. Un ouvrier répare 10 points de vie par seconde et marche deux fois plus vite sur une route. La vue d'ensemble du royaume fixe l'ordre dans lequel l'équipe prend ses travaux : nouveaux bâtiments d'abord (l'habitude), réparations d'abord ou améliorations d'abord ; un chantier marqué prioritaire et un bâtiment gravement endommagé passent avant tout le reste. Sur la carte, un chantier porte une barre ambrée qui se remplit à mesure qu'il se construit, et un bâtiment en cours d'amélioration une barre bleue qui se remplit à mesure que les travaux avancent (au-dessus de sa barre de vie s'il est aussi endommagé). Les bâtisseurs travaillent à une amélioration comme à un chantier : aux côtés de l'équipe, ou sans elle quand elle est occupée ailleurs. La construction et les réparations exigent un ouvrier vivant réellement à portée de travail. Les ouvriers en marche, en fuite, dans le château ou sans chemin ne font pas avancer les travaux ; un chantier inaccessible attend. Les bâtisseurs ordinaires réparent le château une fois à portée, et les ouvriers royaux réparent aussi les bâtiments achevés selon la politique des travaux. Les ouvriers de l'équipe figurent dans les registres, sur l'équipe (touche U), après les bâtisseurs de la guilde : double-cliquez sur l'un d'eux pour voir où il est et ce qu'il fait.

:::caution[Sécurité des résidents]
Lorsqu'un bâtiment est détruit, tous les aventuriers qui s'y reposent sont immédiatement libérés sur la carte. Assurez-vous d'avoir suffisamment de Gardes et de Tours à flèches pour protéger les bâtiments clés.
:::

## Château

Le Château est le cœur de votre colonie :

| Propriété | Valeur |
|-----------|--------|
| HP | 3000 |
| Rayon d'emprise | 10 cases |
| Portée de vision | 30 cases au début, puis 5 |
| Capacité d'hébergement | 3 |

**Si le Château est détruit, la partie est terminée.**

## Niveaux du château

Le château a un niveau. Il fixe le nombre de percepteurs du château et ce qu'il débloque ; il ne limite ni les héros (chaque guilde recrute jusqu'à sa propre capacité) ni les niveaux des bâtiments (tout bâtiment peut être amélioré jusqu'au niveau maximal de son type) :

| Niveau | Percepteurs | Débloque | Pour l'atteindre |
|---|---|---|---|
| 1 Donjon | 1 | — | Départ |
| 2 Château | 2 | Le comptoir commercial, le choix de la voie du château, le sort de reconnaissance | 1200 or ; 4 guildes et boutiques debout, 3 héros en vie, 1500 or d'impôts rapportés |
| 3 Palais royal | 3 | Le pas suivant de la voie | 3000 or ; 8 guildes et boutiques debout, un héros ayant atteint le niveau 8, 1 forteresse rasée |

Sélectionnez le château pour voir les conditions du niveau suivant et où vous en êtes, puis agrandissez-le avec le bouton une fois qu'elles sont remplies. Un niveau n'est jamais perdu si des bâtiments tombent ensuite.

## Sorts royaux

La couronne a deux sorts à elle, payés par le trésor, dans un panneau Sorts royaux à eux (il se déplace, se détache ou se ferme comme les autres). Activez-en un puis cliquez sur la carte : une cible qui ne convient pas est refusée avec la raison et ne coûte rien. Les héros gardent leur libre arbitre ; un sort ne donne d'ordre à personne. Quand la reconnaissance est prête, la carte éclaire sa portée, et Q et W préparent les deux sorts au clavier. Un royaume qui a pris une voie du château possède aussi les sorts propres à cette voie, chacun débloqué par l'un de ses bâtiments (le tableau des voies les énumère) ; E, R et T préparent le troisième au cinquième du panneau. Un sort qui porte sur tout le royaume n'a pas besoin de cible : son bouton, ou sa touche, le lance aussitôt.

| Sort | Débloqué par | Cible | Effet | Coût | De nouveau prêt après |
|---|---|---|---|---|---|
| Soins d'urgence | Un temple terminé | Un point à portée : tous les héros blessés à 3 cases de lui que le château peut voir (pas ceux qui se reposent à l'intérieur) | Chacun récupère aussitôt 60 % de sa vie | 250 or | 3 minutes |
| Reconnaissance | Un château de niveau 2 | Un terrain inconnu à 70 cases du château ou à 30 d'une tour d'archers | Le terrain dans un rayon de 8 cases est révélé | 150 or | 2 minutes |

Auberges, potions et temple restent la façon la moins chère de soigner, et une prime d'exploration la moins chère de cartographier un terrain sans urgence. L'attente suit la vitesse du jeu, s'arrête en pause et est sauvegardée. Un sort lancé se voit sur la carte là où il tombe : une couronne de lumière au-dessus du héros soigné, un fanal et des anneaux de lumière qui s'étendent sur le terrain reconnu. Chaque sort se lance sur un point et agit sur la zone qui l'entoure, que la carte montre sous le pointeur pendant que le sort attend. Un sort se lance à 60 cases du château, ou là où sa propre règle le dit, et à 40 cases de chaque Tour magique royale achevée, un bâtiment que tout royaume peut élever dès le début (240 or) : la carte éclaire cette portée, et la zone sous le pointeur devient rouge hors d'elle.

## Aperçu des bâtiments

### Bâtiments de recrutement

| Bâtiment | Coût | HP | Classe recrutée | Description |
|----------|------|-----|----------------|-------------|
| **Caserne** | 150g | 900 | Guerrier | Combattants de mêlée en première ligne — recommandé de construire en premier |
| **Tour de mage** | 200g | 750 | Mage | Attaques magiques à distance |
| **Cabane du rôdeur** | 150g | 750 | Rôdeur | Attaques à l'arc à distance, forte motivation d'exploration |
| **Poste de garde** | 120g | 1050 | Garde | Patrouille et protège les bâtiments |
| **Guilde des bâtisseurs** | 100g | 600 | Bâtisseur | Répare les bâtiments endommagés |
| **Guilde des voleurs** | 140g | 650 | Voleur | Voleurs cupides et insaisissables ; améliorable jusqu'au Nv. 3 (220g → 340g) |

:::tip[Mécaniques de recrutement]
Chaque bâtiment de recrutement peut héberger jusqu'à **3** aventuriers. Construisez des copies supplémentaires du même bâtiment pour en recruter davantage. Un remplaçant est recruté environ 10 secondes après qu'une place s'est libérée. Le panneau d'une guilde dit combien de ses héros y vivent et quand arrive le prochain, ou qu'elle est complète.
:::

### Bâtiments commerciaux

| Bâtiment | Coût | HP | Niveau max. | Coût d'amélioration | Description |
|----------|------|-----|------------|---------------------|-------------|
| **Marché** | 300g | 600 | 3 | 400g → 600g | Rapporte 30g × son niveau toutes les 72 secondes de temps de jeu |
| **Forge** | 200g | 900 | 3 | 300g → 500g | Les aventuriers achètent armes et armures ici |
| **Bibliothèque** | 250g | 750 | 3 | 400g → 600g | Recherche des compétences qui améliorent les aventuriers. Un héros dont l'attribut principal n'est pas l'intelligence gagne autant d'intelligence à chaque étude |
| **Auberge** | 120g | 600 | 3 | 200g → 350g | Fournit des quartiers de repos supplémentaires |
| **Temple** | 220g | 750 | 3 | 300g → 450g | Soigne les aventuriers blessés à proximité, davantage à chaque niveau. Les héros viennent faire une offrande : 8o pour une bénédiction, un bouclier de 15% de leur santé pendant 120s |
| **Entrepôt** | 260g | 700 | 3 | 350g → 500g | Réduit le coût des nouveaux bâtiments de 5 % par niveau, jusqu'à 30 % |
| **Maison de village** | 100g | 500 | 1 | — | Héberge des villageois ; chacun garde une herbe qui pousse près de sa maison et en sème une autre dès qu'un héros la cueille. Le villageois travaille la terre à la houe pour semer ; l'herbe apparaît comme une pousse tant qu'elle n'a pas grandi, et seule une herbe adulte se cueille. Les héros gardent sur eux les herbes cueillies, jusqu'à 3, et en mâchent une quand ils sont blessés : elle rend 20 PV, la moitié d'une potion. Une fois par jour, au crépuscule ou la nuit (selon l'horloge du jeu, même quand le jour et la nuit ne sont pas affichés), un villageois qui n'a rien d'autre à faire peut se rendre à une Auberge ou un Temple achevé à 100 cases au plus de sa maison, rester environ 12 secondes à la porte et laisser 3 or dans sa caisse, pour une bière à l'auberge ou en offrande au temple ; les percepteurs rapportent cet or au château comme celui de n'importe quelle autre caisse. Les villageois posent aussi des routes : un à la fois, ils relient chaque bâtiment qu'aucune route n'atteint, le plus proche de leur maison d'abord, aux routes près du château, jusqu'à ce que chaque bâtiment ait la sienne. |
| **Comptoir commercial** | 320g | 500 | 1 | — | Autant qu'on veut, chacun plus cher que le précédent, à au moins 45 cases du château : sa caravane va au château et revient, et chaque aller-retour verse 0,6o par case entre le comptoir et le château dans sa caisse. Il exige un château de niveau 2 |
| **Bureau des impôts** | 280g | 650 | 1 | — | Entretient son propre percepteur : il vit ici et y rapporte ce qu'il perçoit. S'il tombe, un autre prend son poste après 60s |

### Bâtiments défensifs

| Bâtiment | Coût | HP | Niveau max. | Coût d'amélioration | Description |
|----------|------|-----|------------|---------------------|-------------|
| **Tour à flèches** | 250g | 150 | 3 | 300g → 500g | Attaque automatiquement les ennemis dans un rayon de 20 cases, 2 de plus par niveau au-dessus du 1 (dégâts 16 + 8 × (Nv − 1)) |
| **Rempart** | 90g | 1400 | 2 | 140g | Pan de rempart : bon marché et très résistant. Les pans et les portes se touchent en rangées, et chaque pan coûte le même prix |
| **Porte** | 160g | 1000 | 2 | 220g | Le passage à travers un rempart : les gens de la couronne le franchissent, les monstres non. Une porte se place dans un mur droit, jamais à un angle. Les gens de la couronne la trouvent d'où qu'ils soient : ils sortent par elle même si elle est de l'autre côté de la ville, et contournent une ville fortifiée qui se trouve sur leur chemin. |
| **Tour magique royale** | 240g | 700 | 1 | — | Porte les sorts royaux de la couronne : ils peuvent être lancés à 40 cases d'elle, comme à 60 cases du château |
| **Taverne** | 160g | 600 | 1 | — | Les héros passent ici leur temps libre : 12o, puis frappent 25% plus fort pendant 60s |
| **Bains** | 140g | 500 | 1 | — | Les héros passent ici leur temps libre : 10o pour 30% de leur santé, et le poison, la lenteur et la faiblesse sont lavés |
| **Arène** | 260g | 900 | 1 | — | Les héros livrent ici des combats pendant leur temps libre : 25o pour 30 d'expérience et 1 de renom pour le royaume. Demande un château de niveau 2 |
| **Institut des sorts** | 320g | 700 | 3 | 480g → 720g | On y recherche les sorts. Un héros de niveau 3 ou plus, de toute classe, vient apprendre chacun de ceux pour lesquels il a l'intelligence et l'or. Deux sorts s'y recherchent au premier niveau, un de plus à chaque niveau suivant. Demande un château de niveau 2 |
| **Tour de givre** | 200g | 600 | 1 | — | Ralentit les monstres à 8 cases ou moins pendant 8s, toutes les 6s. Elle n'en blesse aucun |
| **Fanal** | 150g | 500 | 1 | — | Voit à 30 cases. Un drapeau de défense ou d'alerte à 12 cases ou moins attire davantage les héros. Il ne tire pas |
| **Autel de purification** | 180g | 450 | 1 | — | Lave le poison, la lenteur et la faiblesse des héros à 7 cases ou moins, toutes les 8s. Il ne rend pas de santé |
| **Salle naine** | 320g | 900 | 1 | — | Les nains viennent ici. Désœuvrés, ils descendent dans un donjon que la couronne connaît, creusent un fort près de l'escalier, le meublent et bâtissent des forges ; s'y reposer les soigne. Ce qu'ils forgent s'achète ici ou à n'importe quel nain. Demande un château de niveau 2 |
| **Bosquet druidique** | 280g | 700 | 1 | — | Les druides viennent ici. Désœuvrés, ils plantent des jeunes arbres, des buissons et des fleurs sur le terrain libre autour du bosquet ; un jeune arbre devient un jeune chêne. Demande un château de niveau 2 |

**Remparts et portes**: Les pans de rempart et les portes se touchent, à 9 cases l'un de l'autre sur l'un ou l'autre axe, si bien qu'une rangée ne laisse aucun passage ; tout autre bâtiment garde son écart, et chaque pan coûte le même prix quel que soit leur nombre. Un pan en main, faites glisser sur la carte pour poser une rangée (un clic pose un pan ; chaque pan se place sur la grille des remparts du royaume, si bien qu'ils sont toujours alignés et que des remparts commencés à part se rejoignent) ; les silhouettes montrent la rangée jointe telle qu'elle se tiendra, en rouge au-delà de ce que le trésor permet, avec le prix de la rangée, et l'outil reste en main. Le passage d'une porte, large de trois cases en travers de son rempart, est pour les gens de la couronne : les monstres cherchent leur chemin comme si c'était du mur et doivent abattre un pan pour entrer. Un pan est dessiné comme un mur nu selon les côtés où il est joint, avec un pilier seulement là où le rempart finit, tourne ou en rejoint un autre, et une porte selon le sens de son rempart. Un pan de rempart n'attire aucun garde ; une porte, si. Une porte demandée sur un pan de rempart debout prend sa place : le pan est démoli comme n'importe quel bâtiment, une partie de son prix revenant, et la porte s'élève à son emplacement.

### Bâtiments décoratifs

| Bâtiment | Coût | HP | Description |
|----------|------|-----|-------------|
| **Fontaine** | 80g | 300 | Décoration |
| **Jardin** | 60g | 300 | Décoration |
| **Beffroi** | 70g | 300 | Décoration |
| **Route** | 0g | — | Se peint sur le sol par glisser-déposer ; coût de mouvement 1, identique à la prairie |

## Voies du château

Le bouton d'amélioration du château ouvre le menu du château et arrête le jeu : le niveau suivant avec son prix et ce qu'il apporte, chaque condition avec une image et si le royaume la remplit, et au niveau 2 la voie (au niveau 3 sa spécialité) avec une image sur chaque choix. Choisir montre ce que fait le choix ; **Améliorer** élève le château et prend le choix, **Annuler** ne change rien, et le jeu reprend dans les deux cas. Le château ne s'élève pas sans son choix : l'amélioration attend qu'on en choisisse un. Une fois le château au niveau 2, sélectionnez-le pour choisir la voie du royaume. Le choix est définitif : le premier clic sur une voie redemande, le second la prend, et une voie n'est jamais échangée contre une autre. Une voie change ce à quoi tiennent les héros et ce que coûtent les choses, débloque des bâtiments, des héros, des compétences et une recherche qui lui sont propres et va un pas plus loin au niveau 3 du château. La voie y choisit aussi une spécialité, l'une des quelques-unes qu'elle propose et pour toujours, avec les deux mêmes clics : chacune apporte quelque chose et a son prix, et les lignes ci-dessous disent les deux. **Comparer les voies…** dans le panneau du château ouvre une fenêtre avec toutes les voies côte à côte : son bâtiment avec son coût et ses points de vie, ce que les héros font autrement, son prix, son pas au niveau 3 et si elle peut être prise maintenant ; regarder ne coûte rien, et prendre une voie y demande les mêmes deux clics. La fenêtre reste ouverte pendant que le jeu continue, quoi qu'on sélectionne, et peut être agrandie ou maximisée. Une carte énumère aussi les compétences des héros de la voie (gratuites, avec le niveau, l'attente entre deux lancements et ce que fait chacune), les bâtiments où les héros dépensent leur propre or, ainsi que ses recherches et ses sorts royaux avec leur prix pour le trésor et ce que fait chacun.

Les bâtiments d'une voie ne se bâtissent que sur cette voie, autant que le trésor en paie : comme tout autre bâtiment, chacun coûte la moitié de son prix de base en plus pour chaque bâtiment du même type déjà debout ; la liste des bâtiments d'un niveau ne les cache pas. Un garde invoqué n'est pas un héros : il ne prend pas de place de recrutement, n'ouvre aucun coffre et ses victimes ne paient personne ; il tombe en poussière quand son temps est écoulé, que son Ossuaire (ou le Nécromancien qui l'a relevé) tombe ou que le trésor ne peut pas payer. Le limier d'un Gardien des bêtes est son compagnon et n'est pas un héros non plus : il ne coûte rien au trésor et reste tant que son gardien vit, lequel en appelle un autre quelque temps après la chute du premier. Un trésor qui ne peut pas payer le prochain entretien des gardes le dit un paiement à l'avance, dans la chronique et la vue d'ensemble du royaume.

<!-- castle-paths-content:begin (written by tools/path_docs.py from the game's data; do not edit) -->
- **Gardien** — Un mur vaut mieux qu'une fanfaronnade. Le Bastion vend des potions moins cher et protège les défenseurs proches. Les héros restent plus près de la ville et privilégient les primes de défense. *Héros*: Rôdent 20 % plus près de la ville et privilégient les primes de défense 30 % davantage. *Prix*: Les expéditions mettent plus de temps à se rassembler, et les primes lointaines exigent davantage d'or. *Château au niveau 3*: Le château et les tours à flèches subissent 25 % de dégâts en moins. *Spécialités (une seule, château au niveau 3)*: **Miséricorde** — Apporte : Soins des auberges et du temple +30% · Guérison des héros au repos +25%. Prix : Prix des boutiques +15%. **Ligne de défense** — Apporte : Dégâts subis par le château -25% → -40% · Dégâts subis par les tours à flèches -25% → -40% · Priorité des primes de défense +30% → +60%. Prix : Portée d'exploration des héros -20% → -35% · Intérêt pour les primes de chasse -20%.
- **Contrées sauvages** — Les murs fabriquent des genoux mous. Bâti dans les broussailles, le Camp sauvage vend des potions et offre un repos de campagne. Les héros s'aventurent plus loin et privilégient les primes d'exploration. *Héros*: S'aventurent 25 % plus loin et privilégient les primes d'exploration 30 % davantage. *Prix*: Les auberges et le temple de la ville soignent plus lentement, et les boutiques coûtent 10 % plus cher. *Château au niveau 3*: Les héros s'aventurent 50 % plus loin du château. *Spécialités (une seule, château au niveau 3)*: **Pistes lointaines** — Apporte : Portée d'exploration des héros +50% → +90% · Priorité des primes d'exploration +30% → +60%. Prix : Soins des auberges et du temple -30% → -45%. **Feu de camp** — Apporte : Guérison des héros au repos +25% · Prix des boutiques +10% → 0%. Prix : Portée d'exploration des héros +50% → +25%. **La Meute** — Apporte : PV du compagnon +40%. Prix : Délai de rappel du compagnon +50%.
- **Mort-vivant** — Les vivants marchandent ; les morts pointent à l'heure. L'Ossuaire entretient jusqu'à trois gardes squelettes qui patrouillent et combattent alentour pendant un temps. *Héros*: Inchangé. Les gardes squelettes ne sont pas des héros : ni solde, ni primes, ni place de guilde. *Prix*: Chaque garde coûte un entretien au trésor et tombe en poussière s'il n'est pas payé ; les héros vivants récupèrent plus lentement au repos. *Château au niveau 3*: Jusqu'à 5 gardes, chacun durant 50 % plus longtemps. *Spécialités (une seule, château au niveau 3)*: **L'Ost des morts** — Apporte : Gardes par ossuaire 5 → 7. Prix : Guérison des héros au repos -25% → -40%. **La longue veille** — Apporte : Durée des gardes invoqués +50% → +150%. Prix : Part du trésor sur les impôts -10%.
- **Ordre** — La vertu est un registre en équilibre. La part du trésor sur les impôts augmente de 15 %, le Poste de péage perçoit un droit sur les bâtiments voisins, et prévôts comme gardes des routes maintiennent l'ordre. *Héros*: Privilégient les primes de défense 20 % davantage et les primes d'exploration 20 % moins. *Prix*: Les héros tiennent moins aux primes d'exploration. *Château au niveau 3*: La part du trésor sur les impôts monte à +25 %. *Spécialités (une seule, château au niveau 3)*: **Le Grand Livre** — Apporte : Part du trésor sur les impôts +25% → +40%. Prix : Prix des boutiques +10%. **Le Guet** — Apporte : Priorité des primes de défense +20% → +50% · Dégâts subis par le château -15% · Dégâts subis par les tours à flèches -15%. Prix : Priorité des primes d'exploration -20% → -40%.
- **Bravoure** — Le sang achète ce que les prières n'ont jamais obtenu. Les héros privilégient les primes de chasse, les expéditions se rassemblent plus vite, les héros paient pour s'exercer à la Halle de guerre lors de leurs soirées libres, et l'Intendance vend des potions. *Héros*: Privilégient les primes de chasse 30 % davantage ; les expéditions attendent 25 % moins longtemps pour se rassembler. *Prix*: La part du trésor sur les impôts diminue de 10 %. *Château au niveau 3*: Les héros privilégient les primes de chasse 50 % davantage. *Spécialités (une seule, château au niveau 3)*: **Gloire** — Apporte : Intérêt pour les primes de chasse +50% → +80% · Coût des primes lointaines -20%. Prix : Part du trésor sur les impôts -10% → -20%. **L'Avant-garde** — Apporte : Temps de rassemblement des expéditions -25% → -50% · Guérison des héros au repos +20%. Prix : Priorité des primes de défense -20%.
- **Arcanes** — Pourquoi saigner quand la foudre obéit ? Les sorts royaux se rechargent 25 % plus vite, la Flèche frappe les monstres proches, et lames-sorts comme adeptes combattent par la lumière. *Héros*: Inchangé. *Prix*: Le château et les tours à flèches subissent 15 % de dégâts supplémentaires. *Château au niveau 3*: Les sorts royaux se rechargent 40 % plus vite. *Spécialités (une seule, château au niveau 3)*: **Le Conclave** — Apporte : Temps de recharge des sorts royaux -40% → -55%. Prix : Part du trésor sur les impôts -10%. **Les Protections** — Apporte : Dégâts subis par le château +15% → -5% · Dégâts subis par les tours à flèches +15% → -5%. Prix : Temps de recharge des sorts royaux -40% → -30%.
- **Commerce** — L'or court plus vite que l'acier. Les caravanes rapportent 25 % de plus par aller-retour, les boutiques coûtent 10 % moins cher, et les Contrats de fret du Dépôt caravanier accroissent encore les profits. Escorteurs et caravaniers tiennent les routes. *Héros*: Inchangé. *Prix*: Les primes lointaines exigent davantage d'or. *Château au niveau 3*: Les caravanes rapportent 50 % de plus par aller-retour. *Spécialités (une seule, château au niveau 3)*: **Les Caravanes** — Apporte : Revenu d'un aller-retour de caravane +50% → +80%. Prix : Prix des boutiques -10% → 0%. **Le Bazar** — Apporte : Prix des boutiques -10% → -20% · Part du trésor sur les impôts +10%. Prix : Revenu d'un aller-retour de caravane +50% → +30%.
- **Tyrannie** — La peur revient moins cher que le consentement. La part du trésor sur les impôts augmente de 25 %, le Bureau des levées saisit les caisses voisines sans percepteur, et inquisiteurs comme exécuteurs tiennent la ville en silence. *Héros*: Inchangé. *Prix*: Les héros récupèrent 15 % plus lentement au repos, et les boutiques coûtent 10 % plus cher. Édits et caisses saisies nourrissent le ressentiment : poussez un héros trop loin et il quittera le royaume. *Château au niveau 3*: La part du trésor sur les impôts monte à +40 %. *Spécialités (une seule, château au niveau 3)*: **Extorsion** — Apporte : Part du trésor sur les impôts +40% → +60%. Prix : Guérison des héros au repos -15% → -30%. **Main de fer** — Apporte : Priorité des primes de défense +30% · Dégâts subis par le château -15% · Dégâts subis par les tours à flèches -15%. Prix : Part du trésor sur les impôts +40% → +30%.

Le contenu propre à une voie : ses bâtiments ne se construisent que sur cette voie, chacun recrute une classe de héros qui lui est propre, dotée d'une compétence active, et sa recherche s'achète dans ces bâtiments. Chaque héros d'une voie lance sa compétence dès le niveau 1 : à moitié de sa force jusqu'au niveau 3, aux trois quarts dès le niveau 4 et à pleine force dès le niveau 7.

| Voie | Ses bâtiments | Leurs compétences | Sa recherche | Sorts royaux |
|---|---|---|---|---|
| **Gardien** | Bastion : 380 or, 1400 PV. Vend les potions à 80 % du tarif ordinaire. Les héros défendant la ville dans un rayon de 10 cases ne subissent que 80 % des dégâts. · Recrute des Chevalier au bouclier (max 3)<br>Sanctuaire : 320 or, 800 PV. Soigne les héros blessés à 9 cases ou moins de 8% de leur santé toutes les 10s · Recrute des Hospitalier (max 3) | Chevalier au bouclier — Bouclier du serment, Serment du remplaçant, À la rescousse<br>Hospitalier — Prière de guérison | Pavois — Chevalier au bouclier : +4 de DÉF.<br>Frappe du bouclier — Chevalier au bouclier : +3 ATQ.<br>Tissage protecteur — Chevalier au bouclier : Bouclier du serment +20 % (plafonné à 50 % des PV du lanceur) ; même durée, non cumulable.<br>Exercice du rempart — L'aura de bouclier du Bastion porte 5 cases plus loin.<br>Chirurgie de campagne — Sanctuaire et Prière de guérison soignent 50 % de plus.<br>Serment du soigneur — Hospitalier : +3 de DÉF.<br>Discipline curative — Hospitalier : soins personnels +20 % ; soins collectifs inchangés.<br>Armure du soigneur — Hospitalier : +2 DÉF. | Main de miséricorde (400 or) [Sanctuaire] — Activez-le puis cliquez sur un terrain déjà vu : chaque héros blessé à 5 cases ou moins récupère 35 % de sa santé.<br>Garde protectrice (350 or) [Bastion] — Sélectionnez, puis cliquez sur un terrain exploré : pendant 30 secondes, les héros dans un rayon de 5 cases subissent 40 % de dégâts en moins. |
| **Contrées sauvages** | Camp sauvage : 260 or, 600 PV. Vend des potions et permet aux héros de se reposer hors de la ville. · Recrute des Éclaireur (max 3)<br>Pavillon des bêtes : 280 or, 700 PV. Recrute des Gardien des bêtes (max 3) | Éclaireur — Marque du chasseur<br>Gardien des bêtes — Frappe du faucon, Pistage, Compagnon animal, Couverture du compagnon, Soins aux herbes | Vol juste — Éclaireur : +4 d'ATQ.<br>Science des pistes — Les héros explorent 15 % plus loin du château.<br>Remèdes d'herboriste — Les auberges et le temple soignent de nouveau à pleine vitesse.<br>Peaux de bête — Gardien des bêtes : +3 de DÉF.<br>Dressage de meute — Les chiens, ours et faucons vivants du Gardien des bêtes gagnent +2 ATQ tant que leur maître vit. Aucun changement de nombre ni d'entretien.<br>Garde bestiale — Gardien des bêtes : +3 DÉF. | Œil de la forêt (200 or) [Camp sauvage] — Sélectionnez, puis cliquez à 100 cases ou moins du château ou à 60 cases d'un camp sauvage : révèle 10 cases et maintient une vision nette pendant 80 secondes, monstres compris.<br>Barrière de ronces (300 or) [Pavillon des bêtes] — Sélectionnez, puis cliquez sur un terrain exploré : pendant 40 secondes, les monstres dans un rayon de 5 cases se déplacent à moitié vitesse. |
| **Mort-vivant** | Ossuaire : 350 or, 900 PV. Lève un garde squelette toutes les 60 s (max 3). Entretien : 6 or par garde toutes les 20 s. · Recrute des Chevalier des tombes (max 3)<br>Crypte : 300 or, 750 PV. Recrute des Nécromancien (max 3) | Chevalier des tombes — Armure d'os<br>Nécromancien — Sceau de flétrissure, Garde d'os, Dette d'âme | Harnois sans mort — Chevalier des tombes : +4 de DÉF.<br>Pacte des tombes — L'entretien des gardes invoqués est réduit de moitié.<br>Lien de moelle — Chaque Ossuaire peut entretenir 1 garde supplémentaire.<br>Grimoires interdits — Nécromancien : +5 d'ATQ. | Appel des morts (300 or) [Ossuaire] — Sélectionnez, puis cliquez sur votre Ossuaire : lève 2 gardes supplémentaires au-delà de sa limite habituelle pendant 120 secondes. L'entretien ordinaire s'applique toujours. Ciblez un point : affecte toutes les unités dans un rayon de 3 cases.<br>Voile des limbes (300 or) [Crypte] — Sélectionnez, puis cliquez sur un terrain exploré : chaque héros et garde invoqué dans un rayon de 5 cases reçoit un bouclier égal à 30 % de ses PV max pendant 24 secondes.<br>Pacte de mort (150 or) [Crypte] — Sélectionnez, puis cliquez sur un héros visible : pendant 120 secondes, un coup fatal le laisse debout avec 30 % de ses PV, une seule fois. Le trésor paie alors un supplément de 300 or ; si la couronne ne peut payer, le héros tombe. Ciblez un point : affecte toutes les unités dans un rayon de 3 cases. |
| **Ordre** | Prévôté : 320 or, 950 PV. Recrute des Prévôt (max 3)<br>Poste de péage : 260 or, 600 PV. Perçoit dans sa caisse un péage de 3 or pour chaque bâtiment dans un rayon de 14 cases toutes les 60 s. · Les percepteurs déposent ici les impôts recueillis au lieu de les rapporter au château. · Recrute des Garde des routes (max 3) | Prévôt — Bouclage, Ordre de rassemblement, Ronde d'alarme<br>Garde des routes — Garde du convoi | Rôles d'impôt — Les caisses des bâtiments contiennent 50 % d'or en plus.<br>Patrouilles des routes — Les percepteurs transportent 50 % d'or en plus par trajet.<br>Ordres permanents — Prévôt : +3 d'ATQ.<br>Exercice d'arbalète — Garde des routes : +4 d'ATQ. | Sceau protecteur (300 or) [Prévôté] — Sélectionnez, puis cliquez sur l'un de vos bâtiments : pendant 40 secondes, il subit 60 % de dégâts en moins face aux attaques des monstres. Ciblez un point : affecte toutes les unités dans un rayon de 3 cases.<br>Filet de guet (250 or) [Poste de péage] — Sélectionnez, puis cliquez à 80 cases ou moins du château ou à 40 cases d'un poste de péage : révèle et surveille 8 cases pendant 60 secondes, tandis que les monstres dans un rayon de 5 cases subissent 25 % de dégâts supplémentaires. |
| **Bravoure** | Halle de guerre : 340 or, 1000 PV. Les héros peuvent s'y exercer pendant leurs temps morts : 20 or pour 40 XP. · Recrute des Juré de guerre (max 3)<br>Intendance : 280 or, 700 PV. Vend des potions · Vend du matériel d'assaut pour 60o : les 20 prochains coups d'un héros contre le mur d'un bastion frappent 2 fois plus fort · Recrute des Porte-bannière (max 3) | Juré de guerre — Coup fendant, À l'assaut des murs, Frénésie sanglante<br>Porte-bannière — Rugissement inflexible | Exercices de guerre — Les héros gagnent 20 % d'XP en plus par ennemi tué.<br>Salle des trophées — Les ennemis abattus laissent 15 % d'or en plus.<br>Serment de sang — Juré de guerre : +5 d'ATQ.<br>Garde de la bannière — Porte-bannière : +3 de DÉF.<br>Ravitaillement de siège — Porte-bannières ravitaillés : +25 % de dégâts aux murs des places fortes ; chaque coup consomme toujours 1 ravitaillement d'assaut. | Bénédiction du seigneur de guerre (350 or) [Halle de guerre] — Sélectionnez, puis cliquez sur un terrain exploré : pendant 30 secondes, les héros dans un rayon de 5 cases infligent 30 % de dégâts supplémentaires.<br>Marque de siège (300 or) [Intendance] — Sélectionnez, puis cliquez sur une forteresse ennemie découverte : pendant 40 secondes, les héros lui infligent 50 % de dégâts supplémentaires. Ciblez un point : affecte toutes les unités dans un rayon de 3 cases. |
| **Arcanes** | Académie : 360 or, 850 PV. Recrute des Lame-sort (max 3)<br>Flèche : 300 or, 650 PV. Frappe toutes les 8s le monstre le plus proche à 9 cases ou moins pour 14 · Conduit le Sceau du tonnerre tant qu'elle est reliée (à 45 cases ou moins du château ou d'une flèche reliée). Chaque flèche reliée au-delà de la première renchérit le sceau de 15 %. · Recrute des Adepte (max 3) | Lame-sort — Lumière déchirante, Pas de phase, Riposte runique<br>Adepte — Garde runique | Harmonisation tellurique — Les sorts royaux coûtent 20 % d'or en moins.<br>Lien runique — Les compétences actives des héros se rechargent 15 % plus vite.<br>Tranchant runique — Lame-sort : +4 d'ATQ.<br>Cristal de concentration — Adepte : +5 d'ATQ. | Carte des étoiles (300 or) [Académie] — Sélectionnez, puis cliquez n'importe où sur la carte, exploré ou non : révèle tout le terrain dans un rayon de 12 cases.<br>Sceau du tonnerre (350 or) [Flèche] — Sélectionnez, puis cliquez sur un terrain exploré à 30 cases ou moins d'une Flèche : chaque monstre dans un rayon de 3 cases perd 30 % de ses PV max (10 % pour les boss nommés), jusqu'à 200. Ne porte jamais le coup de grâce ; l'acier termine le travail.<br>Voile arcanique (200 or) [Académie] — Sélectionnez, puis cliquez sur un héros visible : lui accorde un bouclier égal à 50 % de ses PV max pendant 30 secondes. Ciblez un point : affecte toutes les unités dans un rayon de 3 cases. |
| **Commerce** | Guilde marchande : 360 or, 900 PV. Recrute des Escorteur (max 3)<br>Dépôt caravanier : 280 or, 750 PV. Permet de rechercher les Contrats de fret : augmente de 20 % le revenu des allers-retours de caravanes. · Les caravanes déchargent ici lorsque le dépôt est plus proche de leur Comptoir commercial que le château, payant par case parcourue dans cette caisse. · Vend des potions · Recrute des Caravanier (max 3) | Escorteur — Garde des marchandises, Marche forcée, Service d'escorte<br>Caravanier — Marque de route | Chartes de commerce — Les allers-retours de caravanes rapportent 20 % d'or en plus.<br>Achats en gros — Les bâtiments coûtent 10 % d'or en moins.<br>Acier à gages — Escorteur : +3 de DÉF.<br>Endurci par la route — Caravanier : +3 de DÉF.<br>Contrats de fret — Les allers-retours de caravanes rapportent 20 % d'or supplémentaires. | Pacte d'or (200 or) [Guilde marchande] — Lancement instantané, sans cible : pendant 60 secondes, vos percepteurs, caravanes et l'équipe de la couronne subissent 75 % de dégâts en moins face aux monstres.<br>Transfert d'urgence (150 or) [Dépôt caravanier] — Lancement instantané, sans cible : chaque percepteur en route téléporte l'or qu'il porte droit au trésor et reprend sa tournée. Même tarif, si maigre que soit la bourse. |
| **Tyrannie** | Tribunal : 360 or, 1000 PV. Recrute des Inquisiteur (max 3)<br>Bureau des levées : 300 or, 800 PV. Saisit les caisses des bâtiments dans un rayon de 12 cases toutes les 60 s et envoie 85 % directement au trésor. · Recrute des Exécuteur (max 3) | Inquisiteur — Marque d'effroi, Serment de fer<br>Exécuteur — Verdict des chaînes | Levée de fer — Le Bureau des levées conserve 100 % de chaque pièce saisie.<br>Règne de la peur — Le château et les tours à flèches subissent 15 % de dégâts en moins.<br>Édit de zèle — Inquisiteur : +4 d'ATQ.<br>Lourde maille — Exécuteur : +4 de DÉF. | Édit du tyran (300 or) [Tribunal] — Lancement instantané, sans cible : pendant 40 secondes, le château et tous vos bâtiments subissent 40 % de dégâts en moins face aux monstres. Les héros au repos ne guérissent qu'à 50 % de leur rythme : sous l'édit, personne ne se repose.<br>Levée de guerre (100 or) [Bureau des levées] — Lancement instantané, sans cible : saisit chaque pièce des caisses de vos bâtiments et l'envoie droit au trésor. Pendant les 120 secondes suivantes, la part de la couronne sur les dépenses et le butin des héros tombe à 50 % de la normale.<br>Marque du silence (250 or) [Tribunal] — Sélectionnez, puis cliquez sur un terrain exploré : pendant 30 secondes, les monstres dans un rayon de 2 cases infligent 50 % de dégâts en moins, et les boss nommés ne peuvent lancer aucune compétence (les boss secouent la marque plus vite). |
<!-- castle-paths-content:end -->

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Embellir la ville

Seize décorations coûtent chacune 10, 25 ou 50 or à prix fixe. Huit styles de route sont gratuits. Déplacer, tourner et recolorer ne coûtent rien ; retirer rembourse la moitié du prix payé, arrondie à l'entier inférieur par objet.

Pure décoration : aucun service, collision, revenu ou bonus de combat. Déplacement et rotation gratuits. Chaque décoration voit tout de même un peu autour d'elle selon sa taille (3 cases pour une petite, 4 pour une moyenne, 5 pour une grande) : les monstres proches apparaissent sur la carte et le brouillard se lève comme autour d'un bâtiment. Dans la liste, le prix est affiché à côté de chaque nom.

Fontaines, jardins et beffrois figurent avec leur icône et leur prix dans Embellir la ville → Décorations. Leur sélection suit le placement habituel des bâtiments et conserve leurs effets, leur prix et leurs conditions de déblocage. La route standard se trouve dans Routes gratuites.

Choisissez une décoration pour la placer, ou glissez puis relâchez pour peindre des routes. Utilisez Sélectionner → Déplacer pour repositionner un objet. R pivote, Échap annule, Suppr retire la décoration sélectionnée, et Ctrl+Z / Ctrl+Y annulent ou rétablissent les styles de route sans effacer les nouvelles routes. L'éditeur de cartes partage ces outils ; les décorations placées dans l'éditeur ne sont pas remboursées.

Les styles de route gratuits conservent la vitesse normale. Glissez puis relâchez pour peindre ; effacer un style laisse la route intacte. Le revêtement épouse les pentes et le relief.

Un losange vert indique une entrée reliée au château par la route. En jaune, elle est accessible à pied. Un tronçon continu devient vert si la route rejoint le château.

↺ 6 derniers types construits · ★ 6 types les plus demandés de la partie

| Décorations | Or |
| --- | --- |
| Kiosque de jardin (2×2) | 25 |
| Pavillon panoramique (3×3) | 50 |
| Monument (2×2) | 25 |
| Bannière de guilde (1×1) | 10 |
| Kiosque d’affichage (2×2) | 25 |
| Bancs (2×1) | 25 |
| Pergola (2×2) | 25 |
| Massif de haies (2×2) | 25 |
| Puits décoratif (1×1) | 10 |
| Petit sanctuaire (1×1) | 10 |
| Arche festive (3×1) | 50 |
| Pots de fleurs (1×1) | 10 |
| Charrette de récolte (2×1) | 25 |
| Sphère armillaire en laiton (2×2) | 25 |
| Poteau à lanterne (1×1) | 10 |
| Pigeonnier (1×1) | 10 |

Routes gratuites: Terre battue, Gravier, Pavés, Dalles, Briques rouges, Pavés clairs, Pierres dans l’herbe, Promenade en bois.
<!-- town-beautification:end -->

**Alchimiste · Guilde des alchimistes** — 230 Or, HP 750, Lv.2 → 320, Lv.3 → 480. Portée de 8 cases. Retire en priorité uniquement le poison des alliés. Le poison couvre un rayon de 2, jusqu’à 8 ennemis pendant 5s à 4 PV/s. Jusqu’à 6 fioles, 30 pièces chacune au marché ou à la guilde. Poison limité sur les boss ; sans réserve, lance des aiguilles.

## À lire ensuite

- [Quand les recettes arrivent-elles au trésor ?](equipment.md)
- [Où acheter une recherche ?](../systems/research.md)
- [Pourquoi la cible est-elle inaccessible ?](../systems/maps.md)
- [Wayward Crown](../index.md)
