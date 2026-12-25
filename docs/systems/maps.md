---
title: "Maps and Terrain"
description: "Why can I see the goal but nobody can reach it?"
---

## Why can I see the goal but nobody can reach it?

Trace a walkable route from the castle gate to a free tile beside the target. Explored terrain stays on the map even when the enemies have moved. Scout the route again before ordering terrain work.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Buildings](../gameplay/buildings.md)  ·  [Enemy Strongholds](enemy-buildings.md)  ·  [Map and Campaign Editors](../development/editors.md)

</nav>

1. Camera: hold the right mouse button and drag to pan. Scroll the mouse wheel to zoom.

2. Dark ground is unexplored. Heroes lift the fog as they walk, and rangers range furthest. Revealed terrain stays on the map, but monsters show only where a hero can see them now.

3. Your kingdom has spotted a lair. Click Layers (M) to toggle map overlays: known threats, supply, gold in transit, crew works, and spell reach.

## terrain works

Mark tiles on the map and the right workers will handle the rest. Gold is paid on marking and refunded in full if cancelled before work begins.

Choose a project, then click a tile or drag across the map.

| Name | Function |
| --- | --- |
| Road | Villagers lay stone road on open, unbuilt ground. |
| Grass | Druids reclaim sand, snow, mud, meadow, or forest into open grassland. |
| Tree | Druids raise trees, turning the tile into forest that slows movement and blocks sight. |
| Plants | Druids sow wildflowers and brush across open ground. |
| Mountain | Dwarves raise open ground into mountains that are slow to cross. Adjacent mountain tiles rise higher together. |
| Dig | Dwarves dig through rock adjacent to a tunnel or another marked tile. Switch underground to mark. |
| Mine | Mine a mountain for 20 gold each season for six seasons. |
| Tunnel | Cut a road through one mountain tile. |
| Pass defenses | Pave a gap between mountains. Nearby posts or towers slow foes. Beacons extend reach and bastions increase the slow. |
| Drawbridge | Choose a bank beside 1–4 water tiles. Raise or lower in the overview. Repair at the same bank after four seasons. |

## Terrain Types

| Terrain | Passable | Movement Cost | Lies | Enemy Spawns |
|---------|----------|---------------|-------------|--------------|
| **Grassland** | Yes | 1 | Level | Giant Rat, Bandit, Harpy |
| **Forest** | Yes | 2 | A little raised | Slime, Zombie, Dire Wolf, Giant Spider, Dark Cultist |
| **Mountain** | Yes | 3 | High | Goblin, Skeleton, Dragon, Orc Brute, Goblin Archer, Troll |
| **Water** | No | — | Low | — |
| **Town** | Yes | 1 | Level | — |
| **Road** | Yes | 1 | Level | — |
| **Swamp** | Yes | 3 | A little sunken | — |
| **Desert** | Yes | 2 | A little raised | Sand Wraith |
| **Mud** | Yes | 2 | A little sunken | — |
| **Snow** | Yes | 1 | A little raised | Giant Rat, Bandit, Harpy |
| **Hills** | Yes | 1 | Raised | Giant Rat, Bandit, Harpy |
| **Badlands** | Yes | 2 | A little raised | Sand Wraith |
| **Meadow** | Yes | 1 | Level | Giant Rat, Bandit, Harpy |
| **Prairie** | Yes | 1 | Level | Giant Rat, Bandit, Harpy |

:::tip[Movement Cost]
Lower numbers mean faster movement. Road and Town have the lowest movement cost (1), while Mountain and Swamp have the highest (3). Making good use of roads can greatly improve hero travel efficiency.
:::

## Treasure Chests

| Property | Value |
|----------|-------|
| Initial count | 250 on a 1000 × 1000 map, in proportion on a smaller one, at least 10 |
| Gold range | 20 ~ 55g |
| Location | Passable areas outside of Towns |

Heroes automatically pick up treasure chests when they walk over them. With the "Treasure Sense" research skill, gold is increased by +50%. An opened chest stays where it was, lid thrown back, for two minutes of game time, then disappears. It does not hold a building site back, and a building placed over it takes it away.

## Map Specifications

| Property | Value |
|----------|-------|
| Default size | 1000 × 1000 tiles |
| Adjustable range | 250 ~ 1000 tiles |

## Map Generation

Sandbox maps are made at random each time:

1. The terrain is laid out
2. The land is given its heights: mountains rise from their foot toward the middle of their range, hills climb toward the mountains they ring, and the slopes are smoothed, so the high ground reads as slopes rather than steps. A level whose map comes without heights of its own (the tutorial, the Demo kingdom, the expeditions) gets them from its ground the same way. A building raised on a slope or a mountain stands on level ground at the mean height of its footprint.
3. The Castle and its Town area are placed at a random spot in the central half of the map (each other shape of the land places it by its own rule)
4. Treasure chests are scattered across the wilderness: 250 on a map of 1000 × 1000 tiles, fewer on a smaller map in proportion to its area, never fewer than 10
5. Enemy outposts are placed far from the Castle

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
| Coast | The sea lies behind the castle. Nothing can be built on it and no enemy comes from it. |
| Marsh | Most of the map is marsh and pools, and walking through marsh is slow. Five dry roads lead from the castle to the edges. |
| Desert | Sand and rock cover the map, and walking through sand is slow. Forest and grass grow only at the oases. |
<!-- land-shapes:end -->

## Read next

- [Why is construction stalled?](../gameplay/buildings.md)
- [Why do the raids keep coming?](enemy-buildings.md)
- [How do I make a playable map?](../development/editors.md)
- [Wayward Crown Player Guide](../index.md)
