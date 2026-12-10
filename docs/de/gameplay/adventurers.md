---
title: "Abenteurer"
---

Abenteurer sind das Herzstück des Spiels. Sie haben einen freien Willen und treffen Entscheidungen basierend auf ihrer Persönlichkeit, ihren Bedürfnissen und ihrem aktuellen Zustand.

---

## Klassenübersicht

| Klasse | Primärwert | Angriff skaliert mit | Angriffsreichweite | Rekrutierungsgebäude | Eigenschaften |
|--------|-----------|---------------------|-------------------|---------------------|--------------|
| **Krieger** | STR | Stärke | 3 | Kaserne | Hohe HP, hoher Angriff, kämpft aus nächster Nähe |
| **Magier** | INT | Intelligenz | 12 | Magierturm | Magische Fernkampfangriffe, niedrige HP |
| **Waldläufer** | AGI | Geschicklichkeit | 11 | Waldläuferhütte | Bogen-Fernkampfangriffe, hohe Neugier |
| **Wache** | STR | Stärke | 3 | Wachposten | Patrouilliert die Gebäude der Stadt, verlässt nie die Stadt |
| **Baumeister** | AGI | — | 3 | Baumeistergilde | Repariert Gebäude; kämpft nur gegen ein Monster, das ihn angreift |
| **Dieb** | AGI | Geschicklichkeit | 3 | Diebesgilde | Gierig und ausweichend, niedrige HP |

:::note[Angriffsreichweite]
Der Waldläufer (Pfeile), der Magier (Feuerbälle), der Pfadfinder (Wurfspeere), der Straßenwächter (Armbrustbolzen) und der Adept (Lichtsplitter) greifen mit Projektilen an, jeder mit seiner eigenen Art. Die übrigen kämpfenden Klassen kämpfen im Nahkampf: Sie schlagen aus bis zu 3 Feldern Entfernung zu und verursachen doppelten Schaden.
:::

