---
title: "Développement de plugins"
description: "Pourquoi les changements restent-ils invisibles ?"
---

## Pourquoi les changements restent-ils invisibles ?

Les changements de contenu prennent effet à la prochaine partie. La partie en cours garde ce qu'elle a chargé. Validez le projet et ses dépendances, puis commencez une nouvelle partie.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Tutoriel du créateur](creator-tutorial.md)  ·  [Localisation](i18n.md)  ·  [Éditeur de cartes et de campagnes](editors.md)

</nav>

**Projets locaux** → **Valider le contenu** → **Tester**

## Créer et tester

Ouvrez **Création et Workshop Steam** depuis le menu principal, le gestionnaire de cartes ou le gestionnaire de plugins. Le [Tutoriel du créateur](creator-tutorial.md) passe chaque modèle en revue. Vous pouvez créer, valider, tester, importer et exporter vos propres projets sans Steam.

### Projets

- **Projets locaux** montre la dernière validation de chaque projet et si ce jeu peut le charger. Sélectionnez-en un pour voir sa licence, ses versions de jeu, ce qu'il requiert et son dossier.
- **Importer du contenu** prend un ZIP, un fichier de carte ou un dossier de projet. Vous pouvez aussi en déposer un dans la fenêtre.
- **Exporter…** enregistre un ZIP ou un dossier. **Ouvrir le dossier** montre les fichiers d'un projet.
- Si un nom est déjà pris dans le dossier choisi, le nouveau devient nom-2, nom-3, etc. Vous ne pouvez pas choisir le dossier où Steam télécharge ses contenus.
- Appuyez sur Entrée sur un projet local pour ouvrir son éditeur.
- Enregistrez d'abord dans l'éditeur. La validation, l'export, le test et la publication attendent tant qu'il y a des changements non enregistrés.

### Validation et test

- Une carte peut avoir jusqu'à 64 forteresses, 256 coffres et 32 boss placés.
- Si les héros ne peuvent pas aller à pied du château à une forteresse, un coffre ou un boss placé, vous recevez un avertissement. C'est une erreur si la victoire en dépend.
- Les chemins de fichiers, les limites de fichiers, les listes et les boucles de déclencheurs sont vérifiés aussi.
- Double-cliquez sur un problème pour ouvrir la case ou la définition concernée.
- Un test commence par la liste des plugins dans l'ordre de chargement, avec ce que chacun a ajouté ou remplacé, et ceux qui ont été ignorés et pourquoi.
- Pendant le test, son rapport note le temps de tick, la mémoire et l'atlas de sprites : correct, à surveiller ou trop lourd. Il dit aussi quoi faire.

### L'éditeur de plugins

- **Dupliquer** copie une définition sous un nouvel ID.
- Vous ne pouvez pas supprimer une définition tant qu'une autre l'utilise.
- Les classes, les ennemis, les bâtiments, les forteresses et les recherches ont un formulaire de propriétés : plages de statistiques et progression, or laissé, prix, classe recrutée par un bâtiment, ennemis envoyés par une forteresse et ce qu'une recherche améliore. Un ID inconnu est aussitôt signalé.
- Les phases d'un boss sont un tableau : les PV auxquels chacune commence, et ses compétences. Le nombre, la limite et le délai d'annonce d'une compétence ont leurs propres champs.
- Le travail non enregistré est gardé en brouillon. Après un plantage, ouvrez de nouveau le projet pour le restaurer.

Dans l'onglet **Ressources** :

- Déposez des fichiers pour les importer. La zone visible de chaque image est comparée aux limites de taille et de mémoire, et vous pouvez voir l'image comme terrain ou comme icône.
- Chaque fichier a une ligne pour sa source et son crédit, et une liste des définitions qui l'utilisent. Vous pouvez changer cette liste.
- Renommer un fichier met à jour tout ce qui l'utilise. Un fichier utilisé ne peut pas être retiré.
- Si un champ nomme un fichier absent, vous pouvez lui en indiquer un autre.

### Copies

