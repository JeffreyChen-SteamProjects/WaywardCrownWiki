---
title: "Mapy i teren"
description: "Dlaczego cel jest poza zasięgiem?"
---

## Dlaczego cel jest poza zasięgiem?

Sprawdź drogę od bramy zamku do wolnego pola przy celu. Zanim zlecisz prace terenowe, wyślij tam jeszcze raz zwiad. Zbadany teren zostaje na mapie, ale wrogowie mogli się przenieść.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Budynki](../gameplay/buildings.md)  ·  [Twierdze wrogów](enemy-buildings.md)  ·  [Edytor map i kampanii](../development/editors.md)

</nav>

1. Przytrzymaj prawy przycisk myszy i przeciągnij, by przesunąć mapę. Kółkiem myszy ją przybliżysz i oddalisz.

2. Ciemny teren jest niezbadany. Bohaterowie odkrywają go po drodze, a najdalej chodzą łowcy. Potwory widać tylko tam, gdzie twoje królestwo widzi w tej chwili.

3. Kliknij Warstwy (M), by pokazać na mapie znane zagrożenia, zaopatrzenie, złoto w drodze, prace ekipy i zasięg zaklęć.

## Prace terenowe

Wybierz projekt, a potem kliknij pole albo przeciągnij po mapie. Zajmą się tym odpowiedni robotnicy. Płacisz, gdy oznaczasz pole. Jeśli anulujesz, zanim zaczną, dostaniesz całość z powrotem.

| Nazwa | Funkcja |
| --- | --- |
| Droga | Wieśniacy kładą ją na otwartym terenie bez budynków. |
| Trawa | Druidzi zamieniają piasek, śnieg, błoto, kwietną łąkę lub las w łąkę. |
| Drzewo | Druidzi zamieniają pole w las. Spowalnia on ruch i zasłania widok. |
| Rośliny | Druidzi sadzą kwiaty i krzewy na otwartym terenie. |
| Góra | Krasnoludy usypują na otwartym terenie górę, przez którą idzie się wolno. Góry na sąsiednich polach są wyższe. |
| Kopanie | Krasnoludy kopią w skale przy tunelu albo przy innym oznaczonym polu. Najpierw przełącz widok pod ziemię. |
| Kopalnia | Góra daje 20 zł co sezon przez sześć sezonów. |
| Tunel | Przebija drogę przez jedno pole góry. |
| Obrona przełęczy | Brukuje przejście między górami. Posterunek strażnika lub Wieża strzelnicza w pobliżu spowalnia wrogów. Stos sygnałowy sięga dalej, a Bastion spowalnia mocniej. |
| Most zwodzony | Kliknij brzeg przy 1–4 polach wody. Podnosisz go i opuszczasz w Przeglądzie królestwa. Po czterech sezonach napraw go z tego samego brzegu. |

## Typy terenu

| Teren | Da się przejść | Koszt ruchu | Położenie | Pojawiający się wrogowie |
|-------|------------|-------------|-----------------|---------------------|
| **Łąka** | Tak | 1 | Płasko | Olbrzymi szczur, Bandyta, Harpia |
| **Las** | Tak | 2 | Nieco wyżej | Szlam, Zombie, Wilkor, Mroczny kultysta, Olbrzymi pająk, Saper, Gobliński szaman, Bandycki sabotażysta, Wiązacz klątw |
| **Góry** | Tak | 3 | Wysoko | Goblin, Szkielet, Smok, Ork siłacz, Goblin łucznik, Troll, Pikinier, Tarczownik, Bestia oblężnicza, Wrogi nekromanta, Widmowy łowca, Nietoperz wampir |
| **Woda** | Nie | — | Nisko | — |
| **Miasto** | Tak | 1 | Płasko | — |
| **Droga** | Tak | 1 | Płasko | — |
| **Bagno** | Tak | 3 | Nieco niżej | Plujnik jadu, Dzielący się szlam |
| **Pustynia** | Tak | 2 | Nieco wyżej | Piaskowa zjawa, Jadowity skorpion, Piaskowcowy strażnik |
| **Błoto** | Tak | 2 | Nieco niżej | — |
| **Śnieg** | Tak | 1 | Nieco wyżej | Jak na Łące |
| **Wzgórza** | Tak | 1 | Wyżej | Jak na Łące |
| **Pustkowie** | Tak | 2 | Nieco wyżej | Jak na Pustyni |
| **Kwietna łąka** | Tak | 1 | Płasko | Jak na Łące |
| **Preria** | Tak | 1 | Płasko | Jak na Łące |

:::tip[Koszt ruchu]
Im mniej, tym szybciej. Na polu z drogą koszt wynosi 1, więc droga najbardziej pomaga w górach i na bagnach (3).
:::

## Skrzynie ze skarbami

| Właściwość | Wartość |
|------------|---------|
| Początkowa liczba | 250 na mapie 1000 × 1000, mniej na mniejszej, co najmniej 10 |
| Złoto w skrzyni | 20 ~ 55 zł |
| Miejsce | Tam, gdzie da się przejść, poza Miastem |

Bohater otwiera skrzynię, gdy na nią wejdzie. Z badaniem „Zmysł skarbów” jest w niej o 50% więcej złota. Otwarta skrzynia znika po dwóch minutach gry i można na niej budować.

## Specyfikacja mapy

| Właściwość | Wartość |
|------------|---------|
| Domyślny rozmiar | 1000 × 1000 pól |
| Zakres do wyboru | 250 ~ 1000 pól |

## Generowanie mapy

Każda mapa w trybie piaskownicy jest losowa:

- Zamek i Miasto stoją w losowym miejscu środkowej połowy mapy. Przy niektórych kształtach krainy stoją gdzie indziej
- Twierdze wrogów są daleko od zamku
- Góry są tym wyższe, im bliżej środka pasma, a wzgórza rosną w stronę gór, przy których leżą
- Budynek na zboczu lub górze wyrównuje pod sobą teren

<!-- land-shapes:begin (written by tools/opening_docs.py; do not edit) -->
### Kształt krainy

| Kształt krainy | |
| --- | --- |
| Losowo | Na początku losowany jest jeden z ośmiu kształtów krainy. |
| Otwarta kraina | Wrogowie mogą przyjść z każdej strony. |
| Wyspa | Zamek stoi na wyspie. Przejść można tylko trzema lub czterema przesmykami. |
| Górska przełęcz | Góry dzielą mapę i prowadzi przez nie jedna przełęcz. Najazdy nadchodzą tylko z drugiej strony. |
| Wielka rzeka | Rzeka dzieli mapę. Przejść ją można tylko trzema brodami. |
| Dolina | Zamek stoi między dwoma pasmami gór. Dolina jest otwarta tylko na obu końcach. |
| Wybrzeże | Za zamkiem jest morze. Nie można na nim budować, a wrogowie stamtąd nie przychodzą. |
| Bagno | Prawie cała mapa to bagna i stawy, a po bagnie idzie się wolno. Pięć suchych dróg prowadzi z zamku do krawędzi. |
| Pustynia | Mapę pokrywają piasek i skały, a po piasku idzie się wolno. Las i trawa rosną tylko w oazach. |
<!-- land-shapes:end -->

## Czytaj dalej

- [Dlaczego budowa stoi?](../gameplay/buildings.md)
- [Jak powstrzymać najazdy?](enemy-buildings.md)
- [Jak stworzyć grywalną mapę?](../development/editors.md)
- [Wayward Crown](../index.md)
