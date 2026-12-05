---
title: "Mapy i teren"
---

Mapę widać z góry pod kątem, w polach w kształcie rombów, i ma ona wiele rodzajów terenu.

---

## Specyfikacja mapy

| Właściwość | Wartość |
|------------|---------|
| Domyślny rozmiar | 1000 × 1000 pól |
| Regulowany zakres | 250 ~ 1000 pól |

---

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
Niższe wartości oznaczają szybsze poruszanie się. Droga i Miasto mają najniższy koszt ruchu (1), podczas gdy Góry i Bagno mają najwyższy (3). Dobre wykorzystanie dróg może znacznie poprawić efektywność podróżowania poszukiwaczy przygód.
:::

---

## Mgła wojny

Mapa posiada trzy warstwy widoczności:

| Stan | Wygląd | Opis |
|------|---------|------|
| **Niezbadane** | Całkowicie ciemne | Nigdy nie widziane przez żadnego poszukiwacza przygód ani budynek |
| **Zbadane** | Przyciemnione | Wcześniej widziane, ale obecnie poza zasięgiem wzroku |
| **Widoczne** | W pełni oświetlone | Obecnie w zasięgu wzroku poszukiwacza przygód lub budynku |

**Co jest rysowane i gdzie.** To, co twoje, jest rysowane zawsze: budynki, bohaterowie, mieszkańcy, poborcy podatków, karawany i flagi nagród, także na terenie, którego nikt nie widzi. Leże albo starożytne ruiny są rysowane, gdy tylko zobaczono jakąkolwiek ich część, i tak zostają. Od tej chwili bohaterowie także wiedzą o leżu i mogą ruszyć na nie z własnej woli. Potwory są rysowane tylko wtedy, gdy widzi je bohater. Portale rozdarcia wymiarów są rysowane jako pierścienie fioletowego światła, gdy tylko zobaczono ich teren.

### Źródła widzenia

| Źródło | Zasięg widzenia |
|--------|-----------------|
| Zamek | 30 pól |
| Poszukiwacz przygód (bazowy) | 8 pól |
| Mag (dystansowy) | 12 pól |
| Łowca (dystansowy) | 11 pól |
| Budynek obronny (Wieża strzelnicza) | 16 pól |
| Zwykły budynek | 7 pól |
| Struktura twierdzy wrogów | 10 pól |

:::note[Widzenie poszukiwaczy dystansowych]
Magowie i Łowcy widzą dokładnie tak daleko, jak sięga ich atak (12 i 11 pól), dzięki czemu gracze widzą atakowane cele.
:::

---

## Generowanie mapy

Mapy piaskownicy powstają za każdym razem losowo:

1. Rozkłada się teren
2. Ląd dostaje wysokości: góry wznoszą się od podnóża ku środkowi pasma, wzgórza wspinają się ku górom, które otaczają, a stoki są wygładzone, więc wyżyny wyglądają jak zbocza, a nie stopnie. Poziom, którego mapa nie ma własnych wysokości (samouczek, królestwo z wersji demo, wyprawy), dostaje je z terenu w ten sam sposób. Budynek postawiony na zboczu lub na górze stoi na wyrównanym gruncie na średniej wysokości swojego obrysu.
3. Zamek i strefa Miasta stają w losowym miejscu środkowej połowy mapy
4. Na dzikich terenach rozrzuca się skrzynie ze skarbami: 250 na mapie 1000 × 1000 pól, na mniejszej mapie mniej, proporcjonalnie do jej powierzchni, nigdy mniej niż 10
5. Twierdze wrogów stają z dala od Zamku

---

## Skrzynie ze skarbami

| Właściwość | Wartość |
|------------|---------|
| Początkowa liczba | 250 na mapie 1000 × 1000, proporcjonalnie mniej na mniejszej, co najmniej 10 |
| Zakres złota | 20 ~ 55 szt. złota |
| Lokalizacja | Przejezdne obszary poza Miastami |

Poszukiwacze przygód automatycznie podnoszą skrzynie ze skarbami, gdy po nich przechodzą. Dzięki umiejętności badawczej „Zmysł skarbów” ilość złota jest zwiększona o +50%. Otwarta skrzynia zostaje na miejscu z odchylonym wiekiem przez dwie minuty czasu gry, a potem znika. Nie blokuje placu budowy, a postawiony na niej budynek ją usuwa.
