(function () {
  'use strict';
  var CFG = window.CONFIG, P = window.PROYECTOS, CAT = window.CATEGORIAS;
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Enlaces y correo ---------- */
  var mailto = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(CFG.mailSubject) + '&body=' + encodeURIComponent(CFG.mailBody);
  $$('[data-link]').forEach(function (a) {
    var k = a.dataset.link;
    if (k === 'email') { a.href = mailto; if (!a.textContent.trim()) a.textContent = CFG.email; return; }
    a.href = CFG[k];
    if (!a.textContent.trim()) a.textContent = CFG[k].replace(/^https?:\/\/(www\.)?/, '');
  });
  $('#mailto').href = mailto;
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Tema ---------- */
  var tbtn = $('.theme-toggle');
  function syncThemeLabel() {
    var dark = document.documentElement.dataset.theme === 'oscuro';
    tbtn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    $('meta[name="theme-color"]').content = dark ? '#0f1415' : '#00876f';
  }
  tbtn.addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.dataset.theme = t;
    localStorage.setItem('tema', t);
    syncThemeLabel();
  });
  syncThemeLabel();

  /* ---------- Navegación ---------- */
  var navBtn = $('.nav-toggle'), menu = $('#menu');
  navBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    navBtn.setAttribute('aria-expanded', String(open));
    navBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); navBtn.setAttribute('aria-expanded', 'false'); }); });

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
  var cards = $('#cards');
  cards.innerHTML = P.map(function (p) {
    var badges = '';
    if (p.estrella) badges = '<span class="badge badge-star">Proyecto estrella</span>';
    else if (p.publico) badges = '<span class="badge badge-public">Público</span>';
    else if (p.enConstruccion) badges = '<span class="badge">En construcción</span>';
    return '<li class="card' + (p.estrella ? ' star' : '') + '" data-cats="' + p.cats.join(' ') + '">' +
      '<div class="card-top"><span class="card-num">' + p.num + ' / ' + String(P.length).padStart(2, '0') + '</span>' + badges + '</div>' +
      '<p class="card-cats">' + p.cats.map(function (c) { return CAT[c]; }).join(' · ') + '</p>' +
      '<h3><a href="#caso/' + p.id + '">' + esc(p.titulo) + '</a></h3>' +
      '<p>' + esc(p.resumen) + '</p>' +
      '<div class="card-mini">' + window.CHARTS.mini(p.mini) + '</div>' +
      '<ul class="tags" aria-label="Herramientas">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<span class="card-cta" aria-hidden="true">Ver caso de estudio →</span>' +
      '</li>';
  }).join('');

  /* ---------- Filtro ---------- */
  var chips = $$('.chip');
  chips.forEach(function (c) {
    var f = c.dataset.filter;
    var n = f === 'todos' ? P.length : P.filter(function (p) { return p.cats.indexOf(f) >= 0; }).length;
    $('.count', c).textContent = n;
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      var visible = 0;
      $$('.card', cards).forEach(function (card) {
        var show = f === 'todos' || card.dataset.cats.split(' ').indexOf(f) >= 0;
        card.hidden = !show; if (show) visible++;
      });
      $('#filter-status').textContent = visible + ' proyectos de ' + (f === 'todos' ? 'todas las categorías' : CAT[f]);
    });
  });

  /* ---------- Caso de estudio (modal) ---------- */
  var dlg = $('#case'), body = $('#case-body'), lastFocus = null;

  function list(items) { return '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

  function renderCase(p) {
    var links = '';
    if (p.id === 'ecommerce-logs-ds') links = '<div class="links"><a class="btn btn-primary" href="' + CFG.colabUrl + '" target="_blank" rel="noopener">Abrir notebook en Colab</a></div>';

    body.innerHTML =
      '<div class="case-meta">' + p.cats.map(function (c) { return '<span class="badge">' + CAT[c] + '</span>'; }).join('') +
      (p.estrella ? '<span class="badge badge-star">Proyecto estrella</span>' : '') +
      (p.publico ? '<span class="badge badge-public">Público</span>' : '') +
      (p.enConstruccion ? '<span class="badge">En construcción</span>' : '') + '</div>' +
      '<p class="mono muted" style="margin:0">Caso ' + p.num + '</p>' +
      '<h2 id="case-title">' + esc(p.titulo) + '</h2>' +
      '<p class="case-lede">' + esc(p.resumen) + '</p>' +
      (p.confidencial ? '<p class="case-confid">Proyecto empresarial anonimizado. Las cifras y gráficos usan datos sintéticos que reproducen la forma del problema; no muestran clientes, valores ni campos reales.</p>' : '') +
      links +
      (p.decisionClave ? '<aside class="key-decision"><span class="mono">Decisión de criterio técnico</span><p>' + esc(p.decisionClave) + '</p></aside>' : '') +
      '<div class="case-grid">' +
        '<section class="case-block"><h3>Problema</h3><p>' + esc(p.problema) + '</p></section>' +
        '<section class="case-block"><h3>Contexto</h3><p>' + esc(p.contexto) + '</p></section>' +
      '</div>' +
      '<section class="case-section"><h3>Solución y arquitectura</h3>' + list(p.solucion) + '<div id="arch-slot"></div></section>' +
      '<section class="case-section" id="viz-section" hidden><h3>Visual interactivo</h3><div id="viz-slot"></div></section>' +
      '<section class="case-section"><h3>Herramientas</h3><ul class="tags">' + p.herramientas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="case-section"><h3>Decisiones técnicas clave</h3>' + p.decisiones.map(function (d) { return '<div class="decision"><strong>' + esc(d.t) + '</strong><span>' + esc(d.d) + '</span></div>'; }).join('') + '</section>' +
      '<section class="case-section"><h3>Resultado e impacto</h3><ul class="impact">' + p.impacto.map(function (i) { return '<li><b>' + esc(i.b) + '</b>' + esc(i.d) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="case-section"><h3>Aprendizajes</h3>' + list(p.aprendizajes) + '</section>' +
      nav(p);

    $('#arch-slot', body).appendChild(window.CHARTS.arch(p.arquitectura, p.id === 'skill-mentor' ? 'Flujo de trabajo' : 'Arquitectura'));
    var viz = window.CHARTS.build(p.chart);
    if (viz) { $('#viz-slot', body).appendChild(viz); $('#viz-section', body).hidden = false; }
  }

  function nav(p) {
    var i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    return '<nav class="links" aria-label="Otros casos" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:1.25rem;margin-top:2rem">' +
      '<a class="btn" href="#caso/' + prev.id + '">← ' + esc(prev.num + ' ' + prev.titulo.split(':')[0]) + '</a>' +
      '<a class="btn" href="#caso/' + next.id + '">' + esc(next.num + ' ' + next.titulo.split(':')[0]) + ' →</a></nav>';
  }

  function openFromHash() {
    var m = location.hash.match(/^#caso\/(.+)$/);
    if (!m) { if (dlg.open) dlg.close(); return; }
    var p = P.find(function (x) { return x.id === m[1]; });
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
    document.title = 'Luis Lara · Datos, ingeniería e IA';
    if (location.hash.indexOf('#caso/') === 0) history.pushState('', document.title, location.pathname + location.search + '#proyectos');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });
  $('.case-close').addEventListener('click', closeCase);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeCase(); }); // clic en el fondo
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* ---------- Stack ---------- */
  $('#stack-grid').innerHTML = window.STACK.map(function (g) {
    return '<section class="stack-group"><h3>' + esc(g.grupo) + '</h3><ul>' + g.items.map(function (it) {
      return '<li class="stack-item"><span>' + esc(it[0]) + '</span><span class="lvl">' + esc(it[1]) + '</span>' +
        '<span class="meter" role="img" aria-label="' + esc(it[0]) + ': nivel ' + esc(it[1]) + '"><span style="width:' + it[2] + '%"></span></span></li>';
    }).join('') + '</ul></section>';
  }).join('') + '<p class="stack-note">Niveles autoevaluados según uso en proyectos reales.</p>';

  /* ---------- Ruta ---------- */
  var R = window.RUTA, nowIdx = R.findIndex(function (r) { return r.now; });
  var tl = $('#timeline');
  tl.style.setProperty('--tl-progress', Math.round((nowIdx + 0.3) / (R.length - 0.6) * 100) + '%');
  tl.innerHTML = R.map(function (r) {
    return '<li class="tl-item' + (r.now ? ' now' : '') + (r.next ? ' next' : '') + '"' + (r.now ? ' aria-current="step"' : '') + '>' +
      '<span class="tl-when">' + esc(r.when) + (r.now ? ' · en curso' : '') + '</span>' +
      '<h3>' + esc(r.titulo) + '</h3><p>' + esc(r.d) + '</p>' +
      '<ul class="tags tl-tags">' + r.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></li>';
  }).join('');
})();
