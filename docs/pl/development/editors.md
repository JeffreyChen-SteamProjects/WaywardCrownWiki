---
title: "Edytor map i kampanii"
description: "Jak stworzyć grywalną mapę?"
---

## Jak stworzyć grywalną mapę?

1. Wybierz projekt, a następnie kliknij pole lub przeciągnij po mapie.

2. Wybierz dekorację, by ją postawić, albo przeciągnij i puść, by malować drogi. Użyj Zaznacz → Przenieś, by przestawić postawione obiekty. R obraca, Esc anuluje, Delete usuwa wybraną dekorację, a Ctrl+Z / Ctrl+Y cofa lub ponawia style dróg bez usuwania nowych dróg. Edytor map współdzieli te narzędzia; dekoracje z edytora nie podlegają zwrotowi.

3. Kamera: przytrzymaj prawy przycisk myszy i przeciągnij, by przesunąć mapę. Kółko myszy przybliża i oddala.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Mapy i teren](../systems/maps.md)  ·  [Samouczek twórcy](creator-tutorial.md)  ·  [Tworzenie pluginów](plugins.md)

</nav>

## Edytor map

Przycisk **Edytor map** u góry ekranu **Twórca i warsztat Steam** (menu główne) otwiera edytor z nową mapą; przyciski obok otwierają „Mapy i kampanie” oraz „Menedżer pluginów”, a obszar roboczy działa także bez Steama. Zapisane mapy są wyświetlane, uruchamiane, edytowane, importowane i eksportowane na karcie **Mapy** menedżera map, który otwiera przycisk **Kampanie** w menu głównym.


Samodzielne mapy i kampanie współdzielą cele, porażki, wyzwalacze i do trzech planów zwycięstwa po cztery warunki. Zapis i ponowne otwarcie zachowują reguły; cofanie zachowuje ID chronionych celów. Brakujące cele i cykliczne zależności fal blokują nadpisanie.

### Funkcje

- **Malowanie terenu** — Wybierz typ terenu i namaluj go na mapie za pomocą pędzla (rozmiar 1 – 20) lub wypełnij obszar
- **Budynki i jednostki** — Umieszczaj budynki gracza, bohaterów korony, twierdze wrogów, potwory i skrzynie ze skarbami, przesuwaj Zamek lub usuwaj obiekty. Edytor wymaga tylko wolnego terenu: to, do czego królestwo najpierw potrzebowałoby poziomu zamku, drogi zamku albo zgody poziomu, stawia się swobodnie. Droga to jeden z terenów, a nie budynek
- **Losowanie** — Wygeneruj losową mapę jako punkt wyjścia
- **Cofnij / Ponów** — Do 30 kroków (Ctrl+Z / Ctrl+Y); przyciski są wyszarzone, gdy nie ma czego cofnąć ani ponowić; wybranie innego rozmiaru mapy zaczyna pustą mapę, a starą przywraca jedno Cofnij
- **Klawisze i komunikaty** — E wybiera Wymaż, F włącza lub wyłącza Wypełnij, [ i ] zmniejszają i powiększają pędzel, a Ctrl+S zapisuje; podpowiedź każdego przycisku pędzla mówi, co robi. Można je zmienić w Ustawieniach > Klawisze, we własnej grupie; klawisze gry są sprawdzane osobno, więc ten sam klawisz może być czarem w grze i pędzlem w edytorze. Odrzucone umieszczenie podaje powód w wierszu stanu, skrzynia lub potwór trafia po jednym na pole, choćby przeciągnięcie było długie, a Wymaż sięga tak daleko, jak maluje pędzel (rozmiar 1 to jedno pole). Zapis jest potwierdzany w wierszu stanu, a **Test** najpierw zapisuje mapę.
- **Ustawienia mapy** — Rozmiar (100 – 1000 kafelków na bok), nazwa, autor i inne szczegóły, początkowe złoto i warunek zwycięstwa
- **Zapisz/Wczytaj** — Zapisuj mapę pod jej nazwą; Zamknij, Esc i Nowy pytają przed porzuceniem niezapisanych zmian (Zapisz / Odrzuć / Anuluj), a odrzucenie nigdy niezapisanej kampanii usuwa jej folder
- **Obiekty…** — Edytuj w edytorze obiektów klasy bohaterów, potwory, budynki, twierdze i bossów we własnym pakiecie zawartości. Przycisk pokazuje listę twoich pakietów oraz **Nowy pakiet zawartości…** i nie wymaga zapisanej mapy. Pakiet to samodzielna wtyczka; zapisanie go wczytuje zawartość ponownie, więc to, co definiuje, można od razu stawiać. Mapa albo kampania zaczyna wymagać pakietu dopiero wtedy, gdy zostanie zapisana z czymś z tego pakietu
- **Test** — Uruchamia zapisaną mapę albo kampanię na edytowanym poziomie w osobnej grze, z pakietami zawartości, których wymaga, i niczym więcej z twoich rzeczy
- **Wyzwalacze** — Edytor wyzwalaczy nazywa warunki, akcje i ich pola w języku gry. **Wybierz na mapie** ukrywa go, aż klikniesz pole, którego kolumnę i wiersz wpisuje, a Anuluj pyta, zanim porzuci twoje zmiany.
- **Rysowanie na mapie** — W edytorze rozbudowy kryjówek **Zaznacz strefę na mapie** ukrywa go, aż klikniesz dwa rogi na mapie, a strefa wybrana w jego tabeli przyjmuje ten prostokąt. Na karcie Mapa kampanii kliknięcie podglądu przenosi węzeł wybrany w tabeli w kliknięte miejsce, a podgląd jest rysowany od nowa.
- **Panele** — Pędzle i zasady mapy (albo kampania) to panele z kartami obok mapy: przeciągnij panel na drugą stronę albo poza okno, zamknij go i przywróć przyciskiem **Panele**. Tereny, budynki, twierdze i bossów wybiera się po obrazkach, a edytor i okna, które otwiera (edytor obiektów, edytor wyzwalaczy, szczegóły mapy), można zmaksymalizować

