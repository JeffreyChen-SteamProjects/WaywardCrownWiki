---
title: "Plugin-Entwicklung"
description: "Warum sehe ich keine Änderungen?"
---

## Warum sehe ich keine Änderungen?

Änderungen an deinen Inhalten gelten ab dem nächsten Spiel. Das laufende Spiel behält, was es geladen hat. Prüfe das Projekt und seine Abhängigkeiten und starte dann ein neues Spiel.

<nav class="guide-links" data-search="Suche" aria-label="Weiterlesen">

[Ersteller-Tutorial](creator-tutorial.md)  ·  [Lokalisierung](i18n.md)  ·  [Karten- und Kampagneneditor](editors.md)

</nav>

**Lokale Projekte** → **Inhalt prüfen** → **Testspiel**

## Erstellen und testen

Öffne **Erstellen & Steam Workshop** im Hauptmenü, unter „Karten & Kampagnen“ oder in der Plugin-Verwaltung. Das [Ersteller-Tutorial](creator-tutorial.md) geht jede Vorlage durch. Eigene Projekte kannst du auch ohne Steam anlegen, prüfen, testspielen, importieren und exportieren.

### Projekte

- **Lokale Projekte** zeigt zu jedem Projekt die letzte Prüfung und ob dieses Spiel es laden kann. Wähle eins aus, um Lizenz, Spielversionen, Abhängigkeiten und Ordner zu sehen.
- **Inhalte importieren** nimmt eine ZIP-Datei, eine Kartendatei oder einen Projektordner. Du kannst sie auch einfach ins Fenster ziehen.
- **Exportieren…** speichert eine ZIP-Datei oder einen Ordner. **Ordner öffnen** zeigt die Dateien eines Projekts.
- Gibt es den Namen im gewählten Ordner schon, heißt das neue name-2, name-3 und so weiter. Den Ordner, in den Steam Inhalte herunterlädt, kannst du nicht wählen.
- Mit Enter auf einem lokalen Projekt öffnest du seinen Editor.
- Speichere zuerst im Editor. Prüfen, Exportieren, Testspielen und Veröffentlichen warten, solange es ungespeicherte Änderungen gibt.

### Prüfung und Testspiel

- Auf einer Karte sind höchstens 64 Festungen, 256 Truhen und 32 platzierte Bosse erlaubt.
- Kommen Helden von der Burg aus nicht zu einer Festung, einer Truhe oder einem platzierten Boss, bekommst du eine Warnung. Ist das Ziel für den Sieg nötig, ist es ein Fehler.
- Geprüft werden auch Dateipfade, Dateigrenzen, Listen und Schleifen bei Auslösern.
- Doppelklicke auf ein Problem, um das Kartenfeld oder die Definition dazu zu öffnen.
- Zu Beginn eines Testspiels siehst du eine Liste: die Plugins in Ladereihenfolge, was jedes hinzugefügt oder ersetzt hat, und welche warum übersprungen wurden.
- Solange das Testspiel läuft, bewertet sein Bericht Tickzeit, Speicher und Sprite-Atlas mit „in Ordnung“, „beobachten“ oder „zu hoch“ und sagt, was hilft.

### Der Plugin-Editor

- **Duplizieren** kopiert eine Definition unter einer neuen ID.
- Eine Definition kannst du nicht löschen, solange eine andere sie benutzt.
- Klassen, Feinde, Gebäude, Festungen und Forschungen haben ein Formular. Dort stehen Wertebereiche und Wachstum, fallen gelassenes Gold, Preise, welche Klasse ein Gebäude anwirbt, wen eine Festung schickt und wofür eine Forschung gilt. Eine unbekannte ID wird sofort markiert.
- Die Phasen eines Bosses stehen in einer Tabelle: ab wie viel LP jede beginnt und welche Fähigkeiten sie hat. Anzahl, Grenze und Vorwarnzeit einer Fähigkeit haben eigene Felder.
- Ungespeicherte Arbeit wird als Entwurf aufgehoben. Öffne das Projekt nach einem Absturz wieder, um sie zurückzuholen.

