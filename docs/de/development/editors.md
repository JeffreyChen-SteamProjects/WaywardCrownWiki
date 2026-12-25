---
title: "Karten- und Kampagneneditor"
description: "Wie baue ich eine spielbare Karte?"
---

## Wie baue ich eine spielbare Karte?

Setze die Burg und lass einen Weg vom Burgtor zum Ziel frei. Speichere die Karte und spiele sie. Kommt ein Held bis neben das Ziel, füge Dekoration, Truhen und weitere Feinde hinzu.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Karten und Gelände](../systems/maps.md)  ·  [Ersteller-Tutorial](creator-tutorial.md)  ·  [Plugin-Entwicklung](plugins.md)

</nav>

1. Wähle einen Pinsel, dann klicke ein Feld an oder ziehe über die Karte.

2. Für Dekorationen und Straßenstile benutzt du die Werkzeuge unten unter *Stadtverschönerung*.

3. Halte die rechte Maustaste gedrückt und ziehe, um die Karte zu verschieben. Mit dem Mausrad zoomst du.

## Karteneditor

Öffne im Hauptmenü **Erstellen & Steam Workshop** und klicke oben auf **Karteneditor**. Er beginnt mit einer neuen Karte und geht auch ohne Steam. **Karten & Kampagnen** daneben zeigt im Tab **Karten** deine gespeicherten Karten. Dort kannst du sie spielen, bearbeiten, importieren und exportieren.

Karten und Kampagnenlevel haben dieselben Ziele, Niederlagebedingungen und Auslöser. Jede Karte und jedes Level kann bis zu drei alternative Siegpläne haben, mit bis zu vier Bedingungen je Plan. Speichern geht nicht, wenn ein Schutzziel fehlt oder Wellen sich gegenseitig in einer Schleife starten.

### Funktionen

- **Gelände malen**: Male ein Gelände mit einem Pinsel der Größe 1 – 20 oder fülle eine ganze Fläche.
- **Gebäude und Einheiten**: Platziere Gebäude, Helden, feindliche Festungen, Monster und Schatztruhen, verschiebe die Burg oder lösche etwas. Der Editor verlangt nur freien Boden: Burgstufe, Burgpfad und Freischaltungen spielen hier keine Rolle. Straßen sind ein Gelände, kein Gebäude.
- **Die Seite eines Helden**: Wähle neben der Klasse auch Krone, Verbündet, Neutral oder Feindlich.
- **Gelände zufällig generieren**: Beginne mit einer zufälligen Karte.
- **Rückgängig / Wiederholen**: Bis zu 30 Schritte (Strg+Z / Strg+Y). Änderst du die Kartengröße, beginnt eine leere Karte. „Rückgängig“ holt die alte zurück.
- **Tasten**: E nimmt den Radierer, F schaltet „Füllen“ an oder aus, [ und ] machen den Pinsel kleiner und größer, und Strg+S speichert. Die ersten vier änderst du unter „Einstellungen > Tasten“. Sie dürfen dieselben sein wie Tasten im Spiel.
- **Platzieren und Löschen**: Passt etwas nicht auf die Stelle, steht der Grund in der Statuszeile. Auf ein Feld passt eine Truhe oder ein Monster. Der Radierer ist so breit wie der Pinsel (Größe 1 ist ein Feld).
- **Karteneinstellungen**: Größe (100 – 1000 Felder pro Seite), Name, Autor und weitere Angaben, Startgold und eine Siegbedingung.
- **Speichern/Laden**: Die Karte wird unter ihrem Namen gespeichert. Schließen, Esc und „Neu“ fragen zuerst nach ungespeicherten Änderungen. Verwirfst du eine Kampagne, die du nie gespeichert hast, wird auch ihr Ordner gelöscht.
- **Objekte…**: Bearbeite Heldenklassen, Monster, Gebäude, Festungen und Bosse in einem eigenen Inhaltspaket. Wähle eins deiner Pakete oder **Neues Inhaltspaket…**. Hast du das Paket gespeichert, kannst du seinen Inhalt platzieren. Eine Karte oder Kampagne braucht ein Paket erst, wenn beim Speichern etwas daraus auf ihr steht.
- **Testspiel**: Speichert die Karte und startet sie in einem eigenen Spiel, nur mit den Inhaltspaketen, die sie braucht. Bei einer Kampagne startet das Level, das du gerade bearbeitest.
- **Auslöser**: **Auf der Karte wählen** blendet den Editor für Auslöser aus. Klicke ein Feld an, dann werden Spalte und Zeile eingetragen. „Abbrechen“ fragt, bevor deine Änderungen verloren gehen.
- **Auf der Karte zeichnen**: Wähle im Editor der Lagererweiterung eine Zone in der Tabelle, drücke **Zone auf der Karte ziehen** und klicke zwei Ecken an. Im Karten-Tab einer Kampagne wählst du einen Knoten in der Tabelle und klickst in die Vorschau, um ihn dorthin zu verschieben.
- **Fenster**: Zieh ein Fenster auf die andere Seite oder ganz heraus, oder schließe es. **Fenster** holt es zurück.

