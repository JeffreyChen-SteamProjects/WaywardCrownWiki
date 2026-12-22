---
title: "Map and Campaign Editors"
description: "How do I make a playable map?"
---

## How do I make a playable map?

Place the castle and leave a route from its gate to the goal. Save and play the map. Check that a hero can stand beside the target before adding scenery, chests and extra enemies.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Maps and Terrain](../systems/maps.md)  ·  [Creator Tutorial](creator-tutorial.md)  ·  [Plugin Development](plugins.md)

</nav>

1. Choose a project, then click a tile or drag across the map.

2. Pick a decoration to place it, or drag and release to paint roads. Use Select → Move to reposition placed objects. R rotates, Esc cancels, Delete removes the selected decoration, and Ctrl+Z / Ctrl+Y undo or redo road styles without deleting new roads. The map editor shares these tools; editor-placed decorations have no refund value.

3. Camera: hold the right mouse button and drag to pan. Scroll the mouse wheel to zoom.

## Map Editor

The **Map Editor** button at the top of **Creator & Steam Workshop** (main menu) opens the editor on a new map; the buttons beside it open the maps and campaigns and the plugin manager, and the workspace works without Steam. Saved maps are listed, played, edited, imported and exported on the Maps tab of the map manager, which the main menu's **Campaigns** button opens.


Standalone maps and campaign levels share objectives, defeat rules, triggers and up to three alternative victory plans with four conditions each. The rules panel keeps them when saving or reopening. Protection targets retain their stable IDs through undo; missing targets and cyclic wave sources prevent overwriting the map.

### Features

- **Terrain Painting** — Select a terrain type and paint it onto the map with a brush (size 1 – 20), or flood-fill a region
- **Buildings and units** — Place player buildings, heroes of the crown, Enemy Strongholds, monsters and treasure chests, move the Castle, or erase. The editor asks only for open ground: what a kingdom would first need a castle level, a castle path or a level's leave for is placed freely. A road is one of the terrains, not a building
- **Randomize** — Generate a random map to start from
- **Undo / Redo** — Up to 30 steps (Ctrl+Z / Ctrl+Y); the buttons are greyed when there is nothing to undo or redo, and choosing another map size starts a blank map with the old one an Undo away
- **Keys and feedback** — E takes up the eraser, F turns Fill on or off, [ and ] make the brush smaller and larger, and Ctrl+S saves; each brush button's tooltip says what it does. They can be changed under Settings > Keys, in a group of their own; the game's keys are checked apart, so a key may be a spell in play and a brush in the editor. A refused placement says why on the status line, a chest or a monster goes one to a tile however long the drag, and the eraser reaches as far as the brush paints (size 1 is one tile). Saving says so on the status line, and **Test play** saves the map first.
- **Map Settings** — Size (100 – 1000 tiles per side), name, author and other details, starting gold and a victory condition
- **Save/Load** — Save the map under its name; Close, Esc and New ask before dropping unsaved changes (Save / Discard / Cancel), and discarding a campaign that was never saved removes its folder again
- **Objects…** — Edit hero classes, monsters, buildings, strongholds and bosses in a content pack of your own, in the object editor. The button lists your packs and **New content pack…**, and needs no saved map. A pack is a plugin that stands by itself; saving it loads the content again, so what it defines can be placed at once. A map or campaign comes to require a pack only when it is saved with something of the pack's on it
- **Test play** — Start the saved map, or the campaign at the level being edited, in a game of its own, with the content packs it requires and nothing else of yours
- **Triggers** — The trigger editor names conditions, actions and their fields in the game's language. **Pick on the map** hides it until you click a tile, whose column and row it fills in, and Cancel asks before it lets your changes go.
- **Drawing on the map** — In the lair expansion editor, **Draw the zone on the map** hides it until you click two corners on the map, and the zone chosen in its table takes that box. On a campaign's map tab, a click on the preview puts the node chosen in the table where you clicked, and the preview is drawn again.
- **Panels** — The brushes and the map's rules (or the campaign) are panels of tabs beside the map: drag one to the other side or out of the window, close it, and bring it back with **Panels**. Terrains, buildings, strongholds and bosses are chosen by their pictures, and the editor and the windows it opens (the object editor, the trigger editor, the map's details) can be maximised

A map holds the heroes and the monsters you place: they stand there when the game starts. More heroes are recruited and more monsters spawn as it runs.

### Terrain Types

- Grassland, Forest, Mountain, Water, Desert, Road, Mud, Swamp, Snow, Hills, Badlands, Meadow

### What a Map Keeps

A saved map keeps:

- Its terrain
- Its heights
- Buildings, Enemy Strongholds, treasure chests, and the heroes and monsters placed
- Castle position
- Map details, starting gold and victory condition

