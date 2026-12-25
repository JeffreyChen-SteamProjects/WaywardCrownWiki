---
title: "Edytor map i kampanii"
description: "Jak stworzyć grywalną mapę?"
---

## Jak stworzyć grywalną mapę?

Postaw zamek i zostaw drogę od jego bramy do celu. Zapisz mapę i w nią zagraj. Gdy bohater może stanąć przy celu, dodaj ozdoby, skrzynie i więcej wrogów.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Mapy i teren](../systems/maps.md)  ·  [Samouczek twórcy](creator-tutorial.md)  ·  [Tworzenie pluginów](plugins.md)

</nav>

1. Wybierz pędzel, a potem kliknij pole albo przeciągnij po mapie.

2. Do dekoracji i stylów dróg służą narzędzia opisane niżej w części *Upiększanie miasta*.

3. Przytrzymaj prawy przycisk myszy i przeciągnij, by przesunąć mapę. Kółkiem myszy ją przybliżysz i oddalisz.

## Edytor map

Otwórz **Twórca i Warsztat Steam** w menu głównym i kliknij na górze **Edytor map**. Zaczniesz od nowej mapy. Steam nie jest potrzebny. **Mapy i kampanie** obok pokazują na karcie **Mapy** twoje zapisane mapy. Tam w nie zagrasz, zmienisz je, zaimportujesz i wyeksportujesz.

Mapy i poziomy kampanii mają te same cele, warunki porażki i wyzwalacze. Każda mapa i każdy poziom może mieć do trzech planów zwycięstwa, a każdy plan do czterech warunków. Nie zapiszesz mapy, na której brakuje celu ochrony albo fale uruchamiają się nawzajem w kółko.

### Funkcje

- **Malowanie terenu**: maluj pędzlem o rozmiarze 1 – 20 albo wypełnij cały obszar.
- **Budynki i jednostki**: stawiaj budynki, bohaterów, twierdze wrogów, potwory i skrzynie, przesuwaj Zamek albo wymazuj. Edytor potrzebuje tylko wolnego terenu. Poziom zamku, droga zamku i blokady poziomu nie mają tu znaczenia. Droga to teren, a nie budynek.
- **Strona bohatera**: oprócz klasy wybierz stronę: Korona, Przyjazna, Neutralna albo Wroga.
- **Losowy teren**: zacznij od losowej mapy.
- **Cofnij / Ponów**: do 30 kroków (Ctrl+Z / Ctrl+Y). Zmiana rozmiaru mapy zaczyna pustą mapę. Cofnij przywraca starą.
- **Klawisze**: E wybiera wymazywanie, F włącza i wyłącza Wypełnij, [ i ] zmniejszają i powiększają pędzel, a Ctrl+S zapisuje. Pierwsze cztery zmienisz w Ustawienia > Klawisze. Mogą być takie same jak klawisze w grze.
- **Stawianie i wymazywanie**: jeśli czegoś nie da się postawić, wiersz stanu mówi dlaczego. Na polu mieści się jedna skrzynia albo jeden potwór. Wymazujesz tak szeroko, jak maluje pędzel (rozmiar 1 to jedno pole).
- **Ustawienia mapy**: rozmiar (100 – 1000 pól na bok), nazwa, autor i inne szczegóły, początkowe złoto i warunek zwycięstwa.
- **Zapis i wczytywanie**: mapa zapisuje się pod swoją nazwą. Zamknięcie, Esc i Nowa najpierw pytają o niezapisane zmiany. Jeśli odrzucisz kampanię, której nigdy nie zapisano, zniknie też jej folder.
- **Obiekty…**: edytuj klasy bohaterów, potwory, budynki, twierdze i bossów we własnym pakiecie treści. Wybierz któryś z twoich pakietów albo **Nowy pakiet treści…**. Gdy zapiszesz pakiet, możesz stawiać na mapie to, co w nim jest. Mapa lub kampania wymaga pakietu dopiero wtedy, gdy zapiszesz ją z czymś z tego pakietu.
- **Test**: zapisuje mapę i uruchamia ją w osobnej grze, tylko z pakietami treści, których wymaga. W kampanii uruchamia poziom, który edytujesz.
- **Wyzwalacze**: **Wybierz na mapie** ukrywa edytor wyzwalaczy. Kliknij pole, a jego kolumna i wiersz wpiszą się same. Anuluj pyta, zanim odrzuci twoje zmiany.
- **Rysowanie na mapie**: w edytorze ekspansji legowisk wybierz strefę w tabeli, kliknij **Zaznacz strefę na mapie** i kliknij dwa rogi. Na karcie mapy w kampanii wybierz węzeł w tabeli i kliknij podgląd, by go tam przenieść.
- **Panele**: przeciągnij panel na drugą stronę albo poza okno, albo go zamknij. Przywrócisz go przyciskiem **Panele**.

