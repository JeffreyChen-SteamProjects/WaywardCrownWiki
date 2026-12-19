---
title: "Tworzenie pluginów"
description: "Dlaczego nie widać zmian?"
---

## Dlaczego nie widać zmian?

**Projekty lokalne** → **Zweryfikuj zawartość** → **Test gry**

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Samouczek twórcy](creator-tutorial.md)  ·  [Internacjonalizacja](i18n.md)  ·  [Edytor map i kampanii](editors.md)

</nav>

Zmiany zadziałają od następnej gry. Bieżąca sesja zachowuje wczytaną zawartość.

Nowe definicje wykorzystują identyfikator przestrzeni nazw i wbudowany szablon zachowania. Zastąpienia zachowują wbudowany identyfikator i wpływają na istniejącą zawartość.

## Tworzenie i testowanie

Otwórz Creator / Workshop z menu głównego albo menedżera map/wtyczek. Utwórz mapę, kampanię z dwoma poziomami, wtyczkę lub samouczek bossa z powiązaną wtyczką; edytuj, zapisuj, sprawdzaj i testuj offline. Zarządzaj projektami lokalnymi, subskrypcjami, publikacjami, wyszukiwaniem i zadaniami. Szablon „Misja królestwa” tworzy jednopoziomową kampanię królestwa z odprawą, zleceniami, falami i nazwanym bossem. Zaimportuj ZIP, plik mapy lub folder projektu przyciskiem „Importuj zawartość” albo upuszczając go na obszar roboczy; „Eksportuj…” zapisuje ZIP lub folder, a „Otwórz folder” pokazuje pliki projektu. Oba pytają o folder (ostatni jest proponowany ponownie), zajęta tam nazwa zmienia się na nazwa-2, nazwa-3…, a nic nie trafia do zawartości pobranej przez Steam. Każdy projekt ma podgląd, rodzaj, wersję, autora, informację, czy ta gra go wczyta, i wynik ostatniej weryfikacji; każda lista ma wyszukiwanie i filtr rodzaju oraz mówi, dlaczego jest pusta, a szczegóły wybranego projektu podają licencję, wersje gry, zależności i folder. „Nowy projekt” wymienia szablony z tym, co każdy tworzy, i pokazuje, gdzie trafi projekt, zanim cokolwiek zostanie zapisane. Weryfikacja ostrzega przed twierdzami, skrzyniami i rozstawionymi bossami, do których bohaterowie nie dojdą z zamku (błąd, gdy zwycięstwo ich wymaga), i ogranicza mapę do 64 twierdz, 256 skrzyń i 32 rozstawionych bossów; dwukrotne kliknięcie problemu na polu mapy otwiera tam edytor. Edytor map i kampanii otwiera się we własnym oknie, które wczytuje tylko zależności projektu, więc zawartość zainstalowana przez gracza ani się w nim nie pojawia, ani nie przeszkadza; zapisuje prosto do projektu. Weryfikacja, eksport, test i publikacja czekają, dopóki projekt ma niezapisane zmiany w edytorze otwartym z obszaru roboczego: używają zapisanych plików. W edytorze wtyczek fazy bossa to tabela (zdrowie, przy którym zaczyna się każda, jej umiejętności), a liczba, limit i zapowiedź umiejętności mają własne pola. Edytor wtyczek chwilę po każdej zmianie zapisuje szkic niezapisanej pracy obok ustawień i poza projektem; ponowne otwarcie projektu po awarii proponuje jego przywrócenie. W edytorze wtyczek „Powiel” kopiuje definicję pod nowym ID, definicji wskazywanej przez inną nie można usunąć, dopóki to użycie istnieje, a „Kopiuj z gry…” dodaje pełną kopię aktora z gry pod jego własnym ID, która zastępuje oryginał tam, gdzie jest używany, nie ruszając plików gry. Klasy, wrogowie, budynki, twierdze i badania mają formularz właściwości (zakresy i przyrost cech, upuszczane złoto, ceny, klasa rekrutowana przez budynek, kogo wysyła twierdza, czego dotyczy badanie), który wyszarza wartości przejęte z definicji bazowej i od razu oznacza wartość spoza granic gry lub nieznane ID; zależności edytuje się w tabeli. Karta Zasoby przyjmuje upuszczone pliki, pokazuje widoczny obszar każdego obrazu wobec limitów rozmiaru i pamięci gry, podgląda go jako teren lub ikonę, przechowuje wiersz źródła i autorstwa, wylicza i ustawia definicje, które go używają, zmienia nazwę pliku razem ze wszystkimi użyciami, nie usuwa pliku wciąż używanego i przekierowuje pola wskazujące brakujący plik. Test zaczyna się od listy tego, co wczytano (każda wtyczka w kolejności wczytania z dodanymi lub zastąpionymi definicjami oraz pominięte wtyczki z powodem); obszar roboczy pokazuje tę samą listę i umieszcza pominiętą definicję testowanej wtyczki na liście problemów, gdzie otwarcie problemu z tabeli definicji prowadzi do tej definicji w edytorze wtyczek.

