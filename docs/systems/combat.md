---
title: "Combat System"
description: "Can my heroes survive this fight?"
---

## Can my heroes survive this fight?

Compare the enemy’s reach and speed with the route home. A second group on that road can cut off a retreat. Mages can attack from a distance but have little health. Check that the front line has caught up. An ordinary hit still deals at least 1 damage after defense.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Adventurers](../gameplay/adventurers.md)  ·  [Enemies](../gameplay/enemies.md)  ·  [Bounty System](../gameplay/bounties.md)

</nav>

1. Temperament, speed and escape routes affect fury. A furious hero drinks potions but will not retreat. Heroes also stand fast when their home is attacked. Protect novices by decree in Kingdom.

2. Heroes who fight side by side remember each other. Check a hero's panel to see their companions and status; companions watch each other's backs.

3. Rescue flags attract escorts. Before a hunt, check the party and its odds. Issue a hunting decree in Kingdom to attract volunteers.

## Damage Calculation

### Defense

Damage taken = the damage less the target's DEF, but always at least 1

## Projectile System

Every unit that fights from a distance shoots a projectile of its own, so a shot is told by what flies. The other classes fight in melee even though they reach 3 tiles:

| Class | Projectile Type |
|-------|----------------|
| Ranger | Arrow |
| Pathfinder | Javelin |
| Roadwarden | Crossbow bolt |
| Mage | Fireball |
| Adept | Shard of light |
| Goblin Archer (enemy) | Crude arrow |
| Dark Cultist (enemy) | Dark orb |
| Dragon (enemy) | Gout of flame |

Projectiles fly toward the target after being fired and deal damage on hit. Each is drawn along the heading it flies: one that flies up the map is seen from behind, one that flies across from the side.

## Arrow Tower

The Arrow Tower is an automated defensive building:

| Property | Value |
|----------|-------|
| Attack range | 20 tiles |
| Base damage | 16 + 8 × (Lv − 1) |
| Upgrade scaling | Increases with level |

Arrow Towers automatically attack the nearest enemy within range.

## Experience Rewards

| Source | XP |
|--------|-----|
| Per hit (Drip) | 1/5 of kill XP |
| Kill Slime | 10 XP |
| Kill Goblin | 25 XP |
| Kill Skeleton | 40 XP |
| Kill Zombie | 60 XP |
| Kill Dragon | 150 XP |

:::note[Drip XP]
Every time an adventurer hits an enemy — whether by melee or projectile — they receive 1/5 of that enemy's kill XP. This ensures adventurers earn experience even without landing the killing blow.
:::

## Combat AI

### Enemy Target Priority

1. Adventurers in combat (non-pacifists)
2. Builders (pacifists)
3. Threatening buildings such as Arrow Towers
4. Castle
5. Other buildings

Poison keeps its remaining duration, next bite and kill credit through saving and loading. Thief poison uses the same cleansing as the altar and bathhouse; cleansing leaves shields intact. After a boss's base control resistance, repeated controls within a fixed 10-second window use 100%, 50%, then 25% duration; further attempts are ineffective until the window ends. A shorter reapplication never shortens an existing control, and repeated attempts do not postpone the reset. Ordinary enemies do not gain this immunity.

Missions may contain up to eight ordered stages, with required and optional objectives in each. Completed stages and optional results survive saving; optional failures do not prevent the basic victory. Named enemies and strongholds must really die, and removing a living target never completes its goal. Friendly protection follows the original unit or building until the mission ends, so a replacement cannot satisfy it. Creators can use renown thresholds, finite scripted waves and target lists; missing references are rejected before play.

**Alchemist · Alchemy Guild** — 230 Gold, HP 750, Lv.2 → 320, Lv.3 → 480. Throws within 8 tiles: antidote first removes only poison from allies; poison covers a 2-tile radius, up to 8 enemies for 5s at 4 HP/s. Carries 6 vials, 30 gold each at a market or guild. Boss poison is capped; empty kits still throw darts.

## Read next

- [Why did a hero leave the group?](../gameplay/adventurers.md)
- [Which enemy stats matter first?](../gameplay/enemies.md)
- [Why is nobody taking my bounty?](../gameplay/bounties.md)
- [Wayward Crown Player Guide](../index.md)
