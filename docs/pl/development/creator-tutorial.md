---
title: "Samouczek twórcy"
description: "Jak sprawdzić pierwszą misję?"
---

## Jak sprawdzić pierwszą misję?

Skopiuj przykład i zostaw jeden warunek zwycięstwa. Zrób coś, co nie powinno dać wygranej, a potem wykonaj cel. Jeśli wygrywasz tylko za drugim razem, dodaj następną falę.

<nav class="guide-links" data-search="Szukaj" aria-label="Czytaj dalej">

[Edytor map i kampanii](editors.md)  ·  [Tworzenie pluginów](plugins.md)  ·  [Lokalizacja](i18n.md)

</nav>

**Przykład Frostfang (pakiet treści + mapa)** → **Zweryfikuj zawartość** → **Test gry**

Zacznij w oknie **Twórca i Warsztat Steam** (menu główne, menedżer map lub Menedżer pluginów). Steam jest potrzebny tylko do publikacji.

## Wspólne kroki

1. **Nowy projekt**: wybierz szablon, nazwę i folder. Okno pokazuje, gdzie trafi projekt.
2. **Edytuj projekt**: zmień go i zapisz. Weryfikacja, test gry i publikacja używają zapisanych plików.
   - Plugin otwiera się w edytorze pluginów.
   - Mapę lub kampanię otwiera **Otwórz edytor map / kampanii**, w osobnym oknie i tylko z zawartością, której projekt wymaga.
3. **Zweryfikuj zawartość**: przy każdym problemie widać, gdzie jest. Kliknij go dwa razy, by otworzyć edytor w tym miejscu.
4. **Test gry**: osobna gra tylko z tym projektem i tym, czego wymaga. Raport podaje, co się wczytało. W czasie gry ocenia też czas tiku, pamięć i atlas grafik, od „w porządku” do „za ciężko”.
5. **Eksportuj…**: zapisz ZIP lub folder dla siebie albo dla innych. ID projektu się nie zmienia.
6. **Opublikuj w Warsztacie**: najpierw uruchom Steam.
   - Na pierwszą próbę wybierz **Prywatna**.
   - Kliknij **Sprawdź i przejrzyj**, a potem **Prześlij publikację**. Wcześniej nic nie trafia do Steama.
   - Publikacja nie sprawdza, czy pozycja się wczytuje. Znajdź ją przez **Przeglądaj Warsztat**, kliknij **Subskrybuj** i poczekaj, aż na karcie **Subskrypcje** będzie dostępna.

## Przykład Frostfang (gotowy pakiet treści i jego mapa)

- W pakiecie jest klasa bohatera (Strażnik Mrozu), potwór (Szronowy Yeti), siedziba, która rekrutuje tę klasę, legowisko, z którego wychodzi potwór, dwie umiejętności, badanie i boss z imieniem. Każde ma własną grafikę i dźwięk.
- Mapa wymaga pakietu. Wygrywasz, gdy pokonasz bossa.
- W oknie **Nowy projekt** są też gotowe przykłady innych kategorii Warsztatu. Nazywają się **Przykład:** i kategoria. Każdy zostanie skopiowany jako twój projekt.

1. Otwórz mapę w edytorze terenu i kliknij **Obiekty…**, by zobaczyć, na której definicji z gry opiera się każda z nich. Zmień liczbę lub nazwę, zapisz i postaw to na mapie.
2. Kliknij **Test**. Mapa się zapisze i uruchomi z pakietem, bez reszty twoich rzeczy.
3. Najpierw opublikuj pakiet, a potem mapę. Okno publikacji zaproponuje pozycję pakietu z Warsztatu jako wymaganą.

## Mapa

Mapa 32×32 z zamkiem, skrzynią ze 100 zł dwa pola na wschód od niego i 500 zł na start. Wygrywasz, gdy zbierzesz skrzynie.