Im Tab **Assets**:

- Zieh Dateien hinein, um sie zu importieren. Zu jedem Bild siehst du den sichtbaren Bereich und die Grenzen für Größe und Speicher. Du kannst es dir als Gelände oder Symbol anzeigen lassen.
- Jede Datei hat eine Zeile für Quelle und Urheber und eine Liste der Definitionen, die sie benutzen. Diese Liste kannst du ändern.
- Benennst du eine Datei um, ändert sich der Name überall mit, wo sie benutzt wird. Eine benutzte Datei kannst du nicht entfernen.
- Nennt ein Feld eine fehlende Datei, kannst du eine andere dafür auswählen.

### Kopien

- Ein importierter Ordner, eine importierte ZIP-Datei und jede Kopie über **Bearbeitbare Kopie anlegen** bekommen eine eigene Projekt-ID. Autor, Quelle und Lizenz bleiben stehen. Updates vom Workshop-Eintrag des Originals bekommt die Kopie nicht.
- Das Original aus Steam kannst du nicht ändern.
- Steht keine Lizenz dabei, darfst du es nicht weitergeben.
- Veröffentlichst du eine Kopie, zeigt die Prüfung Projekt, Version, Autor, Seite und Bedingungen des Originals. Bestätige vor dem Einreichen, dass du die Namensnennung beibehältst und die Bedingungen einhältst. Gibt es keine Lizenz, bestätige, dass der Autor es dir erlaubt hat.
- Hast du das Original abonniert, sagen die Details der Kopie, wenn es aktualisiert wurde.

### Veröffentlichen

Zum Veröffentlichen brauchst du Steam und eine Version des Spiels mit Workshop.

1. Veröffentliche zuerst alle Plugins, die dein Projekt braucht.
2. Schreib im Schritt für die Seite Titel und Text. Du kannst für jede Sprache eine eigene Seite schreiben. Wer eine andere Sprache nutzt, sieht die Standardseite.
3. Füge ein Vorschaubild unter 1 MiB hinzu. Du kannst es aus dem Projekt erstellen oder ein Bild quadratisch zuschneiden.
4. Wenn du willst, füge bis zu acht weitere Screenshots hinzu. Du kannst sie umsortieren und unten eine Bildunterschrift einblenden.
5. Wähle neben der Art des Projekts weitere Tags: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. Bestätige im Schritt für die Abhängigkeiten die Eintrags-IDs der benötigten Plugins. Sie müssen zur selben App gehören.
7. Sieh dir im Schritt „Prüfung“ an, welche Dateien seit der letzten Veröffentlichung neu, geändert oder entfernt sind.
8. Klicke auf **Veröffentlichung einreichen**. Gesendet wird genau das, was du durchgesehen hast.
9. Abonniere deinen Eintrag und sieh nach, ob er lädt. Beim Veröffentlichen wird das nicht getestet.

- Mit „Zurück“ und „Weiter“ (Alt+Links, Alt+Rechts) wechselst du den Schritt. Ein Problem bringt dich zu seinem Schritt und umrandet das Feld.
- Der Upload läuft weiter, wenn du das Fenster schließt. Abbrechen kannst du nur, solange er vorbereitet wird.
- Nach fünf Minuten ohne Fortschritt wird ein Upload aufgegeben.
- Eine fehlgeschlagene Aufgabe sagt, was schiefging und was du tun kannst, mit einem Code wie WS-PERM-R15. Ist der Inhalt oder dein Kontingent zu groß, nennt sie die Grenzen von Steam.
- Ist das Ergebnis unbekannt, klicke auf **Bei Steam prüfen**, bevor du es noch einmal versuchst.

Einen Eintrag aktualisieren:

- Wähle ihn unter **Meine Veröffentlichungen**. Du siehst, welche Felder der Seite, Dateien und benötigten Einträge ein Update ändern würde.
- Du kannst auch nur die Seite, die Vorschaubilder und die Abhängigkeiten aktualisieren. Der Inhalt wird dann nicht noch einmal gesendet.
- **Seite aus Steam übernehmen…** vergleicht die Seite bei Steam mit deinem Entwurf. Hake die Felder an, die du übernehmen willst.