- Un dossier ou un ZIP importé, ou une copie faite avec **Créer une copie locale modifiable**, reçoit son propre ID de projet. La copie garde l'auteur, la source et la licence, et ne reçoit aucune mise à jour de l'élément Workshop d'origine.
- L'original de Steam reste en lecture seule.
- Une licence vide veut dire que vous n'avez pas l'autorisation de le partager.
- Quand vous publiez une copie, la relecture montre le projet d'origine, sa version, son auteur, sa page et ses conditions. Pour envoyer, confirmez que vous gardez l'attribution et respectez les conditions. S'il n'y a pas de licence, confirmez que vous avez l'autorisation de l'auteur.
- Les détails d'une copie disent si un original auquel vous êtes abonné a été mis à jour.

### Publier

Publier demande Steam et une édition du jeu avec le Workshop.

1. Publiez d'abord les plugins requis.
2. À l'étape de la page, écrivez le titre et le texte. Vous pouvez écrire une page par langue. Les joueurs qui utilisent une autre langue voient la page par défaut.
3. Ajoutez une image d'aperçu de moins de 1 Mio. Vous pouvez en créer une depuis le projet ou en recadrer une en carré.
4. Ajoutez jusqu'à huit autres captures si vous voulez. Vous pouvez changer leur ordre et mettre une légende en bas.
5. Choisissez des étiquettes en plus du type du projet : Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. À l'étape des dépendances, confirmez les ID des éléments des plugins requis. Ils doivent appartenir à la même application.
7. À l'étape de relecture, regardez les fichiers ajoutés, modifiés et retirés depuis la dernière publication.
8. Cliquez sur **Soumettre la publication**. Ce que vous avez relu est envoyé tel quel.
9. Abonnez-vous à votre élément et vérifiez qu'il se charge. La publication ne teste pas cela.

- Retour et Suivant (Alt+Gauche, Alt+Droite) passent d'une étape à l'autre. Un problème vous mène à son étape et entoure le champ.
- L'envoi continue si vous fermez la fenêtre. Vous ne pouvez l'annuler que pendant sa préparation.
- Un envoi est abandonné après cinq minutes sans progrès.
- Une tâche ratée dit ce qui n'a pas marché et quoi faire, avec un code comme WS-PERM-R15. Si le contenu est trop gros ou votre quota dépassé, elle liste les limites de Steam.
- Si le résultat est inconnu, cliquez sur **Vérifier sur Steam** avant de réessayer.

Pour mettre à jour un élément :

- Sélectionnez-le dans **Mes publications**. Vous voyez quels champs de la page, fichiers et éléments requis changeraient.
- Vous pouvez mettre à jour seulement la page, les aperçus et les dépendances, sans renvoyer le contenu.
- **Importer la page depuis Steam…** compare la page de Steam à votre brouillon. Cochez les champs que vous voulez prendre.

### Éléments abonnés

- Sélectionnez un élément dans **Parcourir le Workshop** pour voir sa description et ses éléments requis. Une fois installé, vous voyez aussi si ce jeu peut le lancer et ce qu'il peut changer.
- Un élément est utilisé une fois que Steam l'a installé et qu'il passe une vérification. Ce jeu doit pouvoir le lire, et chaque projet qu'il requiert doit être installé dans une version acceptée, sans boucle.
- Si deux éléments ont le même projet, votre propre plugin passe d'abord, puis l'élément le plus ancien.
- Pendant que Steam met un élément à jour, la version installée continue de servir.
- **Abonnements** montre l'état de chaque élément : en attente de Steam, en téléchargement, en attente de vérification, disponible, sans un élément requis, ou en échec avec la raison.
- Si un téléchargement échoue, par exemple sur un disque plein, corrigez la cause et appuyez sur **Relancer le téléchargement**.
- **Ouvrir la page de l'élément** montre un élément qui ne peut pas être utilisé.
- Sans Steam, les éléments abonnés ne sont pas chargés.
- La démo et le jeu complet sont deux applications. Chacune a ses propres éléments, brouillons et profils de contenu, et chaque compte Steam aussi.

### Sauvegardes et contenu modifié

