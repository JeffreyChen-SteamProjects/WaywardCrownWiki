---
title: "Karten und Gelände"
description: "Warum ist das Ziel unerreichbar?"
---

## Warum ist das Ziel unerreichbar?

Prüfe den Weg vom Burgtor bis zu einem freien Feld neben dem Ziel. Lass die Stelle noch einmal erkunden, bevor du Geländearbeiten bestellst: Erkundetes Gelände bleibt auf der Karte, aber die Feinde dort können inzwischen woanders sein.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Gebäude](../gameplay/buildings.md)  ·  [Feindliche Festungen](enemy-buildings.md)  ·  [Karten- und Kampagneneditor](../development/editors.md)

</nav>

1. Halte die rechte Maustaste gedrückt und ziehe, um die Karte zu verschieben. Mit dem Mausrad zoomst du.

2. Dunkles Gelände ist unerforscht. Helden decken es auf, wo sie gehen. Waldläufer kommen am weitesten. Monster siehst du nur dort, wo dein Königreich gerade hinsieht.

3. Klicke auf „Ebenen“ (M). Dann zeigt die Karte bekannte Bedrohungen, Versorgung, Gold unterwegs, die Arbeiten des Bautrupps und die Reichweite der Zauber.

## Geländearbeiten

Wähle ein Vorhaben, dann klicke ein Feld an oder ziehe über die Karte. Die passenden Arbeiter gehen hin und erledigen es. Du zahlst beim Markieren. Brichst du vor Arbeitsbeginn ab, bekommst du alles zurück.

| Name | Funktion |
| --- | --- |
| Straße | Dorfbewohner legen sie auf freiem Boden ohne Gebäude an. |
| Gras | Druiden machen Sand, Schnee, Schlamm, Blumenwiese oder Wald zu Grasland. |
| Baum | Druiden machen das Feld zu Wald. Dort geht es langsamer, und die Sicht ist versperrt. |
| Pflanzen | Druiden pflanzen Blumen und Büsche auf freiem Boden. |
| Berg | Zwerge machen aus freiem Boden einen Berg, über den man nur langsam kommt. Bergfelder nebeneinander werden höher. |
| Graben | Zwerge graben sich durch Fels neben einem Tunnel oder einem anderen markierten Feld. Schalte dafür zuerst auf „Unter Tage“ um. |
| Mine | Ein Berg bringt sechs Jahreszeiten lang je 20 Gold. |
| Tunnel | Eine Straße durch ein Bergfeld. |
| Passwehr | Pflastert eine Lücke zwischen Bergen. Ein Wachposten oder Pfeilturm in der Nähe verlangsamt Feinde. Ein Leuchtfeuer reicht weiter, eine Bastion verlangsamt sie stärker. |
| Zugbrücke | Klicke auf ein Ufer neben 1–4 Wasserfeldern. In der Königreichsübersicht hebst und senkst du sie. Nach vier Jahreszeiten reparierst du sie vom selben Ufer aus. |

## Geländetypen

| Gelände | Begehbar | Bewegungskosten | Lage | Hier erscheinen |
|---------|----------|---------------|-------------|--------------|
| **Grasland** | Ja | 1 | Eben | Riesenratte, Bandit, Harpyie |
| **Wald** | Ja | 2 | Leicht erhöht | Schleim, Zombie, Schattenwolf, Dunkler Kultist, Riesenspinne, Sprengmeister, Goblin-Schamane, Banditensaboteur, Fluchbinder |
| **Gebirge** | Ja | 3 | Hoch | Goblin, Skelett, Drache, Ork-Schläger, Goblin-Bogenschütze, Troll, Pikenier, Schildträger, Belagerungsbestie, Feindlicher Nekromant, Geisterjäger, Vampirfledermaus |
| **Wasser** | Nein | — | Tief | — |
| **Stadt** | Ja | 1 | Eben | — |
| **Straße** | Ja | 1 | Eben | — |
| **Sumpf** | Ja | 3 | Leicht abgesenkt | Giftspucker, Spaltungsschleim |
| **Wüste** | Ja | 2 | Leicht erhöht | Sandgeist, Giftskorpion, Sandsteinwächter |
| **Schlamm** | Ja | 2 | Leicht abgesenkt | — |
| **Schnee** | Ja | 1 | Leicht erhöht | Wie im Grasland |
| **Hügel** | Ja | 1 | Erhöht | Wie im Grasland |
| **Ödland** | Ja | 2 | Leicht erhöht | Wie in der Wüste |
| **Blumenwiese** | Ja | 1 | Eben | Wie im Grasland |
| **Prärie** | Ja | 1 | Eben | Wie im Grasland |

:::tip[Bewegungskosten]
Je niedriger, desto schneller. Auf einem Feld mit Straße betragen die Kosten 1. In Gebirge und Sumpf (3) lohnt sich eine Straße deshalb am meisten.
:::

## Schatztruhen

| Eigenschaft | Wert |
|----------|-------|
| Anzahl zu Beginn | 250 auf einer Karte von 1000 × 1000, weniger auf einer kleineren, mindestens 10 |
| Gold | 20 ~ 55 Gold |
| Ort | Begehbare Bereiche außerhalb von Städten |

Helden öffnen eine Truhe, wenn sie darüberlaufen. Mit der Forschung „Schatzgespür“ bekommen sie 50 % mehr Gold. Eine geöffnete Truhe verschwindet nach zwei Minuten Spielzeit. Du kannst auch vorher auf ihr bauen.

## Kartenspezifikationen

| Eigenschaft | Wert |
|----------|-------|
| Standardgröße | 1000 × 1000 Felder |
| Einstellbar | 250 ~ 1000 Felder |

## Kartengenerierung

Im Sandkasten-Modus ist jede Karte zufällig:

- Die Burg und ihre Stadt stehen an einer zufälligen Stelle in der mittleren Hälfte der Karte. Bei manchen Landformen stehen sie woanders
- Feindliche Festungen stehen weit weg von der Burg
- Berge werden zur Mitte des Gebirges hin höher, und Hügel steigen zu den Bergen daneben an
- Ein Gebäude am Hang oder auf einem Berg ebnet den Boden unter sich ein

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Form des Landes

| Form des Landes | |
| --- | --- |
| Zufällig | Beim Start wird eine der acht Landformen gezogen. |
| Offenes Land | Feinde können von allen Seiten kommen. |
| Insel | Die Burg steht auf einer Insel. Nur drei oder vier Landbrücken führen hinüber. |
| Gebirgspass | Ein Gebirge teilt die Karte, nur ein Pass führt hindurch. Angriffswellen kommen nur von der anderen Seite. |
| Großer Fluss | Ein Fluss teilt die Karte. Nur drei Furten führen hinüber. |
| Tal | Die Burg steht zwischen zwei Bergketten. Das Tal ist nur an beiden Enden offen. |
| Küste | Hinter der Burg liegt das Meer. Dort kannst du nicht bauen, und von dort kommen keine Feinde. |
| Sumpf | Der Großteil der Karte ist Sumpf und Tümpel, und im Sumpf geht man langsam. Fünf trockene Wege führen von der Burg zum Rand. |
| Wüste | Sand und Fels bedecken die Karte, und im Sand geht man langsam. Wald und Gras wachsen nur an den Oasen. |
<!-- land-shapes:end -->

## Weiterlesen

- [Warum steht die Baustelle still?](../gameplay/buildings.md)
- [Wie stoppe ich die Überfälle?](enemy-buildings.md)
- [Wie baue ich eine spielbare Karte?](../development/editors.md)
- [Wayward Crown](../index.md)