### Abonnierte Einträge

- Wähle in **Workshop durchsuchen** einen Eintrag, um seine Beschreibung und die benötigten Einträge zu sehen. Ist er installiert, siehst du auch, ob dieses Spiel ihn laden kann und was er ändern darf.
- Ein Eintrag wird benutzt, sobald Steam ihn installiert hat und er die Prüfung besteht. Dieses Spiel muss ihn lesen können, und jedes Projekt, das er braucht, muss in einer erlaubten Version installiert sein, ohne Schleife.
- Haben zwei Einträge dasselbe Projekt, gilt zuerst dein eigenes Plugin, dann der älteste Eintrag.
- Solange Steam einen Eintrag aktualisiert, bleibt die installierte Version in Gebrauch.
- **Abonnements** zeigt den Stand jedes Eintrags: wartet auf Steam, wird heruntergeladen, wartet auf die Prüfung, verfügbar, es fehlt etwas, das er braucht, oder fehlgeschlagen und warum.
- Schlägt ein Download fehl, etwa weil die Festplatte voll ist, behebe die Ursache und drücke **Download erneut versuchen**.
- **Seite des Eintrags öffnen** zeigt dir einen Eintrag, der nicht benutzt werden kann.
- Ohne Steam werden abonnierte Einträge nicht geladen.
- Demo und Vollversion sind zwei verschiedene Apps. Jede hat eigene Einträge, Entwürfe und Inhaltsprofile, und jedes Steam-Konto auch.

### Spielstände und geänderte Inhalte

- Bevor ein Spielstand lädt, prüft das Spiel die Inhalte, mit denen er entstand. Es nennt jedes Projekt, das aktualisiert, ausgeschaltet, nicht mehr abonniert oder unbrauchbar ist, und alle anderen Inhalte, die jetzt an sind. Stimmst du zu, lädt der Spielstand mit seiner aufbewahrten Kopie.
- Geht das nicht, sagt das Spiel, warum: keine nutzbare Kopie, ein Update des Spiels, ein anderes Steam-Konto oder eine andere App, oder Steam läuft nicht. Der Spielstand und das laufende Spiel bleiben, wie sie sind.
- **Aufbewahrte Inhalte…** unter **Abonnements** listet die Kopien und die Spielstände, die sie brauchen. Dort kannst du Kopien entfernen, die du nicht brauchst. Braucht ein Spielstand sie noch, wirst du vorher gefragt. Die Kopie, die das laufende Spiel benutzt, kannst du nicht entfernen.

## Beispiele

Der Plugin-Editor schreibt die Dateien eines Plugins für dich. **Erweitert** zeigt jede Definition als Text. Das ist ein Schleim mit mehr LP, aufgebaut auf dem des Spiels:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Diese Fähigkeit trifft alles im Umkreis von 5 Feldern:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Dieser Boss benutzt den Schleim und setzt die Fähigkeit ein, sobald er nur noch die Hälfte seiner LP hat:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Um den Boss auf einer Karte einzusetzen, platziere ihn als Boss-Begegnung und stelle als Siegbedingung *Einen Boss besiegen* ein. Trage unter **Abhängigkeiten** die Projekt-ID des Plugins und einen Versionsbereich wie `>=1.0.0, <2.0.0` ein.

## Definitionen und Abhängigkeiten

- Ein Plugin kann Klassen, Feinde, Gebäude, Festungen, Fähigkeiten, Forschungen, Ereignisse, Bosse, Assets und Sprachen hinzufügen.
- Eine neue Definition hat eine eigene ID, `namespace:name`, und baut auf einer Verhaltensvorlage des Spiels auf.
- Behält eine Definition eine eingebaute ID, ersetzt sie die des Spiels. Die Dateien des Spiels ändern sich nie.
- Ein Skin ändert, wie eine Figur oder ein Gelände aussieht, aber keine Werte.

