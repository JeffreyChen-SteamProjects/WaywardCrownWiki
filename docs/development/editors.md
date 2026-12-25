---
title: "Map and Campaign Editors"
description: "How do I make a playable map?"
---

## How do I make a playable map?

Place the castle and leave a path from its gate to the goal. Save the map and play it. Once a hero can stand beside the goal, add scenery, chests and extra enemies.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Maps and Terrain](../systems/maps.md)  ·  [Creator Tutorial](creator-tutorial.md)  ·  [Plugin Development](plugins.md)

</nav>

1. Choose a brush, then click a tile or drag across the map.

2. For decorations and road styles, use the tools under *Town beautification* below.

3. Hold the right mouse button and drag to pan. Scroll the mouse wheel to zoom.

## Map Editor

Open **Creator & Steam Workshop** in the main menu and click **Map Editor** at the top. It starts with a new map and works without Steam. **Maps & Campaigns**, beside it, lists your saved maps on its **Maps** tab. Play, edit, import and export them there.

Maps and campaign levels have the same objectives, defeat rules and triggers. Each can have up to three alternative victory plans, with up to four conditions a plan. You can't save a map with a missing protection target or with waves that start each other in a loop.

### Features

- **Terrain Painting**: Paint a terrain with a brush of size 1 – 20, or fill a whole region.
- **Buildings and units**: Place buildings, heroes, Enemy Strongholds, monsters and treasure chests, move the Castle, or erase. The editor only needs open ground: castle level, castle path and level unlocks don't matter here. Roads are a terrain, not a building.
- **A hero's side**: Besides the class, choose Crown, Friendly, Neutral or Hostile.
- **Randomize Terrain**: Start from a random map.
- **Undo / Redo**: Up to 30 steps (Ctrl+Z / Ctrl+Y). Changing the map size starts a blank map; Undo brings the old one back.
- **Keys**: E takes up the eraser, F turns Fill on or off, [ and ] make the brush smaller and larger, and Ctrl+S saves. Change the first four under Settings > Keys. They can be the same as keys used in play.
- **Placing and erasing**: If something can't go there, the status line says why. A tile holds one chest or one monster. The eraser is as wide as the brush (size 1 is one tile).
- **Map Settings**: Size (100 – 1000 tiles per side), name, author and other details, starting gold and a victory condition.
- **Save/Load**: The map is saved under its name. Close, Esc and New ask about unsaved changes first. Discarding a campaign you never saved also deletes its folder.
- **Objects…**: Edit hero classes, monsters, buildings, strongholds and bosses in a content pack of your own. Pick one of your packs or **New content pack…**. Once you save the pack, you can place what it defines. A map or campaign requires a pack only when it's saved with something from it.
- **Test play**: Saves the map, then starts it in a separate game with only the content packs it requires. For a campaign, it starts the level you're editing.
- **Triggers**: **Pick on the map** hides the trigger editor. Click a tile, and its column and row are filled in. Cancel asks before dropping your changes.
- **Drawing on the map**: In the lair expansion editor, choose a zone in the table, press **Draw the zone on the map** and click two corners. On a campaign's map tab, choose a node in the table and click the preview to move it there.
- **Panels**: Drag a panel to the other side or out of the window, or close it. **Panels** brings it back.

Heroes and monsters you place are there when the game starts. More heroes are still recruited and more monsters still spawn.

### Terrain Types

- Grassland, Forest, Mountain, Water, Desert, Road, Mud, Swamp, Snow, Hills, Badlands, Meadow

### What a Map Keeps

A saved map keeps its terrain and heights, the castle's position, everything you placed, the map's details, the starting gold and the victory condition.

## Campaign Editor

In **Maps & Campaigns**, use the **Campaigns** tab to create, open, import and export campaigns. **Custom Campaigns** → **Manage files…** in the main menu also opens it. Opening a campaign starts the map editor with a campaign panel, where you edit each level's map and settings.

### Features

