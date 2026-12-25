---
title: "Tworzenie pluginów"
description: "Dlaczego nie widać zmian?"
---

## Dlaczego nie widać zmian?

Zmiany w twojej zawartości działają od następnej gry. Trwająca gra zostaje przy tym, co wczytała. Zweryfikuj projekt i jego zależności, a potem zacznij nową grę.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Samouczek twórcy](creator-tutorial.md)  ·  [Lokalizacja](i18n.md)  ·  [Edytor map i kampanii](editors.md)

</nav>

**Projekty lokalne** → **Zweryfikuj zawartość** → **Test gry**

## Tworzenie i testowanie

Otwórz **Twórca i Warsztat Steam** z menu głównego, menedżera map lub Menedżera pluginów. [Samouczek twórcy](creator-tutorial.md) omawia każdy szablon. Własne projekty możesz tworzyć, sprawdzać, testować, importować i eksportować bez Steama.

### Projekty

- **Projekty lokalne** pokazują przy każdym projekcie wynik ostatniej weryfikacji i to, czy ta gra może go wczytać. Wybierz projekt, by zobaczyć licencję, wersje gry, wymagania i folder.
- **Importuj zawartość** przyjmuje ZIP, plik mapy lub folder projektu. Możesz je też upuścić na okno.
- **Eksportuj…** zapisuje ZIP lub folder. **Otwórz folder** pokazuje pliki projektu.
- Jeśli w wybranym folderze taka nazwa już jest, nowa będzie brzmieć nazwa-2, nazwa-3 i tak dalej. Nie możesz wybrać folderu, do którego Steam pobiera zawartość.
- Enter na projekcie lokalnym otwiera jego edytor.
- Najpierw zapisz w edytorze. Dopóki są niezapisane zmiany, weryfikacja, eksport, test gry i publikacja czekają.

### Weryfikacja i test gry

- Na mapie może być do 64 twierdz, 256 skrzyń i 32 postawionych bossów.
- Jeśli bohaterowie nie mogą dojść z zamku do twierdzy, skrzyni lub postawionego bossa, dostaniesz ostrzeżenie. Jeśli jest to potrzebne do zwycięstwa, będzie to błąd.
- Sprawdzane są też ścieżki i limity plików, listy i pętle wyzwalaczy.
- Kliknij problem dwa razy, by otworzyć pole mapy albo definicję, której dotyczy.
- Test gry zaczyna się od listy pluginów w kolejności wczytywania. Widać na niej, co każdy dodał lub zastąpił, a także które pominięto i dlaczego.
- W czasie testu raport ocenia czas tiku, pamięć i atlas grafik jako „w porządku”, „warto obserwować” lub „za ciężko” i podpowiada, co pomoże.

### Edytor pluginów

- **Duplikuj** kopiuje definicję pod nowym ID.
- Nie usuniesz definicji, dopóki używa jej inna.
- Klasy, wrogowie, budynki, twierdze i badania mają formularz właściwości: zakresy i przyrost statystyk, złoto z wroga, ceny, klasa, którą rekrutuje budynek, kogo wysyła twierdza i czego dotyczy badanie. Nieznane ID od razu dostaje oznaczenie.
- Fazy bossa to tabela: zdrowie, przy którym każda się zaczyna, i jej umiejętności. Liczba, limit i czas ostrzeżenia umiejętności mają osobne pola.
- Niezapisana praca zostaje jako szkic. Po awarii otwórz projekt jeszcze raz, by ją przywrócić.

Na karcie **Zasoby**:

- Upuść pliki, by je zaimportować. Przy każdym obrazie widać jego widoczny obszar oraz limity rozmiaru i pamięci. Możesz go podejrzeć jako teren lub ikonę.
- Każdy plik ma wiersz ze źródłem i autorem oraz listę definicji, które go używają. Listę możesz zmienić.
- Gdy zmienisz nazwę pliku, zmieni się wszędzie, gdzie jest używany. Używanego pliku nie da się usunąć.
- Jeśli pole wskazuje plik, którego nie ma, możesz wskazać inny.

### Kopie

