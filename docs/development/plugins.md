---
title: "Plugin Development"
description: "Why did enabling a pack change nothing?"
---

## Why did enabling a pack change nothing?

Changes to your content start with the next game. The game you're in keeps what it loaded. Validate the project and its dependencies, then start a new game.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Creator Tutorial](creator-tutorial.md)  ·  [Localization](i18n.md)  ·  [Map and Campaign Editors](editors.md)

</nav>

**Local projects** → **Validate content** → **Playtest**

## Create and test

Open **Creator & Steam Workshop** from the main menu, the Map Manager or the Plugin Manager. The [Creator Tutorial](creator-tutorial.md) goes through each template. You can make, check, playtest, import and export your own projects without Steam.

### Projects

- **Local projects** shows each project's last check and whether this game can load it. Select one to see its license, game versions, requirements and folder.
- **Import content** takes a ZIP, a map file or a project folder. You can also drop one on the workspace.
- **Export…** saves a ZIP or a folder. **Open folder** shows a project's files.
- If a name is already used in the folder you choose, the new one becomes name-2, name-3 and so on. You can't choose the folder Steam downloads content to.
- Press Enter on a local project to open its editor.
- Save in the editor first. Validation, export, playtest and publishing wait while there are unsaved changes.

### Validation and playtest

- A map can have up to 64 strongholds, 256 chests and 32 placed bosses.
- If heroes can't walk from the castle to a stronghold, chest or placed boss, you get a warning. It's an error if the victory needs it.
- File paths, file limits, lists and trigger loops are checked too.
- Double-click a problem to open the map tile or the definition it's about.
- A playtest starts with a list of the plugins in load order, what each added or replaced, and which were skipped and why.
- While the playtest runs, its report grades tick time, memory and the sprite atlas as fine, worth watching or too heavy, and says what helps.

### The plugin editor

- **Duplicate** copies a definition under a new ID.
- You can't delete a definition while another one uses it.
- Classes, enemies, buildings, strongholds and research have a properties form for stat ranges and growth, gold dropped, prices, the class a building recruits, who a stronghold sends and what a research applies to. An unknown ID is marked at once.
- A boss's phases are a table: the health each one starts at, and its skills. A skill's count, limit and telegraph delay have their own fields.
- Unsaved work is kept as a draft. After a crash, open the project again to restore it.

On the **Assets** tab:

- Drop files to import them. Each image's visible area is shown against the size and memory limits, and you can preview it as terrain or an icon.
- Each file has a source and credit line, and a list of the definitions that use it. You can change that list.
- Renaming a file updates everything that uses it. A file in use can't be removed.
- If a field names a missing file, you can point it at another one.

### Copies

- An imported folder or ZIP, or a copy made with **Create local editable copy**, gets its own project ID. It keeps the author, source and license, and gets no updates from the original's Workshop item.
- The Steam original stays read-only.
- An empty license means you have no permission to share it.
- When you publish a copy, the review shows the original's project, version, author, item page and terms. To submit, confirm that you keep the attribution and follow the terms. If there's no license, confirm that you have the author's permission.
- A copy's details say when an original you subscribe to has been updated.

### Publish

Publishing needs Steam and an edition of the game with Workshop.

1. Publish any required plugins first.
2. On the page step, write the title and text. You can write a page for each language. Players using any other language see the default page.
3. Add a preview image under 1 MiB. You can make one from the project or crop one to a square.
4. Add up to eight more screenshots if you like. You can reorder them and put a caption along the bottom.
5. Pick tags besides the project's kind: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. On the dependencies step, confirm the item IDs of the required plugins. They must belong to the same app.
7. On the review step, check the files added, changed and removed since the last publication.
8. Click **Submit publication**. It sends exactly what you reviewed.
9. Subscribe to your item and check that it loads. Publishing doesn't test that.

- Back and Next (Alt+Left, Alt+Right) move between the steps. A problem takes you to its step and outlines the field.
- The upload goes on if you close the window. You can cancel only while it's preparing.
- An upload is given up after five minutes without progress.
- A failed task says what went wrong and what to do next, with a code such as WS-PERM-R15. If the content or your quota is too big, it lists Steam's limits.
- If the result is unknown, click **Check on Steam** before you retry.

To update an item:

- Select it under **My publications**. You see which page fields, files and required items an update would change.
- You can update only the page, previews and dependencies, without sending the content again.
- **Import page from Steam…** compares Steam's page with your draft. Tick the fields you want to take.

### Subscribed items

- Select an item in **Browse Workshop** to see its description and required items. Once it's installed, you also see whether this game can run it and what it may change.
- An item is used once Steam has installed it and it passes a check. This game must be able to read it, and every project it requires must be installed at an accepted version, without a loop.
- If two items have the same project, your own plugin is used first, then the oldest item.
- While Steam updates an item, the installed version stays in use.
- **Subscriptions** shows each item's state: waiting for Steam, downloading, waiting to be checked, available, missing something it requires, or failed and why.
- If a download fails, for example on a full disk, fix the cause and press **Retry download**.
- **Open item page** shows an item that can't be used.
- Without Steam, subscribed items aren't loaded.
- The Demo and the full game are separate apps. Each has its own items, drafts and content profiles, and so does each Steam account.

### Saves and changed content

- Before a save loads, the game checks the content it was made with. It lists every project that was updated, turned off, unsubscribed or can't be used, and any other content that's now on. If you agree, the save loads from its retained copy.
- If it can't load, the game says why: no usable copy, a game update, another Steam account or app, or Steam isn't running. The save file and the game in progress don't change.
- **Retained content…** in **Subscriptions** lists the copies and the saves that need them. Remove the ones you don't need there. Removing one that a save needs asks first. You can't remove the copy the running game uses.

