---
title: "Equipment and Shops"
description: "Why is the shop earning money but the treasury empty?"
---

## Why is the shop earning money but the treasury empty?

Heroes pay with their own gold, and only your share is yours. It waits in the shop's till until a tax collector carries it to the castle. Then you can spend it.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Buildings](buildings.md)  ·  [Research and Skills](../systems/research.md)  ·  [Random Events](../systems/events.md)

</nav>

1. Select a shop to see its till. Hover over the gold at the top to see what waits in all tills and what collectors are carrying.

2. To have one shop emptied first, click **Collect now** in its panel.

3. On the Kingdom page (K), *Gold held up* lists where gold is stuck. Click a line to go there.

## Shopping Behavior

Heroes shop by themselves when they stop within 7 tiles of a **Market** or **Blacksmith**.

At a Market, in this order:

1. Drink a healing potion if they're hurt
2. Buy a Death Ward Ring (Market Lv.3)
3. Fill up to 3 potions
4. Buy up to 2 Speed Potions (Market Lv.2)

At a Blacksmith they buy the next weapon tier and the next armor tier, if they can pay. That's one tier a visit, up to the Blacksmith's level.

The castle, ordinary guilds and inns sell nothing.

:::note[Tax Revenue]
You get **20%** of the gold heroes spend (gear, potions, study) and of what they earn (kills, chests). It's 30% during a Tax Boost, and nothing during a Black Market.
:::

## Equipment System

A **Blacksmith** sells weapons and armor up to its own level. Heroes buy each level separately.

| Level | Weapon ATK | Armor DEF | Weapon Price | Armor Price |
|-------|-----------|-----------|-------------|-------------|
| 1 | +3 | +2 | 100g | 100g |
| 2 | +6 | +4 | 200g | 200g |
| 3 | +9 | +6 | 300g | 300g |

## Consumables

| Item | Price | Effect | A hero carries | Where |
|------|-------|--------|----------------|-------|
| **Healing Potion** | 100g | Restores 40 HP | Up to 3 | Market |
| **Herb** | Free | Restores 20 HP | Up to 3 | Beside Village Houses |
| **Speed Potion** | 200g | Faster for 12 seconds | Up to 2 | Market Lv.2 |
| **Death Ward Ring** | 500g | Blocks one lethal hit | 1 | Market Lv.3 |

- Below 50% HP a hero uses an herb first, and a potion only when it has no herbs.
- Villagers grow the herbs. A hero picks a grown one by walking onto it.
- A hero with no herbs and no potions walks up to 60 tiles out of its way for an herb. On the way to buy potions, it picks one up if that's no farther than the market.
- A resting hero that has no potion and can't pay for one gets one from its guild, at most every 2 minutes.

## The Kingdom's Gold

### Tills

- Your share goes into the till of the building where the gold was spent. The tax on a hero's loot goes into its guild's till. A Market also puts its own income in its till.
- A till holds 600 gold. Anything more is lost. If the building falls, the gold in its till is lost too.
- A bounty pays exactly what's in it. The gold multiplier and hero traits only change loot and chests.

### Tax collectors

- A collector walks to the fullest till with at least 40 gold, takes up to 400 and brings it to the castle.
- The castle has one collector at level 1, two at level 2 and three at level 3. Each goes to a different till. The castle's panel shows where they are.
- Collectors run from monsters and never fight. They're safe inside the castle.
- If one is killed, the gold it carried stays there in a chest. A new one leaves the castle a minute later.
- A **Tax Office** costs 280 gold, and each one costs more than the last. It has a collector of its own, who brings the gold there, and it's yours at once. A lost collector is replaced after 60 seconds.
- Collectors who live within 40 tiles of a till take turns. Tills far from the castle are left to the nearest Tax Office, so build one there.

### Tax settings

- In a building's panel, untick **Collect taxes here** and collectors skip it. Its till then fills up, and the rest is lost.
- **Collect now** sends the next free collector there first, even for a little gold.
- On the Kingdom page, set how full a till must be before a collector goes: 20, 40 or 150 gold.
- Set how close a monster may come before collectors, caravans and the crew run: 9, 6 or 4 tiles. If they run early you lose fewer of them, but less gold comes in.
- *Tax policy* sets both at once. *Safe*: full tills only, and they run early. *Steady*: the usual rounds. *Eager*: small tills too, and they run late.
- Collectors leave a till with a monster near it for later.

### Trading Posts and caravans

- You need a level 2 castle. A Trading Post must be at least 45 tiles from the castle, on ground that can be reached on foot. You can build any number, each dearer than the last.
- Its caravan walks to the castle, unloads and walks back. Each round trip puts 0.6 gold per tile of distance in the post's till. A post farther out pays more, but its caravan is in danger longer.
- Caravans walk 2.5 tiles a second, 5 on a road.
- A caravan that sees a monster runs to the nearer end of its road and waits. You're told where it was hurt.
- A lost caravan is replaced after 80 seconds.