Mapa przechowuje bohaterów i potwory, które postawisz: stoją tam, gdy gra się zaczyna. W trakcie gry rekrutowani są kolejni bohaterowie i pojawiają się kolejne potwory.

### Typy terenu

- Łąka, Las, Góry, Woda, Pustynia, Droga, Błoto, Bagno, Śnieg, Wzgórza, Pustkowie, Kwietna łąka

### Co zachowuje mapa

Zapisana mapa zachowuje:

- Swój teren
- Swoje wysokości
- Budynki, twierdze wrogów, skrzynie ze skarbami oraz postawieni bohaterowie i potwory
- Pozycję Zamku
- Szczegóły mapy, początkowe złoto i warunek zwycięstwa

## Edytor kampanii

Kampanie są tworzone, otwierane, importowane i eksportowane na karcie **Kampanie** menedżera map (przycisk **Kampanie** w menu głównym). Otwarcie kampanii uruchamia edytor map z panelem kampanii, dzięki czemu mapę każdego poziomu i jego ustawienia edytujesz w jednym miejscu.

### Funkcje

- **Kolejność poziomów** — Przesuwaj poziomy w górę i w dół przyciskami strzałek
- **Warunki zwycięstwa** — Ustaw warunki zwycięstwa dla każdego poziomu, w tym typ twierdzy dla *Zniszczyć każdą budowlę jednego rodzaju*
- **Teksty fabularne** — Ustaw tekst wstępny i tekst ukończenia
- **Zasoby początkowe** — Ustaw początkowe złoto dla każdego poziomu
- **Przeniesienie** — Zachowaj złoto, bohaterów i badania z poprzedniego poziomu
- **Ograniczenia budynków** — Ogranicz typy budynków dostępnych dla gracza
- **Wyzwalacze** — Skryptowe komunikaty i odblokowania budynków dla poziomu
- **Pola królestwa** — Początkowy poziom zamku na danym poziomie, limit czasu, rada z odprawy i do dwóch opcjonalnych znalezisk
- **Dodatkowe cele i porażki** — Więcej warunków zwycięstwa, wymaganych lub opcjonalnych, i więcej sposobów przegranej (polegli bohaterowie, utracone budynki lub karawany), w dwóch tabelach z Dodaj i Usuń
- **Pochodzenie celu** — Pod celem zwycięstwa: czy boss jest umieszczony na mapie, czy uruchamiany przez wyzwalacz, oraz czy typ twierdzy pochodzi z gry, czy z wtyczki i ile ich stoi na mapie; cel dodatkowego celu mówi to samo w podpowiedzi

### Opcje warunków zwycięstwa

Edytory pokazują je z nazwy, w twoim języku.

