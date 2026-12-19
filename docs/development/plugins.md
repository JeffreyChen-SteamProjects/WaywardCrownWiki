---
title: "Plugin Development"
description: "Why did enabling a pack change nothing?"
---

## Why did enabling a pack change nothing?

Validate the local project and its dependencies, then start a fresh game. Give new content its own ID. Use an override only when you intend to change an existing definition. Steam Workshop steps apply to editions that include Workshop.

<nav class="guide-links" data-search="Search" aria-label="Read next">

[Creator Tutorial](creator-tutorial.md)  ·  [Internationalization](i18n.md)  ·  [Map and Campaign Editors](editors.md)

</nav>

**Local projects** → **Validate content** → **Playtest**

Changes take effect on your next game. The current session keeps its loaded content.

New definitions use a namespaced ID and a built-in behavior template. Overrides keep the built-in ID and affect existing content.

## Create and test

Open Creator / Workshop from the main menu, Map Manager or Plugin Manager. Create a single map, two-level campaign, plugin or linked boss tutorial; edit, save, validate and test offline. The workspace includes local projects, subscriptions, your publications, the browser and tasks. The Kingdom mission template creates a one-level kingdom campaign with a briefing, flags, waves and a named boss. Import a ZIP, a map file or a project folder with Import content or by dropping it on the workspace; Export… writes a ZIP or a folder, and Open folder shows a project's files. Both ask for a folder (the last one is offered again), a name already used there becomes name-2, name-3…, and nothing is written into content Steam downloaded. Each project is listed with its preview, kind, version, author, whether this game can load it and how its last check went; every list has a search and a kind filter and says why it is empty, and the selected project's details give its licence, game versions, requirements and folder. New project lists the templates with what each creates and shows where the project will go before anything is written. Validation warns about strongholds, chests and placed bosses heroes cannot walk to from the castle (an error when the victory needs them) and keeps a map to 64 strongholds, 256 chests and 32 placed bosses; double-clicking a problem on a map tile opens the editor there. The map and campaign editor opens in a window of its own that loads only the project's dependencies, so content the player has installed neither shows up in it nor gets in the way; it saves to the project itself. Validation, export, playtest and publishing wait while the project has unsaved changes in an editor the workspace opened: they use the saved files. In the plugin editor a boss's phases are a table (the health at which each begins, its skills), and a skill's count, limit and telegraph have fields of their own. The plugin editor keeps a draft of unsaved work a moment after each edit, beside the settings and outside the project; opening the project again after a crash offers it back. In the plugin editor, Duplicate copies a definition under a new ID, a definition another one names cannot be deleted until that use is gone, and Copy built-in… adds a complete copy of one of the game's actors under its own ID, which replaces the original where it is used without touching the game's files. Classes, enemies, buildings, strongholds and research have a properties form (stat ranges and growth, gold dropped, prices, the class a building recruits, who a stronghold sends, what a research applies to) that greys values taken from the base definition and marks one out of the game's bounds or naming an unknown ID at once; dependencies are edited in a table. The Assets tab takes files dropped on it, shows each image's visible area against the game's size and memory limits, previews it as terrain or icons, keeps a source and credit line, lists and sets which definitions use it, renames a file with all its uses, refuses to remove one still in use, and re-points fields that name a missing file. A playtest opens with a list of what it loaded (each plugin in load order with the definitions it added or replaced, and any plugin skipped with why); the workspace shows the same list and puts a skipped definition of the tested plugin in its problem list, where opening a problem in a definition table takes you to that definition in the plugin editor.

Importing a folder or a ZIP, and making an editable copy, give the copy a project ID of its own, rename its own references to match, keep the author, source and licence, and take no updates from the original's Workshop item. Steam originals stay read-only. File paths, file budgets, lists and trigger loops are checked; an empty license grants no redistribution permission. Publishing a copy shows in its review where it came from (the original's project, version, author and item page) and the original author's terms, and it is submitted only once you confirm that you keep that attribution and follow those terms or, when the original gives no license, that you have its author's permission; a license that was not given always reads as no permission to share. A copy names its original in its details and says when the subscribed original has moved on, and the tooltips of Create local editable copy, Export… and Unsubscribe say what each one does.