<!-- hero-classes:begin (written by tools/hero_docs.py from the game's data; do not edit) -->
Jede Heldenklasse des Spiels, aus seinen Daten geschrieben: die sechs, die jedes Königreich anwirbt, und die Klassen, die die eigenen Gebäude eines Burgwegs anwerben.

| Klasse | Burgweg | Angeworben in | Lebenspunkte | Angriff | Angriffsreichweite | Fertigkeiten |
|---|---|---|---|---|---|---|
| **Krieger** | — | Kaserne | 70–150 | STR | 3 | Kraftvoller Schlag, Schildwall, Berserker, Kriegsherr, Kriegsschrei |
| **Magier** | — | Magierturm | 25–65 | INT | 12 | Feuerblitz, Mana-Schild, Kettenblitz, Erzmagier, Feuertornado |
| **Waldläufer** | — | Waldläuferhütte | 45–100 | GES | 11 | Präziser Schuss, Ausweichmanöver, Mehrfachschuss, Adlerauge, Windbruch |
| **Wache** | — | Wachposten | 50–120 | STR | 3 | Wachsamkeit, Befestigen, Provozieren, Bastion, Leibwache |
| **Baumeister** | — | Baumeistergilde | 30–70 | — | 3 | Schnellreparatur, Verstärken, Meisterhandwerk, Architekt, Notreparatur |
| **Dieb** | — | Diebesgilde | 35–80 | GES | 3 | Meucheln, Ausweichmanöver, Taschendieb, Schattentanz, Entwischen |
| **Schildritter** | Wächter | Bastion | 90–170 | STR | 3 | Wachsamkeit, Schildwall, Provozieren, Bastion, Eidschild, Eid des Stellvertreters, Zur Rettung |
| **Hospitaliter** | Wächter | Heiligtum | 50–100 | INT | 3 | Wachsamkeit, Mana-Schild, Befestigen, Bastion, Heilgebet |
| **Pfadfinder** | Wildnis | Wildlager | 50–105 | GES | 11 | Präziser Schuss, Ausweichmanöver, Mehrfachschuss, Adlerauge, Jägermal |
| **Tierhüter** | Wildnis | Bestienhütte | 65–135 | STR | 3 | Kraftvoller Schlag, Ausweichmanöver, Berserker, Adlerauge, Falkenstoß, Fährtenlesen, Tiergefährte, Deckung des Gefährten, Kräuterhilfe |
| **Grabritter** | Untot | Beinhaus | 95–175 | STR | 3 | Kraftvoller Schlag, Schildwall, Berserker, Kriegsherr, Knochenrüstung |
| **Nekromant** | Untot | Gruft | 40–90 | INT | 3 | Feuerblitz, Mana-Schild, Kettenblitz, Erzmagier, Siegel des Welkens, Knochenwache, Seelenschuld |
| **Marschall** | Ordnung | Wachthaus | 80–155 | STR | 3 | Wachsamkeit, Schildwall, Provozieren, Kriegsherr, Abriegelung, Sammelbefehl, Alarmrunde |
| **Straßenwächter** | Ordnung | Zollposten | 55–115 | GES | 10 | Präziser Schuss, Ausweichmanöver, Mehrfachschuss, Adlerauge, Geleitschutz |
| **Eidkrieger** | Tapferkeit | Kriegshalle | 85–165 | STR | 3 | Kraftvoller Schlag, Ausweichmanöver, Berserker, Kriegsherr, Spaltender Hieb, Sturm auf die Mauern, Blutrausch |
| **Bannerträger** | Tapferkeit | Quartiermeisterei | 70–140 | STR | 3 | Kraftvoller Schlag, Schildwall, Provozieren, Kriegsherr, Unbeugsamer Schrei |
| **Zauberklinge** | Arkanes | Akademie | 60–125 | INT | 3 | Feuerblitz, Ausweichmanöver, Kettenblitz, Erzmagier, Reißendes Licht, Phasenschritt, Runenriposte |
| **Adept** | Arkanes | Resonanzturm | 40–88 | INT | 11 | Feuerblitz, Mana-Schild, Kettenblitz, Erzmagier, Runenschutz |
| **Geleitwache** | Handel | Handelsgilde | 80–150 | STR | 3 | Wachsamkeit, Schildwall, Provozieren, Bastion, Warenschutz, Eilmarsch, Geleitdienst |
| **Karawanenführer** | Handel | Warenlager | 55–115 | GES | 3 | Präziser Schuss, Ausweichmanöver, Mehrfachschuss, Adlerauge, Wegmarke |
| **Inquisitor** | Tyrannei | Tribunal | 65–130 | INT | 3 | Feuerblitz, Mana-Schild, Provozieren, Erzmagier, Schreckensmal, Eiserner Eid |
| **Vollstrecker** | Tyrannei | Abgabenamt | 90–170 | STR | 3 | Kraftvoller Schlag, Schildwall, Berserker, Kriegsherr, Kettenurteil |
| **Alchemist** | — | Alchemistengilde | 45–85 | INT | 8 | Gezielte Nadeln, Feldschürze, Präzises Mischen, Meisterdestillateur, Feldalchemie |
| **Zwerg** | — | Zwergenhalle | 90–150 | STR | 3 | Steingeboren, Eisenbart, Hammertakt, Herz des Berges, Erdbrecher, Steinhaut |
| **Druide** | — | Druidenhain | 55–95 | INT | 8 | Rindenleib, Wilde Kraft, Blättersturm, Herz des Waldes, Fesselnde Wurzeln, Verjüngung, Dornenstoß |
<!-- hero-classes:end -->

---

## Detaillierte Werte

### Krieger

| Wert | Bereich |
|------|---------|
| HP | 70 – 150 |
| STR | 8 – 22 |
| AGI | 3 – 12 |
| INT | 1 – 8 |
| LCK | 1 – 10 |

**Persönlichkeitstendenzen**: Hoher Ruhm (0,5–1,0), moderate Gier (0,2–0,8), niedrige Neugier (0,0–0,2)

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Kraftvoller Schlag | Angriff ×1,15 |
| 6 | Schildwall | Verteidigung +5 |
| 10 | Berserker | Angriff ×1,3, HP ×0,9 |
| 15 | Kriegsherr | Angriff ×1,5, Verteidigung +8 |

### Magier

| Wert | Bereich |
|------|---------|
| HP | 25 – 65 |
| STR | 1 – 3 |
| AGI | 1 – 8 |
| INT | 12 – 28 |
| LCK | 3 – 14 |

**Persönlichkeitstendenzen**: Hohe Sicherheit (0,3–0,9), moderate Neugier (0,1–0,3)

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Feuerblitz | Angriff +5 |
| 6 | Mana-Schild | Verteidigung +4 |
| 10 | Kettenblitz | Angriff ×1,4 |
| 15 | Erzmagier | Angriff ×1,6, Angriff +8 |

### Waldläufer

| Wert | Bereich |
|------|---------|
| HP | 45 – 100 |
| STR | 4 – 14 |
| AGI | 8 – 20 |
| INT | 3 – 12 |
| LCK | 3 – 14 |

**Persönlichkeitstendenzen**: Sehr hohe Neugier (0,7–1,0), niedrige Sicherheit (0,0–0,4)

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Präziser Schuss | Angriff +4 |
| 6 | Ausweichmanöver | Ausweichrate +15% |
| 10 | Mehrfachschuss | Angriff ×1,35 |
| 15 | Adlerauge | Angriff ×1,5, Kritische Trefferrate +20% |

### Wache

| Wert | Bereich |
|------|---------|
| HP | 50 – 120 |
| STR | 3 – 10 |
| AGI | 2 – 8 |
| INT | 1 – 5 |
| LCK | 1 – 6 |

**Persönlichkeitstendenzen**: Sehr hohe Sicherheit (0,5–1,0), keine Neugier

**Besonderes Verhalten**: Automatisch zum Patrouillieren von Gebäuden eingeteilt; verlässt den Posten nicht, um entfernte Feinde zu verfolgen.

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Wachsamkeit | Verteidigung +3 |
| 6 | Befestigen | HP ×1,2 |
| 10 | Provozieren | Verteidigung +6, Angriff +3 |
| 15 | Bastion | HP ×1,4, Verteidigung +10 |

### Baumeister

| Wert | Bereich |
|------|---------|
| HP | 30 – 70 |
| STR | 1 – 6 |
| AGI | 4 – 14 |
| INT | 2 – 8 |
| LCK | 2 – 10 |

**Persönlichkeitstendenzen**: Sehr hohe Sicherheit (0,8–1,0), keine Neugier, kein Ruhm

**Besonderes Verhalten**: Kämpft nie von sich aus, nur gegen ein Monster, das ihn angreift. Reist automatisch zu beschädigten Gebäuden, um sie zu reparieren.

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Schnellreparatur | Reparaturgeschwindigkeit ×1,3 |
| 6 | Verstärken | Reparaturgeschwindigkeit ×1,5 |
| 10 | Meisterhandwerk | Reparaturgeschwindigkeit ×2,0 |
| 15 | Architekt | Reparaturgeschwindigkeit ×2,5, HP ×1,3 |

### Dieb

| Wert | Bereich |
|------|---------|
| HP | 35 – 80 |
| STR | 4 – 12 |
| AGI | 12 – 30 |
| INT | 3 – 12 |
| LCK | 6 – 18 |

**Persönlichkeitstendenzen**: Sehr hohe Gier (0,75–1,0), hohe Sicherheit (0,5–1,0), moderate Neugier (0,3–0,7), niedriger Ruhm (0,0–0,3)

**Besonderes Verhalten**: Seine Verteidigung ist das Ausweichen (10% + 1% pro AGI) statt der HP, und seine Gier zieht ihn zu den am besten bezahlten Aufträgen.

**Fähigkeitenbaum**:

| Stufe | Fähigkeit | Effekt |
|-------|-----------|--------|
| 3 | Meucheln | Kritische Trefferrate +12% |
| 6 | Ausweichmanöver | Ausweichrate +10% |
| 10 | Taschendieb | Kritische Trefferrate +20%, Angriff ×1,15 |
| 15 | Schattentanz | Ausweichrate +18%, Angriff ×1,35 |

---

## Zustandssystem

Die Details eines Helden sagen, was er gerade tut. Aus **Untätig** bricht er auf – **Auf dem Weg zum Auftrag**, **Erkundet**, **Patrouilliert** oder **Repariert** (nur der Baumeister) – oder ist **Im Kampf**; nach einem Kampf heißt es **Kehrt zurück**, dann **Rastet**, und danach ist er wieder **Untätig**.

---

## Unterkunftssystem

- Abenteurer ruhen und heilen sich bei niedrigen LP am nächsten Ort mit Platz aus: in ihrer eigenen Gilde (der, die sie angeworben hat, oder der, in die sie umgezogen sind), einem Gasthaus oder einem Wildlager. Die Burg nimmt nur Helden ohne Gilde auf; wessen Gilde voll ist, wartet dort auf ein Bett. Von etwa gleich nahen Orten kommt die eigene Gilde zuerst (sie zählt 8 Felder näher); wer um sein Leben läuft, nimmt den nächsten
- Untergebrachte Abenteurer wechseln in den Zustand **Rastet**: Sie verschwinden von der Karte und werden unverwundbar
- Jedes Gebäude kann bis zu **3** Gäste beherbergen
- Wenn ein Gebäude zerstört wird, werden alle Gäste darin sofort freigelassen
- Abenteurer verlassen die Unterkunft automatisch, sobald ihre HP vollständig wiederhergestellt sind

---

## Stufensystem

| Element | Beschreibung |
|---------|-------------|
| Maximale Stufe | 20 |
| Basis-XP | 40 XP (um Stufe 2 zu erreichen) |
| XP bis zur nächsten Stufe | 40, mit 1,6 multipliziert für jede Stufe nach der ersten (40 auf Stufe 1, 64 auf Stufe 2, etwa 102 auf Stufe 3) |
| Tötungs-XP | Variiert je nach Feindtyp (10 – 160 XP) |
| Kampf-XP | Jeder Treffer gewährt 1/5 der Tötungs-XP |
| Geteilter Sieg | Gold und EP eines Siegs werden geteilt, ohne dass etwas hinzukommt: Der Held mit dem letzten Schlag behält 60 %, wenn andere teilhaben, und der Rest geht zu gleichen Teilen an bis zu 3 Helden, die im Umkreis von 6 Feldern kämpfen oder im Umkreis von 10 Feldern in den letzten 30 Sekunden einen anderen versorgt haben |
| Auftrags-XP | Erkunden 15 XP, Verteidigen 25 XP, Töten 30 XP |

Beim Stufenaufstieg steigen primäre und sekundäre Werte zusammen mit HP.

**Fähigkeitenbaum**: Die Fähigkeiten einer Klasse sind ein Baum, keine feste Zahl von Plätzen: Jede Fähigkeit hat die Stufe, auf der sie erlernt wird, und kann andere Fähigkeiten voraussetzen, und ein Baum ist so groß, wie seine Klasse Fähigkeiten hat. Ein Held erlernt jede Fähigkeit, die seine Stufe und das bereits Erlernte erlauben. Sein Panel zeigt den Baum: Erlerntes fett, Kommendes grau mit der Stufe, auf der es kommt, jeweils unter der Fähigkeit, die es voraussetzt. Eine mit (aktiv) markierte Fähigkeit setzt der Held selbst ein; die anderen ändern seine Werte dauerhaft. Ein Held eines Burgpfads (die sechzehn Klassen, die die Gebäude der Pfade anwerben) kann seine erste aktive Fähigkeit schon ab Stufe 1 wirken, aber schwächer: bis Stufe 3 mit halber Stärke, ab Stufe 4 mit drei Vierteln und ab Stufe 7 mit voller Stärke; sein Panel zeigt, wie stark sie gerade ist. Ein Sammelruf oder eine Verlangsamung wächst in ihrer Dauer, jede andere Fähigkeit in ihrer Wirkung.

---

## Persönlichkeitssystem

Jeder Abenteurer hat vier Persönlichkeitswerte (0,0 – 1,0), die beeinflussen, ob er Aufträge annimmt:

| Eigenschaft | Effekt |
|-------------|--------|
| **Gier** | Höhere Werte bedeuten, dass der Abenteurer mehr Wert auf die Belohnung legt |
| **Sicherheit** | Höhere Werte bedeuten, dass der Abenteurer Gefahren meidet |
| **Ruhm** | Höhere Werte bedeuten, dass der Abenteurer Kampfmissionen bevorzugt |
| **Neugier** | Höhere Werte bedeuten, dass der Abenteurer Erkundung bevorzugt |

In den Details eines Helden steht jeder Wert als Wort: **schwach** unter 0,35, **mäßig** bis 0,7, **stark** ab 0,7.

**Wie ein Held einen Auftrag abwägt**:

- Die Belohnung zählt nach der Gier des Helden, ein Hundertstel je Gold, und zählt umso weniger, je höher seine Stufe ist (ab Stufe 2 teilt der Held sie durch seine Stufe × 0,6)
- Der Ruhm des Auftrags zählt nach dem Ruhmstreben des Helden, die Gefahr gegen ihn nach seiner Vorsicht
- Ein Erkunden-Auftrag bekommt von einem neugierigen Helden etwas mehr (0,3 × Neugier), und Ansehen fügt ein wenig hinzu
- Die Entfernung zieht ab, wieder weniger bei höherer Stufe, und ein Held unter 40 % seiner Lebenspunkte zählt die Gefahr zweimal mehr

- Eine **Warnung**-Markierung wird nie angenommen
- Eine Belohnung unter **Stufe × 20** Gold wird von vornherein abgelehnt
- Wachen nehmen nie Aufträge an, sie patrouillieren stattdessen in der Stadt
- Helden unter Stufe 8 lehnen Aufträge innerhalb einer Warnzone ab
- Ein Abenteurer nimmt den Auftrag mit dem höchsten Wert an, sofern dieser über 0,1 liegt

---

## Das eigene Leben der Helden

Ein Held ohne Aufgabe wägt alles ab, was ihm offensteht, und nimmt das Beste: einen Auftrag, eine Besorgung in der Stadt oder eine Erkundung.

- **Besorgungen**: bessere Ausrüstung in der Schmiede kaufen, Tränke auf dem Markt auffüllen, in der Bibliothek lernen, einen Abend im Gasthaus verbringen (15 Gold; Brunnen und Garten sind kostenlos) oder verwundet bzw. müde heimkehren. Jede braucht das Gebäude, das Gold und einen echten Bedarf, und der Held geht dafür zu diesem Gebäude. Solange ein Monster in Sicht ist oder ein bekanntes Nest steht, nimmt ein gesunder Held keinen freien Abend: Er geht auf das nächste los, das er wagt (ein Nest auf jeder Stufe, auch Stufe 1, wenn sein Ruhmeshunger seine Vorsicht übertrifft), oder erkundet. Wo zuletzt ein Monster gesehen wurde, wird noch drei Minuten gejagt, bis die Krone den Ort leer sieht; ein Held, der ein bekanntes Nest nicht angreift, jagt rundherum, außerhalb seiner eigenen Reichweite zur Mauer.
- **Verbindlichkeit**: Ein Held beendet den Weg, den er begonnen hat. Nur eine Erkundung wird nach 30 Sekunden für etwas deutlich Besseres aufgegeben. Gefahr geht weiterhin vor: Ein schwer verletzter Held sucht den nächsten Rastplatz auf.
- **Festungen**: Auf jeder Stufe, auch Stufe 1, ziehen mutige Helden von sich aus gegen bekannte feindliche Festungen, wenn sie sich eine allein zutrauen; jeder Held kann sie ausrauben, ein Dieb am eifrigsten.
- **Unterstützung**: Ein Held, dessen Klasse andere versorgt (heilt, beschirmt, anfeuert oder für sie einsteht) und der keine eigene Arbeit hat, geht mit einem Trupp: dem nächsten Helden im Umkreis von 30 Feldern, der zu einer Kopfgeldarbeit oder einem Marsch unterwegs ist oder kämpft und dessen Arbeit er mit diesem Trupp wagt. Er folgt dem Trupp, wenn dieser weiterzieht, und verlässt ihn, wenn der Trupp fällt, anhält oder heimgeht, wenn er selbst verwundet ist oder nach 2 Minuten.
- **Erinnerung**: Ein Held behält einige Dinge, die ihm widerfahren sind, jeweils für einige Minuten. Wessen Gilde angegriffen wurde, dem sind Verteidigungsaufträge 30 % mehr wert; wem ein anderer Held in schwerer Not half oder wer neben einem anderen für einen Auftrag bezahlt wurde, dem ist ein Auftrag mehr wert, den dieser Held hält; wer schwer verwundet heimkehrte oder einen solchen Helden fallen sah, verlangt im Umkreis von 12 Feldern um den Ort bessere Aussichten. Die Heldenansicht zeigt, woran er sich erinnert.
- **Eine verlorene Gilde**: Ein Held, dessen Gilde zerstört oder abgerissen wird, ist nicht verloren. Er zieht von selbst in das nächste Gebäude, das seine Klasse rekrutiert und Platz hat, auch in eine wiederaufgebaute Gilde. Bis dahin gewährt ihm die Burg Obdach: 3 Helden je Burgstufe für 5 Minuten, weitere für 100 Sekunden. Läuft die Zeit ab, verlässt der Held das Königreich mit allem, was er trägt; Protokoll und Chronik melden es vorher, und seine Ansicht zählt die Sekunden.
- **Was ein Held zeigt**: Ein Held zuckt zusammen, wenn er getroffen wird, hebt eine Hand, wenn seine Fähigkeit auslöst, jubelt, wenn er eine Stufe aufsteigt, und sackt dort zusammen, wo er fällt, bevor der Staub ihn nimmt. Mit „Bewegung verringern“ (Einstellungen) tut er nichts davon.
- **Neigungen der Klassen**: Jede Klasse hat ihre Gewohnheiten. Krieger kämpfen, bis sie schwer verletzt sind, und stürmen gern Festungen; Magier bleiben in Stadtnähe, ziehen sich früh zurück und lernen gern; Waldläufer reisen weit und bevorzugen Erkundungsaufträge; Diebe nehmen den bestbezahlten Auftrag und plündern Festungen; Wachen und Baumeister bleiben in der Stadt. Die eigene Vorsicht und Neugier eines Helden verschieben das ein wenig, und sein Panel nennt seine Neigungen. Auch der Aktionsradius ist bei jedem Helden anders: Je kühner und neugieriger er ist, desto weiter entfernt er sich von der Burg, sodass zwei Helden derselben Klasse nicht im selben Gebiet bleiben. Ein Held sucht zuerst unbekanntes Land in seinem Radius auf; ist keines mehr übrig, zieht er etwas weiter hinaus und wandert zur anderen Seite seines Radius, statt um die Stadt zu kreisen.
- **Zurückschlagen**: Hat ein Monster einen Helden in den letzten etwa zwei Sekunden angegriffen (ein Biss, ein Schlag, ein Pfeil oder eine Fertigkeit; auch ein ausgewichener Angriff zählt), antwortet der Held: Er geht zuerst auf genau dieses Monster los, vor allem anderen (seinem Weg, einem Diebstahl, einer Besorgung), wo es auch steht; schießt es von außerhalb seiner Sicht, läuft er hin, und in Reichweite kämpft er. Das tut jede Klasse, auch der Baumeister: Der kämpft sonst nie und nur gegen das Monster, das ihn getroffen hat. Die Antwort dauert, solange das Monster lebt und noch zu finden ist: in Sicht des Helden oder noch auf der Karte zu sehen, weil es einen Helden angegriffen hat. Sie endet, wenn das Monster fällt oder aus der Sicht verschwindet oder wenn der Mut des Helden bricht und er fliehen will; dann lässt der Held die Verfolgung und entscheidet neu. Ein Held auf dem Heimweg oder auf dem Weg zur Rast antwortet nicht. Das Monster, das einen Helden angegriffen hat, ist 10 Sekunden lang auf der Karte zu sehen, wo es auch ist, damit der Angreifer sofort zu sehen ist.
- **Flucht aus dem Kampf**: Unter der Hälfte seiner HP überlegt ein kämpfender Held bei 50 %, 40 %, 30 %, 20 % und 10 % seiner HP, ob er flieht, auf jeder Stufe einmal, und je tiefer er sinkt, desto eher flieht er. Jedes Mal wägt er seine Furcht gegen seinen Mut ab. Seine Furcht setzt sich zusammen aus der Furcht des grimmigsten Monsters in seiner Nähe (jede Monsterart hat ihre eigene: Riesenratte 1, Goblin 3, Skelett 6, Troll 14, Drache 18, ein Elite-Monster mehr), aus der Tiefe seiner Wunde und daraus, wie bereitwillig seine Klasse flieht (ihr Rückzugspunkt, 15 % bis 50 % der HP, den der eigene Sicherheitswunsch des Helden ein wenig verschiebt; Klassen, die bis zum Tod kämpfen, also Grabritter, Eidkrieger, Vollstrecker und Schildritter, tragen nichts bei). Sein Mut ergibt sich aus seiner Erfahrungsstufe, dem, was eine kühne Eigenschaft beisteuert (Mutig und Fanatiker 4, Stoisch und Auserwählt 3, Zäh 2), und der Standfestigkeit, die ihm seine Ausrüstung gibt. Je weiter seine Furcht über seinem Mut liegt, desto eher flieht er. Hat ein Kampf einen Helden der Stufe 1 gegen ein Monster mit Furcht 5 auf 10 % gebracht, ist er als Magier in etwa 83 % der Fälle schon geflohen, als Waldläufer in 64 %, als Krieger in 55 % und als Eidkrieger in 32 %; auf Stufe 20 sind es 62 %, 27 %, 12 % und fast nie, gegen einen Troll auf Stufe 1 dagegen 89 %, 76 %, 69 % und 51 %. Ein Held, den das Monster zurückschlägt, das er angegriffen hat, entscheidet genauso. Ist kein Monster mehr in der Nähe, macht sich ein Held unter dem Rückzugspunkt seiner Klasse auf, um sich zu heilen.
- **Einen Helden lesen**: Das Panel eines Helden sagt, was er gerade tut und warum, wohin er geht, was er braucht und wie er zu jedem offenen Auftrag steht: unterwegs, beschäftigt oder der Grund, aus dem er ablehnte, samt der Belohnung, die ihn umstimmen würde. Das Panel eines Auftrags listet die Helden nach diesen Gründen, die am leichtesten zu gewinnenden zuerst. Das Panel endet mit dem Werdegang des Helden, seinen letzten acht Taten samt Spielzeit: die gekaufte Ausrüstung und das Studium, die angenommenen Aufträge und was den Ausschlag gab (der Lohn, andere, die schon dabei waren, oder seine Erinnerungen), was er erhielt und an wessen Seite, wer ihm schwer verwundet zu Hilfe kam und wann er umkehrte.

## Abenteurer und Fraktionen

Rebellen, Überläufer und menschliche Spione nutzen dieselben Klassen, erlernten Fähigkeiten, Ausrüstung und Tränke wie rekrutierte Abenteurer. Ihre Fraktionsbeziehungen bestimmen Kampf und Unterstützung. Sie verbrauchen das begrenzte Geld und die Vorräte ihrer eigenen Gilde und erholen sich in einem bestehenden Lager. Überläufer behalten Namen und Geschichte; bei unenttarnten Spionen bleibt die Fraktion unbekannt. Fremde Helden teilen weder Forschung noch Rekrutierungsplätze der Krone. Der Heldenpinsel im Editor setzt königliche, verbündete, neutrale oder feindliche Abenteurer.

**Braunbär · Jagdfalke** — Ruft einen Hund. Ab Stufe 8 wird gegen Fernkämpfer ein wendiger Falke, gegen schwere Rüstung oder Gruppen ab drei ein kräftiger Bär gewählt, sonst ein Hund. Alle teilen das Kartenlimit von 12 Beschworenen, folgen auf begehbarem Boden, kosten keinen Unterhalt, geben keine Beute und bleiben beim Missionswechsel zurück.

### Dauerhafte Gefährten

Echte Beiträge zu gefährlichen gemeinsamen Kämpfen schaffen gegenseitige Kameradschaft. Wirksame Heilung, tatsächlich absorbierter Schildschaden oder für einen schwer verwundeten Helden getragener Schaden können eine einseitige Lebensschuld begründen; wiederholte ergänzende Zusammenarbeit kann eine gegenseitige Partnerschaft bilden. Jeder Held behält höchstens drei wichtige Gefährten, auch in Spielständen und Kampagnenabschnitten mit Heldenübernahme. Schwächere Beziehungen verblassen ohne Kontakt; Tod oder endgültiger Abschied entfernt betroffene Verbindungen. Beuteanteile allein, bloße Nähe, unwirksame Hilfe und abgebrochene Aufträge stärken keine Beziehung. Abgeschlossene gemeinsame Arbeit steht im Werdegang; Beziehungen gewähren keinen dauerhaften Angriffs- oder Rüstungsbonus.

### Einladungen unter Gefährten

Ein Held, der sich für ein Kopfgeld gegen einen Stützpunkt meldet, kann bis zu drei nahe untätige Gefährten einladen. Jeder entscheidet nach aktueller Gesundheit, Vorräten, Gefahr, Weg und erwartetem Anteil am Lohn und darf andere Arbeit wählen. Offene Einladungen reservieren begrenzte Sammelplätze und lassen Raum für weitere Freiwillige. Sie laufen aus und haben eine Wartezeit; sie starten die Sammlung nicht neu und unterbrechen weder Ruhe, Rettung, Kampf noch andere Aufgaben. Annahme und Ablehnung ändern die Bindungsstärke nicht. Speicherstände behalten aktuelle Angebote; die nächste Kampagnenkarte löscht Einladungen und Wartezeiten, erhält aber die Identitäten.

### Gefährten unterwegs

Helden behalten ihre eigenen Wege und Rückzugsentscheidungen. Auf einem sicheren Marsch zu einem Stützpunkt warten sie einmal auf einen nahen zurückgebliebenen Gefährten, höchstens acht Sekunden. Unterstützer bevorzugen sicher erreichbare Gefährten, folgen bei geänderter oder gefährlicher Arbeit nicht weiter und überschreiten ihre normale Reichweite nicht. Ein Verlust hinterlässt kurze begrenzte örtliche Vorsicht und einen Geschichtseintrag, ohne den Unmut zu erhöhen. Speichern erhält die ursprüngliche Frist; die nächste Karte löscht die Wartezeit.

### Gefährten verstehen

Heldendetails zeigen bis zu drei Gefährten, den Ursprung ihrer Bindung und ob sie zusammen arbeiten, anderswo im Königreich oder in Reserve sind. Kopfgelddetails zeigen Antworten, Ablehnungsgründe und die ursprüngliche Restzeit. Lebende Gefährten lassen sich über ihren Namen finden. Wichtige Rettungen, Zusammenarbeit und Verluste stehen in Chronik und Abschlussgeschichten; wiederholte Nachrichten werden gebündelt, Tod und dauerhafter Fortzug getrennt erfasst.

<!-- BEGIN COMBAT PAIRINGS -->
### Kampfzusammenstellungen

Jede Einzelprüfung beginnt mit acht Helden auf St. 8 und 7000 Gold Gesamtkapital für Gebäude, nötige Ausbauten, Forschung, einen Trank pro Held, endliche Reagenzien oder Belagerungsvorräte sowie 200 Gold pro Held (der Rest verbleibt in der Schatzkammer). Helden bewegen sich und zaubern eigenständig; lenke sie über Gebäude und Aufträge. Jeder Feind ist Veteran oder stärker und marschiert ungesehen aus der Ferne heran; jede Prüfung dauert bis zu 20 Minuten.

#### Schildausdauer

Schilde und Heilung brauchen dennoch Schadensquellen, um schwere Rüstung zu knacken.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Schildritter ×2, Hospitaliter ×2, Waldläufer ×2, Magier ×2 | Bastion, Heiligtum, Magierturm | Schildgewebe, Heilschulung | 7000 | 143.6–319 | 8 | 12.9–26.28 | 0 / 3, 222 / 140 |
| 2 | Krieger ×2, Magier ×2, Waldläufer ×4 | Kaserne, Magierturm, Waldläuferhütte | Kampftaktik, Arkane Affinität | 7000 | 124.6–198.6 | 8 | 19.5–28.37 | 0 / 0, 0 / 0 |

#### Giftkontrolle

Gift verbraucht bezahlte Phiolen und verliert gegen Reinigung oder verstreute Feinde an Wirkung.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Alchemist ×2, Schildritter ×2, Hospitaliter ×2, Waldläufer ×2 | Alchemistengilde, Bastion, Heiligtum, Altar der Reinigung | Ätzmittel, Schildgewebe, Reinigungsweite | 7000 | 118.6–140.6 | 8 | 19.76–21.5 | 201 / 0, 30 / 0 |
| 2 | Magier ×3, Waldläufer ×3, Krieger ×2 | Magierturm, Waldläuferhütte, Altar der Reinigung | Arkane Affinität, Scharfe Augen, Reinigungsweite | 7000 | 91.6–106.6 | 8 | 25.98–27.67 | 0 / 0, 0 / 0 |

#### Fernkampftürme

Türme sichern festes Gelände; Jäger und Pioniere bestrafen eine offene Rückseite.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Wache ×2, Waldläufer ×4, Straßenwächter ×2 | Wachposten, Waldläuferhütte, Zollposten, Pfeilturm, Pfeilturm, Frostturm, Leuchtfeuer | Frostgitter, Signaloptik, Scharfe Augen | 7000 | 35.6–104.6 | 8 | 12.88–35.51 | 0 / 0, 0 / 0 |
| 2 | Krieger ×3, Magier ×2, Waldläufer ×3 | Kaserne, Magierturm, Pfeilturm, Frostturm | Kampftaktik, Frostgitter | 7000 | 57.6–83.6 | 7 | 14.63–22.29 | 0 / 0, 0 / 0 |

#### Begleiterexpedition

Begleittiere hängen an lebenden Tierhütern; standhafte Fronten stumpfen ihren Ausbruch ab.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Tierhüter ×3, Pfadfinder ×3, Waldläufer ×2 | Bestienhütte, Wildlager, Waldläuferhütte | Rudeltraining, Wildhüterwache, Gerader Flug | 7000 | 33.4–226.6 | 8 | 15.63–51.77 | 0 / 0, 0 / 0 |
| 2 | Krieger ×2, Waldläufer ×3, Magier ×3 | Kaserne, Waldläuferhütte, Magierturm | Scharfe Augen, Kampftaktik | 7000 | 74.6–142.6 | 8 | 18.79–24.92 | 0 / 0, 0 / 0 |

#### Nahkampfsturm

Ein rascher Nahkampfvorstoß ist anfällig für Giftwolken und Kreuzfeuer.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Eidkrieger ×4, Bannerträger ×2, Waldläufer ×2 | Kriegshalle, Quartiermeisterei, Waldläuferhütte | Blutschwur, Bannerwache | 7000 | 60.6–63.6 | 7 | 20.28–25.3 | 0 / 0, 0 / 0 |
| 2 | Krieger ×4, Magier ×2, Waldläufer ×2 | Kaserne, Magierturm, Waldläuferhütte | Kampftaktik, Eisenhaut | 7000 | 43.6–108.6 | 8 | 18.49–24.38 | 0 / 0, 0 / 0 |

#### Belagerungsdurchbruch

Belagerungsvorräte sind endlich; schütze die Nachschublinie und schleife das Lager, ehe Verstärkung eintrifft.

| # | Helden | Gebäude | Forschung | Kapital | Zeit (s) | Lebend | Schaden/s | Heilung / Schildabsorption |
|---|---|---|---|---|---|---|---|---|
| 1 | Bannerträger ×2, Eidkrieger ×2, Waldläufer ×4 | Quartiermeisterei, Kriegshalle, Waldläuferhütte | Belagerungsvorrat, Blutschwur | 7000 | 51.6–102 | 8 | 42.12–81.96 | 0 / 0, 0 / 0 |
| 2 | Waldläufer ×4, Krieger ×2, Magier ×2 | Waldläuferhütte, Kaserne, Magierturm | Scharfe Augen, Kampftaktik | 7000 | 58.6–171 | 8 | 27.89–71.19 | 0 / 0, 0 / 0 |

<!-- END COMBAT PAIRINGS -->
