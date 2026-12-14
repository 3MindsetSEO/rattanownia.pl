# Rattanownia.pl – podgląd mega menu 2027

Interaktywna strona demonstracyjna: kopia strony głównej rattanownia.pl z rekomendowanym mega menu na sezon 2027. Służy do samodzielnego sprawdzenia przez klienta, jak wyglądają i dokąd prowadzą linki w nowym menu.

Czysty HTML, CSS i JavaScript, bez bibliotek i bez kroku budowania.

## Co można sprawdzić

- **Rekomendowane 2027 / Obecne** – przełącznik porównuje nowe menu z obecnym.
- **Sezon wyprzedaży** – zakładka Promocje znika, zostaje jedna zakładka Wyprzedaż. Jej nazwa, etykieta, pasek promocyjny, baner i wyróżnione linki zmieniają się z sezonem: Wyprzedaż, Wyprzedaż wiosenna, letnia, jesienna, Black Week, Black Friday. Domyślnie sezon dobiera się automatycznie wg daty. Adres /kategoria-produktu/wyprzedaz/ zostaje ten sam.
- **Oznaczenia zmian** – etykiety Nowe, Przeniesione, Krótsza etykieta, Poprawka SEO oraz lista pozycji, które znikają z danej zakładki. Po najechaniu na link widać jego adres i komentarz.
- **Meble balkonowe w 1. poziomie** – wariant docelowy, pozwala sprawdzić, czy 9 pozycji mieści się w szerokości menu.
- **Lista zmian** – panel z zasadami, tabelą sezonów i wszystkimi zmianami w podziale na kategorie.

Istniejące strony otwierają się na rattanownia.pl w nowej karcie. Pozycje, których strony jeszcze nie ma (np. Meble balkonowe, Końcówki serii), pokazują komunikat z planowanym adresem.

Widok można udostępnić linkiem z parametrami, np. `?sezon=black-week`, `?menu=obecne`, `?balkon=1`, `?oznaczenia=0`.

## Pliki

- `index.html` – strona
- `css/style.css` – wygląd i responsywność (menu mobilne poniżej 1025 px)
- `js/menu-data.js` – **dane menu** (obecne i 2027) oraz konfiguracja sezonów; tu wprowadza się poprawki po uwagach klienta
- `js/products.js` – produkty z zapisanej strony głównej
- `js/app.js` – logika podglądu

Zdjęcia i logo ładują się bezpośrednio z rattanownia.pl.

## Publikacja na GitHub Pages

1. Wgraj zawartość tego folderu do repozytorium (katalog główny).
2. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Strona będzie pod adresem `https://<konto>.github.io/<repozytorium>/`.

Plik `.nojekyll` wyłącza przetwarzanie Jekyll. Strona ma `noindex`, żeby nie konkurowała w Google ze sklepem.