1. W edytorze terenu namaluj teren i postaw budynki, twierdze i skrzynie. Zapisz.
2. **Zweryfikuj zawartość** ostrzega, gdy bohaterowie nie mogą dojść z zamku do twierdzy, skrzyni lub bossa.
3. Przy każdej publikowanej zmianie podnieś **Wersję projektu**. Zapisy gry ze starą wersją zachowują jej kopię.

## Kampania

Dwa poziomy, każdy z własną mapą. Obie mapy mają ten sam zamek i skrzynię. Plik kampanii ustala kolejność oraz tytuł, tekst fabuły i początkowe złoto każdego poziomu.

1. Otwórz panel kampanii w edytorze terenu. Ustaw kolejność poziomów, warunki zwycięstwa, tekst fabuły, to, co przechodzi dalej, i wyzwalacze.
2. **Test gry** możesz zacząć od dowolnego poziomu.
3. Jeśli poziom używa jednostek z pluginu, dodaj projekt tego pluginu w sekcji **Zależności**, z zakresem wersji, na przykład `>=1.0.0, <2.0.0`.

## Misja królestwa (jeden poziom: odprawa, zlecenia, fale, boss)

Jeden poziom królestwa: odprawa, miasto, legowisko, flagi korony Zbadaj, Zabij i Broń, dwie zapowiedziane fale, boss z imieniem i znalezisko dla chętnych. Otwórz go w panelu kampanii, a potem zrób wspólne kroki.

## Plugin

W szablonie jest klasa bohatera, wróg, budynek, który rekrutuje tę klasę, twierdza, która wysyła tego wroga, umiejętność, badanie, wydarzenie, boss z imieniem, skórka terenu i angielski plik językowy. Wszystko jest we własnej przestrzeni nazw projektu.

1. Edytuj na karcie **Obiekty**.
   - Wybierz rodzaj na pasku. Definicje są na liście z nazwą i obrazkiem z gry, a wybraną widać na podglądzie.
   - **Nowy…** dodaje definicję: wybierz, na czym się opiera, i ją nazwij.
   - Grafikę i dźwięk wybierz lub zaimportuj w wierszach tej definicji.
   - W formularzu właściwości szare wartości pochodzą z definicji bazowej. Wartość spoza limitów gry od razu dostaje oznaczenie.
   - Każdy język pluginu ma swój wiersz pod nazwą. **Dodaj język** dodaje do pluginu język.
   - Droga zamku ma tabele efektów i specjalizacji oraz wiersze na pozostałe teksty.
   - **Zaawansowane** pokazuje wiersz do dodawania po ID i JSON definicji.
2. Upuść pliki obrazów na karcie **Zasoby**. Przy każdym widać limity rozmiaru i pamięci. Skórka terenu w szablonie używa `preview.png` jako przykładowej grafiki. Podmień ją tutaj.
3. Jeśli trzeba, nadpisz zawartość samej gry.
   - **Kopiuj z gry…** dodaje pełną kopię definicji z gry pod jej oryginalnym ID. Twoja kopia zastępuje oryginał wszędzie, gdzie jest używany.
   - Definicja z ID z gry (na przykład `SLIME` z bazą `SLIME`) zmienia szlam z gry, dopóki plugin jest włączony.
   - **Profile treści** pokazują, który plugin ma pierwszeństwo, gdy kilka nadpisuje to samo.
4. Ustaw wersje. **Wersja projektu** to wersja twojego projektu. **Obsługiwane wersje gry** to zakres wersji gry, które projekt przyjmuje (`*` oznacza każdą).

## Samouczek bossa (plugin + kampania z 2 poziomami)

Folder z pluginem i kampanią z dwoma poziomami, która go wymaga. Drugi poziom wygrywasz, gdy pokonasz bossa z pluginu.

1. **Zależności** kampanii podają projekt i wersję pluginu, więc test gry wczytuje też plugin.
2. Najpierw opublikuj plugin, a potem kampanię. Okno publikacji zaproponuje pozycję pluginu z Warsztatu jako wymaganą.
3. Przy każdej zmianie podnieś **Wersję projektu** pluginu. Zakres wersji w kampanii musi być na tyle szeroki, by ją przyjąć.