Helden und Monster, die du platzierst, sind von Spielbeginn an da. Es werden trotzdem weitere Helden angeworben, und es erscheinen weitere Monster.

### Geländetypen

- Grasland, Wald, Gebirge, Wasser, Wüste, Straße, Schlamm, Sumpf, Schnee, Hügel, Ödland, Blumenwiese

### Was eine Karte enthält

Eine gespeicherte Karte enthält das Gelände und seine Höhen, die Position der Burg, alles, was du platziert hast, die Angaben zur Karte, das Startgold und die Siegbedingung.

## Kampagnen-Editor

Unter **Karten & Kampagnen** kannst du im Tab **Kampagnen** Kampagnen anlegen, öffnen, importieren und exportieren. **Eigene Kampagnen** → **Dateien verwalten…** im Hauptmenü führt auch dorthin. Öffnest du eine Kampagne, startet der Karteneditor mit einem Fenster für die Kampagne. Dort bearbeitest du Karte und Einstellungen jedes Levels.

### Funktionen

- **Reihenfolge der Level**: Verschiebe Level mit den Pfeilen nach oben und unten.
- **Siegbedingungen**: Lege für jedes Level eine fest. *Alle Gebäude einer Art zerstören* braucht dazu eine Art von Festung.
- **Story-Text**: Schreib Einleitung und Schlusstext.
- **Startgold**: Lege das Startgold jedes Levels fest.
- **Übernahme**: Behalte Gold, Helden und Forschung aus dem vorigen Level.
- **Freigeschaltete Gebäude**: Wähle, welche Gebäude man benutzen darf.
- **Auslöser**: Zeige im Laufe eines Levels Nachrichten und schalte Gebäude frei.
- **Königreich**: Lege die Burgstufe zu Beginn, das Zeitlimit, die Briefing-Hinweise und bis zu zwei optionale Funde fest.
- **Zusatzziele und Niederlagen**: Füge weitere Siegbedingungen hinzu, jede als Pflicht oder freiwillig. Dazu kommen weitere Arten zu verlieren: gefallene Helden, verlorene Gebäude oder verlorene Karawanen.
- **Herkunft des Ziels**: Unter einem Siegziel steht, ob der Boss auf der Karte platziert ist oder durch einen Auslöser kommt. Bei einer Art von Festung steht dort, ob sie aus dem Spiel oder einem Plugin stammt und wie viele auf der Karte sind. Bei einem Zusatzziel siehst du das, wenn du auf sein Ziel zeigst.

### Siegbedingungsoptionen

| Siegbedingung | Beschreibung |
|------|-------------|
| **Kein Ziel** | Freies Spiel, es gibt nichts zu gewinnen |
| **Alle feindlichen Gebäude zerstören** | Zerstöre jede feindliche Festung |
| **Eine Zeit lang überleben** | Überlebe die eingestellte Zeit |
| **Gold ansammeln** | Spare die eingestellte Menge Gold an |
| **Alle Gebäude einer Art zerstören** | Zerstöre jede Festung einer Art |
| **Die Burg eine Zeit lang halten** | Verteidige die Burg für die eingestellte Zeit |
| **Alle Truhen öffnen** | Öffne jede Schatztruhe |
| **Einen Boss besiegen** | Besiege einen Boss, der auf der Karte steht oder durch einen Auslöser kommt |
| **Karawanenfahrten schaffen und alle feindlichen Gebäude zerstören** | Lass dir die eingestellte Zahl an Karawanenrundfahrten bezahlen und zerstöre jede feindliche Festung |
| **Mit Beute aus einem Verlies zurückkehren** | Bring eine Gruppe so oft wie eingestellt mit Beute aus einem Verlies zurück |
| **Alle Pflichtaufgaben erfüllen** | Erledige jede Aufgabe, die die Auslöser des Levels stellen |