- Zaimportowany folder lub ZIP i kopia zrobiona przez **Utwórz lokalną, edytowalną kopię** dostają własne ID projektu. Autor, źródło i licencja zostają, ale kopia nie dostaje aktualizacji z pozycji oryginału w Warsztacie.
- Oryginału ze Steama nie można zmieniać.
- Pusta licencja oznacza, że nie masz zgody na udostępnianie.
- Przy publikacji kopii przegląd pokazuje projekt, wersję, autora, stronę i warunki oryginału. Przed wysłaniem potwierdź, że podajesz autora i przestrzegasz warunków. Jeśli licencji nie ma, potwierdź, że masz zgodę autora.
- Szczegóły kopii mówią, gdy zmieni się oryginał, który subskrybujesz.

### Publikacja

Do publikacji potrzebny jest Steam i edycja gry z Warsztatem.

1. Najpierw opublikuj wymagane pluginy.
2. W kroku strony wpisz tytuł i tekst. Możesz napisać stronę dla każdego języka. Gracze z innym językiem zobaczą stronę domyślną.
3. Dodaj obraz podglądu mniejszy niż 1 MiB. Możesz go zrobić z projektu albo przyciąć obraz do kwadratu.
4. Jeśli chcesz, dodaj do ośmiu zrzutów ekranu. Możesz zmienić ich kolejność i dodać podpis na dole.
5. Oprócz rodzaju projektu wybierz tagi: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. W kroku zależności potwierdź ID pozycji wymaganych pluginów. Muszą należeć do tej samej aplikacji.
7. W kroku przeglądu sprawdź pliki dodane, zmienione i usunięte od ostatniej publikacji.
8. Kliknij **Prześlij publikację**. Trafi na Steam dokładnie to, co widać w przeglądzie.
9. Zasubskrybuj swoją pozycję i sprawdź, czy się wczytuje. Publikacja tego nie sprawdza.

- Wstecz i Dalej (Alt+strzałka w lewo, Alt+strzałka w prawo) przechodzą między krokami. Problem przenosi do swojego kroku i obrysowuje pole.
- Wysyłanie trwa, nawet gdy zamkniesz okno. Anulować możesz tylko w czasie przygotowania.
- Po pięciu minutach bez postępu wysyłanie się przerywa.
- Nieudane zadanie mówi, co poszło nie tak i co zrobić, i podaje kod, na przykład WS-PERM-R15. Jeśli zawartość jest za duża albo przekracza twój limit, wymienia limity Steama.
- Jeśli wynik jest nieznany, kliknij **Sprawdź na Steam**, zanim spróbujesz jeszcze raz.

Aktualizacja pozycji:

- Wybierz ją na liście **Moje publikacje**. Zobaczysz, które pola strony, pliki i wymagane pozycje się zmienią.
- Możesz zaktualizować samą stronę, obrazy i zależności, bez ponownego wysyłania zawartości.
- **Pobierz stronę ze Steam…** porównuje stronę na Steamie z twoim szkicem. Zaznacz pola, które chcesz przejąć.

### Subskrybowane pozycje

- Wybierz pozycję w **Przeglądaj Warsztat**, by zobaczyć jej opis i wymagane pozycje. Gdy jest zainstalowana, widać też, czy ta gra może ją uruchomić i co może zmienić.
- Gra używa pozycji, gdy Steam ją zainstaluje i przejdzie ona sprawdzenie. Ta gra musi umieć ją odczytać. Każdy projekt, którego wymaga, musi być zainstalowany w pasującej wersji, bez pętli.
- Jeśli dwie pozycje mają ten sam projekt, najpierw liczy się twój własny plugin, a potem najstarsza pozycja.
- Gdy Steam aktualizuje pozycję, gra używa zainstalowanej wersji.
- **Subskrypcje** pokazują stan każdej pozycji: czeka na Steam, pobiera się, czeka na sprawdzenie, dostępna, brakuje czegoś, czego wymaga, albo błąd i jego powód.
- Jeśli pobieranie się nie uda, na przykład z braku miejsca na dysku, usuń przyczynę i kliknij **Ponów pobieranie**.
- **Otwórz stronę pozycji** pokazuje pozycję, której nie da się użyć.
- Bez Steama subskrybowane pozycje się nie wczytują.
- Demo i pełna gra to osobne aplikacje. Każda ma własne pozycje, szkice i profile treści. Tak samo każde konto Steam.

### Zapisy i zmieniona zawartość