Bohaterowie i potwory, których postawisz, są na mapie od początku gry. Nowi bohaterowie i tak będą dochodzić, a nowe potwory się pojawiać.

### Typy terenu

- Łąka, Las, Góry, Woda, Pustynia, Droga, Błoto, Bagno, Śnieg, Wzgórza, Pustkowie, Kwietna łąka

### Co zachowuje mapa

Zapisana mapa zachowuje teren i wysokości, położenie zamku, wszystko, co na niej stoi, szczegóły mapy, początkowe złoto i warunek zwycięstwa.

## Edytor kampanii

W oknie **Mapy i kampanie**, na karcie **Kampanie**, utworzysz, otworzysz, zaimportujesz i wyeksportujesz kampanię. Otwiera je też **Własne kampanie** → **Zarządzaj plikami…** w menu głównym. Gdy otworzysz kampanię, włączy się edytor map z panelem kampanii. Tam edytujesz mapę i ustawienia każdego poziomu.

### Funkcje

- **Kolejność poziomów**: przesuwaj poziomy w górę i w dół strzałkami.
- **Warunki zwycięstwa**: ustaw po jednym na poziom. *Zniszczyć wszystkie budynki jednego rodzaju* wymaga też typu twierdzy.
- **Tekst fabuły**: wpisz wstęp i zakończenie.
- **Zasoby na start**: ustaw początkowe złoto każdego poziomu.
- **Przenoszenie**: zachowaj złoto, bohaterów i badania z poprzedniego poziomu.
- **Ograniczenia budynków**: wybierz, z których budynków gracz może korzystać.
- **Wyzwalacze**: pokazują komunikaty i odblokowują budynki w trakcie poziomu.
- **Pola królestwa**: ustaw początkowy poziom zamku, limit czasu, poradę w odprawie i do dwóch znalezisk dla chętnych.
- **Dodatkowe cele i porażki**: dodaj więcej warunków zwycięstwa, wymaganych albo nie, i więcej sposobów na przegraną: polegli bohaterowie, utracone budynki lub utracone karawany.
- **Skąd jest cel**: pod celem zwycięstwa widać, czy boss stoi na mapie, czy przywołuje go wyzwalacz. Przy typie twierdzy widać, czy pochodzi z gry, czy z pluginu, i ile ich jest na mapie. Przy dodatkowym celu mówi to podpowiedź.

### Opcje warunków zwycięstwa

| Warunek zwycięstwa | Opis |
|-----|------|
| **Brak celu** | Swobodna gra, nie ma czego wygrać |
| **Zniszcz wszystkie budynki wrogów** | Zniszcz wszystkie twierdze wrogów |
| **Przetrwaj określony czas** | Przetrwaj ustawiony czas |
| **Zgromadź złoto** | Odłóż ustawioną ilość złota |
| **Zniszczyć wszystkie budynki jednego rodzaju** | Zniszcz wszystkie twierdze jednego typu |
| **Utrzymać zamek przez określony czas** | Broń Zamku przez ustawiony czas |
| **Otwórz wszystkie skrzynie** | Otwórz wszystkie skrzynie ze skarbami |
| **Pokonaj bossa z imieniem** | Pokonaj bossa, który stoi na mapie albo którego przywołuje wyzwalacz |
| **Kursy karawan i brak budynków wrogów** | Doprowadź do zapłaty za ustawioną liczbę kursów karawan i zniszcz wszystkie twierdze wrogów |
| **Wróć z lochu z łupem** | Sprowadź drużynę z lochu z łupem ustawioną liczbę razy |
| **Wykonaj wszystkie wymagane zadania** | Wykonaj każde zadanie, które dają wyzwalacze poziomu |