---

The hero brush lets you choose Crown, Friendly, Neutral or Hostile separately from the class; saved maps and undo/redo retain that identity.

## Campaign Editor

Campaigns are created, opened, imported and exported on the Campaigns tab of the map manager (the main menu's **Campaigns** button). Opening a campaign starts the map editor with a campaign panel, so you edit each level's map and its settings in one place.

### Features

- **Level Ordering** — Move levels up and down with the arrow buttons
- **Victory Conditions** — Set victory conditions for each level, including the stronghold type for *Destroy every structure of a kind*
- **Story Text** — Set intro and completion text
- **Starting Resources** — Set the initial gold for each level
- **Carry-over** — Keep gold, adventurers and research from the previous level
- **Building Restrictions** — Restrict which building types the player can use
- **Triggers** — Script messages and building unlocks for a level
- **Kingdom fields** — The level's starting castle level, time limit, the briefing's advice and up to two optional finds
- **Further objectives and defeats** — More victory conditions, each required or optional, and more ways to lose (heroes fallen, buildings or caravans lost), in two tables with Add and Remove
- **Target source** — Under a victory target, whether the boss is placed on the map or started by a trigger, and whether the stronghold type is the game's or a plugin's and how many stand on the map; an objective's target says the same in its tooltip

### Victory Condition Options

The editors list these by name, in your language.

| Victory condition | Description |
|------|-------------|
| **No objective** | Free mode, no victory condition |
| **Destroy every enemy structure** | Destroy all enemy outposts |
| **Survive for a time** | Survive for a specified duration |
| **Accumulate gold** | Accumulate a specified amount of gold |
| **Destroy every structure of a kind** | Destroy a specific type of outpost |
| **Keep the castle alive for a time** | Defend the Castle for a specified duration |
| **Open every chest** | Collect all treasure chests |
| **Defeat a named boss** | Defeat a named boss, placed on the map or started by a trigger |
| **Caravan round trips and no enemy structures left** | See a number of caravan round trips paid and destroy all enemy outposts |
| **Return from a dungeon with loot** | Bring a party back from a dungeon with its finds a number of times |
| **Complete all required tasks** | Win once every task the level's triggers set is done |

### What a Campaign Keeps

A campaign keeps its name, author and description, every level's settings and one map for each level together, in a folder of its own; the map manager exports and imports it whole.

## Sharing Custom Content

- Maps and campaigns are shared with the map manager's export and import
- A map you import is listed on the Maps tab, ready to play from the main menu
- A campaign you import is listed on the Campaigns tab and in the main menu's campaigns
- When the game runs through Steam, the map manager's **Publish to Workshop** puts one of your maps or campaigns on the Steam Workshop, and the ones you subscribe to appear in its lists marked [Workshop]. Steam keeps those up to date, so they cannot be edited, renamed or deleted; **Duplicate** makes a map of your own
- A content pack is installed by itself: publish it or share its ZIP on its own, and whoever installs it finds its classes, monsters, buildings and strongholds in their own games, with no map needed. A map or campaign that places something from a pack requires that plugin: publish the pack first (the publish window then suggests the pack's Workshop item as a required item)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Town beautification

**Tools**

Choose from 16 decorations at fixed prices of 10, 25 or 50g. A lantern signpost or courtyard dovecote costs 10g. A harvest cart or brass armillary sphere costs 25g. Each has four orientations. Eight road appearances are free. Moving, turning and recolouring are free. Removing an object refunds half its purchase price, rounded down.

Decorations: no services, collision, income or combat benefits, but each one sees a little way around it. Move and rotate for free.

Fountains, gardens and belfries appear as icon-and-price entries in the same Town beautification → Decorations list. Selecting one uses normal building placement and retains its functions, prices and unlock restrictions. The standard road is in Free roads.

Select a decoration to place it, or drag a road stroke and release to apply. Hold the right mouse button and drag to pan without leaving the tool. Select → Move edits an existing object. R rotates, Esc cancels, Delete removes the selected decoration, and Ctrl+Z / Ctrl+Y undo or redo road appearance edits. New roads remain after undo. The map editor uses the same tools and saves authored decorations with no refund value.

Free road appearances use ordinary road speed. Drag and release to paint; clearing keeps the road. Road surfaces follow slopes and changes in terrain height.
<!-- town-beautification:end -->

## Read next

- [Why can I see the goal but nobody can reach it?](../systems/maps.md)
- [How do I test my first mission?](creator-tutorial.md)
- [Why did enabling a pack change nothing?](plugins.md)
- [Wayward Crown Player Guide](../index.md)
