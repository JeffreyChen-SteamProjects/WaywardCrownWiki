---
title: "Ersteller-Tutorial"
description: "Wie teste ich meine erste Mission?"
---

## Wie teste ich meine erste Mission?

Kopiere ein Beispiel und lass nur eine Siegbedingung drin. Mach zuerst etwas, das nicht zum Sieg führen darf, und erfülle dann das Ziel. Gewinnst du nur beim zweiten Mal, füge eine weitere Welle hinzu.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Karten- und Kampagneneditor](editors.md)  ·  [Plugin-Entwicklung](plugins.md)  ·  [Lokalisierung](i18n.md)

</nav>

**Frostfang-Beispiel (Inhaltspaket + Karte)** → **Inhalt prüfen** → **Testspiel**

Beginne in **Erstellen & Steam Workshop** (im Hauptmenü, unter „Karten & Kampagnen“ oder in der Plugin-Verwaltung). Steam brauchst du nur zum Veröffentlichen.

## Die gemeinsamen Schritte

1. **Neues Projekt**: Wähle eine Vorlage, einen Namen und einen Ordner. Das Fenster zeigt, wo das Projekt landet.
2. **Projekt bearbeiten**: Ändere es und speichere. Prüfen, Testspielen und Veröffentlichen benutzen die gespeicherten Dateien.
   - Ein Plugin öffnet sich im Plugin-Editor.
   - Eine Karte oder Kampagne öffnest du mit **Karten-/Kampagnen-Editor öffnen**. Der Editor hat ein eigenes Fenster und lädt nur, was das Projekt braucht.
3. **Inhalt prüfen**: Bei jedem Problem steht, wo es liegt. Doppelklicke darauf, um die Stelle im Editor zu öffnen.
4. **Testspiel**: ein eigenes Spiel, nur mit diesem Projekt und dem, was es braucht. Der Bericht zeigt, was geladen wurde. Solange das Spiel läuft, bewertet er auch Tickzeit, Speicher und Sprite-Atlas von „in Ordnung“ bis „zu hoch“.
5. **Exportieren…**: Speichere eine ZIP-Datei oder einen Ordner zum Aufheben oder Weitergeben. Die Projekt-ID bleibt gleich.
6. **Im Workshop veröffentlichen**: Starte zuerst Steam.
   - Wähle für den ersten Test **Privat**.
   - Klicke auf **Prüfen und durchsehen**, dann auf **Veröffentlichung einreichen**. Vorher wird nichts an Steam gesendet.
   - Beim Veröffentlichen wird nicht getestet, ob der Eintrag lädt. Such ihn unter **Workshop durchsuchen**, klicke auf **Abonnieren** und warte, bis er unter **Abonnements** verfügbar ist.

## Frostfang-Beispiel (ein fertiges Inhaltspaket und seine Karte)

- Das Paket enthält eine Heldenklasse (Frost Warden), ein Monster (Rime Yeti), die Halle, die die Klasse anwirbt, den Bau, aus dem das Monster kommt, zwei Fähigkeiten, eine Forschung und einen Boss. Alle haben eigene Bilder und Töne.
- Die Karte braucht das Paket. Du gewinnst, wenn du den Boss besiegst.
- Unter **Neues Projekt** gibt es auch für andere Workshop-Kategorien fertige Beispiele. Sie heißen **Beispiel:** und dann die Kategorie. Jedes wird als dein eigenes Projekt kopiert.

1. Öffne die Karte im Karteneditor und klicke auf **Objekte…**, um zu sehen, auf welcher Definition des Spiels jede aufbaut. Ändere eine Zahl oder einen Namen, speichere und platziere das Ergebnis auf der Karte.
2. Klicke auf **Testspiel**. Die Karte wird gespeichert und startet dann mit dem Paket und nichts anderem von dir.
3. Veröffentliche zuerst das Paket, dann die Karte. Das Fenster zum Veröffentlichen schlägt den Workshop-Eintrag des Pakets als benötigten Eintrag vor.

## Karte

Eine Karte von 32×32 mit einer Burg, einer Truhe mit 100 Gold zwei Felder östlich davon und 500 Startgold. Du gewinnst, wenn du die Truhen einsammelst.

1. Male im Karteneditor das Gelände und setze Gebäude, Festungen und Truhen. Speichere.
2. **Inhalt prüfen** warnt dich, wenn Helden von der Burg aus nicht zu einer Festung, einer Truhe oder einem Boss kommen.
3. Erhöhe die **Projektversion** bei jeder Änderung, die du veröffentlichst. Spielstände mit der alten Version behalten eine Kopie davon.

