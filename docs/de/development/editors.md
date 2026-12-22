---
title: "Karten- und Kampagnen-Editor"
description: "Wie baue ich eine spielbare Karte?"
---

## Wie baue ich eine spielbare Karte?

1. Wähle ein Vorhaben, dann klicke ein Feld an oder ziehe über die Karte.

2. Wähle eine Dekoration zum Platzieren oder ziehe und lasse los, um Straßen zu gestalten. Nutze Auswählen → Verschieben zum Umsetzen. R dreht, Esc bricht ab, Entf entfernt die gewählte Dekoration, Strg+Z / Strg+Y machen Straßenstile rückgängig oder stellen sie wieder her, ohne neue Straßen zu löschen. Der Karteneditor teilt diese Werkzeuge; dort gesetzte Dekorationen haben keinen Erstattungswert.

3. Kamera: Rechte Maustaste gedrückt halten und ziehen zum Schwenken. Mausrad drehen zum Zoomen.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Karten und Gelände](../systems/maps.md)  ·  [Ersteller-Tutorial](creator-tutorial.md)  ·  [Plugin-Entwicklung](plugins.md)

</nav>

## Karteneditor

Die Schaltfläche **Karteneditor** oben in **Creator & Steam Workshop** (Hauptmenü) öffnet den Editor mit einer neuen Karte; die Schaltflächen daneben öffnen „Karten & Kampagnen“ und die „Plugin-Verwaltung“, und der Arbeitsbereich funktioniert auch ohne Steam. Gespeicherte Karten werden im Tab „Karten“ der Kartenverwaltung aufgelistet, gespielt, bearbeitet, importiert und exportiert; die Kartenverwaltung öffnet die Schaltfläche **Kampagnen** im Hauptmenü.


Einzelkarten und Kampagnen teilen Ziele, Niederlagen, Auslöser und bis zu drei alternative Siegespläne mit je vier Bedingungen. Speichern und Öffnen bewahren die Regeln; Rückgängig erhält feste Schutzobjekt-IDs. Fehlende Ziele und zyklische Wellen verhindern das Überschreiben.

### Funktionen

- **Geländemalerei** — Wähle einen Geländetyp und male ihn mit einem Pinsel (Größe 1 – 20) auf die Karte, oder fülle einen Bereich mit der Füllfunktion
- **Gebäude und Einheiten** — Platziere Spielergebäude, Helden der Krone, feindliche Festungen, Monster und Schatztruhen, verschiebe die Burg oder radiere. Der Editor verlangt nur freien Boden: Was ein Königreich erst mit einer Burgstufe, einem Weg der Burg oder der Freigabe eines Levels bauen dürfte, lässt sich frei platzieren. Die Straße ist ein Gelände, kein Gebäude
- **Zufallskarte** — Erzeuge eine zufällige Karte als Ausgangspunkt
- **Rückgängig / Wiederholen** — Bis zu 30 Schritte (Ctrl+Z / Ctrl+Y); die Schaltflächen sind ausgegraut, wenn es nichts rückgängig zu machen oder zu wiederholen gibt, und eine andere Kartengröße beginnt eine leere Karte, die alte bleibt ein Rückgängig entfernt
- **Tasten und Rückmeldung** — E wählt Löschen, F schaltet Füllen ein oder aus, [ und ] machen den Pinsel kleiner und größer, und Ctrl+S speichert; der Tooltip jeder Pinsel-Schaltfläche sagt, was sie tut. Sie lassen sich unter Einstellungen > Tasten in einer eigenen Gruppe ändern; die Tasten des Spiels werden getrennt davon geprüft, sodass eine Taste im Spiel ein Zauber und im Editor ein Pinsel sein kann. Eine abgelehnte Platzierung nennt ihren Grund in der Statuszeile, pro Feld kommt nur eine Truhe oder ein Monster, wie lang man auch zieht, und Löschen reicht so weit, wie der Pinsel malt (Größe 1 ist ein Feld). Das Speichern meldet sich in der Statuszeile, und **Testspiel** speichert die Karte zuerst.
- **Karteneinstellungen** — Größe (100 – 1000 Felder pro Seite), Name, Autor und weitere Angaben, Startgold und eine Siegbedingung
- **Speichern/Laden** — Speichere die Karte unter ihrem Namen; Schließen, Esc und Neu fragen vor dem Verwerfen ungespeicherter Änderungen (Speichern / Verwerfen / Abbrechen), und das Verwerfen einer nie gespeicherten Kampagne entfernt ihren Ordner wieder
- **Objekte…** — Bearbeite im Objekteditor Heldenklassen, Monster, Gebäude, Festungen und Bosse in einem eigenen Inhaltspaket. Die Schaltfläche listet deine Pakete und **Neues Inhaltspaket…** auf und braucht keine gespeicherte Karte. Ein Paket ist ein eigenständiges Plugin; beim Speichern wird der Inhalt neu geladen, sodass sich das Definierte sofort platzieren lässt. Eine Karte oder Kampagne setzt ein Paket erst voraus, wenn sie mit etwas aus diesem Paket darauf gespeichert wird
- **Testspiel** — Startet die gespeicherte Karte oder die Kampagne am gerade bearbeiteten Level in einem eigenen Spiel, mit den Inhaltspaketen, die sie voraussetzt, und sonst nichts von dir
- **Auslöser** — Der Auslöser-Editor nennt Bedingungen, Aktionen und ihre Eingabefelder in der Sprache des Spiels. **Auf der Karte wählen** blendet ihn aus, bis du ein Feld anklickst, dessen Spalte und Zeile er einträgt, und Abbrechen fragt nach, bevor es deine Änderungen verwirft.
- **Auf der Karte zeichnen** — Im Editor der Lagererweiterung blendet **Zone auf der Karte ziehen** ihn aus, bis du zwei Ecken auf der Karte anklickst, und die in seiner Tabelle gewählte Zone nimmt dieses Rechteck an. Auf dem Reiter Karte einer Kampagne setzt ein Klick in die Vorschau den in der Tabelle gewählten Knoten an die angeklickte Stelle, und die Vorschau wird neu gezeichnet.
- **Bereiche** — Die Pinsel und die Regeln der Karte (oder die Kampagne) sind Bereiche mit Reitern neben der Karte: Ziehe einen auf die andere Seite oder aus dem Fenster, schließe ihn und hole ihn mit **Bereiche** zurück. Gelände, Gebäude, Festungen und Bosse wählst du nach ihrem Bild, und der Editor und die Fenster, die er öffnet (der Objekteditor, der Trigger-Editor, die Kartendetails), lassen sich maximieren

