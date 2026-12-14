/* Podgląd mega menu 2027 – Rattanownia.pl (czysty JavaScript, bez bibliotek) */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var DESKTOP = window.matchMedia('(min-width: 1025px)');

  /* ---------- STAN (z parametrów adresu, żeby można było wysłać link do konkretnego widoku) ---------- */
  var params = new URLSearchParams(location.search);
  var state = {
    menu: params.get('menu') === 'obecne' ? 'current' : '2027',
    season: SEASONS[params.get('sezon')] ? params.get('sezon') : 'auto',
    tags: params.get('oznaczenia') !== '0',
    promo: params.get('promocje') !== '0',
    heaters: ['on', 'off'].indexOf(params.get('ogrzewacze')) > -1 ? params.get('ogrzewacze') : 'auto'
  };

  function saveState() {
    var p = new URLSearchParams();
    if (state.menu === 'current') p.set('menu', 'obecne');
    if (state.season !== 'auto') p.set('sezon', state.season);
    if (!state.tags) p.set('oznaczenia', '0');
    if (!state.promo) p.set('promocje', '0');
    if (state.heaters !== 'auto') p.set('ogrzewacze', state.heaters);
    var q = p.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : ''));
  }

  function seasonKey() { return state.season === 'auto' ? seasonForDate(new Date()) : state.season; }
  function season() { return SEASONS[seasonKey()]; }
  function seasonLabel(forPromo) { var s = season(); return forPromo && s.promoLabel ? s.promoLabel : s.label; }
  function heatersOn() {
    if (state.heaters === 'auto') return HEATERS_SEASONS.indexOf(seasonKey()) > -1;
    return state.heaters === 'on';
  }
  // Która zakładka niesie akcję sezonową: Promocje (gdy jest) albo Wyprzedaż
  function seasonalUrl() { return 'https://rattanownia.pl/kategoria-produktu/' + (state.promo ? 'promocje' : 'wyprzedaz') + '/'; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function path(url) { return url ? url.replace('https://rattanownia.pl', '') : ''; }

  /* ---------- DANE MENU WG STANU ---------- */
  function getMenu() {
    if (state.menu === 'current') return MENU_CURRENT;
    var s = season(), key = seasonKey();
    var list = MENU_2027.map(function (it) {
      var copy = Object.assign({}, it);
      if (it.id === 'wyprzedaz') {
        if (state.promo) {
          copy.seasonal = false; copy.label = 'Wyprzedaż'; copy.badge = 'Mega rabaty'; copy.tag = null;
          copy.note = 'Zwykła zakładka Wyprzedaży. Akcje sezonowe pokazuje zakładka Promocje obok.';
          copy.removed = [
            { label: 'Promocje (link w rozwinięciu)', note: 'Przeniesione do głównej nawigacji jako stała, sezonowa zakładka.' },
            it.removed[1]
          ];
        } else {
          copy.label = s.label; copy.badge = s.badge; copy.season = key;
        }
      }
      return copy;
    });
    if (state.promo) {
      list.unshift(Object.assign({}, PROMO_TOP, { label: seasonLabel(true), badge: s.badge, season: key }));
    }
    if (heatersOn()) {
      var at = list.findIndex(function (x) { return x.id === 'wyprzedaz'; }) + 1;
      list.splice(at, 0, Object.assign({}, HEATERS_TOP));
    }
    return list;
  }

  /* ---------- ELEMENTY POMOCNICZE ---------- */
  function tagHtml(tag) {
    if (!state.tags || !tag || state.menu === 'current') return '';
    var t = TAGS[tag];
    return t ? ' <span class="tag ' + t.cls + '">' + t.label + '</span>' : '';
  }
  function linkAttrs(o) {
    var a = ' href="' + esc(o.url || '#') + '"';
    if (o.pending) a += ' data-pending="1"';
    else a += ' target="_blank" rel="noopener"';
    var note = state.menu === '2027' ? (o.note || '') : '';
    if (o.pending && !note) note = 'Strona powstanie przy wdrożeniu.';
    a += ' data-url="' + esc(path(o.url)) + '"';
    if (note) a += ' data-note="' + esc(note) + '"';
    return a;
  }
  function menuLabel(text, theme) {
    return text ? ' <span class="menu-label menu-label--' + (theme || 'red') + '">' + esc(text) + '</span>' : '';
  }

  /* ---------- NAWIGACJA DESKTOP ---------- */
  var navList = $('#navList');
  var megaHost = $('#megaHost');
  var openId = null, openTimer = null, closeTimer = null;

  function renderNav() {
    var menu = getMenu();
    navList.innerHTML = menu.map(function (it) {
      var cls = 'nav-item';
      if (it.season) cls += ' nav-item--event ev-' + it.season;
      else if (it.id === 'wyprzedaz') cls += ' nav-item--sale';
      if (it.id === 'ogrzewacze') cls += ' nav-item--heat';
      var icon = it.season && SEASONS[it.season].icon ? '<i class="ev-icon" aria-hidden="true">' + SEASONS[it.season].icon + '</i>' : '';
      return '<li class="' + cls + '" data-id="' + it.id + '">' +
        '<a class="nav-link"' + linkAttrs(it) + ' aria-haspopup="true" aria-expanded="false">' + icon +
        '<span>' + esc(it.label) + '</span>' + (it.season ? '' : menuLabel(it.badge)) + (it.season ? '' : tagHtml(it.tag)) + '</a></li>';
    }).join('');
    fitNav();
    if (openId) openMega(openId, true);
  }

  function fitNav() {
    var steps = ['is-tight', 'is-tighter', 'is-tightest'];
    steps.forEach(function (c) { navList.classList.remove(c); });
    if (!DESKTOP.matches) return;
    for (var i = 0; i < steps.length; i++) {
      if (navList.scrollWidth <= navList.clientWidth + 1) break;
      navList.classList.add(steps[i]);
    }
  }

  function findItem(id) { return getMenu().filter(function (x) { return x.id === id; })[0]; }
  function columnsOf(it) {
    if (it.id !== 'promocje') return it.columns;
    var s = season();
    return [
      { title: 'Aktualna akcja', url: it.url, items: s.featured },
      { title: 'Zobacz też', url: null, items: [
        { label: 'Wyprzedaż', url: 'https://rattanownia.pl/kategoria-produktu/wyprzedaz/' },
        { label: 'Outlet do -60%', url: 'https://rattanownia.pl/kategoria-produktu/outlet/' },
        { label: 'Nowości', url: 'https://rattanownia.pl/nowosci/' }
      ] }
    ];
  }

  function columnHtml(c) {
    var head = c.url
      ? '<a class="mega-col__title"' + linkAttrs(c) + '>' + esc(c.title) + menuLabel(c.badge) + tagHtml(c.tag) + '</a>'
      : '<span class="mega-col__title is-static"' + (c.note && state.menu === '2027' ? ' data-note="' + esc(c.note) + '"' : '') + '>' + esc(c.title) + tagHtml(c.tag) + '</span>';
    var items = (c.items || []).map(function (i) {
      return '<li><a' + linkAttrs(i) + '>' + esc(i.label) + tagHtml(i.tag) + '</a></li>';
    }).join('');
    return '<div class="mega-col">' + head + (items ? '<ul>' + items + '</ul>' : '') + '</div>';
  }

  function tileHtml(it) {
    var t;
    if (it.season || (it.id === 'wyprzedaz' && state.menu === 'current')) {
      var s = state.menu === 'current' ? SEASONS.standard : season();
      return '<div class="mega-tile mega-tile--season theme-' + s.theme + '">' +
        '<span class="mega-tile__kicker">' + esc(state.menu === 'current' ? 'Wyprzedaż' : it.label) + '</span>' +
        '<strong>' + esc(s.headline) + '</strong>' +
        '<ul>' + s.featured.map(function (f) { return '<li><a' + linkAttrs(f) + '>' + esc(f.label) + ' →</a></li>'; }).join('') + '</ul>' +
        (state.menu === '2027' && state.tags ? '<small class="mega-tile__note">Wyróżnienia zmieniają się z akcją, adres ' + esc(path(it.url)) + ' zostaje.</small>' : '') +
        '</div>';
    }
    if (!it.tile || state.menu === 'current') return '';
    t = it.tile;
    return '<a class="mega-tile mega-tile--img"' + linkAttrs(t) + ' style="--img:url(\'' + esc(t.img) + '\')">' +
      '<span class="mega-tile__shade"></span><span class="mega-tile__text"><strong>' + esc(t.title) + tagHtml(t.tag) + '</strong><small>' + esc(t.text) + '</small></span></a>';
  }

  var USP = '<div class="mega-usp">' +
    '<div><b>Obsługa klienta</b><span>Doradztwo i pomoc · Obsługa posprzedażowa</span></div>' +
    '<div><b>Gwarancja jakości</b><span>Trwałe i estetyczne produkty · Wiarygodne opinie</span></div>' +
    '<div><b>Szybka wysyłka</b><span>Wysyłka do 48 godzin · Bezpiecznie zapakowane</span></div>' +
    '<div><b>Prosto i bezpiecznie</b><span>Przejrzyste menu i sklep · Bezpieczne płatności</span></div></div>';

  function removedHtml(it) {
    if (!state.tags || state.menu === 'current' || !it.removed) return '';
    return '<div class="mega-removed"><b>Znika z tej zakładki:</b> ' + it.removed.map(function (r) {
      return '<span class="removed" data-note="' + esc(r.note) + '">' + esc(r.label) + '</span>';
    }).join('') + '</div>';
  }

  function openMega(id, force) {
    if (!DESKTOP.matches) return;
    var it = findItem(id);
    if (!it) return closeMega();
    if (openId === id && !force) return;
    openId = id;
    $$('.nav-item', navList).forEach(function (li) {
      var on = li.dataset.id === id;
      li.classList.toggle('is-open', on);
      $('.nav-link', li).setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    var note = state.menu === '2027' && state.tags && it.note ? '<p class="mega-note">' + tagHtml(it.tag) + ' ' + esc(it.note) + '</p>' : '';
    var columns = columnsOf(it);
    var cols = columns.length;
    megaHost.innerHTML = '<div class="mega container" role="region" aria-label="' + esc(it.label) + '">' + note +
      '<div class="mega-grid cols-' + Math.min(cols, 7) + (tileHtml(it) ? ' has-tile' : '') + '">' +
      '<div class="mega-cols">' + columns.map(columnHtml).join('') + '</div>' + tileHtml(it) + '</div>' +
      removedHtml(it) + USP + '</div>';
    megaHost.classList.add('is-open');
  }

  function closeMega() {
    openId = null;
    megaHost.classList.remove('is-open');
    megaHost.innerHTML = '';
    $$('.nav-item', navList).forEach(function (li) {
      li.classList.remove('is-open');
      $('.nav-link', li).setAttribute('aria-expanded', 'false');
    });
  }

  navList.addEventListener('mouseover', function (e) {
    var li = e.target.closest('.nav-item');
    if (!li) return;
    clearTimeout(closeTimer); clearTimeout(openTimer);
    openTimer = setTimeout(function () { openMega(li.dataset.id); }, openId ? 0 : 120);
  });
  navList.addEventListener('focusin', function (e) {
    var li = e.target.closest('.nav-item');
    if (li) openMega(li.dataset.id);
  });
  // Dotyk na dużym ekranie (np. tablet poziomo): pierwsze dotknięcie otwiera rozwinięcie
  navList.addEventListener('click', function (e) {
    var li = e.target.closest('.nav-item');
    if (!li || !DESKTOP.matches) return;
    if (window.matchMedia('(hover: none)').matches && openId !== li.dataset.id) {
      e.preventDefault(); openMega(li.dataset.id);
    }
  });
  $('.main-nav').addEventListener('mouseleave', function () {
    clearTimeout(openTimer);
    closeTimer = setTimeout(closeMega, 220);
  });
  megaHost.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMega(); closeMobile(); closeChanges(); }
  });
  document.addEventListener('click', function (e) {
    if (openId && !e.target.closest('.main-nav')) closeMega();
  });

  /* ---------- MENU MOBILNE ---------- */
  var mnav = $('#mobileNav'), mOverlay = $('#mnavOverlay'), burger = $('#burger');

  function noteLine(o) {
    if (!state.tags || state.menu === 'current' || !o.note) return '';
    return '<small class="m-note">' + esc(o.note) + '</small>';
  }

  function renderMobile() {
    var menu = getMenu();
    $('#mnavBody').innerHTML = menu.map(function (it) {
      var cols = columnsOf(it).map(function (c) {
        var head = c.url ? '<a class="m-col__title"' + linkAttrs(c) + '>' + esc(c.title) + tagHtml(c.tag) + '</a>' : '<span class="m-col__title">' + esc(c.title) + tagHtml(c.tag) + '</span>';
        if (!c.items || !c.items.length) return '<div class="m-col">' + head + noteLine(c) + '</div>';
        return '<details class="m-col"><summary>' + esc(c.title) + tagHtml(c.tag) + '</summary>' + noteLine(c) +
          '<ul>' + (c.url ? '<li class="m-all"><a' + linkAttrs(c) + '>Zobacz wszystko</a></li>' : '') +
          c.items.map(function (i) { return '<li><a' + linkAttrs(i) + '>' + esc(i.label) + tagHtml(i.tag) + '</a>' + noteLine(i) + '</li>'; }).join('') +
          '</ul></details>';
      }).join('');
      var extra = '';
      if (it.season || (it.id === 'wyprzedaz' && state.menu === 'current')) {
        var s = state.menu === 'current' ? SEASONS.standard : season();
        extra = '<div class="m-season theme-' + s.theme + '"><strong>' + esc(s.headline) + '</strong>' +
          s.featured.map(function (f) { return '<a' + linkAttrs(f) + '>' + esc(f.label) + ' →</a>'; }).join('') + '</div>';
      }
      if (it.tile && state.menu === '2027') extra = '<a class="m-tile"' + linkAttrs(it.tile) + '>' + esc(it.tile.title) + ' →' + tagHtml(it.tile.tag) + '</a>';
      var removed = (state.tags && state.menu === '2027' && it.removed) ? '<div class="m-removed"><b>Znika z tej zakładki:</b>' + it.removed.map(function (r) { return '<span><s>' + esc(r.label) + '</s> – ' + esc(r.note) + '</span>'; }).join('') + '</div>' : '';
      var mcls = it.season ? ' is-event ev-' + it.season : (it.id === 'wyprzedaz' ? ' is-sale' : (it.id === 'ogrzewacze' ? ' is-heat' : ''));
      var micon = it.season && SEASONS[it.season].icon ? '<i class="ev-icon" aria-hidden="true">' + SEASONS[it.season].icon + '</i>' : '';
      return '<details class="m-top' + mcls + '">' +
        '<summary>' + micon + '<span>' + esc(it.label) + '</span>' + (it.season ? '' : menuLabel(it.badge)) + tagHtml(it.tag) + '</summary>' +
        '<div class="m-panel">' + noteLine(it) + '<a class="m-all-top"' + linkAttrs(it) + '>Zobacz: ' + esc(it.label) + '</a>' + extra + cols + removed + '</div></details>';
    }).join('');
  }

  function openMobile() {
    mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false');
    mOverlay.hidden = false; burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }
  function closeMobile() {
    mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true');
    mOverlay.hidden = true; burger.setAttribute('aria-expanded', 'false');
    if (!$('#changesDrawer').classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }
  burger.addEventListener('click', openMobile);
  $('#mnavClose').addEventListener('click', closeMobile);
  mOverlay.addEventListener('click', closeMobile);

  /* ---------- LINKI DO STRON, KTÓRE JESZCZE NIE ISTNIEJĄ + PODPOWIEDZI ---------- */
  var toast = $('#toast'), toastTimer;
  function showToast(html) {
    toast.innerHTML = html; toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4200);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-pending]');
    if (!a) return;
    e.preventDefault();
    showToast('<b>Ta pozycja jest nowa.</b> ' + esc(a.dataset.note || 'Strona powstanie przy wdrożeniu.') +
      (a.dataset.url ? '<br><small>Planowany adres: ' + esc(a.dataset.url) + '</small>' : ''));
  });

  var tip = $('#tip');
  document.addEventListener('mouseover', function (e) {
    if (!DESKTOP.matches || !state.tags) return;
    var el = e.target.closest('.mega [data-note], .mega a[data-url], .site-footer [data-note]');
    if (!el) { tip.hidden = true; return; }
    var note = el.dataset.note || '';
    var url = el.dataset.url || '';
    if (!note && !url) { tip.hidden = true; return; }
    tip.innerHTML = (note ? '<span>' + esc(note) + '</span>' : '') + (url ? '<code>' + esc(url) + '</code>' : '');
    tip.hidden = false;
    var r = el.getBoundingClientRect();
    var x = Math.min(r.left, window.innerWidth - tip.offsetWidth - 12);
    var y = r.bottom + 8;
    if (y + tip.offsetHeight > window.innerHeight - 8) y = r.top - tip.offsetHeight - 8;
    tip.style.left = Math.max(8, x) + 'px';
    tip.style.top = y + 'px';
  });
  window.addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });

  /* ---------- PASEK PROMOCYJNY I BANER SEZONOWY ---------- */
  var promoIdx = 0, promoTimer;
  function renderSeason() {
    var s = state.menu === 'current' ? SEASONS.standard : season();
    var bar = state.menu === 'current'
      ? ['NA ŚWIĘTA DO -30% na fotele Malibu!', 'WYPRZEDAŻ MEBLI OGRODOWYCH DO -40%', 'Raty 0% na zakupy powyżej 3000 zł']
      : s.bar;
    var pb = $('#promoBar');
    pb.className = 'promo-bar theme-' + (state.menu === 'current' ? 'olive' : s.theme);
    var surl = state.menu === 'current' ? 'https://rattanownia.pl/kategoria-produktu/wyprzedaz/' : seasonalUrl();
    $('#seasonSlide').href = surl;
    $('#promoTrack').innerHTML = bar.map(function (t, i) { return '<a href="' + surl + '" target="_blank" rel="noopener" class="' + (i === 0 ? 'is-on' : '') + '">' + esc(t) + '</a>'; }).join('');
    promoIdx = 0;
    clearInterval(promoTimer);
    promoTimer = setInterval(function () {
      var items = $$('#promoTrack a');
      if (!items.length) return;
      items[promoIdx].classList.remove('is-on');
      promoIdx = (promoIdx + 1) % items.length;
      items[promoIdx].classList.add('is-on');
    }, 4000);

    var slide = $('#seasonSlide');
    slide.className = 'hero__slide hero__slide--season theme-' + s.theme;
    $('#seasonKicker').textContent = state.menu === 'current' ? 'Wyprzedaż' : seasonLabel(state.promo);
    $('#seasonHeadline').textContent = s.headline;
    $('#seasonLead').textContent = s.lead;
    $('#saleSectionTitle').textContent = state.menu === 'current' ? 'Promocje' : seasonLabel(state.promo);
    $('#saleSectionNote').hidden = !(state.menu === '2027' && state.tags);
  }

  /* ---------- KARUZELA BANERÓW ---------- */
  var heroTrack = $('#heroTrack'), heroDots = $('#heroDots'), heroTimer;
  function heroSlides() { return $$('.hero__slide', heroTrack); }
  function heroGo(i) {
    var n = heroSlides().length;
    i = (i + n) % n;
    heroTrack.scrollTo({ left: heroSlides()[i].offsetLeft - heroTrack.offsetLeft, behavior: 'smooth' });
  }
  function heroCurrent() { return Math.round(heroTrack.scrollLeft / heroTrack.clientWidth); }
  heroDots.innerHTML = heroSlides().map(function (_, i) { return '<button type="button" aria-label="Baner ' + (i + 1) + '"></button>'; }).join('');
  heroDots.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    heroGo($$('button', heroDots).indexOf(b)); restartHero();
  });
  $$('.hero__arrow').forEach(function (b) {
    b.addEventListener('click', function () { heroGo(heroCurrent() + Number(b.dataset.dir)); restartHero(); });
  });
  heroTrack.addEventListener('scroll', function () {
    var c = heroCurrent();
    $$('button', heroDots).forEach(function (d, i) { d.classList.toggle('is-on', i === c); });
  }, { passive: true });
  function restartHero() {
    clearInterval(heroTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroTimer = setInterval(function () { heroGo(heroCurrent() + 1); }, 6500);
  }
  $$('button', heroDots)[0].classList.add('is-on');
  restartHero();

  /* ---------- PRODUKTY ---------- */
  function renderProducts() {
    $$('.products').forEach(function (box) {
      var list = PRODUCTS.filter(function (p) { return p.sec === box.dataset.sec; });
      box.innerHTML = list.map(function (p) {
        var labels = '';
        if (p.sale) labels += '<span class="p-label p-label--sale">' + esc(p.sale) + '</span>';
        if (p.best) labels += '<span class="p-label p-label--best">Bestseller</span>';
        if (p.labels.indexOf('outlet') > -1) labels += '<span class="p-label p-label--outlet">Outlet</span>';
        return '<a class="product" href="' + esc(p.href) + '" target="_blank" rel="noopener">' +
          '<span class="product__img"><img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.parentNode.classList.add(\'is-missing\');this.remove()"><span class="p-labels">' + labels + '</span></span>' +
          '<span class="product__title">' + esc(p.title) + '</span>' +
          '<span class="product__cat">' + esc(p.cat) + '</span>' +
          '<span class="product__price">' + (p.old ? '<del>' + esc(p.old) + ' zł</del> ' : '') + '<b>' + esc(p.now) + ' zł</b></span></a>';
      }).join('');
    });
  }

  /* ---------- STOPKA ---------- */
  function renderFooter() {
    var items = getMenu().filter(function (x) { return ['wyprzedaz', 'promocje', 'ogrzewacze'].indexOf(x.id) < 0; }).map(function (it) {
      return '<li><a' + linkAttrs(it) + '>' + esc(it.label) + tagHtml(it.tag) + '</a></li>';
    });
    if (state.menu === '2027') {
      items.push('<li><a' + linkAttrs({ url: 'https://rattanownia.pl/kategoria-produktu/wyposazenie-tarasu/ogrzewacze-tarasowe/', note: 'Stały link do ogrzewaczy tarasowych w stopce (rekomendacja z 26.11).' }) + '>Ogrzewacze tarasowe' + tagHtml('new') + '</a></li>');
    }
    $('#footerCats').innerHTML = items.join('');
  }

  /* ---------- LISTA ZMIAN ---------- */
  var drawer = $('#changesDrawer'), dOverlay = $('#changesOverlay');
  function renderChanges() {
    var html = '<section><h3>Zasady</h3><ul class="rules">' +
      '<li>Zmieniamy nazwy i miejsca w menu, <b>nie adresy URL</b>. H1 i meta title zachowują frazy.</li>' +
      '<li>Przekierowania 301 tylko po sprawdzeniu danych z GSC.</li>' +
      '<li><b>Promocje</b> to stała zakładka w nawigacji. Zmienia się tylko jej nazwa i wygląd linku zależnie od akcji (Black Friday, Black Week, wyprzedaż wiosenna, letnia, jesienna), URL /promocje/ bez zmian. Obok zostaje zwykła zakładka Wyprzedaż.</li>' +
      '<li>Wariant: w martwym okresie dla mebli (jesień, Black Week / Black Friday, zima) <b>Ogrzewacze tarasowe</b> trafiają do głównej nawigacji, ten sam URL co w Wyposażeniu.</li>' +
      '<li>Narożniki bez zmian. Dwie zdublowane podkategorie zestawów narożnych scalamy z odpowiednikami w Narożnikach; zmiana URL zależy od weryfikacji mocy SEO.</li>' +
      '<li>Stoły i krzesła łączymy w jedną pozycję „Stoły i krzesła ogrodowe”. Prowadzi do istniejącej strony TOP 1, URL-e kategorii stołów i krzeseł bez zmian.</li>' +
      '<li>Meble balkonowe schowane w Zestawach mebli ogrodowych, z osobnym adresem /meble-balkonowe/. Fotele ogrodowe (kokony) zostają osobną kategorią.</li>' +
      '</ul></section>';
    html += '<section><h3>Nazwy zakładki Promocje wg akcji</h3><table class="seasons"><thead><tr><th>Etykieta w menu</th><th>Kiedy</th><th>Wyróżniamy</th></tr></thead><tbody>' +
      Object.keys(SEASONS).map(function (k) {
        var s = SEASONS[k];
        return '<tr><td><span class="ev-chip ev-' + k + '"><i class="ev-icon">' + (s.icon || '') + '</i>' + esc(s.promoLabel || s.label) + '</span></td><td>' + esc(s.period) + '</td><td>' + s.featured.map(function (f) { return esc(f.label); }).join(', ') + '</td></tr>';
      }).join('') + '</tbody></table><p class="small">Adres zawsze ten sam: /kategoria-produktu/promocje/. Zmienia się tylko etykieta, styl linku, baner i linki wyróżnione. Ogrzewacze w głównym menu (tryb automatyczny): jesień, Black Week, Black Friday i zima.</p></section>';

    [PROMO_TOP, HEATERS_TOP].concat(MENU_2027).forEach(function (it) {
      var rows = [];
      function add(o, name, ctx) {
        if (!o.tag && !o.note) return;
        rows.push('<li>' + (o.tag ? tagHtmlForce(o.tag) : '') + ' <b>' + esc(name) + '</b>' + (ctx ? ' <span class="ctx">(' + esc(ctx) + ')</span>' : '') + (o.note ? '<br><small>' + esc(o.note) + '</small>' : '') + '</li>');
      }
      add(it, it.label || (it.id === 'promocje' ? 'Promocje (sezonowa)' : 'Wyprzedaż'));
      it.columns.forEach(function (c) {
        add(c, c.title);
        (c.items || []).forEach(function (i) { add(i, i.label, c.title); });
      });
      if (it.tile && it.tile.tag) add(it.tile, 'Kafelek „' + it.tile.title + '”');
      (it.removed || []).forEach(function (r) {
        rows.push('<li><span class="tag tag-removed">Znika z menu</span> <b><s>' + esc(r.label) + '</s></b><br><small>' + esc(r.note) + '</small></li>');
      });
      html += '<section><h3>' + esc(it.label || (it.id === 'promocje' ? 'Promocje' : 'Wyprzedaż')) + '</h3>' + (rows.length ? '<ul class="chg">' + rows.join('') + '</ul>' : '<p class="small">Bez zmian.</p>') + '</section>';
    });
    $('#changesBody').innerHTML = html;
  }
  function tagHtmlForce(tag) { var t = TAGS[tag]; return t ? '<span class="tag ' + t.cls + '">' + t.label + '</span>' : ''; }
  function openChanges() {
    renderChanges();
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    dOverlay.hidden = false; document.body.classList.add('no-scroll');
  }
  function closeChanges() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    dOverlay.hidden = true;
    if (!mnav.classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }
  $('#changesBtn').addEventListener('click', openChanges);
  $('#changesClose').addEventListener('click', closeChanges);
  dOverlay.addEventListener('click', closeChanges);

  /* ---------- PASEK USTAWIEŃ ---------- */
  var sel = $('#seasonSelect');
  function renderSeasonSelect() {
    var autoKey = seasonForDate(new Date());
    sel.innerHTML = '<option value="auto">Automatycznie wg daty (dziś: ' + esc(SEASONS[autoKey].promoLabel || SEASONS[autoKey].label) + ')</option>' +
      Object.keys(SEASONS).map(function (k) {
        return '<option value="' + k + '">' + esc(SEASONS[k].promoLabel || SEASONS[k].label) + ' – ' + esc(SEASONS[k].period) + '</option>';
      }).join('');
    sel.value = state.season;
  }
  sel.addEventListener('change', function () { state.season = sel.value; update(); });

  $$('[data-menu]').forEach(function (b) {
    b.addEventListener('click', function () { state.menu = b.dataset.menu; update(); });
  });
  $('#tagsToggle').addEventListener('change', function (e) { state.tags = e.target.checked; update(); });
  $('#promoToggle').addEventListener('change', function (e) { state.promo = e.target.checked; update(); });
  $('#heatersSelect').addEventListener('change', function (e) { state.heaters = e.target.value; update(); });
  $('#demoToggle').addEventListener('click', function () {
    var bar = $('#demoBar');
    var open = bar.classList.toggle('is-collapsed') === false;
    this.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  function syncControls() {
    $$('[data-menu]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.menu === state.menu); });
    $('#tagsToggle').checked = state.tags;
    $('#promoToggle').checked = state.promo;
    $('#heatersSelect').value = state.heaters;
    var is2027 = state.menu === '2027';
    sel.disabled = !is2027;
    $('#promoToggle').disabled = !is2027;
    $('#heatersSelect').disabled = !is2027;
    $('#promoWrap').classList.toggle('is-disabled', !is2027);
    $('#heatersSelect').closest('.ctl').classList.toggle('is-disabled', !is2027);
    var lbl = $('#seasonSelect').closest('.ctl').querySelector('span');
    lbl.textContent = state.promo ? 'Akcja (zakładka Promocje)' : 'Akcja (zakładka Wyprzedaż)';
    sel.closest('.ctl').classList.toggle('is-disabled', !is2027);
    document.body.classList.toggle('tags-on', state.tags && is2027);
    document.body.classList.toggle('view-current', !is2027);
  }

  function update() {
    saveState();
    syncControls();
    renderNav();
    renderMobile();
    renderSeason();
    renderFooter();
    tip.hidden = true;
  }

  window.addEventListener('resize', function () { fitNav(); if (!DESKTOP.matches) closeMega(); else closeMobile(); });
  // Na małych ekranach pasek ustawień startuje zwinięty
  if (!DESKTOP.matches) { $('#demoBar').classList.add('is-collapsed'); $('#demoToggle').setAttribute('aria-expanded', 'false'); }

  renderSeasonSelect();
  renderProducts();
  update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
})();