| Warunek zwycięstwa | Opis |
|-----|------|
| **Brak celu** | Tryb swobodny, brak warunku zwycięstwa |
| **Zniszczyć każdą strukturę wroga** | Zniszcz wszystkie twierdze wrogów |
| **Przetrwać określony czas** | Przetrwaj przez określony czas |
| **Zgromadzić złoto** | Zgromadź określoną ilość złota |
| **Zniszczyć każdą budowlę jednego rodzaju** | Zniszcz konkretny typ twierdzy |
| **Utrzymać zamek przez określony czas** | Broń Zamku przez określony czas |
| **Otworzyć każdą skrzynię** | Zbierz wszystkie skrzynie ze skarbami |
| **Pokonać nazwanego bossa** | Pokonaj nazwanego bossa, ustawionego na mapie lub uruchomionego wyzwalaczem |
| **Kursy karawan i brak wrogich budowli** | Doprowadź do określonej liczby opłaconych kursów karawany i zniszcz wszystkie twierdze wrogów |
| **Wróć z lochu z łupem** | Sprowadź drużynę z lochu z łupami określoną liczbę razy |
| **Wykonaj wszystkie wymagane zadania** | Wygrana, gdy wykonane jest każde zadanie, które dają wyzwalacze poziomu |

### Co zachowuje kampania

Kampania zachowuje razem, we własnym folderze, swoją nazwę, autora i opis, ustawienia każdego poziomu i po jednej mapie na poziom; menedżer map eksportuje ją i importuje w całości.

## Udostępnianie niestandardowych treści

- Mapy i kampanie udostępnia się eksportem i importem w menedżerze map
- Zaimportowana mapa pojawia się na karcie Mapy, gotowa do gry z menu głównego
- Zaimportowana kampania pojawia się na karcie Kampanie i wśród kampanii w menu głównym
- Gdy gra działa przez Steam, przycisk **Opublikuj w Warsztacie** w menedżerze map umieszcza Twoją mapę lub kampanię w Warsztacie Steam, a subskrybowane pojawiają się na jego listach z oznaczeniem [Warsztat]. Steam dba o ich aktualizacje, więc nie można ich edytować, zmieniać nazwy ani usuwać; **Duplikuj** tworzy własną mapę
- Pakiet zawartości instaluje się samodzielnie: opublikuj go albo udostępnij jego ZIP osobno, a kto go zainstaluje, znajdzie jego klasy, potwory, budynki i twierdze we własnych grach, bez żadnej mapy. Mapa albo kampania, która umieszcza coś z pakietu, wymaga tej wtyczki: publikuj najpierw pakiet (okno publikacji zaproponuje wtedy element Warsztatu pakietu jako wymagany)

<!-- town-beautification:begin (written by tools/town_docs.py; do not edit) -->
### Upiększanie miasta

**Narzędzia**

Szesnaście dekoracji kosztuje po 10, 25 lub 50 zł. w stałej cenie. Osiem stylów dróg jest darmowych. Przenoszenie, obracanie i zmiana barwy są darmowe; usunięcie zwraca połowę zapłaconej ceny, zaokrąglonej w dół za każdą sztukę.

Ozdoba: bez usług, kolizji, dochodu ani premii bojowych, ale każda widzi trochę wokół siebie. Darmowe przenoszenie i obracanie.

Fontanny, ogrody i dzwonnice wyświetlają się z ikonami i cenami w sekcji Upiększanie miasta → Dekoracje. Wybór jednej z nich używa zwykłego stawiania budynków i zachowuje jej działanie, cenę oraz zasady odblokowania. Zwykła droga znajduje się w sekcji Darmowe drogi.

Wybierz dekorację, by ją postawić, albo przeciągnij i puść, by malować drogi. Użyj Zaznacz → Przenieś, by przestawić postawione obiekty. R obraca, Esc anuluje, Delete usuwa wybraną dekorację, a Ctrl+Z / Ctrl+Y cofa lub ponawia style dróg bez usuwania nowych dróg. Edytor map współdzieli te narzędzia; dekoracje z edytora nie podlegają zwrotowi.

Darmowe style dróg zachowują zwykłą prędkość drogi. Przeciągnij i puść, by malować; wyczyszczenie stylu zostawia drogę nienaruszoną. Nawierzchnie dopasowują się do zboczy i wysokości terenu.
<!-- town-beautification:end -->

Pędzel bohaterów pozwala wybrać Koronę, Przyjazną, Neutralną lub Wrogą frakcję niezależnie od klasy; zapis mapy oraz cofanie i ponawianie zachowują tę tożsamość.

## Czytaj dalej

- [Dlaczego cel jest poza zasięgiem?](../systems/maps.md)
- [Jak sprawdzić pierwszą misję?](creator-tutorial.md)
- [Dlaczego nie widać zmian?](plugins.md)
- [Wayward Crown](../index.md)