Import folderu lub ZIP-a oraz edytowalna kopia dają kopii własne ID projektu, dopasowują do niego jej własne odwołania, zachowują autora, źródło i licencję i nie pobierają aktualizacji z elementu Warsztatu oryginału. Oryginały Steam są tylko do odczytu. Sprawdzane są ścieżki plików, limity plików, listy i pętle wyzwalaczy. Pusta licencja nie zezwala na redystrybucję. Przy publikowaniu kopii przegląd pokazuje jej pochodzenie (projekt, wersję, autora i stronę oryginału) oraz warunki autora oryginału, a wysłać ją można dopiero po potwierdzeniu, że zachowujesz uznanie autorstwa i przestrzegasz warunków albo, gdy oryginał nie podaje licencji, że masz zgodę autora; niepodana licencja zawsze oznacza brak zgody na udostępnianie. Kopia podaje w szczegółach swój oryginał i informuje, gdy subskrybowany oryginał się zmienił, a podpowiedzi przycisków Utwórz lokalną, edytowalną kopię, Eksportuj… i Anuluj subskrypcję mówią, co każdy z nich robi.

Publikacja wymaga Steam: przygotuj stronę i podgląd, sprawdź niezmienną migawkę plików i potwierdź wysłanie. Zadania trwają po zamknięciu okna; przygotowanie można anulować. Wyniki wysłane lub nieznane wymagają sprawdzenia/synchronizacji przed ponowieniem. Publikacja należy do jednego konta Steam, jednej aplikacji i jednego projektu. Podgląd poniżej 1 MiB. Najpierw opublikuj wymagane wtyczki i potwierdź ID tej samej aplikacji podczas przeglądu mapy/kampanii. Kreator zapisuje teksty strony dla każdego języka i szczegóły elementu, przycina główny podgląd do kwadratu i porządkuje/usuwa do ośmiu dodatkowych zrzutów. Istniejące publikacje mogą aktualizować tylko stronę i zależności bez ponownego wysyłania zawartości; obrazy są częścią sprawdzanej migawki. Kreator może utworzyć główny podgląd z samego projektu (teren mapy z zamkiem, twierdzami i skrzyniami, pierwsze poziomy kampanii, własne obrazy wtyczki, każdy z tytułem), pokazuje podgląd tak, jak zostanie wysłany, wraz z rozmiarem, rysuje opcjonalny podpis na dole każdego zrzutu i informuje, których obrazów wskazanych w szkicu już nie ma. Jego trzy kroki (strona, zależności i wersje, sprawdzenie) przechodzi się przyciskami Wstecz i Dalej (Alt+←, Alt+→); problem przenosi do swojego kroku i obrysowuje pole do czasu edycji, a sprawdzenie liczy pliki dodane, zmienione i usunięte od ostatniej publikacji. Nieudane zadanie mówi, jaki to rodzaj problemu (uprawnienia, umowa Warsztatu, miejsce, zajęty Steam, przekroczony czas, Steam offline, kontrole, nieznany wynik, przerwanie), co zrobić dalej, i podaje kod jak WS-PERM-R15 bez konta, elementu i nazw plików. Wybranie własnego elementu w Moich publikacjach pokazuje jego widoczność, wersję, czas utworzenia i aktualizacji, rozmiar, powiązany projekt lokalny oraz listę tego, co zmieniłaby aktualizacja z tego projektu: pola strony, pliki i wymagane elementy. Wybranie elementu w przeglądarce pokazuje jego opis (albo informację, że Steam go nie podał) i dwie oddzielne części: co podaje Steam (rodzaj, wymagane elementy, gałęzie gry dozwolone przez autora, wersję zapisaną przy publikacji, czas aktualizacji, rozmiar, głosy) oraz, gdy Steam już go zainstalował, co mówią jego własne szczegóły projektu (projekt i wersja, czy ta kompilacja uruchomi wymagane wersje gry, wymagane projekty, co może zmienić). Niczego, czego Steam nie podał, nie dopisujemy. Subskrybowany element jest używany dopiero, gdy Steam go zainstaluje i przejdzie on sprawdzenie: jego szczegóły projektu da się odczytać w tej grze, a każdy wymagany projekt jest zainstalowany w dozwolonej wersji, bez cyklu (gdy ten sam projekt dają dwa elementy, liczy się twoja własna wtyczka, a w przeciwnym razie najstarszy element). Element aktualizowany przez Steam pozostaje w użyciu w zainstalowanej wersji. Karta Subskrypcje pokazuje, na jakim etapie jest każdy subskrybowany element (czeka na Steam, pobiera się z liczbą bajtów, czeka na sprawdzenie, dostępny, brakuje tego, czego wymaga, albo niepowodzenie i jego powód), a przeglądarka mówi to samo o wybranym elemencie; pobierania, którego Steam nie ukończył, na przykład przy pełnym dysku, nie ponawiamy, dopóki nie naciśniesz Ponów pobieranie. Przed wczytaniem zapisu gra sprawdza treść, z którą go zrobiono: gdy użyty projekt zaktualizowano, wyłączono, przestano subskrybować lub nie da się go użyć, albo włączona jest inna treść, wymienia każdy przypadek i po zapytaniu wczytuje zapis z jego zachowanej kopii albo mówi, dlaczego nie da się go wczytać (brak użytecznej kopii, aktualizacja gry, inne konto lub aplikacja Steam, Steam nie działa) i jak to naprawić; plik zapisu i trwająca gra pozostają bez zmian. „Zachowana treść…” na karcie Subskrypcje pokazuje te kopie i zapisy, które od nich zależą, sprawdza je i usuwa nieużywane; kopia, od której zależy zapis, znika dopiero po potwierdzeniu z nazwami zapisów, a ta, której używa działająca gra, nigdy. Szczegóły elementów i projektów podają też wersję tej gry i jej gałąź Steam, a Otwórz stronę przedmiotu na karcie Subskrypcje pokazuje element, którego nie da się użyć; gdy Steam przełączy grę na inną gałąź w trakcie gry, pojawia się powiadomienie i nic nie uruchamia się ponownie samo. Tagi strony to jej rodzaj plus dowolne z Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; krok strony pokazuje języki, w których napisano strony (każdy inny język Steam pokazuje stronę domyślną), a dla już opublikowanego elementu „Pobierz stronę ze Steam…” porównuje stronę na Steam ze szkicem pole po polu i bierze tylko zaznaczone pola. Bez Steam subskrybowane elementy nie są ładowane, a zachowane kopie nie są używane, bo jedne i drugie należą do konta i aplikacji Steam (demo i pełna wersja to osobne aplikacje, każda z własnymi elementami, szkicami i profilami treści); zapis, który ich potrzebuje, mówi o tym, a tworzenie, sprawdzanie, testowanie, eksport i import własnych projektów działa offline. Podczas testu gra mierzy czas ticka, pamięć i atlas sprite'ów, a obszar roboczy dodaje je do raportu z oceną w porządku, warto obserwować lub za ciężko oraz podpowiedzią, co pomaga; gdy wysyłanie nie uda się przez treść lub limit, wyjaśnienie podaje limity Steam, a po udanym przypomina, by zasubskrybować i sprawdzić wczytywanie, bo publikacja tego nie sprawdza. Przesyłanie jest przerywane dopiero po pięciu minutach bez postępu, a zakończone lub anulowane zadania znikają z listy po tygodniu; sesje testowe, których nie używa żadna uruchomiona gra, są usuwane przy starcie nowych, Enter na lokalnym projekcie otwiera jego edytor, a te okna mieszczą się na ekranie 1280 × 720 w każdym języku.