Willst du bei einer Heldenklasse, einem Monster oder einem Boss aus dem Spiel oder einem benötigten Plugin nur einige Zahlen ändern, behalte die ID und schreib `"adjust": true` dazu: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Ändern kannst du Werte und ihre Bereiche, Neigungen, Belohnungen und Resistenzen. Name, Aussehen, Fähigkeiten und alle Zahlen, die du weglässt, bleiben gleich.
- Anpassungen aus mehreren Plugins gelten in der Ladereihenfolge.
- Das Projekt muss die Berechtigung „overrides“ angeben.

Inhalte laden in der Reihenfolge, die ihre Abhängigkeiten verlangen. Fehlt eine Abhängigkeit, passt sie nicht oder entsteht eine Schleife, lädt der Inhalt nicht. Ältere Projekte behalten ihr Format und ihre Reihenfolge.

**Inhaltsprofile** legt fest, was das nächste Spiel lädt:

- Dort stehen die gewählten Plugins in Ladereihenfolge, jeweils mit der installierten, der gerade benutzten und der als Nächstes gewählten Version.
- **Nach oben** und **Nach unten** ändern die Reihenfolge, wo die Abhängigkeiten es erlauben. Sie bleibt für dasselbe Steam-Konto und dieselbe App gespeichert.
- Bevor du übernimmst, siehst du, was an- oder ausgeht und welche Karten, Kampagnen, Plugins und Spielstände ein Plugin benutzen, das du ausschaltest.
- Doppelklicke auf ein Problem, um das Plugin dazu zu finden. Eine Karte oder Kampagne kann die Plugins vorschlagen, die sie braucht.
- Wird ein abonnierter Eintrag nicht angeboten, steht der Grund dabei. Er kann zum Beispiel eine Kopie eines deiner eigenen Plugins sein.

## Ressourcen und Grenzen

| Was | Ressourcen und Grenzen |
|---|---|
| Fähigkeiten | Angriff, Heilung, Schild, Status, Beschwörung |
| Fähigkeitenbaum einer Klasse | beliebig viele passive Fähigkeiten, auch mehrere auf derselben Stufe |
| Aktive Fähigkeiten einer Klasse | eine erste und bis zu 12 weitere im selben Baum |
| Eigene Fähigkeiten eines Monsters | bis zu 4, die es selbst einsetzt, und eine Statusfähigkeit, die seine Treffer auf einem Helden hinterlassen |
| Wirkung eines Gebäudes | eine Angriffs-, Heil-, Schild- oder Statusfähigkeit, alle 2 Sekunden bis 12 Minuten, ab Gebäudestufe 1–3 |
| Forschung | ändert einen Wert |
| Burgpfade | Gebäude, Wirkungen, was auf Burgstufe 3 dazukommt, und entweder keine Spezialisierung oder mindestens zwei |
| Ereignisse | Gold, Feindwelle, höhere Werte |
| Bosse | 1–8 Phasen; auf Wunsch eigene LP, Angriff und Verteidigung; der Name kann ein Sprachschlüssel sein |
| Skins | Gelände, Heldenklassen, Monster, Gebäude, feindliche Festungen; nur das Aussehen |
| Bild und Ton nach Art | siehe die Liste unten |
| Bilder und Töne von Plugins | 256 MiB entpackte Bilder für alle aktiven Pakete zusammen; 64 MiB Töne im Speicher |
| Ein Paket nur mit Bildern und Sprachen | nur Skins und Sprachen; andere Definitionen werden abgelehnt |
| Animationsbogen | PNG: 24 Spalten × 5 Zeilen |
| Sprite, Symbol, Fähigkeitseffekt | PNG; 8192 px je Seite, 16 Millionen Pixel |
| Ton | WAV; mono oder stereo, höchstens 30 Sekunden |
| Ankerpunkt | 0–1 waagerecht, 0–1 senkrecht |
| Effektbilder | 1–64 |
| Vorschaubild | unter 1 MiB |
| Projekt zum Weitergeben | höchstens 2048 Dateien, insgesamt 64 MiB, je Datei 16 MiB |
| Karte | höchstens 2048 Felder je Seite |
| Kampagne | höchstens 127 Levelkarten |
| Welle eines Auslösers | 1–32 Feinde, die zur Burg oder zur Straße ziehen |
| Von einem Auslöser aufgedecktes Gebiet | ein Radius von 1–40 Feldern |
| Auftrag eines Auslösers | eine Belohnung von 1–99999 Gold, eine Frist von 0–6000 Ticks (20 Minuten) |
| Erkundungsreichweite einer Klasse | 10–400 Felder |
| Rückzug einer Klasse | ab 15 %–50 % ihrer LP |
| Neigungen einer Klasse (Erkunden, Jagen, Stehlen, Unterstützen, jede Art von Flagge und Besorgung) | 0–3 |

