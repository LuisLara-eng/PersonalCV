/* =========================================================
   Gráficos SVG propios, sin dependencias.
   Todos los datos de los proyectos 1–7 son SINTÉTICOS.
   ========================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var C = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];

  // Proyecto 8: reemplaza con tus métricas reales del notebook.
  var DS_RESULTADOS = {
    ilustrativo: true,
    modelos: [
      { nombre: 'Árbol de decisión', accuracy: 0.86, f1: 0.84 },
      { nombre: 'Random Forest', accuracy: 0.92, f1: 0.91 }
    ],
    segmentos: ['Exploradores', 'Compradores decididos', 'Rebote rápido', 'Leales móviles']
  };

  /* ---------- utilidades ---------- */
  function s(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function fmt(n, d) { return n.toLocaleString('es-CO', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function pct(n, d) { return fmt(n, d == null ? 0 : d) + ' %'; }

  /* Tooltip compartido */
  var tt;
  function tip(html, ev) {
    tt = tt || document.getElementById('tooltip');
    tt.innerHTML = html; tt.hidden = false;
    var x = ev.clientX, y = ev.clientY;
    if (ev.type === 'focus' || x == null) { var r = ev.target.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
    var w = tt.offsetWidth, hh = tt.offsetHeight;
    var left = Math.min(window.innerWidth - w - 8, Math.max(8, x + 14));
    var top = y - hh - 12 < 8 ? y + 16 : y - hh - 12;
    tt.style.left = left + 'px'; tt.style.top = top + 'px';
  }
  function untip() { if (tt) tt.hidden = true; }
  function bindTip(node, fn) {
    node.addEventListener('pointermove', function (e) { tip(fn(), e); });
    node.addEventListener('pointerleave', untip);
    node.addEventListener('focus', function (e) { tip(fn(), e); });
    node.addEventListener('blur', untip);
  }
  function sw(color, cls) { return '<i class="' + (cls || '') + '" style="background:' + color + '"></i>'; }

  function shell(title, sub, note) {
    var box = h('figure', { class: 'viz' });
    box.style.margin = '1rem 0';
    var head = h('div', { class: 'viz-head' });
    var t = h('div', {}, '<p class="viz-title">' + title + '</p>' + (sub ? '<p class="viz-sub">' + sub + '</p>' : ''));
    var ctr = h('div', { class: 'viz-controls' });
    head.appendChild(t); head.appendChild(ctr); box.appendChild(head);
    var plot = h('div', { class: 'viz-plot' }); box.appendChild(plot);
    var foot = h('div', {}); box.appendChild(foot);
    if (note) box.appendChild(h('p', { class: 'viz-note' }, note));
    return { box: box, ctr: ctr, plot: plot, foot: foot };
  }
  function seg(options, active, onChange, label) {
    var g = h('div', { class: 'seg', role: 'group', 'aria-label': label });
    options.forEach(function (o) {
      var b = h('button', { type: 'button', 'aria-pressed': String(o.v === active) }, o.l);
      b.addEventListener('click', function () {
        g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); onChange(o.v);
      });
      g.appendChild(b);
    });
    return g;
  }
  function legend(items) {
    return h('ul', { class: 'legend' }, items.map(function (it) {
      return '<li>' + sw(it.c, it.cls) + it.l + '</li>';
    }).join(''));
  }
  function table(caption, head, rows) {
    var d = h('details');
    d.innerHTML = '<summary>Ver datos en tabla</summary><div class="table-scroll"><table><caption class="sr-only">' + caption + '</caption><thead><tr>' +
      head.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
    return d;
  }
  // Barra horizontal con extremo de datos redondeado (4px) y base recta.
  function hbarPath(x, y, w, hgt) {
    var r = Math.min(4, w / 2, hgt / 2);
    if (w <= 0) return '';
    return 'M' + x + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) +
      'V' + (y + hgt - r) + 'Q' + (x + w) + ',' + (y + hgt) + ' ' + (x + w - r) + ',' + (y + hgt) + 'H' + x + 'Z';
  }
  function vbarPath(x, base, w, hgt) {
    var r = Math.min(4, w / 2, hgt / 2), y = base - hgt;
    if (hgt <= 0) return '';
    return 'M' + x + ',' + base + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) +
      'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + base + 'Z';
  }

  /* =========================================================
     Diagrama de arquitectura
     ========================================================= */
  function arch(cols, title) {
    var W = 900, nodeW = 150, nodeH = 52, gapY = 18, top = 34;
    var maxRows = Math.max.apply(null, cols.map(function (c) { return c.nodes.length; }));
    var H = top + maxRows * nodeH + (maxRows - 1) * gapY + 16;
    var step = cols.length > 1 ? (W - nodeW) / (cols.length - 1) : 0;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Diagrama de arquitectura: ' + cols.map(function (c) { return c.lane + ' (' + c.nodes.map(function (n) { return n.t; }).join(', ') + ')'; }).join(' → ') });
    var defs = s('defs', {}, svg);
    var mk = s('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    s('path', { d: 'M0,0 L10,5 L0,10 z', class: 'ah' }, mk);

    var pos = cols.map(function (c, ci) {
      var colH = c.nodes.length * nodeH + (c.nodes.length - 1) * gapY;
      var y0 = top + (H - top - 16 - colH) / 2;
      var x = ci * step;
      s('text', { x: x + nodeW / 2, y: 14, 'text-anchor': 'middle', class: 'lane', text: c.lane }, svg);
      return c.nodes.map(function (n, ri) { return { x: x, y: y0 + ri * (nodeH + gapY), n: n }; });
    });
    var edges = s('g', {}, svg);
    for (var i = 0; i < pos.length - 1; i++) {
      pos[i].forEach(function (a) {
        pos[i + 1].forEach(function (b) {
          var x1 = a.x + nodeW, y1 = a.y + nodeH / 2, x2 = b.x - 2, y2 = b.y + nodeH / 2, mx = (x1 + x2) / 2;
          var dashed = a.n.k === 'sec' || b.n.k === 'sec';
          s('path', { d: 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2, class: 'edge' + (dashed ? '' : ' anim'), 'marker-end': 'url(#ah)', style: dashed ? 'stroke-dasharray:2 4' : '' }, edges);
        });
      });
    }
    pos.forEach(function (col) {
      col.forEach(function (p) {
        var g = s('g', { class: 'node k-' + p.n.k, transform: 'translate(' + p.x + ',' + p.y + ')' }, svg);
        s('rect', { width: nodeW, height: nodeH, rx: 10 }, g);
        s('text', { x: 12, y: 22, class: 't', text: p.n.t }, g);
        s('text', { x: 12, y: 39, class: 's', text: p.n.s }, g);
      });
    });
    var wrap = h('figure', { class: 'arch' });
    wrap.style.margin = '1rem 0';
    wrap.appendChild(svg);
    var cap = h('figcaption', { class: 'viz-note' }, (title || 'Arquitectura') + ' · <span style="color:var(--c3)">■</span> fuente · <span style="color:var(--brand)">■</span> proceso · <span style="color:var(--c4)">■</span> almacenamiento · <span style="color:var(--accent)">┅</span> seguridad/soporte');
    wrap.appendChild(cap);
    return wrap;
  }

  /* =========================================================
     Mini gráficos para tarjetas (decorativos, aria-hidden)
     ========================================================= */
  function mini(type) {
    var r = rng(type.length * 97), out = '';
    var W = 300, H = 46;
    if (type === 'funnel' || type === 'steps') {
      var vals = type === 'funnel' ? [100, 55, 26, 16] : [100, 86, 72, 61, 48, 41, 37];
      var bw = W / vals.length - 6;
      vals.forEach(function (v, i) { out += '<path style="fill:var(--c1);opacity:' + (1 - i * 0.08) + '" d="' + vbarPath(i * (bw + 6), H, bw, v / 100 * (H - 4)) + '"/>'; });
    } else if (type === 'heat') {
      for (var y = 0; y < 4; y++) for (var x = 0; x < 16; x++) {
        var v = Math.max(0, 1 - x * 0.07 - y * 0.08 + r() * 0.2);
        out += '<rect x="' + x * 19 + '" y="' + y * 11.5 + '" width="17" height="9.5" rx="2" style="fill:var(--s' + Math.min(5, Math.round(v * 5)) + ')"/>';
      }
    } else if (type === 'health') {
      out += '<rect x="0" y="0" width="70" height="46" style="fill:var(--critical);opacity:.1"/><rect x="70" y="0" width="60" height="46" style="fill:var(--warning);opacity:.12"/>';
      var cv = [];
      for (var q = 0; q <= 300; q += 6) cv.push(q + ',' + (44 - 38 * Math.exp(-0.5 * Math.pow((q - 200) / 45, 2))).toFixed(1));
      out += '<polyline fill="none" style="stroke:var(--c1)" stroke-width="2" points="' + cv.join(' ') + '"/>';
      [[40, 'var(--critical)'], [105, 'var(--warning)'], [190, 'var(--good)'], [230, 'var(--good)']].forEach(function (p) { out += '<circle cx="' + p[0] + '" cy="38" r="5" style="fill:' + p[1] + ';stroke:var(--surface)" stroke-width="2"/>'; });
    } else if (type === 'bench') {
      [62, 71, 80, 88, 93].forEach(function (v, i) { out += '<path style="fill:var(--c' + (i === 4 ? 1 : 3) + ')" d="' + hbarPath(0, i * 9.4, v / 100 * W, 6) + '"/>'; });
    } else if (type === 'pipe') {
      ['KV', 'POST', 'poll', 'poll', 'poll', 'GET', 'bronze'].forEach(function (l, i) {
        out += '<rect x="' + i * 43 + '" y="12" width="38" height="22" rx="5" style="fill:' + (l === 'poll' ? 'var(--surface-2)' : 'var(--brand-soft)') + ';stroke:var(--c1)"/>';
        out += '<text x="' + (i * 43 + 19) + '" y="27" text-anchor="middle" style="font:500 9px var(--font-mono);fill:var(--ink-2)">' + l + '</text>';
      });
    } else if (type === 'radar') {
      [[70, 82], [55, 74], [80, 60], [45, 66]].forEach(function (p, i) {
        out += '<path style="fill:var(--c1)" d="' + hbarPath(0, i * 11.5, p[0] / 100 * W, 4) + '"/>';
        out += '<path style="fill:var(--c3)" d="' + hbarPath(0, i * 11.5 + 5, p[1] / 100 * W, 4) + '"/>';
      });
    } else if (type === 'scatter') {
      var cs = [[60, 30], [150, 14], [230, 34], [270, 12]];
      cs.forEach(function (c, k) { for (var j = 0; j < 14; j++) out += '<circle cx="' + (c[0] + (r() - .5) * 50).toFixed(1) + '" cy="' + (c[1] + (r() - .5) * 18).toFixed(1) + '" r="3" style="fill:var(--c' + (k + 1) + ')"/>'; });
    } else if (type === 'loop') {
      ['Plantear', 'Especificar', 'Avanzar', 'Concluir'].forEach(function (l, i) {
        out += '<rect x="' + i * 76 + '" y="10" width="68" height="26" rx="13" style="fill:' + (i === 1 ? 'var(--brand-soft)' : 'var(--surface-2)') + ';stroke:var(--c1)"/>';
        out += '<text x="' + (i * 76 + 34) + '" y="27" text-anchor="middle" style="font:500 9.5px var(--font-body);fill:var(--ink-2)">' + l + '</text>';
      });
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + out + '</svg>';
  }

  function heroSpark(svg) {
    var vals = [12, 14, 13, 18, 22, 21, 27, 31, 30, 38, 44, 43, 50, 57, 61];
    var W = 300, H = 64, px = W / (vals.length - 1), max = 64;
    var p = vals.map(function (v, i) { return [i * px, H - 4 - v / max * (H - 10)]; });
    var d = 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('L');
    s('path', { d: d + 'L' + W + ',' + H + 'L0,' + H + 'Z', style: 'fill:var(--brand-soft)' }, svg);
    s('path', { d: d, style: 'fill:none;stroke:var(--c1);stroke-width:2;stroke-linejoin:round' }, svg);
    [[4, 'análisis'], [9, 'ingeniería'], [14, 'IA']].forEach(function (m) {
      var q = p[m[0]];
      s('circle', { cx: q[0], cy: q[1], r: 4.5, style: 'fill:' + (m[0] === 14 ? 'var(--accent)' : 'var(--c1)') + ';stroke:var(--surface);stroke-width:2' }, svg);
    });
  }

  /* =========================================================
     1 · Funnel de atribución por campaña
     ========================================================= */
  function funnel() {
    var camps = [
      { id: 'mig', l: 'Migración', v: [100, 48, 19, 12] },
      { id: 'cert', l: 'Certificado', v: [100, 63, 35, 27] },
      { id: 'b2', l: 'B2Link', v: [100, 41, 15, 9] },
      { id: 'sin', l: 'Sin campaña', v: [100, null, null, 4] }
    ];
    var stages = ['Clientes impactados', 'Aperturas', 'Clics', 'Ingreso al portal nuevo'];
    var sh = shell('Funnel de atribución al portal nuevo', 'Índice: clientes impactados = 100 · datos sintéticos', 'Cada campaña conserva su color al cambiar la vista.');
    var mode = 'mig';
    sh.ctr.appendChild(seg(camps.map(function (c) { return { v: c.id, l: c.l }; }).concat([{ v: 'cmp', l: 'Comparar' }]), mode, function (v) { mode = v; draw(); }, 'Tipo de campaña'));
    function draw() {
      sh.plot.innerHTML = ''; sh.foot.innerHTML = '';
      var W = 640, labW = 170, barMax = W - labW - 70;
      if (mode !== 'cmp') {
        var ci = camps.findIndex(function (c) { return c.id === mode; }), c = camps[ci];
        var H = stages.length * 52 + 6, svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Funnel de la campaña ' + c.l }, sh.plot);
        stages.forEach(function (st, i) {
          var y = i * 52 + 6, v = c.v[i];
          s('text', { x: 0, y: y + 21, class: 'lbl', text: st }, svg);
          if (v == null) { s('text', { x: labW, y: y + 21, text: 'no aplica (sin pieza de campaña)' }, svg); return; }
          var p = s('path', { d: hbarPath(labW, y + 6, Math.max(3, v / 100 * barMax), 22), class: 'mark', style: 'fill:' + C[ci], tabindex: 0 }, svg);
          s('text', { x: labW + v / 100 * barMax + 8, y: y + 22, class: 'val', text: fmt(v) }, svg);
          var prev = null; for (var k = i - 1; k >= 0; k--) if (c.v[k] != null) { prev = c.v[k]; break; }
          if (prev && i > 0) s('text', { x: labW, y: y + 44, text: '↳ ' + pct(v / prev * 100) + ' del paso anterior' }, svg);
          bindTip(p, function () { return '<b>' + c.l + ' · ' + st + '</b><br>Índice ' + fmt(v) + (prev ? '<br>Conversión del paso: ' + pct(v / prev * 100) : ''); });
        });
        s('line', { x1: labW, x2: labW, y1: 0, y2: H, class: 'baseline' }, svg);
      } else {
        var H2 = camps.length * 40 + 10, svg2 = s('svg', { viewBox: '0 0 ' + W + ' ' + H2, role: 'img', 'aria-label': 'Comparación de ingreso al portal nuevo por campaña' }, sh.plot);
        var mx = 30;
        camps.forEach(function (c, i) {
          var y = i * 40 + 6, v = c.v[3];
          s('text', { x: 0, y: y + 18, class: 'lbl', text: c.l }, svg2);
          var p = s('path', { d: hbarPath(labW, y + 4, v / mx * barMax, 22), class: 'mark', style: 'fill:' + C[i], tabindex: 0 }, svg2);
          s('text', { x: labW + v / mx * barMax + 8, y: y + 20, class: 'val', text: pct(v) }, svg2);
          bindTip(p, function () { return '<b>' + c.l + '</b><br>' + pct(v) + ' de los impactados ingresó al portal nuevo'; });
        });
        s('line', { x1: labW, x2: labW, y1: 0, y2: H2, class: 'baseline' }, svg2);
        sh.foot.appendChild(h('p', { class: 'viz-note' }, 'Tasa de ingreso = ingresos / clientes impactados.'));
      }
      sh.foot.appendChild(legend(camps.map(function (c, i) { return { c: C[i], l: c.l }; })));
      sh.foot.appendChild(table('Funnel por campaña (índice)', ['Campaña'].concat(stages), camps.map(function (c) { return [c.l].concat(c.v.map(function (v) { return v == null ? '—' : fmt(v); })); })));
    }
    draw();
    return sh.box;
  }

  /* =========================================================
     2 · Cohortes semanales (heatmap secuencial)
     ========================================================= */
  function cohort() {
    var sh = shell('Retención por cohorte semanal de primer uso', '% de la cohorte activa en cada semana posterior · datos sintéticos');
    var rol = 'ag';
    sh.ctr.appendChild(seg([{ v: 'ag', l: 'Agentes' }, { v: 'fp', l: 'FPs' }], rol, function (v) { rol = v; draw(); }, 'Rol'));
    function data(seed, base) {
      var r = rng(seed), rows = [];
      for (var c = 0; c < 8; c++) {
        var row = [];
        for (var w = 0; w < 8 - c; w++) row.push(w === 0 ? 100 : Math.max(8, Math.round(base * Math.pow(0.86, w - 1) + (r() - .5) * 8 + c * 1.5)));
        rows.push(row);
      }
      return rows;
    }
    function bin(v) { return v >= 90 ? 5 : v >= 65 ? 4 : v >= 50 ? 3 : v >= 35 ? 2 : v >= 20 ? 1 : 0; }
    function draw() {
      sh.plot.innerHTML = ''; sh.foot.innerHTML = '';
      var rows = rol === 'ag' ? data(7, 62) : data(31, 48);
      var cw = 62, ch = 30, lx = 92, ty = 22, W = lx + 8 * cw, H = ty + 8 * ch + 4;
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Mapa de calor de retención por cohorte semanal' }, sh.plot);
      for (var w = 0; w < 8; w++) s('text', { x: lx + w * cw + cw / 2, y: 13, 'text-anchor': 'middle', text: 'S+' + w }, svg);
      rows.forEach(function (row, c) {
        s('text', { x: 0, y: ty + c * ch + 19, class: 'lbl', text: 'Cohorte S' + (c + 1) }, svg);
        row.forEach(function (v, w) {
          var b = bin(v);
          var cell = s('rect', { x: lx + w * cw + 1, y: ty + c * ch + 1, width: cw - 2, height: ch - 2, rx: 4, style: 'fill:var(--s' + b + ')', tabindex: 0, class: 'mark' }, svg);
          if (w > 0 && (w === row.length - 1 || w === 1)) s('text', { x: lx + w * cw + cw / 2, y: ty + c * ch + 19, 'text-anchor': 'middle', style: 'fill:' + (b >= 3 ? 'var(--on-strong)' : 'var(--ink)') + ';font-size:10.5px;font-weight:600;pointer-events:none', text: v + '%' }, svg);
          bindTip(cell, function () { return '<b>Cohorte S' + (c + 1) + ' · semana +' + w + '</b><br>' + pct(v) + ' sigue activa'; });
        });
      });
      sh.foot.appendChild(h('ul', { class: 'legend' }, ['< 20', '20–35', '35–50', '50–65', '65–90', '≥ 90'].map(function (l, i) { return '<li>' + sw('var(--s' + i + ')') + l + ' %</li>'; }).join('')));
      sh.foot.appendChild(table('Retención por cohorte', ['Cohorte'].concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (w) { return 'S+' + w; })),
        rows.map(function (r, c) { return ['S' + (c + 1)].concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (w) { return r[w] != null ? r[w] + '%' : '—'; })); })));
    }
    draw();
    var kp = h('p', { class: 'viz-note' }, 'Constancia = activo en 3 de las últimas 4 semanas. Una cohorte que cae por debajo de 35 % en S+3 dispara seguimiento comercial.');
    sh.box.appendChild(kp);
    return sh.box;
  }

  /* =========================================================
     3 · Retiros: paso máximo alcanzado + desenlace
     ========================================================= */
  function steps() {
    var st = [['Inicio del intento', 100], ['Autenticado', 88], ['Monto definido', 74], ['PIN validado', 63], ['Cuenta / cheque inscrito', 49], ['Confirmación', 44], ['Retiro exitoso', 40]];
    var sh = shell('Paso máximo alcanzado en el flujo de retiros', 'Índice: intentos = 100 · datos sintéticos');
    var W = 660, H = 230, base = 180, bw = 70, gap = (W - st.length * bw) / (st.length - 1);
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Barras del paso máximo alcanzado en el flujo de retiros' }, sh.plot);
    [0, 50, 100].forEach(function (g) { var y = base - g / 100 * 150; s('line', { x1: 0, x2: W, y1: y, y2: y, class: 'gridline' }, svg); });
    var worst = 0, wi = 0;
    st.forEach(function (d, i) { if (i && st[i - 1][1] - d[1] > worst) { worst = st[i - 1][1] - d[1]; wi = i; } });
    st.forEach(function (d, i) {
      var x = i * (bw + gap), hh = d[1] / 100 * 150;
      var p = s('path', { d: vbarPath(x, base, bw, hh), class: 'mark', style: 'fill:' + (i === wi ? 'var(--c2)' : 'var(--c1)'), tabindex: 0 }, svg);
      s('text', { x: x + bw / 2, y: base - hh - 6, 'text-anchor': 'middle', class: 'val', text: d[1] }, svg);
      var words = d[0].split(' ');
      var l1 = words.slice(0, Math.ceil(words.length / 2)).join(' '), l2 = words.slice(Math.ceil(words.length / 2)).join(' ');
      s('text', { x: x + bw / 2, y: base + 16, 'text-anchor': 'middle', class: 'lbl', text: l1 }, svg);
      if (l2) s('text', { x: x + bw / 2, y: base + 30, 'text-anchor': 'middle', class: 'lbl', text: l2 }, svg);
      bindTip(p, function () { return '<b>' + d[0] + '</b><br>Índice ' + d[1] + (i ? '<br>Caída vs. paso anterior: −' + (st[i - 1][1] - d[1]) : ''); });
    });
    s('line', { x1: 0, x2: W, y1: base, y2: base, class: 'baseline' }, svg);
    sh.foot.appendChild(legend([{ c: 'var(--c1)', l: 'Paso' }, { c: 'var(--c2)', l: 'Mayor caída: ' + st[wi][0] + ' (−' + worst + ')' }]));

    // Desenlace de los intentos (100 % apilado)
    var out = [['Éxito', 40], ['Abandono silencioso', 33], ['Salida explícita', 15], ['Fallo técnico', 12]];
    var W2 = 660, sv2 = s('svg', { viewBox: '0 0 ' + W2 + ' 58', role: 'img', 'aria-label': 'Desenlace de los intentos de retiro' });
    var x = 0;
    out.forEach(function (o, i) {
      var w = o[1] / 100 * W2 - 2;
      var r = s('rect', { x: x, y: 4, width: w, height: 26, rx: i === 0 || i === out.length - 1 ? 4 : 0, style: 'fill:' + C[i], class: 'mark', tabindex: 0 }, sv2);
      s('text', { x: x + 6, y: 48, class: 'lbl', text: o[0] + ' ' + o[1] + '%' }, sv2);
      bindTip(r, function () { return '<b>' + o[0] + '</b><br>' + pct(o[1]) + ' de los intentos'; });
      x += w + 2;
    });
    var t2 = h('p', { class: 'viz-title' }, 'Desenlace de cada intento');
    t2.style.marginTop = '1rem';
    sh.foot.appendChild(t2); sh.foot.appendChild(sv2);
    sh.foot.appendChild(table('Flujo de retiros', ['Paso', 'Índice'], st.concat(out.map(function (o) { return ['Desenlace · ' + o[0], o[1] + '%']; }))));
    return sh.box;
  }

  /* =========================================================
     4 · Salud del portal: umbrales por distribución normal (estrella)
     ========================================================= */
  function health() {
    var mods = ['Consulta de saldos', 'Certificados', 'Extractos', 'Aportes voluntarios', 'Retiros de cesantías', 'Actualización de datos',
      'Cambio de clave', 'Simulador de pensión', 'Beneficiarios', 'Traslados', 'Notificaciones', 'PQR'];
    var r = rng(91);
    function nrm() { return (r() + r() + r() - 1.5) / 1.5; } // aprox. normal(0, ~0.33·2)
    var base = mods.map(function () { return { e: 94 + r() * 4, f: 72 + r() * 20 }; });
    var hist = [];
    for (var d = 0; d < 60; d++) base.forEach(function (b) { hist.push({ e: Math.min(100, b.e + nrm() * 3.5), f: Math.max(0, Math.min(100, b.f + nrm() * 14)) }); });
    var shocks = { 1: [0, -40], 4: [-9, -12], 9: [-1.5, -12] };
    var hoy = base.map(function (b, i) { var sk = shocks[i] || [nrm() * 1.5, nrm() * 8]; return { m: mods[i], e: Math.min(100, b.e + sk[0]), f: Math.max(0, Math.min(100, b.f + sk[1])) }; });
    var w = 0.6;
    function eN(e) { return Math.max(0, Math.min(100, (e - 80) / 20 * 100)); }
    function score(o) { return w * eN(o.e) + (1 - w) * o.f; }
    var ST = [
      { id: 'ok', l: 'Saludable', c: 'var(--good)', ic: '✓' },
      { id: 'obs', l: 'En observación', c: 'var(--warning)', ic: '!' },
      { id: 'risk', l: 'En riesgo · alerta', c: 'var(--critical)', ic: '✕' }
    ];

    var sh = shell('Distribución del puntaje de salud y umbrales de riesgo',
      'Puntaje = w · eficacia + (1 − w) · eficiencia en tiempo (ambas normalizadas 0–100) · 60 días × 12 módulos · datos sintéticos',
      'Los topes salen de la distribución: μ − 1σ separa lo saludable de lo que hay que observar; μ − 2σ marca el riesgo y dispara la alerta.');
    var rg = h('label', { class: 'range' }, 'Peso eficacia w = <b>0.60</b> <input type="range" min="0.3" max="0.8" step="0.05" value="0.6" aria-label="Peso de la eficacia en el puntaje">');
    rg.querySelector('input').addEventListener('input', function (e) { w = +e.target.value; rg.querySelector('b').textContent = w.toFixed(2); draw(); });
    sh.ctr.appendChild(rg);
    var sh2 = shell('Estado de los módulos hoy', 'Cada punto es el puntaje del día del módulo frente a los umbrales');
    var status = h('p', { class: 'viz-sub', 'aria-live': 'polite' });
    sh2.box.insertBefore(status, sh2.plot);

    function draw() {
      sh.plot.innerHTML = ''; sh.foot.innerHTML = ''; sh2.plot.innerHTML = ''; sh2.foot.innerHTML = '';
      var sc = hist.map(score), n = sc.length;
      var mu = sc.reduce(function (a, b) { return a + b; }, 0) / n;
      var sd = Math.sqrt(sc.reduce(function (a, b) { return a + (b - mu) * (b - mu); }, 0) / n);
      var t1 = mu - sd, t2 = mu - 2 * sd;
      var lo = Math.floor(Math.min(mu - 3.5 * sd, Math.min.apply(null, hoy.map(score))) / 5) * 5, hi = 100;

      // Histograma + curva normal
      var W = 700, H = 280, L = 34, R = 10, T = 56, B = 28, bw = 2.5;
      var X = function (v) { return L + (v - lo) / (hi - lo) * (W - L - R); };
      var bins = []; for (var b = lo; b < hi; b += bw) bins.push({ a: b, n: 0 });
      sc.forEach(function (v) { var i = Math.min(bins.length - 1, Math.floor((v - lo) / bw)); if (i >= 0) bins[i].n++; });
      var pdf = function (x) { return Math.exp(-0.5 * Math.pow((x - mu) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI)); };
      var maxN = Math.max(Math.max.apply(null, bins.map(function (x) { return x.n; })), pdf(mu) * n * bw) * 1.08;
      var Y = function (c) { return H - B - c / maxN * (H - T - B); };
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Histograma del puntaje de salud con curva normal ajustada y umbrales en μ menos 1 sigma y μ menos 2 sigma' }, sh.plot);
      s('rect', { x: L, y: T, width: X(t2) - L, height: H - T - B, style: 'fill:var(--critical);opacity:.08' }, svg);
      s('rect', { x: X(t2), y: T, width: X(t1) - X(t2), height: H - T - B, style: 'fill:var(--warning);opacity:.1' }, svg);
      bins.forEach(function (bn) {
        if (!bn.n) return;
        var x = X(bn.a) + 1, wd = X(bn.a + bw) - X(bn.a) - 2;
        var p = s('path', { d: vbarPath(x, H - B, wd, (H - B) - Y(bn.n)), class: 'mark', style: 'fill:var(--s2)' }, svg);
        bindTip(p, function () { return '<b>Puntaje ' + fmt(bn.a, 1) + '–' + fmt(bn.a + bw, 1) + '</b><br>' + bn.n + ' módulo-día'; });
      });
      var curve = []; for (var x = lo; x <= hi; x += 0.5) curve.push(X(x) + ',' + Y(pdf(x) * n * bw));
      s('path', { d: 'M' + curve.join('L'), style: 'fill:none;stroke:var(--c1);stroke-width:2' }, svg);
      [[t2, 'μ − 2σ', 'var(--critical)', 12], [t1, 'μ − 1σ', 'var(--warning)', 28], [mu, 'μ', 'var(--ink-2)', 44]].forEach(function (t) {
        s('line', { x1: X(t[0]), x2: X(t[0]), y1: t[3] + 4, y2: H - B, style: 'stroke:' + t[2] + ';stroke-width:1.5;stroke-dasharray:4 3' }, svg);
        s('text', { x: X(t[0]) + 6, y: t[3] + 4, class: 'val', text: t[1] + ' = ' + fmt(t[0], 1) }, svg);
      });
      for (var g = lo; g <= hi; g += 10) s('text', { x: X(g), y: H - 9, 'text-anchor': 'middle', text: g }, svg);
      s('line', { x1: L, x2: W - R, y1: H - B, y2: H - B, class: 'baseline' }, svg);
      sh.foot.appendChild(h('ul', { class: 'legend' }, '<li>' + sw('var(--s2)') + 'Frecuencia histórica</li><li>' + sw('var(--c1)', 'line') + 'Normal ajustada</li>' +
        '<li>' + sw('var(--warning)', 'status') + 'Zona de observación</li><li>' + sw('var(--critical)', 'status') + 'Zona de riesgo</li>'));
      sh.foot.appendChild(table('Parámetros de la distribución', ['Parámetro', 'Valor'], [['Peso eficacia (w)', w.toFixed(2)], ['Media μ', fmt(mu, 1)], ['Desviación σ', fmt(sd, 1)], ['Tope observación (μ − 1σ)', fmt(t1, 1)], ['Tope riesgo (μ − 2σ)', fmt(t2, 1)]]));

      // Dot plot de módulos hoy
      var rows = hoy.map(function (o) { var v = score(o); return { o: o, v: v, z: (v - mu) / sd, st: v < t2 ? 2 : v < t1 ? 1 : 0 }; })
        .sort(function (a, b) { return a.v - b.v; });
      var W2 = 700, lab = 170, Rr = 160, rowH = 26, H2 = rows.length * rowH + 30;
      var X2 = function (v) { return lab + (v - lo) / (hi - lo) * (W2 - lab - Rr); };
      var sv = s('svg', { viewBox: '0 0 ' + W2 + ' ' + H2, role: 'img', 'aria-label': 'Puntaje de salud de cada módulo hoy frente a los umbrales' }, sh2.plot);
      s('rect', { x: X2(lo), y: 0, width: X2(t2) - X2(lo), height: rows.length * rowH, style: 'fill:var(--critical);opacity:.08' }, sv);
      s('rect', { x: X2(t2), y: 0, width: X2(t1) - X2(t2), height: rows.length * rowH, style: 'fill:var(--warning);opacity:.1' }, sv);
      [t1, t2].forEach(function (t, i) { s('line', { x1: X2(t), x2: X2(t), y1: 0, y2: rows.length * rowH, style: 'stroke:' + (i ? 'var(--critical)' : 'var(--warning)') + ';stroke-dasharray:4 3' }, sv); });
      for (var gg = lo; gg <= hi; gg += 10) s('text', { x: X2(gg), y: H2 - 8, 'text-anchor': 'middle', text: gg }, sv);
      var counts = [0, 0, 0];
      rows.forEach(function (rw, i) {
        var y = i * rowH + rowH / 2, st = ST[rw.st]; counts[rw.st]++;
        s('line', { x1: X2(lo), x2: W2 - Rr, y1: y, y2: y, class: 'gridline' }, sv);
        s('text', { x: 0, y: y + 4, class: 'lbl', text: rw.o.m }, sv);
        var c = s('circle', { cx: X2(rw.v), cy: y, r: 7, style: 'fill:' + st.c + ';stroke:var(--surface);stroke-width:2', class: 'mark', tabindex: 0 }, sv);
        s('text', { x: X2(rw.v), y: y + 3.5, 'text-anchor': 'middle', style: 'fill:var(--on-strong);font-size:9px;font-weight:700;pointer-events:none', text: st.ic }, sv);
        s('text', { x: W2 - Rr + 12, y: y + 4, class: rw.st ? 'val' : 'lbl', text: fmt(rw.v, 1) + ' · ' + st.l.split(' ·')[0] }, sv);
        var causa = rw.st ? (eN(rw.o.e) < 60 && rw.o.f < t1 ? 'eficacia y tiempo' : eN(rw.o.e) < 60 ? 'eficacia' : 'tiempo') : '';
        bindTip(c, function () {
          return '<b>' + rw.o.m + '</b> · ' + st.l +
            '<div class="tt-row"><span>Eficacia</span><b>' + pct(rw.o.e, 1) + '</b></div>' +
            '<div class="tt-row"><span>Eficiencia en tiempo</span><b>' + fmt(rw.o.f, 0) + '/100</b></div>' +
            '<div class="tt-row"><span>Puntaje (z)</span><b>' + fmt(rw.v, 1) + ' (' + (rw.z >= 0 ? '+' : '') + fmt(rw.z, 2) + 'σ)</b></div>' +
            (causa ? '<div>Origen probable: ' + causa + '</div>' : '');
        });
      });
      status.innerHTML = '<span style="color:var(--critical);font-weight:600">✕ ' + counts[2] + ' en riesgo</span> · <span style="color:var(--warning);font-weight:600">! ' + counts[1] + ' en observación</span> · ' + counts[0] + ' saludables';
      sh2.foot.appendChild(h('ul', { class: 'legend' }, ST.map(function (t) { return '<li>' + sw(t.c, 'status') + t.ic + ' ' + t.l + '</li>'; }).join('')));
      sh2.foot.appendChild(table('Estado por módulo', ['Módulo', 'Eficacia', 'Eficiencia', 'Puntaje', 'z', 'Estado'],
        rows.map(function (rw) { return [rw.o.m, pct(rw.o.e, 1), fmt(rw.o.f, 0), fmt(rw.v, 1), fmt(rw.z, 2), ST[rw.st].l]; })));
    }
    draw();
    var frag = h('div'); frag.appendChild(sh.box); frag.appendChild(sh2.box);
    return frag;
  }

  /* =========================================================
     5 · Benchmark del agente
     ========================================================= */
  function bench() {
    var tipos = ['Conteos', 'Valores / montos', 'Tasas de éxito / error', 'Por canal', 'Combinadas'];
    var series = [
      { l: 'v2 · con extracción y herramientas', v: [97, 93, 91, 95, 84] },
      { l: 'v1 · prompt base', v: [88, 58, 72, 80, 49] }
    ];
    var sh = shell('Exactitud por tipo de pregunta', '% de respuestas correctas en el benchmark · datos sintéticos');
    var W = 660, lab = 170, mxw = W - lab - 50, rowH = 52;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + (tipos.length * rowH + 22), role: 'img', 'aria-label': 'Barras agrupadas de exactitud por tipo de pregunta para dos versiones del agente' }, sh.plot);
    [0, 25, 50, 75, 100].forEach(function (g) { var x = lab + g / 100 * mxw; s('line', { x1: x, x2: x, y1: 0, y2: tipos.length * rowH, class: 'gridline' }, svg); s('text', { x: x, y: tipos.length * rowH + 16, 'text-anchor': 'middle', text: g + '%' }, svg); });
    tipos.forEach(function (t, i) {
      var y = i * rowH + 6;
      s('text', { x: 0, y: y + 24, class: 'lbl', text: t }, svg);
      series.forEach(function (se, j) {
        var v = se.v[i], yy = y + j * 20;
        var b = s('path', { d: hbarPath(lab, yy + 2, v / 100 * mxw, 16), style: 'fill:' + C[j], class: 'mark', tabindex: 0 }, svg);
        s('text', { x: lab + v / 100 * mxw + 6, y: yy + 14, class: j ? 'lbl' : 'val', text: v + '%' }, svg);
        bindTip(b, function () { return '<b>' + t + '</b><div class="tt-row"><span>' + sw(C[0]) + 'v2</span><b>' + series[0].v[i] + '%</b></div><div class="tt-row"><span>' + sw(C[1]) + 'v1</span><b>' + series[1].v[i] + '%</b></div>'; });
      });
    });
    s('line', { x1: lab, x2: lab, y1: 0, y2: tipos.length * rowH, class: 'baseline' }, svg);
    sh.foot.appendChild(legend(series.map(function (se, j) { return { c: C[j], l: se.l }; })));
    sh.foot.appendChild(table('Benchmark', ['Tipo de pregunta'].concat(series.map(function (x) { return x.l; })), tipos.map(function (t, i) { return [t, series[0].v[i] + '%', series[1].v[i] + '%']; })));
    var q = h('div', { class: 'viz' });
    q.innerHTML = '<p class="viz-title">Ejemplo de caso del benchmark</p><pre class="mono" style="white-space:pre-wrap;margin:.5rem 0 0;color:var(--ink-2)">{\n  "pregunta": "¿Cuál fue la tasa de error de aportes únicos por canal la semana pasada?",\n  "tipo": "tasas_por_canal",\n  "herramienta_esperada": "tasa_resultado(canal, semana)",\n  "criterio": "coincide con la consulta de referencia ± 0,1 pp"\n}</pre>';
    var f = h('div'); f.appendChild(sh.box); f.appendChild(q);
    return f;
  }

  /* =========================================================
     6 · Ejecución del pipeline (Gantt)
     ========================================================= */
  function polling() {
    var tipos = [{ l: 'Seguridad', c: C[1] }, { l: 'Llamada API', c: C[0] }, { l: 'Polling', c: C[2] }, { l: 'Carga', c: C[3] }];
    var acts = [
      ['Leer token · Key Vault', 0, 2, 0],
      ['POST · crear exportación', 2, 3, 1],
      ['GET progreso · 1 (18 %)', 5, 2, 2], ['Esperar 20 s', 7, 20, -1],
      ['GET progreso · 2 (64 %)', 27, 2, 2], ['Esperar 20 s', 29, 20, -1],
      ['GET progreso · 3 (100 %) → fileId', 49, 2, 2],
      ['GET archivo por fileId', 51, 9, 1],
      ['Copiar a bronze (parquet)', 60, 14, 3]
    ];
    var sh = shell('Una ejecución diaria del pipeline', 'Segundos desde el inicio · ejecución ilustrativa', 'El ciclo Until termina cuando percentComplete = 100 o al superar el tiempo máximo.');
    var W = 700, lab = 230, rowH = 24, total = 76, sc = (W - lab - 20) / total;
    var H = acts.length * rowH + 24;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Diagrama de Gantt de una ejecución del pipeline' }, sh.plot);
    [0, 20, 40, 60].forEach(function (g) { var x = lab + g * sc; s('line', { x1: x, x2: x, y1: 0, y2: acts.length * rowH, class: 'gridline' }, svg); s('text', { x: x, y: H - 6, 'text-anchor': 'middle', text: g + ' s' }, svg); });
    acts.forEach(function (a, i) {
      var y = i * rowH;
      s('text', { x: 0, y: y + 16, class: 'lbl', text: a[0], style: a[3] < 0 ? 'fill:var(--muted)' : '' }, svg);
      if (a[3] < 0) { s('line', { x1: lab + a[1] * sc, x2: lab + (a[1] + a[2]) * sc, y1: y + 12, y2: y + 12, style: 'stroke:var(--axis);stroke-dasharray:3 3' }, svg); return; }
      var b = s('rect', { x: lab + a[1] * sc, y: y + 4, width: Math.max(6, a[2] * sc), height: 16, rx: 4, style: 'fill:' + tipos[a[3]].c, class: 'mark', tabindex: 0 }, svg);
      bindTip(b, function () { return '<b>' + a[0] + '</b><br>' + tipos[a[3]].l + ' · ' + a[2] + ' s (desde el s ' + a[1] + ')'; });
    });
    sh.foot.appendChild(legend(tipos.map(function (t) { return { c: t.c, l: t.l }; })));
    sh.foot.appendChild(table('Actividades del pipeline', ['Actividad', 'Inicio (s)', 'Duración (s)'], acts.map(function (a) { return [a[0], a[1], a[2]]; })));
    return sh.box;
  }

  /* =========================================================
     7 · Radar digital (indicadores por canal + respuesta de la API)
     ========================================================= */
  function radar() {
    var ind = ['Usuarios activos', 'Éxito de inicio de sesión', 'Transacciones completadas', 'Recurrencia', 'Adopción de módulos'];
    var canales = [{ id: 'portal', l: 'Portal web', v: [78, 91, 72, 64, 58] }, { id: 'app', l: 'App móvil', v: [85, 94, 66, 71, 49] }];
    var sel = 'portal';
    var sh = shell('Indicadores por canal', 'Índice 0–100 · datos sintéticos', 'Seleccionar un canal resalta su serie y actualiza la respuesta de ejemplo de la API.');
    sh.ctr.appendChild(seg(canales.map(function (c) { return { v: c.id, l: c.l }; }), sel, function (v) { sel = v; draw(); }, 'Canal'));
    var api = h('pre', { class: 'mono' });
    api.style.cssText = 'white-space:pre;overflow-x:auto;margin:.75rem 0 0;padding:.8rem 1rem;border-radius:10px;background:var(--bg);border:1px solid var(--line);color:var(--ink-2)';
    function draw() {
      sh.plot.innerHTML = ''; sh.foot.innerHTML = '';
      var W = 660, lab = 190, mxw = W - lab - 50, rowH = 46;
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + (ind.length * rowH + 4), role: 'img', 'aria-label': 'Indicadores por canal' }, sh.plot);
      var box = sh.box; box.classList.add('dim');
      ind.forEach(function (t, i) {
        var y = i * rowH + 4;
        s('text', { x: 0, y: y + 22, class: 'lbl', text: t }, svg);
        canales.forEach(function (c, j) {
          var v = c.v[i], yy = y + j * 18;
          var b = s('path', { d: hbarPath(lab, yy + 2, v / 100 * mxw, 14), style: 'fill:' + C[j * 2], class: 'mark' + (c.id === sel ? ' on' : ''), tabindex: 0 }, svg);
          s('text', { x: lab + v / 100 * mxw + 6, y: yy + 13, class: c.id === sel ? 'val' : 'lbl', text: v }, svg);
          bindTip(b, function () { return '<b>' + t + '</b><br>' + c.l + ': ' + v; });
        });
      });
      s('line', { x1: lab, x2: lab, y1: 0, y2: ind.length * rowH, class: 'baseline' }, svg);
      sh.foot.appendChild(legend(canales.map(function (c, j) { return { c: C[j * 2], l: c.l }; })));
      var c = canales.find(function (x) { return x.id === sel; });
      var body = { canal: sel, periodo: '2026-11', indicadores: {} };
      ind.forEach(function (t, i) { body.indicadores[t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ /g, '_')] = c.v[i]; });
      api.textContent = 'GET /api/v1/radar?canal=' + sel + '&periodo=2026-11\n\n' + JSON.stringify(body, null, 2);
      sh.foot.appendChild(api);
      sh.foot.appendChild(table('Indicadores por canal', ['Indicador'].concat(canales.map(function (x) { return x.l; })), ind.map(function (t, i) { return [t, canales[0].v[i], canales[1].v[i]]; })));
    }
    draw();
    return sh.box;
  }

  /* =========================================================
     8 · KMeans + comparación de modelos
     ========================================================= */
  function kmeans() {
    var R = DS_RESULTADOS, r = rng(2024);
    var centers = [[18, 9], [9, 4], [2, 1.5], [12, 13]];
    var pts = [];
    centers.forEach(function (c, k) { for (var i = 0; i < 40; i++) pts.push({ x: Math.max(0.3, c[0] + (r() - .5) * 7), y: Math.max(0.5, c[1] + (r() - .5) * 5), k: k }); });
    var note = R.ilustrativo ? 'Gráfica ilustrativa: reemplázala con los resultados de tu notebook (constante DS_RESULTADOS en js/charts.js).' : 'Resultados del notebook público.';
    var sh = shell('Segmentos de visitantes (KMeans, k = 4)', 'Duración de la sesión vs. páginas vistas', note);
    var W = 640, H = 300, L = 40, B = 34, T = 10, Rr = 10, mx = 26, my = 18;
    var X = function (x) { return L + x / mx * (W - L - Rr); }, Y = function (y) { return T + (1 - y / my) * (H - T - B); };
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Dispersión de visitantes coloreada por segmento' }, sh.plot);
    [0, 5, 10, 15].forEach(function (g) { s('line', { x1: L, x2: W - Rr, y1: Y(g), y2: Y(g), class: 'gridline' }, svg); s('text', { x: L - 6, y: Y(g) + 4, 'text-anchor': 'end', text: g }, svg); });
    [0, 5, 10, 15, 20, 25].forEach(function (g) { s('text', { x: X(g), y: H - 14, 'text-anchor': 'middle', text: g + ' min' }, svg); });
    s('text', { x: W - Rr, y: H - 1, 'text-anchor': 'end', text: 'duración de la sesión →' }, svg);
    s('text', { x: L, y: T + 2, text: '↑ páginas vistas', style: 'dominant-baseline:hanging', transform: 'translate(4,0)' }, svg);
    pts.forEach(function (p) {
      var c = s('circle', { cx: X(p.x), cy: Y(p.y), r: 5, style: 'fill:' + C[p.k] + ';stroke:var(--surface);stroke-width:1.5', class: 'mark' }, svg);
      bindTip(c, function () { return '<b>' + R.segmentos[p.k] + '</b><br>' + fmt(p.x, 1) + ' min · ' + fmt(p.y, 0) + ' páginas'; });
    });
    centers.forEach(function (c, k) {
      s('path', { d: 'M' + (X(c[0]) - 6) + ',' + Y(c[1]) + 'h12M' + X(c[0]) + ',' + (Y(c[1]) - 6) + 'v12', style: 'stroke:var(--ink);stroke-width:2.5' }, svg);
    });
    sh.foot.appendChild(legend(R.segmentos.map(function (l, k) { return { c: C[k], l: l, cls: 'status' }; }).concat([{ c: 'var(--ink)', l: '+ centroide' }])));

    var sh2 = shell('Comparación de clasificadores del segmento', 'Mismo split train/test · ' + (R.ilustrativo ? 'valores ilustrativos' : 'resultados reales'));
    var mets = ['accuracy', 'f1'];
    var W2 = 640, lab = 150, mxw = W2 - lab - 60, rowH = 50;
    var sv2 = s('svg', { viewBox: '0 0 ' + W2 + ' ' + (R.modelos.length * rowH + 4), role: 'img', 'aria-label': 'Métricas por modelo' }, sh2.plot);
    R.modelos.forEach(function (m, i) {
      var y = i * rowH + 4;
      s('text', { x: 0, y: y + 22, class: 'lbl', text: m.nombre }, sv2);
      mets.forEach(function (k, j) {
        var v = m[k], yy = y + j * 18;
        var b = s('path', { d: hbarPath(lab, yy + 2, v * mxw, 14), style: 'fill:' + C[j], class: 'mark', tabindex: 0 }, sv2);
        s('text', { x: lab + v * mxw + 6, y: yy + 13, class: 'val', text: v.toFixed(2) }, sv2);
        bindTip(b, function () { return '<b>' + m.nombre + '</b><br>' + k.toUpperCase() + ': ' + v.toFixed(2); });
      });
    });
    sh2.foot.appendChild(legend([{ c: C[0], l: 'Accuracy' }, { c: C[1], l: 'F1 (macro)' }]));
    sh2.foot.appendChild(table('Métricas por modelo', ['Modelo', 'Accuracy', 'F1'], R.modelos.map(function (m) { return [m.nombre, m.accuracy.toFixed(2), m.f1.toFixed(2)]; })));
    var f = h('div'); f.appendChild(sh.box); f.appendChild(sh2.box);
    return f;
  }

  window.CHARTS = {
    arch: arch, mini: mini, heroSpark: heroSpark,
    build: function (type) {
      var map = { funnel: funnel, cohort: cohort, steps: steps, health: health, bench: bench, polling: polling, radar: radar, kmeans: kmeans };
      return map[type] ? map[type]() : null;
    },
    untip: untip
  };
})();