- Avant de charger une sauvegarde, le jeu vérifie le contenu avec lequel elle a été faite. Il liste chaque projet mis à jour, désactivé, désabonné ou inutilisable, et tout autre contenu activé depuis. Si vous acceptez, la sauvegarde se charge depuis la copie conservée.
- Si elle ne peut pas se charger, le jeu dit pourquoi : aucune copie utilisable, une mise à jour du jeu, un autre compte ou une autre application Steam, ou Steam n'est pas lancé. Le fichier de sauvegarde et la partie en cours ne changent pas.
- **Contenu conservé…**, dans **Abonnements**, liste les copies et les sauvegardes qui en ont besoin. Retirez-y celles qui ne vous servent plus. Si une sauvegarde a besoin d'une copie, le jeu demande d'abord confirmation. Vous ne pouvez pas retirer la copie que la partie en cours utilise.

## Exemples

L'éditeur de plugins écrit les fichiers d'un plugin pour vous. **Avancé** montre chaque définition sous forme de texte. Voici un slime avec plus de PV, basé sur celui du jeu :

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Cette compétence frappe tout ce qui est à 5 cases ou moins :

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Ce boss nommé utilise ce slime, et commence à lancer la compétence à la moitié de ses PV :

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Pour utiliser le boss sur une carte, placez-le comme rencontre nommée et réglez la victoire sur *Vaincre un boss nommé*. Dans **Dépendances**, ajoutez l'ID de projet du plugin et une plage de versions comme `>=1.0.0, <2.0.0`.

## Définitions et dépendances

- Un plugin peut ajouter des classes, des ennemis, des bâtiments, des forteresses, des compétences, des recherches, des événements, des boss nommés, des ressources et des langues.
- Une nouvelle définition a son propre ID, `namespace:name`, et se base sur un des modèles de comportement du jeu.
- Une définition qui garde un ID intégré remplace celle du jeu. Les fichiers du jeu ne changent jamais.
- Une apparence change l'aspect d'une unité, d'un bâtiment ou d'un terrain, et aucun de ses nombres.

