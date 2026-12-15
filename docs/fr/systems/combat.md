---
title: "Système de combat"
description: "La retraite est-elle possible ?"
---

## La retraite est-elle possible ?

1. Tempérament, vitesse et issues influencent la fureur. Un héros furieux ne fuit pas. Protège les novices par décret.

2. Les héros qui combattent côte à côte se souviennent les uns des autres. Consultez le panneau d'un héros pour voir ses compagnons et leur état ; les compagnons se couvrent mutuellement.

3. Les drapeaux de secours attirent des escortes. Vérifie les chances et décrète la chasse.

<nav class="guide-links" data-search="Recherche" aria-label="À lire ensuite">

[Aventuriers](../gameplay/adventurers.md)  ·  [Ennemis](../gameplay/enemies.md)  ·  [Système de primes](../gameplay/bounties.md)

</nav>

## Calcul des dégâts

### Défense

Dégâts subis = les dégâts moins la DEF de la cible, mais toujours au moins 1

## Système de projectiles

Chaque unité qui combat à distance tire un projectile qui lui est propre : on reconnaît un tir à ce qui vole. Les autres classes combattent au corps à corps même si elles atteignent 3 cases :

| Classe | Type de projectile |
|--------|--------------------|
| Rôdeur | Flèche |
| Éclaireur | Javelot |
| Garde des routes | Carreau d'arbalète |
| Mage | Boule de feu |
| Adepte | Éclat de lumière |
| Archer gobelin (ennemi) | Flèche grossière |
| Cultiste sombre (ennemi) | Orbe sombre |
| Dragon (ennemi) | Jet de flammes |

Les projectiles volent vers la cible après avoir été tirés et infligent des dégâts à l'impact. Chacun est dessiné selon le cap qu'il suit : celui qui remonte la carte est vu de dos, celui qui la traverse est vu de côté.

## Tour à flèches

La Tour à flèches est un bâtiment défensif automatisé :

| Propriété | Valeur |
|-----------|--------|
| Portée d'attaque | 20 cases |
| Dégâts de base | 16 + 8 × (Lv − 1) |
| Progression par amélioration | Augmente avec le niveau |

Les Tours à flèches attaquent automatiquement l'ennemi le plus proche à portée.

## Récompenses d'expérience

| Source | XP |
|--------|-----|
| Par coup (progressif) | 1/5 de l'XP de mise à mort |
| Tuer un Slime | 10 XP |
| Tuer un Gobelin | 25 XP |
| Tuer un Squelette | 40 XP |
| Tuer un Zombie | 60 XP |
| Tuer un Dragon | 150 XP |

:::note[XP progressive]
Chaque fois qu'un aventurier frappe un ennemi -- que ce soit en mêlée ou par projectile -- il reçoit 1/5 de l'XP de mise à mort de cet ennemi. Cela garantit que les aventuriers gagnent de l'expérience même sans porter le coup fatal.
:::

## IA de combat

### Priorité de ciblage des ennemis

1. Aventuriers en combat (non-pacifistes)
2. Bâtisseurs (pacifistes)
3. Bâtiments menaçants comme les Tours à flèches
4. Château
5. Autres bâtiments

Le poison conserve sa durée restante, le prochain dégât et l'attribution de la mort dans les sauvegardes. Le poison du voleur est purifié par l'autel ou les bains sans retirer les boucliers. Après la résistance de base du boss, les contrôles répétés dans une fenêtre fixe de 10 secondes durent 100 %, 50 %, puis 25 % ; les suivants restent sans effet jusqu'à sa fin. Une réapplication plus courte ne raccourcit pas le contrôle existant et les tentatives ne retardent pas la réinitialisation. Les ennemis ordinaires n'ont pas cette immunité.

Les missions peuvent avoir huit étapes ordonnées avec objectifs obligatoires et facultatifs. Étapes accomplies et résultats facultatifs sont sauvegardés ; un échec facultatif ne bloque pas la victoire de base. Les ennemis et bastions nommés doivent réellement périr : retirer une cible vivante ne valide rien. La protection suit l’unité ou le bâtiment allié d’origine jusqu’à la fin, sans accepter de remplacement. Les créateurs peuvent utiliser renommée, vagues finies et listes de cibles ; les références absentes sont refusées avant la partie.

**Alchimiste · Guilde des alchimistes** — 230 Or, HP 750, Lv.2 → 320, Lv.3 → 480. Portée de 8 cases. Retire en priorité uniquement le poison des alliés. Le poison couvre un rayon de 2, jusqu’à 8 ennemis pendant 5s à 4 PV/s. Jusqu’à 6 fioles, 30 pièces chacune au marché ou à la guilde. Poison limité sur les boss ; sans réserve, lance des aiguilles.

## À lire ensuite

- [Pourquoi un héros quitte-t-il le groupe ?](../gameplay/adventurers.md)
- [Quel ennemi faut-il surveiller ?](../gameplay/enemies.md)
- [Pourquoi personne ne prend la prime ?](../gameplay/bounties.md)
- [Wayward Crown](../index.md)