### Co zachowuje kampania

Kampania zachowuje nazwę, autora, opis, ustawienia poziomów i mapę każdego poziomu, we własnym folderze. Menedżer map eksportuje i importuje cały folder.

## Udostępnianie niestandardowych treści

- W oknie **Mapy i kampanie** użyj przycisków **Importuj** i **Eksportuj**. Zaimportowane mapy są na karcie **Mapy**. Zaimportowane kampanie są na karcie **Kampanie** i w menu głównym, w części **Własne kampanie**.
- Chcesz dać mapę lub kampanię do Warsztatu Steam? Uruchom grę przez Steam i w oknie **Mapy i kampanie** kliknij **Opublikuj w Warsztacie**.
- Pozycje, które subskrybujesz, mają oznaczenie [Warsztat]. Steam sam je aktualizuje, więc nie możesz ich edytować, usunąć ani zmienić im nazwy. **Duplikuj** tworzy twoją własną kopię.
- Pakiet treści udostępnia się osobno: opublikuj go albo wyślij jego ZIP. Kto go zainstaluje, ma jego klasy, potwory, budynki i twierdze we własnych grach. Mapa nie jest potrzebna.
- Mapa lub kampania, w której jest coś z pakietu, wymaga tego pakietu. Najpierw opublikuj pakiet. Okno publikacji zaproponuje potem jego pozycję z Warsztatu jako wymaganą.

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Upiększanie miasta

**Narzędzia**

Jest 16 dekoracji po 10, 25 lub 50 zł i ceny nie rosną. Drogowskaz z latarnią i gołębnik kosztują 10 zł, a wóz ze zbiorami i mosiężna sfera armilarna 25 zł. Te cztery można obracać w cztery strony. Osiem stylów dróg jest darmowych, tak jak przenoszenie, obracanie i zmiana koloru. Usunięcie zwraca połowę ceny, zaokrągloną w dół.

Dekoracje są tylko dla wyglądu. Nie blokują drogi, nie dają dochodu ani siły, ale każda widzi trochę wokół siebie. Przenoszenie i obracanie za darmo.

Fontanny, ogrody i dzwonnice są w sekcji Upiększanie miasta → Dekoracje, z ikonami i cenami. Stawiasz je jak zwykłe budynki. Działanie, ceny i odblokowanie są takie same. Zwykła droga jest w sekcji Darmowe drogi.

Wybierz dekorację i kliknij, by ją postawić. Drogi maluj, przeciągając i puszczając. Widok przesuniesz w każdej chwili, przeciągając prawym przyciskiem myszy. Wybierz → Przenieś przestawia to, co już stoi. R obraca, Esc anuluje, Delete usuwa wybraną dekorację. Ctrl+Z / Ctrl+Y cofa lub ponawia style dróg, ale nowe drogi zostają. Edytor map ma te same narzędzia. Za dekoracje autora mapy nie ma zwrotu.

Style dróg są darmowe i nie zmieniają szybkości. Przeciągnij i puść, by malować. Usunięcie stylu zostawia drogę. Drogi układają się na zboczach.
<!-- town-beautification:end -->

## Czytaj dalej

- [Dlaczego cel jest poza zasięgiem?](../systems/maps.md)
- [Jak sprawdzić pierwszą misję?](creator-tutorial.md)
- [Dlaczego nie widać zmian?](plugins.md)
- [Wayward Crown](../index.md)