### Shops

- A hero goes to the nearest shop that has something new for it. A shop with a monster within 8 tiles counts as 40 tiles farther away.
- Heroes only pay at the counter. If the shop falls, fills up or is being upgraded on the way, they lose nothing.
- A Library teaches one study per level. Each hero buys a study once.
- A shop's panel shows what heroes spent there, who is on the way and the last six customers. It also shows the total visits, the average trip and any attacks.

## Pages and map layers

### Kingdom (K)

- It shows the treasury, income and spending, the gold in tills and on the road, caravans, and each shop's sales. **Show details** opens the full figures.
- *Needs attention*: the castle can be upgraded, no collector is out, a caravan is lost, a shop has a monster near it, a till is full, or heroes want something no building sells.
- *Gold held up*: the fullest till you told collectors to skip, tills too small to be worth a walk, and the biggest bounty nobody took for two minutes.
- Click a name to select it and go there.

### Rolls (L)

- The rolls list every hero, the crew, guilds, works and income. You can search and filter them: idle or hurt heroes, guilds with room, damaged buildings, tills with gold.
- Click a row to show it on the map, double-click to open its details.
- Click a column's heading to sort by it, again to turn it around, a third time for the usual order.

### Map layers (M)

- *Supply* draws a ring around every shop, inn, temple and library. A monster inside it scares customers away.
- *Gold in transit* shows the gold in each till, the collectors' routes and the caravans' roads.
- *Works* numbers the crew's jobs in the order they'll be done.
- *Known threats* marks the lairs you've found. A line to the castle means a raid is gathering there.
- *Spell reach* shows where you can cast royal spells.
- Green is fine, amber needs a look, red is trouble.

### Chronicle (C)

- It keeps the mission's briefing: the story, how you win or lose, and what you may build.
- Below that is everything that happened, newest first, with the time and a link to the place. It holds 60 entries, then drops the oldest of the least important.
- You can show one topic only: threats, heroes, gold, the castle, advice, kingdom events or the event log.
- In Settings you can keep advice and minor news off the notices. Losses and bosses still show.

### Results

- When a game ends, you see why you won or lost, the goals, your heroes, gold, kills, buildings and the time.
- A won level can earn three marks: you met the goal, lost no more than one hero in four, and lost no building. Time doesn't count.
- **Save recap page** saves it as a web page in the `recaps` folder next to the settings. Click the path to open it.

## Optional finds

A level can hide up to two of these. You don't need them to win. The Demo's three missions have one, one and two.

- **Supply party**: a broken wagon with monsters around it. It holds out for six minutes after you find it. Kill the monsters and get a hero there, and the treasury gets 300 gold.
- **Cache**: its keeper is twice as tough as others of its kind. A Kill bounty on it is posted for you. The 400-gold chest goes to the heroes.
- **Treasure**: it's under a lair that sends no raids. Destroy the lair and a 500-gold chest is left.

You only hear about them once you've seen the place. After that they're under *Optional* in the Chronicle.

In the Demo's levels, only slimes, giant rats, goblins, goblin archers, dire wolves, bandits, orc brutes and trolls roam the map. Random events there never bring extra enemies.

## Icons and sounds

- A small icon shows up where something happens: a purchase, a tax round, a new hero, a level, a repair, an opened chest. If gold changes hands it shows the amount, like `+120`.
- A gold flag with a green tick over a hero: it took the bounty. A gray flag with a red cross: it said no.
- A lair gathering a raid has a red ring and a horn on the map, and a flashing frame on the minimap. You hear the horn, the war drums and bosses from anywhere.
- Other sounds get quieter with distance. You always hear when one of your own people falls.
- Select a hero and the top of its panel shows what it says. That tells you if it's hurt, fighting, on its way, resting, short of something or free.

## Bosses and monsters

- While a boss is on the map, the status bar shows its health, its phase and when the next one starts, its shield, the effects on it, and the moves it's about to make, with the seconds left.
- The map shows where such a move will land, with the seconds.
- A boss's details list the moves of every phase, its defense, how much shorter slows and silences last on it, and when its armor breaks.
- If a boss arrives out of sight, a message tells you. Click it to go there.
- Hover over the goals line to see each goal, required or optional, and how close you are to losing.
- A monster's details say if it shoots and how far, its speed and sight, how hard it hits buildings, what its attacks do, and what cures them.
- The better a hostile hero's gear, the harder it hits caravans, tax collectors and workers.

## Getting ready for an expedition

- An expedition's details say whether the party is ready, how many healing and shield skills it has learnt, and which potion shops and resting places it can reach. Click a name to go there.
- The numbers update every few seconds, and at once when somebody joins, recovers or sets out.

## Read next

- [Why is construction stalled?](buildings.md)
- [Where do I buy a particular upgrade?](../systems/research.md)
- [Which decision can wait?](../systems/events.md)
- [Wayward Crown Player Guide](../index.md)