Publishing requires Steam: prepare the page and preview, review a fixed snapshot of the files, then explicitly submit. Tasks continue when the view closes; preparation can be cancelled, while submitted/unknown results need task status or resynchronization before retry. A publication belongs to one Steam account, app and project. Preview images must be smaller than 1 MiB. The publishing wizard saves separate page text for each language and the item's details, can crop the main preview to a square, and manages up to eight additional screenshots with ordering/removal. Existing publications support page/dependency-only updates without resending content; previews are included in the reviewed snapshot. Publish required plugins first and confirm their same-app item IDs in the map/campaign review. The wizard can make the main preview from the project itself (a map's terrain with its castle, strongholds and chests, a campaign's first levels, a plugin's own pictures, each with the title), shows the preview as it will be uploaded with its size, draws an optional caption along the bottom of each screenshot, and says which images a draft named are gone. Its three steps (page, dependencies and versions, review) are walked with Back and Next (Alt+Left, Alt+Right); a problem takes you to its step and outlines the field until it is edited, and the review counts the files added, changed and removed since the last publication. A failed task says what kind of trouble it hit (permission, the Workshop agreement, space, a busy Steam, a timeout, Steam offline, the checks, an unknown result, an interruption), what to do next, and a code such as WS-PERM-R15 that names no account, item or file. Selecting one of your items under My publications shows its visibility, version, creation and update times and size, the local project linked to it, and one list of what an update from that project would change: page fields, files and required items. Selecting an item in the browser shows its description (or that Steam gave none) and two parts kept apart: what Steam says (kind, required items, the game branches the author allows, the version its publication recorded, update time, size, votes) and, once Steam has installed it, what its own project details say (project and version, whether this build can run its game versions, the projects it requires, what it may change). Nothing Steam did not give is filled in. A subscribed item is used only after Steam has installed it and it passes a check: its project details read for this game, and every project it requires is installed at an accepted version without a cycle (a project two items give is kept by your own plugin, else by the oldest item). An item Steam is updating stays in use at its installed version. The Subscriptions tab lists every subscribed item with where it stands (waiting for Steam, downloading with its bytes, waiting to be checked, available, missing what it requires, or failed and why), and the browser says the same for the selected item; a download Steam could not finish, such as on a full disk, is not asked for again until you press Retry download. Before a save loads, the game checks the content it was made with: when a project it used was updated, turned off, unsubscribed or cannot be used, or other content is enabled, it names each one and, after asking, loads the save from its retained copy, or says why it cannot load (no usable copy, a game update, another Steam account or app, Steam not running) and where to put it right; the save file and the game in progress stay as they were. Retained content… in the Subscriptions tab lists those copies with the saves that rely on them, checks them and removes the unused ones; a copy a save relies on goes only after a confirmation naming the saves, and the one the running game uses never. Item and project details also name this game's own version and its Steam branch, and Open item page in the Subscriptions tab shows an item that cannot be used; when Steam switches the game to another branch while it runs, a notice says so and nothing restarts on its own. A page's tags are its kind plus any of Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; the page step lists the languages you wrote pages for (any other Steam language shows the default page), and for an item you already published, Import page from Steam… compares Steam's page with your draft field by field and takes only the fields you tick. Without Steam, subscribed items are not loaded and retained copies are not used, since both belong to a Steam account and app (the Demo and the full game are separate apps, each with its own items, drafts and content profiles); a save that needs them says so, and making, checking, playtesting, exporting and importing your own projects all work offline. While a playtest runs it measures its tick time, memory and sprite atlas, and the workspace adds them to the playtest report graded as fine, worth watching or too heavy, with what helps; a failed upload's explanation names Steam's limits when the content or the quota is the trouble, and a finished one reminds you to subscribe and check that it loads, since publishing does not test that. An upload is given up only after five minutes without progress, and finished or cancelled tasks leave the list a week later; playtest sessions no running game uses are removed as new ones start, Enter on a local project opens its editor, and these windows fit a 1280 × 720 screen in every language.

## Examples

The plugin editor writes a plugin's files for you. Its **Advanced** view shows each definition as text, for example a slime of your own with more health, built on the game's:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

a skill that strikes everything within 5 tiles:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

and a named boss on that slime, which starts casting the skill at half its health:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

A map places that boss as a named encounter and wins with *Defeat a named boss*; under **Dependencies** it asks for the plugin by its project ID and a version range such as `>=1.0.0, <2.0.0`.

## Definitions and dependencies

