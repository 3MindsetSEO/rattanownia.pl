# Rattanownia.pl – podgląd mega menu 2027

Interaktywna strona demonstracyjna: kopia strony głównej rattanownia.pl z rekomendowanym mega menu na sezon 2027. Służy do samodzielnego sprawdzenia przez klienta, jak wyglądają i dokąd prowadzą linki w nowym menu.

Czysty HTML, CSS i JavaScript, bez bibliotek i bez kroku budowania.

## Co można sprawdzić

Stan po spotkaniu 11.12.2026:

- **Rekomendowane 2027 / Obecne** – przełącznik porównuje nowe menu z obecnym.
- **Zakładka Promocje** – stała pozycja w nawigacji (URL /kategoria-produktu/promocje/ bez zmian). Zmienia się tylko nazwa i wygląd linku zależnie od akcji: Promocje, Wyprzedaż wiosenna, letnia, jesienna, Black Week, Black Friday. Domyślnie akcja dobiera się automatycznie wg daty. Przełącznik pozwala też zobaczyć wariant bez tej zakładki (wtedy sezonowa jest Wyprzedaż).
- **Ogrzewacze w menu** – wariant, w którym w martwym okresie dla mebli (jesień, Black Week, Black Friday, zima) Ogrzewacze tarasowe trafiają do głównej nawigacji. Tryby: automatycznie, zawsze, nigdy.
- Stoły i krzesła ogrodowe połączone w jedną pozycję, URL-e bez zmian. Fotele ogrodowe (kokony) zostają osobno. Meble balkonowe schowane w Zestawach, z osobnym adresem. Narożniki bez zmian, dwie zdublowane podkategorie zestawów narożnych scalone.
- **Oznaczenia zmian** – etykiety Nowe, Przeniesione, Scalone, Krótsza etykieta, Poprawka SEO oraz lista pozycji, które znikają z danej zakładki. Po najechaniu na link widać jego adres i komentarz.
- **Lista zmian** – panel z zasadami, tabelą akcji i wszystkimi zmianami w podziale na kategorie.

Istniejące strony otwierają się na rattanownia.pl w nowej karcie. Pozycje, których strony jeszcze nie ma (np. Meble balkonowe, Końcówki serii), pokazują komunikat z planowanym adresem.

Widok można udostępnić linkiem z parametrami, np. `?sezon=black-friday`, `?sezon=wiosna`, `?menu=obecne`, `?promocje=0`, `?ogrzewacze=on`, `?oznaczenia=0`.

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
