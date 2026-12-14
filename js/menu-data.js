/*
 * Dane mega menu rattanownia.pl
 * - MENU_CURRENT: menu obecne (odczyt z zapisanej strony głównej, grudzień 2026)
 * - MENU_2027:   menu rekomendowane na sezon 2027
 *
 * Zasada wdrożenia: zmieniamy nazwy i miejsca w menu, nie adresy URL.
 *
 * Oznaczenia (pole "tag"):
 *   new    – nowa pozycja w menu
 *   moved  – przeniesiona w inne miejsce menu, URL bez zmian
 *   short  – krótsza etykieta, URL, H1 i meta title bez zmian
 *   seo    – poprawka SEO (np. literówka w adresie, 301)
 *   decide – do decyzji / do ustalenia
 *   season – etykieta zmienia się z sezonem
 *   merged – dwie podkategorie scalone w jedną
 *
 * Pole "pending: true" = strona jeszcze nie istnieje (powstanie przy wdrożeniu),
 * link w podglądzie nie przenosi na rattanownia.pl.
 */
(function () {
  var B = 'https://rattanownia.pl/kategoria-produktu/';
  function u(p) { return B + p + '/'; }

  /* ---------- SEZONOWA WYPRZEDAŻ ---------- */
  // Adres zawsze ten sam: /kategoria-produktu/wyprzedaz/ – zmienia się tylko etykieta i wyróżnienia.
  window.SEASONS = {
    standard: {
      name: 'Promocje / Wyprzedaż (poza akcjami)',
      label: 'Wyprzedaż',
      promoLabel: 'Promocje',
      icon: '%',
      badge: 'Mega rabaty',
      period: 'grudzień – luty (poza akcjami)',
      theme: 'red',
      bar: ['WYPRZEDAŻ MEBLI OGRODOWYCH DO -40%', 'Raty 0% na zakupy powyżej 3000 zł', 'Do -50% na wybrane kokony ogrodowe'],
      headline: 'Wyprzedaż mebli ogrodowych do -40%',
      lead: 'Ostatnie sztuki, końcówki serii i meble powystawowe w najniższych cenach.',
      featured: [
        { label: 'Wyprzedaż mebli ogrodowych', url: u('wyprzedaz/wyprzedaz-mebli-ogrodowych') },
        { label: 'Wyprzedaż foteli wiszących', url: u('wyprzedaz/wyprzedaz-foteli-ogrodowych') },
        { label: 'Outlet do -60%', url: u('outlet') }
      ]
    },
    wiosna: {
      name: 'Wyprzedaż wiosenna',
      label: 'Wyprzedaż wiosenna',
      icon: '🌱',
      badge: 'Nowy sezon',
      period: 'marzec – maj',
      theme: 'green',
      bar: ['WYPRZEDAŻ WIOSENNA – meble ogrodowe na nowy sezon', 'Raty 0% na zakupy powyżej 3000 zł', 'Narożniki i zestawy wypoczynkowe w niższych cenach'],
      headline: 'Wiosenna wyprzedaż mebli ogrodowych',
      lead: 'Przygotuj taras na sezon: zestawy, narożniki i fotele wiszące w promocyjnych cenach.',
      featured: [
        { label: 'Zestawy mebli ogrodowych', url: u('zestawy-mebli-ogrodowych') },
        { label: 'Narożniki ogrodowe', url: u('narozniki-ogrodowe') },
        { label: 'Fotele wiszące', url: u('fotele-ogrodowe/fotele-wiszace') }
      ]
    },
    lato: {
      name: 'Wyprzedaż letnia',
      label: 'Wyprzedaż letnia',
      icon: '☀',
      badge: 'Hity lata',
      period: 'czerwiec – sierpień',
      theme: 'sun',
      bar: ['WYPRZEDAŻ LETNIA – parasole, huśtawki i leżaki', 'Szybka wysyłka do 48 godzin', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Letnia wyprzedaż – cień i relaks na tarasie',
      lead: 'Parasole ogrodowe, huśtawki i leżaki w niższych cenach na najgorętsze dni.',
      featured: [
        { label: 'Wyprzedaż parasoli ogrodowych', url: u('wyposazenie-tarasu/parasole-ogrodowe') },
        { label: 'Huśtawki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe') },
        { label: 'Leżaki ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lezaki-ogrodowe') }
      ]
    },
    jesien: {
      name: 'Wyprzedaż jesienna',
      label: 'Wyprzedaż jesienna',
      icon: '🍂',
      badge: 'Posezonowa',
      period: 'wrzesień – listopad (do Black Week)',
      theme: 'amber',
      bar: ['OGRZEWACZE GAZOWE – jesienne promocje na cały asortyment!', 'Posezonowa wyprzedaż mebli ogrodowych', 'Pokrowce na meble – przygotuj taras na zimę'],
      headline: 'Jesienna wyprzedaż – ogrzewacze i meble posezonowe',
      lead: 'Przedłuż sezon na tarasie: ogrzewacze tarasowe i posezonowe ceny mebli ogrodowych.',
      featured: [
        { label: 'Wyprzedaż ogrzewaczy tarasowych', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe') },
        { label: 'Wyprzedaż mebli ogrodowych', url: u('wyprzedaz/wyprzedaz-mebli-ogrodowych') },
        { label: 'Pokrowce na meble', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/pokrowce-na-meble') }
      ]
    },
    'black-week': {
      name: 'Black Week',
      label: 'Black Week',
      icon: '★',
      badge: 'do -50%',
      period: 'tydzień Black Friday (pon. – Cyber Monday)',
      theme: 'bw',
      bar: ['BLACK WEEK – rabaty do -50% przez cały tydzień', 'Ogrzewacze tarasowe w cenach Black Week', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Black Week w Rattanowni',
      lead: 'Cały tydzień rabatów na meble ogrodowe, fotele wiszące i ogrzewacze tarasowe.',
      featured: [
        { label: 'Ogrzewacze tarasowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe') },
        { label: 'Fotele wiszące', url: u('fotele-ogrodowe/fotele-wiszace') },
        { label: 'Wyprzedaż mebli ogrodowych', url: u('wyprzedaz/wyprzedaz-mebli-ogrodowych') }
      ]
    },
    'black-friday': {
      name: 'Black Friday',
      label: 'Black Friday',
      icon: '●',
      badge: 'Tylko dziś',
      period: 'piątek po Święcie Dziękczynienia (w 2027: 26.11)',
      theme: 'black',
      bar: ['BLACK FRIDAY – tylko dziś najniższe ceny roku', 'Ogrzewacze tarasowe -30%', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Black Friday – tylko dziś',
      lead: 'Najniższe ceny roku na wybrane meble ogrodowe, fotele wiszące i ogrzewacze.',
      featured: [
        { label: 'Ogrzewacze tarasowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe') },
        { label: 'Fotele wiszące', url: u('fotele-ogrodowe/fotele-wiszace') },
        { label: 'Narożniki ogrodowe', url: u('narozniki-ogrodowe') }
      ]
    }
  };

  // Automatyczny wybór sezonu wg daty
  window.seasonForDate = function (d) {
    var y = d.getFullYear();
    // Black Friday = 4. piątek listopada
    var nov1 = new Date(y, 10, 1);
    var firstFri = 1 + ((5 - nov1.getDay() + 7) % 7);
    var bf = new Date(y, 10, firstFri + 21);
    var bwStart = new Date(y, 10, bf.getDate() - 4); // poniedziałek
    var bwEnd = new Date(y, 10, bf.getDate() + 3);   // Cyber Monday
    var day = new Date(y, d.getMonth(), d.getDate());
    if (day.getTime() === bf.getTime()) return 'black-friday';
    if (day >= bwStart && day <= bwEnd) return 'black-week';
    var m = d.getMonth();
    if (m >= 2 && m <= 4) return 'wiosna';
    if (m >= 5 && m <= 7) return 'lato';
    if (m >= 8 && day < bwStart) return 'jesien';
    return 'standard';
  };

  /* ---------- MENU OBECNE ---------- */
  window.MENU_CURRENT = [
    {
      id: 'wyprzedaz', label: 'Wyprzedaż', badge: 'Mega Rabaty', url: u('wyprzedaz'),
      columns: [
        { title: 'Wyprzedaż', url: u('wyprzedaz'), items: [
          { label: 'Wyprzedaż mebli ogrodowych', url: u('wyprzedaz/wyprzedaz-mebli-ogrodowych') },
          { label: 'Wyprzedaż foteli ogrodowych', url: u('wyprzedaz/wyprzedaz-foteli-ogrodowych') }
        ] },
        { title: 'Outlet', url: u('outlet'), items: [
          { label: 'Ostatnie sztuki', url: u('outlet/ostatnie-sztuki') },
          { label: 'Meble powystawowe / ekspozycyjne', url: u('outlet/meble-powystawowe-ekspozycyjne') }
        ] },
        { title: 'Promocje', url: u('promocje'), items: [] },
        { title: 'Nowości', url: 'https://rattanownia.pl/nowosci/', items: [] }
      ]
    },
    {
      id: 'zestawy', label: 'Zestawy mebli ogrodowych', url: u('zestawy-mebli-ogrodowych'),
      columns: [
        { title: 'Zestawy jadalniane ogrodowe', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe'), items: [
          { label: 'Zestaw ogrodowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-4-osobowy') },
          { label: 'Zestaw ogrodowy 6-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-6-osobowy') },
          { label: 'Zestaw ogrodowy 8-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-8-osobowy') },
          { label: 'Zestawy jadalniane z blatem szklanym', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-z-blatem-szklanym') },
          { label: 'Zestawy jadalniane z blatem polywood', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-z-blatem-polywood') },
          { label: 'Zestawy jadalniane składane / rozsuwane', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-skladane-rozsuwane') }
        ] },
        { title: 'Zestawy wypoczynkowe tarasowe', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe'), items: [
          { label: 'Zestaw wypoczynkowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-4-osobowy') },
          { label: 'Zestaw wypoczynkowy 5-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-5-osobowy') },
          { label: 'Zestaw wypoczynkowy 7-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-7-osobowy') },
          { label: 'Zestaw wypoczynkowy modułowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-modulowy') },
          { label: 'Zestaw wypoczynkowym z regulowanym stołem', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-regulacja-stolu') },
          { label: 'Zestaw wypoczynkowy z sofą / z fotelami', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-sofa-fotelami') },
          { label: 'Zestaw wypoczynkowy kawowy / mebli kawowych', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy') }
        ] },
        { title: 'Narożne zestawy ogrodowe', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe'), items: [
          { label: 'Zestaw narożny z wysokim stołem', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-wysokim-stolem') },
          { label: 'Zestaw narożny z regulowanym stołem', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-regulacja-stolu') },
          { label: 'Zestaw narożny z fotelami', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-fotelami') },
          { label: 'Zestaw narożny średni (5–6 os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-6-osobowy') },
          { label: 'Zestaw narożny duży (7+ os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-duzy-7-os') }
        ] },
        { title: 'Zestawy wg materiału', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu'), items: [
          { label: 'Zestawy technorattanowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-technorattanowe') },
          { label: 'Zestawy aluminiowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-aluminiowe') },
          { label: 'Zestawy stalowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-stalowe') },
          { label: 'Zestawy imitujące rattan', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-imitujace-rattan') }
        ] }
      ]
    },
    {
      id: 'narozniki', label: 'Narożniki ogrodowe', url: u('narozniki-ogrodowe'),
      columns: [
        { title: 'Narożnik ogrodowy wypoczynkowy', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy'), items: [
          { label: 'Narożnik ogrodowy mały 4 os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-4-osobowy') },
          { label: 'Narożnik ogrodowy średni 5-6 os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-5-6-osobowy') },
          { label: 'Narożnik ogrodowy duży 7+ os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-7-osobowy') },
          { label: 'Narożnik ogrodowy modułowy', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-modulowy') },
          { label: 'Narożnik ogrodowy z fotelami', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-z-fotelami') }
        ] },
        { title: 'Narożnik ogrodowy ze stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem'), items: [
          { label: 'Narożnik ze stolikiem kawowym', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ze-stolikiem-kawowym') },
          { label: 'Narożnik z regulowanym stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-z-regulacja-stolu') },
          { label: 'Narożnik z wysokim stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-z-wysokim-stolem') },
          { label: 'Narożnik ogrodowy ze stołem szklanym', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ogrodowy-ze-stolem-szklanym') },
          { label: 'Narożnik ogrodowy ze stołem polywood', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ogrodowy-ze-stolem-polywood') }
        ] },
        { title: 'Narożniki ogrodowe wg materiału', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu'), items: [
          { label: 'Narożniki technorattanowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-technorattanowe') },
          { label: 'Narożniki aluminiowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-aluminiowe') },
          { label: 'Narożniki stalowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-stalowe') }
        ] },
        { title: 'Narożnik na balkon / na taras', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), items: [] }
      ]
    },
    {
      id: 'fotele', label: 'Fotele ogrodowe', url: u('fotele-ogrodowe'),
      columns: [
        { title: 'Fotele stojące', url: u('fotele-ogrodowe/fotele-stojace'), items: [
          { label: 'Fotele stojące jednoosobowe', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-jednoosobowe') },
          { label: 'Fotele stojące dwuosobowe', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-dwuosobowe') },
          { label: 'Fotele stojące z podnóżkiem', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-z-podnozkiem') },
          { label: 'Fotele stojące bujane', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-bujane') }
        ] },
        { title: 'Fotele wiszące', url: u('fotele-ogrodowe/fotele-wiszace'), items: [
          { label: 'Fotele wiszące jednoosobowe', url: u('fotele-ogrodowe/fotele-wiszace/fotele-wiszace-jednoosobbowe') },
          { label: 'Fotele wiszące dwuosobowe', url: u('fotele-ogrodowe/fotele-wiszace/fotele-wiszace-dwuosobowe') }
        ] },
        { title: 'Kokon ogrodowy', url: u('fotele-ogrodowe/kokon-ogrodowy'), items: [
          { label: 'Stelaże do foteli wiszących', url: u('fotele-ogrodowe/kokon-ogrodowy/stelaze-do-foteli-wiszacych') },
          { label: 'Pokrowce na kokony', url: u('fotele-ogrodowe/kokon-ogrodowy/pokrowce-i-kokony') }
        ] }
      ]
    },
    {
      id: 'stoly', label: 'Stoły ogrodowe', url: u('stoly-ogrodowe'),
      columns: [
        { title: 'Stoły ogrodowe', url: u('stoly-ogrodowe'), items: [
          { label: 'Stoły ogrodowe technorattanowe', url: u('stoly-ogrodowe/stoly-ogrodowe-technorattanowe') },
          { label: 'Stoły ogrodowe aluminiowe', url: u('stoly-ogrodowe/stoly-ogrodowe-aluminiowe') },
          { label: 'Stoły ogrodowe z blatem szklanym', url: u('stoly-ogrodowe/stoly-ogrodowe-z-blatem-szklanym') },
          { label: 'Stoły ogrodowe z blatem polywood', url: u('stoly-ogrodowe/stoly-ogrodowe-z-blatem-polywood') },
          { label: 'Stoliki balkonowe', url: u('stoly-ogrodowe/stoliki-balkonowe') }
        ] }
      ]
    },
    {
      id: 'krzesla', label: 'Krzesła ogrodowe', url: u('krzesla-i-fotele-ogrodowe'),
      columns: [
        { title: 'Krzesła ogrodowe', url: u('krzesla-i-fotele-ogrodowe'), items: [
          { label: 'Krzesła aluminiowe', url: u('krzesla-i-fotele-ogrodowe/krzesla-aluminiowe') },
          { label: 'Krzesła ogrodowe składane', url: u('krzesla-i-fotele-ogrodowe/krzesla-ogrodowe-skladane') },
          { label: 'Krzesła technorattanowe', url: u('krzesla-i-fotele-ogrodowe/krzesla-technorattanowe') }
        ] }
      ]
    },
    {
      id: 'wyposazenie', label: 'Wyposażenie tarasowe', url: u('wyposazenie-tarasu'),
      columns: [
        { title: 'Huśtawki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe'), items: [
          { label: 'Huśtawki ogrodowe klasyczne', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-klasyczne') },
          { label: 'Huśtawki ogrodowe z funkcją leżanki', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-z-funkcja-lezanki') },
          { label: 'Bujaki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe/bujaki-ogrodowe') }
        ] },
        { title: 'Parasole ogrodowe', url: u('wyposazenie-tarasu/parasole-ogrodowe'), items: [
          { label: 'Parasole na wysięgniku / z regulacją / z boczną nogą', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-z-regulacja') },
          { label: 'Parasole LED', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-led') },
          { label: 'Podstawy do parasoli', url: u('wyposazenie-tarasu/parasole-ogrodowe/podstawy-do-parasoli-ogrodowych') }
        ] },
        { title: 'Ogrzewacze tarasowe', badge: 'hit !', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), items: [
          { label: 'Ogrzewacze gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-gazowe') },
          { label: 'Parasole grzewcze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze') },
          { label: 'Promienniki ciepła', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/promienniki-ciepla') },
          { label: 'Paleniska i stoły gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/paleniska-i-stoly-gazowe') },
          { label: 'Ogrzewacze na pellet', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-na-pellet') }
        ] },
        { title: 'Grille i paleniska', url: u('wyposazenie-tarasu/grille-i-paleniska'), items: [
          { label: 'Grille gazowe', url: u('wyposazenie-tarasu/grille-i-paleniska/grille-gazowe') },
          { label: 'Grille węglowe', url: u('wyposazenie-tarasu/grille-i-paleniska/grille-weglowe') },
          { label: 'Paleniska ogrodowe', url: u('wyposazenie-tarasu/grille-i-paleniska/paleniska') }
        ] },
        { title: 'Akcesoria i dodatki', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe'), items: [
          { label: 'Pokrowce na meble', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/pokrowce-na-meble') },
          { label: 'Pokrowce na ogrzewacze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/pokrowce-na-ogrzewacze') },
          { label: 'Donice tarasowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/donice-tarasowe') },
          { label: 'Skrzynie ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/skrzynie-ogrodowe') },
          { label: 'Lampiony solarne', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lampiony-solarne') },
          { label: 'Leżaki ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lezaki-ogrodowe') }
        ] }
      ]
    },
    {
      id: 'pergole', label: 'Pergole tarasowe', url: u('pergole-tarasowe'),
      columns: [
        { title: 'Pergole aluminiowe', url: u('pergole-tarasowe/pergole-aluminiowe'), items: [
          { label: 'Pergole wolnostojące', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-wolnostojace') },
          { label: 'Pergole przyścienne', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-przyscienne') },
          { label: 'Pergole LED', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-led') }
        ] },
        { title: 'Pergole ogrodowe', url: u('pergole-tarasowe/pergole-ogrodowe'), items: [
          { label: 'Pergole bioklimatyczne', url: u('pergole-tarasowe/pergole-ogrodowe/pergole-bioklimatyczne') },
          { label: 'Pergole z materiałowym dachem', url: u('pergole-tarasowe/pergole-ogrodowe/pergole-z-materialowym-dachem') }
        ] },
        { title: 'Akcesoria do pergoli', url: u('pergole-tarasowe/akcesoria-do-pergoli'), items: [
          { label: 'Rolety ZIP', url: u('pergole-tarasowe/akcesoria-do-pergoli/rolety-zip') },
          { label: 'Lamele boczne', url: u('pergole-tarasowe/lamele-boczne') },
          { label: 'Rolety i zasłony boczne', url: u('pergole-tarasowe/akcesoria-do-pergoli/rolety-i-zaslony-boczne') }
        ] }
      ]
    }
  ];

  /* ---------- MENU REKOMENDOWANE 2027 ---------- */
  var TOP1 = { label: 'Stoły i krzesła ogrodowe – komplety', url: u('zestawy-mebli-ogrodowych/stoly-i-krzesla-ogrodowe'), tag: 'new', note: 'Strona TOP 1 (185 tys. wyświetleń w GSC) – URL bez zmian, linkowana z bloków Stoły i Krzesła.' };

  var BALKON = {
    id: 'balkonowe', label: 'Meble balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'new',
    note: 'Nowa kategoria główna /meble-balkonowe/ – zakładana od razu jako główna, żeby później nie robić 301.',
    items: [
      { label: 'Zestawy balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'new', note: 'Podkategoria albo sekcja – do decyzji (nowy URL czy sekcja istniejącej strony).' },
      { label: 'Stoliki balkonowe', url: u('stoly-ogrodowe/stoliki-balkonowe'), tag: 'moved', note: 'Istniejąca kategoria – URL bez zmian, dodatkowy link.' },
      { label: 'Narożnik na balkon', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), tag: 'moved', note: 'Istniejąca kategoria – URL bez zmian, dodatkowy link.' }
    ]
  };
  window.BALKON_TOP = BALKON;

  // Zakładka Promocje: stała pozycja w nawigacji, zmienia się tylko nazwa (i styl), URL /promocje/ bez zmian
  window.PROMO_TOP = {
    id: 'promocje', seasonal: true, url: u('promocje'), tag: 'season',
    note: 'Stała pozycja w nawigacji. Zmienia się tylko nazwa i wygląd linku zależnie od akcji, URL /promocje/ zostaje bez zmian (ustalenie ze spotkania 11.12).',
    columns: []
  };

  // Ogrzewacze tarasowe wyciągane do 1. poziomu w martwym okresie (np. Black Friday)
  window.HEATERS_SEASONS = ['jesien', 'black-week', 'black-friday', 'standard'];
  window.HEATERS_TOP = {
    id: 'ogrzewacze', label: 'Ogrzewacze tarasowe', badge: 'hit !', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), tag: 'season',
    note: 'Wariant: w martwym okresie dla mebli (jesień, Black Week / Black Friday, zima) ogrzewacze trafiają do głównej nawigacji. Ten sam URL co w Wyposażeniu tarasowym, link jest tylko zdublowany.',
    columns: [
      { title: 'Ogrzewacze tarasowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), items: [
        { label: 'Ogrzewacze gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-gazowe') },
        { label: 'Parasole grzewcze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze') },
        { label: 'Paleniska i stoły gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/paleniska-i-stoly-gazowe') },
        { label: 'Ogrzewacze na pellet', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-na-pellet') }
      ] },
      { title: 'Akcesoria', url: null, items: [
        { label: 'Pokrowce na ogrzewacze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/pokrowce-na-ogrzewacze') },
        { label: 'Wyprzedaż ogrzewaczy tarasowych', url: u('wyprzedaz'), pending: true, tag: 'new', note: 'Link do istniejącej listy produktów – adres do ustalenia w CMS.' }
      ] }
    ],
    tile: { title: 'Parasole grzewcze', text: 'Przedłuż sezon na tarasie – ciepło nawet w listopadzie.', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze'), img: 'https://rattanownia.pl/wp-content/uploads/2026/09/parasole-grzewcze-baner-parasolpiramida.png' }
  };

  window.MENU_2027 = [
    {
      id: 'wyprzedaz', seasonal: true, url: u('wyprzedaz'), tag: 'season',
      note: 'Jedna zakładka zamiast Promocji i Wyprzedaży. Etykieta zmienia się z sezonem, adres /wyprzedaz/ zostaje ten sam.',
      columns: [
        { title: 'Wyprzedaż', url: u('wyprzedaz'), items: [
          { label: 'Wyprzedaż mebli ogrodowych', url: u('wyprzedaz/wyprzedaz-mebli-ogrodowych') },
          { label: 'Wyprzedaż foteli ogrodowych', url: u('wyprzedaz/wyprzedaz-foteli-ogrodowych') },
          { label: 'Wyprzedaż parasoli ogrodowych', url: u('wyprzedaz'), pending: true, tag: 'new', note: 'Link do istniejącej listy produktów, bez nowej strony – adres do ustalenia w CMS.' },
          { label: 'Wyprzedaż ogrzewaczy tarasowych', url: u('wyprzedaz'), pending: true, tag: 'new', note: 'Link do istniejącej listy produktów, bez nowej strony – adres do ustalenia w CMS.' }
        ] },
        { title: 'Outlet', badge: 'do -60%', url: u('outlet'), items: [
          { label: 'Ostatnie sztuki', url: u('outlet/ostatnie-sztuki') },
          { label: 'Końcówki serii', url: u('outlet'), pending: true, tag: 'new', note: 'Nowa pozycja w Outlecie – adres do ustalenia.' },
          { label: 'Meble powystawowe / ekspozycyjne', url: u('outlet/meble-powystawowe-ekspozycyjne') }
        ] }
      ],
      removed: [
        { label: 'Promocje (zakładka i link)', note: 'Usunięte z menu. Akcje sezonowe (Black Week, Black Friday itd.) pokazujemy w zakładce Wyprzedaż. Los strony /promocje/ (zostaje bez linku czy 301 na /wyprzedaz/) do decyzji.' },
        { label: 'Nowości', note: 'Znika tylko link z rozwinięcia, strona /nowosci/ zostaje.' }
      ]
    },
    {
      id: 'zestawy', label: 'Zestawy mebli ogrodowych', url: u('zestawy-mebli-ogrodowych'),
      columns: [
        { title: 'Zestawy jadalniane ogrodowe', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe'), items: [
          { label: 'Zestaw ogrodowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-4-osobowy') },
          { label: 'Zestaw ogrodowy 6-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-6-osobowy') },
          { label: 'Zestaw ogrodowy 8-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestaw-ogrodowy-jadalniany-8-osobowy') },
          { label: 'Zestawy jadalniane z blatem szklanym', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-z-blatem-szklanym') },
          { label: 'Zestawy jadalniane z blatem polywood', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-z-blatem-polywood') },
          { label: 'Zestawy jadalniane składane / rozsuwane', url: u('zestawy-mebli-ogrodowych/zestawy-jadalniane-ogrodowe/zestawy-jadalniane-skladane-rozsuwane') }
        ] },
        { title: 'Zestawy wypoczynkowe tarasowe', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe'), items: [
          { label: 'Zestaw wypoczynkowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-4-osobowy') },
          { label: 'Zestaw wypoczynkowy 5-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-5-osobowy') },
          { label: 'Zestaw wypoczynkowy 7-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-7-osobowy') },
          { label: 'Zestaw wypoczynkowy modułowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-modulowy') },
          { label: 'Zestaw wypoczynkowy z regulowanym stołem', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-regulacja-stolu'), tag: 'seo', note: 'Poprawiona literówka w etykiecie („wypoczynkowym”), URL bez zmian.' },
          { label: 'Zestaw wypoczynkowy z sofą / z fotelami', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-sofa-fotelami') }
        ] },
        { title: 'Zestawy kawowe', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy'), tag: 'moved', note: 'Osobna kolumna. Ten sam URL, fraza „zestawy kawowe ogrodowe” w H1 i meta title.', items: [
          { label: 'Zestaw kawowy 2-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy'), pending: true, tag: 'new', note: 'Skrót jako filtr na stronie zestawów kawowych, nie nowa kategoria.' },
          { label: 'Zestaw kawowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy'), pending: true, tag: 'new', note: 'Skrót jako filtr na stronie zestawów kawowych, nie nowa kategoria.' }
        ] },
        { title: 'Narożne zestawy ogrodowe', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe'), items: [
          { label: 'Zestaw narożny z fotelami', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-fotelami') },
          { label: 'Zestaw narożny średni (5–6 os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-6-osobowy') },
          { label: 'Zestaw narożny duży (7+ os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-duzy-7-os') }
        ] },
        { title: 'Meble balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'new', note: 'Schowane w Zestawach mebli ogrodowych, z osobnym adresem /meble-balkonowe/ (ustalenie ze spotkania 11.12).', items: BALKON.items },
        { title: 'Zestawy wg materiału', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu'), items: [
          { label: 'Zestawy technorattanowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-technorattanowe') },
          { label: 'Zestawy aluminiowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-aluminiowe') },
          { label: 'Zestawy stalowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-stalowe') },
          { label: 'Zestawy imitujące rattan', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-imitujace-rattan') }
        ] }
      ],
      removed: [
        { label: 'Zestaw narożny z wysokim stołem', note: 'Scalony z „Narożnik z wysokim stołem” w Narożnikach.' },
        { label: 'Zestaw narożny z regulowanym stołem', note: 'Scalony z „Narożnik z regulowanym stołem” w Narożnikach.' }
      ]
    },
    {
      id: 'narozniki', label: 'Narożniki ogrodowe', url: u('narozniki-ogrodowe'), note: 'Struktura i etykiety bez zmian. Dwie zdublowane podkategorie scalamy z ich odpowiednikami.',
      columns: [
        { title: 'Narożnik ogrodowy wypoczynkowy', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy'), items: [
          { label: 'Narożnik ogrodowy mały 4 os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-4-osobowy') },
          { label: 'Narożnik ogrodowy średni 5-6 os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-5-6-osobowy') },
          { label: 'Narożnik ogrodowy duży 7+ os.', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-7-osobowy') },
          { label: 'Narożnik ogrodowy modułowy', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-modulowy') },
          { label: 'Narożnik ogrodowy z fotelami', url: u('narozniki-ogrodowe/naroznik-ogrodowy-wypoczynkowy/naroznik-ogrodowy-z-fotelami') }
        ] },
        { title: 'Narożnik ogrodowy ze stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem'), items: [
          { label: 'Narożnik ze stolikiem kawowym', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ze-stolikiem-kawowym') },
          { label: 'Narożnik z regulowanym stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-z-regulacja-stolu'), tag: 'merged', note: 'Scalone z „Zestaw narożny z regulowanym stołem” (Zestawy mebli ogrodowych). Który URL zostaje i czy robimy 301 – zależy od weryfikacji mocy SEO w GSC.' },
          { label: 'Narożnik z wysokim stołem', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-z-wysokim-stolem'), tag: 'merged', note: 'Scalone z „Zestaw narożny z wysokim stołem” (Zestawy mebli ogrodowych). Który URL zostaje i czy robimy 301 – zależy od weryfikacji mocy SEO w GSC.' },
          { label: 'Narożnik ogrodowy ze stołem szklanym', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ogrodowy-ze-stolem-szklanym') },
          { label: 'Narożnik ogrodowy ze stołem polywood', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ogrodowy-ze-stolem-polywood') }
        ] },
        { title: 'Narożniki ogrodowe wg materiału', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu'), items: [
          { label: 'Narożniki technorattanowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-technorattanowe') },
          { label: 'Narożniki aluminiowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-aluminiowe') },
          { label: 'Narożniki stalowe', url: u('narozniki-ogrodowe/narozniki-ogrodowe-wg-materialu/narozniki-stalowe') }
        ] },
        { title: 'Narożnik na balkon / na taras', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), items: [] }
      ],
      removed: [
        { label: 'Zestaw narożny z wysokim stołem', note: 'Scalony z „Narożnik z wysokim stołem”. Zmiana URL dopiero po weryfikacji mocy SEO.' },
        { label: 'Zestaw narożny z regulowanym stołem', note: 'Scalony z „Narożnik z regulowanym stołem”. Zmiana URL dopiero po weryfikacji mocy SEO.' }
      ]
    },
    {
      id: 'fotele', label: 'Fotele ogrodowe', url: u('fotele-ogrodowe'),
      columns: [
        { title: 'Fotele stojące', url: u('fotele-ogrodowe/fotele-stojace'), items: [
          { label: 'Fotele stojące jednoosobowe', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-jednoosobowe') },
          { label: 'Fotele stojące dwuosobowe', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-dwuosobowe') },
          { label: 'Fotele stojące z podnóżkiem', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-z-podnozkiem') },
          { label: 'Fotele stojące bujane', url: u('fotele-ogrodowe/fotele-stojace/fotele-stojace-bujane') }
        ] },
        { title: 'Fotele wiszące', url: u('fotele-ogrodowe/fotele-wiszace'), items: [
          { label: 'Fotele wiszące jednoosobowe', url: u('fotele-ogrodowe/fotele-wiszace/fotele-wiszace-jednoosobbowe'), tag: 'seo', note: 'Literówka w adresie („jednoosobbowe”) → 301 na /fotele-wiszace-jednoosobowe/.' },
          { label: 'Fotele wiszące dwuosobowe', url: u('fotele-ogrodowe/fotele-wiszace/fotele-wiszace-dwuosobowe') }
        ] },
        { title: 'Kokon ogrodowy', url: u('fotele-ogrodowe/kokon-ogrodowy'), items: [
          { label: 'Stelaże do foteli wiszących', url: u('fotele-ogrodowe/kokon-ogrodowy/stelaze-do-foteli-wiszacych') },
          { label: 'Pokrowce na kokony', url: u('fotele-ogrodowe/kokon-ogrodowy/pokrowce-i-kokony') }
        ] }
      ],
      tile: { title: 'Fotele wiszące – bestsellery', text: 'Najczęściej wybierane kokony Malibu i Giardo.', url: u('fotele-ogrodowe/fotele-wiszace'), img: 'https://rattanownia.pl/wp-content/uploads/2024/01/fotel-wiszacy-ogrodowy-kokon-bezowy-czarna-poduszka-malibu-430x430.webp' }
    },
    {
      id: 'stoly-krzesla', label: 'Stoły i krzesła ogrodowe', url: TOP1.url, tag: 'new',
      note: 'Jedna pozycja w menu zamiast dwóch (Stoły ogrodowe + Krzesła ogrodowe). Prowadzi do istniejącej strony TOP 1 /stoly-i-krzesla-ogrodowe/ (185 tys. wyświetleń w GSC), URL bez zmian. Kategorie /stoly-ogrodowe/ i /krzesla-i-fotele-ogrodowe/ zostają jako bloki w rozwinięciu.',
      columns: [
        { title: 'Stoły ogrodowe', url: u('stoly-ogrodowe'), tag: 'moved', note: 'Blok w rozwinięciu (wcześniej osobna pozycja w menu). URL bez zmian.', items: [
          { label: 'Stoły ogrodowe technorattanowe', url: u('stoly-ogrodowe/stoly-ogrodowe-technorattanowe') },
          { label: 'Stoły ogrodowe aluminiowe', url: u('stoly-ogrodowe/stoly-ogrodowe-aluminiowe') },
          { label: 'Stoły ogrodowe z blatem szklanym', url: u('stoly-ogrodowe/stoly-ogrodowe-z-blatem-szklanym') },
          { label: 'Stoły ogrodowe z blatem polywood', url: u('stoly-ogrodowe/stoly-ogrodowe-z-blatem-polywood') }
        ] },
        { title: 'Krzesła ogrodowe', url: u('krzesla-i-fotele-ogrodowe'), tag: 'moved', note: 'Blok w rozwinięciu (wcześniej osobna pozycja w menu). URL bez zmian.', items: [
          { label: 'Krzesła aluminiowe', url: u('krzesla-i-fotele-ogrodowe/krzesla-aluminiowe') },
          { label: 'Krzesła ogrodowe składane', url: u('krzesla-i-fotele-ogrodowe/krzesla-ogrodowe-skladane') },
          { label: 'Krzesła technorattanowe', url: u('krzesla-i-fotele-ogrodowe/krzesla-technorattanowe') }
        ] },
        { title: 'Stoliki i krzesła balkonowe', url: u('stoly-ogrodowe/stoliki-balkonowe'), tag: 'new', note: 'Drugi link do mebli balkonowych. Dziś prowadzi do Stolików balkonowych, docelowo do /meble-balkonowe/.', items: [] }
      ],
      tile: { title: 'Stoły i krzesła – komplety', text: 'Dobierz stół i krzesła w jednym zestawie.', url: TOP1.url, img: 'https://rattanownia.pl/wp-content/uploads/2026/07/3499-6.png' },
      removed: [
        { label: 'Stoły ogrodowe (osobna pozycja w 1. poziomie)', note: 'Strona /stoly-ogrodowe/ zostaje, link jest blokiem w rozwinięciu.' },
        { label: 'Krzesła ogrodowe (osobna pozycja w 1. poziomie)', note: 'Strona /krzesla-i-fotele-ogrodowe/ zostaje, link jest blokiem w rozwinięciu.' }
      ]
    },
    {
      id: 'wyposazenie', label: 'Wyposażenie tarasowe', url: u('wyposazenie-tarasu'),
      columns: [
        { title: 'Ogrzewacze tarasowe', badge: 'hit !', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), note: 'Etykieta zgodna z frazą i H1. Kolejność: gazowe i parasole grzewcze najpierw, pellet na końcu.', items: [
          { label: 'Ogrzewacze gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-gazowe') },
          { label: 'Parasole grzewcze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze') },
          { label: 'Paleniska i stoły gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/paleniska-i-stoly-gazowe') },
          { label: 'Ogrzewacze na pellet', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-na-pellet') }
        ] },
        { title: 'Huśtawki', url: u('wyposazenie-tarasu/hustawki-ogrodowe'), tag: 'short', note: 'Krótsza etykieta, fraza „huśtawki ogrodowe” zostaje w H1 i meta title.', items: [
          { label: 'Klasyczne', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-klasyczne'), tag: 'short' },
          { label: 'Z funkcją leżanki', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-z-funkcja-lezanki'), tag: 'short' },
          { label: 'Bujaki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe/bujaki-ogrodowe') }
        ] },
        { title: 'Leżaki ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lezaki-ogrodowe'), tag: 'moved', note: 'Osobna pozycja (wcześniej w Akcesoriach i dodatkach). URL bez zmian.', items: [] },
        { title: 'Parasole ogrodowe', url: u('wyposazenie-tarasu/parasole-ogrodowe'), items: [
          { label: 'Z regulacją / na wysięgniku', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-z-regulacja'), tag: 'short' },
          { label: 'Z centralną nogą', url: u('wyposazenie-tarasu/parasole-ogrodowe'), pending: true, tag: 'new', note: 'Nowa podkategoria – adres do ustalenia.' },
          { label: 'Parasole LED', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-led') },
          { label: 'Podstawy do parasoli', url: u('wyposazenie-tarasu/parasole-ogrodowe/podstawy-do-parasoli-ogrodowych') }
        ] },
        { title: 'Grille', url: u('wyposazenie-tarasu/grille-i-paleniska'), tag: 'short', note: 'Krótsza etykieta (było „Grille i paleniska”). URL bez zmian.', items: [
          { label: 'Grille gazowe', url: u('wyposazenie-tarasu/grille-i-paleniska/grille-gazowe') },
          { label: 'Grille węglowe', url: u('wyposazenie-tarasu/grille-i-paleniska/grille-weglowe') },
          { label: 'Paleniska', url: u('wyposazenie-tarasu/grille-i-paleniska/paleniska'), tag: 'short' }
        ] },
        { title: 'Przechowywanie', url: null, tag: 'new', note: 'Nowy blok w menu. Strona zbiorcza „Pokrowce ogrodowe” (/pokrowce-ogrodowe/) – do decyzji.', items: [
          { label: 'Skrzynie ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/skrzynie-ogrodowe'), tag: 'moved' },
          { label: 'Pokrowce na meble', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/pokrowce-na-meble'), tag: 'moved' },
          { label: 'Pokrowce na ogrzewacze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/pokrowce-na-ogrzewacze'), tag: 'moved' }
        ] },
        { title: 'Dekoracje i dodatki', url: null, tag: 'new', note: 'Nowy blok w menu (nazwa do wyboru).', items: [
          { label: 'Donice tarasowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/donice-tarasowe'), tag: 'moved' },
          { label: 'Lampiony solarne', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lampiony-solarne'), tag: 'moved' }
        ] }
      ],
      removed: [
        { label: 'Akcesoria i dodatki (grupa)', note: 'Rozbita na Przechowywanie, Dekoracje i dodatki oraz osobne Leżaki. Strona kategorii zostaje.' },
        { label: 'Promienniki ciepła', note: 'Czasowo ukryte do uzupełnienia oferty elektrycznej. Strona zostaje.' }
      ]
    },
    {
      id: 'pergole', label: 'Pergole tarasowe', url: u('pergole-tarasowe'), note: 'Bez zmian.',
      columns: [
        { title: 'Pergole aluminiowe', url: u('pergole-tarasowe/pergole-aluminiowe'), items: [
          { label: 'Pergole wolnostojące', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-wolnostojace') },
          { label: 'Pergole przyścienne', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-przyscienne') },
          { label: 'Pergole LED', url: u('pergole-tarasowe/pergole-aluminiowe/pergole-led') }
        ] },
        { title: 'Pergole ogrodowe', url: u('pergole-tarasowe/pergole-ogrodowe'), items: [
          { label: 'Pergole bioklimatyczne', url: u('pergole-tarasowe/pergole-ogrodowe/pergole-bioklimatyczne') },
          { label: 'Pergole z materiałowym dachem', url: u('pergole-tarasowe/pergole-ogrodowe/pergole-z-materialowym-dachem') }
        ] },
        { title: 'Akcesoria do pergoli', url: u('pergole-tarasowe/akcesoria-do-pergoli'), items: [
          { label: 'Rolety ZIP', url: u('pergole-tarasowe/akcesoria-do-pergoli/rolety-zip') },
          { label: 'Lamele boczne', url: u('pergole-tarasowe/lamele-boczne') },
          { label: 'Rolety i zasłony boczne', url: u('pergole-tarasowe/akcesoria-do-pergoli/rolety-i-zaslony-boczne') }
        ] }
      ]
    }
  ];

  window.TAGS = {
    new: { label: 'Nowe', cls: 'tag-new' },
    moved: { label: 'Przeniesione', cls: 'tag-moved' },
    short: { label: 'Krótsza etykieta', cls: 'tag-short' },
    seo: { label: 'Poprawka SEO', cls: 'tag-seo' },
    decide: { label: 'Do decyzji', cls: 'tag-decide' },
    season: { label: 'Sezonowa', cls: 'tag-season' },
    merged: { label: 'Scalone', cls: 'tag-merged' }
  };
})();
