---
title: "Mapy i teren"
description: "Dlaczego cel jest poza zasięgiem?"
---

## Dlaczego cel jest poza zasięgiem?

1. Kamera: przytrzymaj prawy przycisk myszy i przeciągnij, by przesunąć mapę. Kółko myszy przybliża i oddala.

2. Ciemny teren jest niezbadany. Bohaterowie rozpraszają mgłę w marszu, a łowcy zapuszczają się najdalej. Odsłonięty teren zostaje na mapie, lecz potwory widać tylko tam, gdzie sięga obecny wzrok bohatera.

3. Twoje królestwo wykryło legowisko. Kliknij Warstwy (M), aby przełączać nakładki mapy: znane zagrożenia, zaopatrzenie, złoto w drodze, prace ekipy i zasięg zaklęć.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Budynki](../gameplay/buildings.md)  ·  [Twierdze wrogów](enemy-buildings.md)  ·  [Edytor map i kampanii](../development/editors.md)

</nav>

## prace terenowe

Oznacz pola na mapie, a właściwi robotnicy zajmą się resztą. Złoto pobierane jest przy oznaczeniu i zwracane w całości, jeśli anulujesz przed rozpoczęciem prac.

Wybierz projekt, a następnie kliknij pole lub przeciągnij po mapie.

| Nazwa | Funkcja |
| --- | --- |
| Droga | Wieśniacy kładą kamienną drogę na otwartym, niezabudowanym terenie. |
| Trawa | Druidzi zamieniają piasek, śnieg, błoto, łąkę lub las z powrotem w otwartą trawę. |
| Drzewo | Druidzi sadzą drzewa, zmieniając pole w las spowalniający ruch i zasłaniający wzrok. |
| Rośliny | Druidzi sieją dzikie kwiaty i zarośla na otwartym terenie. |
| Góra | Krasnoludy spiętrzają otwarty teren w góry, przez które idzie się powoli. Sąsiadujące pola górskie wznoszą się wspólnie wyżej. |
| Kopanie | Krasnoludy drążą skałę przylegającą do tunelu lub innego oznaczonego pola. Przełącz widok na podziemia, by oznaczać. |
| Kopalnia | Wydobywaj 20 złota co porę roku przez sześć pór. |
| Tunel | Przebij drogę przez jedno pole gór. |
| Obrona przełęczy | Wybrukuj przełęcz. Posterunki i wieże spowalniają wrogów. Latarnie zwiększają zasięg, bastiony siłę efektu. |
| Most zwodzony | Wybierz brzeg przy 1–4 polach wody. Steruj w podsumowaniu i napraw na tym brzegu po czterech porach roku. |

## Typy terenu

| Teren | Przejezdny | Koszt ruchu | Położenie | Odradzanie wrogów |
|-------|------------|-------------|-----------------|---------------------|
| **Łąka** | Tak | 1 | Płasko | Olbrzymi szczur, Bandyta, Harpia |
| **Las** | Tak | 2 | Nieco wyżej | Szlam, Zombie, Wilkor, Olbrzymi pająk, Mroczny kultysta |
| **Góry** | Tak | 3 | Wysoko | Goblin, Szkielet, Smok, Ork siłacz, Goblin łucznik, Troll |
| **Woda** | Nie | — | Nisko | — |
| **Miasto** | Tak | 1 | Płasko | — |
| **Droga** | Tak | 1 | Płasko | — |
| **Bagno** | Tak | 3 | Nieco niżej | — |
| **Pustynia** | Tak | 2 | Nieco wyżej | Piaskowa zjawa |
| **Błoto** | Tak | 2 | Nieco niżej | — |
| **Śnieg** | Tak | 1 | Nieco wyżej | Olbrzymi szczur, Bandyta, Harpia |
| **Wzgórza** | Tak | 1 | Wyżej | Olbrzymi szczur, Bandyta, Harpia |
| **Pustkowie** | Tak | 2 | Nieco wyżej | Piaskowa zjawa |
| **Kwietna łąka** | Tak | 1 | Płasko | Olbrzymi szczur, Bandyta, Harpia |
| **Preria** | Tak | 1 | Płasko | Olbrzymi szczur, Bandyta, Harpia |

:::tip[Koszt ruchu]
Niższe wartości oznaczają szybsze poruszanie się. Droga i Miasto mają najniższy koszt ruchu (1), podczas gdy Góry i Bagno mają najwyższy (3). Dobre wykorzystanie dróg może znacznie poprawić efektywność podróżowania bohaterów.
:::

## Skrzynie ze skarbami

| Właściwość | Wartość |
|------------|---------|
| Początkowa liczba | 250 na mapie 1000 × 1000, proporcjonalnie mniej na mniejszej, co najmniej 10 |
| Zakres złota | 20 ~ 55 szt. złota |
| Lokalizacja | Przejezdne obszary poza Miastami |

Bohaterowie automatycznie podnoszą skrzynie ze skarbami, gdy po nich przechodzą. Dzięki umiejętności badawczej „Zmysł skarbów” ilość złota jest zwiększona o +50%. Otwarta skrzynia zostaje na miejscu z odchylonym wiekiem przez dwie minuty czasu gry, a potem znika. Nie blokuje placu budowy, a postawiony na niej budynek ją usuwa.

## Specyfikacja mapy

| Właściwość | Wartość |
|------------|---------|
| Domyślny rozmiar | 1000 × 1000 pól |
| Regulowany zakres | 250 ~ 1000 pól |

## Generowanie mapy

Mapy piaskownicy powstają za każdym razem losowo:

1. Rozkłada się teren
2. Ląd dostaje wysokości: góry wznoszą się od podnóża ku środkowi pasma, wzgórza wspinają się ku górom, które otaczają, a stoki są wygładzone, więc wyżyny wyglądają jak zbocza, a nie stopnie. Poziom, którego mapa nie ma własnych wysokości (samouczek, królestwo z wersji demo, wyprawy), dostaje je z terenu w ten sam sposób. Budynek postawiony na zboczu lub na górze stoi na wyrównanym gruncie na średniej wysokości swojego obrysu.
3. Zamek i strefa Miasta stają w losowym miejscu środkowej połowy mapy (pozostałe kształty krainy ustawiają go według własnej reguły)
4. Na dzikich terenach rozrzuca się skrzynie ze skarbami: 250 na mapie 1000 × 1000 pól, na mniejszej mapie mniej, proporcjonalnie do jej powierzchni, nigdy mniej niż 10
5. Twierdze wrogów stają z dala od Zamku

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
| Wybrzeże | Za zamkiem leży morze. Nie da się na nim budować i nie przychodzi stamtąd żaden wróg. |
| Bagno | Prawie cała mapa to bagna i stawy, a po bagnie idzie się wolno. Pięć suchych dróg prowadzi z zamku do krawędzi. |
| Pustynia | Mapę pokrywają piasek i skały, a po piasku idzie się wolno. Las i trawa rosną tylko w oazach. |
<!-- land-shapes:end -->

## Czytaj dalej

- [Dlaczego budowa stoi?](../gameplay/buildings.md)
- [Jak powstrzymać najazdy?](enemy-buildings.md)
- [Jak stworzyć grywalną mapę?](../development/editors.md)
- [Wayward Crown](../index.md)
