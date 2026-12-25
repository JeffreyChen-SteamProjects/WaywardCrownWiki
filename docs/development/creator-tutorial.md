---
title: "Creator Tutorial"
description: "How do I test my first mission?"
---

## How do I test my first mission?

Copy a sample and keep one victory condition. Do something that shouldn't win, then complete the goal. If only the second wins, add another wave.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Map and Campaign Editors](editors.md)  ·  [Plugin Development](plugins.md)  ·  [Localization](i18n.md)

</nav>

**Frostfang sample (content pack + map)** → **Validate content** → **Playtest**

Start in **Creator & Steam Workshop** (main menu, Map Manager or Plugin Manager). Only publishing needs Steam.

## The common steps

1. **New project**: pick a template, a name and a folder. The dialog shows where the project will go.
2. **Edit project**: change it, then save. Checks, playtests and publishing use the saved files.
   - A plugin opens in the plugin editor.
   - A map or campaign opens with **Open Map / Campaign Editor**, in its own window, with only the content the project requires.
3. **Validate content**: each problem says where it is. Double-click one to open the editor there.
4. **Playtest**: a separate game with only this project and what it requires. The report lists what loaded. While the game runs, it also grades tick time, memory and the sprite atlas from fine to too heavy.
5. **Export…**: save a ZIP or a folder to keep or share. The project ID stays the same.
6. **Publish to Workshop**: start Steam first.
   - Choose **Private** for a first test.
   - Click **Check and review**, then **Submit publication**. Nothing is sent to Steam before that.
   - Publishing doesn't test whether the item loads. Find it under **Browse Workshop**, click **Subscribe**, and wait until **Subscriptions** shows it as available.

## Frostfang sample (a finished content pack and its map)

- The pack has a hero class (the Frost Warden), a monster (the Rime Yeti), the hall that recruits the class, the den the monster comes from, two skills, a research and a named boss. Each has its own art and sound.
- The map requires the pack. You win by defeating the boss.
- **New project** has finished examples of other Workshop categories too, named **Sample:** and the category. Each is copied as your own project.

1. Open the map in the terrain editor and press **Objects…** to see which of the game's definitions each one builds on. Change a number or a name, save, and place the result on the map.
2. Press **Test play**. It saves the map, then plays it with the pack and nothing else of yours.
3. Publish the pack first, then the map. The publish window suggests the pack's Workshop item as a required item.

## Map

A 32×32 map with a castle, a chest of 100 gold two tiles east of it, and 500 starting gold. You win by collecting the chests.

1. In the terrain editor, paint terrain and place buildings, strongholds and chests. Save.
2. **Validate content** warns about a stronghold, chest or boss heroes can't reach from the castle.
3. Raise **Project version** whenever you publish a change. Saves made with the old version keep a copy of it.

## Campaign

Two levels, each with its own map. Both maps have the same castle and chest. The campaign file sets the order, and each level's title, story text and starting gold.

1. Open the campaign panel in the terrain editor. Set the level order, victories, story text, carry-over and triggers.
2. **Playtest** can start at any level.
3. If a level uses a plugin's units, add that plugin's project under **Dependencies** with a version range such as `>=1.0.0, <2.0.0`.

## Kingdom mission (single level: briefing, bounties, waves, boss)

One kingdom level with a briefing, a town, a lair, the crown's Explore, Kill and Defend flags, two announced waves, a named boss and an optional find. Open it in the campaign panel, then follow the common steps.

## Plugin

The template has a hero class, an enemy, a building that recruits the class, a stronghold that sends the enemy, a skill, a research, an event, a named boss, a tile skin and an English language file. All of them use the project's own namespace.