Fähigkeiten:

- Ein Held lernt eine Fähigkeit auf ihrer Stufe, sobald er die Fähigkeiten hat, die sie voraussetzt. Diese müssen zur selben Klasse gehören und dürfen keine Schleife bilden.
- Eine aktive Fähigkeit ist eine Fähigkeit des Plugins, aber nie eine Beschwörung. Sie kann bis zu 8 passive oder aktive Fähigkeiten der Klasse voraussetzen. Die erste darf keine voraussetzen. Jede hat ihre eigene Abklingzeit.
- Hat eine Klasse keine erste aktive Fähigkeit, behält sie die ihrer Basisklasse.
- Ein Monster kann Angriff, Heilung, Schild, Status oder Beschwörung einsetzen, jeweils mit eigener Abklingzeit. Außer bei Heilung muss dafür ein Held in Sicht sein. Eine Fähigkeit mit Vorwarnung markiert zuerst den Boden. Bei Bossen bestimmt die Phase, was sie einsetzen.
- Die Wirkung eines Gebäudes trifft Feinde oder Helden in Reichweite. Status stapeln sich nicht.

Burgpfade:

- Ein Pfad kann Gebäude des Spiels oder des Plugins benutzen. Die Wirkungen heißen wie bei den Pfaden des Spiels.
- Hat ein Pfad die ID eines eingebauten Pfads, ersetzt er diesen ganz. Mit einer neuen ID kommt ein Pfad hinter denen des Spiels dazu.
- Schreib seine Texte im Plugin-Editor, in jeder Sprache des Plugins.
- Ist der Pfad eines Königreichs nicht mehr geladen, spielt es sich wie eins ohne Pfad. Der Spielstand behält die Wahl.

Bild und Ton nach Art:

- Heldenklassen und Monster: ein Animationsbogen oder ein Sprite, dazu ein Ton.
- Gebäude: ein Sprite und ein Symbol.
- Feindliche Festungen: ein Sprite.
- Fähigkeiten: ein Effekt.
- Gelände-Skins: ein Sprite, ohne Durchsichtigkeit gezeichnet.
- Skin einer Einheit oder eines Gebäudes: dasselbe wie bei dem, was er verändert.
- Alles andere wird nicht benutzt und bringt eine Warnung. Kann das Spiel ein Bild oder einen Ton nicht verwenden, nimmt es das eingebaute.
- Ein Bild zählt mit Breite × Höhe × 4 zu den 256 MiB, jede Datei einmal. Über der Grenze werden die eingebauten Bilder benutzt.

## Kompatibilität mit der Spielversion

**Unterstützte Spielversionen** legt fest, mit welchen Versionen des Spiels das Projekt läuft. Trage vorerst `*` ein, das heißt jede. Das Spiel gibt noch keine Version an. Ein Projekt mit einem Versionsbereich kann deshalb nicht geprüft, geladen oder veröffentlicht werden. Die Version des Projekts und die Namen von Steam-Zweigen zählen nicht als Version des Spiels.

## Weiterlesen

- [Wie teste ich meine erste Mission?](creator-tutorial.md)
- [Wie wechsle ich die Sprache?](i18n.md)
- [Wie baue ich eine spielbare Karte?](editors.md)
- [Wayward Crown](../index.md)
