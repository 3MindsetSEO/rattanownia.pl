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
    heaters: ['on', 'off'].indexOf(params.get('ogrzewacze')) > -1 ? params.get('ogrzewacze') : 'auto',
    corners: params.get('narozniki') === 'b' ? 'B' : 'A',
    date: /^\d{4}-\d{2}-\d{2}$/.test(params.get('data') || '') ? params.get('data') : ''
  };

  /* ---------- SYMULACJA PANELU CMS (zapis w przeglądarce, localStorage) ---------- */
  var CMS_KEY = 'rattanownia-mega-menu-2027-cms';
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function cmsDefaults() {
    var featured = {};
    Object.keys(SEASONS).forEach(function (k) { featured[k] = clone(SEASONS[k].featured); });
    return {
      schedule: clone(SCHEDULE_DEFAULT),
      heaterSeasons: HEATERS_SEASONS.slice(),
      featured: featured,
      banners: true,
      catBanners: {},
      banner: { on: false, title: 'Raty 0% na cały asortyment', text: 'Na zakupy od 3000 zł – decyzja w 15 minut.', url: 'https://rattanownia.pl/platnosci-ratalne/', img: 'https://rattanownia.pl/wp-content/uploads/2026/07/3499-6.png' }
    };
  }
  var cms = (function () {
    var d = cmsDefaults();
    try {
      var saved = JSON.parse(localStorage.getItem(CMS_KEY) || 'null');
      if (saved && saved.v === 2) {
        ['schedule', 'heaterSeasons', 'banners', 'banner', 'catBanners'].forEach(function (k) { if (saved[k] !== undefined) d[k] = saved[k]; });
        Object.keys(saved.featured || {}).forEach(function (k) { if (d.featured[k]) d.featured[k] = saved.featured[k]; });
      }
    } catch (e) { /* brak dostępu do localStorage – zostają ustawienia domyślne */ }
    return d;
  })();
  function saveCms() {
    try { localStorage.setItem(CMS_KEY, JSON.stringify(Object.assign({ v: 2 }, cms))); } catch (e) { /* bez zapisu */ }
  }
  function today() {
    if (state.date) { var p = state.date.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    return new Date();
  }

  function saveState() {
    var p = new URLSearchParams();
    if (state.menu === 'current') p.set('menu', 'obecne');
    if (state.season !== 'auto') p.set('sezon', state.season);
    if (!state.tags) p.set('oznaczenia', '0');
    if (!state.promo) p.set('promocje', '0');
    if (state.heaters !== 'auto') p.set('ogrzewacze', state.heaters);
    if (state.corners === 'B') p.set('narozniki', 'b');
    if (state.date) p.set('data', state.date);
    var q = p.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : ''));
  }

  function seasonKey() { return state.season === 'auto' ? seasonForDate(today(), cms.schedule) : state.season; }
  function seasonOf(k) { return Object.assign({}, SEASONS[k], { featured: cms.featured[k] || SEASONS[k].featured }); }
  function season() { return seasonOf(seasonKey()); }
  function seasonLabel() { return season().label; }
  function heatersOn() {
    if (state.heaters === 'auto') return cms.heaterSeasons.indexOf(seasonKey()) > -1;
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
      if (state.corners === 'B') applyCornersB(copy);
      if (it.id === 'wyprzedaz') {
        if (state.promo) {
          copy.seasonal = false; copy.label = 'Wyprzedaż'; copy.badge = 'Mega rabaty'; copy.tag = null;
          copy.note = 'Zwykła zakładka Wyprzedaży (produkty oznaczone w CMS jako wyprzedaż). Akcje sezonowe pokazuje zakładka Promocje obok.';
          copy.removed = [
            { label: 'Promocje (link w rozwinięciu)', note: 'Przeniesione do głównej nawigacji jako stała, sezonowa zakładka.' },
            it.removed[1]
          ];
        } else {
          // Zakładka akcji ukryta w CMS: Wyprzedaż zostaje zwykłą zakładką, bez etykiety akcji
          copy.seasonal = false; copy.label = 'Wyprzedaż'; copy.badge = 'Mega rabaty'; copy.tag = null;
          copy.note = 'Zakładka akcji jest ukryta (suwak w panelu CMS). Wyprzedaż zostaje zwykłą zakładką, harmonogram akcji działa dalej w tle.';
          copy.removed = [it.removed[1]];
        }
      }
      return copy;
    });
    if (state.promo) {
      list.unshift(Object.assign({}, PROMO_TOP, { label: s.label, badge: s.badge, season: key }));
    }
    if (heatersOn()) {
      var at = list.findIndex(function (x) { return x.id === 'wyprzedaz'; }) + 1;
      list.splice(at, 0, Object.assign({}, HEATERS_TOP));
    }
    return list;
  }

  // Wariant B narożników: zestawy narożne i narożnik na balkon w Narożnikach ogrodowych
  function applyCornersB(copy) {
    var notA = function (o) { return o.corner !== 'A'; };
    if (copy.id === 'zestawy') {
      // Meble balkonowe pod Zestawami kawowymi (układ z grafiki klienta 22.12), kafelek do Narożników
      var balkon = null;
      var cols = copy.columns.filter(notA).filter(function (c) {
        if (c.title === 'Meble balkonowe') { balkon = Object.assign({}, c, { items: c.items.filter(notA) }); return false; }
        return true;
      });
      copy.columns = cols.map(function (c) {
        return c.title === 'Zestawy kawowe ogrodowe' && balkon ? Object.assign({}, c, { then: balkon }) : c;
      });
      copy.tile = CORNERS_B.zestawyTile;
      copy.removed = (copy.removed || []).concat([CORNERS_B.removedZestawy, CORNERS_B.removedBalkon]);
    }
    if (copy.id === 'narozniki') {
      copy.note = CORNERS_B.note;
      copy.columns = copy.columns.filter(notA).map(function (c) {
        if (c.title !== 'Narożnik ogrodowy ze stołem') return c;
        return Object.assign({}, c, { items: c.items.filter(function (i) { return i.label !== 'Narożnik ze stolikiem kawowym'; }) });
      }).concat(CORNERS_B.columns);
    }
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
      { title: 'Aktualna akcja', url: it.url, items: s.featured, note: 'Wyróżnione podkategorie akcji – edytowalne w panelu CMS.' },
      { title: 'Zobacz też', url: null, items: [
        { label: 'Wyprzedaż', url: 'https://rattanownia.pl/kategoria-produktu/wyprzedaz/' },
        { label: 'Outlet do -60%', url: 'https://rattanownia.pl/kategoria-produktu/outlet/' },
        { label: 'Nowości', url: 'https://rattanownia.pl/nowosci/' }
      ] }
    ];
  }

  var KINDS = { promo: 'obniżone ceny', sale: 'wyprzedaż' };
  function kindHtml(k) {
    if (!state.tags || state.menu === 'current' || !KINDS[k]) return '';
    return ' <span class="kind kind--' + k + '">' + KINDS[k] + '</span>';
  }
  function blockHtml(c) {
    var head = c.url
      ? '<a class="mega-col__title"' + linkAttrs(c) + '>' + esc(c.title) + menuLabel(c.badge) + tagHtml(c.tag) + '</a>'
      : '<span class="mega-col__title is-static"' + (c.note && state.menu === '2027' ? ' data-note="' + esc(c.note) + '"' : '') + '>' + esc(c.title) + tagHtml(c.tag) + '</span>';
    var items = (c.items || []).map(function (i) {
      return '<li><a' + linkAttrs(i) + '>' + esc(i.label) + tagHtml(i.tag) + kindHtml(i.kind) + '</a></li>';
    }).join('');
    var hint = c.hint && state.tags && state.menu === '2027' ? '<p class="mega-hint">' + esc(c.hint) + '</p>' : '';
    return head + (items ? '<ul>' + items + '</ul>' : '') + hint;
  }
  function columnHtml(c) {
    var html = blockHtml(c);
    if (c.then) html += '<div class="mega-col__then">' + blockHtml(c.then) + '</div>';
    return '<div class="mega-col">' + html + '</div>';
  }
  // Kolumny + bloki doklejone pod kolumną (np. Leżaki pod Huśtawkami) jako płaska lista – dla menu mobilnego i listy zmian
  function flatColumns(cols) {
    var out = [];
    cols.forEach(function (c) { out.push(c); if (c.then) out.push(c.then); });
    return out;
  }

  function seasonTileHtml(it) {
      var s = state.menu === 'current' ? seasonOf('standard') : season();
      return '<div class="mega-tile mega-tile--season theme-' + s.theme + '">' +
        '<span class="mega-tile__kicker">' + esc(state.menu === 'current' ? 'Wyprzedaż' : it.label) + '</span>' +
        '<strong>' + esc(s.headline) + '</strong>' +
        '<ul>' + s.featured.map(function (f) { return '<li><a' + linkAttrs(f) + '>' + esc(f.label) + ' →</a></li>'; }).join('') + '</ul>' +
        (state.menu === '2027' && state.tags ? '<small class="mega-tile__note">Wyróżnienia zmieniają się z akcją, adres ' + esc(path(it.url)) + ' zostaje.</small>' : '') +
        '</div>';
  }
  function imgTileHtml(t, extraCls) {
    return '<a class="mega-tile mega-tile--img' + (extraCls || '') + '"' + linkAttrs(t) + ' style="--img:url(\'' + esc(t.img) + '\')">' +
      '<span class="mega-tile__shade"></span><span class="mega-tile__text"><strong>' + esc(t.title) + tagHtml(t.tag) + '</strong><small>' + esc(t.text) + '</small></span>' +
      (t.ad && state.tags ? '<span class="mega-tile__ad">Baner dodatkowy</span>' : '') + '</a>';
  }
  // Baner akcji do wolnego miejsca w rozwinięciu (automatyczny – zmienia się z akcją)
  function actionBanner() {
    var s = season();
    return '<a class="mega-tile mega-tile--action theme-' + s.theme + '" href="' + seasonalUrl() + '" target="_blank" rel="noopener"' +
      ' data-url="' + esc(path(seasonalUrl())) + '" data-note="Baner dodatkowy w wolnym miejscu rozwinięcia. Automatycznie pokazuje aktualną akcję, w CMS można go wyłączyć albo podmienić na własny.">' +
      '<span class="mega-tile__kicker">' + (s.icon ? '<i class="ev-icon">' + esc(s.icon) + '</i>' : '') + esc(s.label) + '</span>' +
      '<strong>' + esc(s.headline) + '</strong><small>' + esc(s.lead) + '</small><span class="btn btn--sm">Zobacz ofertę →</span>' +
      (state.tags ? '<span class="mega-tile__ad">Baner dodatkowy · auto</span>' : '') + '</a>';
  }
  function extraBanner() {
    if (cms.banner.on && cms.banner.title) {
      return imgTileHtml({ title: cms.banner.title, text: cms.banner.text, url: cms.banner.url, img: cms.banner.img, ad: true,
        note: 'Własny baner dodatkowy ustawiony w panelu CMS.' }, ' mega-tile--ad');
    }
    return actionBanner();
  }
  // Osobne włączanie banera kategorii i banera akcji dla każdej zakładki (panel CMS)
  function catBan(id) { return Object.assign({ tile: true, action: true }, cms.catBanners[id] || {}); }
  function tilesOf(it, cols) {
    var out = [], cb = catBan(it.id);
    if (it.season || (it.id === 'wyprzedaz' && state.menu === 'current')) out.push(seasonTileHtml(it));
    else if (it.tile && state.menu === '2027' && cb.tile) out.push(imgTileHtml(it.tile));
    // Baner akcji tylko w rekomendowanym menu i tylko tam, gdzie jest wolne miejsce (do 4 kolumn)
    if (state.menu === '2027' && cms.banners && cb.action && !it.season && cols <= 4 && out.length < 2) out.push(extraBanner());
    return out;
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
    var tiles = tilesOf(it, cols);
    megaHost.innerHTML = '<div class="mega container" role="region" aria-label="' + esc(it.label) + '">' + note +
      '<div class="mega-grid cols-' + Math.min(cols, 7) + (tiles.length ? ' has-tile tiles-' + tiles.length : '') + (tiles.length > 1 && cols >= 4 ? ' tiles-stack' : '') + '">' +
      '<div class="mega-cols">' + columns.map(columnHtml).join('') + '</div>' +
      (tiles.length ? '<div class="mega-tiles">' + tiles.join('') + '</div>' : '') + '</div>' +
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
    if (e.key === 'Escape') { closeMega(); closeMobile(); closeChanges(); closeCms(); }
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
      var cols = flatColumns(columnsOf(it)).map(function (c) {
        var head = c.url ? '<a class="m-col__title"' + linkAttrs(c) + '>' + esc(c.title) + tagHtml(c.tag) + '</a>' : '<span class="m-col__title">' + esc(c.title) + tagHtml(c.tag) + '</span>';
        if (!c.items || !c.items.length) return '<div class="m-col">' + head + noteLine(c) + '</div>';
        return '<details class="m-col"><summary>' + esc(c.title) + tagHtml(c.tag) + '</summary>' + noteLine(c) +
          '<ul>' + (c.url ? '<li class="m-all"><a' + linkAttrs(c) + '>Zobacz wszystko</a></li>' : '') +
          c.items.map(function (i) { return '<li><a' + linkAttrs(i) + '>' + esc(i.label) + tagHtml(i.tag) + kindHtml(i.kind) + '</a>' + noteLine(i) + '</li>'; }).join('') +
          '</ul></details>';
      }).join('');
      var extra = '';
      if (it.season || (it.id === 'wyprzedaz' && state.menu === 'current')) {
        var s = state.menu === 'current' ? seasonOf('standard') : season();
        extra = '<div class="m-season theme-' + s.theme + '"><strong>' + esc(s.headline) + '</strong>' +
          s.featured.map(function (f) { return '<a' + linkAttrs(f) + '>' + esc(f.label) + ' →</a>'; }).join('') + '</div>';
      }
      var mcb = catBan(it.id);
      if (it.tile && state.menu === '2027' && mcb.tile) extra = '<a class="m-tile"' + linkAttrs(it.tile) + '>' + esc(it.tile.title) + ' →' + tagHtml(it.tile.tag) + '</a>';
      if (state.menu === '2027' && cms.banners && mcb.action && !it.season) {
        var sb = season();
        extra += cms.banner.on && cms.banner.title
          ? '<a class="m-tile m-tile--ad" href="' + esc(cms.banner.url) + '" target="_blank" rel="noopener">' + esc(cms.banner.title) + ' →</a>'
          : '<a class="m-tile m-tile--ad theme-' + sb.theme + '" href="' + seasonalUrl() + '" target="_blank" rel="noopener">' + esc(sb.label) + ': ' + esc(sb.headline) + ' →</a>';
      }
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
    if (!$('#changesDrawer').classList.contains('is-open') && !$('#cmsDrawer').classList.contains('is-open')) document.body.classList.remove('no-scroll');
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
    var s = state.menu === 'current' ? seasonOf('standard') : season();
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
    $('#seasonKicker').textContent = state.menu === 'current' ? 'Wyprzedaż' : (state.promo ? s.label : 'Wyprzedaż');
    $('#seasonHeadline').textContent = s.headline;
    $('#seasonLead').textContent = s.lead;
    $('#saleSectionTitle').textContent = state.menu === 'current' ? 'Promocje' : (state.promo ? s.label : 'Wyprzedaż');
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
    var html = '<section><h3>Korekty po uwagach klienta (22.12.2026) – wersja v3</h3><ul class="rules">' +
      '<li>Pasek informacyjny pod topbarem wraca do bardzo lekkiego tła w kolorystyce marki – oddziela się od białego rozwinięcia mega menu.</li>' +
      '<li>Banery w rozwinięciu: w panelu CMS dla każdej zakładki osobno włącza się <b>baner kategorii</b> i <b>baner akcji</b>. Przy 4 kolumnach banery układają się jeden pod drugim.</li>' +
      '<li>„Zestaw z sofą / z fotelami” przeniesiony do Zestawów kawowych ogrodowych – tylko miejsce i etykieta w menu, URL bez zmian.</li>' +
      '<li>Wariant B narożników: Meble balkonowe pod Zestawami kawowymi, a w Zestawach kafelek „Szukasz zestawu narożnego?” prowadzący do Narożników ogrodowych.</li>' +
      '<li>Poprawiony opis w Wyprzedaży: znika tylko link „Promocje” z rozwinięcia Wyprzedaży, bo Promocje są osobną zakładką akcji.</li>' +
      '</ul></section>';
    html += '<section><h3>Korekty po uwagach klienta (16.12.2026)</h3><ul class="rules">' +
      '<li>Nowy <b>kalendarz akcji</b>: Promocje, Wiosenne promocje %, Majówka, Letnie okazje %, Wietrzenie magazynu, Black Week, Black Friday i opcjonalnie Karty podarunkowe. Stałe nazwy akcji co roku – opisy SEO danej akcji wracają w kolejnych latach.</li>' +
      '<li><b>Panel CMS</b> (przycisk „Panel CMS”): suwak pokaż/ukryj zakładkę akcji, harmonogram terminów z ręcznym włączaniem/wyłączaniem, kalendarz Ogrzewaczy w menu głównym, edycja wyróżnionych podkategorii akcji i banerów dodatkowych.</li>' +
      '<li>Wyróżnione linki „obniżone ceny” prowadzą do automatycznych list produktów z obniżoną ceną w danej kategorii (nawet -1%), <b>osobno od podkategorii Wyprzedaż</b> (produkty ręcznie oznaczone jako wyprzedaż).</li>' +
      '<li><b>Topbar</b> w zdecydowanym kolorze akcji, pasek informacyjny pod nim na jasnym tle – kolory się nie pokrywają.</li>' +
      '<li><b>Banery dodatkowe</b> w wolnych miejscach rozwinięcia (automatycznie aktualna akcja albo własny baner z CMS).</li>' +
      '<li>Ogrzewacze tarasowe i Meble balkonowe oznaczone w drzewie sklepu jako <b>kategorie główne</b>, choć w menu są w drugim rzędzie.</li>' +
      '<li>„Wyposażenie tarasu” zamiast „Wyposażenie tarasowe” – odmiana frazy w H1, nagłówkach i opisie.</li>' +
      '<li><b>Narożniki – do decyzji:</b> przełącznik „Narożniki” pokazuje wariant A (zestawy narożne w Zestawach, narożnik na balkon w Meblach balkonowych) i wariant B (wszystko w Narożnikach ogrodowych).</li>' +
      '</ul></section>';
    html += '<section><h3>Zasady</h3><ul class="rules">' +
      '<li>Zmieniamy nazwy i miejsca w menu, <b>nie adresy URL</b>. H1 i meta title zachowują frazy.</li>' +
      '<li>Przekierowania 301 tylko po sprawdzeniu danych z GSC.</li>' +
      '<li><b>Zakładka akcji</b> to stała pozycja w nawigacji (URL /promocje/ bez zmian). Zmienia się jej nazwa, styl linku, baner i wyróżnienia zależnie od akcji. Obok zostaje zwykła zakładka Wyprzedaż.</li>' +
      '<li>Wariant: w martwym okresie dla mebli (jesień, Black Week / Black Friday, zima) <b>Ogrzewacze tarasowe</b> trafiają do głównej nawigacji, ten sam URL co w Wyposażeniu tarasu.</li>' +
      '<li>Dwie zdublowane podkategorie zestawów narożnych scalamy z odpowiednikami w Narożnikach; zmiana URL zależy od weryfikacji mocy SEO.</li>' +
      '<li>Stoły i krzesła łączymy w jedną pozycję „Stoły i krzesła ogrodowe”. Prowadzi do istniejącej strony TOP 1, URL-e kategorii stołów i krzeseł bez zmian.</li>' +
      '<li>Meble balkonowe schowane w Zestawach mebli ogrodowych, z osobnym adresem /meble-balkonowe/. Fotele ogrodowe (kokony) zostają osobną kategorią.</li>' +
      '</ul></section>';
    html += '<section><h3>Nazwy zakładki akcji wg kalendarza</h3><table class="seasons"><thead><tr><th>Etykieta w menu</th><th>Kiedy</th><th>Wyróżniamy</th></tr></thead><tbody>' +
      Object.keys(SEASONS).map(function (k) {
        var s = seasonOf(k);
        return '<tr><td><span class="ev-chip ev-' + k + '"><i class="ev-icon">' + esc(s.icon || '') + '</i>' + esc(s.label) + '</span></td><td>' + esc(s.period) + '</td><td>' + s.featured.map(function (f) { return esc(f.label); }).join(', ') + '</td></tr>';
      }).join('') + '</tbody></table><p class="small">Adres zawsze ten sam: /kategoria-produktu/promocje/. Zmienia się tylko etykieta, styl linku, baner i linki wyróżnione. Ogrzewacze w głównym menu (tryb automatyczny): jesień, Black Week, Black Friday i zima.</p></section>';

    [PROMO_TOP, HEATERS_TOP].concat(MENU_2027, [{ id: 'narozniki-b', label: 'Narożniki – wariant B (do decyzji)', note: CORNERS_B.note, tag: 'decide', columns: CORNERS_B.columns }]).forEach(function (it) {
      var rows = [];
      function add(o, name, ctx) {
        if (!o.tag && !o.note) return;
        rows.push('<li>' + (o.tag ? tagHtmlForce(o.tag) : '') + ' <b>' + esc(name) + '</b>' + (ctx ? ' <span class="ctx">(' + esc(ctx) + ')</span>' : '') + (o.note ? '<br><small>' + esc(o.note) + '</small>' : '') + '</li>');
      }
      add(it, it.label || (it.id === 'promocje' ? 'Promocje (sezonowa)' : 'Wyprzedaż'));
      flatColumns(it.columns).forEach(function (c) {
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
    closeCms();
    renderChanges();
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    dOverlay.hidden = false; document.body.classList.add('no-scroll');
  }
  function closeChanges() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    dOverlay.hidden = true;
    if (!mnav.classList.contains('is-open') && !$('#cmsDrawer').classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }
  $('#changesBtn').addEventListener('click', openChanges);
  $('#changesClose').addEventListener('click', closeChanges);
  dOverlay.addEventListener('click', closeChanges);

  /* ---------- PANEL CMS (symulacja zarządzania w sklepie) ---------- */
  var cmsDrawer = $('#cmsDrawer'), cmsOverlay = $('#cmsOverlay'), cmsBody = $('#cmsBody');
  var cmsFeatKey = null;
  var KIND_OPTS = [['promo', 'Obniżone ceny (auto)'], ['sale', 'Wyprzedaż'], ['cat', 'Kategoria / strona']];

  function chip(k) {
    var s = SEASONS[k];
    return '<span class="ev-chip ev-' + k + '"><i class="ev-icon">' + esc(s.icon || '') + '</i>' + esc(s.label) + '</span>';
  }
  function renderCms() {
    var key = seasonKey();
    if (!cmsFeatKey || !SEASONS[cmsFeatKey]) cmsFeatKey = key;
    var bf = blackFriday(today().getFullYear());
    var h = '<p class="cms-intro">Tak mogłoby wyglądać proste zarządzanie menu w panelu sklepu. Zmiany od razu widać na stronie i zapisują się w tej przeglądarce.</p>';

    h += '<section><h3>Zakładka akcji (Promocje)</h3>' +
      '<label class="cms-switch"><input type="checkbox" data-cms="promo"' + (state.promo ? ' checked' : '') + '><span class="switch__ui"></span><span>Pokaż zakładkę akcji w menu</span></label>' +
      '<p class="small">Wyłączenie ukrywa zakładkę niezależnie od harmonogramu. Adres /kategoria-produktu/promocje/ zostaje.</p>' +
      '<label class="cms-field"><span>Sterowanie akcją</span><select data-cms="season"><option value="auto">Automatycznie wg harmonogramu</option>' +
      Object.keys(SEASONS).map(function (k) { return '<option value="' + k + '"' + (state.season === k ? ' selected' : '') + '>Ręcznie: ' + esc(SEASONS[k].label) + '</option>'; }).join('') + '</select></label>' +
      '<label class="cms-field"><span>Sprawdź dzień (symulacja daty)</span><input type="date" data-cms="date" value="' + esc(state.date) + '"></label>' +
      '<p class="small">Teraz w menu: ' + chip(key) + (state.season === 'auto' ? ' (z harmonogramu)' : ' (ustawione ręcznie)') + '</p></section>';

    h += '<section><h3>Harmonogram akcji</h3><table class="cms-table"><thead><tr><th>Akcja</th><th>Wł.</th><th>Od</th><th>Do</th></tr></thead><tbody>' +
      cms.schedule.map(function (r, i) {
        var from = r.from === 'auto' ? '<span class="small">auto</span>' : '<input type="text" inputmode="numeric" pattern="\\d{2}\\.\\d{2}" maxlength="5" data-sched="from" data-i="' + i + '" value="' + esc(r.from) + '">';
        var to = r.key === 'black-week' ? '<span class="small">Cyber Monday (auto)</span>'
          : r.key === 'black-friday' ? '<span class="small">' + fmtDate(bf).slice(0, 5) + ' (auto)</span>'
          : '<input type="text" inputmode="numeric" pattern="\\d{2}\\.\\d{2}" maxlength="5" data-sched="to" data-i="' + i + '" value="' + esc(r.to) + '">';
        return '<tr' + (r.key === key ? ' class="is-now"' : '') + '><td>' + chip(r.key) + '</td>' +
          '<td><input type="checkbox" data-sched="on" data-i="' + i + '"' + (r.on ? ' checked' : '') + ' aria-label="Akcja włączona"></td><td>' + from + '</td><td>' + to + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="small">Daty w formacie DD.MM. Black Week trwa od podanej daty do Cyber Monday, Black Friday wylicza się sam (piątek po Święcie Dziękczynienia). Dni bez akcji dostają zakładkę „Promocje”.</p></section>';

    h += '<section><h3>Ogrzewacze tarasowe w menu głównym</h3>' +
      '<label class="cms-field"><span>Widoczność</span><select data-cms="heaters">' +
      [['auto', 'Automatycznie wg kalendarza'], ['on', 'Ręcznie: zawsze pokazuj'], ['off', 'Ręcznie: ukryj']].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.heaters === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label>' +
      '<p class="small">W trybie automatycznym ogrzewacze są w pierwszej linii menu podczas akcji:</p><div class="cms-checks">' +
      Object.keys(SEASONS).map(function (k) {
        return '<label><input type="checkbox" data-heat="' + k + '"' + (cms.heaterSeasons.indexOf(k) > -1 ? ' checked' : '') + '> ' + esc(SEASONS[k].label) + '</label>';
      }).join('') + '</div><p class="small">Teraz: ' + (heatersOn() ? '<b>widoczne</b> w menu głównym' : '<b>ukryte</b> – tylko w Wyposażeniu tarasu') + '.</p></section>';

    h += '<section><h3>Wyróżnione podkategorie akcji</h3>' +
      '<label class="cms-field"><span>Akcja</span><select data-cms="featKey">' + Object.keys(SEASONS).map(function (k) {
        return '<option value="' + k + '"' + (cmsFeatKey === k ? ' selected' : '') + '>' + esc(SEASONS[k].label) + '</option>';
      }).join('') + '</select></label><div class="cms-feat">' +
      cms.featured[cmsFeatKey].map(function (f, i) {
        return '<div class="cms-feat__row"><input type="text" data-feat="label" data-i="' + i + '" value="' + esc(f.label) + '" aria-label="Nazwa linku">' +
          '<select data-feat="kind" data-i="' + i + '" aria-label="Rodzaj linku">' + KIND_OPTS.map(function (o) {
            return '<option value="' + o[0] + '"' + (f.kind === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') + '</select>' +
          '<input type="text" data-feat="url" data-i="' + i + '" value="' + esc(f.url) + '" aria-label="Adres linku">' +
          '<button type="button" class="cms-x" data-feat-del="' + i + '" aria-label="Usuń link">×</button></div>';
      }).join('') + '</div><div class="cms-actions"><button type="button" class="btn-line" data-cms-act="feat-add">+ Dodaj link</button>' +
      '<button type="button" class="btn-line" data-cms-act="feat-reset">Przywróć domyślne dla tej akcji</button></div>' +
      '<p class="small">„Obniżone ceny” = automatyczna lista produktów z ceną promocyjną w CMS (nawet -1%), osobno od podkategorii Wyprzedaż.</p></section>';

    h += '<section><h3>Banery dodatkowe w rozwinięciu menu</h3>' +
      '<label class="cms-switch"><input type="checkbox" data-cms="banners"' + (cms.banners ? ' checked' : '') + '><span class="switch__ui"></span><span>Pokazuj baner w wolnym miejscu rozwinięcia</span></label>' +
      '<p class="small">Dla każdej zakładki osobno: baner kategorii (stały, np. „Stoły i krzesła – komplety”) i baner akcji (zmienia się z akcją, ta sama grafika co slajd akcji na stronie głównej). Baner akcji pojawia się tylko tam, gdzie jest wolne miejsce.</p>' +
      '<table class="cms-table"><thead><tr><th>Zakładka</th><th>Baner kategorii</th><th>Baner akcji</th></tr></thead><tbody>' +
      getMenu().filter(function (m) { return !m.season; }).map(function (m) {
        var cb = catBan(m.id), fits = columnsOf(m).length <= 4;
        return '<tr><td>' + esc(m.label) + '</td>' +
          '<td>' + (m.tile ? '<input type="checkbox" data-catban="tile" data-id="' + m.id + '"' + (cb.tile ? ' checked' : '') + ' aria-label="Baner kategorii">' : '<span class="small">brak</span>') + '</td>' +
          '<td>' + (fits ? '<input type="checkbox" data-catban="action" data-id="' + m.id + '"' + (cb.action ? ' checked' : '') + ' aria-label="Baner akcji">' : '<span class="small">brak miejsca</span>') + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="small">Baner akcji można też podmienić na własny:</p>' +
      '<label class="cms-switch"><input type="checkbox" data-cms="bannerOn"' + (cms.banner.on ? ' checked' : '') + '><span class="switch__ui"></span><span>Własny baner zamiast automatycznego</span></label>' +
      '<div class="cms-grid">' +
      [['title', 'Tytuł'], ['text', 'Opis'], ['url', 'Link'], ['img', 'Adres obrazka']].map(function (f) {
        return '<label class="cms-field"><span>' + f[1] + '</span><input type="text" data-banner="' + f[0] + '" value="' + esc(cms.banner[f[0]]) + '"></label>';
      }).join('') + '</div></section>';

    h += '<div class="cms-actions cms-actions--end"><button type="button" class="btn-line" data-cms-act="reset-all">Przywróć wszystkie ustawienia domyślne</button></div>';
    cmsBody.innerHTML = h;
  }

  function cmsChanged(rerender) {
    saveCms();
    update();
    if (rerender) renderCms();
  }
  cmsBody.addEventListener('change', function (e) {
    var t = e.target, d = t.dataset, i = Number(d.i);
    if (d.cms === 'promo') { state.promo = t.checked; return cmsChanged(true); }
    if (d.cms === 'season') { state.season = t.value; return cmsChanged(true); }
    if (d.cms === 'date') { state.date = t.value; return cmsChanged(true); }
    if (d.cms === 'heaters') { state.heaters = t.value; return cmsChanged(true); }
    if (d.cms === 'featKey') { cmsFeatKey = t.value; return renderCms(); }
    if (d.cms === 'banners') { cms.banners = t.checked; return cmsChanged(false); }
    if (d.cms === 'bannerOn') { cms.banner.on = t.checked; return cmsChanged(false); }
    if (d.catban) {
      var cur = catBan(d.id);
      cur[d.catban] = t.checked;
      cms.catBanners[d.id] = cur;
      return cmsChanged(false);
    }
    if (d.sched === 'on') { cms.schedule[i].on = t.checked; return cmsChanged(true); }
    if (d.sched) {
      if (!/^\d{2}\.\d{2}$/.test(t.value)) { t.value = cms.schedule[i][d.sched]; showToast('Wpisz datę w formacie DD.MM, np. 15.04.'); return; }
      cms.schedule[i][d.sched] = t.value; return cmsChanged(true);
    }
    if (d.heat) {
      var at = cms.heaterSeasons.indexOf(d.heat);
      if (t.checked && at < 0) cms.heaterSeasons.push(d.heat);
      if (!t.checked && at > -1) cms.heaterSeasons.splice(at, 1);
      return cmsChanged(true);
    }
    if (d.feat === 'kind') {
      var f = cms.featured[cmsFeatKey][i];
      f.kind = t.value;
      if (f.kind === 'promo') { f.pending = true; f.note = 'Automatyczna lista: produkty z obniżoną ceną w CMS (nawet o 1%). Osobno od podkategorii Wyprzedaż.'; }
      return cmsChanged(false);
    }
  });
  cmsBody.addEventListener('input', function (e) {
    var t = e.target, d = t.dataset;
    if (d.feat === 'label' || d.feat === 'url') {
      var f = cms.featured[cmsFeatKey][Number(d.i)];
      f[d.feat] = t.value;
      if (d.feat === 'url') { delete f.pending; delete f.note; }
      cmsChanged(false);
    }
    if (d.banner) { cms.banner[d.banner] = t.value; cmsChanged(false); }
  });
  cmsBody.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var list = cms.featured[cmsFeatKey];
    if (b.dataset.featDel !== undefined) { list.splice(Number(b.dataset.featDel), 1); return cmsChanged(true); }
    var act = b.dataset.cmsAct;
    if (act === 'feat-add') { list.push({ label: 'Nowy link', kind: 'cat', url: 'https://rattanownia.pl/kategoria-produktu/' }); return cmsChanged(true); }
    if (act === 'feat-reset') { cms.featured[cmsFeatKey] = clone(SEASONS[cmsFeatKey].featured); return cmsChanged(true); }
    if (act === 'reset-all') {
      cms = cmsDefaults();
      state.promo = true; state.season = 'auto'; state.heaters = 'auto'; state.date = '';
      return cmsChanged(true);
    }
  });
  function openCms() {
    if (state.menu !== '2027') return;
    closeMobile(); closeChanges();
    renderCms();
    cmsDrawer.classList.add('is-open'); cmsDrawer.setAttribute('aria-hidden', 'false');
    cmsOverlay.hidden = false; document.body.classList.add('no-scroll');
  }
  function closeCms() {
    cmsDrawer.classList.remove('is-open'); cmsDrawer.setAttribute('aria-hidden', 'true');
    cmsOverlay.hidden = true;
    if (!mnav.classList.contains('is-open') && !drawer.classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }
  $('#cmsClose').addEventListener('click', closeCms);
  cmsOverlay.addEventListener('click', closeCms);

  /* ---------- PASEK USTAWIEŃ ---------- */
  var sel = $('#seasonSelect');
  function fmtDate(d) { return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); }
  function renderSeasonSelect() {
    var autoKey = seasonForDate(today(), cms.schedule);
    sel.innerHTML = '<option value="auto">Automatycznie wg harmonogramu (' + (state.date ? fmtDate(today()) : 'dziś') + ': ' + esc(SEASONS[autoKey].label) + ')</option>' +
      Object.keys(SEASONS).map(function (k) {
        return '<option value="' + k + '">Ręcznie: ' + esc(SEASONS[k].label) + ' – ' + esc(SEASONS[k].period) + '</option>';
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
  $('#cornersSelect').addEventListener('change', function (e) { state.corners = e.target.value; update(); });
  $('#cmsBtn').addEventListener('click', openCms);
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
    $('#cornersSelect').value = state.corners;
    var is2027 = state.menu === '2027';
    $('#cornersSelect').disabled = !is2027;
    $('#cornersSelect').closest('.ctl').classList.toggle('is-disabled', !is2027);
    $('#cmsBtn').disabled = !is2027;
    sel.disabled = !is2027;
    $('#promoToggle').disabled = !is2027;
    $('#heatersSelect').disabled = !is2027;
    $('#promoWrap').classList.toggle('is-disabled', !is2027);
    $('#heatersSelect').closest('.ctl').classList.toggle('is-disabled', !is2027);
    var lbl = $('#seasonSelect').closest('.ctl').querySelector('span');
    lbl.textContent = state.promo ? 'Akcja' : 'Akcja (zakładka ukryta)';
    sel.closest('.ctl').classList.toggle('is-disabled', !is2027);
    document.body.classList.toggle('tags-on', state.tags && is2027);
    document.body.classList.toggle('view-current', !is2027);
  }

  function update() {
    saveState();
    renderSeasonSelect();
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

  renderProducts();
  update();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
})();