Pour changer seulement quelques nombres d'une classe de héros, d'un monstre ou d'un boss nommé du jeu ou d'un plugin requis, gardez son ID et ajoutez `"adjust": true` : `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Vous pouvez changer les statistiques et leurs plages, les penchants, les récompenses et les résistances. Le nom, les images, les compétences et les nombres que vous n'écrivez pas restent les mêmes.
- Les ajustements de plusieurs plugins s'appliquent dans l'ordre de chargement.
- Le projet doit déclarer la capacité overrides.

Le contenu se charge dans l'ordre que demandent ses dépendances. Si une dépendance manque, est en conflit ou forme une boucle, le contenu ne se charge pas. Les anciens projets gardent leur format et leur ordre.

**Profils de contenu** règle ce que charge la prochaine partie :

- La liste montre les plugins choisis dans l'ordre de chargement, avec la version installée, celle en cours d'utilisation et celle choisie pour la suite.
- **Monter** et **Descendre** changent l'ordre là où les dépendances le permettent. L'ordre est gardé pour le même compte Steam et la même application.
- Avant d'appliquer, il liste ce qui s'active ou se désactive, et quelles cartes, campagnes, plugins et sauvegardes utilisent un plugin que vous désactivez.
- Double-cliquez sur un problème pour trouver son plugin. Une carte ou une campagne peut proposer les plugins dont elle a besoin.
- Si un élément abonné n'est pas proposé, la raison est indiquée. Par exemple, c'est une copie d'un de vos propres plugins.

## Ressources et limites

| Quoi | Ressources et limites |
|---|---|
| Compétences | attaque, soin, bouclier, état, invocation |
| Arbre de compétences d'une classe | autant de compétences passives que vous voulez, plusieurs au même niveau si vous voulez |
| Compétences actives d'une classe | une première, et jusqu'à 12 autres dans le même arbre |
| Compétences propres d'un monstre | jusqu'à 4 qu'il lance, et une compétence d'état que ses coups laissent sur un héros |
| Effet d'un bâtiment | une compétence d'attaque, de soin, de bouclier ou d'état, lancée toutes les 2 secondes à 12 minutes dès le niveau 1–3 du bâtiment |
| Recherche | change une statistique |
| Voies du château | des bâtiments, des effets, ce qu'elle ajoute au niveau 3 du château, et aucune spécialité ou deux et plus |
| Événements | or, vague d'ennemis, bonus de statistique |
| Boss | 1–8 phases ; PV, attaque et défense à lui, facultatifs ; un nom peut être une clé de langue |
| Apparences | terrain, classes de héros, monstres, bâtiments, forteresses ennemies ; l'aspect seulement |
| Images et sons par type | voir la liste ci-dessous |
| Images et sons des plugins | 256 Mio d'images décodées pour tous les packs actifs ; 64 Mio de sons gardés en mémoire |
| Un pack d'images et de langues seulement | apparences et langues seulement ; les autres définitions sont refusées |
| Feuille d'animation | PNG : 24 colonnes × 5 lignes |
| Image, icône, effet de compétence | PNG ; 8192 px de côté, 16 millions de pixels |
| Son | WAV ; mono ou stéréo, 30 secondes au plus |
| Point d'ancrage | 0–1 en largeur, 0–1 en hauteur |
| Images d'effet | 1–64 |
| Aperçu | moins de 1 Mio |
| Projet portable | 2048 fichiers au plus, 64 Mio en tout, 16 Mio par fichier |
| Carte | 2048 cases de côté au plus |
| Campagne | 127 cartes de niveau au plus |
| Vague d'un déclencheur | 1–32 ennemis, en marche sur le château ou sur la route |
| Terrain révélé par un déclencheur | un rayon de 1–40 cases |
| Prime d'un déclencheur | une récompense de 1–99999 or, un délai de 0–6000 ticks (20 minutes) |
| Portée d'exploration d'une classe | 10–400 cases |
| Seuil de retraite d'une classe | 15 %–50 % de ses PV |
| Penchants d'une classe (explorer, chasser, voler, soutenir, chaque type de drapeau et de tâche) | 0–3 |

Compétences :

- Un héros apprend une compétence à son niveau, une fois qu'il a les compétences qu'elle requiert. Celles-ci doivent être de la même classe et ne peuvent pas former de boucle.
- Une compétence active est une des compétences du plugin, mais jamais une invocation. Elle peut requérir jusqu'à 8 compétences de la classe, passives ou actives. La première ne peut en requérir aucune. Chacune a son propre temps de recharge.
- Une classe sans première compétence active garde celle de sa classe de base.
- Les compétences que lance un monstre peuvent être une attaque, un soin, un bouclier, un état ou une invocation, chacune avec son propre temps de recharge. Sauf pour les soins, il ne les lance qu'avec un héros en vue. Une compétence annoncée marque d'abord le sol. Les boss nommés lancent les leurs selon leurs phases.
- L'effet d'un bâtiment est lancé sur les ennemis ou les héros à portée. Les états ne se cumulent pas.

Voies du château :

- Une voie peut utiliser les bâtiments du jeu ou ceux du plugin. Les effets ont les noms qu'utilisent les voies du jeu.
- Une voie avec l'ID d'une voie intégrée remplace toute cette voie. Un nouvel ID ajoute une voie après celles du jeu.
- Écrivez ses textes dans l'éditeur de plugins, dans chaque langue du plugin.
- Si la voie d'un royaume n'est plus chargée, il joue comme s'il n'en avait pas. La sauvegarde garde le choix.

Images et sons par type :

- Classes de héros et monstres : une feuille d'animation ou une image, et un son.
- Bâtiments : une image et une icône.
- Forteresses ennemies : une image.
- Compétences : un effet.
- Apparences de terrain : une image, dessinée opaque.
- Apparence d'une unité ou d'un bâtiment : comme ce qu'elle habille.
- Tout le reste n'est pas utilisé et donne un avertissement. Si le jeu ne peut pas utiliser une image ou un son, il utilise l'original.
- Une image compte pour largeur × hauteur × 4 dans les 256 Mio, une fois par fichier. Au-delà de la limite, les images d'origine sont utilisées.

## Compatibilité avec la version du jeu

**Versions de jeu prises en charge** fixe les versions du jeu qui acceptent le projet. Pour l'instant, utilisez `*`, qui les accepte toutes. Le jeu n'indique pas encore de version publiée : un projet avec une plage ne peut donc être ni validé, ni chargé, ni publié. La version du projet et les noms des branches Steam ne comptent pas comme version du jeu.

## À lire ensuite

- [Comment tester ma première mission ?](creator-tutorial.md)
- [Comment changer de langue ?](i18n.md)
- [Comment créer une carte jouable ?](editors.md)
- [Wayward Crown](../index.md)
