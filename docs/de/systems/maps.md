---
title: "Karten und Gelände"
---

Die Karte wird schräg von oben gesehen, in rautenförmigen Feldern, und hat viele Geländearten.

---

## Kartenspezifikationen

| Eigenschaft | Wert |
|-------------|------|
| Standardgröße | 1000 × 1000 Felder |
| Einstellbarer Bereich | 250 ~ 1000 Felder |

---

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

---

## Kriegsnebel

Die Karte hat drei Sichtbarkeitsstufen:

| Zustand | Aussehen | Beschreibung |
|---------|------------|-------------|
| **Unerforscht** | Vollständig dunkel | Wurde noch nie von einem Abenteurer oder Gebäude gesehen |
| **Erforscht** | Abgedunkelt | Wurde zuvor gesehen, aber befindet sich nicht in aktueller Sichtlinie |
| **Sichtbar** | Vollständig beleuchtet | Befindet sich aktuell in der Sichtlinie eines Abenteurers oder Gebäudes |

**Was wo gezeichnet wird.** Das Eigene wird immer gezeichnet: Gebäude, Helden, Dorfbewohner, Steuereintreiber, Karawanen und Kopfgeldflaggen, auch auf Boden, den niemand sieht. Ein Unterschlupf oder eine alte Ruine wird gezeichnet, sobald ein Teil davon gesehen wurde, und bleibt es. Von da an kennen auch die Helden den Unterschlupf und können ihn von sich aus angreifen. Monster werden nur gezeichnet, solange ein Held sie sieht. Die Portale eines Dimensionsrisses werden als Ringe aus violettem Licht gezeichnet, sobald ihr Boden gesehen wurde.

### Sichtquellen

| Quelle | Sichtweite |
|--------|------------|
| Burg | 30 Felder |
| Abenteurer (Basis) | 8 Felder |
| Magier (Fernkampf) | 12 Felder |
| Waldläufer (Fernkampf) | 11 Felder |
| Verteidigungsgebäude (Pfeilturm) | 16 Felder |
| Reguläres Gebäude | 7 Felder |
| Feindliche Festungsstruktur | 10 Felder |

:::note[Sichtweite von Fernkämpfern]
Magier und Waldläufer sehen genau so weit, wie sie angreifen können (12 und 11 Felder), damit Spieler die Ziele sehen, die sie angreifen.
:::

---

## Kartengenerierung

Sandkasten-Karten entstehen jedes Mal zufällig:

1. Das Gelände wird angelegt
2. Das Land erhält seine Höhen: Gebirge steigen von ihrem Fuß zur Mitte hin an, Hügel klettern zu den Bergen hinauf, die sie umgeben, und die Hänge werden geglättet, sodass das Hochland als Hang und nicht als Stufen erscheint. Ein Level, dessen Karte keine eigenen Höhen mitbringt (das Tutorial, das Demo-Königreich, die Expeditionen), bekommt sie auf dieselbe Weise aus seinem Gelände. Ein Gebäude am Hang oder auf einem Berg steht auf eingeebnetem Boden in der mittleren Höhe seiner Grundfläche.
3. Die Burg und ihr Stadtgebiet werden an einer zufälligen Stelle in der mittleren Hälfte der Karte gesetzt
4. Schatztruhen werden über die Wildnis verstreut: 250 auf einer Karte von 1000 × 1000 Feldern, auf einer kleineren Karte im Verhältnis zu ihrer Fläche weniger, nie weniger als 10
5. Feindliche Festungen werden weit von der Burg entfernt gesetzt

---

## Schatztruhen

| Eigenschaft | Wert |
|-------------|------|
| Anfangsanzahl | 250 auf einer Karte von 1000 × 1000, auf einer kleineren im Verhältnis, mindestens 10 |
| Goldbereich | 20 ~ 55g |
| Standort | Begehbare Bereiche außerhalb von Städten |

Abenteurer sammeln Schatztruhen automatisch ein, wenn sie darüber laufen. Mit der Forschungsfähigkeit „Schatzgespür" wird das Gold um +50% erhöht. Eine geöffnete Truhe bleibt mit zurückgeklapptem Deckel zwei Minuten Spielzeit stehen und verschwindet dann. Sie blockiert keinen Bauplatz, und ein Gebäude, das über ihr errichtet wird, räumt sie weg.
