---
title: "Maps and Terrain"
description: "Why can I see the goal but nobody can reach it?"
---

## Why can I see the goal but nobody can reach it?

Check the way from the castle gate to a free tile beside the target. Send someone to scout it again before you order terrain work: explored ground stays on the map, but the enemies there may have moved.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Buildings](../gameplay/buildings.md)  ·  [Enemy Strongholds](enemy-buildings.md)  ·  [Map and Campaign Editors](../development/editors.md)

</nav>

1. Hold the right mouse button and drag to pan. Scroll the mouse wheel to zoom.

2. Dark ground is unexplored. Heroes uncover it as they walk, and rangers go the furthest. You only see monsters where your kingdom can see right now.

3. Click Layers (M) to show known threats, supply, gold in transit, crew works and spell reach on the map.

## Terrain Works

Choose a project, then click a tile or drag across the map. The right workers come and do it. You pay when you mark a tile. Cancel before work begins and you get all of it back.

| Name | Function |
| --- | --- |
| Road | Villagers lay it on open ground without buildings. |
| Grass | Druids turn sand, snow, mud, meadow or forest into grassland. |
| Tree | Druids turn the tile into forest. It slows movement and blocks sight. |
| Plants | Druids plant flowers and bushes on open ground. |
| Mountain | Dwarves raise open ground into a mountain, which is slow to cross. Mountain tiles side by side grow higher. |
| Dig | Dwarves dig through rock beside a tunnel or another marked tile. Switch underground first. |
| Mine | A mountain pays 20 gold each season for six seasons. |
| Tunnel | Cuts a road through one mountain tile. |
| Pass defenses | Paves a gap between mountains. A Guard Post or Arrow Tower nearby slows enemies. A Beacon reaches further, a Bastion slows them more. |
| Drawbridge | Click a bank beside 1–4 water tiles. Raise or lower it in the Kingdom overview. Repair it from the same bank after four seasons. |

## Terrain Types

| Terrain | Passable | Movement Cost | Lies | Enemy Spawns |
|---------|----------|---------------|-------------|--------------|
| **Grassland** | Yes | 1 | Level | Giant Rat, Bandit, Harpy |
| **Forest** | Yes | 2 | A little raised | Slime, Zombie, Dire Wolf, Dark Cultist, Giant Spider, Sapper, Goblin Shaman, Bandit Saboteur, Hex Binder |
| **Mountain** | Yes | 3 | High | Goblin, Skeleton, Dragon, Orc Brute, Goblin Archer, Troll, Pikeman, Shieldbearer, Siege Beast, Enemy Necromancer, Wraith Hunter, Vampire Bat |
| **Water** | No | — | Low | — |
| **Town** | Yes | 1 | Level | — |
| **Road** | Yes | 1 | Level | — |
| **Swamp** | Yes | 3 | A little sunken | Venom Spitter, Fission Slime |
| **Desert** | Yes | 2 | A little raised | Sand Wraith, Venom Scorpion, Sand Guardian |
| **Mud** | Yes | 2 | A little sunken | — |
| **Snow** | Yes | 1 | A little raised | Same as Grassland |
| **Hills** | Yes | 1 | Raised | Same as Grassland |
| **Badlands** | Yes | 2 | A little raised | Same as Desert |
| **Meadow** | Yes | 1 | Level | Same as Grassland |
| **Prairie** | Yes | 1 | Level | Same as Grassland |

:::tip[Movement Cost]
Lower is faster. A road makes the tile it's on cost 1, so it helps most in mountains and swamps (3).
:::

## Treasure Chests

| Property | Value |
|----------|-------|
| Initial count | 250 on a 1000 × 1000 map, fewer on a smaller one, at least 10 |
| Gold range | 20 ~ 55g |
| Location | Passable areas outside of Towns |

Heroes open a chest when they walk over it. With the "Treasure Sense" research they get 50% more gold. An opened chest disappears after two minutes of game time, and you can build on top of it.

## Map Specifications

| Property | Value |
|----------|-------|
| Default size | 1000 × 1000 tiles |
| Adjustable range | 250 ~ 1000 tiles |

## Map Generation

Every sandbox map is random:

- The Castle and its Town stand at a random spot in the central half of the map. Some shapes of the land put them elsewhere
- Enemy strongholds are far from the Castle
- Mountains get higher toward the middle of the range, and hills rise toward the mountains beside them
- A building on a slope or a mountain levels the ground under it

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Shape of the land

| Shape of the land | |
| --- | --- |
| At random | One of the eight lands is drawn as the game starts. |
| Open land | Enemies can come from every side. |
| Island | The castle stands on an island. Three or four land bridges are the only ways across. |
| Mountain pass | Mountains split the map and one pass leads through. Invasions come only from the far side. |
| Great river | A river splits the map. It can be crossed only at three fords. |
| Valley | The castle stands between two ranges. The valley is open only at its two ends. |
| Coast | The sea is behind the castle. You can't build on it, and no enemies come from it. |
| Marsh | Most of the map is marsh and pools, and walking through marsh is slow. Five dry roads lead from the castle to the edges. |
| Desert | Sand and rock cover the map, and walking through sand is slow. Forest and grass grow only at the oases. |
<!-- land-shapes:end -->

## Read next

- [Why is construction stalled?](../gameplay/buildings.md)
- [Why do the raids keep coming?](enemy-buildings.md)
- [How do I make a playable map?](../development/editors.md)
- [Wayward Crown Player Guide](../index.md)