### Was eine Kampagne enthält

Eine Kampagne hat einen eigenen Ordner mit Name, Autor, Beschreibung, den Einstellungen der Level und einer Karte für jedes Level. „Karten & Kampagnen“ exportiert und importiert den ganzen Ordner.

## Eigene Inhalte teilen

- Benutze **Importieren** und **Exportieren** unter **Karten & Kampagnen**. Importierte Karten stehen im Tab **Karten**. Importierte Kampagnen stehen im Tab **Kampagnen** und im Hauptmenü unter **Eigene Kampagnen**.
- Willst du eine Karte oder Kampagne in den Steam Workshop stellen, starte das Spiel über Steam und klicke unter **Karten & Kampagnen** auf **Im Workshop veröffentlichen**.
- Einträge, die du abonniert hast, sind mit [Workshop] markiert. Steam hält sie aktuell. Deshalb kannst du sie nicht bearbeiten, umbenennen oder löschen. **Duplizieren** macht eine eigene Kopie daraus.
- Ein Inhaltspaket kannst du auch allein teilen: Veröffentliche es oder verschicke seine ZIP-Datei. Wer es installiert, hat seine Klassen, Monster, Gebäude und Festungen in den eigenen Spielen, ganz ohne Karte.
- Eine Karte oder Kampagne, die etwas aus einem Paket benutzt, braucht dieses Paket. Veröffentliche das Paket zuerst. Dann schlägt das Fenster zum Veröffentlichen seinen Workshop-Eintrag als benötigten Eintrag vor.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Stadtverschönerung

**Werkzeuge**

Es gibt 16 Dekorationen zum festen Preis von 10, 25 oder 50 Gold. Wegweiser mit Laterne und Taubenschlag kosten 10 Gold, Erntewagen und Messingarmillarsphäre 25 Gold. Diese vier lassen sich drehen. Die acht Straßenstile sind kostenlos, Verschieben, Drehen und Umfärben auch. Beim Entfernen gibt es den halben Preis zurück, abgerundet.

Dekorationen sind nur fürs Auge. Sie versperren nichts und bringen weder Einnahmen noch Kampfkraft, aber jede sieht ein Stück um sich herum. Verschieben und Drehen kosten nichts.

Brunnen, Gärten und Glockentürme findest du mit Symbol und Preis unter Stadtverschönerung → Dekorationen. Du platzierst sie wie jedes Gebäude. Wirkung, Preis und Freischaltung sind gleich geblieben. Die normale Straße steht unter „Kostenlose Wege“.

Wähle eine Dekoration und klick auf den Boden. Straßen ziehst du und lässt los. Mit gehaltener rechter Maustaste verschiebst du jederzeit die Ansicht. Auswählen → Verschieben versetzt, was schon steht. R dreht, Esc bricht ab, Entf entfernt die gewählte Dekoration. Strg+Z / Strg+Y machen Straßenstile rückgängig oder stellen sie wieder her, neue Straßen bleiben. Der Karteneditor hat dieselben Werkzeuge. Für Dekorationen des Autors gibt es nichts zurück.

Straßenstile sind kostenlos und ändern das Tempo nicht. Ziehen und loslassen, um sie aufzutragen. Entfernst du einen Stil, bleibt die Straße. Straßen folgen dem Gelände.
<!-- town-beautification:end -->

## Weiterlesen

- [Warum ist das Ziel unerreichbar?](../systems/maps.md)
- [Wie teste ich meine erste Mission?](creator-tutorial.md)
- [Warum sehe ich keine Änderungen?](plugins.md)
- [Wayward Crown](../index.md)
