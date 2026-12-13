/*
 * Material nuevo para las prácticas de Boyle y Gay-Lussac (boceto, 2026-12-12).
 * Mismo lenguaje que la biblioteca: 2 px = 1 mm, vista frontal, luz arriba a la
 * izquierda, encimera en y = 552. Si Juanra lo aprueba, cada pieza pasa a
 * /estilo/materiales-laboratorio/ como material-practica.js.
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', FAM = 'system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif';
  var K = window.KIT = {}, APOYO = 552, nclip = 0;
  var TINTA = '#14202b';

  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, x, y, s, a) { var t = el('text', Object.assign({ x: x, y: y, 'font-family': FAM, fill: TINTA }, a || {}), p); t.textContent = s; return t; }
  function g(p, a) { return el('g', a || {}, p); }
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function f(n) { return Math.round(n * 100) / 100; }
  K.el = el; K.txt = txt; K.g = g;

  var CROMO = [[0, '#56626c'], [.07, '#a9b3bb'], [.2, '#eef2f4'], [.3, '#ffffff'], [.4, '#c2cbd2'], [.5, '#87939d'], [.6, '#6b7781'], [.72, '#b4bdc5'], [.86, '#e6ebee'], [.95, '#a3adb6'], [1, '#5c6872']];
  var LATON = [[0, '#6e5417'], [.12, '#b8922f'], [.3, '#f3dd8e'], [.42, '#d9b54a'], [.6, '#a37d22'], [.8, '#d2ad45'], [1, '#6a5015']];

  K.defs = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops) {
      var gr = el('linearGradient', horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    function rad(id, a, stops) { var gr = el('radialGradient', Object.assign({ id: id }, a), d); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); }); }
    grad('kCromo', true, CROMO); grad('kCromoV', false, CROMO);
    grad('kLaton', true, LATON); grad('kLatonV', false, LATON);
    grad('kAlu', false, [[0, '#eef1f3'], [.1, '#d3d9de'], [.55, '#aab3bb'], [.9, '#838e98'], [1, '#69747e']]);
    grad('kAluH', true, [[0, '#dfe4e8'], [.5, '#b3bcc4'], [1, '#8a959f']]);
    grad('kHierro', false, [[0, '#566370'], [.1, '#3a4652'], [.6, '#28313a'], [1, '#151b20']]);
    grad('kNegro', false, [[0, '#4a535b'], [.15, '#2a3138'], [.7, '#171c21'], [1, '#0c1013']]);
    grad('kNegroH', true, [[0, '#0f1317'], [.2, '#3f4850'], [.45, '#1c2227'], [1, '#0b0e11']]);
    grad('kVidrio', true, [[0, '#48657a', .7], [.05, '#8fa9ba', .4], [.11, '#fff', .1], [.17, '#fff', .7], [.23, '#fff', .08], [.78, '#eaf2f7', .05], [.88, '#fff', .3], [.93, '#93abbb', .35], [1, '#405d72', .75]]);
    grad('kVidrioV', false, [[0, '#48657a', .6], [.06, '#8fa9ba', .35], [.13, '#fff', .12], [.2, '#fff', .75], [.27, '#fff', .1], [.75, '#eaf2f7', .05], [.87, '#fff', .28], [.94, '#93abbb', .35], [1, '#405d72', .7]]);
    grad('kPP', false, [[0, '#7f8f9b', .55], [.07, '#dfe7ec', .5], [.16, '#ffffff', .85], [.26, '#f4f8fa', .25], [.7, '#dbe4ea', .2], [.88, '#b9c6cf', .45], [1, '#6f808d', .6]]);
    grad('kEsmalte', false, [[0, '#ffffff'], [.5, '#f1f4f6'], [1, '#cfd7dd']]);
    grad('kEsmalteH', true, [[0, '#c9d2d9'], [.06, '#f4f7f9'], [.5, '#ffffff'], [.94, '#e3e9ed'], [1, '#aeb9c2']]);
    grad('kCeran', false, [[0, '#fdfefe'], [.35, '#eef1f3'], [1, '#b9c2c9']]);
    grad('kAgua', false, [[0, '#bcd9ee', .5], [.08, '#a9cde8', .42], [1, '#7fb2d8', .5]]);
    grad('kAguaCal', false, [[0, '#c9dfee', .46], [.08, '#b9d5e8', .4], [1, '#93bcd9', .46]]);
    grad('kGoma', false, [[0, '#8a939b'], [.14, '#5a636b'], [.5, '#434b52'], [.85, '#2c3238'], [1, '#1a1e22']]);
    grad('kGomaRoja', true, [[0, '#5e1b12'], [.2, '#a8442f'], [.4, '#c96a50'], [.7, '#93321f'], [1, '#501309']]);
    grad('kSil', false, [[0, '#93a3ae', .75], [.2, '#f4f8fa', .92], [.42, '#e3ebf0', .8], [.8, '#b5c3cd', .78], [1, '#7c8c98', .8]]);
    grad('kLCD', false, [[0, '#aab7a2'], [.12, '#c6d1bd'], [1, '#b7c3ae']]);
    grad('kCaja', false, [[0, '#f7f9fa'], [.08, '#e9edf0'], [.85, '#cdd5db'], [1, '#aab4bc']]);
    grad('kCajaOsc', false, [[0, '#5b6873'], [.08, '#3f4a54'], [.85, '#2a333b'], [1, '#1a2026']]);
    grad('kAzul', false, [[0, '#6fb6e6'], [.25, '#2c7fc0'], [.8, '#155a94'], [1, '#0c3c66']]);
    grad('kRojoAlc', true, [[0, '#8a1010'], [.35, '#ef4a3d'], [.6, '#d8231b'], [1, '#7c0c0c']]);
    grad('kEspejo', false, [[0, '#8793a0'], [.25, '#dfe6ec'], [.5, '#ffffff'], [.75, '#c4ced7'], [1, '#7d8a97']]);
    grad('kHielo', false, [[0, '#ffffff', .95], [.5, '#e6f2fb', .7], [1, '#c4dff2', .6]]);
    grad('kPapel', false, [[0, '#ffffff'], [1, '#f1f4f6']]);
    rad('kEsfera', { cx: .42, cy: .36, r: .75 }, [[0, '#ffffff'], [.7, '#f6f8f9'], [1, '#dfe5e9']]);
    rad('kCristal', { cx: .5, cy: .5, r: .5 }, [[.82, '#14202b', 0], [1, '#14202b', .2]]);
    rad('kBombilla', { cx: .35, cy: .3, r: .8 }, [[0, '#ff8a7a'], [.4, '#e02a1f'], [1, '#7a0b0b']]);
    rad('kLed', { cx: .4, cy: .35, r: .7 }, [[0, '#fff3c4'], [.4, '#ff9a2e'], [1, '#b64a00']]);
    rad('kLedOff', { cx: .4, cy: .35, r: .7 }, [[0, '#8d979f'], [1, '#48525a']]);
    d.insertAdjacentHTML('beforeend',
      '<linearGradient id="kBisel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#c3ccd3"/><stop offset=".5" stop-color="#eef1f3"/><stop offset=".75" stop-color="#8f9ba5"/><stop offset="1" stop-color="#5f6b75"/></linearGradient>' +
      '<linearGradient id="kBiselOsc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c8892"/><stop offset=".35" stop-color="#2d353c"/><stop offset=".6" stop-color="#4b555e"/><stop offset="1" stop-color="#11161a"/></linearGradient>' +
      '<filter id="kS" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<filter id="kS2" x="-50%" y="-400%" width="200%" height="900%"><feGaussianBlur stdDeviation="1.6"/></filter>' +
      '<filter id="kS3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>' +
      '<filter id="kMuro" filterUnits="userSpaceOnUse" x="0" y="0" width="946" height="552"><feDropShadow dx="9" dy="11" stdDeviation="6" flood-color="#1c2b38" flood-opacity=".2"/></filter>' +
      '<filter id="kMuroC" filterUnits="userSpaceOnUse" x="0" y="0" width="946" height="552"><feDropShadow dx="5" dy="6" stdDeviation="4" flood-color="#1c2b38" flood-opacity=".22"/></filter>' +
      '<filter id="kSomb" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#1c2b38" flood-opacity=".28"/></filter>' +
      '<filter id="kLupa" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="3" dy="8" stdDeviation="9" flood-color="#1b2f40" flood-opacity=".3"/></filter>' +
      '<filter id="kAguja" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="2.2" dy="3" stdDeviation="1.6" flood-color="#10181f" flood-opacity=".35"/></filter>' +
      '<filter id="kVaho" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -.45" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>');
    return d;
  };

  // Sombra de contacto sobre la encimera
  K.sombra = function (p, cx, w, op, y) {
    op = op == null ? .3 : op; y = y == null ? APOYO : y;
    el('ellipse', { cx: cx + 5, cy: y + 6, rx: w / 2 + 6, ry: 6, fill: '#1f2e3a', opacity: op, filter: 'url(#kS)' }, p);
    el('ellipse', { cx: cx + 1, cy: y + 1.2, rx: w / 2 * .96, ry: 1.9, fill: '#141d25', opacity: op * 1.5, filter: 'url(#kS2)' }, p);
  };

  // ───────────────────── Tubo de silicona ─────────────────────
  K.tubo = function (p, d, o) {
    o = o || {}; var w = o.w || 10, gg = g(p);
    el('path', { d: d, fill: 'none', stroke: '#1c2b38', 'stroke-width': w + 5, 'stroke-linecap': 'round', opacity: .13, transform: 'translate(5,7)', filter: 'url(#kS3)' }, gg);
    el('path', { d: d, fill: 'none', stroke: '#6d7f8c', 'stroke-width': w, 'stroke-linecap': 'butt' }, gg);
    el('path', { d: d, fill: 'none', stroke: '#e9eff3', 'stroke-width': w - 1.6, 'stroke-linecap': 'butt' }, gg);
    el('path', { d: d, fill: 'none', stroke: '#b3c2cd', 'stroke-width': w - 6, 'stroke-linecap': 'butt', opacity: .55 }, gg);
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .9, transform: 'translate(-.8,-' + (w / 2 - 2.6) + ')' }, gg);
    return gg;
  };

  // ───────────────────── Lupa (variante de lupa-ojo-hooke) ─────────────────────
  // Igual que la de Hooke; la retícula puede ser vertical (jeringa), horizontal (termómetro) o ninguna (manómetro).
  K.lupa = function (p, o) {
    var R = o.r || 118, L = g(p, { transform: 'translate(' + o.x + ',' + o.y + ')' }), id = 'kcl' + (++nclip);
    el('clipPath', { id: id }, L).appendChild(el('circle', { cx: 0, cy: 0, r: R }));
    el('circle', { cx: 0, cy: 0, r: R + 9, fill: 'url(#kBisel)', stroke: '#55616b', 'stroke-width': .8, filter: 'url(#kLupa)' }, L);
    el('circle', { cx: 0, cy: 0, r: R + 5.5, fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: .7 }, L);
    var c = g(L, { 'clip-path': 'url(#' + id + ')' });
    el('rect', { x: -R, y: -R, width: 2 * R, height: 2 * R, fill: o.fondo || '#e9eef2' }, c);
    if (o.contenido) o.contenido(c, R);
    if (o.reticula === 'h') {
      el('line', { x1: -R, y1: 0, x2: R, y2: 0, stroke: TINTA, 'stroke-width': 1, opacity: .45, 'stroke-dasharray': '3 5' }, c);
      el('path', { d: 'M' + R + ' 0 l-30 0 M' + (R - 34) + ' 0 l10 -5.5 l0 11 z', stroke: TINTA, 'stroke-width': 2.2, fill: TINTA }, c);
    } else if (o.reticula === 'v') {
      el('line', { x1: 0, y1: -R, x2: 0, y2: R, stroke: TINTA, 'stroke-width': 1, opacity: .45, 'stroke-dasharray': '3 5' }, c);
      el('path', { d: 'M0 ' + (-R) + ' l0 30 M0 ' + (-R + 34) + ' l-5.5 -10 l11 0 z', stroke: TINTA, 'stroke-width': 2.2, fill: TINTA }, c);
    }
    el('circle', { cx: 0, cy: 0, r: R, fill: 'url(#kCristal)' }, L);
    el('circle', { cx: 0, cy: 0, r: R + .6, fill: 'none', stroke: '#3a4650', 'stroke-width': 1.8 }, L);
    el('path', { d: 'M' + (-R * .78) + ' ' + (-R * .5) + ' A' + (R - 9) + ' ' + (R - 9) + ' 0 0 1 ' + (-R * .2) + ' ' + (-R + 12), fill: 'none', stroke: '#fff', 'stroke-width': 3.5, opacity: .8, 'stroke-linecap': 'round' }, L);
    el('path', { d: 'M' + (R * .62) + ' ' + (R * .68) + ' A' + (R - 9) + ' ' + (R - 9) + ' 0 0 1 ' + (R * .36) + ' ' + (R * .85), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .5, 'stroke-linecap': 'round' }, L);
    txt(L, 0, -R - 18, o.titulo || 'VISTA AMPLIADA ×5', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.5 });
    return L;
  };
  // Recuadro de lo que amplía la lupa y sus dos líneas guía
  K.guia = function (p, bx, by, bw, bh, lx, ly, R) {
    var gg = g(p);
    el('rect', { x: bx, y: by, width: bw, height: bh, rx: 3, fill: 'none', stroke: TINTA, 'stroke-width': 1.3 }, gg);
    var cx = bx + bw / 2, cy = by + bh / 2, a = Math.atan2(cy - ly, cx - lx), s = .42;
    [[-1], [1]].forEach(function (k) {
      var q = pol(lx, ly, R + 9, (a + k[0] * s) * 180 / Math.PI);
      var e = k[0] < 0 ? (Math.abs(Math.cos(a)) > Math.abs(Math.sin(a)) ? [cx - lx > 0 ? bx : bx + bw, by] : [bx, cy - ly > 0 ? by : by + bh])
                       : (Math.abs(Math.cos(a)) > Math.abs(Math.sin(a)) ? [cx - lx > 0 ? bx : bx + bw, by + bh] : [bx + bw, cy - ly > 0 ? by : by + bh]);
      el('line', { x1: f(q[0]), y1: f(q[1]), x2: e[0], y2: e[1], stroke: TINTA, 'stroke-width': 1, opacity: .75 }, gg);
    });
    return gg;
  };
  // Asa del ojo (como LAB.ojoHooke), con flechas en el eje que se pida
  K.ojo = function (p, x, y, o) {
    o = o || {}; var gg = g(p, { transform: 'translate(' + x + ',' + y + ')' });
    if (o.linea) el('line', { x1: o.linea[0], y1: o.linea[1], x2: 0, y2: 0, stroke: TINTA, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, gg);
    el('rect', { x: -23, y: -18, width: 46, height: 36, rx: 18, fill: '#fff', stroke: '#005a80', 'stroke-width': 2, filter: 'url(#kSomb)' }, gg);
    el('path', { d: 'M-15 0 Q0 -12 15 0 Q0 12 -15 0 Z', fill: '#fff', stroke: TINTA, 'stroke-width': 1.7 }, gg);
    el('circle', { cx: 0, cy: 0, r: 5, fill: TINTA }, gg); el('circle', { cx: -1.6, cy: -1.6, r: 1.4, fill: '#fff' }, gg);
    var fl = o.eje === 'x' ? 'M-31 -6 l-7 6 l7 6 M31 -6 l7 6 l-7 6' : o.eje === 'xy' ? 'M-31 -6 l-7 6 l7 6 M31 -6 l7 6 l-7 6 M-6 -25 l6 -7 l6 7 M-6 25 l6 7 l6 -7' : 'M-6 -25 l6 -7 l6 7 M-6 25 l6 7 l6 -7';
    el('path', { d: fl, fill: 'none', stroke: '#005a80', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gg);
    return gg;
  };

  // ───────────────────── Manómetro de esfera (Bourdon) ─────────────────────
  // (x, y): centro de la esfera. r: radio de la caja (100 = Ø 100 mm).
  // o.z: factor de ampliación (para dibujarlo dentro de la lupa). o.reflejo: desplazamiento (px) del
  // reflejo de la aguja en la banda de espejo cuando el ojo no está de frente.
  function angM(o, v) { return 135 + (v - o.min) / (o.max - o.min) * 270; }
  K.esferaManometro = function (p, x, y, o) {
    var r = o.r || 100, z = o.z || 1, R = r * z, gg = g(p, { transform: 'translate(' + x + ',' + y + ')' });
    var rd = R * .86;                                  // esfera
    el('circle', { cx: 0, cy: 0, r: rd, fill: 'url(#kEsfera)' }, gg);
    // banda de espejo antiparalaje
    var re1 = rd * .56, re2 = rd * .49;
    var a0 = 135, a1 = 405, p0 = pol(0, 0, re1, a0), p1 = pol(0, 0, re1, a1), q1 = pol(0, 0, re2, a1), q0 = pol(0, 0, re2, a0);
    el('path', { d: 'M' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + re1 + ' ' + re1 + ' 0 1 1 ' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(q1[0]) + ' ' + f(q1[1]) + ' A' + re2 + ' ' + re2 + ' 0 1 0 ' + f(q0[0]) + ' ' + f(q0[1]) + ' Z', fill: 'url(#kEspejo)', stroke: '#7e8a95', 'stroke-width': .6 * z }, gg);
    // escala
    var rt = rd * .93, n = Math.round((o.max - o.min) / o.div);
    el('path', { d: 'M' + pol(0, 0, rt, 135).map(f).join(' ') + ' A' + rt + ' ' + rt + ' 0 1 1 ' + pol(0, 0, rt, 405).map(f).join(' '), fill: 'none', stroke: TINTA, 'stroke-width': .9 * z }, gg);
    for (var i = 0; i <= n; i++) {
      var v = o.min + i * o.div, a = angM(o, v), may = Math.abs(v % o.num) < 1e-6, med = Math.abs(v % (o.num / 2)) < 1e-6;
      var len = (may ? 13 : med ? 9.5 : 6) * r / 100 * z, a1p = pol(0, 0, rt, a), a2p = pol(0, 0, rt - len, a);
      el('line', { x1: f(a1p[0]), y1: f(a1p[1]), x2: f(a2p[0]), y2: f(a2p[1]), stroke: TINTA, 'stroke-width': (may ? 1.7 : med ? 1.1 : .75) * z }, gg);
      if (may) { var t = pol(0, 0, rt - 24 * r / 100 * z, a); txt(gg, f(t[0]), f(t[1] + 4.2 * z * r / 100), String(v).replace('-', '−'), { 'text-anchor': 'middle', 'font-size': 11.5 * z * r / 100, 'font-weight': 650 }); }
    }
    if (o.rojo != null) { var ra = pol(0, 0, rt + 2.5 * z, angM(o, o.rojo)), rb = pol(0, 0, rt + 2.5 * z, 405); el('path', { d: 'M' + ra.map(f).join(' ') + ' A' + (rt + 2.5 * z) + ' ' + (rt + 2.5 * z) + ' 0 0 1 ' + rb.map(f).join(' '), fill: 'none', stroke: '#c0271d', 'stroke-width': 2.4 * z }, gg); }
    txt(gg, 0, rd * .47, 'kPa', { 'text-anchor': 'middle', 'font-size': 15 * z * r / 100, 'font-weight': 700 });
    txt(gg, 0, rd * .47 + 11 * z * r / 100, o.sub || 'ABSOLUTA', { 'text-anchor': 'middle', 'font-size': 7 * z * r / 100, 'font-weight': 650, 'letter-spacing': 1.1 * z, fill: '#3a4855' });
    txt(gg, 0, rd * .47 + 20 * z * r / 100, 'Cl. 0,6 · EN 837-1', { 'text-anchor': 'middle', 'font-size': 5.2 * z * r / 100, fill: '#55616b' });
    txt(gg, 0, -rd * .30, 'Ø 100', { 'text-anchor': 'middle', 'font-size': 5 * z * r / 100, fill: '#7b8894', 'letter-spacing': .6 * z });
    // tornillos de la esfera
    [[-rd * .34, rd * .62], [rd * .34, rd * .62]].forEach(function (q) { el('circle', { cx: q[0], cy: q[1], r: 2.2 * z, fill: '#aeb7bf', stroke: '#6b7781', 'stroke-width': .5 * z }, gg); el('line', { x1: q[0] - 1.5 * z, y1: q[1], x2: q[0] + 1.5 * z, y2: q[1], stroke: '#4d5963', 'stroke-width': .6 * z }, gg); });
    // aguja: reflejo (en el espejo), sombra y aguja
    var av = angM(o, o.valor), L1 = rt - 3 * z;
    function aguja(pp, col, ex) {
      var w = 2.3 * r / 100 * z, tail = 26 * r / 100 * z;
      el('path', Object.assign({ d: 'M' + (-tail) + ' ' + (-w * 1.25) + ' L' + (L1 * .5) + ' ' + (-w * .8) + ' L' + L1 + ' 0 L' + (L1 * .5) + ' ' + (w * .8) + ' L' + (-tail) + ' ' + (w * 1.25) + ' Z', fill: col }, ex || {}), pp);
      el('ellipse', Object.assign({ cx: -tail, cy: 0, rx: 7.5 * r / 100 * z, ry: 5 * r / 100 * z, fill: col }, ex || {}), pp);
    }
    if (o.reflejo) {
      var cid = 'kcl' + (++nclip), cp = el('clipPath', { id: cid }, gg);
      el('path', { d: 'M' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + re1 + ' ' + re1 + ' 0 1 1 ' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(q1[0]) + ' ' + f(q1[1]) + ' A' + re2 + ' ' + re2 + ' 0 1 0 ' + f(q0[0]) + ' ' + f(q0[1]) + ' Z' }, cp);
      var gr = g(g(gg, { 'clip-path': 'url(#' + cid + ')' }), { transform: 'translate(' + o.reflejo[0] + ',' + o.reflejo[1] + ') rotate(' + av + ')' });
      aguja(gr, '#3d4852', { opacity: .7 });
    }
    var ga = g(g(gg, { filter: 'url(#kAguja)' }), { transform: 'rotate(' + av + ')' });
    aguja(ga, '#101418');
    el('line', { x1: L1 * .5, y1: 0, x2: L1 - 2 * z, y2: 0, stroke: '#59636c', 'stroke-width': .5 * z }, ga);
    el('circle', { cx: 0, cy: 0, r: 8.5 * r / 100 * z, fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .7 * z }, gg);
    el('circle', { cx: 0, cy: 0, r: 3 * r / 100 * z, fill: '#3a2c0a' }, gg);
    el('circle', { cx: -2 * z * r / 100, cy: -2.6 * z * r / 100, r: 2 * r / 100 * z, fill: '#fff', opacity: .7 }, gg);
    return gg;
  };
  K.manometro = function (p, o) {
    var x = o.x, y = o.y, r = o.r || 100, gg = g(p), pared = g(gg, { filter: 'url(#kMuro)' });
    // pie: base de hierro y columna
    K.sombra(gg, x, 150, .34);
    el('path', { d: 'M' + (x - 72) + ' ' + APOYO + ' L' + (x - 66) + ' ' + (APOYO - 16) + ' Q' + (x - 64) + ' ' + (APOYO - 20) + ' ' + (x - 58) + ' ' + (APOYO - 20) + ' L' + (x + 58) + ' ' + (APOYO - 20) + ' Q' + (x + 64) + ' ' + (APOYO - 20) + ' ' + (x + 66) + ' ' + (APOYO - 16) + ' L' + (x + 72) + ' ' + APOYO + ' Z', fill: 'url(#kHierro)', stroke: '#10151a', 'stroke-width': .8 }, pared);
    el('path', { d: 'M' + (x - 62) + ' ' + (APOYO - 18.5) + ' L' + (x + 62) + ' ' + (APOYO - 18.5), stroke: '#8a97a3', 'stroke-width': 1, opacity: .7 }, pared);
    el('rect', { x: x - 8, y: y + r + 30, width: 16, height: APOYO - 20 - (y + r + 30), fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, pared);
    el('rect', { x: x - 13, y: APOYO - 30, width: 26, height: 10, rx: 2, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, pared);
    // racor de latón: hexágono y bloque en T con la espiga del tubo a la derecha
    el('rect', { x: x - 9, y: y + r - 3, width: 18, height: 12, fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .7 }, pared);
    el('rect', { x: x - 15, y: y + r + 8, width: 30, height: 15, rx: 1.5, fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .7 }, pared);
    [-5, 5].forEach(function (dx) { el('line', { x1: x + dx, y1: y + r + 8.5, x2: x + dx, y2: y + r + 22.5, stroke: '#5a4411', 'stroke-width': .6, opacity: .7 }, pared); });
    el('rect', { x: x - 12, y: y + r + 23, width: 24, height: 8, fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .7 }, pared);
    // espiga dentada
    for (var i = 0; i < 3; i++) el('path', { d: 'M' + (x + 15 + i * 7) + ' ' + (y + r + 11.5) + ' l7 2 l0 4.5 l-7 2 z', fill: 'url(#kLatonV)', stroke: '#5a4411', 'stroke-width': .5 }, pared);
    // caja de acero inoxidable y aro
    el('circle', { cx: x, cy: y, r: r, fill: 'url(#kBisel)', stroke: '#4d5963', 'stroke-width': .9 }, pared);
    el('circle', { cx: x, cy: y, r: r - 3.5, fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: .75 }, gg);
    el('circle', { cx: x, cy: y, r: r - 9, fill: '#6f7b86' }, gg);
    el('circle', { cx: x, cy: y, r: r - 10.5, fill: '#2b343c' }, gg);
    K.esferaManometro(gg, x, y, Object.assign({}, o, { r: (r - 12) / .86 * 1 }));
    // vidrio: sombra interior del aro y reflejos
    el('circle', { cx: x, cy: y, r: r - 12, fill: 'none', stroke: '#14202b', 'stroke-width': 5, opacity: .1 }, gg);
    el('path', { d: 'M' + pol(x, y, r - 22, 200).map(f).join(' ') + ' A' + (r - 22) + ' ' + (r - 22) + ' 0 0 1 ' + pol(x, y, r - 22, 262).map(f).join(' '), fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: .55, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + pol(x, y, r - 22, 28).map(f).join(' ') + ' A' + (r - 22) + ' ' + (r - 22) + ' 0 0 1 ' + pol(x, y, r - 22, 52).map(f).join(' '), fill: 'none', stroke: '#fff', 'stroke-width': 2.5, opacity: .35, 'stroke-linecap': 'round' }, gg);
    return gg;
  };

  // ───────────────────── Jeringa ─────────────────────
  // Tumbada, con el cono a la izquierda. (x0, y): raya del 0 y eje. V: mililitros.
  // z: ampliación (para la lupa). Devuelve geometría útil.
  K.jeringa = function (p, o) {
    var z = o.z || 1, cap = o.cap || 60, pm = (o.pxml || 3.6) * z, div = o.div || 1, num = o.num || 10;
    var x0 = o.x0, y = o.y, h = (o.diam || 60) * z, yt = y - h / 2, yb = y + h / 2, V = o.V;
    var xf = x0 + cap * pm + 16 * z, xg = x0 + V * pm, gw = 19 * z, vast = (cap * pm + 34 * z);
    var gg = g(p), S = function (n) { return n * z; }, q = (o.diam || 60) / 60, Q = function (n) { return n * z * q; };
    // ── émbolo (por detrás del cuerpo): vástago en cruz y pulsador
    var xr = xg + gw, xp = xr + vast;
    el('rect', { x: xr, y: y - Q(21), width: xp - xr, height: Q(42), fill: '#dde6ec', stroke: '#74838f', 'stroke-width': .8 * z }, gg);
    el('rect', { x: xr, y: y - Q(21), width: xp - xr, height: Q(8), fill: '#fff', opacity: .8 }, gg);
    el('rect', { x: xr, y: y - S(3.2), width: xp - xr, height: S(6.4), fill: '#f8fafb', stroke: '#93a0ab', 'stroke-width': .6 * z }, gg);
    el('rect', { x: xr, y: y + Q(13), width: xp - xr, height: Q(8), fill: '#8797a3', opacity: .45 }, gg);
    for (var k = 1; k < 5; k++) { var xx = xr + (xp - xr) * k / 5; el('rect', { x: xx - S(1.6), y: y - Q(21), width: S(3.2), height: Q(42), fill: '#c3ced6', stroke: '#74838f', 'stroke-width': .6 * z }, gg); }
    el('rect', { x: xr - S(1), y: y - Q(24), width: S(5), height: Q(48), rx: S(1.5), fill: '#dfe6ea', stroke: '#8d9aa5', 'stroke-width': .6 * z }, gg);
    // pulsador
    el('rect', { x: xp, y: y - Q(40), width: S(8), height: Q(80), rx: S(3), fill: 'url(#kEsmalteH)', stroke: '#7c8a96', 'stroke-width': .8 * z }, gg);
    el('rect', { x: xp + S(1.2), y: y - Q(37), width: S(1.8), height: Q(74), rx: S(.9), fill: '#fff', opacity: .9 }, gg);
    // ── aire encerrado (apenas un velo)
    el('rect', { x: x0 - S(2), y: yt + S(3), width: xg - x0 + S(2), height: h - S(6), fill: '#dfeaf2', opacity: .35 }, gg);
    // ── goma del émbolo: dos labios y el cono de delante
    var go = g(gg);
    el('rect', { x: xg, y: yt + S(2.6), width: S(6), height: h - S(5.2), rx: S(2), fill: 'url(#kGoma)' }, go);
    el('rect', { x: xg + S(6), y: yt + S(5.5), width: gw - S(12), height: h - S(11), fill: 'url(#kGoma)' }, go);
    el('rect', { x: xg + gw - S(6), y: yt + S(2.6), width: S(6), height: h - S(5.2), rx: S(2), fill: 'url(#kGoma)' }, go);
    el('rect', { x: xg + S(.6), y: yt + S(7), width: gw - S(1.2), height: S(3), fill: '#fff', opacity: .16 }, go);
    // ── cuerpo de polipropileno
    var xl = x0 - S(7);
    el('path', { d: 'M' + (xl + S(5)) + ' ' + yt + ' L' + xf + ' ' + yt + ' L' + xf + ' ' + yb + ' L' + (xl + S(5)) + ' ' + yb + ' Q' + xl + ' ' + yb + ' ' + xl + ' ' + (yb - S(6)) + ' L' + xl + ' ' + (yt + S(6)) + ' Q' + xl + ' ' + yt + ' ' + (xl + S(5)) + ' ' + yt + ' Z', fill: 'url(#kPP)', stroke: '#6f808d', 'stroke-width': .9 * z }, gg);
    el('line', { x1: xl + S(4), y1: yt + S(2.6), x2: xf, y2: yt + S(2.6), stroke: '#8fa0ac', 'stroke-width': .6 * z, opacity: .7 }, gg);
    el('line', { x1: xl + S(4), y1: yb - S(2.6), x2: xf, y2: yb - S(2.6), stroke: '#8fa0ac', 'stroke-width': .6 * z, opacity: .7 }, gg);
    // escala serigrafiada
    var ye = y - S(4), i, n = Math.round(cap / div);
    for (i = 0; i <= n; i++) {
      var v = i * div, xv = x0 + v * pm, may = Math.abs(v % num) < 1e-6, med = Math.abs(v % (num / 2)) < 1e-6;
      if (xv < (o.clipx0 == null ? -1e9 : o.clipx0) || xv > (o.clipx1 == null ? 1e9 : o.clipx1)) continue;
      var len = S(may ? 21 : med ? 15 : 9.5);
      el('line', { x1: xv, y1: ye - len, x2: xv, y2: ye, stroke: '#0f1a24', 'stroke-width': (may ? 1.25 : .85) * z }, gg);
      if (may && v > 0) txt(gg, xv, ye + S(13.5), String(v), { 'text-anchor': 'middle', 'font-size': 12.5 * z, 'font-weight': 650, fill: '#0f1a24' });
    }
    if (!o.sinMl) txt(gg, x0 + cap * pm, ye + S(13.5) + Q(9.5), 'mL', { 'font-size': 8.5 * z, 'font-weight': 650, fill: '#0f1a24', 'text-anchor': 'middle' });
    // brillo largo del cilindro
    el('rect', { x: xl + S(8), y: yt + S(7.5), width: xf - xl - S(12), height: S(3.4), rx: S(1.7), fill: '#fff', opacity: .75 }, gg);
    el('rect', { x: xl + S(8), y: yb - S(10), width: xf - xl - S(12), height: S(2), rx: S(1), fill: '#fff', opacity: .3 }, gg);
    // aletas
    el('rect', { x: xf, y: y - Q(49), width: S(6), height: Q(98), rx: S(2.6), fill: 'url(#kEsmalteH)', stroke: '#7c8a96', 'stroke-width': .8 * z }, gg);
    el('rect', { x: xf + S(1), y: y - Q(46), width: S(1.5), height: Q(92), fill: '#fff', opacity: .9 }, gg);
    // cono Luer-lock
    el('path', { d: 'M' + xl + ' ' + (y - S(13)) + ' L' + (xl - S(9)) + ' ' + (y - S(11)) + ' L' + (xl - S(9)) + ' ' + (y + S(11)) + ' L' + xl + ' ' + (y + S(13)) + ' Z', fill: 'url(#kPP)', stroke: '#6f808d', 'stroke-width': .8 * z }, gg);
    el('path', { d: 'M' + (xl - S(9)) + ' ' + (y - S(4.6)) + ' L' + (xl - S(24)) + ' ' + (y - S(3.6)) + ' L' + (xl - S(24)) + ' ' + (y + S(3.6)) + ' L' + (xl - S(9)) + ' ' + (y + S(4.6)) + ' Z', fill: '#eef3f6', stroke: '#6f808d', 'stroke-width': .7 * z }, gg);
    for (i = 0; i < 3; i++) el('line', { x1: xl - S(2.5 + i * 2.4), y1: y - S(12), x2: xl - S(2.5 + i * 2.4), y2: y + S(12), stroke: '#8fa0ac', 'stroke-width': .6 * z }, gg);
    return { g: gg, xg: xg, xf: xf, xp: xp + S(8), xl: xl - S(24), yt: yt, yb: yb };
  };

  // Carril de aluminio con dos abrazaderas que sujetan la jeringa
  K.carril = function (p, o) {
    var gg = g(p), x = o.x, w = o.w, y = o.y, yb = o.yb;   // yb: generatriz inferior de la jeringa
    K.sombra(gg, x + w / 2, w, .32);
    var c = g(gg, { filter: 'url(#kMuroC)' });
    el('rect', { x: x, y: APOYO - 16, width: w, height: 16, rx: 2, fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .8 }, c);
    el('rect', { x: x + 2, y: APOYO - 15, width: w - 4, height: 2, fill: '#fff', opacity: .7 }, c);
    el('rect', { x: x, y: APOYO - 8.5, width: w, height: 2.2, fill: '#5d6973', opacity: .55 }, c);
    [x + 12, x + w - 12].forEach(function (tx) { el('circle', { cx: tx, cy: APOYO - 8, r: 3.2, fill: '#2b343c' }, c); el('circle', { cx: tx, cy: APOYO - 8, r: 1.3, fill: '#7d8a95' }, c); });
    [x + 6, x + w - 26].forEach(function (tx) { el('rect', { x: tx, y: APOYO - 1.5, width: 20, height: 3, rx: 1, fill: '#15191d' }, gg); });
    (o.clips || []).forEach(function (cx) {
      // poste y abrazadera en U de plástico negro con tornillo moleteado
      el('rect', { x: cx - 7, y: yb + 8, width: 14, height: APOYO - 16 - yb - 8, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, c);
      el('rect', { x: cx - 13, y: APOYO - 23, width: 26, height: 8, rx: 2, fill: 'url(#kNegro)' }, c);
      el('path', { d: 'M' + (cx - 14) + ' ' + (y - 34) + ' L' + (cx - 14) + ' ' + (yb + 2) + ' Q' + (cx - 14) + ' ' + (yb + 10) + ' ' + (cx - 6) + ' ' + (yb + 10) + ' L' + (cx + 6) + ' ' + (yb + 10) + ' Q' + (cx + 14) + ' ' + (yb + 10) + ' ' + (cx + 14) + ' ' + (yb + 2) + ' L' + (cx + 14) + ' ' + (y - 34) + ' Z', fill: 'url(#kNegroH)', stroke: '#07090b', 'stroke-width': .7 }, c);
      el('rect', { x: cx - 11.5, y: y - 32, width: 3, height: (yb - y) + 36, rx: 1.5, fill: '#fff', opacity: .22 }, c);
      el('rect', { x: cx - 16, y: y - 39, width: 32, height: 7, rx: 2.5, fill: 'url(#kNegro)', stroke: '#07090b', 'stroke-width': .6 }, c);
      el('rect', { x: cx - 4, y: y - 51, width: 8, height: 12, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .5 }, c);
      el('rect', { x: cx - 10, y: y - 58, width: 20, height: 9, rx: 2, fill: 'url(#kNegroH)', stroke: '#07090b', 'stroke-width': .6 }, c);
      for (var i = -3; i <= 3; i++) el('line', { x1: cx + i * 2.6, y1: y - 57, x2: cx + i * 2.6, y2: y - 50, stroke: '#59636c', 'stroke-width': .6 }, c);
    });
    return gg;
  };

  // Llave de tres vías (Luer): cuerpo translúcido, tres bocas y maneta azul.
  // pos: 'cerrada' (maneta hacia la boca libre: jeringa ↔ manómetro) | 'abierta' (las tres bocas comunicadas)
  K.llave = function (p, o) {
    var x = o.x, y = o.y, gg = g(p, { filter: 'url(#kMuroC)' });
    // bocas: izquierda (manómetro), derecha (jeringa: rosca Luer hembra) y abajo (libre, a la sala)
    el('rect', { x: x - 30, y: y - 5.5, width: 22, height: 11, fill: 'url(#kPP)', stroke: '#6f808d', 'stroke-width': .7 }, gg);
    el('rect', { x: x - 30, y: y - 5.5, width: 22, height: 11, fill: '#eef3f6', opacity: .55 }, gg);
    el('rect', { x: x + 8, y: y - 9, width: 20, height: 18, rx: 2, fill: '#eef3f6', stroke: '#6f808d', 'stroke-width': .7 }, gg);
    for (var i = 0; i < 4; i++) el('line', { x1: x + 12 + i * 4, y1: y - 8.5, x2: x + 12 + i * 4, y2: y + 8.5, stroke: '#9fb0bc', 'stroke-width': .8 }, gg);
    el('rect', { x: x - 6.5, y: y + 8, width: 13, height: 22, fill: '#eef3f6', stroke: '#6f808d', 'stroke-width': .7 }, gg);
    el('rect', { x: x - 8.5, y: y + 27, width: 17, height: 5, rx: 1.5, fill: '#dfe7ec', stroke: '#6f808d', 'stroke-width': .7 }, gg);
    el('rect', { x: x - 3, y: y + 28.5, width: 6, height: 3.5, fill: '#56626c', opacity: o.pos === 'cerrada' ? .55 : .85 }, gg);
    // cuerpo
    el('circle', { cx: x, cy: y, r: 13, fill: '#f4f7f9', stroke: '#6f808d', 'stroke-width': .9 }, gg);
    el('circle', { cx: x, cy: y, r: 10, fill: '#dfe7ec', stroke: '#93a3ae', 'stroke-width': .6 }, gg);
    // maneta: gira sobre el eje; la pala señala la boca que cierra
    var ang = o.pos === 'cerrada' ? 90 : 270;
    var m = g(gg, { transform: 'rotate(' + ang + ' ' + x + ' ' + y + ')' });
    el('path', { d: 'M' + (x - 7) + ' ' + (y - 7) + ' L' + (x + 30) + ' ' + (y - 5) + ' Q' + (x + 35) + ' ' + y + ' ' + (x + 30) + ' ' + (y + 5) + ' L' + (x - 7) + ' ' + (y + 7) + ' Q' + (x - 10) + ' ' + y + ' ' + (x - 7) + ' ' + (y - 7) + ' Z', fill: 'url(#kAzul)', stroke: '#0c3c66', 'stroke-width': .8 }, m);
    el('path', { d: 'M' + (x - 4) + ' ' + (y - 4.6) + ' L' + (x + 28) + ' ' + (y - 3.2), stroke: '#fff', 'stroke-width': 1.3, opacity: .55, 'stroke-linecap': 'round' }, m);
    txt(m, x + 15, y + 2.6, 'OFF', { 'font-size': 7, 'font-weight': 800, fill: '#fff', 'text-anchor': 'middle', 'letter-spacing': .4 });
    el('circle', { cx: x, cy: y, r: 4.2, fill: '#0f4a7c', stroke: '#082c4c', 'stroke-width': .6 }, gg);
    el('circle', { cx: x - 1.2, cy: y - 1.4, r: 1.3, fill: '#fff', opacity: .6 }, gg);
    return gg;
  };

  // ───────────────────── Dígitos de siete segmentos ─────────────────────
  var SEG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
  K.lcd = function (p, x, y, s, h, o) {
    o = o || {}; var w = h * .52, t = h * .13, gg = g(p, { transform: 'translate(' + x + ',' + y + ') skewX(-5)' }), cx = 0, on = o.color || '#161d17', off = o.off || 'rgba(22,29,23,.07)';
    function seg(k, enc) {
      var a = t * .5, q = { a: [a, 0, w - a, 0], g: [a, h / 2, w - a, h / 2], d: [a, h, w - a, h], f: [0, a, 0, h / 2 - a], b: [w, a, w, h / 2 - a], e: [0, h / 2 + a, 0, h - a], c: [w, h / 2 + a, w, h - a] }[k];
      el('line', { x1: cx + q[0], y1: q[1], x2: cx + q[2], y2: q[3], stroke: enc ? on : off, 'stroke-width': t, 'stroke-linecap': 'round' }, gg);
    }
    for (var i = s.length - 1, pos = 0; i >= 0; i--) {
      var ch = s[i];
      if (ch === ',' || ch === '.' || ch === ':') { cx = -pos - t * 1.1; if (ch !== ':') el('circle', { cx: cx, cy: h, r: t * .62, fill: on }, gg); else { el('circle', { cx: cx, cy: h * .3, r: t * .55, fill: on }, gg); el('circle', { cx: cx, cy: h * .7, r: t * .55, fill: on }, gg); } pos += t * 2.4; continue; }
      cx = -pos - w; 'abcdefg'.split('').forEach(function (k) { seg(k, (SEG[ch] || '').indexOf(k) >= 0); }); pos += w + h * .24;
    }
    return gg;
  };

  // ───────────────────── Manómetro digital de sobremesa ─────────────────────
  // (x, y): centro de la base en la encimera. 230 × 150 px (115 × 75 mm), boca arriba a la derecha.
  K.manometroDigital = function (p, o) {
    var x = o.x, y = o.y || APOYO, w = 230, h = 150, gg = g(p);
    K.sombra(gg, x, w, .34);
    var c = g(gg, { filter: 'url(#kMuro)' }), x0 = x - w / 2, y0 = y - h - 6;
    [x0 + 14, x0 + w - 38].forEach(function (tx) { el('rect', { x: tx, y: y - 7, width: 24, height: 7, rx: 2, fill: '#15191d' }, c); });
    el('path', { d: 'M' + (x0 + 10) + ' ' + y0 + ' L' + (x0 + w - 10) + ' ' + y0 + ' Q' + (x0 + w) + ' ' + y0 + ' ' + (x0 + w) + ' ' + (y0 + 10) + ' L' + (x0 + w) + ' ' + (y - 14) + ' Q' + (x0 + w) + ' ' + (y - 6) + ' ' + (x0 + w - 8) + ' ' + (y - 6) + ' L' + (x0 + 8) + ' ' + (y - 6) + ' Q' + x0 + ' ' + (y - 6) + ' ' + x0 + ' ' + (y - 14) + ' L' + x0 + ' ' + (y0 + 10) + ' Q' + x0 + ' ' + y0 + ' ' + (x0 + 10) + ' ' + y0 + ' Z', fill: 'url(#kCaja)', stroke: '#7c8a96', 'stroke-width': .9 }, c);
    el('rect', { x: x0 + 3, y: y0 + 2, width: w - 6, height: 2.2, rx: 1, fill: '#fff', opacity: .9 }, gg);
    // frontal oscuro con la pantalla
    el('rect', { x: x0 + 12, y: y0 + 14, width: w - 24, height: 86, rx: 6, fill: 'url(#kCajaOsc)', stroke: '#10151a', 'stroke-width': .8 }, gg);
    el('rect', { x: x0 + 22, y: y0 + 23, width: w - 44, height: 62, rx: 3, fill: '#0c1013' }, gg);
    el('rect', { x: x0 + 25, y: y0 + 26, width: w - 50, height: 56, rx: 2, fill: 'url(#kLCD)' }, gg);
    el('rect', { x: x0 + 25, y: y0 + 26, width: w - 50, height: 7, fill: '#10181f', opacity: .16 }, gg);
    K.lcd(gg, x0 + w - 72, y0 + 36, o.lectura, 37);
    txt(gg, x0 + w - 66, y0 + 73, 'kPa', { 'font-size': 14, 'font-weight': 700, fill: '#161d17' });
    txt(gg, x0 + w - 66, y0 + 46, 'abs', { 'font-size': 10.5, 'font-weight': 650, fill: '#161d17' });
    if (o.estable) txt(gg, x0 + 31, y0 + 44, '●', { 'font-size': 9, fill: '#161d17' });
    txt(gg, x0 + 22, y0 + 96, 'PRESIÓN ABSOLUTA', { 'font-size': 7.5, 'font-weight': 700, 'letter-spacing': 1.2, fill: '#c9d3db' });
    txt(gg, x0 + w - 22, y0 + 96, '0 … 200,0 kPa', { 'font-size': 7.5, 'font-weight': 600, fill: '#c9d3db', 'text-anchor': 'end' });
    // teclas y datos
    [['ON', 0], ['CERO', 1]].forEach(function (q) {
      var bx = x0 + 16 + q[1] * 54;
      el('rect', { x: bx, y: y0 + 110, width: 46, height: 24, rx: 5, fill: '#aab4bc' }, gg);
      el('rect', { x: bx, y: y0 + 108, width: 46, height: 24, rx: 5, fill: 'url(#kEsmalte)', stroke: '#7c8a96', 'stroke-width': .8 }, gg);
      txt(gg, bx + 23, y0 + 124.5, q[0], { 'font-size': 10.5, 'font-weight': 700, 'text-anchor': 'middle' });
    });
    txt(gg, x0 + w - 16, y0 + 119, 'd = 0,1 kPa', { 'font-size': 10, 'font-weight': 650, 'text-anchor': 'end', fill: '#3a4855' });
    txt(gg, x0 + w - 16, y0 + 131, '± 0,2 kPa', { 'font-size': 9, 'text-anchor': 'end', fill: '#55616b' });
    // boca del sensor (arriba): racor de latón con espiga
    var bx = o.bocaX == null ? x + 70 : o.bocaX;
    el('rect', { x: bx - 11, y: y0 - 8, width: 22, height: 9, fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .7 }, c);
    for (var i = 0; i < 3; i++) el('path', { d: 'M' + (bx - 4.5) + ' ' + (y0 - 8 - i * 7) + ' l9 0 l-2 -7 l-5 0 z', fill: 'url(#kLaton)', stroke: '#5a4411', 'stroke-width': .5 }, c);
    return { g: gg, bocaX: bx, bocaY: y0 - 26 };
  };

  // ───────────────────── Barómetro digital de pared ─────────────────────
  K.barometro = function (p, o) {
    var x = o.x, y = o.y, w = 150, h = 118, gg = g(p, { filter: 'url(#kMuro)' });
    el('rect', { x: x, y: y, width: w, height: h, rx: 9, fill: 'url(#kCaja)', stroke: '#7c8a96', 'stroke-width': .9 }, gg);
    el('rect', { x: x + 3, y: y + 2, width: w - 6, height: 2, rx: 1, fill: '#fff' }, gg);
    el('rect', { x: x + 11, y: y + 12, width: w - 22, height: 66, rx: 3, fill: '#0c1013' }, gg);
    el('rect', { x: x + 14, y: y + 15, width: w - 28, height: 60, rx: 2, fill: 'url(#kLCD)' }, gg);
    el('rect', { x: x + 14, y: y + 15, width: w - 28, height: 6, fill: '#10181f', opacity: .16 }, gg);
    K.lcd(gg, x + w - 52, y + 24, o.lectura, 29);
    txt(gg, x + w - 47, y + 53, 'kPa', { 'font-size': 12, 'font-weight': 700, fill: '#161d17' });
    txt(gg, x + 20, y + 69, o.temp || '21,0 °C', { 'font-size': 10.5, 'font-weight': 650, fill: '#161d17' });
    txt(gg, x + w - 20, y + 69, o.hr || '41 % HR', { 'font-size': 10.5, 'font-weight': 650, fill: '#161d17', 'text-anchor': 'end' });
    txt(gg, x + w / 2, y + 95, 'BARÓMETRO', { 'font-size': 10, 'font-weight': 700, 'letter-spacing': 1.6, 'text-anchor': 'middle' });
    txt(gg, x + w / 2, y + 108, 'presión de la sala · d = 0,1 kPa', { 'font-size': 8.2, 'text-anchor': 'middle', fill: '#3a4855' });
    return gg;
  };

  // ───────────────────── Soporte, nuez sencilla y pinzas ─────────────────────
  K.soporte = function (p, o) {
    var x = o.x, gg = g(p), bw = o.base || 240, bx = x - (o.despl == null ? 40 : o.despl), top = o.top || 14;
    K.sombra(gg, bx + bw / 2, bw, .36);
    var c = g(gg, { filter: 'url(#kMuro)' });
    el('path', { d: 'M' + bx + ' ' + APOYO + ' L' + (bx + 4) + ' ' + (APOYO - 15) + ' Q' + (bx + 5) + ' ' + (APOYO - 19) + ' ' + (bx + 10) + ' ' + (APOYO - 19) + ' L' + (bx + bw - 10) + ' ' + (APOYO - 19) + ' Q' + (bx + bw - 5) + ' ' + (APOYO - 19) + ' ' + (bx + bw - 4) + ' ' + (APOYO - 15) + ' L' + (bx + bw) + ' ' + APOYO + ' Z', fill: 'url(#kHierro)', stroke: '#10151a', 'stroke-width': .8 }, c);
    el('line', { x1: bx + 9, y1: APOYO - 17.6, x2: bx + bw - 9, y2: APOYO - 17.6, stroke: '#8a97a3', 'stroke-width': 1, opacity: .7 }, c);
    el('rect', { x: x - 6, y: top, width: 12, height: APOYO - 19 - top, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, c);
    el('rect', { x: x - 6, y: top, width: 12, height: 3, rx: 1.5, fill: '#dfe5e9' }, c);
    el('path', { d: 'M' + (x - 12) + ' ' + (APOYO - 19) + ' l3 -9 l18 0 l3 9 z', fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, c);
    return gg;
  };
  // Pinza de tres dedos con varilla hasta la nuez. (xn, y): nuez en la varilla del soporte; xo: eje del objeto; ro: radio del objeto.
  K.pinza = function (p, o) {
    var gg = g(p, { filter: 'url(#kMuroC)' }), y = o.y, xn = o.xn, xo = o.xo, ro = o.ro, dir = xo < xn ? -1 : 1;
    var xa = xo - dir * (ro + 26);          // articulación de la mordaza
    el('rect', { x: Math.min(xa, xn + dir * 22), y: y - 4.5, width: Math.abs(xn + dir * 22 - xa), height: 9, fill: 'url(#kCromoV)', stroke: '#4d5963', 'stroke-width': .6 }, gg);
    // cuerpo de la mordaza y dedos forrados
    el('rect', { x: xa - 9, y: y - 11, width: 18, height: 22, rx: 3, fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .7 }, gg);
    el('circle', { cx: xa, cy: y, r: 3.4, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .5 }, gg);
    // tornillo de apriete (mariposa) arriba
    el('rect', { x: xa - 2.5, y: y - 24, width: 5, height: 14, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .5 }, gg);
    el('path', { d: 'M' + (xa - 11) + ' ' + (y - 30) + ' q11 -8 22 0 q-5 7 -11 6 q-6 1 -11 -6 z', fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .6 }, gg);
    return gg;
  };
  // Dedos de la pinza por delante del objeto (se dibujan después del objeto)
  K.dedos = function (p, o) {
    var gg = g(p), y = o.y, xo = o.xo, ro = o.ro, dir = o.xo < o.xn ? -1 : 1, xa = xo - dir * (ro + 26);
    el('path', { d: 'M' + xa + ' ' + (y - 5) + ' L' + (xo - dir * (ro + 2)) + ' ' + (y - 6.5) + ' L' + (xo + dir * (ro + 7)) + ' ' + (y - 6.5) + ' L' + (xo + dir * (ro + 7)) + ' ' + (y + 6.5) + ' L' + (xo - dir * (ro + 2)) + ' ' + (y + 6.5) + ' L' + xa + ' ' + (y + 5) + ' Z', fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .7 }, gg);
    el('rect', { x: Math.min(xo - dir * (ro + 2), xo + dir * (ro + 7)), y: y - 6.5, width: 2 * ro + 9, height: 2.2, fill: '#fff', opacity: .6 }, gg);
    // forro de corcho en los extremos
    el('rect', { x: xo + dir * (ro + 2) - (dir < 0 ? 6 : 0), y: y - 8, width: 6, height: 16, rx: 1.5, fill: '#b98f5b', stroke: '#7a5a34', 'stroke-width': .5 }, gg);
    el('rect', { x: xo - dir * (ro + 2) - (dir < 0 ? 0 : 6), y: y - 8, width: 6, height: 16, rx: 1.5, fill: '#b98f5b', stroke: '#7a5a34', 'stroke-width': .5 }, gg);
    return gg;
  };

  // ───────────────────── Placa calefactora con agitador ─────────────────────
  // (x, y): centro de la base en la encimera. Cuerpo 330 × 126 px; la cara de arriba de la placa queda en y − 140.
  K.placa = function (p, o) {
    var x = o.x, y = o.y || APOYO, w = 330, gg = g(p), TOP = y - 140;
    K.sombra(gg, x, w, .36);
    var c = g(gg, { filter: 'url(#kMuro)' });
    [x - w / 2 + 22, x + w / 2 - 50].forEach(function (tx) { el('rect', { x: tx, y: y - 8, width: 28, height: 8, rx: 2, fill: '#15191d' }, c); });
    // cuerpo de aluminio lacado, más estrecho arriba
    el('path', { d: 'M' + (x - w / 2) + ' ' + (y - 8) + ' L' + (x - w / 2) + ' ' + (y - 70) + ' Q' + (x - w / 2) + ' ' + (y - 84) + ' ' + (x - w / 2 + 18) + ' ' + (y - 96) + ' L' + (x - w / 2 + 44) + ' ' + (y - 120) + ' L' + (x + w / 2 - 44) + ' ' + (y - 120) + ' L' + (x + w / 2 - 18) + ' ' + (y - 96) + ' Q' + (x + w / 2) + ' ' + (y - 84) + ' ' + (x + w / 2) + ' ' + (y - 70) + ' L' + (x + w / 2) + ' ' + (y - 8) + ' Z', fill: 'url(#kEsmalteH)', stroke: '#7c8a96', 'stroke-width': .9 }, c);
    el('path', { d: 'M' + (x - w / 2) + ' ' + (y - 8) + ' L' + (x - w / 2) + ' ' + (y - 70) + ' Q' + (x - w / 2) + ' ' + (y - 84) + ' ' + (x - w / 2 + 18) + ' ' + (y - 96) + ' L' + (x - w / 2 + 44) + ' ' + (y - 120) + ' L' + (x + w / 2 - 44) + ' ' + (y - 120) + ' L' + (x + w / 2 - 18) + ' ' + (y - 96) + ' Q' + (x + w / 2) + ' ' + (y - 84) + ' ' + (x + w / 2) + ' ' + (y - 70) + ' L' + (x + w / 2) + ' ' + (y - 8) + ' Z', fill: 'url(#kEsmalte)', opacity: .5 }, gg);
    // cuello y placa vitrocerámica blanca con aro de acero
    el('rect', { x: x - 118, y: y - 131, width: 236, height: 12, fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .7 }, c);
    el('rect', { x: x - 142, y: TOP, width: 284, height: 10, rx: 2.5, fill: 'url(#kCeran)', stroke: '#7c8a96', 'stroke-width': .8 }, c);
    el('rect', { x: x - 140, y: TOP + .8, width: 280, height: 1.8, rx: .9, fill: '#fff' }, gg);
    el('rect', { x: x - 142, y: TOP + 7.5, width: 284, height: 2.5, fill: '#69747e', opacity: .5 }, gg);
    // panel frontal
    var py = y - 78;
    el('rect', { x: x - w / 2 + 12, y: py, width: w - 24, height: 60, rx: 7, fill: 'url(#kCajaOsc)', stroke: '#10151a', 'stroke-width': .8 }, gg);
    el('rect', { x: x - w / 2 + 14, y: py + 1.5, width: w - 28, height: 1.5, fill: '#fff', opacity: .25 }, gg);
    function mando(cx, giro, rot, sub, enc) {
      var cy = py + 30;
      // escala impresa alrededor
      for (var i = 0; i <= 9; i++) { var a = 135 + i * 30, q1 = pol(cx, cy, 24.5, a), q2 = pol(cx, cy, i % 3 === 0 ? 29.5 : 27.5, a); el('line', { x1: f(q1[0]), y1: f(q1[1]), x2: f(q2[0]), y2: f(q2[1]), stroke: '#dfe6ec', 'stroke-width': i % 3 === 0 ? 1.4 : .9 }, gg); }
      el('circle', { cx: cx + 1.5, cy: cy + 2.5, r: 21, fill: '#000', opacity: .45, filter: 'url(#kS2)' }, gg);
      el('circle', { cx: cx, cy: cy, r: 21, fill: 'url(#kBiselOsc)', stroke: '#07090b', 'stroke-width': .8 }, gg);
      el('circle', { cx: cx, cy: cy, r: 16, fill: '#262d33', stroke: '#4b555e', 'stroke-width': .7 }, gg);
      for (var k = 0; k < 24; k++) { var b1 = pol(cx, cy, 17.2, k * 15), b2 = pol(cx, cy, 20.4, k * 15); el('line', { x1: f(b1[0]), y1: f(b1[1]), x2: f(b2[0]), y2: f(b2[1]), stroke: '#0b0e11', 'stroke-width': 1.2 }, gg); }
      var i1 = pol(cx, cy, 6, giro), i2 = pol(cx, cy, 20, giro);
      el('line', { x1: f(i1[0]), y1: f(i1[1]), x2: f(i2[0]), y2: f(i2[1]), stroke: '#fff', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, gg);
      txt(gg, cx + 36, cy - 6, rot, { 'font-size': 10.5, 'font-weight': 700, fill: '#eef2f5', 'letter-spacing': .8 });
      txt(gg, cx + 36, cy + 8, sub, { 'font-size': 9, fill: '#b9c4cd' });
      el('circle', { cx: cx + 41, cy: cy + 19, r: 4, fill: enc ? 'url(#kLed)' : 'url(#kLedOff)', stroke: '#0b0e11', 'stroke-width': .6 }, gg);
      if (enc) el('circle', { cx: cx + 41, cy: cy + 19, r: 8, fill: '#ff9a2e', opacity: .35, filter: 'url(#kS2)' }, gg);
    }
    mando(x - 112, o.calor == null ? 135 : 135 + o.calor * 270, 'CALOR', o.calor ? 'encendida' : 'apagada', !!o.calor);
    mando(x + 26, o.agita == null ? 135 : 135 + o.agita * 270, 'AGITAR', o.agita ? 'girando' : 'parado', !!o.agita);
    // aviso de superficie caliente
    if (o.caliente) {
      var hx = x + 138, hy = py + 30;
      el('path', { d: 'M' + hx + ' ' + (hy - 12) + ' l12 21 l-24 0 z', fill: '#ffcf3d', stroke: '#14202b', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gg);
      el('path', { d: 'M' + (hx - 4) + ' ' + (hy + 5) + ' q-2 -4 0 -7 q2 -3 0 -6 M' + hx + ' ' + (hy + 5) + ' q-2 -4 0 -7 q2 -3 0 -6 M' + (hx + 4) + ' ' + (hy + 5) + ' q-2 -4 0 -7 q2 -3 0 -6', fill: 'none', stroke: '#14202b', 'stroke-width': 1 }, gg);
      el('circle', { cx: hx, cy: hy + 19, r: 3.4, fill: 'url(#kBombilla)' }, gg); el('circle', { cx: hx, cy: hy + 19, r: 7, fill: '#e02a1f', opacity: .35, filter: 'url(#kS2)' }, gg);
      txt(gg, hx, hy - 17, 'HOT', { 'font-size': 7.5, 'font-weight': 800, fill: '#ffcf3d', 'text-anchor': 'middle', 'letter-spacing': .8 });
    }
    return { g: gg, top: TOP };
  };

  // ───────────────────── Termómetro de alcohol ─────────────────────
  // Vertical. (x, yb): eje y extremo del bulbo. 150 mm; escala de −10 a 110 °C, 1,83 px por grado.
  K.TERMO = { len: 300, y110: 276, y_10: 56, px: 220 / 120 };   // alturas sobre el extremo del bulbo
  K.yTermo = function (yb, t) { return yb - K.TERMO.y_10 - (t + 10) * K.TERMO.px; };
  K.termometro = function (p, o) {
    var x = o.x, yb = o.yb, T = o.T, gg = g(p), top = yb - K.TERMO.len, w = 7;
    el('path', { d: 'M' + (x - w) + ' ' + (top + 7) + ' Q' + (x - w) + ' ' + top + ' ' + x + ' ' + top + ' Q' + (x + w) + ' ' + top + ' ' + (x + w) + ' ' + (top + 7) + ' L' + (x + w) + ' ' + (yb - 26) + ' L' + (x + 5) + ' ' + (yb - 20) + ' L' + (x - 5) + ' ' + (yb - 20) + ' L' + (x - w) + ' ' + (yb - 26) + ' Z', fill: '#f7fafb', 'fill-opacity': .82, stroke: '#6f808d', 'stroke-width': .8 }, gg);
    // fondo amarillo de la escala (termómetro de varilla con esmalte posterior)
    el('rect', { x: x - 5.2, y: top + 14, width: 10.4, height: K.TERMO.len - 44, fill: '#fbf3c8', opacity: .95 }, gg);
    // escala
    for (var t = -10; t <= 110; t++) {
      var y = K.yTermo(yb, t), may = t % 10 === 0, med = t % 5 === 0;
      el('line', { x1: x - 5, y1: y, x2: x - 5 + (may ? 6.5 : med ? 4.6 : 3), y2: y, stroke: '#0f1a24', 'stroke-width': may ? .8 : .5 }, gg);
    }
    // capilar y columna
    el('rect', { x: x + 1.6, y: top + 16, width: 1.6, height: K.TERMO.len - 40, fill: '#dfe7ec' }, gg);
    var yT = K.yTermo(yb, T);
    el('rect', { x: x + 1.6, y: yT, width: 1.6, height: yb - 20 - yT, fill: '#d8231b' }, gg);
    // bulbo
    el('path', { d: 'M' + (x - 5) + ' ' + (yb - 20) + ' L' + (x + 5) + ' ' + (yb - 20) + ' L' + (x + 5) + ' ' + (yb - 5) + ' Q' + (x + 5) + ' ' + yb + ' ' + x + ' ' + yb + ' Q' + (x - 5) + ' ' + yb + ' ' + (x - 5) + ' ' + (yb - 5) + ' Z', fill: 'url(#kRojoAlc)', stroke: '#6f808d', 'stroke-width': .8 }, gg);
    // vidrio: brillo
    el('rect', { x: x - w + 1.6, y: top + 6, width: 1.7, height: K.TERMO.len - 34, rx: .8, fill: '#fff', opacity: .9 }, gg);
    el('rect', { x: x + w - 2.6, y: top + 6, width: 1.2, height: K.TERMO.len - 34, fill: '#6f808d', opacity: .3 }, gg);
    // anilla
    el('circle', { cx: x, cy: top - 3, r: 4, fill: 'none', stroke: '#8a98a4', 'stroke-width': 1.6 }, gg);
    return gg;
  };
  // Números de la escala (aparte: se dibujan al lado para que se lean, como en el esmalte del vidrio)
  K.termoNumeros = function (p, x, yb) {
    var gg = g(p);
    for (var t = -10; t <= 110; t += 10) txt(gg, x - 10, K.yTermo(yb, t) + 2.6, String(t).replace('-', '−'), { 'font-size': 7.4, 'font-weight': 650, 'text-anchor': 'end', fill: '#0f1a24' });
    return gg;
  };

  // ───────────────────── Erlenmeyer de 250 mL con tapón y tubo ─────────────────────
  // (x, yb): centro de la base. 170 px de base, 290 de alto, cuello de Ø 34 mm.
  K.erlenmeyer = function (p, o) {
    var x = o.x, yb = o.yb, gg = g(p), R = 85, rn = 33, H = 290, yc = yb - 196, yt = yb - H;   // yc: arranque del cuello
    var d = 'M' + (x - R + 10) + ' ' + yb + ' Q' + (x - R - 1) + ' ' + yb + ' ' + (x - R + 1) + ' ' + (yb - 12) + ' L' + (x - rn - 1) + ' ' + (yc + 6) + ' Q' + (x - rn) + ' ' + yc + ' ' + (x - rn) + ' ' + (yc - 8) + ' L' + (x - rn) + ' ' + (yt + 8) + ' Q' + (x - rn - 6) + ' ' + (yt + 4) + ' ' + (x - rn - 5) + ' ' + yt + ' L' + (x + rn + 5) + ' ' + yt + ' Q' + (x + rn + 6) + ' ' + (yt + 4) + ' ' + (x + rn) + ' ' + (yt + 8) + ' L' + (x + rn) + ' ' + (yc - 8) + ' Q' + (x + rn) + ' ' + yc + ' ' + (x + rn + 1) + ' ' + (yc + 6) + ' L' + (x + R - 1) + ' ' + (yb - 12) + ' Q' + (x + R + 1) + ' ' + yb + ' ' + (x + R - 10) + ' ' + yb + ' Z';
    el('path', { d: d, fill: '#f7fbfd', 'fill-opacity': .55, stroke: '#4a6377', 'stroke-width': 1.7, 'stroke-linejoin': 'round' }, gg);
    // grosor del vidrio: pared interior y fondo grueso
    el('path', { d: 'M' + (x - R + 6.5) + ' ' + (yb - 11) + ' L' + (x - rn + 2.6) + ' ' + (yc + 5) + ' L' + (x - rn + 2.6) + ' ' + (yt + 6) + ' M' + (x + R - 6.5) + ' ' + (yb - 11) + ' L' + (x + rn - 2.6) + ' ' + (yc + 5) + ' L' + (x + rn - 2.6) + ' ' + (yt + 6), fill: 'none', stroke: '#8fa9ba', 'stroke-width': .8, opacity: .8 }, gg);
    el('path', { d: 'M' + (x - R + 7) + ' ' + (yb - 7) + ' Q' + x + ' ' + (yb - 11) + ' ' + (x + R - 7) + ' ' + (yb - 7), fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1, opacity: .8 }, gg);
    el('path', { d: 'M' + (x - R + 10) + ' ' + (yb - 1.6) + ' L' + (x + R - 10) + ' ' + (yb - 1.6), stroke: '#fff', 'stroke-width': 1.6, opacity: .7 }, gg);
    // brillos a lo largo del cono (luz arriba-izquierda) y sombra propia a la derecha
    el('path', { d: 'M' + (x - R + 17) + ' ' + (yb - 22) + ' L' + (x - rn + 8) + ' ' + (yc + 12), stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, gg);
    el('path', { d: 'M' + (x - R + 30) + ' ' + (yb - 20) + ' L' + (x - rn + 15) + ' ' + (yc + 30), stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: .5 }, gg);
    el('path', { d: 'M' + (x + R - 14) + ' ' + (yb - 20) + ' L' + (x + rn - 5.5) + ' ' + (yc + 12), stroke: '#5d7486', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .22 }, gg);
    el('rect', { x: x - rn + 5, y: yt + 12, width: 3.6, height: yc - yt - 22, rx: 1.8, fill: '#fff', opacity: .8 }, gg);
    // rótulo esmaltado
    var e = g(gg, { opacity: .92 });
    el('rect', { x: x - 30, y: yb - 92, width: 60, height: 36, rx: 4, fill: '#fff', opacity: .82 }, e);
    txt(e, x, yb - 76, '250 mL', { 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle', fill: '#14305c' });
    txt(e, x, yb - 63, 'Boro 3.3', { 'font-size': 8, 'text-anchor': 'middle', fill: '#14305c' });
    return { g: gg, yt: yt, yc: yc, rn: rn };
  };
  // Tapón de goma horadado y codo de vidrio. (x, yt): boca del matraz.
  K.tapon = function (p, o) {
    var x = o.x, yt = o.yt, gg = g(p);
    // tubo de vidrio acodado: baja por el tapón y sale hacia la izquierda
    var yh = yt - 62, xi = x - (o.largo || 46);
    el('path', { d: 'M' + x + ' ' + (yt + 34) + ' L' + x + ' ' + (yh + 10) + ' Q' + x + ' ' + yh + ' ' + (x - 10) + ' ' + yh + ' L' + xi + ' ' + yh, fill: 'none', stroke: '#5d7486', 'stroke-width': 9, 'stroke-linecap': 'butt' }, gg);
    el('path', { d: 'M' + x + ' ' + (yt + 34) + ' L' + x + ' ' + (yh + 10) + ' Q' + x + ' ' + yh + ' ' + (x - 10) + ' ' + yh + ' L' + xi + ' ' + yh, fill: 'none', stroke: '#eef4f7', 'stroke-width': 7, 'stroke-linecap': 'butt' }, gg);
    el('path', { d: 'M' + x + ' ' + (yt + 34) + ' L' + x + ' ' + (yh + 10) + ' Q' + x + ' ' + yh + ' ' + (x - 10) + ' ' + yh + ' L' + xi + ' ' + yh, fill: 'none', stroke: '#c3d2dc', 'stroke-width': 3.4, opacity: .7 }, gg);
    el('path', { d: 'M' + (x - 2.4) + ' ' + (yt + 30) + ' L' + (x - 2.4) + ' ' + (yh + 10) + ' Q' + (x - 2.4) + ' ' + (yh - 2.4) + ' ' + (x - 10) + ' ' + (yh - 2.4) + ' L' + xi + ' ' + (yh - 2.4), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .95 }, gg);
    // tapón troncocónico de goma: mitad dentro del cuello, mitad fuera
    el('path', { d: 'M' + (x - 33) + ' ' + (yt - 30) + ' Q' + x + ' ' + (yt - 33) + ' ' + (x + 33) + ' ' + (yt - 30) + ' L' + (x + 27) + ' ' + (yt + 28) + ' L' + (x - 27) + ' ' + (yt + 28) + ' Z', fill: 'url(#kGomaRoja)', stroke: '#4a1109', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (x - 32) + ' ' + (yt - 28.5) + ' Q' + x + ' ' + (yt - 31.5) + ' ' + (x + 32) + ' ' + (yt - 28.5), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: .35 }, gg);
    el('ellipse', { cx: x, cy: yt - 31, rx: 6.5, ry: 1.5, fill: '#3b0e07' }, gg);
    // el tubo, por delante del tapón, de la cara de arriba hacia fuera
    el('path', { d: 'M' + x + ' ' + (yt - 31) + ' L' + x + ' ' + (yh + 10), fill: 'none', stroke: '#5d7486', 'stroke-width': 9 }, gg);
    el('path', { d: 'M' + x + ' ' + (yt - 30) + ' L' + x + ' ' + (yh + 9), fill: 'none', stroke: '#eef4f7', 'stroke-width': 7 }, gg);
    el('path', { d: 'M' + (x - 2.4) + ' ' + (yt - 30) + ' L' + (x - 2.4) + ' ' + (yh + 9), fill: 'none', stroke: '#fff', 'stroke-width': 1.3 }, gg);
    return { g: gg, xs: xi, ys: yh };
  };

  // Llave de paso de vidrio/PTFE en línea (Gay-Lussac). (x, y): centro; tubo horizontal.
  K.llavePaso = function (p, o) {
    var x = o.x, y = o.y, gg = g(p, { filter: 'url(#kMuroC)' });
    el('rect', { x: x - 26, y: y - 5, width: 52, height: 10, fill: '#eef4f7', stroke: '#5d7486', 'stroke-width': .9 }, gg);
    for (var i = 0; i < 3; i++) { el('path', { d: 'M' + (x - 26 - i * 7) + ' ' + (y - 4.5) + ' l-7 1.6 l0 5.8 l7 1.6 z', fill: '#eef4f7', stroke: '#5d7486', 'stroke-width': .6 }, gg); el('path', { d: 'M' + (x + 26 + i * 7) + ' ' + (y - 4.5) + ' l7 1.6 l0 5.8 l-7 1.6 z', fill: '#eef4f7', stroke: '#5d7486', 'stroke-width': .6 }, gg); }
    el('rect', { x: x - 10, y: y - 13, width: 20, height: 26, rx: 4, fill: '#f4f8fa', stroke: '#5d7486', 'stroke-width': .9 }, gg);
    el('rect', { x: x - 7.5, y: y - 10, width: 2.4, height: 20, rx: 1.2, fill: '#fff' }, gg);
    // macho de PTFE con maneta: en línea = abierta; atravesada = cerrada
    var m = g(gg, { transform: 'rotate(' + (o.pos === 'abierta' ? 0 : 90) + ' ' + x + ' ' + y + ')' });
    el('rect', { x: x - 27, y: y - 5.5, width: 54, height: 11, rx: 5.5, fill: 'url(#kAzul)', stroke: '#0c3c66', 'stroke-width': .8 }, m);
    el('rect', { x: x - 23, y: y - 3.8, width: 46, height: 2, rx: 1, fill: '#fff', opacity: .5 }, m);
    el('circle', { cx: x, cy: y, r: 4.6, fill: '#0f4a7c', stroke: '#082c4c', 'stroke-width': .6 }, gg);
    el('circle', { cx: x - 1.3, cy: y - 1.5, r: 1.4, fill: '#fff', opacity: .6 }, gg);
    return gg;
  };

  // ───────────────────── Vaso de 1 L con el baño ─────────────────────
  // Devuelve capas para intercalar lo que va dentro: fondo (pared trasera), y luego frente(...) con agua y vidrio delantero.
  K.vasoGrande = function (p, o) {
    var x = o.x, yb = o.yb, W = 210, H = 290, xl = x - W / 2, xr = x + W / 2, yt = yb - H, gg = g(p);
    // pared trasera: borde elíptico apenas visto
    el('path', { d: 'M' + xl + ' ' + (yt + 4) + ' Q' + x + ' ' + (yt - 1) + ' ' + xr + ' ' + (yt + 4), fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1, opacity: .6 }, gg);
    el('rect', { x: xl + 3, y: yt + 4, width: W - 6, height: H - 8, fill: '#f3f8fb', opacity: .28 }, gg);
    return { g: gg, xl: xl, xr: xr, yt: yt, W: W, H: H, x: x, yb: yb };
  };
  K.vasoFrente = function (p, v, o) {
    var gg = g(p), xl = v.xl, xr = v.xr, yt = v.yt, yb = v.yb, x = v.x, ya = o.nivel;
    if (ya != null) {
      // agua: cuerpo, borde del menisco contra el vidrio y línea de superficie (con el hoyo del remolino si se agita)
      var sup = o.remolino
        ? 'M' + (xl + 4) + ' ' + (ya - 2) + ' Q' + (xl + 9) + ' ' + ya + ' ' + (xl + 16) + ' ' + ya + ' L' + (x - 34) + ' ' + ya + ' Q' + (x - 14) + ' ' + ya + ' ' + x + ' ' + (ya + 13) + ' Q' + (x + 14) + ' ' + ya + ' ' + (x + 34) + ' ' + ya + ' L' + (xr - 16) + ' ' + ya + ' Q' + (xr - 9) + ' ' + ya + ' ' + (xr - 4) + ' ' + (ya - 2)
        : 'M' + (xl + 4) + ' ' + (ya - 2) + ' Q' + (xl + 9) + ' ' + ya + ' ' + (xl + 16) + ' ' + ya + ' L' + (xr - 16) + ' ' + ya + ' Q' + (xr - 9) + ' ' + ya + ' ' + (xr - 4) + ' ' + (ya - 2);
      el('path', { d: sup + ' L' + (xr - 4) + ' ' + (yb - 12) + ' Q' + (xr - 4) + ' ' + (yb - 6) + ' ' + (xr - 12) + ' ' + (yb - 6) + ' L' + (xl + 12) + ' ' + (yb - 6) + ' Q' + (xl + 4) + ' ' + (yb - 6) + ' ' + (xl + 4) + ' ' + (yb - 12) + ' Z', fill: o.caliente ? 'url(#kAguaCal)' : 'url(#kAgua)' }, gg);
      el('path', { d: sup, fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .9 }, gg);
      el('path', { d: sup, fill: 'none', stroke: '#4f86b3', 'stroke-width': .8, opacity: .7, transform: 'translate(0,2)' }, gg);
    }
    if (o.dentro) o.dentro(gg);
    // vidrio delantero: paredes con grosor, fondo, pico, reflejos
    el('path', { d: 'M' + (xl - 5) + ' ' + (yt - 1) + ' Q' + (xl - 1) + ' ' + (yt + 1) + ' ' + xl + ' ' + (yt + 7) + ' L' + xl + ' ' + (yb - 14) + ' Q' + xl + ' ' + yb + ' ' + (xl + 14) + ' ' + yb + ' L' + (xr - 14) + ' ' + yb + ' Q' + xr + ' ' + yb + ' ' + xr + ' ' + (yb - 14) + ' L' + xr + ' ' + (yt + 7) + ' Q' + (xr + 1) + ' ' + (yt + 1) + ' ' + (xr + 4) + ' ' + (yt - 1), fill: 'none', stroke: '#5d7486', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (xl + 4) + ' ' + (yt + 6) + ' L' + (xl + 4) + ' ' + (yb - 13) + ' Q' + (xl + 4) + ' ' + (yb - 6) + ' ' + (xl + 13) + ' ' + (yb - 6) + ' L' + (xr - 13) + ' ' + (yb - 6) + ' Q' + (xr - 4) + ' ' + (yb - 6) + ' ' + (xr - 4) + ' ' + (yb - 13) + ' L' + (xr - 4) + ' ' + (yt + 6), fill: 'none', stroke: '#8fa9ba', 'stroke-width': .8, opacity: .85 }, gg);
    el('rect', { x: xl, y: yt + 4, width: xr - xl, height: yb - yt - 6, fill: 'url(#kVidrio)', opacity: .55 }, gg);
    el('rect', { x: xl + 17, y: yt + 16, width: 6, height: yb - yt - 44, rx: 3, fill: '#fff', opacity: .55 }, gg);
    el('rect', { x: xl + 27, y: yt + 30, width: 2, height: yb - yt - 80, rx: 1, fill: '#fff', opacity: .4 }, gg);
    el('path', { d: 'M' + (xl + 14) + ' ' + (yb - 2) + ' L' + (xr - 14) + ' ' + (yb - 2), stroke: '#fff', 'stroke-width': 1.5, opacity: .7 }, gg);
    // graduación esmaltada (a la izquierda, para que no la tape el termómetro)
    var e = g(gg, { opacity: .95 });
    [200, 400, 600, 800].forEach(function (vv) { var yy = yb - 6 - vv * .29; el('line', { x1: xl + 36, y1: yy, x2: xl + 60, y2: yy, stroke: '#fff', 'stroke-width': 1.7 }, e); txt(e, xl + 64, yy + 3.4, String(vv), { 'font-size': 9.5, fill: '#fff', 'font-weight': 700 }); });
    [100, 300, 500, 700].forEach(function (vv) { var yy = yb - 6 - vv * .29; el('line', { x1: xl + 36, y1: yy, x2: xl + 50, y2: yy, stroke: '#fff', 'stroke-width': 1.2 }, e); });
    txt(e, xl + 36, yb - 6 - 880 * .29, '1000 mL', { 'font-size': 9.5, fill: '#fff', 'font-weight': 700 });
    return gg;
  };
  // Cubito de hielo flotando (sobresale un 9 %)
  K.hielo = function (p, x, y, w, h, rot) {
    var gg = g(p, { transform: 'rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')' });
    el('rect', { x: x - w / 2, y: y - h * .09, width: w, height: h, rx: 5, fill: 'url(#kHielo)', stroke: '#8fb9da', 'stroke-width': 1 }, gg);
    el('rect', { x: x - w / 2 + 1.2, y: y - h * .09 + 1.2, width: w - 2.4, height: h - 2.4, rx: 4, fill: 'none', stroke: '#fff', 'stroke-width': 1.4 }, gg);
    el('path', { d: 'M' + (x - w / 2 + 6) + ' ' + (y + h * .2) + ' l' + (w * .3) + ' ' + (h * .3) + ' l' + (w * .2) + ' -' + (h * .15), fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: .8 }, gg);
    el('rect', { x: x - w / 2 + 4, y: y - h * .09 + 3, width: w * .45, height: 3, rx: 1.5, fill: '#fff', opacity: .95 }, gg);
    return gg;
  };
  // Imán agitador de PTFE
  K.iman = function (p, x, y, girando) {
    var gg = g(p);
    if (girando) el('ellipse', { cx: x, cy: y - 5, rx: 30, ry: 6, fill: '#fff', opacity: .35, filter: 'url(#kS2)' }, gg);
    el('rect', { x: x - (girando ? 17 : 26), y: y - 10, width: girando ? 34 : 52, height: 10, rx: 5, fill: '#fdfefe', stroke: '#93a3ae', 'stroke-width': .8 }, gg);
    el('rect', { x: x - (girando ? 13 : 22), y: y - 8.4, width: girando ? 26 : 44, height: 2, rx: 1, fill: '#fff' }, gg);
    el('rect', { x: x - 2.5, y: y - 10.6, width: 5, height: 11.2, rx: 2, fill: '#eef2f5', stroke: '#93a3ae', 'stroke-width': .6 }, gg);
    return gg;
  };

  // ───────────────────── Cronómetro de sobremesa ─────────────────────
  K.crono = function (p, o) {
    var x = o.x, y = o.y || APOYO, w = 120, h = 78, gg = g(p);
    if (!o.pared) K.sombra(gg, x, w, .3);
    var c = g(gg, { filter: 'url(#kMuro)' }), x0 = x - w / 2, y0 = y - h;
    el('rect', { x: x0, y: y0, width: w, height: h, rx: 8, fill: 'url(#kCaja)', stroke: '#7c8a96', 'stroke-width': .9 }, c);
    el('rect', { x: x0 + 3, y: y0 + 2, width: w - 6, height: 2, rx: 1, fill: '#fff' }, gg);
    el('rect', { x: x0 + 19, y: y0 + 10, width: w - 38, height: 38, rx: 3, fill: '#0c1013' }, gg);
    el('rect', { x: x0 + 21.5, y: y0 + 12.5, width: w - 43, height: 33, rx: 2, fill: 'url(#kLCD)' }, gg);
    K.lcd(gg, x0 + w - 27, y0 + 18, o.t, 22);
    txt(gg, x, y0 + 62, 'TIEMPO × 10', { 'font-size': 9.5, 'font-weight': 700, 'letter-spacing': 1.2, 'text-anchor': 'middle' });
    txt(gg, x, y0 + 73, 'min : s', { 'font-size': 8, 'text-anchor': 'middle', fill: '#55616b' });
    return gg;
  };

  // ───────────────────── Gráfica en papel milimetrado ─────────────────────
  K.grafica = function (svg, o) {
    var W = o.W, H = o.H, m = o.m || { l: 58, r: 18, t: 16, b: 44 }, gg = g(svg);
    var X = function (v) { return m.l + (v - o.x0) / (o.x1 - o.x0) * (W - m.l - m.r); }, Y = function (v) { return H - m.b - (v - o.y0) / (o.y1 - o.y0) * (H - m.t - m.b); };
    el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: '#fffefb', stroke: '#8796a3', 'stroke-width': 1 }, gg);
    var v;
    for (v = o.x0; v <= o.x1 + 1e-9; v += o.dxm) el('line', { x1: X(v), y1: m.t, x2: X(v), y2: H - m.b, stroke: '#c9a27a', 'stroke-width': .5, opacity: .45 }, gg);
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.dym) el('line', { x1: m.l, y1: Y(v), x2: W - m.r, y2: Y(v), stroke: '#c9a27a', 'stroke-width': .5, opacity: .45 }, gg);
    for (v = o.x0; v <= o.x1 + 1e-9; v += o.dx) { el('line', { x1: X(v), y1: m.t, x2: X(v), y2: H - m.b + 5, stroke: '#b8895c', 'stroke-width': .9, opacity: .7 }, gg); txt(gg, X(v), H - m.b + 20, (o.fx ? o.fx(v) : String(v)).replace('-', '−'), { 'text-anchor': 'middle', 'font-size': o.fs || 15 }); }
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.dy) { el('line', { x1: m.l - 5, y1: Y(v), x2: W - m.r, y2: Y(v), stroke: '#b8895c', 'stroke-width': .9, opacity: .7 }, gg); txt(gg, m.l - 9, Y(v) + 5, String(v), { 'text-anchor': 'end', 'font-size': o.fs || 15 }); }
    txt(gg, o.ejeXfin ? W - m.r : (m.l + W - m.r) / 2, H - 6, o.ejeX, o.ejeXfin ? { 'text-anchor': 'end', 'font-size': o.fs || 15, 'font-weight': 650 } : { 'text-anchor': 'middle', 'font-size': o.fs || 15, 'font-weight': 650 });
    var ty = txt(gg, 0, 0, o.ejeY, { 'text-anchor': 'middle', 'font-size': o.fs || 15, 'font-weight': 650, transform: 'translate(16,' + ((m.t + H - m.b) / 2) + ') rotate(-90)' });
    return { g: gg, X: X, Y: Y };
  };
  K.punto = function (p, x, y, ex, ey) {
    if (ex) el('line', { x1: x - ex, y1: y, x2: x + ex, y2: y, stroke: '#14305c', 'stroke-width': 1.2 }, p);
    if (ey) el('line', { x1: x, y1: y - ey, x2: x, y2: y + ey, stroke: '#14305c', 'stroke-width': 1.2 }, p);
    el('circle', { cx: x, cy: y, r: 4.6, fill: '#14305c', stroke: '#fff', 'stroke-width': 1.4 }, p);
  };
})();
