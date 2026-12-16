/*
 * ==============================================================
 *  Frasco lavador de polietileno ★ el mejor frasco lavador
 *  Biblioteca de materiales de laboratorio de SimulaCiencia
 * ==============================================================
 *  Origen: práctica «Preparar una disolución» v2 (repo simulacion-practica-disolucion, PR #1 en borrador, rama claude/project-thread-4l3aic, commit 8556b69 «Material más realista», js/practica.js)
 *  Llamada: LAB.frascoLavadorDisolucion(svgOGrupo, opciones)
 *
 *  Frasco lavador de 500 mL con más volumen que el de Densidad: agua con nivel
 *  variable y superficie, sombras laterales, reflejos, etiqueta curvada «AGUA
 *  destilada», tapón azul estriado y tubo de salida. 118 × 312 px.
 *  (x, y): centro de la base. La punta del tubo queda en (x − 86, y − 292).
 *  Opciones: agua (mL dentro, 0-500; 310), escala, textos ({AGUA, destilada}: los
 *  textos de la etiqueta van fijos en español; cámbialos con «textos» si se necesita).
 *
 *  Escala del banco: 2 px = 1 mm (vista frontal ortográfica, luz desde
 *  arriba a la izquierda). «escala» multiplica todo el dibujo.
 *  El dibujo es una copia literal del código de la práctica: no se ha
 *  retocado. Solo cambia el envoltorio (opciones en vez del estado de
 *  la práctica). Cada llamada crea sus propios degradados con un
 *  prefijo único, así que se pueden dibujar varios en el mismo SVG.
 *  Devuelve el <g> creado (se puede mover con transform o borrar).
 * ==============================================================
 */