## Kampagne

Zwei Level, jedes mit eigener Karte. Beide Karten haben dieselbe Burg und dieselbe Truhe. Die Kampagnendatei bestimmt die Reihenfolge und für jedes Level Titel, Story-Text und Startgold.

1. Öffne im Karteneditor das Fenster der Kampagne. Lege Reihenfolge, Siegbedingungen, Story-Text, Übernahmen und Auslöser fest.
2. Ein **Testspiel** kann bei jedem Level beginnen.
3. Benutzt ein Level Einheiten eines Plugins, trage dessen Projekt unter **Abhängigkeiten** ein, mit einem Versionsbereich wie `>=1.0.0, <2.0.0`.

## Königreich-Mission (einzelnes Level: Briefing, Aufträge, Wellen, Boss)

Ein Königreich-Level mit Einsatzbesprechung, Stadt, Monsterlager, den Flaggen der Krone zum Erkunden, Töten und Verteidigen, zwei angekündigten Wellen, einem Boss und einem optionalen Fund. Öffne es im Fenster der Kampagne und folge dann den gemeinsamen Schritten.

## Plugin

Die Vorlage enthält eine Heldenklasse, einen Feind, ein Gebäude, das die Klasse anwirbt, eine Festung, die den Feind schickt, eine Fähigkeit, eine Forschung, ein Ereignis, einen Boss, einen Gelände-Skin und eine englische Sprachdatei. Alles liegt im eigenen Namensraum des Projekts.

1. Bearbeite sie im Tab **Objekte**.
   - Wähle in der Leiste eine Art. Jede Definition steht dort mit dem Namen und dem Bild aus dem Spiel, und von der gewählten siehst du eine Vorschau.
   - **Neu…** fügt eine Definition hinzu: Wähle, worauf sie aufbaut, und gib ihr einen Namen.
   - Bilder und Töne wählst oder importierst du in den Zeilen der Definition.
   - Graue Werte im Formular kommen aus der Basisdefinition. Ein Wert außerhalb der Grenzen des Spiels wird sofort markiert.
   - Unter dem Namen hat jede Sprache des Plugins eine Zeile. **Sprache hinzufügen** gibt dem Plugin eine weitere Sprache.
   - Ein Burgpfad hat Tabellen für Wirkungen und Spezialisierungen und Zeilen für seine anderen Texte.
   - **Erweitert** zeigt die Zeile zum Hinzufügen per ID und das JSON der Definition.
2. Zieh Bilddateien in den Tab **Assets**. Zu jeder siehst du die Grenzen für Größe und Speicher. Der Gelände-Skin der Vorlage benutzt `preview.png` als Beispielbild. Tausche es hier aus.
3. Ersetze Inhalte des Spiels, wenn du das brauchst.
   - **Spielinhalt kopieren…** fügt eine vollständige Kopie einer Figur des Spiels unter ihrer ursprünglichen ID hinzu. Deine Kopie ersetzt das Original überall, wo es vorkommt.
   - Eine Definition mit einer eingebauten ID (zum Beispiel `SLIME` mit der Basis `SLIME`) ändert den Schleim des Spiels, solange das Plugin an ist.
   - **Inhaltsprofile** zeigt, welches Plugin sich durchsetzt.
4. Lege die Versionen fest. **Projektversion** ist die des Projekts. **Unterstützte Spielversionen** ist der Bereich der Spielversionen, mit denen es läuft (`*` für jede).

## Boss-Tutorial (Plugin + Kampagne mit zwei Leveln)

Ein Ordner mit einem Plugin und einer Kampagne aus zwei Leveln, die es braucht. Das zweite Level gewinnst du, wenn du den Boss des Plugins besiegst.

1. Unter **Abhängigkeiten** nennt die Kampagne Projekt und Version des Plugins. Deshalb lädt ein Testspiel auch das Plugin.
2. Veröffentliche zuerst das Plugin, dann die Kampagne. Das Fenster zum Veröffentlichen schlägt den Workshop-Eintrag des Plugins als benötigten Eintrag vor.
3. Erhöhe bei jeder Änderung die **Projektversion** des Plugins. Der Versionsbereich der Kampagne muss die neue Version noch zulassen.

