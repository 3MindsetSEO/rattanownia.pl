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

  /* ---------- AKCJE SPRZEDAŻOWE (zakładka Promocje) ---------- */
  // Adres zawsze ten sam: /kategoria-produktu/promocje/ – zmienia się etykieta, styl linku, baner i wyróżnienia.
  // Kalendarz wg „Kalendarza promocji po korekcie” od klienta (16.12.2026).
  //
  // Rodzaje wyróżnionych linków (pole kind):
  //   promo – automatyczna lista produktów z OBNIŻONĄ CENĄ w danej kategorii (cena promocyjna w CMS, nawet -1%),
  //           adres /promocje/?kategoria=… – osobno od podkategorii Wyprzedaż
  //   sale  – podkategoria Wyprzedaż (produkty ręcznie oznaczone w CMS jako wyprzedaż)
  //   cat   – zwykła kategoria / strona
  var PROMO_NOTE = 'Automatyczna lista: wszystkie produkty z tej kategorii, które mają w CMS obniżoną cenę (nawet o 1%). Osobno od podkategorii Wyprzedaż.';
  function promo(label, slug) {
    return { label: label, kind: 'promo', url: u('promocje') + '?kategoria=' + slug, pending: true, note: PROMO_NOTE };
  }
  function sale(label, path, pending) {
    var o = { label: label, kind: 'sale', url: u(path) };
    if (pending) { o.pending = true; o.note = 'Podkategoria Wyprzedaży – produkty oznaczone w CMS jako wyprzedaż. Adres do ustalenia.'; }
    return o;
  }
  function cat(label, path, extra) { return Object.assign({ label: label, kind: 'cat', url: u(path) }, extra || {}); }
  window.promoLink = promo; window.saleLink = sale; window.catLink = cat;

  window.SEASONS = {
    standard: {
      name: 'Promocje',
      label: 'Promocje',
      icon: '%',
      badge: 'Mega rabaty',
      period: 'styczeń – luty',
      theme: 'red',
      bar: ['PROMOCJE – zimowe ceny mebli ogrodowych', 'Raty 0% na zakupy powyżej 3000 zł', 'Outlet do -60% – ostatnie sztuki'],
      headline: 'Zimowe promocje na meble ogrodowe',
      lead: 'Kup taniej przed sezonem: wyprzedaż mebli ogrodowych, foteli wiszących i ogrzewaczy.',
      featured: [
        sale('Wyprzedaż mebli ogrodowych', 'wyprzedaz/wyprzedaz-mebli-ogrodowych'),
        sale('Wyprzedaż foteli wiszących', 'wyprzedaz/wyprzedaz-foteli-ogrodowych'),
        sale('Wyprzedaż ogrzewaczy tarasowych', 'wyprzedaz', true),
        cat('Outlet do -60%', 'outlet')
      ]
    },
    wiosna: {
      name: 'Wiosenne promocje %',
      label: 'Wiosenne promocje %',
      icon: '🍃',
      badge: 'Nowy sezon',
      period: 'marzec – I połowa kwietnia',
      theme: 'green',
      bar: ['WIOSENNE PROMOCJE – meble ogrodowe na nowy sezon', 'Raty 0% na zakupy powyżej 3000 zł', 'Ostatnie ogrzewacze tarasowe w niższych cenach'],
      headline: 'Wiosenne promocje na meble ogrodowe',
      lead: 'Przygotuj taras na sezon: zestawy, narożniki i fotele wiszące w obniżonych cenach.',
      featured: [
        sale('Wyprzedaż ogrzewaczy tarasowych', 'wyprzedaz', true),
        promo('Zestawy mebli ogrodowych', 'zestawy-mebli-ogrodowych'),
        promo('Narożniki ogrodowe', 'narozniki-ogrodowe'),
        promo('Fotele wiszące', 'fotele-wiszace')
      ]
    },
    majowka: {
      name: 'Majówka',
      label: 'Majówka',
      icon: '🍖',
      badge: 'Majówka',
      period: 'II połowa kwietnia – maj',
      theme: 'lime',
      bar: ['MAJÓWKA – meble ogrodowe, pergole i grille w promocji', 'Szybka wysyłka do 48 godzin', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Majówka na tarasie',
      lead: 'Zestawy, narożniki, fotele wiszące, pergole i grille w majówkowych cenach.',
      featured: [
        promo('Zestawy mebli ogrodowych', 'zestawy-mebli-ogrodowych'),
        promo('Narożniki ogrodowe', 'narozniki-ogrodowe'),
        promo('Fotele wiszące', 'fotele-wiszace'),
        promo('Pergole tarasowe', 'pergole-tarasowe'),
        promo('Grille', 'grille-i-paleniska')
      ]
    },
    lato: {
      name: 'Letnie okazje %',
      label: 'Letnie okazje %',
      icon: '✷',
      badge: 'Hity lata',
      period: 'czerwiec – sierpień',
      theme: 'sun',
      bar: ['LETNIE OKAZJE – parasole, huśtawki i zestawy wypoczynkowe', 'Szybka wysyłka do 48 godzin', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Letnie okazje – cień i relaks na tarasie',
      lead: 'Parasole ogrodowe, huśtawki, zestawy wypoczynkowe i fotele wiszące w niższych cenach.',
      featured: [
        sale('Wyprzedaż parasoli ogrodowych', 'wyprzedaz', true),
        promo('Zestawy wypoczynkowe tarasowe', 'zestawy-wypoczynkowe-tarasowe'),
        promo('Huśtawki ogrodowe', 'hustawki-ogrodowe'),
        promo('Fotele wiszące', 'fotele-wiszace')
      ]
    },
    jesien: {
      name: 'Wietrzenie magazynu',
      label: 'Wietrzenie magazynu',
      icon: '−%',
      badge: 'Posezonowa',
      period: 'wrzesień – październik',
      theme: 'amber',
      bar: ['WIETRZENIE MAGAZYNU – posezonowe ceny mebli ogrodowych', 'Pokrowce na meble – przygotuj taras na zimę', 'Ogrzewacze tarasowe – przedłuż sezon'],
      headline: 'Wietrzenie magazynu – meble posezonowe',
      lead: 'Posezonowe ceny mebli ogrodowych, foteli wiszących i parasoli. Pokrowce na zimę.',
      featured: [
        sale('Wyprzedaż mebli ogrodowych', 'wyprzedaz/wyprzedaz-mebli-ogrodowych'),
        sale('Wyprzedaż foteli wiszących', 'wyprzedaz/wyprzedaz-foteli-ogrodowych'),
        sale('Wyprzedaż parasoli ogrodowych', 'wyprzedaz', true),
        promo('Pokrowce na meble', 'pokrowce-na-meble')
      ]
    },
    'black-week': {
      name: 'Black Week',
      label: 'Black Week',
      icon: '★',
      badge: 'do -50%',
      period: 'od połowy listopada + tydzień Black Week (pon. – Cyber Monday)',
      theme: 'bw',
      bar: ['BLACK WEEK – rabaty do -50%', 'Ogrzewacze tarasowe w cenach Black Week', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Black Week w Rattanowni',
      lead: 'Rabaty na ogrzewacze tarasowe, fotele wiszące i meble ogrodowe.',
      featured: [
        promo('Ogrzewacze tarasowe', 'ogrzewacze-tarasowe'),
        promo('Fotele wiszące', 'fotele-wiszace'),
        sale('Wyprzedaż mebli ogrodowych', 'wyprzedaz/wyprzedaz-mebli-ogrodowych'),
        sale('Wyprzedaż foteli ogrodowych', 'wyprzedaz/wyprzedaz-foteli-ogrodowych')
      ]
    },
    'black-friday': {
      name: 'Black Friday',
      label: 'Black Friday',
      icon: '●',
      badge: 'Tylko dziś',
      period: 'piątek po Święcie Dziękczynienia (w 2027: 26.11)',
      theme: 'black',
      bar: ['BLACK FRIDAY – tylko dziś najniższe ceny roku', 'Ogrzewacze tarasowe w cenach Black Friday', 'Raty 0% na zakupy powyżej 3000 zł'],
      headline: 'Black Friday – tylko dziś',
      lead: 'Najniższe ceny roku na ogrzewacze tarasowe, fotele wiszące i meble ogrodowe.',
      featured: [
        promo('Ogrzewacze tarasowe', 'ogrzewacze-tarasowe'),
        promo('Fotele wiszące', 'fotele-wiszace'),
        sale('Wyprzedaż mebli ogrodowych', 'wyprzedaz/wyprzedaz-mebli-ogrodowych'),
        sale('Wyprzedaż foteli ogrodowych', 'wyprzedaz/wyprzedaz-foteli-ogrodowych')
      ]
    },
    karty: {
      name: 'Karty podarunkowe',
      label: 'Karty podarunkowe',
      icon: '🎁',
      badge: 'Na prezent',
      period: 'grudzień (opcjonalnie)',
      theme: 'gift',
      optional: true,
      bar: ['KARTY PODARUNKOWE – prezent dla miłośnika ogrodu', 'Raty 0% na zakupy powyżej 3000 zł', 'Ogrzewacze tarasowe – zimowe ceny'],
      headline: 'Karta podarunkowa Rattanowni',
      lead: 'Prezent, z którego ucieszy się każdy miłośnik tarasu i ogrodu.',
      featured: [
        cat('Karty podarunkowe', 'karty-podarunkowe', { pending: true, note: 'Do ustalenia, czy będzie to osobna podkategoria z opisem SEO.' }),
        promo('Ogrzewacze tarasowe', 'ogrzewacze-tarasowe'),
        cat('Outlet do -60%', 'outlet')
      ]
    }
  };

  // Harmonogram domyślny (edytowalny w panelu CMS). Daty w formacie DD.MM.
  // Black Week: od podanej daty do Cyber Monday (liczone automatycznie).
  // Black Friday: piątek po Święcie Dziękczynienia (liczone automatycznie).
  // Dni bez akcji w harmonogramie dostają zakładkę „Promocje”.
  window.SCHEDULE_DEFAULT = [
    { key: 'standard', on: true, from: '01.01', to: '28.02' },
    { key: 'wiosna', on: true, from: '01.03', to: '15.04' },
    { key: 'majowka', on: true, from: '16.04', to: '31.05' },
    { key: 'lato', on: true, from: '01.06', to: '31.08' },
    { key: 'jesien', on: true, from: '01.09', to: '31.10' },
    { key: 'black-week', on: true, from: '15.11', to: 'auto' },
    { key: 'black-friday', on: true, from: 'auto', to: 'auto' },
    { key: 'karty', on: false, from: '01.12', to: '31.12' }
  ];

  // Black Friday = piątek po Święcie Dziękczynienia (4. czwartek listopada)
  window.blackFriday = function (y) {
    var nov1 = new Date(y, 10, 1);
    var firstThu = 1 + ((4 - nov1.getDay() + 7) % 7);
    return new Date(y, 10, firstThu + 21 + 1);
  };

  function md(s) { var p = String(s || '').split('.'); return Number(p[1]) * 100 + Number(p[0]); }

  // Automatyczny wybór akcji wg daty i harmonogramu
  window.seasonForDate = function (d, schedule) {
    schedule = schedule || window.SCHEDULE_DEFAULT;
    var y = d.getFullYear();
    var day = new Date(y, d.getMonth(), d.getDate());
    var bf = window.blackFriday(y);
    var cyber = new Date(y, 10, bf.getDate() + 3);
    var row = function (k) { return schedule.filter(function (r) { return r.key === k; })[0]; };
    var r = row('black-friday');
    if (r && r.on && day.getTime() === bf.getTime()) return 'black-friday';
    r = row('black-week');
    if (r && r.on) {
      var f = md(r.from);
      var start = new Date(y, Math.floor(f / 100) - 1, f % 100);
      if (day >= start && day <= cyber) return 'black-week';
    }
    var today = (d.getMonth() + 1) * 100 + d.getDate();
    for (var i = 0; i < schedule.length; i++) {
      var s = schedule[i];
      if (!s.on || s.key === 'black-week' || s.key === 'black-friday') continue;
      var a = md(s.from), b = md(s.to);
      if (!a || !b) continue;
      if (a <= b ? (today >= a && today <= b) : (today >= a || today <= b)) return s.key;
    }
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
    id: 'balkonowe', label: 'Meble balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'main',
    note: 'Nowa kategoria główna /meble-balkonowe/ w drzewie sklepu (wizualnie w drugim rzędzie menu) – zakładana od razu jako główna, żeby później nie robić 301.',
    items: [
      { label: 'Zestawy balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'new', note: 'Podkategoria albo sekcja – do decyzji (nowy URL czy sekcja istniejącej strony).' },
      { label: 'Narożnik na balkon', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), tag: 'moved', corner: 'A', note: 'Istniejąca kategoria – URL bez zmian, dodatkowy link. W wariancie B przenosimy do Narożników ogrodowych.' }
    ],
    hint: 'Stoliki na balkon → Stoły i krzesła ogrodowe → Stoliki i krzesła balkonowe.'
  };
  window.BALKON_TOP = BALKON;

  // Zakładka Promocje: stała pozycja w nawigacji, zmienia się tylko nazwa (i styl), URL /promocje/ bez zmian
  window.PROMO_TOP = {
    id: 'promocje', seasonal: true, url: u('promocje'), tag: 'season',
    note: 'Stała pozycja w nawigacji. Zmienia się tylko nazwa i wygląd linku zależnie od akcji, URL /promocje/ zostaje bez zmian (ustalenie ze spotkania 11.12).',
    columns: []
  };

  // Ogrzewacze tarasowe wyciągane do 1. poziomu w martwym okresie (np. Black Friday)
  // Domyślnie (tryb automatyczny): jesień, Black Week, Black Friday i zima – edytowalne w panelu CMS
  window.HEATERS_SEASONS = ['standard', 'jesien', 'black-week', 'black-friday', 'karty'];
  window.HEATERS_TOP = {
    id: 'ogrzewacze', label: 'Ogrzewacze tarasowe', badge: 'hit !', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), tag: 'season',
    note: 'Wariant: w martwym okresie dla mebli (jesień, Black Week / Black Friday, zima) ogrzewacze trafiają do głównej nawigacji. Ten sam URL co w Wyposażeniu tarasu, link jest tylko zdublowany. Kalendarz widoczności i ręczne sterowanie – w panelu CMS.',
    columns: [
      { title: 'Ogrzewacze tarasowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), items: [
        { label: 'Ogrzewacze gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-gazowe') },
        { label: 'Parasole grzewcze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze') },
        { label: 'Paleniska i stoły gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/paleniska-i-stoly-gazowe') },
        { label: 'Ogrzewacze na pellet', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-na-pellet') }
      ] },
      { title: 'Akcesoria', url: null, items: [
        { label: 'Pokrowce na ogrzewacze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/pokrowce-na-ogrzewacze') }
      ], then: { title: 'Okazje %', url: null, items: [
        { label: 'Wyprzedaż ogrzewaczy tarasowych', url: u('wyprzedaz'), pending: true, tag: 'new', note: 'Podkategoria Wyprzedaży (produkty oznaczone w CMS jako wyprzedaż) – adres do ustalenia.' }
      ] } }
    ],
    tile: { title: 'Parasole grzewcze', text: 'Przedłuż sezon na tarasie – ciepło nawet w listopadzie.', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze'), img: 'https://rattanownia.pl/wp-content/uploads/2026/09/parasole-grzewcze-baner-parasolpiramida.png' }
  };

  // Wariant B narożników (do oceny SEO/UX): zestawy narożne i narożnik na balkon przenosimy do Narożników ogrodowych
  window.CORNERS_B = {
    note: 'Wariant B: zestawy narożne przeniesione z Zestawów mebli ogrodowych do Narożników ogrodowych. „Narożnik na balkon” znika z Mebli balkonowych i trafia tutaj.',
    columns: [
      { title: 'Narożne zestawy ogrodowe', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe'), tag: 'moved', note: 'Wariant B: przeniesione z Zestawów mebli ogrodowych. URL bez zmian do decyzji o 301.', items: [
        { label: 'Zestaw narożny z fotelami', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-fotelami') },
        { label: 'Zestaw narożny średni (5–6 os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-6-osobowy') },
        { label: 'Zestaw narożny duży (7+ os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-duzy-7-os') }
      ] },
      { title: 'Narożnik na taras', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), tag: 'label', note: 'Wariant B: etykieta „Narożnik na taras”, URL kategorii bez zmian.', items: [
        { label: 'Narożnik ze stolikiem kawowym', url: u('narozniki-ogrodowe/naroznik-ogrodowy-ze-stolem/naroznik-ze-stolikiem-kawowym'), tag: 'moved', note: 'Przeniesiony jako podkategoria Narożnika na taras. Stary URL podkategorii → nowy URL (301). Szerszy wybór modeli.' },
        { label: 'Narożnik na balkon', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras/naroznik-na-balkon'), pending: true, tag: 'new', note: 'Nowa podkategoria – tylko najmniejsze modele, także ze stolikiem kawowym. Pojawia się tu, bo znika z Mebli balkonowych.' }
      ] }
    ],
    removedZestawy: { label: 'Narożne zestawy ogrodowe (kolumna)', note: 'Wariant B: przeniesione do Narożników ogrodowych. W Zestawach zostaje kafelek z linkiem.' },
    // Kafelek w Zestawach mebli ogrodowych prowadzący do Narożników (propozycja klienta 22.12)
    zestawyTile: { title: 'Szukasz zestawu narożnego?', text: 'Zestawy narożne znajdziesz w Narożnikach ogrodowych →', url: u('narozniki-ogrodowe'), img: 'https://rattanownia.pl/wp-content/uploads/2026/09/ChatGPT-Image-18-wrz-2026-13_12_10.png', tag: 'new', note: 'Wariant B: kafelek-przekierowanie w Zestawach, żeby klient szukający zestawu narożnego trafił do Narożników ogrodowych. Wzmacnia też linkowanie wewnętrzne kategorii Narożniki.' },
    removedBalkon: { label: 'Narożnik na balkon (w Meblach balkonowych)', note: 'Wariant B: przeniesiony do Narożników ogrodowych.' }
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
        { label: 'Promocje (link w rozwinięciu Wyprzedaży)', note: 'Znika tylko link z rozwinięcia Wyprzedaży (obok Outletu i Nowości). Promocje nie znikają: są stałą, sezonową zakładką akcji w głównej nawigacji, adres /promocje/ bez zmian.' },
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
          { label: 'Zestaw wypoczynkowy z regulowanym stołem', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-regulacja-stolu'), tag: 'seo', note: 'Poprawiona literówka w etykiecie („wypoczynkowym”), URL bez zmian.' }
        ] },
        { title: 'Zestawy kawowe ogrodowe', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy'), tag: 'label', note: 'Osobna kolumna, etykieta „Zestawy kawowe ogrodowe” (korekta klienta). Ten sam URL, fraza w H1 i meta title.', items: [
          { label: 'Zestaw kawowy 2-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy/zestaw-kawowy-2-osobowy'), pending: true, tag: 'new', note: 'Osobna podkategoria z własnym opisem SEO (korekta klienta).' },
          { label: 'Zestaw kawowy 4-osobowy', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-kawowy/zestaw-kawowy-4-osobowy'), pending: true, tag: 'new', note: 'Osobna podkategoria z własnym opisem SEO (korekta klienta).' },
          { label: 'Zestaw z sofą / z fotelami', url: u('zestawy-mebli-ogrodowych/zestawy-wypoczynkowe-tarasowe/zestaw-wypoczynkowy-z-sofa-fotelami'), tag: 'moved', note: 'Przeniesione z Zestawów wypoczynkowych (propozycja klienta 22.12). Zmienia się tylko miejsce i etykieta w menu – URL, H1 i meta title zostają, więc ruch strony zostaje. Kategoria w drzewie sklepu na razie bez zmiany rodzica (zmiana rodzica = nowy URL i 301).' }
        ] },
        { title: 'Narożne zestawy ogrodowe', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe'), corner: 'A', note: 'Wariant A: zestawy narożne zostają w Zestawach mebli ogrodowych.', items: [
          { label: 'Zestaw narożny z fotelami', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-z-fotelami') },
          { label: 'Zestaw narożny średni (5–6 os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-6-osobowy') },
          { label: 'Zestaw narożny duży (7+ os.)', url: u('zestawy-mebli-ogrodowych/narozne-zestawy-ogrodowe/zestaw-narozny-duzy-7-os') }
        ] },
        { title: 'Meble balkonowe', url: u('meble-balkonowe'), pending: true, tag: 'main', note: 'Schowane w Zestawach mebli ogrodowych, ale w drzewie sklepu oznaczone jako kategoria główna z adresem /meble-balkonowe/ (ustalenie ze spotkania 11.12).', items: BALKON.items, hint: BALKON.hint },
        { title: 'Zestawy wg materiału', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu'), items: [
          { label: 'Zestawy technorattanowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-technorattanowe') },
          { label: 'Zestawy aluminiowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-aluminiowe') },
          { label: 'Zestawy stalowe', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-stalowe') },
          { label: 'Zestawy imitujące rattan', url: u('zestawy-mebli-ogrodowych/zestawy-mebli-ogrodowych-wg-materialu/zestawy-imitujace-rattan') }
        ] }
      ],
      removed: [
        { label: 'Zestaw wypoczynkowy z sofą / z fotelami (w Zestawach wypoczynkowych)', note: 'Przeniesiony do Zestawów kawowych ogrodowych, URL bez zmian.' },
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
        { title: 'Narożnik na balkon / na taras', url: u('narozniki-ogrodowe/naroznik-na-balkon-na-taras'), corner: 'A', tag: 'decide', note: 'Wariant A: ten sam URL co „Narożnik na balkon” w Meblach balkonowych – skrót zostaje także tutaj.', items: [] }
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
        { title: 'Stoliki i krzesła balkonowe', url: null, tag: 'new', note: 'Nowy blok (korekta klienta): małe stoliki i pojedyncze krzesła oddzielone od dużych stołów jadalnianych.', items: [
          { label: 'Stoliki na balkon', url: u('stoly-ogrodowe/stoliki-balkonowe'), tag: 'moved', note: 'Zachowujemy dotychczasowy URL kategorii „Stoliki balkonowe” (ma wartość SEO), zmienia się tylko etykieta w menu.' },
          { label: 'Krzesła na balkon', url: u('krzesla-i-fotele-ogrodowe/krzesla-na-balkon'), pending: true, tag: 'new', note: 'Nowa podkategoria – adres do ustalenia.' }
        ] }
      ],
      tile: { title: 'Stoły i krzesła – komplety', text: 'Dobierz stół i krzesła w jednym zestawie.', url: TOP1.url, img: 'https://rattanownia.pl/wp-content/uploads/2026/07/3499-6.png' },
      removed: [
        { label: 'Stoły ogrodowe (osobna pozycja w 1. poziomie)', note: 'Strona /stoly-ogrodowe/ zostaje, link jest blokiem w rozwinięciu.' },
        { label: 'Krzesła ogrodowe (osobna pozycja w 1. poziomie)', note: 'Strona /krzesla-i-fotele-ogrodowe/ zostaje, link jest blokiem w rozwinięciu.' }
      ]
    },
    {
      id: 'wyposazenie', label: 'Wyposażenie tarasu', url: u('wyposazenie-tarasu'), tag: 'label',
      note: 'Krótsza etykieta „Wyposażenie tarasu” (zgodna z adresem /wyposazenie-tarasu/) oszczędza miejsce w głównym wierszu. Odmiana „wyposażenie tarasowe” trafia do H1, nagłówków i opisu kategorii.',
      columns: [
        { title: 'Huśtawki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe'), note: 'Etykieta bez zmian (korekta klienta) – pełna fraza także na drugim poziomie.', items: [
          { label: 'Huśtawki klasyczne', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-klasyczne'), tag: 'label' },
          { label: 'Huśtawki z funkcją leżanki', url: u('wyposazenie-tarasu/hustawki-ogrodowe/hustawki-ogrodowe-z-funkcja-lezanki'), tag: 'label' },
          { label: 'Huśtawki – bujaki ogrodowe', url: u('wyposazenie-tarasu/hustawki-ogrodowe/bujaki-ogrodowe'), tag: 'label' }
        ], then: { title: 'Leżaki ogrodowe', url: u('wyposazenie-tarasu/akcesoria-ogrodowe-tarasowe/lezaki-ogrodowe'), tag: 'moved', note: 'Osobna pozycja (wcześniej w Akcesoriach i dodatkach). URL bez zmian.', items: [] } },
        { title: 'Parasole ogrodowe', url: u('wyposazenie-tarasu/parasole-ogrodowe'), items: [
          { label: 'Z regulacją / na wysięgniku', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-z-regulacja'), tag: 'short' },
          { label: 'Z centralną nogą', url: u('wyposazenie-tarasu/parasole-ogrodowe'), pending: true, tag: 'new', note: 'Nowa podkategoria – adres do ustalenia.' },
          { label: 'Parasole LED', url: u('wyposazenie-tarasu/parasole-ogrodowe/parasole-ogrodowe-led') },
          { label: 'Podstawy do parasoli', url: u('wyposazenie-tarasu/parasole-ogrodowe/podstawy-do-parasoli-ogrodowych') }
        ] },
        { title: 'Ogrzewacze tarasowe', badge: 'hit !', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe'), tag: 'main', note: 'Wizualnie w trzeciej kolumnie (korekta klienta), ale w drzewie sklepu oznaczone jako kategoria główna – analogicznie do Mebli balkonowych. URL bez zmian.', items: [
          { label: 'Ogrzewacze gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-gazowe') },
          { label: 'Parasole grzewcze', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/parasole-grzewcze') },
          { label: 'Paleniska i stoły gazowe', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/paleniska-i-stoly-gazowe') },
          { label: 'Ogrzewacze na pellet', url: u('wyposazenie-tarasu/ogrzewacze-tarasowe/ogrzewacze-na-pellet') }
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
    main: { label: 'Kategoria główna', cls: 'tag-main' },
    label: { label: 'Zmiana etykiety', cls: 'tag-label' },
    merged: { label: 'Scalone', cls: 'tag-merged' }
  };
})();