Eine Karte enthält die Helden und Monster, die du platzierst: Sie stehen dort, wenn das Spiel beginnt. Im Lauf des Spiels werden weitere Helden rekrutiert und weitere Monster erscheinen.

### Geländetypen

- Grasland, Wald, Gebirge, Wasser, Wüste, Straße, Schlamm, Sumpf, Schnee, Hügel, Ödland, Blumenwiese

### Was eine Karte enthält

Eine gespeicherte Karte enthält:

- Ihr Gelände
- Ihre Höhen
- Gebäude, feindliche Festungen, Schatztruhen sowie die platzierten Helden und Monster
- Position der Burg
- Kartenangaben, Startgold und Siegbedingung

## Kampagnen-Editor

Kampagnen werden im Tab „Kampagnen“ der Kartenverwaltung (Schaltfläche **Kampagnen** im Hauptmenü) erstellt, geöffnet, importiert und exportiert. Beim Öffnen einer Kampagne startet der Karteneditor mit einem Kampagnenbereich, sodass du die Karte und die Einstellungen jedes Levels an einem Ort bearbeitest.

### Funktionen

- **Level-Reihenfolge** — Level mit den Pfeilschaltflächen nach oben und unten verschieben
- **Siegbedingungen** — Siegbedingungen für jedes Level festlegen, einschließlich des Festungstyps für *Jedes Bauwerk einer Art zerstören*
- **Handlungstext** — Einleitungs- und Abschlusstext festlegen
- **Startressourcen** — Das Anfangsgold für jedes Level festlegen
- **Übernahme** — Gold, Helden und Forschung aus dem vorherigen Level behalten
- **Gebäudebeschränkungen** — Einschränken, welche Gebäudetypen der Spieler nutzen darf
- **Auslöser** — Skriptnachrichten und Gebäudefreischaltungen für ein Level
- **Königreichsfelder** — Burgstufe des Levels zu Beginn, Zeitlimit, der Rat der Besprechung und bis zu zwei optionale Funde
- **Weitere Ziele und Niederlagen** — Mehr Siegbedingungen, jede erforderlich oder optional, und mehr Arten zu verlieren (gefallene Helden, verlorene Gebäude oder Karawanen), in zwei Tabellen mit Hinzufügen und Entfernen
- **Herkunft des Ziels** — Unter einem Siegziel steht, ob der Boss auf der Karte platziert oder von einem Auslöser gestartet wird und ob der Festungstyp vom Spiel oder einem Plugin stammt und wie viele auf der Karte stehen; das Ziel eines weiteren Ziels sagt dasselbe im Tooltip

### Siegbedingungsoptionen

Die Editoren führen sie mit ihrem Namen in deiner Sprache auf.