## Optionale Ruinendaten

Eine Karte oder ein Kampagnenlevel kann bis zu zwei Reliktorte haben. Lege sie im Relikt-Editor (**Reliktzweige**) fest.

- Ein Reliktort ist ein antikes Leuchtfeuer, eine versiegelte Gruft oder eine verlorene Station. Er gehört zu einem Gebäude, das schon auf der Karte steht.
- Ein Ort bietet höchstens zwei Entscheidungen aus seinen festen Möglichkeiten. Alles andere wird abgelehnt.
- Einen Ort zu finden kostet nichts und startet keine Frist.

## Optionale Goblin-Versorgung

Auf einer Karte oder in einem Kampagnenlevel können bis zu vier Goblinlager Vorposten bauen. Ein Lager, das du nicht auswählst, macht Überfälle wie immer.

Das tun die Goblins:

- Ein Versorgungskurier und seine Begleiter gehen zum Bauplatz. Der Bau beginnt, wenn der Kurier ankommt, und braucht einen lebenden Arbeiter.
- Konvois, Begleiter, Verteidiger und Überfälle teilen sich ein Budget an Einheiten: höchstens vier Runden und 64 neue Einheiten je Quelle.
- Haben Spieler einen Kurier entdeckt, können sie einen Tötungsauftrag auf ihn setzen. Stirbt er, ist die Ladung verloren und die Produktion verzögert sich. Seine Begleiter kämpfen weiter.
- Ein Vorposten kann schon im Bau angegriffen werden. Neue Verteidiger bekommt er erst, wenn er fertig ist.
- Ein zerstörter Vorposten verzögert und schwächt Überfälle, die noch nicht losgezogen sind. Sie sammeln sich wieder am Hauptlager.
- Ein zerstörtes Hauptlager produziert nichts mehr. Lebende Einheiten und Vorposten bleiben.
- Vorposten und ihre Ruinen zählen nicht für den Sieg.

Das stellst du im Formular **Lagererweiterung** ein, im Karten- oder Kampagneneditor:

- Wähle bis zu vier Goblinlager, die schon auf der Karte stehen.
- Stelle die Zeiten für Schutz, Vorbereitung, Lieferung, Bau, Sammeln und Warten ein, in Spielsekunden und Schritten von 0,2.
- Stelle Runden, gemeinsames Einheitenbudget und Begleiter ein.
- Markiere bis zu acht verbotene Rechtecke je Quelle.
- Stelle das Vorpostenlimit der Karte ein, von eins bis vier. Ein Konvoi belegt vor der Abreise einen Platz, und der Vorposten behält ihn, bis er zerstört wird. Ist kein Platz frei, warten andere Quellen und schicken keine Einheiten.
- Entferne alle Quellen einer Karte, um die Erweiterung auszuschalten.
- Ein Kampagnenlevel kann die Erweiterung ausschalten, auch wenn sie auf seiner Karte an ist. Tut es das nicht und ist seine eigene Liste leer, gelten die Einstellungen der Karte.
- Doppelte oder fehlende Quellen und Rechtecke außerhalb der Karte werden vor dem Speichern abgelehnt.

Eine Monster- oder Bossfähigkeit mit Vorwarnung kann eine Wirkreichweite (1–32 Felder) haben, mit der sie ihr Ziel wählt. Der Radius bestimmt weiter, welche Fläche sie trifft. Stirbt der Angreifer, wird die Vorwarnung abgebrochen.

Die Kartenebene **Feindlicher Nachschub** zeigt Lager, Vorposten, Konvois und Wege so, wie dein Königreich sie zuletzt gesehen hat, mit höchstens sechzehn Wegpunkten je Weg. Neues Erkunden aktualisiert sie.

Im Sandkasten-Modus ist **Goblins bauen Vorposten** von Anfang an eingeschaltet. In Kampagnen gelten deren eigene Einstellungen.

## Was Vorlagen nie enthalten

Eine Vorlage enthält keine echte ID eines Workshop-Eintrags, kein Steam-Konto und keinen absoluten Pfad. Die Projekt-ID entsteht auf deinem Computer, und Dateinamen gelten innerhalb des Projekts.

## Weiterlesen

- [Wie baue ich eine spielbare Karte?](editors.md)
- [Warum sehe ich keine Änderungen?](plugins.md)
- [Wie wechsle ich die Sprache?](i18n.md)
- [Wayward Crown](../index.md)
