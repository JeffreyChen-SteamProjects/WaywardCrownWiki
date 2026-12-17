# Wayward Crown Wiki

The wiki of **Wayward Crown**, a kingdom game in which the heroes decide for themselves and the crown
steers them with bounties, buildings and gold.

**Read it here: <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/>**

## What is in it

The wiki has three parts, each with the same pages in every language:

| Part | Pages |
|---|---|
| Playing the game (`gameplay/`) | Getting Started, Adventurers, Bounty System, Buildings, Enemies, Equipment and Shops |
| How the game works (`systems/`) | Campaign Mode, Combat System, Enemy Strongholds, Random Events, Maps and Terrain, Research and Skills |
| Making content (`development/`) | Creator Tutorial, Map and Campaign Editors, Internationalization, Plugin Development |

## Languages

It is written in fifteen languages. Each has its own front page:

| Language | Address |
|---|---|
| English | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/> |
| 繁體中文 | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/zh_TW/> |
| 简体中文 | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/zh_CN/> |
| 日本語 | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/ja/> |
| 한국어 | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/ko/> |
| Deutsch | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/de/> |
| Français | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/fr/> |
| Español | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/es/> |
| Italiano | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/it/> |
| Português (Brasil) | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/pt_BR/> |
| Русский | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/ru/> |
| Polski | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/pl/> |
| Türkçe | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/tr/> |
| ไทย | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/th/> |
| Tiếng Việt | <https://jeffreychen-steamprojects.github.io/WaywardCrownWiki/vi/> |

## How this repository works

```
docs/                    the pages as Markdown
  index.md               English front page; the English pages sit at the root
  gameplay/ systems/ development/
  zh_TW/ zh_CN/ ja/ ...  one folder for each other language, with the same layout
wiki/                    the site build (Starlight)
  astro.config.mjs       site address, base path and output folder
  navigation.mjs         the languages and the sidebar
.github/workflows/
  pages.yml              builds and publishes the site
```

- `docs/` holds the pages as Markdown: English at its root, one folder for each other language.
- `wiki/` builds them into a site with [Starlight](https://starlight.astro.build/); `npm ci` then
  `npm run build` in that folder writes the site into `site/`.
- Every push to `main` builds the site and publishes it with GitHub Pages
  (`.github/workflows/pages.yml`); it can also be started by hand from the Actions tab.

## Building it yourself

You need Node.js 22.12.0 or later (the publishing workflow uses Node 22).

```bash
cd wiki
npm ci
npm run build     # writes the site into ../site
npm run preview   # serves the built site locally
npm run dev       # live preview while editing
```

The site is built for the address above, so every link in it starts with `/WaywardCrownWiki/`.

## Corrections

The pages are written alongside the game and sent here from the game's own repository, so a change
made in this repository is replaced by the next edition. Found a mistake? Please open an issue.

## License

GNU General Public License v3.0. See [LICENSE](LICENSE).