## Przykłady

Edytor wtyczek sam zapisuje pliki wtyczki. Jego widok **Zaawansowane** pokazuje każdą definicję jako tekst, na przykład własnego szlama z większym zdrowiem, opartego na szlamie z gry:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

umiejętność, która uderza we wszystko w promieniu 5 pól:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

i nazwanego bossa na bazie tego szlama, który zaczyna rzucać tę umiejętność przy połowie zdrowia:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Mapa stawia tego bossa jako nazwane spotkanie i wygrywa się ją warunkiem *Pokonać nazwanego bossa*; w **Zależności** wskazuje wtyczkę po jej ID projektu i zakresie wersji, np. `>=1.0.0, <2.0.0`.

## Definicje i zależności

Wersjonowane wtyczki dodają niezależne klasy, wrogów, budynki i placówki z wbudowanych szablonów, a także umiejętności, badania, wydarzenia, nazwanych bossów, zasoby i języki. Nowe ID mają postać `namespace:name`; zachowanie wbudowanego ID nadpisuje własną zawartość gry. Własne pliki gry nigdy nie są zmieniane. Wyglądy zastępują grafiki postaci lub terenu bez zmiany wartości gry. Budynek gracza może mieć efekt: jedną umiejętność ataku, leczenia, tarczy lub stanu, którą od ustalonego poziomu rzuca w stałych odstępach na wrogów lub bohaterów w zasięgu. Pakiet, którego możliwości to tylko zasoby i języki, może zawierać tylko skórki i języki, a obraz lub dźwięk, którego gra nie może użyć, zostawia wbudowany.