## Opcjonalne dane ruin

Na mapie lub poziomie kampanii mogą być najwyżej dwa miejsca z reliktami. Ustawisz je w edytorze reliktów (**Gałęzie reliktów**).

- Miejsce to starożytna latarnia, zapieczętowany grobowiec albo opuszczona stacja, umieszczone na budynku, który już jest na mapie.
- Miejsce daje najwyżej dwie decyzje do wyboru, ze stałej listy opcji. Nic innego nie przejdzie.
- Znalezienie miejsca nic nie kosztuje i nie zaczyna żadnego terminu.

## Opcjonalne zaopatrzenie goblinów

Na mapie lub poziomie kampanii najwyżej cztery Obozy goblinów mogą budować posterunki. Obóz, którego nie wybierzesz, najeżdża jak zwykle.

Co robią gobliny:

- Kurier z zaopatrzeniem i jego eskorta idą na miejsce. Budowa rusza, gdy kurier dojdzie, i potrzebuje żywego robotnika.
- Konwoje, eskorty, obrońcy i najazdy mają wspólny limit jednostek: najwyżej cztery cykle i 64 nowe jednostki na obóz.
- Gracz może wystawić zlecenie Zabij na kuriera, którego wykrył zwiad. Gdy kurier zginie, ładunek przepada, a produkcja się opóźnia. Eskorta walczy dalej.
- Posterunek można atakować już w czasie budowy. Do jej końca nie ma nowych obrońców.
- Zniszczenie posterunku opóźnia i osłabia najazdy, które jeszcze nie wyruszyły. Znów zbierają się przy głównym legowisku.
- Zniszczenie głównego legowiska kończy produkcję. Żywe jednostki i posterunki zostają.
- Posterunki i ich ruiny nie liczą się do zwycięstwa.

Ustawisz to w formularzu **Ekspansja legowisk**, w edytorze map lub kampanii:

- Wybierz do czterech Obozów goblinów, które już są na mapie.
- Ustaw czasy ochrony, przygotowania, dostawy, budowy, zbiórki i oczekiwania, w sekundach gry, co 0,2.
- Ustaw cykle, wspólny limit jednostek i eskorty.
- Dla każdego obozu zaznacz do ośmiu zakazanych prostokątów.
- Ustaw limit posterunków na mapie, od jednego do czterech. Konwój zajmuje miejsce, zanim wyruszy, a posterunek trzyma je, dopóki nie zostanie zniszczony. Gdy nie ma wolnego miejsca, inne obozy czekają i nikogo nie wysyłają.
- Usuń wszystkie obozy z mapy, by wyłączyć ekspansję.
- Poziom kampanii może wyłączyć ekspansję, nawet jeśli mapa ją ma. Jeśli jej nie wyłączy, a jego lista jest pusta, używa ustawień mapy.
- Powtórzone lub brakujące obozy i prostokąty poza mapą nie pozwolą zapisać.

Umiejętność potwora lub bossa z ostrzeżeniem może mieć zasięg rzucania (1–32 pola), w którym wybiera cel. Promień to nadal obszar, w który trafia. Jeśli rzucający zginie, ostrzeżenie znika.

Warstwa mapy **Zaopatrzenie wroga** pokazuje legowiska, posterunki, konwoje i trasy tak, jak królestwo widziało je ostatnio, najwyżej szesnaście punktów na trasę. Kolejny zwiad ją odświeża.

W trybie piaskownicy opcja **Gobliny budują posterunki** jest domyślnie włączona. Kampanie mają własne ustawienia.

## Czego szablony nigdy nie zawierają

W szablonie nie ma prawdziwego ID pozycji z Warsztatu, konta Steam ani pełnej ścieżki do pliku. ID projektu powstaje na twoim komputerze, a nazwy plików są względne wobec projektu.

## Czytaj dalej

- [Jak stworzyć grywalną mapę?](editors.md)
- [Dlaczego nie widać zmian?](plugins.md)
- [Jak zmienić język?](i18n.md)
- [Wayward Crown](../index.md)