Versioned plugins add independent namespaced classes, enemies, buildings and strongholds using built-in behavior templates, plus skills, research, events, named bosses, assets and languages. New IDs take the form `namespace:name`; keeping a built-in ID overrides the game's own content. The game's own files are never changed. Appearance-only skins replace actor or terrain art while keeping gameplay values unchanged. A player building can carry an effect: one attack, heal, shield or status skill that it casts on the enemies or heroes in range on a fixed schedule once it reaches a set level. A pack whose capabilities are only assets and languages may hold only skins and languages, and art or a sound the game cannot use leaves the built-in one in place.

To change only some numbers of a hero class, a monster or a named boss that the game or a required plugin already has, keep its ID and mark the entry `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Only the numbers given change (stats and their ranges, leanings, rewards and resistances); its name, art and skills stay as they are. Adjustments from several plugins apply in load order, and the project declares the overrides capability.

Every project records its project ID, author, version, supported game versions, assets and dependencies. Content loads in a fixed order that follows its dependencies; a missing or conflicting dependency, or a loop of them, stops it loading. Older projects keep their format and order. Profiles preview overrides and apply to the next game. Content profiles list the selected plugins in load order, each with where it comes from and which version is installed, used by the running game and selected next; Move up and Move down change the order only where dependencies allow, and the order applies to the next load in the same Steam account and app. Before anything changes the profile lists what applying would enable or disable, with the maps, campaigns, plugins and saves that use a plugin being disabled; double-clicking a problem finds its plugin, a map or campaign can suggest the plugins it needs, and a subscribed item that is not offered, such as a copy of one of your own plugins, says why.

## Assets and budgets

| What | Assets and budgets |
|---|---|
| Skills | attack, heal, shield, status, summon |
| A class's skill tree | passive skills, any number and several at a level; each is learnt at its level once the hero has the skills it requires (skills of the same class, never in a ring) |
| A class's active skills | nodes of the same tree: a first one (a root) and up to 12 that grow from the tree. Each is a skill of the plugin's (never a summon), learnt at its level once the hero has every skill it requires (up to 8 of the class's skills, passive or active; none for the first), and each waits on its own cooldown. Without a first active skill the class keeps its base class's |
| A monster's own skills | up to 4 skills an ordinary monster casts (attack, heal, shield, status or summon; each on its own cooldown, only with a hero in its sight, a heal excepted; a warned one is marked on the ground first), and one status skill its blows and its shots leave on the hero they land on. A named boss casts by its phases instead |
| A building's effect | a skill with attack, heal, shield or status (never summon), cast every 2 seconds to 12 minutes from building level 1–3; statuses do not stack |
| Research | changes a stat |
| Castle paths | a path's buildings (the game's or the plugin's own), its effects and what it adds at castle level 3, by the names the game's own paths use, and none or two or more specialities. A path with a built-in path's ID replaces that path whole; a new ID adds a path, listed after the game's and offered wherever paths are. Its texts are written in the plugin editor in each of the plugin's languages. A kingdom whose path is no longer loaded plays as one that has taken none, and its save keeps the choice |
| Events | gold, enemy wave, stat boost |
| Bosses | 1–8 phases; optional stats of its own (health, attack, defence); a name may be a language key |
| Skins | terrain, hero classes, monsters, buildings, enemy strongholds; appearance only |
| Art and sound by kind | hero classes and monsters: an animation sheet or a sprite, and a sound; buildings: a sprite and an icon; enemy strongholds: a sprite; skills: an effect; terrain skins: a sprite (drawn opaque); a skin of a unit or a building: as what it dresses; anything else is unused and warned about |
| Plugin art and sounds | 256 MiB of decoded images (width × height × 4) for all enabled packs, a file counted once, past it the built-in art; 64 MiB of plugin sounds kept in memory |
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

## Game version compatibility

**Supported game versions** limits the releases of the game a project accepts. `*` accepts any, older projects included. A particular range is accepted only by a release of the game that states its version and matches it; otherwise checking, loading and publishing are refused. For now, use `*`: the game does not yet state a release version that a range could match. A project's own version and Steam branch names are not the game's version.

## Read next

- [How do I test my first mission?](creator-tutorial.md)
- [How do I change the game language?](i18n.md)
- [How do I make a playable map?](editors.md)
- [Wayward Crown Player Guide](../index.md)