Aby zmienić tylko niektóre liczby klasy bohatera, potwora lub nazwanego bossa, które gra lub wymagana wtyczka już ma, zachowaj jego ID i oznacz wpis `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Zmieniają się tylko podane liczby (statystyki i ich zakresy, skłonności, nagrody i odporności); nazwa, grafika i umiejętności zostają bez zmian. Dostosowania z kilku wtyczek działają w kolejności wczytywania, a projekt deklaruje uprawnienie overrides.

Każdy projekt zapisuje swoje ID projektu, autora, wersję, obsługiwane wersje gry, zasoby i zależności. Zawartość wczytuje się w stałej kolejności, zgodnej z zależnościami; brakująca lub sprzeczna zależność albo ich pętla wstrzymuje wczytywanie. Starsze projekty zachowują swój format i kolejność. Profile pokazują nadpisania i dotyczą następnej gry. Profile treści pokazują wybrane wtyczki w kolejności ładowania, każdą z pochodzeniem oraz wersją zainstalowaną, używaną przez działającą grę i wybraną na następny raz; W górę i W dół zmieniają kolejność tylko tam, gdzie pozwalają zależności, a kolejność obowiązuje przy następnym ładowaniu na tym samym koncie i w tej samej aplikacji Steam. Zanim cokolwiek się zmieni, profil pokazuje, co zastosowanie włączy lub wyłączy, wraz z mapami, kampaniami, wtyczkami i zapisami korzystającymi z wyłączanej wtyczki; dwuklik na problemie znajduje jego wtyczkę, mapa lub kampania może zaproponować potrzebne wtyczki, a subskrybowany element, którego tu nie ma (na przykład kopia twojej własnej wtyczki), mówi dlaczego.

## Zasoby i limity

| Co | Zasoby i limity |
|---|---|
| Umiejętności | atak, leczenie, tarcza, stan, przywołanie |
| Drzewko umiejętności klasy | umiejętności pasywne, dowolnie wiele i po kilka na poziom; każdą bohater poznaje na jej poziomie, gdy zna umiejętności, których ona wymaga (umiejętności tej samej klasy, nigdy w pętli) |
| Umiejętności aktywne klasy | węzły tego samego drzewka: pierwsza (korzeń) i do 12 tych, które wyrastają z drzewka. Każda jest umiejętnością wtyczki (nigdy przywołaniem), poznawaną na swoim poziomie, gdy bohater zna wszystkie umiejętności, których wymaga (do 8 umiejętności klasy, pasywnych lub aktywnych; żadnej dla pierwszej), i każda odczekuje własny czas odnowienia. Bez pierwszej umiejętności aktywnej klasa zachowuje tę z klasy bazowej |
| Własne umiejętności potwora | do 4 umiejętności, które rzuca zwykły potwór (atak, leczenie, tarcza, stan lub przywołanie; każda z własnym czasem odnowienia, tylko gdy widzi bohatera, poza leczeniem; ostrzegana jest najpierw zaznaczana na ziemi), oraz jedna umiejętność stanu, którą jego ciosy i pociski zostawiają na trafionym bohaterze. Nazwany boss rzuca według swoich faz |
| Efekt budynku | umiejętność ataku, leczenia, tarczy lub stanu (nigdy przywołania), rzucana co 2 sekundy do 12 minut od poziomu budynku 1–3; stany się nie kumulują |
| Badania | zmieniają cechę |
| Drogi zamku | budynki drogi (z gry lub własne wtyczki), jej efekty i to, co dodaje na 3. poziomie zamku, według nazw używanych przez drogi gry, oraz żadna albo dwie i więcej specjalizacji. Droga z ID wbudowanej drogi zastępuje ją w całości; nowe ID dodaje drogę, wymienianą po drogach gry i dostępną wszędzie, gdzie są drogi. Jej teksty wpisuje się w edytorze wtyczek w każdym języku wtyczki. Królestwo, którego droga nie jest już wczytana, gra jak takie, które żadnej nie obrało, a zapis zachowuje wybór |
| Wydarzenia | złoto, fala wrogów, wzmocnienie cech |
| Bossowie | 1–8 faz; opcjonalnie własne cechy (zdrowie, atak, obrona); nazwa może być kluczem językowym |
| Skórki | teren, klasy bohaterów, potwory, budynki, twierdze wrogów; tylko wygląd |
| Grafika i dźwięk według rodzaju | klasy bohaterów i potwory: arkusz animacji lub sprite oraz dźwięk; budynki: sprite i ikona; twierdze wrogów: sprite; umiejętności: efekt; skórki terenu: sprite (rysowany jako nieprzezroczysty); skórka jednostki lub budynku: jak to, co ubiera; wszystko inne nie jest używane i daje ostrzeżenie |
| Grafika i dźwięki wtyczek | 256 MiB zdekodowanych obrazów (szerokość × wysokość × 4) dla wszystkich włączonych pakietów, plik liczony raz, ponad to zostaje wbudowana grafika; 64 MiB dźwięków wtyczek w pamięci |
| Pakiet tylko z grafiką i językami | tylko skórki i języki; inne definicje są odrzucane |
| Arkusz animacji | PNG: 24 kolumny × 5 wierszy |
| Sprite, ikona, efekt umiejętności | PNG; 8192 px na bok, 16 milionów pikseli |
| Dźwięk | WAV; mono lub stereo, najwyżej 30 sekund |
| Punkt zaczepienia | 0–1 w poziomie, 0–1 w pionie |
| Klatki efektu | 1–64 |
| Podgląd | poniżej 1 MiB |
| Przenośny projekt | najwyżej 2048 plików, łącznie 64 MiB, 16 MiB na plik |
| Mapa | najwyżej 2048 pól na bok |
| Kampania | najwyżej 127 map poziomów |
| Fala z wyzwalacza | 1–32 wrogów, maszerujących na zamek lub na drogę |
| Teren odsłonięty przez wyzwalacz | promień 1–40 pól |
| Zlecenie z wyzwalacza | nagroda 1–99999 złota, termin 0–6000 ticków (20 minut) |
| Zasięg eksploracji klasy | 10–400 pól |
| Próg odwrotu klasy | 15%–50% jej zdrowia |
| Skłonności klasy (eksploracja, polowanie, kradzież, wsparcie, każdy rodzaj flagi i sprawunku) | 0–3 |

## Zgodność z wersją gry

**Obsługiwane wersje gier** ograniczają wydania gry, które projekt przyjmuje. `*` przyjmuje każde, również dla starszych projektów. Konkretny zakres przyjmuje tylko wydanie gry, które podaje swoją wersję i do niego pasuje; w przeciwnym razie sprawdzanie, wczytywanie i publikacja są odrzucane. Na razie używaj `*`: gra nie podaje jeszcze wersji wydania, do której mógłby pasować zakres. Własna wersja projektu i nazwy gałęzi Steam nie są wersją gry.

## Czytaj dalej

- [Jak sprawdzić pierwszą misję?](creator-tutorial.md)
- [Jak zmienić język?](i18n.md)
- [Jak stworzyć grywalną mapę?](editors.md)
- [Wayward Crown](../index.md)