## Examples

The plugin editor writes a plugin's files for you. **Advanced** shows each definition as text. This is a slime with more health, built on the game's own:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

This skill hits everything within 5 tiles:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

This named boss uses that slime, and starts casting the skill at half its health:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

To use the boss on a map, place it as a named encounter and set the victory to *Defeat a named boss*. Under **Dependencies**, add the plugin's project ID and a version range such as `>=1.0.0, <2.0.0`.

## Definitions and dependencies

- A plugin can add classes, enemies, buildings, strongholds, skills, research, events, named bosses, assets and languages.
- A new definition has its own ID, `namespace:name`, and builds on one of the game's behavior templates.
- A definition that keeps a built-in ID overrides the game's own. The game's files never change.
- A skin changes how an actor or terrain looks, and none of its numbers.

To change only some numbers of a hero class, monster or named boss from the game or a required plugin, keep its ID and add `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- You can change stats and their ranges, leanings, rewards and resistances. Name, art, skills and any number you leave out stay the same.
- Adjustments from several plugins apply in load order.
- The project must declare the overrides capability.

Content loads in the order its dependencies need. If a dependency is missing, conflicts or forms a loop, the content doesn't load. Older projects keep their format and order.

**Content profiles** sets what the next game loads:

- It lists the selected plugins in load order, with the version installed, in use now and selected next.
- **Move up** and **Move down** change the order where dependencies allow it. The order is kept for the same Steam account and app.
- Before you apply, it lists what turns on or off, and which maps, campaigns, plugins and saves use a plugin you're turning off.
- Double-click a problem to find its plugin. A map or campaign can suggest the plugins it needs.
- If a subscribed item isn't offered, it says why. For example, it's a copy of one of your own plugins.

## Assets and budgets

| What | Assets and budgets |
|---|---|
| Skills | attack, heal, shield, status, summon |
| A class's skill tree | any number of passive skills, several at the same level if you like |
| A class's active skills | a first one, and up to 12 more in the same tree |
| A monster's own skills | up to 4 it casts, and one status skill its hits leave on a hero |
| A building's effect | one attack, heal, shield or status skill, cast every 2 seconds to 12 minutes from building level 1–3 |
| Research | changes a stat |
| Castle paths | buildings, effects, what it adds at castle level 3, and either no specialities or two or more |
| Events | gold, enemy wave, stat boost |
| Bosses | 1–8 phases; optional health, attack and defense of its own; a name may be a language key |
| Skins | terrain, hero classes, monsters, buildings, enemy strongholds; appearance only |
| Art and sound by kind | see the list below |
| Plugin art and sounds | 256 MiB of decoded images for all enabled packs; 64 MiB of sounds kept in memory |
| A pack of art and languages only | skins and languages only; other definitions are refused |
| Animation sheet | PNG: 24 columns × 5 rows |
| Sprite, icon, skill effect | PNG; 8192 px a side, 16 million pixels |
| Sound | WAV; mono or stereo, at most 30 seconds |
| Anchor | 0–1 across, 0–1 down |
| Effect frames | 1–64 |
| Preview | under 1 MiB |
| Portable project | at most 2048 files, 64 MiB in all, 16 MiB a file |
| Map | at most 2048 tiles a side |
| Campaign | at most 127 level maps |
| A trigger's wave | 1–32 enemies, marching on the castle or the road |
| A trigger's revealed ground | a radius of 1–40 tiles |
| A trigger's bounty | a reward of 1–99999 gold, a deadline of 0–6000 ticks (20 minutes) |
| A class's exploring range | 10–400 tiles |
| A class's retreat point | 15%–50% of its health |
| A class's leanings (exploring, hunting, stealing, supporting, each kind of flag and errand) | 0–3 |

Skills:

- A hero learns a skill at its level, once they have the skills it requires. Those must be skills of the same class, and can't form a loop.
- An active skill is one of the plugin's skills, but never a summon. It can require up to 8 of the class's skills, passive or active. The first one can't require any. Each has its own cooldown.
- A class with no first active skill keeps its base class's.
- A monster's cast skills can be attack, heal, shield, status or summon, each with its own cooldown. Except for heals, it casts only with a hero in sight. A warned skill marks the ground first. Named bosses cast by phase instead.
- A building's effect is cast on enemies or heroes in range. Statuses don't stack.

Castle paths:

- A path can use the game's buildings or the plugin's own. Effects have the names the game's own paths use.
- A path with a built-in path's ID replaces that whole path. A new ID adds a path after the game's.
- Write its texts in the plugin editor, in each of the plugin's languages.
- If a kingdom's path is no longer loaded, it plays as if it has no path. The save keeps the choice.

Art and sound by kind:

- Hero classes and monsters: an animation sheet or a sprite, and a sound.
- Buildings: a sprite and an icon.
- Enemy strongholds: a sprite.
- Skills: an effect.
- Terrain skins: a sprite, drawn opaque.
- A skin of a unit or building: the same as what it dresses.
- Anything else isn't used, and gives a warning. If the game can't use a picture or sound, it uses the built-in one.
- An image counts as width × height × 4 toward the 256 MiB, once per file. Past the limit, the built-in art is used.

## Game version compatibility

**Supported game versions** sets which releases of the game accept the project. For now, use `*`, which accepts any. The game doesn't state a release version yet, so a project with a range can't be checked, loaded or published. The project's own version and Steam branch names don't count as the game's version.

## Read next

- [How do I test my first mission?](creator-tutorial.md)
- [How do I change the game language?](i18n.md)
- [How do I make a playable map?](editors.md)
- [Wayward Crown Player Guide](../index.md)