1. Edit in the **Objects** tab.
   - Pick a kind in the bar. Definitions are listed with the name and picture the game gives them, and the selected one is previewed.
   - **New…** adds a definition: choose what it builds on and name it.
   - Choose or import art and sound in the definition's own rows.
   - In the properties form, gray values come from the base definition. A value outside the game's limits is marked at once.
   - Each of the plugin's languages has a row under the name. **Add language** adds a language to the plugin.
   - A castle path has tables for its effects and specialities, and rows for its other texts.
   - **Advanced** shows the row for adding by ID and the definition's JSON.
2. Drop image files on the **Assets** tab. Each is shown against the size and memory limits. The template's tile skin uses `preview.png` as an example sprite; replace it here.
3. Override the game's own content if you need to.
   - **Copy built-in…** adds a full copy of one of the game's actors under its original ID. Your copy replaces the original wherever it's used.
   - A definition with a built-in ID (for example `SLIME` with base `SLIME`) changes the game's own slime while the plugin is on.
   - **Content profiles** shows which plugin's override wins.
4. Set the versions. **Project version** is the project's own. **Supported game versions** is the range of game versions it accepts (`*` for any).

## Boss tutorial (plugin + two-level campaign)

A folder with a plugin and a two-level campaign that requires it. You win the second level by defeating the plugin's named boss.

1. The campaign's **Dependencies** name the plugin's project and version, so a playtest loads the plugin too.
2. Publish the plugin first, then the campaign. The publish window suggests the plugin's Workshop item as a required item.
3. Raise the plugin's **Project version** with each change. Keep the campaign's version range wide enough to accept it.

## Optional relic author data

A map or a campaign level can have up to two relic sites. Set them in the relic editor (**Relic branches**).

- A site is an ancient beacon, a sealed tomb or a lost station, set on a building already on the map.
- A site offers at most two decisions, from its fixed options. Anything else is refused.
- Finding a site costs nothing and starts no deadline.

## Optional Goblin logistics

A map or a campaign level can let up to four of its Goblin Tents build outposts. A tent you leave out raids as usual.

What the goblins do:

- A supply courier and its escorts walk to the site. Work starts when the courier arrives, and needs a living worker.
- Convoys, escorts, defenders and raids share one unit budget: at most four cycles and 64 new units per source.
- Players can post a kill bounty on a courier they've scouted. Killing it cancels that cargo and delays production. Its escorts keep fighting.
- An outpost can be attacked while it's being built. It has no new defenders until it's finished.
- Destroying an outpost delays and weakens raids that haven't left yet. They gather at the main lair again.
- Destroying the main lair stops new production. Living units and outposts stay.
- Outposts and their ruins don't count toward victory.

Set it up in the **Lair expansion** form, in the map or campaign editor:

- Choose up to four Goblin Tents already on the map.
- Set the protection, preparation, delivery, construction, muster and cooldown times, in game seconds and steps of 0.2.
- Set the cycles, the shared unit budget and the escorts.
- Mark up to eight forbidden rectangles per source.
- Set the map outpost limit, from one to four. A convoy takes a slot before it leaves, and an outpost keeps it until it's destroyed. With no slot free, other sources wait and send no units.
- Clear every source on a map to turn expansion off.
- A campaign level can turn expansion off even if its map has it on. If it doesn't, and its own list is empty, it uses the map's settings.
- Duplicate or missing sources, and rectangles outside the map, are refused before saving.

A warned monster or boss skill can have a cast range (1–32 tiles) for choosing its target. The radius is still the area it hits. If the caster dies, the warning is cancelled.

The **Enemy supply intelligence** map layer shows the lairs, outposts, convoys and routes as the kingdom last saw them, with at most sixteen waypoints a route. Scouting again updates it.

In Sandbox Mode, **Goblins build outposts** is on by default. Campaigns use their own settings instead.

## What templates never hold

A template has no real Workshop item ID, Steam account or absolute path. Your computer makes the project ID, and file names are relative to the project.

## Read next

- [How do I make a playable map?](editors.md)
- [Why did enabling a pack change nothing?](plugins.md)
- [How do I change the game language?](i18n.md)
- [Wayward Crown Player Guide](../index.md)
