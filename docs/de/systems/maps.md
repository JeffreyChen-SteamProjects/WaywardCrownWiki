---
title: "Karten und Gelände"
description: "Warum ist das Ziel unerreichbar?"
---

## Warum ist das Ziel unerreichbar?

1. Kamera: Rechte Maustaste gedrückt halten und ziehen zum Schwenken. Mausrad drehen zum Zoomen.

2. Dunkles Gelände ist unerforscht. Helden lichten den Nebel im Vorbeigehen, und Waldläufer dringen am weitesten vor. Aufgedecktes Gelände bleibt sichtbar, Monster erscheinen jedoch nur dort, wo gerade ein Held hinsieht.

3. Dein Königreich hat ein Nest gesichtet. Klicke auf „Ebenen“ (M), um Kartenüberlagerungen einzublenden: bekannte Bedrohungen, Versorgung, Gold unterwegs, Bauarbeiten und Zauberreichweite.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Gebäude](../gameplay/buildings.md)  ·  [Feindliche Festungen](enemy-buildings.md)  ·  [Karten- und Kampagnen-Editor](../development/editors.md)

</nav>

## Geländearbeiten

Markiere Felder auf der Karte, und die passenden Arbeiter erledigen den Rest. Das Gold wird beim Markieren gezahlt und bei Abbruch vor Arbeitsbeginn vollständig erstattet.

Wähle ein Vorhaben, dann klicke ein Feld an oder ziehe über die Karte.

| Name | Funktion |
| --- | --- |
| Straße | Dorfbewohner verlegen eine Straße auf offenem, unbebautem Boden. |
| Gras | Druiden verwandeln Sand, Schnee, Schlamm, Wiese oder Wald in offenes Grasland zurück. |
| Baum | Druiden lassen Bäume wachsen und machen das Feld zu Wald, der Bewegungen verlangsamt und die Sicht versperrt. |
| Pflanzen | Druiden säen Wildblumen und Gesträuch auf offenem Boden. |
| Berg | Zwerge türmen offenen Boden zu Bergen auf, über die man nur langsam kommt. Angrenzende Bergfelder wachsen gemeinsam höher. |
| Graben | Zwerge graben sich durch Fels neben einem Stollen oder einem anderen markierten Feld. Zum Markieren in den Untergrund wechseln. |
| Mine | Ein Berg liefert sechs Jahreszeiten lang je 20 Gold. |
| Tunnel | Eine Straße durch ein Bergfeld schlagen. |
| Passwehr | Pass pflastern. Posten und Türme verlangsamen Feinde. Leuchtfeuer erhöhen die Reichweite, Bastionen die Wirkung. |
| Zugbrücke | Am Ufer 1–4 Wasserfelder überbrücken. In der Übersicht bedienen. Nach vier Jahreszeiten am selben Ufer reparieren. |

## Geländetypen

| Gelände | Begehbar | Bewegungskosten | Lage | Feind-Spawns |
|---------|----------|-----------------|-----------|--------------|
| **Grasland** | Ja | 1 | Eben | Riesenratte, Bandit, Harpyie |
| **Wald** | Ja | 2 | Leicht erhöht | Schleim, Zombie, Schattenwolf, Riesenspinne, Dunkler Kultist |
| **Gebirge** | Ja | 3 | Hoch | Goblin, Skelett, Drache, Ork-Schläger, Goblin-Bogenschütze, Troll |
| **Wasser** | Nein | — | Tief | — |
| **Stadt** | Ja | 1 | Eben | — |
| **Straße** | Ja | 1 | Eben | — |
| **Sumpf** | Ja | 3 | Leicht abgesenkt | — |
| **Wüste** | Ja | 2 | Leicht erhöht | Sandgeist |
| **Schlamm** | Ja | 2 | Leicht abgesenkt | — |
| **Schnee** | Ja | 1 | Leicht erhöht | Riesenratte, Bandit, Harpyie |
| **Hügel** | Ja | 1 | Erhöht | Riesenratte, Bandit, Harpyie |
| **Ödland** | Ja | 2 | Leicht erhöht | Sandgeist |
| **Blumenwiese** | Ja | 1 | Eben | Riesenratte, Bandit, Harpyie |
| **Prärie** | Ja | 1 | Eben | Riesenratte, Bandit, Harpyie |

:::tip[Bewegungskosten]
Niedrigere Werte bedeuten schnellere Bewegung. Straße und Stadt haben die niedrigsten Bewegungskosten (1), während Gebirge und Sumpf die höchsten haben (3). Guter Einsatz von Straßen kann die Reiseeffizienz der Abenteurer erheblich verbessern.
:::

## Schatztruhen

| Eigenschaft | Wert |
|-------------|------|
| Anfangsanzahl | 250 auf einer Karte von 1000 × 1000, auf einer kleineren im Verhältnis, mindestens 10 |
| Goldbereich | 20 ~ 55g |
| Standort | Begehbare Bereiche außerhalb von Städten |

Abenteurer sammeln Schatztruhen automatisch ein, wenn sie darüber laufen. Mit der Forschungsfähigkeit „Schatzgespür" wird das Gold um +50% erhöht. Eine geöffnete Truhe bleibt mit zurückgeklapptem Deckel zwei Minuten Spielzeit stehen und verschwindet dann. Sie blockiert keinen Bauplatz, und ein Gebäude, das über ihr errichtet wird, räumt sie weg.

## Kartenspezifikationen

| Eigenschaft | Wert |
|-------------|------|
| Standardgröße | 1000 × 1000 Felder |
| Einstellbarer Bereich | 250 ~ 1000 Felder |

## Kartengenerierung

Sandkasten-Karten entstehen jedes Mal zufällig:

1. Das Gelände wird angelegt
2. Das Land erhält seine Höhen: Gebirge steigen von ihrem Fuß zur Mitte hin an, Hügel klettern zu den Bergen hinauf, die sie umgeben, und die Hänge werden geglättet, sodass das Hochland als Hang und nicht als Stufen erscheint. Ein Level, dessen Karte keine eigenen Höhen mitbringt (das Tutorial, das Demo-Königreich, die Expeditionen), bekommt sie auf dieselbe Weise aus seinem Gelände. Ein Gebäude am Hang oder auf einem Berg steht auf eingeebnetem Boden in der mittleren Höhe seiner Grundfläche.
3. Die Burg und ihr Stadtgebiet werden an einer zufälligen Stelle in der mittleren Hälfte der Karte gesetzt
4. Schatztruhen werden über die Wildnis verstreut: 250 auf einer Karte von 1000 × 1000 Feldern, auf einer kleineren Karte im Verhältnis zu ihrer Fläche weniger, nie weniger als 10
5. Feindliche Festungen werden weit von der Burg entfernt gesetzt

## Weiterlesen

- [Warum steht die Baustelle still?](../gameplay/buildings.md)
- [Wie stoppe ich die Überfälle?](enemy-buildings.md)
- [Wie baue ich eine spielbare Karte?](../development/editors.md)
- [Wayward Crown](../index.md)
