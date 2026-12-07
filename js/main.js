(function () {
  'use strict';
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var t = window.t;

  /* ---------- Contenido según idioma ---------- */
  // Inglés: se toma la versión en español (ids, banderas, gráficos) y se sobrescriben los textos.
  function content() {
    var en = window.LANG === 'en';
    var P = window.PROYECTOS.map(function (p, i) { return en ? Object.assign({}, p, window.PROYECTOS_EN[i]) : p; });
    var STACK = window.STACK.map(function (g, i) {
      if (!en) return g;
      var ge = window.STACK_EN[i];
      return { grupo: ge.grupo, items: g.items.map(function (it, j) { return [ge.items[j][0], ge.items[j][1], it[2]]; }) };
    });
    var RUTA = window.RUTA.map(function (r, i) { return en ? Object.assign({}, r, window.RUTA_EN[i]) : r; });
    var CFG = Object.assign({}, window.CONFIG, en ? window.CONFIG_EN : {});
    return { P: P, CAT: en ? window.CATEGORIAS_EN : window.CATEGORIAS, STACK: STACK, RUTA: RUTA, CFG: CFG };
  }
  var D = content();

  /* ---------- Enlaces y correo ---------- */
  function renderLinks() {
    var CFG = D.CFG;
    var mailto = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(CFG.mailSubject) + '&body=' + encodeURIComponent(CFG.mailBody);
    $$('[data-link]').forEach(function (a) {
      var k = a.dataset.link;
      if (k === 'email') { a.href = mailto; a.textContent = CFG.email; return; }
      a.href = CFG[k];
      if (a.closest('.contact-list')) a.textContent = CFG[k].replace(/^https?:\/\/(www\.)?/, '');
    });
    $('#mailto').href = mailto;
  }
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Tema ---------- */
  var tbtn = $('.theme-toggle');
  function syncThemeLabel() {
    var dark = document.documentElement.dataset.theme === 'oscuro';
    tbtn.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    $('meta[name="theme-color"]').content = dark ? '#0f1415' : '#00876f';
  }
  tbtn.addEventListener('click', function () {
    var th = document.documentElement.dataset.theme === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.dataset.theme = th;
    localStorage.setItem('tema', th);
    syncThemeLabel();
  });

  /* ---------- Navegación ---------- */
  var navBtn = $('.nav-toggle'), menu = $('#menu');
  function syncNavLabel() { navBtn.setAttribute('aria-label', t(menu.classList.contains('open') ? 'nav.close' : 'nav.open')); }
  navBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    navBtn.setAttribute('aria-expanded', String(open));
    syncNavLabel();
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); navBtn.setAttribute('aria-expanded', 'false'); syncNavLabel(); }); });

  var topbar = $('.topbar');
  window.addEventListener('scroll', function () { topbar.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });

  if ('IntersectionObserver' in window) {
    var links = {};
    $$('#menu a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          $$('#menu a').forEach(function (a) { a.removeAttribute('aria-current'); });
          links[e.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Hero ---------- */
  window.CHARTS.heroSpark($('#hero-spark'));

  /* ---------- Tarjetas ---------- */
  var cards = $('#cards'), filter = 'todos';
  function renderCards() {
    var P = D.P, CAT = D.CAT;
    cards.innerHTML = P.map(function (p) {
      var badges = '';
      if (p.estrella) badges = '<span class="badge badge-star">' + t('badge.star') + '</span>';
      else if (p.publico) badges = '<span class="badge badge-public">' + t('badge.public') + '</span>';
      else if (p.enConstruccion) badges = '<span class="badge">' + t('badge.wip') + '</span>';
      return '<li class="card' + (p.estrella ? ' star' : '') + '" data-cats="' + p.cats.join(' ') + '">' +
        '<div class="card-top"><span class="card-num">' + p.num + ' / ' + String(P.length).padStart(2, '0') + '</span>' + badges + '</div>' +
        '<p class="card-cats">' + p.cats.map(function (c) { return CAT[c]; }).join(' · ') + '</p>' +
        '<h3><a href="#caso/' + p.id + '">' + esc(p.titulo) + '</a></h3>' +
        '<p>' + esc(p.resumen) + '</p>' +
        '<div class="card-mini">' + window.CHARTS.mini(p.mini) + '</div>' +
        '<ul class="tags" aria-label="' + t('card.tools') + '">' + p.tags.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<span class="card-cta" aria-hidden="true">' + t('card.cta') + '</span>' +
        '</li>';
    }).join('');
    applyFilter(false);
  }

  /* ---------- Filtro ---------- */
  var chips = $$('.chip');
  function renderChips() {
    chips.forEach(function (c) {
      var f = c.dataset.filter;
      $('.chip-l', c).textContent = f === 'todos' ? t('filter.all') : D.CAT[f];
      $('.count', c).textContent = f === 'todos' ? D.P.length : D.P.filter(function (p) { return p.cats.indexOf(f) >= 0; }).length;
    });
  }
  function applyFilter(announce) {
    var visible = 0;
    $$('.card', cards).forEach(function (card) {
      var show = filter === 'todos' || card.dataset.cats.split(' ').indexOf(filter) >= 0;
      card.hidden = !show; if (show) visible++;
    });
    if (announce) $('#filter-status').textContent = t('filter.status')(visible, filter === 'todos' ? '' : D.CAT[filter]);
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      filter = c.dataset.filter;
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      applyFilter(true);
    });
  });

  /* ---------- Caso de estudio (modal) ---------- */
  var dlg = $('#case'), body = $('#case-body'), lastFocus = null;

  function list(items) { return '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

  function renderCase(p) {
    var CAT = D.CAT, links = '';
    if (p.id === 'ecommerce-logs-ds') links = '<div class="links"><a class="btn btn-primary" href="' + D.CFG.colabUrl + '" target="_blank" rel="noopener">' + t('case.colab') + '</a></div>';

    body.innerHTML =
      '<div class="case-meta">' + p.cats.map(function (c) { return '<span class="badge">' + CAT[c] + '</span>'; }).join('') +
      (p.estrella ? '<span class="badge badge-star">' + t('badge.star') + '</span>' : '') +
      (p.publico ? '<span class="badge badge-public">' + t('badge.public') + '</span>' : '') +
      (p.enConstruccion ? '<span class="badge">' + t('badge.wip') + '</span>' : '') + '</div>' +
      '<p class="mono muted" style="margin:0">' + t('case.n') + ' ' + p.num + '</p>' +
      '<h2 id="case-title">' + esc(p.titulo) + '</h2>' +
      '<p class="case-lede">' + esc(p.resumen) + '</p>' +
      (p.confidencial ? '<p class="case-confid">' + t('case.confid') + '</p>' : '') +
      links +
      (p.decisionClave ? '<aside class="key-decision"><span class="mono">' + t('case.key') + '</span><p>' + esc(p.decisionClave) + '</p></aside>' : '') +
      '<div class="case-grid">' +
        '<section class="case-block"><h3>' + t('case.problem') + '</h3><p>' + esc(p.problema) + '</p></section>' +
        '<section class="case-block"><h3>' + t('case.context') + '</h3><p>' + esc(p.contexto) + '</p></section>' +
      '</div>' +
      '<section class="case-section"><h3>' + t('case.solution') + '</h3>' + list(p.solucion) + '<div id="arch-slot"></div></section>' +
      '<section class="case-section" id="viz-section" hidden><h3>' + t('case.viz') + '</h3><div id="viz-slot"></div></section>' +
      '<section class="case-section"><h3>' + t('case.tools') + '</h3><ul class="tags">' + p.herramientas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="case-section"><h3>' + t('case.decisions') + '</h3>' + p.decisiones.map(function (d) { return '<div class="decision"><strong>' + esc(d.t) + '</strong><span>' + esc(d.d) + '</span></div>'; }).join('') + '</section>' +
      '<section class="case-section"><h3>' + t('case.impact') + '</h3><ul class="impact">' + p.impacto.map(function (i) { return '<li><b>' + esc(i.b) + '</b>' + esc(i.d) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="case-section"><h3>' + t('case.learn') + '</h3>' + list(p.aprendizajes) + '</section>' +
      nav(p);

    $('#arch-slot', body).appendChild(window.CHARTS.arch(p.arquitectura, t(p.id === 'skill-mentor' ? 'arch.flow' : 'arch.arch')));
    var viz = window.CHARTS.build(p.chart);
    if (viz) { $('#viz-slot', body).appendChild(viz); $('#viz-section', body).hidden = false; }
  }

  function nav(p) {
    var P = D.P, i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    return '<nav class="links" aria-label="' + t('case.others') + '" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:1.25rem;margin-top:2rem">' +
      '<a class="btn" href="#caso/' + prev.id + '">← ' + esc(prev.num + ' ' + prev.titulo.split(':')[0]) + '</a>' +
      '<a class="btn" href="#caso/' + next.id + '">' + esc(next.num + ' ' + next.titulo.split(':')[0]) + ' →</a></nav>';
  }

  function currentCase() {
    var m = location.hash.match(/^#caso\/(.+)$/);
    return m ? D.P.find(function (x) { return x.id === m[1]; }) : null;
  }

  function openFromHash() {
    if (!/^#caso\//.test(location.hash)) { if (dlg.open) dlg.close(); return; }
    var p = currentCase();
    if (!p) return;
    if (!dlg.open) lastFocus = document.activeElement;
    renderCase(p);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    $('.case-close').focus();
    document.title = p.titulo + ' · Luis Lara';
  }

  function closeCase() {
    if (location.hash.indexOf('#caso/') === 0) history.pushState('', document.title, location.pathname + location.search + '#proyectos');
    if (dlg.open) dlg.close();
  }

  dlg.addEventListener('close', function () {
    window.CHARTS.untip();
    document.title = t('meta.title');
    if (location.hash.indexOf('#caso/') === 0) history.pushState('', document.title, location.pathname + location.search + '#proyectos');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });
  $('.case-close').addEventListener('click', closeCase);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeCase(); }); // clic en el fondo
  window.addEventListener('hashchange', openFromHash);

  /* ---------- Stack ---------- */
  function renderStack() {
    $('#stack-grid').innerHTML = D.STACK.map(function (g) {
      return '<section class="stack-group"><h3>' + esc(g.grupo) + '</h3><ul>' + g.items.map(function (it) {
        return '<li class="stack-item"><span>' + esc(it[0]) + '</span><span class="lvl">' + esc(it[1]) + '</span>' +
          '<span class="meter" role="img" aria-label="' + esc(it[0]) + ': ' + t('stack.level') + ' ' + esc(it[1]) + '"><span style="width:' + it[2] + '%"></span></span></li>';
      }).join('') + '</ul></section>';
    }).join('') + '<p class="stack-note">' + t('stack.note') + '</p>';
  }

  /* ---------- Ruta ---------- */
  function renderPath() {
    var R = D.RUTA, nowIdx = R.findIndex(function (r) { return r.now; });
    var tl = $('#timeline');
    tl.style.setProperty('--tl-progress', Math.round((nowIdx + 0.3) / (R.length - 0.6) * 100) + '%');
    tl.innerHTML = R.map(function (r) {
      return '<li class="tl-item' + (r.now ? ' now' : '') + (r.next ? ' next' : '') + '"' + (r.now ? ' aria-current="step"' : '') + '>' +
        '<span class="tl-when">' + esc(r.when) + (r.now ? ' · ' + t('path.now') : '') + '</span>' +
        '<h3>' + esc(r.titulo) + '</h3><p>' + esc(r.d) + '</p>' +
        '<ul class="tags tl-tags">' + r.tags.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></li>';
    }).join('');
  }

  /* ---------- Idioma ---------- */
  function renderAll() {
    D = content();
    window.applyStaticI18n();
    if (!dlg.open) document.title = t('meta.title');
    syncThemeLabel(); syncNavLabel();
    renderLinks(); renderChips(); renderCards(); renderStack(); renderPath();
    if (dlg.open) {
      var p = currentCase(), top = dlg.scrollTop;
      if (p) { renderCase(p); document.title = p.titulo + ' · Luis Lara'; dlg.scrollTop = top; }
    }
  }
  $('.lang-toggle').addEventListener('click', function () {
    window.LANG = window.LANG === 'es' ? 'en' : 'es';
    localStorage.setItem('idioma', window.LANG);
    window.CHARTS.untip();
    renderAll();
  });

  renderAll();
  openFromHash();
})();
