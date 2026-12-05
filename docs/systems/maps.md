---
title: "Maps and Terrain"
---

The map is seen from above at an angle, in diamond-shaped tiles, and has many kinds of terrain.

---

## Map Specifications

| Property | Value |
|----------|-------|
| Default size | 1000 × 1000 tiles |
| Adjustable range | 250 ~ 1000 tiles |

---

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
Lower numbers mean faster movement. Road and Town have the lowest movement cost (1), while Mountain and Swamp have the highest (3). Making good use of roads can greatly improve adventurer travel efficiency.
:::

---

## Fog of War

The map has three visibility layers:

| State | Looks | Description |
|-------|------------|-------------|
| **Unexplored** | Fully dark | Never seen by any adventurer or building |
| **Explored** | Dimmed | Previously seen but not currently in line of sight |
| **Visible** | Fully lit | Currently within an adventurer's or building's line of sight |

**What is drawn where.** Your own side is always drawn: buildings, heroes, villagers, tax collectors, caravans and bounty flags, on ground nobody sees too. A lair or an ancient ruin is drawn once any part of it has been seen, and stays drawn. From then on the heroes know of the lair too, and may go for it on their own. Monsters are drawn only while a hero sees them. The portals of a dimensional rift are drawn as rings of violet light, once their ground has been seen.

### Vision Sources

| Source | Vision Range |
|--------|--------------|
| Castle | 30 tiles |
| Adventurer (base) | 8 tiles |
| Mage (ranged) | 12 tiles |
| Ranger (ranged) | 11 tiles |
| Defensive building (Arrow Tower) | 16 tiles |
| Regular building | 7 tiles |
| Enemy outpost structure | 10 tiles |

:::note[Ranged Adventurer Vision]
Mages and Rangers see exactly as far as they can attack (12 and 11 tiles), so players can see the targets they are attacking.
:::

---

## Map Generation

Sandbox maps are made at random each time:

1. The terrain is laid out
2. The land is given its heights: mountains rise from their foot toward the middle of their range, hills climb toward the mountains they ring, and the slopes are smoothed, so the high ground reads as slopes rather than steps. A level whose map comes without heights of its own (the tutorial, the Demo kingdom, the expeditions) gets them from its ground the same way. A building raised on a slope or a mountain stands on level ground at the mean height of its footprint.
3. The Castle and its Town area are placed at a random spot in the central half of the map
4. Treasure chests are scattered across the wilderness: 250 on a map of 1000 × 1000 tiles, fewer on a smaller map in proportion to its area, never fewer than 10
5. Enemy outposts are placed far from the Castle

---

## Treasure Chests

| Property | Value |
|----------|-------|
| Initial count | 250 on a 1000 × 1000 map, in proportion on a smaller one, at least 10 |
| Gold range | 20 ~ 55g |
| Location | Passable areas outside of Towns |

Adventurers automatically pick up treasure chests when they walk over them. With the "Treasure Sense" research skill, gold is increased by +50%. An opened chest stays where it was, lid thrown back, for two minutes of game time, then disappears. It does not hold a building site back, and a building placed over it takes it away.