- Zanim wczyta się zapis, gra sprawdza, z jaką zawartością powstał. Wymienia projekty, które się zmieniły, są wyłączone, nie są już subskrybowane albo nie da się ich użyć, oraz inną zawartość, która jest teraz włączona. Jeśli się zgodzisz, zapis wczyta się z zachowanej kopii.
- Jeśli nie da się go wczytać, gra mówi dlaczego: nie ma dobrej kopii, gra się zaktualizowała, to inne konto Steam lub aplikacja albo Steam nie działa. Plik zapisu i trwająca gra się nie zmieniają.
- **Zachowana treść…** w **Subskrypcjach** wymienia kopie i zapisy, które ich potrzebują. Niepotrzebne możesz tam usunąć. Przed usunięciem kopii, której potrzebuje zapis, gra zapyta. Kopii, której używa trwająca gra, nie usuniesz.

## Przykłady

Edytor pluginów sam zapisuje pliki pluginu. **Zaawansowane** pokazuje każdą definicję jako tekst. To szlam z większym zdrowiem, oparty na szlamie z gry:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Ta umiejętność trafia wszystko w promieniu 5 pól:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Ten boss z imieniem używa tego szlamu i zaczyna rzucać tę umiejętność przy połowie zdrowia:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Chcesz użyć bossa na mapie? Postaw go jako starcie z bossem z imieniem i ustaw zwycięstwo *Pokonaj bossa z imieniem*. W sekcji **Zależności** dodaj ID projektu pluginu i zakres wersji, na przykład `>=1.0.0, <2.0.0`.

## Definicje i zależności

- Plugin może dodać klasy, wrogów, budynki, twierdze, umiejętności, badania, wydarzenia, bossów z imieniem, zasoby i języki.
- Nowa definicja ma własne ID, `namespace:name`, i opiera się na jednym z szablonów zachowania z gry.
- Definicja z ID z gry nadpisuje tę z gry. Pliki gry nigdy się nie zmieniają.
- Skórka zmienia wygląd postaci, budynku lub terenu, ale żadnej liczby.