(function () {
  'use strict';
  var LAB = window.LAB = window.LAB || {};
  LAB._n = LAB._n || 0;
  var NS = 'http://www.w3.org/2000/svg', FAM = 'system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif';
  var P = '', RAIZ = null, DEFS = null, MAPA = {};
  // el(): como en las prácticas, pero pone el prefijo de esta llamada a los id y a los url(#…)
  function el(t, a, p) {
    var e = document.createElementNS(NS, t);
    for (var k in a) {
      var v = a[k];
      if (typeof v === 'string' && v.indexOf('url(#') >= 0) v = v.replace(/url\(#/g, 'url(#' + P);
      if (k === 'id') v = P + v;
      e.setAttribute(k, v);
    }
    if (p) p.appendChild(e);
    return e;
  }
  function txt(p, x, y, s, a) { var t = el('text', Object.assign({ x: x, y: y, 'font-family': FAM }, a || {}), p); t.textContent = s; return t; }
  function vaciar(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  function $(s) { return RAIZ.querySelector(s.charAt(0) === '#' ? '#' + P + s.slice(1) : s); }
  function html(s) {
    var tmp = document.createElementNS(NS, 'svg'); tmp.innerHTML = s;
    tmp.querySelectorAll('[id]').forEach(function (n) { n.setAttribute('id', P + n.getAttribute('id')); });
    tmp.querySelectorAll('*').forEach(function (n) { ['fill', 'stroke', 'filter', 'clip-path'].forEach(function (at) { var v = n.getAttribute(at); if (v && v.indexOf('url(#') >= 0) n.setAttribute(at, v.replace(/url\(#/g, 'url(#' + P)); }); });
    while (tmp.firstChild) DEFS.appendChild(tmp.firstChild);
  }
  // «defs» y «dyn» de las prácticas apuntan a los <defs> de esta llamada
  var defs = { set innerHTML(s) { html(s); }, querySelector: function (s) { return $(s); }, appendChild: function (n) { return DEFS.appendChild(n); } };
  var dyn = defs;
  function fuera() { return document.createElementNS(NS, 'g'); }   // capa que no se ve (partes que no son de este material)
  var i18n = {
    lang: 'es',
    t: function (s, p) { s = MAPA[s] != null ? MAPA[s] : s; return p ? s.replace(/\{(\w+)\}/g, function (_, k) { return p[k]; }) : s; },
    num: function (n, d) { return n.toFixed(d).replace('.', ','); }
  };
  var _t = function (s, p) { return i18n.t(s, p); };
  function abrir(padre, o, ox, oy) {
    P = 'lab' + (++LAB._n) + '-'; MAPA = (o && o.textos) || {};
    var s = o.escala || 1, x = o.x || 0, y = o.y || 0;
    RAIZ = el('g', { 'class': 'material-lab', transform: 'translate(' + x + ' ' + y + ') scale(' + s + ') translate(' + (-ox) + ' ' + (-oy) + ')' }, padre);
    DEFS = el('defs', {}, RAIZ);
    return RAIZ;
  }
  function recortar(g, w, h) { var cp = el('clipPath', { id: 'cRecorte' }, DEFS); el('rect', { x: 0, y: 0, width: w, height: h }, cp); return el('g', { 'clip-path': 'url(#cRecorte)' }, g); }
  function quitarFoco(g) { g.querySelectorAll('.foco').forEach(function (n) { n.remove(); }); g.querySelectorAll('[tabindex]').forEach(function (n) { n.removeAttribute('tabindex'); n.removeAttribute('role'); }); }


  // ---------- Constantes y datos de la práctica ----------
  var W = 946, H = 692, APOYO = 552, CANTO = APOYO + 12, K = 2;
  var FR = 98, BX0 = 196, BW = 340, BCX = BX0 + BW / 2, BTOP = APOYO - 112, PX = 612, VX = 752, LX = 878;
  var VR = 50, VH = 140, VTOP = APOYO - VH;
  var ZOOM = 5, DIST_OJO = 500;            // el ojo está a 25 cm del matraz
  var RISE = 3, LAM = 6;                   // menisco: subida de 1,5 mm en la pared
  var ESC = { x: 741, y: 84, w: 164, h: 12 }, EMBX = 823, EMBY = 152, TAPX = 808, PIPX = 690;   // repisa de embudos y sitios de reposo
  var JM = APOYO - 176, YSOL = APOYO - 82;  // boca del frasco y nivel de los cristales dentro
  var GOTA = 0.05, PELICULA = 1.2;         // mL por gota; mL que quedan mojando el vaso al verter
  var MATRACES = {                         // medidas reales en px (2 px/mm)
    50: { h: 280, rb: 50, hb: 134, rin: 11, rout: 14, tol: 0.06 },
    100: { h: 340, rb: 62, hb: 166, rin: 13, rout: 16, tol: 0.10 },
    250: { h: 440, rb: 80, hb: 214, rin: 15, rout: 18, tol: 0.15 }
  };

  function coma(v, d) { return v.toFixed(d).replace('.', ',').replace('-', '−'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function alfa(c) { return clamp(.08 + c * 15, 0, .86); }
  // Geometría del matraz: forma del boceto y tabla volumen → altura (integrando r² del bulbo)
  function geometria(V) {
    var m = MATRACES[V], g = { V: V, rin: m.rin, rout: m.rout, rb: m.rb, hb: m.hb, tol: m.tol };
    g.yTop = APOYO - m.h; g.yc = APOYO - m.hb; g.yAforo = Math.round(g.yc - 0.46 * (g.yc - g.yTop));
    var rmm = m.rin / K; g.ppm = K * 1000 / (Math.PI * rmm * rmm);      // px de cuello por mL
    g.cuello = (g.yc - g.yAforo) / g.ppm;                                  // mL de cuello bajo el aforo
    // lado izquierdo del bulbo: dos cúbicas (de arriba abajo), en coordenadas relativas a PX
    var c1 = [[-m.rout, g.yc], [-m.rout, g.yc + .205 * m.hb], [-m.rb, g.yc + .30 * m.hb], [-m.rb, g.yc + .60 * m.hb]];
    var c2 = [[-m.rb, g.yc + .60 * m.hb], [-m.rb, APOYO - .13 * m.hb], [-.71 * m.rb, APOYO], [-.48 * m.rb, APOYO]];
    function bez(c, t) { var u = 1 - t; return [u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0], u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1]]; }
    var pts = [], i;
    for (i = 0; i <= 40; i++) pts.push(bez(c1, i / 40));
    for (i = 1; i <= 40; i++) pts.push(bez(c2, i / 40));
    function radio(y) { for (var j = 1; j < pts.length; j++) if (pts[j][1] >= y) { var a = pts[j - 1], b = pts[j], f = (y - a[1]) / ((b[1] - a[1]) || 1); return Math.max(2, -(a[0] + (b[0] - a[0]) * f) - 3); } return 2; }
    var fondo = APOYO - 5, tabla = [[fondo, 0]], acc = 0;
    for (var y = fondo - 1; y >= g.yc; y--) { var r = radio(y + .5); acc += r * r; tabla.push([y, acc]); }
    var Vb = V - g.cuello; tabla.forEach(function (q) { q[1] = q[1] / acc * Vb; });
    g.tabla = tabla; g.Vmax = V + (g.yAforo - (g.yTop + 8)) / g.ppm;
    g.nivel = function (vol) {
      if (vol >= Vb) return g.yAforo - (vol - V) * g.ppm;
      for (var j = 1; j < tabla.length; j++) if (tabla[j][1] >= vol) { var a = tabla[j - 1], b = tabla[j]; return a[0] + (b[0] - a[0]) * (vol - a[1]) / ((b[1] - a[1]) || 1); }
      return g.yc;
    };
    g.forma = function (o) {
      var rc = m.rout - o, rb = m.rb - o, yb = APOYO - o * 1.6, L = PX, yc = g.yc, hb = m.hb;
      return 'M' + (L - rc) + ' ' + g.yTop + ' L' + (L - rc) + ' ' + yc + ' C' + (L - rc) + ' ' + (yc + .205 * hb) + ' ' + (L - rb) + ' ' + (yc + .30 * hb) + ' ' + (L - rb) + ' ' + (yc + .60 * hb) +
        ' C' + (L - rb) + ' ' + (APOYO - .13 * hb) + ' ' + (L - .71 * rb) + ' ' + yb + ' ' + (L - .48 * rb) + ' ' + yb + ' L' + (L + .48 * rb) + ' ' + yb +
        ' C' + (L + .71 * rb) + ' ' + yb + ' ' + (L + rb) + ' ' + (APOYO - .13 * hb) + ' ' + (L + rb) + ' ' + (yc + .60 * hb) +
        ' C' + (L + rb) + ' ' + (yc + .30 * hb) + ' ' + (L + rc) + ' ' + (yc + .205 * hb) + ' ' + (L + rc) + ' ' + yc + ' L' + (L + rc) + ' ' + g.yTop + ' Z';
    };
    return g;
  }
  function nivelMat() { return MZ.nivel(lab.mat.vol); }
  var REACTIVO = { formula: 'CuSO₄·5H₂O', Mtxt: '249,69 g/mol' };
  var lab = {}, MZ = geometria(100), drag = null, cu = null, st = { nivel: 'libre', enc: '1' }, movil = { matches: false };
  function bach() { return false; }
  function lectura() { return lab.lectura || 0; }
  function etiquetada() { return false; }


  // ---------- Degradados, filtros y recortes (los de la práctica) ----------
  function instalarDefs() {
  function grad(id, horizontal, stops, donde) {
    var g = el('linearGradient', horizontal ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, donde || defs);
    stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, g); });
    return g;
  }
  grad('gPared', false, [[0, '#f2f5f7'], [.7, '#e5ebef'], [1, '#d7dfe5']]);
  var gl = el('radialGradient', { id: 'gLuz', cx: .55, cy: -.2, r: .9 }, defs); el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': .95 }, gl); el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, gl);
  grad('gEnc', false, [[0, '#eef1f3'], [1, '#cdd5db']]);
  grad('gCanto', false, [[0, '#6a7783'], [.2, '#56636e'], [1, '#434f59']]);
  grad('gMueble', false, [[0, '#d6dde2'], [1, '#c6ced5']]);
  grad('gCarc', false, [[0, '#ffffff'], [.1, '#f3f6f8'], [.2, '#e6ebef'], [.24, '#f4f6f8'], [.7, '#e0e6ea'], [1, '#b4bec7']]);
  grad('gCarcLat', true, [[0, '#8e9aa4', .35], [.06, '#8e9aa4', 0], [.94, '#6f7c87', 0], [1, '#6f7c87', .4]]);
  grad('gPanel', false, [[0, '#3b4651'], [1, '#252d35']]);
  grad('gLCD', false, [[0, '#d6dfd1'], [1, '#bcc8b7']]);
  grad('gAcero', true, [[0, '#9eaab4'], [.18, '#e9eef1'], [.34, '#fbfcfd'], [.6, '#cfd7dd'], [.85, '#e3e8ec'], [1, '#96a2ad']]);
  grad('gAceroV', false, [[0, '#fff', .7], [.4, '#fff', 0], [1, '#4b5964', .35]]);
  grad('gTecla', false, [[0, '#fbfcfd'], [1, '#d5dce2']]);
  grad('gVidrio', true, [[0, '#48657a', .7], [.05, '#8fa9ba', .4], [.11, '#fff', .1], [.17, '#fff', .7], [.23, '#fff', .08], [.78, '#eaf2f7', .05], [.88, '#fff', .3], [.93, '#93abbb', .35], [1, '#405d72', .75]]);
  grad('gPE', true, [[0, '#b9c5ce'], [.12, '#eef2f5'], [.26, '#ffffff'], [.62, '#eaeff3'], [.88, '#d3dbe2'], [1, '#a9b6c0']]);
  grad('gTapon', true, [[0, '#1c5a94'], [.3, '#3f8fd0'], [.6, '#2a74b5'], [1, '#174d80']]);
  grad('gTopacio', true, [[0, '#2a1203'], [.06, '#5f2f0c'], [.2, '#a25a1e'], [.33, '#c47c32'], [.5, '#a05819'], [.82, '#6f3810'], [.95, '#4a2408'], [1, '#241003']]);
  grad('gTapaN', true, [[0, '#07090b'], [.16, '#2c353c'], [.3, '#56626b'], [.44, '#262e34'], [.85, '#10151a'], [1, '#050607']]);
  grad('gSomV', false, [[0, '#000', .34], [.14, '#000', 0], [.82, '#000', 0], [1, '#000', .34]]);
  grad('gCurva', true, [[0, '#1d2a35', .2], [.14, '#1d2a35', 0], [.24, '#fff', .35], [.36, '#fff', 0], [.8, '#1d2a35', 0], [1, '#1d2a35', .22]]);
  grad('gBulbo', true, [[0, '#2f4f65', .5], [.06, '#6a8ba0', .24], [.2, '#fff', 0], [.8, '#fff', 0], [.93, '#6a8ba0', .22], [1, '#2f4f65', .52]]);
  grad('gLiqH', true, [[0, '#0d3f73', .34], [.14, '#0d3f73', .05], [.5, '#fff', .07], [.86, '#0d3f73', .05], [1, '#0d3f73', .36]]);
  grad('gAgua', true, [[0, '#2f76b4', .46], [.16, '#5fa6de', .22], [.5, '#8cc4ee', .16], [.86, '#4f96d2', .24], [1, '#2a6aa5', .5]]);
  grad('gHaya', false, [[0, '#e9cfa3'], [.5, '#d9b481'], [1, '#bf9560']]);
  grad('gEsp', false, [[0, '#f7fafb'], [.45, '#c3ccd3'], [1, '#7d8a95']]);
  grad('gGoma', true, [[0, '#8f2a2a'], [.35, '#d05a50'], [1, '#7c2323']]);
  function filtro(id, attrs, hijos) { var f = el('filter', Object.assign({ id: id }, attrs), defs); hijos.forEach(function (h) { el(h[0], h[1], f); }); }
  filtro('fS', { x: '-50%', y: '-400%', width: '200%', height: '900%' }, [['feGaussianBlur', { stdDeviation: 6 }]]);
  filtro('fMuro', { x: '-30%', y: '-30%', width: '170%', height: '170%' }, [['feGaussianBlur', { stdDeviation: 11 }]]);
  filtro('fS2', { x: '-50%', y: '-400%', width: '200%', height: '900%' }, [['feGaussianBlur', { stdDeviation: 1.6 }]]);
  filtro('fHoja', { x: '-10%', y: '-10%', width: '125%', height: '125%' }, [['feDropShadow', { dx: 1, dy: 3, stdDeviation: 3, 'flood-color': '#1b2f40', 'flood-opacity': .18 }]]);
  filtro('fLupa', { x: '-20%', y: '-20%', width: '140%', height: '145%' }, [['feDropShadow', { dx: 0, dy: 4, stdDeviation: 7, 'flood-color': '#1b2f40', 'flood-opacity': .25 }]]);


  }


  // ---------- Código de dibujo copiado de la práctica ----------

  function sombra(p, cx, w, op) {
    el('ellipse', { cx: cx, cy: APOYO + 6, rx: w / 2, ry: 5, fill: '#1f2e3a', opacity: op, filter: 'url(#fS)' }, p);
    el('ellipse', { cx: cx, cy: APOYO + 1.5, rx: w / 2 * .9, ry: 1.6, fill: '#18232c', opacity: op * 1.1, filter: 'url(#fS2)' }, p);
  }

  function lavador(g, tr) {
    var cx = LX, bw = 118, base = APOYO, bh = 226, ty = base - bh, gg = el('g', tr ? { transform: tr } : {}, g);
    var cuerpo = 'M' + (cx - bw / 2 + 12) + ' ' + base + ' Q' + (cx - bw / 2) + ' ' + base + ' ' + (cx - bw / 2) + ' ' + (base - 12) + ' L' + (cx - bw / 2) + ' ' + (ty + 44) + ' Q' + (cx - bw / 2) + ' ' + (ty + 18) + ' ' + (cx - 34) + ' ' + (ty + 8) + ' Q' + (cx - 25) + ' ' + (ty + 4) + ' ' + (cx - 25) + ' ' + (ty - 4) + ' L' + (cx + 25) + ' ' + (ty - 4) + ' Q' + (cx + 25) + ' ' + (ty + 4) + ' ' + (cx + 34) + ' ' + (ty + 8) + ' Q' + (cx + bw / 2) + ' ' + (ty + 18) + ' ' + (cx + bw / 2) + ' ' + (ty + 44) + ' L' + (cx + bw / 2) + ' ' + (base - 12) + ' Q' + (cx + bw / 2) + ' ' + base + ' ' + (cx + bw / 2 - 12) + ' ' + base + ' Z';
    var cp = el('clipPath', { id: 'cFr' }, dyn); el('path', { d: cuerpo }, cp);
    el('path', { d: cuerpo, fill: 'url(#gPE)', opacity: .92 }, gg);
    var gi = el('g', { 'clip-path': 'url(#cFr)' }, gg), yw = base - bh * clamp(lab.lav / 500, .04, 1);
    el('rect', { x: cx - bw / 2, y: yw, width: bw, height: base - yw, fill: '#4f9bd6', opacity: .2 }, gi);
    el('rect', { x: cx - bw / 2, y: yw, width: bw, height: base - yw, fill: 'url(#gAgua)' }, gi);
    el('ellipse', { cx: cx, cy: yw + 1.5, rx: bw / 2 - 3, ry: 3, fill: '#eaf5fc', opacity: .55 }, gi);
    el('path', { d: 'M' + (cx - bw / 2) + ' ' + yw + ' Q' + cx + ' ' + (yw + 3) + ' ' + (cx + bw / 2) + ' ' + yw, fill: 'none', stroke: '#2f76b4', 'stroke-width': 1.4, opacity: .6 }, gi);
    el('line', { x1: cx + 3, y1: ty, x2: cx + 9, y2: base - 12, stroke: '#8fa2b1', 'stroke-width': 5, opacity: .33 }, gi);
    el('rect', { x: cx - bw / 2 + 13, y: ty + 40, width: 7, height: bh - 64, rx: 3.5, fill: '#fff', opacity: .9 }, gi);
    el('rect', { x: cx - bw / 2, y: ty - 6, width: bw, height: bh + 6, fill: 'url(#gSomV)', opacity: .32 }, gi);
    el('rect', { x: cx - bw / 2 + 24, y: ty + 46, width: 3, height: bh - 80, rx: 1.5, fill: '#fff', opacity: .55 }, gi);
    el('rect', { x: cx + bw / 2 - 12, y: ty + 50, width: 4, height: bh - 80, rx: 2, fill: '#fff', opacity: .4 }, gi);
    el('path', { d: 'M' + (cx - 30) + ' ' + (ty + 12) + ' Q' + (cx - bw / 2 + 6) + ' ' + (ty + 20) + ' ' + (cx - bw / 2 + 5) + ' ' + (ty + 46), fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: .8 }, gi);
    el('rect', { x: cx - bw / 2, y: base - 7, width: bw, height: 7, fill: '#8ea3b3', opacity: .3 }, gi);
    el('path', { d: cuerpo, fill: 'none', stroke: '#74889a', 'stroke-width': 1.2 }, gg);
    el('rect', { x: cx - 46, y: base - 150, width: 92, height: 62, rx: 3, fill: '#fff', stroke: '#1f5f9e', 'stroke-width': 1.6 }, gg);
    el('rect', { x: cx - 46, y: base - 150, width: 92, height: 9, fill: '#1f5f9e' }, gg);
    txt(gg, cx, base - 119, _t('AGUA'), { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.2, fill: '#14305c' });
    txt(gg, cx, base - 100, _t('destilada'), { 'text-anchor': 'middle', 'font-size': 15, fill: '#14305c' });
    el('rect', { x: cx - 46, y: base - 150, width: 92, height: 62, rx: 3, fill: 'url(#gCurva)', opacity: .7 }, gg);
    el('rect', { x: cx - 29, y: ty - 34, width: 58, height: 32, rx: 4, fill: 'url(#gTapon)', stroke: '#123f6b' }, gg);
    for (var i = 0; i < 9; i++) { el('line', { x1: cx - 24 + i * 6, y1: ty - 29, x2: cx - 24 + i * 6, y2: ty - 5, stroke: '#0b2c4d', opacity: .55 }, gg); el('line', { x1: cx - 23 + i * 6, y1: ty - 29, x2: cx - 23 + i * 6, y2: ty - 5, stroke: '#8cc4ee', opacity: .3 }, gg); }
    el('rect', { x: cx - 28, y: ty - 33, width: 56, height: 3.4, rx: 1.7, fill: '#9fd0f2', opacity: .7 }, gg);
    var tb = 'M' + cx + ' ' + (ty - 34) + ' L' + cx + ' ' + (ty - 70) + ' Q' + cx + ' ' + (ty - 86) + ' ' + (cx - 16) + ' ' + (ty - 84) + ' L' + (cx - 64) + ' ' + (ty - 72);
    el('path', { d: tb, fill: 'none', stroke: '#93a4b1', 'stroke-width': 8, 'stroke-linecap': 'round' }, gg);
    el('path', { d: tb, fill: 'none', stroke: '#e9eef2', 'stroke-width': 6, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (cx - 1.6) + ' ' + (ty - 38) + ' L' + (cx - 1.6) + ' ' + (ty - 70) + ' Q' + (cx - 2) + ' ' + (ty - 84.5) + ' ' + (cx - 16) + ' ' + (ty - 85.6) + ' L' + (cx - 60) + ' ' + (ty - 74.6), fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .95 }, gg);
    el('path', { d: 'M' + (cx - 62) + ' ' + (ty - 76.5) + ' L' + (cx - 86) + ' ' + (ty - 66) + ' L' + (cx - 64) + ' ' + (ty - 68) + ' Z', fill: '#e9eef2', stroke: '#93a4b1', 'stroke-linejoin': 'round' }, gg);
  }


  // ---------- Envoltorio ----------

  LAB.frascoLavadorDisolucion = function (padre, o) {
    o = o || {};
    var g = abrir(padre, o, LX, APOYO); instalarDefs();
    lab = { lav: o.agua == null ? 310 : o.agua };
    sombra(g, LX, 128, .28);
    lavador(g);
    return g;
  };


})();