| Siegbedingung | Beschreibung |
|-----|-------------|
| **Kein Ziel** | Freier Modus, keine Siegbedingung |
| **Jedes feindliche Bauwerk zerstören** | Alle feindlichen Festungen zerstören |
| **Eine Zeit lang überleben** | Eine bestimmte Zeitspanne überleben |
| **Gold ansammeln** | Eine bestimmte Menge Gold ansammeln |
| **Jedes Bauwerk einer Art zerstören** | Einen bestimmten Festungstyp zerstören |
| **Die Burg eine Zeit lang halten** | Die Burg für eine bestimmte Zeitspanne verteidigen |
| **Jede Truhe öffnen** | Alle Schatztruhen einsammeln |
| **Einen benannten Boss besiegen** | Einen benannten Boss besiegen, der auf der Karte steht oder von einem Auslöser gestartet wird |
| **Karawanen-Rundreisen abschließen und alle feindlichen Bauwerke zerstören** | Eine Anzahl Karawanenrunden gelingen lassen und alle feindlichen Festungen zerstören |
| **Mit Beute aus einem Verlies zurückkehren** | Eine Gruppe eine Anzahl Male mit ihren Funden aus einem Verlies zurückbringen |
| **Alle Pflichtaufgaben erfüllen** | Gewonnen, sobald jede Aufgabe erledigt ist, die die Auslöser des Levels stellen |

### Was eine Kampagne enthält

Eine Kampagne hält ihren Namen, Autor und ihre Beschreibung, die Einstellungen jedes Levels und je eine Karte für jedes Level zusammen in einem eigenen Ordner; die Kartenverwaltung exportiert und importiert sie als Ganzes.

## Eigene Inhalte teilen

- Karten und Kampagnen werden über Export und Import der Kartenverwaltung geteilt
- Eine importierte Karte steht im Tab „Karten“ und lässt sich im Hauptmenü spielen
- Eine importierte Kampagne steht im Tab „Kampagnen“ und unter den Kampagnen des Hauptmenüs
- Läuft das Spiel über Steam, stellt **Im Workshop veröffentlichen** in der Kartenverwaltung eine eigene Karte oder Kampagne in den Steam Workshop, und abonnierte erscheinen in ihren Listen mit der Markierung [Workshop]. Steam hält sie aktuell, deshalb lassen sie sich nicht bearbeiten, umbenennen oder löschen; **Duplizieren** erstellt eine eigene Karte
- Ein Inhaltspaket wird für sich allein installiert: Veröffentliche es oder gib sein ZIP einzeln weiter, und wer es installiert, findet seine Klassen, Monster, Gebäude und Festungen in den eigenen Spielen, ganz ohne Karte. Eine Karte oder Kampagne, die etwas aus einem Paket platziert, setzt dieses Plugin voraus: Veröffentliche das Paket zuerst (das Veröffentlichungsfenster schlägt dann das Workshop-Objekt des Pakets als erforderliches Objekt vor)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Stadtverschönerung

**Werkzeuge**

Sechzehn Dekorationen kosten pauschal 10, 25 oder 50 Gold pro Stück. Acht Straßenstile sind kostenlos. Verschieben, Drehen und Umfärben kosten nichts; beim Entfernen wird die Hälfte des Kaufpreises pro Objekt abgerundet erstattet.

Dekoration: keine Dienste, Kollision, Einkünfte oder Kampfboni, aber jedes Stück sieht ein wenig um sich herum. Verschieben und Drehen sind kostenlos.

Brunnen, Gärten und Glockentürme erscheinen mit Symbol und Preis unter Stadtverschönerung → Dekorationen. Bei Auswahl gelten die normale Gebäudeplatzierung sowie bisherige Effekte, Preise und Freischaltregeln. Die Standardstraße findest du unter Kostenlose Straßen.

Wähle eine Dekoration zum Platzieren oder ziehe und lasse los, um Straßen zu gestalten. Nutze Auswählen → Verschieben zum Umsetzen. R dreht, Esc bricht ab, Entf entfernt die gewählte Dekoration, Strg+Z / Strg+Y machen Straßenstile rückgängig oder stellen sie wieder her, ohne neue Straßen zu löschen. Der Karteneditor teilt diese Werkzeuge; dort gesetzte Dekorationen haben keinen Erstattungswert.

Kostenlose Straßenstile behalten das normale Straßentempo. Zum Bemalen ziehen und loslassen; das Entfernen eines Stils erhält die Straße. Oberflächen passen sich Hängen und Geländehöhen an.
<!-- town-beautification:end -->

Der Heldenpinsel wählt Krone, Freundlich, Neutral oder Feindlich getrennt von der Klasse; gespeicherte Karten und Rückgängig/Wiederholen behalten diese Zugehörigkeit.

## Weiterlesen

- [Warum ist das Ziel unerreichbar?](../systems/maps.md)
- [Wie teste ich meine erste Mission?](creator-tutorial.md)
- [Warum sehe ich keine Änderungen?](plugins.md)
- [Wayward Crown](../index.md)