- **Level Ordering**: Move levels up and down with the arrow buttons.
- **Victory Conditions**: Set one for each level. *Destroy every building of one kind* also needs a stronghold type.
- **Story Text**: Set the intro and completion text.
- **Starting Resources**: Set each level's starting gold.
- **Carry-over**: Keep gold, heroes and research from the previous level.
- **Building Restrictions**: Choose which buildings the player can use.
- **Triggers**: Show messages and unlock buildings during a level.
- **Kingdom fields**: Set the starting castle level, the time limit, the briefing's advice and up to two optional finds.
- **Further objectives and defeats**: Add more victory conditions, each required or optional, and more ways to lose: heroes fallen, buildings lost or caravans lost.
- **Target source**: Under a victory target, see whether the boss is placed on the map or started by a trigger. For a stronghold type, see whether it's the game's or a plugin's and how many are on the map. A further objective shows this in its target's tooltip.

### Victory Condition Options

| Victory condition | Description |
|------|-------------|
| **No objective** | Free mode, nothing to win |
| **Destroy every enemy structure** | Destroy every enemy stronghold |
| **Survive for a time** | Survive for the set time |
| **Accumulate gold** | Save up the set amount of gold |
| **Destroy every building of one kind** | Destroy every stronghold of one type |
| **Keep the castle standing for a time** | Defend the Castle for the set time |
| **Open every chest** | Open every treasure chest |
| **Defeat a named boss** | Defeat a boss placed on the map or started by a trigger |
| **Caravan trips and no enemy structures left** | Get paid for the set number of caravan round trips and destroy every enemy stronghold |
| **Return from a dungeon with loot** | Bring a party back from a dungeon with loot the set number of times |
| **Complete all required tasks** | Finish every task set by the level's triggers |

### What a Campaign Keeps

A campaign keeps its name, author, description, level settings and one map for each level in a folder of its own. The map manager exports and imports the whole folder.

## Sharing Custom Content

- Use **Import** and **Export** in **Maps & Campaigns**. Imported maps are on the **Maps** tab. Imported campaigns are on the **Campaigns** tab and in the main menu's **Custom Campaigns**.
- To put a map or campaign on the Steam Workshop, start the game through Steam and click **Publish to Workshop** in **Maps & Campaigns**.
- Items you subscribe to are marked [Workshop]. Steam keeps them up to date, so you can't edit, rename or delete them. **Duplicate** makes a copy of your own.
- A content pack is shared by itself: publish it or send its ZIP. Players who install it get its classes, monsters, buildings and strongholds in their own games, with no map needed.
- A map or campaign that uses something from a pack requires that pack. Publish the pack first. The publish window then suggests its Workshop item as a required item.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Town beautification

**Tools**

There are 16 decorations at a fixed 10, 25 or 50g. A lantern signpost or courtyard dovecote costs 10g. A harvest cart or brass armillary sphere costs 25g. These four can face four ways. The eight road styles are free, and so are moving, turning and recoloring. Removing one refunds half its price, rounded down.

Decorations are for looks. They block nothing and add no income or strength, but each sees a little way around. Moving and turning are free.

Fountains, gardens and belfries are under Town beautification → Decorations, with icons and prices. Place them like any building. Functions, prices and unlocks are the same. The standard road is in Free roads.

Pick a decoration and click to place it. For roads, drag and release. Hold the right mouse button and drag to pan at any time. Select → Move moves something already placed. R rotates, Esc cancels, Delete removes the selected decoration. Ctrl+Z / Ctrl+Y undo or redo road styles, but new roads stay. The map editor has the same tools. An author's decorations have no refund.

Road styles are free and don't change speed. Drag and release to paint. Clearing a style keeps the road. Roads follow the slopes.
<!-- town-beautification:end -->

## Read next

- [Why can I see the goal but nobody can reach it?](../systems/maps.md)
- [How do I test my first mission?](creator-tutorial.md)
- [Why did enabling a pack change nothing?](plugins.md)
- [Wayward Crown Player Guide](../index.md)