Chcesz zmienić tylko niektóre liczby klasy bohatera, potwora lub bossa z gry albo z wymaganego pluginu? Zostaw ID i dodaj `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Zmienisz tak statystyki i ich zakresy, skłonności, nagrody i odporności. Nazwa, grafika, umiejętności i liczby, których nie podasz, zostają takie same.
- Zmiany z kilku pluginów działają w kolejności wczytywania.
- Projekt musi mieć zadeklarowane uprawnienie overrides (nadpisywanie).

Zawartość wczytuje się w kolejności, której wymagają zależności. Jeśli jakiejś zależności brakuje, jest w konflikcie albo tworzy pętlę, zawartość się nie wczyta. Starsze projekty zachowują swój format i kolejność.

**Profile treści** ustalają, co wczyta następna gra:

- Wymieniają wybrane pluginy w kolejności wczytywania, z wersją zainstalowaną, używaną teraz i wybraną na następny raz.
- **W górę** i **W dół** zmieniają kolejność tam, gdzie pozwalają na to zależności. Kolejność jest pamiętana dla tego samego konta Steam i aplikacji.
- Zanim zastosujesz zmiany, zobaczysz, co się włączy lub wyłączy oraz które mapy, kampanie, pluginy i zapisy używają wyłączanego pluginu.
- Kliknij problem dwa razy, by znaleźć jego plugin. Mapa lub kampania może zaproponować pluginy, których potrzebuje.
- Jeśli subskrybowanej pozycji nie ma do wyboru, widać dlaczego. Na przykład dlatego, że to kopia twojego własnego pluginu.

## Zasoby i limity

| Co | Zasoby i limity |
|---|---|
| Umiejętności | atak, leczenie, tarcza, efekt stanu, przyzwanie |
| Drzewko umiejętności klasy | dowolna liczba umiejętności pasywnych, także po kilka na tym samym poziomie |
| Aktywne umiejętności klasy | pierwsza i do 12 następnych w tym samym drzewku |
| Własne umiejętności potwora | do 4, które rzuca, i jeden efekt stanu, który jego ciosy zostawiają na bohaterze |
| Efekt budynku | jeden atak, leczenie, tarcza lub efekt stanu, rzucany co 2 sekundy do 12 minut, od poziomu budynku 1–3 |
| Badania | zmieniają statystykę |
| Drogi zamku | budynki, efekty, to, co droga dodaje na 3. poziomie zamku, i brak specjalizacji albo co najmniej dwie |
| Wydarzenia | złoto, fala potworów, premia do statystyki |
| Bossowie | 1–8 faz. Mogą mieć własne zdrowie, atak i obronę. Nazwa może być kluczem językowym |
| Skórki | teren, klasy bohaterów, potwory, budynki, twierdze wrogów. Zmieniają tylko wygląd |
| Grafika i dźwięk według rodzaju | patrz lista niżej |
| Grafika i dźwięki pluginów | 256 MiB zdekodowanych obrazów na wszystkie włączone pakiety. 64 MiB dźwięków trzymanych w pamięci |
| Pakiet tylko z grafiką i językami | tylko skórki i języki. Innych definicji gra nie przyjmie |
| Arkusz animacji | PNG: 24 kolumny × 5 wierszy |
| Sprite, ikona, efekt umiejętności | PNG, 8192 px na bok, 16 milionów pikseli |
| Dźwięk | WAV, mono lub stereo, najwyżej 30 sekund |
| Kotwica | 0–1 w poziomie, 0–1 w pionie |
| Klatki efektu | 1–64 |
| Podgląd | mniej niż 1 MiB |
| Przenośny projekt | najwyżej 2048 plików, 64 MiB łącznie, 16 MiB na plik |
| Mapa | najwyżej 2048 pól na bok |
| Kampania | najwyżej 127 map poziomów |
| Fala z wyzwalacza | 1–32 wrogów, idących na zamek lub drogę |
| Teren odsłaniany przez wyzwalacz | promień 1–40 pól |
| Zlecenie z wyzwalacza | nagroda 1–99999 zł, termin 0–6000 tików (20 minut) |
| Zasięg zwiadu klasy | 10–400 pól |
| Kiedy klasa ucieka | przy 15%–50% swojego zdrowia |
| Skłonności klasy (zwiad, polowanie, kradzież, wsparcie, każdy rodzaj flagi i zadania) | 0–3 |

Umiejętności:

- Bohater uczy się umiejętności na jej poziomie, gdy zna już te, których ona wymaga. Muszą być z tej samej klasy i nie mogą tworzyć pętli.
- Aktywna umiejętność to jedna z umiejętności pluginu, ale nigdy przyzwanie. Może wymagać do 8 umiejętności klasy, pasywnych lub aktywnych. Pierwsza nie może wymagać żadnej. Każda ma własny czas odnowienia.
- Klasa bez pierwszej aktywnej umiejętności zachowuje tę z klasy bazowej.
- Potwór może rzucać atak, leczenie, tarczę, efekt stanu lub przyzwanie, każde z własnym czasem odnowienia. Poza leczeniem rzuca tylko wtedy, gdy widzi bohatera. Umiejętność z ostrzeżeniem najpierw zaznacza ziemię. Bossowie z imieniem rzucają według faz.
- Efekt budynku działa na wrogów lub bohaterów w zasięgu. Efekty stanu się nie sumują.

Drogi zamku:

- Droga może używać budynków z gry lub z pluginu. Efekty nazywają się tak jak w drogach z gry.
- Droga z ID drogi z gry zastępuje ją całą. Nowe ID dodaje drogę po tych z gry.
- Jej teksty wpisz w edytorze pluginów, w każdym języku pluginu.
- Jeśli droga królestwa nie jest już wczytana, gra toczy się tak, jakby drogi nie było. Zapis pamięta wybór.

Grafika i dźwięk według rodzaju:

- Klasy bohaterów i potwory: arkusz animacji lub sprite oraz dźwięk.
- Budynki: sprite i ikona.
- Twierdze wrogów: sprite.
- Umiejętności: efekt.
- Skórki terenu: sprite, rysowany bez przezroczystości.
- Skórka jednostki lub budynku: to samo co przy tym, co zmienia.
- Nic innego nie jest używane, a gra pokaże ostrzeżenie. Jeśli gra nie może użyć grafiki lub dźwięku, bierze własne.
- Obraz zajmuje z 256 MiB szerokość × wysokość × 4, raz na plik. Powyżej limitu gra używa własnej grafiki.

## Zgodność z wersją gry

**Obsługiwane wersje gry** ustalają, które wydania gry przyjmą projekt. Na razie wpisz `*`, czyli każde. Gra nie podaje jeszcze wersji wydania, więc projektu z zakresem nie da się zweryfikować, wczytać ani opublikować. Wersja samego projektu i nazwy gałęzi na Steamie nie są wersją gry.

## Czytaj dalej

- [Jak sprawdzić pierwszą misję?](creator-tutorial.md)
- [Jak zmienić język?](i18n.md)
- [Jak stworzyć grywalną mapę?](editors.md)
- [Wayward Crown](../index.md)
