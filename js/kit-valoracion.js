/*
 * Material nuevo para la práctica de valoración ácido-base (boceto, 2026-12-13).
 * Mismo lenguaje que la biblioteca: cada pieza se dibuja a 2 px = 1 mm en su
 * propio origen, vista frontal, luz arriba a la izquierda. En el banco se coloca
 * con K.pieza(p, x, y, ESC): la bureta mide 66 cm, así que el banco va a 0,6 px/mm
 * (ESC = 0,3 sobre los 2 px/mm de la biblioteca). Encimera en y = 552.
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, txt = K.txt, g = K.g, APOYO = 552, n = 0;
  var AZUL = '#1b3f86', TINTA = '#14202b';

  K.defsVal = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops) {
      var gr = el('linearGradient', horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    // vidrio de borosilicato visto como cilindro (luz arriba-izquierda)
    grad('vTubo', true, [[0, '#3f5b70', .75], [.06, '#8fa9ba', .45], [.14, '#ffffff', .85], [.22, '#ffffff', .15], [.7, '#e6eff5', .06], [.84, '#ffffff', .4], [.92, '#90a8b8', .45], [1, '#3d596e', .8]]);
    grad('vLiq', true, [[0, '#8fb8d6', .7], [.15, '#cfe3f1', .55], [.5, '#dcebf5', .45], [.85, '#bcd6e9', .55], [1, '#82accb', .75]]);
    grad('vPTFE', false, [[0, '#ffffff'], [.35, '#f2f4f5'], [.75, '#d9dfe3'], [1, '#b4bec6']]);
    grad('vPTFEh', true, [[0, '#c3cbd1'], [.25, '#ffffff'], [.6, '#eef1f3'], [1, '#b0bac2']]);
    grad('vPE', true, [[0, '#b9c1c4', .95], [.08, '#e7ebea', .92], [.22, '#fbfbf8', .9], [.5, '#f1f2ee', .85], [.8, '#dde1de', .9], [1, '#a9b2b6', .95]]);
    grad('vTapaAzul', true, [[0, '#0d2c63'], [.18, '#2f6cc0'], [.32, '#5b93de'], [.5, '#245cb0'], [.85, '#163f86'], [1, '#0b2452']]);
    grad('vTapaNegra', true, [[0, '#07090b'], [.2, '#3b434a'], [.35, '#596169'], [.55, '#22282d'], [1, '#07090b']]);
    grad('vAmbar', true, [[0, '#3c1a05', .95], [.12, '#8a4a12', .9], [.24, '#d08a3c', .8], [.34, '#a35e1b', .85], [.8, '#7a3e0c', .9], [1, '#2f1403', .95]]);
    grad('vGomaNegra', true, [[0, '#050607'], [.22, '#30363b'], [.34, '#4d555c'], [.6, '#1b1f23'], [1, '#050607']]);
    grad('vGomaRoja', true, [[0, '#4a0d07'], [.2, '#a1301f'], [.34, '#d4553b'], [.6, '#8c2414'], [1, '#3d0904']]);
    grad('vEsmalte', false, [[0, '#ffffff'], [.6, '#f3f5f6'], [1, '#d4dbe0']]);
    grad('vEsmalteH', true, [[0, '#c2cbd2'], [.08, '#f5f7f8'], [.5, '#ffffff'], [.92, '#e2e7eb'], [1, '#a8b3bc']]);
    grad('vCaja', false, [[0, '#fbfcfc'], [.1, '#eef1f3'], [.8, '#d3d9de'], [1, '#aeb8c0']]);
    grad('vPanel', false, [[0, '#2b333a'], [1, '#14191d']]);
    grad('vLCD', false, [[0, '#b9c6b2'], [.15, '#d3dccb'], [1, '#c2ceba']]);
    grad('vHierro', false, [[0, '#4f6270'], [.12, '#2f3d48'], [.7, '#1f2830'], [1, '#10161b']]);
    grad('vCinc', false, [[0, '#f1f3f4'], [.15, '#cdd3d8'], [.6, '#9aa4ad'], [1, '#6d7882']]);
    grad('vElectrodo', true, [[0, '#1a1f24'], [.2, '#4a535b'], [.32, '#6b747c'], [.55, '#2a3036'], [1, '#0c0f12']]);
    grad('vKCl', true, [[0, '#8fa3b2', .7], [.2, '#ffffff', .8], [.5, '#e9f0f4', .4], [1, '#7f94a3', .75]]);
    grad('vCinta', false, [[0, '#f6eecf', .92], [1, '#e9dcae', .92]]);
    d.insertAdjacentHTML('beforeend',
      '<radialGradient id="vBulboPera" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#ef7a62"/><stop offset=".35" stop-color="#c33a24"/><stop offset=".8" stop-color="#7c160b"/><stop offset="1" stop-color="#4c0904"/></radialGradient>' +
      '<radialGradient id="vTetina" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a636b"/><stop offset=".45" stop-color="#22282d"/><stop offset="1" stop-color="#050607"/></radialGradient>' +
      '<radialGradient id="vGota" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e8f2f8" stop-opacity=".7"/><stop offset="1" stop-color="#7aa3c0" stop-opacity=".85"/></radialGradient>' +
      '<filter id="vBlur1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
      '<filter id="vBlur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>' +
      '<filter id="vBlur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>');
    return d;
  };

  // Coloca una pieza dibujada a 2 px/mm: (x, y) en el banco, escala s. «sombra»: sombra arrojada sobre la pared.
  K.pieza = function (p, x, y, s, sombra) {
    var o = g(p, sombra === false ? {} : { filter: 'url(#kMuroC)' });
    return g(o, { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
  };

  // Color de la fenolftaleína según el pH (incolora < 8,2; rosa; fucsia > 10)
  K.colorFenol = function (pH) {
    if (pH < 8) return { r: 226, g: 92, b: 160, a: 0 };
    var a = Math.max(0, Math.min(1, (pH - 8.2) / 1.8)), b0 = Math.min(1, (pH - 8) / .2);
    return { r: 232 - a * 30, g: 110 - a * 78, b: 170 - a * 30, a: .1 * b0 + .62 * a };
  };
  function rgba(c, k) { return 'rgba(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ',' + (c.a * (k == null ? 1 : k)).toFixed(3) + ')'; }
  K.rgba = rgba;

  // ───────────────────── Soporte de bureta ─────────────────────
  // Base de hierro esmaltado de 220 × 130 mm y varilla cromada de Ø 12 mm y 75 cm.
  // Origen: centro de la varilla en la cara de arriba de la base... no: en la encimera.
  K.soporteBureta = function (p, o) {
    o = o || {}; var gg = g(p), H = o.alto || 1500, bx0 = -300, bx1 = 140, hb = 26;
    el('ellipse', { cx: (bx0 + bx1) / 2 + 10, cy: 8, rx: (bx1 - bx0) / 2 + 14, ry: 10, fill: '#1f2e3a', opacity: .3, filter: 'url(#vBlur6)' }, gg);
    // base: canto frontal biselado y tacos
    el('rect', { x: bx0 + 16, y: -4, width: 34, height: 4, rx: 1.5, fill: '#111' }, gg);
    el('rect', { x: bx1 - 50, y: -4, width: 34, height: 4, rx: 1.5, fill: '#111' }, gg);
    el('path', { d: 'M' + bx0 + ' -4 L' + (bx0 + 6) + ' ' + (-hb) + ' Q' + (bx0 + 8) + ' ' + (-hb - 4) + ' ' + (bx0 + 14) + ' ' + (-hb - 4) + ' L' + (bx1 - 14) + ' ' + (-hb - 4) + ' Q' + (bx1 - 8) + ' ' + (-hb - 4) + ' ' + (bx1 - 6) + ' ' + (-hb) + ' L' + bx1 + ' -4 Z', fill: 'url(#vHierro)', stroke: '#0b1014', 'stroke-width': 1.2 }, gg);
    el('line', { x1: bx0 + 12, y1: -hb - 2, x2: bx1 - 12, y2: -hb - 2, stroke: '#8fa1af', 'stroke-width': 1.6, opacity: .8 }, gg);
    el('line', { x1: bx0 + 8, y1: -hb + 7, x2: bx1 - 8, y2: -hb + 7, stroke: '#000', 'stroke-width': 1, opacity: .25 }, gg);
    // varilla roscada en la base, con su tuerca
    var c = g(gg);
    el('path', { d: 'M-22 ' + (-hb - 4) + ' l4 -12 l36 0 l4 12 z', fill: 'url(#kCromo)', stroke: '#46525c', 'stroke-width': 1 }, c);
    el('rect', { x: -12, y: -H, width: 24, height: H - hb - 14, fill: 'url(#kCromo)', stroke: '#46525c', 'stroke-width': 1 }, c);
    el('ellipse', { cx: 0, cy: -H, rx: 12, ry: 3, fill: '#e9eef1', stroke: '#46525c', 'stroke-width': 1 }, c);
    return { g: gg, hb: hb + 4 };
  };

  // Azulejo blanco bajo el matraz: 150 × 150 × 7 mm, visto de canto
  K.azulejo = function (p) {
    var gg = g(p);
    el('rect', { x: -150, y: -14, width: 300, height: 14, rx: 2.5, fill: 'url(#vEsmalte)', stroke: '#9aa6af', 'stroke-width': 1.2 }, gg);
    el('line', { x1: -147, y1: -12.4, x2: 147, y2: -12.4, stroke: '#fff', 'stroke-width': 2 }, gg);
    el('rect', { x: -150, y: -4, width: 300, height: 4, fill: '#d6c8b0', opacity: .55 }, gg);
    return gg;
  };

  // ───────────────────── Pinza doble para buretas ─────────────────────
  // Cuerpo de aluminio que abraza la varilla con tornillo de mariposa; mordaza con
  // muelle y almohadillas de PVC blanco. (0, 0): eje de la varilla; dx: eje de la bureta.
  K.pinzaBureta = function (p, o) {
    var gg = g(p), dx = o.dx, s = dx < 0 ? -1 : 1, rb = o.rb || 13;
    // brazos hacia la bureta (dos varillas planas, una encima de otra)
    [-9, 9].forEach(function (dy) { el('rect', { x: Math.min(0, dx + s * (rb + 34)), y: dy - 4, width: Math.abs(dx + s * (rb + 34)), height: 8, rx: 2, fill: 'url(#kCromoV)', stroke: '#4d5963', 'stroke-width': .8 }, gg); });
    // cuerpo central
    el('path', { d: 'M-30 -26 L30 -26 Q36 -26 36 -20 L36 20 Q36 26 30 26 L-30 26 Q-36 26 -36 20 L-36 -20 Q-36 -26 -30 -26 Z', fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': 1 }, gg);
    el('line', { x1: -32, y1: -23, x2: 32, y2: -23, stroke: '#fff', 'stroke-width': 1.6, opacity: .8 }, gg);
    // tornillo de mariposa por detrás (sale hacia el lado contrario)
    var t = -s * 36;
    el('rect', { x: Math.min(t, t - s * 22), y: -5, width: 22, height: 10, fill: 'url(#kCromoV)', stroke: '#4d5963', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (t - s * 22) + ' -24 q' + (-s * 10) + ' 6 ' + (-s * 10) + ' 24 q0 18 ' + (s * 10) + ' 24 q' + (-s * 4) + ' -12 0 -24 q' + (-s * 4) + ' -12 0 -24 z', fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .9 }, gg);
    // mordaza: dos palancas con muelle que abrazan la bureta
    var xb = dx;
    el('path', { d: 'M' + (xb + s * (rb + 34)) + ' -16 L' + (xb + s * (rb + 6)) + ' -14 L' + (xb + s * (rb + 6)) + ' 14 L' + (xb + s * (rb + 34)) + ' 16 Z', fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .9 }, gg);
    el('circle', { cx: xb + s * (rb + 26), cy: 0, r: 4, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .7 }, gg);
    return gg;
  };
  // Almohadillas de la mordaza por delante de la bureta
  K.pinzaBuretaDelante = function (p, o) {
    var gg = g(p), xb = o.dx, rb = o.rb || 13;
    el('path', { d: 'M' + (xb - rb - 9) + ' -13 Q' + xb + ' -18 ' + (xb + rb + 9) + ' -13 L' + (xb + rb + 9) + ' 13 Q' + xb + ' 18 ' + (xb - rb - 9) + ' 13 Z', fill: '#f3f5f6', stroke: '#8a959e', 'stroke-width': 1 }, gg);
    el('path', { d: 'M' + (xb - rb - 7) + ' -10 Q' + xb + ' -15 ' + (xb + rb + 7) + ' -10', fill: 'none', stroke: '#fff', 'stroke-width': 2 }, gg);
    el('path', { d: 'M' + (xb - rb - 7) + ' 10 Q' + xb + ' 15 ' + (xb + rb + 7) + ' 10', fill: 'none', stroke: '#b9c2c9', 'stroke-width': 1.5 }, gg);
    return gg;
  };

  // ───────────────────── Bureta de 50 mL, clase A, llave de PTFE ─────────────────────
  // Origen: punta de salida. Tubo Ø ext. 13,6 mm, int. 11,3 mm (1 mL = 10 mm = 20 px).
  // Marca 50 a 130 mm de la punta; marca 0 a 630 mm; boca a 665 mm.
  // o: V (lectura del menisco, mL; puede ser < 0 si está por encima del 0), llave (0 cerrada … 1 abierta),
  //    burbuja (aire en la punta), embudo, gota (0-1), detalle (rayas de 0,1 mL), liquido (rgba).
  var BU = { y50: -260, y0: -1260, top: -1330, re: 13.6, ri: 11.3, mL: 20, yLl: -112 };
  K.BURETA = BU;
  K.yBureta = function (V) { return BU.y0 + V * BU.mL; };
  K.bureta = function (p, o) {
    var gg = g(p), re = BU.re, ri = BU.ri, ym = K.yBureta(o.V), liq = o.liquido || 'url(#vLiq)', yLl = BU.yLl;
    // ── tubo principal y transición cónica a la llave
    var cuerpo = 'M' + (-re) + ' ' + (BU.top + 4) + ' L' + (-re) + ' -205 Q' + (-re) + ' -190 -8 -178 L-8 ' + (yLl - 34) + ' L8 ' + (yLl - 34) + ' L8 -178 Q' + re + ' -190 ' + re + ' -205 L' + re + ' ' + (BU.top + 4) + ' Z';
    // líquido dentro (con la burbuja si la hay)
    var lq = g(gg);
    var yIni = Math.max(ym, BU.top + 12);
    el('path', { d: 'M' + (-ri) + ' ' + (yIni + 4) + ' L' + (-ri) + ' -205 Q' + (-ri) + ' -192 -5 -182 L-5 ' + (yLl - 30) + ' L5 ' + (yLl - 30) + ' L5 -182 Q' + ri + ' -192 ' + ri + ' -205 L' + ri + ' ' + (yIni + 4) + ' Z', fill: liq }, lq);
    // menisco: media luna fina y clara (sube 2,5 mm en la pared)
    el('path', { d: 'M' + (-ri) + ' ' + (yIni - 5) + ' Q' + (-ri + 1.5) + ' ' + (yIni - .4) + ' -5 ' + yIni + ' L5 ' + yIni + ' Q' + (ri - 1.5) + ' ' + (yIni - .4) + ' ' + ri + ' ' + (yIni - 5) + ' L' + ri + ' ' + (yIni + 4) + ' L' + (-ri) + ' ' + (yIni + 4) + ' Z', fill: liq }, lq);
    el('path', { d: 'M' + (-ri) + ' ' + (yIni - 5) + ' Q' + (-ri + 1.5) + ' ' + (yIni - .4) + ' -5 ' + yIni + ' L5 ' + yIni + ' Q' + (ri - 1.5) + ' ' + (yIni - .4) + ' ' + ri + ' ' + (yIni - 5), fill: 'none', stroke: '#5f88a8', 'stroke-width': .35, opacity: .9 }, lq);
    el('path', { d: 'M' + (-ri + .6) + ' ' + (yIni - 4) + ' Q' + (-ri + 2) + ' ' + (yIni + .3) + ' -5 ' + (yIni + .7) + ' L5 ' + (yIni + .7) + ' Q' + (ri - 2) + ' ' + (yIni + .3) + ' ' + (ri - .6) + ' ' + (yIni - 4), fill: 'none', stroke: '#9fbfd6', 'stroke-width': .9, opacity: .6 }, lq);
    // vidrio
    el('path', { d: cuerpo, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-ri) + ' ' + (BU.top + 10) + ' L' + (-ri) + ' -206 M' + ri + ' ' + (BU.top + 10) + ' L' + ri + ' -206', stroke: '#8fa9ba', 'stroke-width': .6, opacity: .7 }, gg);
    el('rect', { x: -re + 2.5, y: BU.top + 14, width: 2.4, height: -205 - BU.top - 20, fill: '#fff', opacity: .85 }, gg);
    // boca con reborde
    el('path', { d: 'M' + (-re - 2.5) + ' ' + BU.top + ' L' + (re + 2.5) + ' ' + BU.top + ' L' + re + ' ' + (BU.top + 8) + ' L' + (-re) + ' ' + (BU.top + 8) + ' Z', fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1 }, gg);
    el('ellipse', { cx: 0, cy: BU.top, rx: re + 2.5, ry: 2, fill: '#eef4f7', stroke: '#4a6377', 'stroke-width': .8 }, gg);
    // ── graduación: rayas anulares cada mL, medias a 0,5 y cortas a 0,1 (esmalte azul)
    var gr = g(gg, { opacity: .92 });
    for (var k = 0; k <= 500; k++) {
      var y = BU.y0 + k * 2, ent = k % 10 === 0, med = k % 5 === 0;
      if (!ent && !med && !o.detalle) continue;
      var x0 = ent ? -re : -re * .55, x1 = ent ? re : med ? re * .1 : -re * .05;
      el('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: AZUL, 'stroke-width': ent ? .7 : .45 }, gr);
      if (ent) txt(gr, re + 1.8, y + 2.4, String(k / 10), { 'font-size': 6.4, fill: AZUL, 'font-weight': 600 });
    }
    // rótulo esmaltado arriba
    txt(gr, 0, BU.top + 30, 'A', { 'font-size': 7, fill: AZUL, 'font-weight': 700, 'text-anchor': 'middle' });
    txt(gr, 0, BU.top + 40, '50 mL', { 'font-size': 5, fill: AZUL, 'text-anchor': 'middle' });
    txt(gr, 0, BU.top + 47, '±' + i18n.num(0.05, 2), { 'font-size': 4.4, fill: AZUL, 'text-anchor': 'middle' });
    txt(gr, 0, BU.top + 54, 'Ex 20 °C', { 'font-size': 4.4, fill: AZUL, 'text-anchor': 'middle' });
    el('rect', { x: -re * .9, y: BU.y50 + 10, width: re * 1.8, height: 12, fill: '#2f6cc0', opacity: .9 }, gr);
    txt(gr, 0, BU.y50 + 19, i18n.num(0.1, 1), { 'font-size': 6, fill: '#fff', 'font-weight': 700, 'text-anchor': 'middle' });
    // ── llave de PTFE vista de lado: el barril apunta al que mira, se ve su boca (anillo de vidrio)
    //    con el macho blanco dentro y la maneta, que gira en el plano del dibujo.
    //    Cerrada = maneta perpendicular al tubo; abierta = maneta alineada con el tubo.
    var LL = g(gg), ab = o.llave || 0, ang = 90 - 90 * ab;
    el('rect', { x: -8, y: yLl - 34, width: 16, height: 68, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': .9 }, LL);
    el('circle', { cx: 0, cy: yLl, r: 19, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1.1 }, LL);
    el('circle', { cx: 0, cy: yLl, r: 15.5, fill: 'none', stroke: '#8fa9ba', 'stroke-width': .8 }, LL);
    el('circle', { cx: 0, cy: yLl, r: 14, fill: 'url(#vPTFE)', stroke: '#9aa6af', 'stroke-width': .8 }, LL);
    // orificio del macho: se ve el líquido cuando está alineado
    el('rect', { x: -3, y: yLl - 14, width: 6, height: 28, rx: 2, fill: ab > .05 ? liq : '#dfe5e9', stroke: '#a4afb7', 'stroke-width': .5, transform: 'rotate(' + ang + ' 0 ' + yLl + ')' }, LL);
    // maneta de PTFE: pala con nervio, unida al macho
    var M = g(LL, { transform: 'rotate(' + ang + ' 0 ' + yLl + ')' });
    el('path', { d: 'M-6 ' + (yLl - 46) + ' Q0 ' + (yLl - 50) + ' 6 ' + (yLl - 46) + ' L8 ' + (yLl - 12) + ' L-8 ' + (yLl - 12) + ' Z', fill: 'url(#vPTFEh)', stroke: '#7d8a94', 'stroke-width': .9 }, M);
    el('path', { d: 'M-8 ' + (yLl + 12) + ' L8 ' + (yLl + 12) + ' L6 ' + (yLl + 46) + ' Q0 ' + (yLl + 50) + ' -6 ' + (yLl + 46) + ' Z', fill: 'url(#vPTFEh)', stroke: '#7d8a94', 'stroke-width': .9 }, M);
    el('circle', { cx: 0, cy: yLl, r: 9, fill: 'url(#vPTFE)', stroke: '#7d8a94', 'stroke-width': .9 }, M);
    el('line', { x1: -2.5, y1: yLl - 44, x2: -2.5, y2: yLl - 14, stroke: '#fff', 'stroke-width': 1.4 }, M);
    el('line', { x1: -2.5, y1: yLl + 14, x2: -2.5, y2: yLl + 44, stroke: '#fff', 'stroke-width': 1.4 }, M);
    el('circle', { cx: -3, cy: yLl - 3, r: 3, fill: '#fff', opacity: .9 }, LL);
    // ── tubo de salida y punta afilada
    var tip = 'M-8 ' + (yLl + 14) + ' L-8 -60 Q-8 -40 -4.5 -24 L-3 0 L3 0 L4.5 -24 Q8 -40 8 -60 L8 ' + (yLl + 14) + ' Z';
    var pl = g(gg);
    // líquido en la punta, interrumpido por la burbuja
    if (o.burbuja) {
      var b0 = yLl + 40, b1 = yLl + 76;
      el('path', { d: 'M-4 ' + (yLl + 14) + ' L-4 -60 Q-4 -40 -2.2 -24 L-1.2 0 L1.2 0 L2.2 -24 Q4 -40 4 -60 L4 ' + (yLl + 14) + ' Z', fill: liq }, pl);
      el('path', { d: 'M-4 ' + (b0 + 3) + ' Q-4 ' + b0 + ' 0 ' + b0 + ' Q4 ' + b0 + ' 4 ' + (b0 + 3) + ' L4 ' + (b1 - 3) + ' Q4 ' + b1 + ' 0 ' + b1 + ' Q-4 ' + b1 + ' -4 ' + (b1 - 3) + ' Z', fill: '#fdfeff', stroke: '#2f4f68', 'stroke-width': .9 }, pl);
      el('line', { x1: -2, y1: b0 + 3, x2: -2, y2: b1 - 3, stroke: '#fff', 'stroke-width': 1 }, pl);
      el('line', { x1: 2.6, y1: b0 + 4, x2: 2.6, y2: b1 - 4, stroke: '#7d9bb2', 'stroke-width': .7 }, pl);
    } else el('path', { d: 'M-4 ' + (yLl + 14) + ' L-4 -60 Q-4 -40 -2.2 -24 L-1.2 0 L1.2 0 L2.2 -24 Q4 -40 4 -60 L4 ' + (yLl + 14) + ' Z', fill: liq }, pl);
    el('path', { d: tip, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
    el('line', { x1: -5.5, y1: yLl + 22, x2: -5.2, y2: -40, stroke: '#fff', 'stroke-width': 1.3, opacity: .8 }, gg);
    // gota colgando de la punta
    if (o.gota) { var rg = 2 + 3.4 * o.gota; el('path', { d: 'M-2.6 0 Q-2.6 ' + (rg * .6) + ' ' + (-rg) + ' ' + (rg * 1.4) + ' A' + rg + ' ' + rg + ' 0 1 0 ' + rg + ' ' + (rg * 1.4) + ' Q2.6 ' + (rg * .6) + ' 2.6 0 Z', fill: 'url(#vGota)', stroke: '#5e86a4', 'stroke-width': .6 }, gg); }
    // embudo pequeño en la boca (de vidrio, Ø 45 mm)
    if (o.embudo) {
      var e = g(gg), yb = BU.top - 6;
      el('path', { d: 'M-4 ' + (BU.top + 60) + ' L-4 ' + yb + ' L-45 ' + (yb - 56) + ' L45 ' + (yb - 56) + ' L4 ' + yb + ' L4 ' + (BU.top + 60) + ' Z', fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1, 'stroke-linejoin': 'round' }, e);
      el('ellipse', { cx: 0, cy: yb - 56, rx: 45, ry: 3.5, fill: '#eef4f7', stroke: '#4a6377', 'stroke-width': .9 }, e);
      el('path', { d: 'M-38 ' + (yb - 50) + ' L-8 ' + (yb - 6), stroke: '#fff', 'stroke-width': 2.4, opacity: .85, 'stroke-linecap': 'round' }, e);
    }
    return gg;
  };

  // ───────────────────── Erlenmeyer de 250 mL de cuello estrecho ─────────────────────
  // Ø base 85 mm, alto 145 mm, cuello Ø 34 mm desde 98 mm. Origen: centro de la base.
  // o: V (mL dentro), pH (para la fenolftaleína; null = sin indicador), estela (0-1: rosa donde cayó la gota),
  //    giro (-1…1: el líquido sube por un lado al agitar).
  K.volErlen = function (h) {   // mL hasta una altura h (mm) sobre el fondo interior
    var v = 0, dz = .25; for (var z = 0; z < h; z += dz) { var r = z < 96 ? 40.5 - 24.5 * z / 96 : 16; v += Math.PI * r * r * dz; } return v / 1000;
  };
  K.hErlen = function (V) { var lo = 0, hi = 140; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (K.volErlen(m) < V) lo = m; else hi = m; } return lo; };
  K.erlen = function (p, o) {
    var gg = g(p), R = 85, rn = 34, yc = -196, yt = -290, fondo = 5;
    var rIn = function (y) { var z = (-y - fondo) / 2; return z < 96 ? 2 * (40.5 - 24.5 * z / 96) : 32; };
    var ext = 'M' + (-R + 10) + ' 0 Q' + (-R - 1) + ' 0 ' + (-R + 1) + ' -12 L' + (-rn - 1) + ' ' + (yc + 6) + ' Q' + (-rn) + ' ' + yc + ' ' + (-rn) + ' ' + (yc - 8) + ' L' + (-rn) + ' ' + (yt + 10) + ' Q' + (-rn - 5) + ' ' + (yt + 6) + ' ' + (-rn - 5) + ' ' + yt + ' L' + (rn + 5) + ' ' + yt + ' Q' + (rn + 5) + ' ' + (yt + 6) + ' ' + rn + ' ' + (yt + 10) + ' L' + rn + ' ' + (yc - 8) + ' Q' + rn + ' ' + yc + ' ' + (rn + 1) + ' ' + (yc + 6) + ' L' + (R - 1) + ' -12 Q' + (R + 1) + ' 0 ' + (R - 10) + ' 0 Z';
    // pared de atrás
    el('path', { d: ext, fill: '#f4f9fc', 'fill-opacity': .35 }, gg);
    // líquido
    if (o.V > 0) {
      var h = K.hErlen(o.V), yl = -fondo - 2 * h, giro = o.giro || 0, pts = [], y;
      var col = o.color || (o.pH == null ? null : K.colorFenol(o.pH));
      var lado = function (sg) { var a = []; for (y = -fondo - 1; y >= yl - 14; y -= 4) a.push([sg * (rIn(y) - 1), y]); return a; };
      var L = lado(-1), Rr = lado(1);
      // superficie inclinada al agitar: corta las paredes a distinta altura
      var yL = yl - giro * 12, yR = yl + giro * 12;
      var dPath = 'M' + (-(rIn(-fondo) - 3)) + ' ' + (-fondo - 1);
      L.forEach(function (q) { if (q[1] >= yL) dPath += ' L' + q[0] + ' ' + q[1]; });
      dPath += ' L' + (-(rIn(yL) - 1)) + ' ' + yL + ' Q0 ' + ((yL + yR) / 2 + 4 + Math.abs(giro) * 6) + ' ' + (rIn(yR) - 1) + ' ' + yR;
      Rr.slice().reverse().forEach(function (q) { if (q[1] >= yR) dPath += ' L' + q[0] + ' ' + q[1]; });
      dPath += ' L' + (rIn(-fondo) - 3) + ' ' + (-fondo - 1) + ' Z';
      var id = 'vEr' + (++n);
      el('clipPath', { id: id }, gg).appendChild(el('path', { d: dPath }));
      var lq = g(gg, { 'clip-path': 'url(#' + id + ')' });
      el('rect', { x: -R, y: yl - 20, width: 2 * R, height: -yl + 20, fill: '#d9ebf6', opacity: .5 }, lq);
      if (col && col.a > 0) el('rect', { x: -R, y: yl - 20, width: 2 * R, height: -yl + 20, fill: rgba(col) }, lq);
      // estela rosa de la última gota: entra por el centro, la arrastra el remolino y se deshace
      if (o.estela) {
        // espiral descendente vista de frente: tramos delanteros nítidos, traseros más tenues
        var es = o.estela, ys0 = (yL + yR) / 2 + 3, rx = 66, ry = 6, paso = 2.4, cf = { r: 214, g: 36, b: 128, a: 1 };
        var tramo = function (t0, t1, op, w, blur) {
          var d = '';
          for (var t = t0; t <= t1 + 1e-6; t += .08) {
            var rr = rx * Math.min(1, .12 + t / 2.6), xx = 4 + rr * Math.sin(t), yy = ys0 + 2 + t * paso + ry * (1 - Math.cos(t));
            d += (d ? ' L' : 'M') + xx.toFixed(1) + ' ' + yy.toFixed(1);
          }
          el('path', { d: d, fill: 'none', stroke: rgba(cf, op * es), 'stroke-width': w, 'stroke-linecap': 'round', filter: blur }, lq);
        };
        tramo(0, 5.8, .22, 14, 'url(#vBlur6)');           // velo que ya se difunde
        tramo(0, 1.6, .9, 3, 'url(#vBlur1)');              // delante, recién caída
        tramo(1.6, 4.7, .35, 2.2, 'url(#vBlur1)');         // por detrás del eje
        tramo(4.7, 6.2, .5, 2.6, 'url(#vBlur3)');          // vuelve delante, ya deshaciéndose
        el('ellipse', { cx: 4, cy: ys0 + 2, rx: 6, ry: 3, fill: rgba(cf, .85 * es), filter: 'url(#vBlur1)' }, lq);
      }
      // anillos donde acaba de entrar la gota
      if (o.impacto) { var ys = (yL + yR) / 2 + 3; [[7, 1.6, .9], [15, 3, .55], [24, 4.4, .3]].forEach(function (r) { el('ellipse', { cx: 4, cy: ys, rx: r[0], ry: r[1], fill: 'none', stroke: '#fff', 'stroke-width': 1.1, opacity: r[2] }, gg); }); }
      // superficie vista de canto y sombra en el fondo
      el('path', { d: 'M' + (-(rIn(yL) - 1)) + ' ' + yL + ' Q0 ' + ((yL + yR) / 2 + 4 + Math.abs(giro) * 6) + ' ' + (rIn(yR) - 1) + ' ' + yR, fill: 'none', stroke: '#fff', 'stroke-width': 2.2, opacity: .9 }, gg);
      el('path', { d: 'M' + (-(rIn(yL) - 1)) + ' ' + (yL + 1.5) + ' Q0 ' + ((yL + yR) / 2 + 5.5 + Math.abs(giro) * 6) + ' ' + (rIn(yR) - 1) + ' ' + (yR + 1.5), fill: 'none', stroke: col && col.a > .05 ? rgba({ r: 170, g: 40, b: 110, a: .6 }) : '#7fa6c3', 'stroke-width': 1, opacity: .6 }, gg);
      el('ellipse', { cx: 0, cy: -fondo - 3, rx: R - 20, ry: 3, fill: '#5b7c95', opacity: .18 }, gg);
    }
    // vidrio delantero: contorno, grosor, fondo grueso y brillos
    el('path', { d: ext, fill: 'none', stroke: '#4a6377', 'stroke-width': 1.7, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-R + 7) + ' -11 L' + (-rn + 2.6) + ' ' + (yc + 5) + ' L' + (-rn + 2.6) + ' ' + (yt + 9) + ' M' + (R - 7) + ' -11 L' + (rn - 2.6) + ' ' + (yc + 5) + ' L' + (rn - 2.6) + ' ' + (yt + 9), fill: 'none', stroke: '#8fa9ba', 'stroke-width': .8, opacity: .8 }, gg);
    el('path', { d: 'M' + (-R + 8) + ' -6 Q0 -11 ' + (R - 8) + ' -6', fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1.2, opacity: .8 }, gg);
    el('path', { d: 'M' + (-R + 17) + ' -22 L' + (-rn + 8) + ' ' + (yc + 12), stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, gg);
    el('path', { d: 'M' + (-R + 30) + ' -20 L' + (-rn + 15) + ' ' + (yc + 30), stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: .5 }, gg);
    el('path', { d: 'M' + (R - 14) + ' -20 L' + (rn - 5.5) + ' ' + (yc + 12), stroke: '#5d7486', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .22 }, gg);
    el('rect', { x: -rn + 5, y: yt + 14, width: 3.6, height: yc - yt - 24, rx: 1.8, fill: '#fff', opacity: .8 }, gg);
    el('ellipse', { cx: 0, cy: yt, rx: rn + 5, ry: 2.4, fill: '#eef4f7', stroke: '#4a6377', 'stroke-width': 1 }, gg);
    // graduación aproximada (esmalte blanco) y rótulo
    var e = g(gg, { opacity: .95 });
    [50, 100, 150, 200].forEach(function (v) { var yy = -fondo - 2 * K.hErlen(v), hw = rIn(yy); el('line', { x1: -hw * .1, y1: yy, x2: hw * .45, y2: yy, stroke: '#fff', 'stroke-width': 2.2 }, e); el('line', { x1: -hw * .1, y1: yy, x2: hw * .45, y2: yy, stroke: '#9fb2bf', 'stroke-width': .5, transform: 'translate(0,1.2)' }, e); txt(e, hw * .5, yy + 4, String(v), { 'font-size': 11, fill: '#fff', stroke: '#8ea2b0', 'stroke-width': .35, 'font-weight': 700 }); });
    el('rect', { x: -30, y: -168, width: 60, height: 28, rx: 4, fill: '#fff', opacity: .85 }, e);
    txt(e, 0, -156, '250 mL', { 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle', fill: '#14305c' });
    txt(e, 0, -145, 'Boro 3.3', { 'font-size': 8, 'text-anchor': 'middle', fill: '#14305c' });
    return { g: gg, yt: yt, rn: rn };
  };

  // ───────────────────── Vaso de precipitados de 250 mL (forma baja, Ø 70 mm) ─────────────────────
  // Origen: centro de la base. o: V (mL), pH (fenolftaleína), iman (true), dentro(q) para lo que se sumerge.
  K.vaso250 = function (p, o) {
    var gg = g(p), W = 140, H = 190, xl = -70, xr = 70, yt = -H, fondo = 6;
    var mmPorMl = 1000 / (Math.PI * 33 * 33), yl = -fondo - 2 * o.V * mmPorMl;
    el('rect', { x: xl, y: yt, width: W, height: H, rx: 6, fill: '#f4f9fc', opacity: .35 }, gg);
    if (o.dentroDetras) o.dentroDetras(gg);
    if (o.V > 0) {
      var col = o.color || (o.pH == null ? null : K.colorFenol(o.pH));
      el('path', { d: 'M' + (xl + 4) + ' ' + (yl - 3) + ' Q0 ' + (yl + 2) + ' ' + (xr - 4) + ' ' + (yl - 3) + ' L' + (xr - 4) + ' ' + (-fondo - 4) + ' Q' + (xr - 4) + ' ' + (-fondo) + ' ' + (xr - 8) + ' ' + (-fondo) + ' L' + (xl + 8) + ' ' + (-fondo) + ' Q' + (xl + 4) + ' ' + (-fondo) + ' ' + (xl + 4) + ' ' + (-fondo - 4) + ' Z', fill: '#d9ebf6', opacity: .55 }, gg);
      if (col && col.a > 0) el('path', { d: 'M' + (xl + 4) + ' ' + (yl - 3) + ' Q0 ' + (yl + 2) + ' ' + (xr - 4) + ' ' + (yl - 3) + ' L' + (xr - 4) + ' ' + (-fondo) + ' L' + (xl + 4) + ' ' + (-fondo) + ' Z', fill: rgba(col) }, gg);
      // remolino del agitador: la superficie se hunde en el centro
      if (o.iman) el('path', { d: 'M' + (xl + 6) + ' ' + (yl - 3) + ' Q-22 ' + (yl - 1) + ' -6 ' + (yl + 8) + ' Q0 ' + (yl + 12) + ' 6 ' + (yl + 8) + ' Q22 ' + (yl - 1) + ' ' + (xr - 6) + ' ' + (yl - 3), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .9 }, gg);
      else el('path', { d: 'M' + (xl + 4) + ' ' + (yl - 3) + ' Q0 ' + (yl + 2) + ' ' + (xr - 4) + ' ' + (yl - 3), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .9 }, gg);
    }
    if (o.iman) {   // imán agitador de PTFE (Ø 8 × 30 mm) en el fondo
      el('rect', { x: -30, y: -fondo - 17, width: 60, height: 16, rx: 8, fill: 'url(#vPTFE)', stroke: '#8a959e', 'stroke-width': .9 }, gg);
      el('line', { x1: -24, y1: -fondo - 13, x2: 24, y2: -fondo - 13, stroke: '#fff', 'stroke-width': 2, opacity: .9 }, gg);
    }
    if (o.dentro) o.dentro(gg, yl);
    // vidrio delantero
    el('path', { d: 'M' + (xl - 4) + ' ' + (yt - 2) + ' Q' + xl + ' ' + (yt + 2) + ' ' + xl + ' ' + (yt + 10) + ' L' + xl + ' -8 Q' + xl + ' 0 ' + (xl + 8) + ' 0 L' + (xr - 8) + ' 0 Q' + xr + ' 0 ' + xr + ' -8 L' + xr + ' ' + (yt + 4) + ' Q' + xr + ' ' + yt + ' ' + (xr + 2) + ' ' + (yt - 1), fill: 'none', stroke: '#4a6377', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (xl - 5) + ' ' + (yt - 3) + ' l-6 -4', stroke: '#4a6377', 'stroke-width': 1.6 }, gg);
    el('rect', { x: xl, y: yt + 4, width: W, height: H - 4, rx: 6, fill: 'url(#vTubo)', opacity: .55 }, gg);
    el('path', { d: 'M' + (xl + 8) + ' -6 Q0 -10 ' + (xr - 8) + ' -6', fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1.2, opacity: .8 }, gg);
    el('ellipse', { cx: 0, cy: yt, rx: 72, ry: 2.4, fill: 'none', stroke: '#4a6377', 'stroke-width': 1 }, gg);
    var e = g(gg);
    [50, 100, 150, 200].forEach(function (v) { var yy = -fondo - 2 * v * mmPorMl; el('line', { x1: xr - 46, y1: yy, x2: xr - 18, y2: yy, stroke: '#fff', 'stroke-width': 2.2 }, e); txt(e, xr - 50, yy + 4, String(v), { 'font-size': 10, fill: '#fff', stroke: '#8ea2b0', 'stroke-width': .35, 'font-weight': 700, 'text-anchor': 'end' }); });
    return gg;
  };

  // ───────────────────── Botella de polietileno de 1 L (disolución valorada de NaOH) ─────────────────────
  // El NaOH ataca el vidrio: se guarda en polietileno. Ø 90 × 215 mm. Origen: centro de la base.
  K.botellaPE = function (p, o) {
    var gg = g(p), w = 90, h = 360, yh = -h, ycu = -h - 50, nivel = o.nivel == null ? .7 : o.nivel;
    var cuerpo = 'M' + (-w + 8) + ' 0 Q' + (-w) + ' 0 ' + (-w) + ' -10 L' + (-w) + ' ' + (yh + 40) + ' Q' + (-w) + ' ' + yh + ' -48 ' + (yh - 22) + ' L-30 ' + (ycu + 6) + ' L30 ' + (ycu + 6) + ' L48 ' + (yh - 22) + ' Q' + w + ' ' + yh + ' ' + w + ' ' + (yh + 40) + ' L' + w + ' -10 Q' + w + ' 0 ' + (w - 8) + ' 0 Z';
    el('path', { d: cuerpo, fill: 'url(#vPE)', stroke: '#8f999e', 'stroke-width': 1.4 }, gg);
    // líquido que se adivina a través del plástico
    var yN = -10 - nivel * (h - 60);
    el('rect', { x: -w + 4, y: yN, width: 2 * w - 8, height: -yN - 6, fill: '#c7d3d8', opacity: .35 }, gg);
    el('line', { x1: -w + 4, y1: yN, x2: w - 4, y2: yN, stroke: '#9fadb4', 'stroke-width': 1.4, opacity: .6 }, gg);
    // costuras del molde y brillos
    el('rect', { x: -w + 10, y: yh + 30, width: 7, height: h - 60, rx: 3.5, fill: '#fff', opacity: .55 }, gg);
    el('path', { d: 'M-62 ' + (yh - 4) + ' Q-50 ' + (yh - 16) + ' -36 ' + (yh - 26), stroke: '#fff', 'stroke-width': 4, opacity: .5, 'stroke-linecap': 'round', fill: 'none' }, gg);
    // tapón de rosca blanco estriado
    el('rect', { x: -34, y: ycu - 34, width: 68, height: 40, rx: 4, fill: 'url(#vEsmalteH)', stroke: '#8f999e', 'stroke-width': 1.2 }, gg);
    for (var i = -28; i <= 28; i += 5) el('line', { x1: i, y1: ycu - 30, x2: i, y2: ycu + 2, stroke: '#aeb8bf', 'stroke-width': 1 }, gg);
    // etiqueta impresa
    var e = g(gg);
    el('rect', { x: -w + 14, y: -250, width: 2 * w - 28, height: 190, rx: 3, fill: '#fff', stroke: '#c8cfd3', 'stroke-width': 1 }, e);
    el('rect', { x: -w + 14, y: -250, width: 2 * w - 28, height: 18, fill: '#1e4f8f' }, e);
    txt(e, 0, -236, i18n.t('DISOLUCIÓN VALORADA'), { 'font-size': 10, fill: '#fff', 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': .5 });
    txt(e, 0, -186, 'NaOH', { 'font-size': 44, 'font-weight': 800, 'text-anchor': 'middle', fill: TINTA });
    txt(e, 0, -154, o.conc || i18n.num(0.1, 4) + ' mol/L', { 'font-size': 18, 'font-weight': 700, 'text-anchor': 'middle', fill: TINTA });
    txt(e, 0, -134, i18n.t('Hidróxido de sodio'), { 'font-size': 11, 'text-anchor': 'middle', fill: '#3b4a56' });
    LAB.pictogramaGHS(e, { x: -42, y: -90, r: 18, tipo: '!' });
    txt(e, -16, -94, i18n.t('Atención'), { 'font-size': 10, 'font-weight': 700, fill: TINTA });
    txt(e, -16, -82, i18n.t('Irrita ojos y piel'), { 'font-size': 9, fill: '#3b4a56' });
    return gg;
  };

  // ───────────────────── Frasco de vidrio de 250 mL con tapón de rosca azul (GL 45) ─────────────────────
  // Ø 70 × 143 mm. Etiqueta de cinta de carrocero escrita a mano. Origen: centro de la base.
  K.frascoGL = function (p, o) {
    var gg = g(p), w = 70, h = 286, ysh = -210, yn = -244, nivel = o.nivel == null ? 200 : o.nivel;
    var cuerpo = 'M' + (-w + 10) + ' 0 Q' + (-w) + ' 0 ' + (-w) + ' -12 L' + (-w) + ' ' + (ysh + 20) + ' Q' + (-w) + ' ' + (ysh - 16) + ' -32 ' + (yn + 6) + ' L-32 ' + (-h + 6) + ' L32 ' + (-h + 6) + ' L32 ' + (yn + 6) + ' Q' + w + ' ' + (ysh - 16) + ' ' + w + ' ' + (ysh + 20) + ' L' + w + ' -12 Q' + w + ' 0 ' + (w - 10) + ' 0 Z';
    el('path', { d: cuerpo, fill: '#f4f9fc', opacity: .35 }, gg);
    var mm = 1000 / (Math.PI * 33 * 33), yl = -8 - 2 * nivel * mm;
    el('path', { d: 'M' + (-w + 4) + ' ' + yl + ' L' + (w - 4) + ' ' + yl + ' L' + (w - 4) + ' -12 Q' + (w - 4) + ' -7 ' + (w - 12) + ' -7 L' + (-w + 12) + ' -7 Q' + (-w + 4) + ' -7 ' + (-w + 4) + ' -12 Z', fill: o.liquido || '#dcecf6', opacity: .6 }, gg);
    el('line', { x1: -w + 4, y1: yl, x2: w - 4, y2: yl, stroke: '#fff', 'stroke-width': 2 }, gg);
    el('path', { d: cuerpo, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-w + 8) + ' -5 Q0 -10 ' + (w - 8) + ' -5', fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1.2 }, gg);
    // graduación blanca impresa
    [50, 100, 150, 200].forEach(function (v) { var yy = -8 - 2 * v * mm; el('line', { x1: w - 30, y1: yy, x2: w - 12, y2: yy, stroke: '#fff', 'stroke-width': 2 }, gg); txt(gg, w - 34, yy + 3.5, String(v), { 'font-size': 8.5, fill: '#fff', stroke: '#8ea2b0', 'stroke-width': .3, 'font-weight': 700, 'text-anchor': 'end' }); });
    // anillo vertedor y tapón azul GL 45
    el('rect', { x: -36, y: -h + 2, width: 72, height: 12, rx: 3, fill: 'url(#vTapaAzul)', stroke: '#0b2452', 'stroke-width': 1 }, gg);
    if (!o.sinTapon) {
    el('rect', { x: -39, y: -h - 40, width: 78, height: 42, rx: 5, fill: 'url(#vTapaAzul)', stroke: '#0b2452', 'stroke-width': 1.2 }, gg);
    for (var i = -33; i <= 33; i += 5.5) el('line', { x1: i, y1: -h - 36, x2: i, y2: -h - 2, stroke: '#0b2452', 'stroke-width': 1, opacity: .45 }, gg);
    el('rect', { x: -37, y: -h - 39, width: 74, height: 4, rx: 2, fill: '#fff', opacity: .25 }, gg);
    }
    // etiqueta de cinta escrita a mano
    var e = g(gg, { transform: 'rotate(-1.5 0 -120)' });
    el('rect', { x: -56, y: -160, width: 112, height: 64, rx: 2, fill: 'url(#vCinta)', stroke: '#cbbd8c', 'stroke-width': .8 }, e);
    txt(e, 0, -134, o.titulo || i18n.t('Problema'), { 'font-size': 17, 'text-anchor': 'middle', fill: '#1b2a6b', 'font-family': 'Segoe Print, Bradley Hand, Comic Sans MS, cursive' });
    txt(e, 0, -105, o.letra || 'A', { 'font-size': 30, 'font-weight': 700, 'text-anchor': 'middle', fill: '#1b2a6b', 'font-family': 'Segoe Print, Bradley Hand, Comic Sans MS, cursive' });
    el('rect', { x: -w + 6, y: ysh + 30, width: 5, height: -ysh - 50, rx: 2.5, fill: '#fff', opacity: .8 }, gg);
    return gg;
  };

  // ───────────────────── Frasco cuentagotas de 50 mL (vidrio topacio) ─────────────────────
  // Ø 40 × 92 mm + pipeta con tetina negra. Origen: centro de la base.
  K.cuentagotas = function (p, o) {
    var gg = g(p), w = 40, ysh = -138, yn = -160;
    var cuerpo = 'M' + (-w + 7) + ' 0 Q' + (-w) + ' 0 ' + (-w) + ' -9 L' + (-w) + ' ' + (ysh + 12) + ' Q' + (-w) + ' ' + (ysh - 10) + ' -16 ' + (yn + 4) + ' L-16 ' + (yn - 10) + ' L16 ' + (yn - 10) + ' L16 ' + (yn + 4) + ' Q' + w + ' ' + (ysh - 10) + ' ' + w + ' ' + (ysh + 12) + ' L' + w + ' -9 Q' + w + ' 0 ' + (w - 7) + ' 0 Z';
    el('path', { d: cuerpo, fill: 'url(#vAmbar)', stroke: '#2c1302', 'stroke-width': 1.2 }, gg);
    el('rect', { x: -w + 6, y: ysh + 8, width: 4, height: -ysh - 26, rx: 2, fill: '#ffd9a8', opacity: .55 }, gg);
    // rosca negra y tetina
    el('rect', { x: -21, y: yn - 30, width: 42, height: 24, rx: 3, fill: 'url(#vTapaNegra)', stroke: '#000', 'stroke-width': 1 }, gg);
    for (var i = -17; i <= 17; i += 4.5) el('line', { x1: i, y1: yn - 27, x2: i, y2: yn - 9, stroke: '#5b646c', 'stroke-width': .8, opacity: .6 }, gg);
    el('path', { d: 'M-13 ' + (yn - 30) + ' L-13 ' + (yn - 46) + ' Q-16 ' + (yn - 80) + ' 0 ' + (yn - 82) + ' Q16 ' + (yn - 80) + ' 13 ' + (yn - 46) + ' L13 ' + (yn - 30) + ' Z', fill: 'url(#vTetina)', stroke: '#000', 'stroke-width': 1 }, gg);
    el('path', { d: 'M-8 ' + (yn - 50) + ' Q-9 ' + (yn - 72) + ' -2 ' + (yn - 76), stroke: '#8d979f', 'stroke-width': 2, fill: 'none', opacity: .7, 'stroke-linecap': 'round' }, gg);
    // etiqueta
    var e = g(gg);
    el('rect', { x: -34, y: -112, width: 68, height: 72, rx: 2, fill: '#fff', stroke: '#c8cfd3', 'stroke-width': .8 }, e);
    txt(e, 0, -94, i18n.t(o.nombre || 'Fenolftaleína'), { 'font-size': 9.5, 'font-weight': 700, 'text-anchor': 'middle', fill: TINTA });
    txt(e, 0, -82, i18n.t(o.det || '1 % en etanol'), { 'font-size': 7.5, 'text-anchor': 'middle', fill: '#3b4a56' });
    K.ghs(e, -14, -58, 12, 'llama'); K.ghs(e, 14, -58, 12, 'salud');
    return gg;
  };

  // Pictogramas GHS que no están en la biblioteca: llama (GHS02) y peligro para la salud (GHS08)
  K.ghs = function (p, cx, cy, r, tipo) {
    var gg = g(p);
    el('path', { d: 'M' + cx + ' ' + (cy - r) + ' L' + (cx + r) + ' ' + cy + ' L' + cx + ' ' + (cy + r) + ' L' + (cx - r) + ' ' + cy + ' Z', fill: '#fff', stroke: '#d0202a', 'stroke-width': r * .12 }, gg);
    if (tipo === 'llama') {
      el('path', { d: 'M' + (cx - r * .3) + ' ' + (cy + r * .32) + ' Q' + (cx - r * .42) + ' ' + (cy - r * .05) + ' ' + (cx - r * .1) + ' ' + (cy - r * .2) + ' Q' + (cx - r * .12) + ' ' + (cy - r * .02) + ' ' + cx + ' ' + (cy + r * .02) + ' Q' + (cx + r * .02) + ' ' + (cy - r * .32) + ' ' + (cx + r * .1) + ' ' + (cy - r * .48) + ' Q' + (cx + r * .42) + ' ' + (cy - r * .1) + ' ' + (cx + r * .3) + ' ' + (cy + r * .32) + ' Z', fill: '#111' }, gg);
      el('rect', { x: cx - r * .4, y: cy + r * .36, width: r * .8, height: r * .1, fill: '#111' }, gg);
    } else {
      el('circle', { cx: cx, cy: cy - r * .38, r: r * .13, fill: '#111' }, gg);
      el('path', { d: 'M' + (cx - r * .34) + ' ' + (cy + r * .4) + ' L' + (cx - r * .3) + ' ' + (cy - r * .14) + ' Q' + cx + ' ' + (cy - r * .28) + ' ' + (cx + r * .3) + ' ' + (cy - r * .14) + ' L' + (cx + r * .34) + ' ' + (cy + r * .4) + ' Z', fill: '#111' }, gg);
      el('path', { d: 'M' + (cx - r * .14) + ' ' + (cy - r * .02) + ' l' + (r * .14) + ' ' + (r * .14) + ' l' + (r * .14) + ' ' + (-r * .14) + ' l' + (-r * .06) + ' ' + (r * .3) + ' l' + (-r * .08) + ' ' + (r * .08) + ' l' + (-r * .08) + ' ' + (-r * .08) + ' z', fill: '#fff' }, gg);
    }
    return gg;
  };

  // ───────────────────── Pipeta aforada de 20 mL tumbada y pera de goma de tres válvulas ─────────────────────
  // Largo 460 mm, bulbo Ø 17 × 100 mm. Origen: punta (a la izquierda), apoyada en la encimera.
  K.pipetaTumbada = function (p, o) {
    var gg = g(p), L = 920, r = 3.5, rb = 17, xb0 = 330, xb1 = 530, yc = -rb, xaf = 760;
    el('ellipse', { cx: L / 2, cy: 2, rx: L / 2, ry: 4, fill: '#1f2e3a', opacity: .25, filter: 'url(#vBlur3)' }, gg);
    var d = 'M0 ' + (yc - 1.5) + ' L60 ' + (yc - r) + ' L' + (xb0 - 30) + ' ' + (yc - r) + ' Q' + (xb0 - 6) + ' ' + (yc - r) + ' ' + xb0 + ' ' + (yc - rb + 3) + ' Q' + (xb0 + 8) + ' ' + (yc - rb) + ' ' + (xb0 + 30) + ' ' + (yc - rb) + ' L' + (xb1 - 30) + ' ' + (yc - rb) + ' Q' + (xb1 - 8) + ' ' + (yc - rb) + ' ' + xb1 + ' ' + (yc - rb + 3) + ' Q' + (xb1 + 6) + ' ' + (yc - r) + ' ' + (xb1 + 30) + ' ' + (yc - r) + ' L' + L + ' ' + (yc - r) + ' L' + L + ' ' + (yc + r) + ' L' + (xb1 + 30) + ' ' + (yc + r) + ' Q' + (xb1 + 6) + ' ' + (yc + r) + ' ' + xb1 + ' ' + (yc + rb - 3) + ' Q' + (xb1 - 8) + ' ' + (yc + rb) + ' ' + (xb1 - 30) + ' ' + (yc + rb) + ' L' + (xb0 + 30) + ' ' + (yc + rb) + ' Q' + (xb0 + 8) + ' ' + (yc + rb) + ' ' + xb0 + ' ' + (yc + rb - 3) + ' Q' + (xb0 - 6) + ' ' + (yc + r) + ' ' + (xb0 - 30) + ' ' + (yc + r) + ' L60 ' + (yc + r) + ' L0 ' + (yc + 1.5) + ' Z';
    el('path', { d: d, fill: 'url(#kVidrioV)', stroke: '#4a6377', 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (xb0 + 24) + ' ' + (yc - rb + 4) + ' L' + (xb1 - 24) + ' ' + (yc - rb + 4), stroke: '#fff', 'stroke-width': 3, opacity: .85, 'stroke-linecap': 'round' }, gg);
    // marca de aforo y rótulo del bulbo
    el('line', { x1: xaf, y1: yc - r - .5, x2: xaf, y2: yc + r + .5, stroke: AZUL, 'stroke-width': 1.2 }, gg);
    txt(gg, (xb0 + xb1) / 2, yc + 4, '20 mL  A  Ex', { 'font-size': 9, fill: AZUL, 'font-weight': 700, 'text-anchor': 'middle' }).setAttribute('opacity', .9);
    el('rect', { x: xb1 + 60, y: yc - r - 1, width: 40, height: 2 * r + 2, fill: '#f0c419', opacity: .85 }, gg);   // banda de color del volumen
    // pera de goma al lado
    if (o.pera !== false) {
      var px = L + 120, py = -58, q = g(gg);
      el('ellipse', { cx: px + 4, cy: 2, rx: 70, ry: 5, fill: '#1f2e3a', opacity: .3, filter: 'url(#vBlur3)' }, q);
      el('circle', { cx: px, cy: py, r: 56, fill: 'url(#vBulboPera)', stroke: '#3b0603', 'stroke-width': 1.2 }, q);
      el('path', { d: 'M' + (px - 56) + ' ' + (py - 6) + ' L' + (px - 120) + ' ' + (py - 8) + ' L' + (px - 120) + ' ' + (py + 8) + ' L' + (px - 54) + ' ' + (py + 10) + ' Z', fill: 'url(#vGomaRoja)', stroke: '#3b0603', 'stroke-width': 1 }, q);
      el('path', { d: 'M' + (px + 54) + ' ' + (py - 9) + ' L' + (px + 92) + ' ' + (py - 10) + ' L' + (px + 92) + ' ' + (py + 10) + ' L' + (px + 54) + ' ' + (py + 9) + ' Z', fill: 'url(#vGomaRoja)', stroke: '#3b0603', 'stroke-width': 1 }, q);
      el('circle', { cx: px - 84, cy: py + 1, r: 12, fill: 'url(#vBulboPera)', stroke: '#3b0603', 'stroke-width': 1 }, q);
      [['A', px - 20, py - 20], ['S', px - 84, py + 5], ['E', px + 74, py + 4]].forEach(function (t) { txt(q, t[1], t[2], t[0], { 'font-size': 13, 'font-weight': 800, fill: '#fbe3dc', 'text-anchor': 'middle' }); });
      el('ellipse', { cx: px - 20, cy: py - 26, rx: 18, ry: 10, fill: '#fff', opacity: .25 }, q);
    }
    return gg;
  };

  // ───────────────────── Agitador magnético compacto ─────────────────────
  // 160 × 60 mm, carcasa blanca, placa de aluminio, mando de velocidad. Origen: centro de la base.
  K.agitador = function (p, o) {
    var gg = g(p), w = 160, h = 120;
    el('rect', { x: -w + 10, y: -6, width: 30, height: 6, rx: 2, fill: '#15191d' }, gg); el('rect', { x: w - 40, y: -6, width: 30, height: 6, rx: 2, fill: '#15191d' }, gg);
    el('path', { d: 'M' + (-w) + ' -6 L' + (-w + 8) + ' ' + (-h + 10) + ' Q' + (-w + 10) + ' ' + (-h) + ' ' + (-w + 22) + ' ' + (-h) + ' L' + (w - 22) + ' ' + (-h) + ' Q' + (w - 10) + ' ' + (-h) + ' ' + (w - 8) + ' ' + (-h + 10) + ' L' + w + ' -6 Z', fill: 'url(#vCaja)', stroke: '#7c8a96', 'stroke-width': 1.2 }, gg);
    el('rect', { x: -w + 18, y: -h - 10, width: 2 * w - 36, height: 12, rx: 3, fill: 'url(#vCinc)', stroke: '#6d7882', 'stroke-width': 1 }, gg);
    el('line', { x1: -w + 22, y1: -h - 8, x2: w - 22, y2: -h - 8, stroke: '#fff', 'stroke-width': 1.6 }, gg);
    // mando y rótulo
    el('circle', { cx: -w + 62, cy: -h / 2 + 4, r: 26, fill: 'url(#vTapaNegra)', stroke: '#000', 'stroke-width': 1 }, gg);
    el('line', { x1: -w + 62, y1: -h / 2 + 4, x2: -w + 62 + 18 * Math.cos(-2.2 + (o.vel || .5) * 2.6), y2: -h / 2 + 4 + 18 * Math.sin(-2.2 + (o.vel || .5) * 2.6), stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round' }, gg);
    txt(gg, -w + 104, -h / 2 - 2, 'AGITAR', { 'font-size': 13, 'font-weight': 700, fill: '#3a4855' });
    txt(gg, -w + 104, -h / 2 + 14, 'rpm', { 'font-size': 11, fill: '#5b6873' });
    el('circle', { cx: w - 34, cy: -h / 2 + 4, r: 5, fill: o.vel ? 'url(#kLed)' : 'url(#kLedOff)' }, gg);
    return gg;
  };

  // ───────────────────── pH-metro de sobremesa con brazo portaelectrodos ─────────────────────
  // Carcasa 200 × 80 mm de frente, pantalla con cifras de 22 mm. Origen: centro de la base.
  K.phmetro = function (p, o) {
    var gg = g(p), w = 200, h = 160, y0 = -h;
    el('rect', { x: -w + 12, y: -6, width: 34, height: 6, rx: 2, fill: '#15191d' }, gg); el('rect', { x: w - 46, y: -6, width: 34, height: 6, rx: 2, fill: '#15191d' }, gg);
    el('path', { d: 'M' + (-w + 12) + ' ' + y0 + ' L' + (w - 12) + ' ' + y0 + ' Q' + w + ' ' + y0 + ' ' + w + ' ' + (y0 + 12) + ' L' + w + ' -14 Q' + w + ' -6 ' + (w - 8) + ' -6 L' + (-w + 8) + ' -6 Q' + (-w) + ' -6 ' + (-w) + ' -14 L' + (-w) + ' ' + (y0 + 12) + ' Q' + (-w) + ' ' + y0 + ' ' + (-w + 12) + ' ' + y0 + ' Z', fill: 'url(#vCaja)', stroke: '#7c8a96', 'stroke-width': 1.2 }, gg);
    el('rect', { x: -w + 4, y: y0 + 3, width: 2 * w - 8, height: 3, rx: 1.5, fill: '#fff', opacity: .9 }, gg);
    el('rect', { x: -w + 16, y: y0 + 14, width: 2 * w - 120, height: h - 34, rx: 8, fill: 'url(#vPanel)', stroke: '#0b0f12', 'stroke-width': 1 }, gg);
    el('rect', { x: -w + 28, y: y0 + 24, width: 2 * w - 144, height: h - 54, rx: 4, fill: 'url(#vLCD)', stroke: '#5b6a55', 'stroke-width': 1 }, gg);
    K.lcd(gg, w - 150, y0 + 40, o.pH == null ? '--,--' : o.pH.toFixed(2).replace('.', ','), 50, { color: '#1a2419' });
    txt(gg, w - 142, y0 + 66, 'pH', { 'font-size': 18, 'font-weight': 800, fill: '#1a2419' });
    txt(gg, -w + 40, y0 + 112, (o.T || i18n.num(21.4, 1)) + ' °C', { 'font-size': 14, 'font-weight': 600, fill: '#1a2419' });
    txt(gg, -w + 150, y0 + 112, i18n.t('ESTABLE'), { 'font-size': 11, 'font-weight': 700, fill: '#1a2419', opacity: o.estable === false ? .15 : 1 });
    // teclas
    (o.teclas || [['CAL', -32], ['MEDIR', 8], ['ON', 48]]).forEach(function (t, i) { var ty = y0 + 26 + i * 40; el('rect', { x: w - 92, y: ty, width: 76, height: 30, rx: 6, fill: 'url(#vEsmalte)', stroke: '#7c8a96', 'stroke-width': 1 }, gg); txt(gg, w - 54, ty + 20, t[0], { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'middle', fill: '#3a4855' }); });
    return { g: gg, cable: [w - 30, y0] };
  };

  // Electrodo combinado de pH: cuerpo de epoxi Ø 12 mm, bulbo de vidrio y cable. Origen: punta del bulbo.
  K.electrodo = function (p, o) {
    var gg = g(p), L = 240;
    el('path', { d: 'M-12 ' + (-L) + ' L12 ' + (-L) + ' L12 -34 Q12 -26 8 -22 L8 -8 L-8 -8 L-8 -22 Q-12 -26 -12 -34 Z', fill: 'url(#vElectrodo)', stroke: '#000', 'stroke-width': 1 }, gg);
    el('rect', { x: -9, y: -L + 40, width: 18, height: 120, rx: 3, fill: 'url(#vKCl)', opacity: .85 }, gg);   // ventana con KCl
    el('rect', { x: -12, y: -L - 30, width: 24, height: 30, rx: 4, fill: 'url(#vTapaNegra)', stroke: '#000', 'stroke-width': 1 }, gg);
    el('path', { d: 'M-8 -8 L-8 -4 A8 8 0 0 0 8 -4 L8 -8 Z', fill: '#dfeaf2', stroke: '#4a6377', 'stroke-width': 1 }, gg);   // bulbo
    el('circle', { cx: -3, cy: -5, r: 1.6, fill: '#fff' }, gg);
    txt(gg, 0, -L + 30, 'pH', { 'font-size': 9, 'font-weight': 700, fill: '#e9eef1', 'text-anchor': 'middle' });
    return { g: gg, cable: [0, -L - 30] };
  };

  // ───────────────────── Cartel de indicadores (a escala de banco, plastificado) ─────────────────────
  K.cartelIndicadores = function (p, o) {
    var gg = g(p, { transform: 'translate(' + o.x + ',' + o.y + ')' }), W = o.W || 300, H = 172;
    el('rect', { x: 5, y: 7, width: W, height: H, rx: 3, fill: '#1d2a35', opacity: .16, filter: 'url(#kS3)' }, gg);
    el('rect', { x: 0, y: 0, width: W, height: H, rx: 3, fill: '#fdfdfb', stroke: '#c8d0d6', 'stroke-width': 1 }, gg);
    el('path', { d: 'M' + (W * .55) + ' 0 L' + (W * .72) + ' 0 L' + (W * .3) + ' ' + H + ' L' + (W * .13) + ' ' + H + ' Z', fill: '#fff', opacity: .35 }, gg);
    [[16, -6], [W - 60, -6]].forEach(function (c) { el('rect', { x: c[0], y: c[1], width: 44, height: 14, fill: 'url(#vCinta)', opacity: .9, transform: 'rotate(' + (c[0] < 50 ? -4 : 3) + ' ' + (c[0] + 22) + ' 1)' }, gg); });
    txt(gg, 14, 28, i18n.t('INDICADORES'), { 'font-size': 15, 'font-weight': 800, 'letter-spacing': 1.3 });
    txt(gg, W - 14, 28, i18n.t('zona de viraje'), { 'font-size': 13, fill: '#4a5863', 'text-anchor': 'end' });
    var x0 = 158, x1 = W - 14, X = function (v) { return x0 + (x1 - x0) * v / 14; }, filas = [
      ['Naranja de metilo', 3.1, 4.4, '#d6332a', '#f2c230'],
      ['Azul de bromotimol', 6.0, 7.6, '#e8c62a', '#2b5fb0'],
      ['Fenolftaleína', 8.2, 10.0, '#f6f3f4', '#d0217f']];
    filas.forEach(function (f, i) {
      var y = 52 + i * 32, id = 'vInd' + (++n), gr = el('linearGradient', { id: id, x1: X(f[1]), y1: 0, x2: X(f[2]), y2: 0, gradientUnits: 'userSpaceOnUse' }, gg);
      el('stop', { offset: 0, 'stop-color': f[3] }, gr); el('stop', { offset: 1, 'stop-color': f[4] }, gr);
      txt(gg, 14, y + 13, i18n.t(f[0]), { 'font-size': 14, 'font-weight': i === 2 ? 700 : 500 });
      el('rect', { x: x0, y: y, width: x1 - x0, height: 16, rx: 2, fill: 'url(#' + id + ')', stroke: '#b9c3ca', 'stroke-width': .8 }, gg);
      el('line', { x1: X(f[1]), y1: y - 3, x2: X(f[1]), y2: y + 19, stroke: TINTA, 'stroke-width': 1 }, gg);
      el('line', { x1: X(f[2]), y1: y - 3, x2: X(f[2]), y2: y + 19, stroke: TINTA, 'stroke-width': 1 }, gg);
    });
    // eje de pH
    var ye = 146; el('line', { x1: x0, y1: ye, x2: x1, y2: ye, stroke: TINTA, 'stroke-width': 1.2 }, gg);
    for (var v = 0; v <= 14; v += 2) { el('line', { x1: X(v), y1: ye, x2: X(v), y2: ye + 5, stroke: TINTA }, gg); txt(gg, X(v), ye + 19, String(v), { 'font-size': 13, 'text-anchor': 'middle' }); }
    txt(gg, 14, ye + 8, 'pH', { 'font-size': 14, 'font-weight': 700 });
    return gg;
  };
})();
// Pera de goma de tres válvulas suelta en la encimera (A aire, S aspirar, E expulsar). Origen: apoyo.
(function () {
  var K = window.KIT, el = K.el, txt = K.txt, g = K.g;
  K.pera = function (p) {
    var q = g(p), px = 0, py = -56;
    el('ellipse', { cx: 4, cy: 2, rx: 64, ry: 5, fill: '#1f2e3a', opacity: .3, filter: 'url(#vBlur3)' }, q);
    el('path', { d: 'M-50 -48 L-100 -50 L-100 -30 L-48 -24 Z', fill: 'url(#vGomaRoja)', stroke: '#3b0603', 'stroke-width': 1 }, q);
    el('circle', { cx: -100, cy: -40, r: 13, fill: 'url(#vBulboPera)', stroke: '#3b0603', 'stroke-width': 1 }, q);
    el('path', { d: 'M50 -66 L96 -66 L96 -46 L50 -46 Z', fill: 'url(#vGomaRoja)', stroke: '#3b0603', 'stroke-width': 1 }, q);
    el('path', { d: 'M96 -64 L124 -62 L124 -50 L96 -48 Z', fill: '#c9cfd3', stroke: '#6f7c86', 'stroke-width': .8, opacity: .9 }, q);
    el('circle', { cx: px, cy: py, r: 56, fill: 'url(#vBulboPera)', stroke: '#3b0603', 'stroke-width': 1.2 }, q);
    el('ellipse', { cx: -20, cy: -84, rx: 20, ry: 11, fill: '#fff', opacity: .22 }, q);
    [['A', -6, -66], ['S', -100, -35], ['E', 74, -51]].forEach(function (t) { txt(q, t[1], t[2], t[0], { 'font-size': 14, 'font-weight': 800, fill: '#fbe3dc', 'text-anchor': 'middle' }); });
    return q;
  };
})();
// Papel de filtro doblado sobre la encimera (para dejar la pipeta). Origen: centro, apoyo.
(function () {
  var K = window.KIT, el = K.el, g = K.g;
  K.papel = function (p, o) {
    var gg = g(p), w = o.w || 600;
    el('path', { d: 'M' + (-w / 2) + ' 0 L' + (-w / 2 + 6) + ' -5 L' + (w / 2 - 4) + ' -6 L' + (w / 2) + ' 0 Z', fill: '#fbfbf8', stroke: '#c9cfd2', 'stroke-width': 1 }, gg);
    el('line', { x1: -w / 2 + 10, y1: -4.6, x2: w / 2 - 8, y2: -5.4, stroke: '#fff', 'stroke-width': 1.2 }, gg);
    el('line', { x1: -w / 6, y1: -5.5, x2: -w / 6 + 2, y2: 0, stroke: '#dde2e4', 'stroke-width': 1.2 }, gg);
    return gg;
  };
})();
// Guía de la lupa: recuadro y dos tangentes que no se cruzan (sustituye a K.guia en este boceto)
(function () {
  var K = window.KIT, el = K.el, g = K.g;
  K.guia = function (p, bx, by, bw, bh, lx, ly, R) {
    var gg = g(p), r = R + 9, cx = bx + bw / 2, cy = by + bh / 2, a0 = Math.atan2(cy - ly, cx - lx);
    el('rect', { x: bx, y: by, width: bw, height: bh, rx: 3, fill: 'none', stroke: '#14202b', 'stroke-width': 1.3 }, gg);
    var esq = [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].map(function (q) {
      var d = Math.atan2(q[1] - ly, q[0] - lx) - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return { q: q, d: d };
    }).sort(function (a, b) { return a.d - b.d; });
    [[esq[0], -1], [esq[3], 1]].forEach(function (e) {
      var q = e[0].q, dx = q[0] - lx, dy = q[1] - ly, dist = Math.hypot(dx, dy), t = Math.atan2(dy, dx) + e[1] * Math.acos(r / dist);
      el('line', { x1: lx + r * Math.cos(t), y1: ly + r * Math.sin(t), x2: q[0], y2: q[1], stroke: '#14202b', 'stroke-width': .9, opacity: .45 }, gg);
    });
    return gg;
  };
})();
// ─────────── Versión más realista (2026-12-13, tras «tienen que ser mucho más realistas») ───────────
(function () {
  'use strict';
  var K = window.KIT, el = K.el, txt = K.txt, g = K.g, n = 0;
  var _defs = K.defsVal;
  K.defsVal = function (svg) {
    var d = _defs(svg);
    function grad(id, horiz, stops) {
      var gr = el('linearGradient', horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    // sombreado de una etiqueta pegada a un cilindro
    grad('vEtq', true, [[0, '#0d1720', .34], [.12, '#0d1720', .08], [.3, '#ffffff', .18], [.42, '#ffffff', 0], [.78, '#0d1720', 0], [.94, '#0d1720', .2], [1, '#0d1720', .42]]);
    // pintura martelé de la base del soporte
    grad('vMartele', false, [[0, '#6e8293'], [.08, '#4b5d6c'], [.5, '#33434f'], [1, '#1d2830']]);
    grad('vZamak', false, [[0, '#f2f4f5'], [.18, '#c9d0d5'], [.5, '#9ba6ae'], [.82, '#7b8790'], [1, '#5c6770']]);
    grad('vZamakH', true, [[0, '#6b7780'], [.2, '#c4ccd2'], [.42, '#eef1f3'], [.6, '#aab4bb'], [1, '#6b7780']]);
    grad('vVinilo', false, [[0, '#ffffff'], [.4, '#eef1f2'], [1, '#c4ccd1']]);
    d.insertAdjacentHTML('beforeend',
      '<filter id="vMart" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.18"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '<radialGradient id="vCaustica" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>');
    return d;
  };

  // Reflejo de la ventana del laboratorio sobre vidrio cilíndrico: dos bandas a la izquierda, una fina a la derecha
  K.reflejo = function (p, xl, xr, y0, y1, op) {
    var w = xr - xl, gg = g(p, { opacity: op == null ? 1 : op });
    el('rect', { x: xl + w * .1, y: y0, width: Math.max(1.2, w * .11), height: y1 - y0, fill: '#fff', opacity: .78 }, gg);
    el('rect', { x: xl + w * .25, y: y0, width: Math.max(.8, w * .05), height: y1 - y0, fill: '#fff', opacity: .45 }, gg);
    el('rect', { x: xl + w * .8, y: y0, width: Math.max(.6, w * .035), height: y1 - y0, fill: '#fff', opacity: .55 }, gg);
    el('rect', { x: xl + w * .9, y: y0, width: Math.max(.6, w * .05), height: y1 - y0, fill: '#2c4558', opacity: .12 }, gg);
    return gg;
  };

  // ── Pinza doble para buretas (tipo Fisher): cuerpo de zamak con resalte para la varilla,
  //    mariposa de apriete por delante y, a cada lado, dos dedos con muelle forrados de vinilo blanco.
  K.pinzaBureta = function (p, o) {
    var gg = g(p), dx = o.dx, rb = o.rb || 13, ext = Math.abs(dx);
    // brazo de fundición con nervio central, de lado a lado
    el('path', { d: 'M' + (-ext + 24) + ' -9 Q' + (-ext * .5) + ' -12 -26 -15 L26 -15 Q' + (ext * .5) + ' -12 ' + (ext - 24) + ' -9 L' + (ext - 24) + ' 9 Q' + (ext * .5) + ' 12 26 15 L-26 15 Q' + (-ext * .5) + ' 12 ' + (-ext + 24) + ' 9 Z', fill: 'url(#vZamak)', stroke: '#4e5962', 'stroke-width': 1 }, gg);
    el('path', { d: 'M' + (-ext + 26) + ' -6 Q' + (-ext * .5) + ' -9 -24 -11 L24 -11 Q' + (ext * .5) + ' -9 ' + (ext - 26) + ' -6', fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .8 }, gg);
    el('line', { x1: -ext + 26, y1: 2, x2: ext - 26, y2: 2, stroke: '#5c6770', 'stroke-width': .8, opacity: .5 }, gg);
    // resalte que abraza la varilla
    el('rect', { x: -26, y: -24, width: 52, height: 48, rx: 8, fill: 'url(#vZamakH)', stroke: '#4e5962', 'stroke-width': 1.1 }, gg);
    el('rect', { x: -22, y: -21, width: 44, height: 3, rx: 1.5, fill: '#fff', opacity: .7 }, gg);
    // mariposa de apriete (vista de frente)
    el('path', { d: 'M-24 -6 Q-30 0 -24 6 L-7 4 L-7 -4 Z M24 -6 Q30 0 24 6 L7 4 L7 -4 Z', fill: 'url(#vZamak)', stroke: '#4e5962', 'stroke-width': .9 }, gg);
    el('circle', { cx: 0, cy: 0, r: 9, fill: 'url(#kCromo)', stroke: '#46525c', 'stroke-width': .9 }, gg);
    el('circle', { cx: -2.5, cy: -2.5, r: 2.2, fill: '#fff', opacity: .8 }, gg);
    // los dos juegos de dedos (el de la bureta y el del otro lado, cerrado)
    [-1, 1].forEach(function (s) {
      var xj = s * ext, lleno = (s < 0) === (dx < 0), ab = lleno ? rb + 3 : 3;
      // muelle helicoidal en el pivote
      for (var i = 0; i < 6; i++) el('ellipse', { cx: xj - s * (ab + 22) + s * i * 2.6, cy: 0, rx: 2, ry: 7, fill: 'none', stroke: '#5a656e', 'stroke-width': 1.2 }, gg);
      // dedo trasero (se ve por detrás de la bureta, más oscuro)
      el('path', { d: 'M' + (xj - s * (ab + 26)) + ' -10 Q' + (xj - s * ab) + ' -16 ' + (xj + s * (ab + 2)) + ' -12 L' + (xj + s * (ab + 8)) + ' -6 L' + (xj + s * (ab + 2)) + ' -3 Q' + (xj - s * ab) + ' -7 ' + (xj - s * (ab + 26)) + ' -2 Z', fill: '#d9dee1', stroke: '#8f9aa2', 'stroke-width': .8 }, gg);
    });
    return gg;
  };
  // Dedo delantero forrado de vinilo, que abraza la bureta por delante
  K.pinzaBuretaDelante = function (p, o) {
    var gg = g(p), dx = o.dx, rb = o.rb || 13, ext = Math.abs(dx);
    [-1, 1].forEach(function (s) {
      var xj = s * ext, lleno = (s < 0) === (dx < 0), ab = lleno ? rb + 3 : 3;
      el('path', { d: 'M' + (xj - s * (ab + 26)) + ' 2 Q' + (xj - s * ab) + ' 14 ' + (xj) + ' 12 Q' + (xj + s * (ab + 4)) + ' 10 ' + (xj + s * (ab + 9)) + ' 4 L' + (xj + s * (ab + 6)) + ' 1 Q' + (xj + s * ab) + ' 6 ' + xj + ' 6 Q' + (xj - s * ab) + ' 6 ' + (xj - s * (ab + 26)) + ' -4 Z', fill: 'url(#vVinilo)', stroke: '#8f9aa2', 'stroke-width': .9 }, gg);
      el('path', { d: 'M' + (xj - s * (ab + 22)) + ' 3 Q' + (xj - s * ab) + ' 11 ' + xj + ' 9.5', fill: 'none', stroke: '#fff', 'stroke-width': 1.6 }, gg);
    });
    return gg;
  };

  // ── Soporte: base de fundición con pintura martelé, chaflán, resalte roscado y tacos de goma
  var _sop = K.soporteBureta;
  K.soporteBureta = function (p, o) {
    o = o || {}; var gg = g(p), H = o.alto || 1500, bx0 = o.bx0 || -300, bx1 = o.bx1 || 140, hb = 26;
    el('ellipse', { cx: (bx0 + bx1) / 2 + 12, cy: 6, rx: (bx1 - bx0) / 2 + 18, ry: 9, fill: '#1f2e3a', opacity: .38, filter: 'url(#vBlur6)' }, gg);
    [bx0 + 14, bx1 - 50].forEach(function (x) { el('rect', { x: x, y: -5, width: 36, height: 5, rx: 2, fill: '#0b0d0f' }, gg); });
    var base = 'M' + bx0 + ' -5 L' + (bx0 + 3) + ' -18 L' + (bx0 + 14) + ' ' + (-hb - 4) + ' L' + (bx1 - 14) + ' ' + (-hb - 4) + ' L' + (bx1 - 3) + ' -18 L' + bx1 + ' -5 Z';
    el('path', { d: base, fill: 'url(#vMartele)', stroke: '#0b1014', 'stroke-width': 1.2 }, gg);
    el('path', { d: base, fill: '#fff', filter: 'url(#vMart)', opacity: .5 }, gg);
    el('path', { d: 'M' + (bx0 + 3) + ' -18 L' + (bx1 - 3) + ' -18', stroke: '#8ea2b2', 'stroke-width': 1.2, opacity: .6 }, gg);
    el('path', { d: 'M' + (bx0 + 15) + ' ' + (-hb - 2.5) + ' L' + (bx1 - 15) + ' ' + (-hb - 2.5), stroke: '#a9bccb', 'stroke-width': 1.6, opacity: .9 }, gg);
    // resalte de fundición con la varilla roscada y su contratuerca
    el('path', { d: 'M-26 ' + (-hb - 4) + ' Q-24 ' + (-hb - 16) + ' -15 ' + (-hb - 18) + ' L15 ' + (-hb - 18) + ' Q24 ' + (-hb - 16) + ' 26 ' + (-hb - 4) + ' Z', fill: 'url(#vMartele)', stroke: '#0b1014', 'stroke-width': 1 }, gg);
    el('rect', { x: -17, y: -hb - 30, width: 34, height: 12, rx: 2, fill: 'url(#kCromo)', stroke: '#46525c', 'stroke-width': .9 }, gg);
    [-11, -5, 1, 7].forEach(function (x) { el('line', { x1: x, y1: -hb - 29, x2: x, y2: -hb - 19, stroke: '#5c6872', 'stroke-width': .7 }, gg); });
    el('rect', { x: -12, y: -H, width: 24, height: H - hb - 30, fill: 'url(#kCromo)', stroke: '#46525c', 'stroke-width': 1 }, gg);
    K.reflejo(gg, -12, 12, -H + 4, -hb - 34, .35);
    el('ellipse', { cx: 0, cy: -H, rx: 12, ry: 3, fill: '#e9eef1', stroke: '#46525c', 'stroke-width': 1 }, gg);
    return { g: gg, hb: hb + 4 };
  };

  // ── Bureta: añade la mitad trasera de los anillos (se ve a través del vidrio), bordes oscuros del líquido y reflejos
  var _bur = K.bureta;
  K.bureta = function (p, o) {
    var gg = _bur(p, o), B = K.BURETA, ri = B.ri, re = B.re, ym = K.yBureta(o.V), gr = g(gg);
    for (var k = 0; k <= 50; k++) {
      var y = B.y0 + k * B.mL;
      el('path', { d: 'M' + (-re + .5) + ' ' + y + ' Q0 ' + (y - 3.2) + ' ' + (re - .5) + ' ' + y, fill: 'none', stroke: '#1b3f86', 'stroke-width': .45, opacity: o.detalle ? .12 : .28 }, gr);
    }
    var y0 = Math.max(ym, B.top + 12) + 3;
    el('line', { x1: -ri + .5, y1: y0, x2: -ri + .5, y2: -206, stroke: '#4f7697', 'stroke-width': .9, opacity: .45 }, gr);
    el('line', { x1: ri - .5, y1: y0, x2: ri - .5, y2: -206, stroke: '#4f7697', 'stroke-width': 1.3, opacity: .55 }, gr);
    K.reflejo(gr, -re, re, B.top + 14, -212, o.detalle ? .25 : .55);
    return gg;
  };

  // ── Erlenmeyer: reborde en la boca, reflejos de ventana y cáustica sobre el azulejo
  var _erl = K.erlen;
  K.erlen = function (p, o) {
    var gg = g(p);
    // cáustica: el fondo de vidrio y el líquido concentran la luz delante de la base (teñida si el líquido es rosa)
    var col = o.color || (o.pH == null ? null : K.colorFenol(o.pH));
    el('ellipse', { cx: 14, cy: 1, rx: 60, ry: 3.5, fill: 'url(#vCaustica)', opacity: .9 }, gg);
    if (col && col.a > .05) el('ellipse', { cx: 14, cy: 1, rx: 48, ry: 2.6, fill: K.rgba(col, 1.4) }, gg);
    var r = _erl(gg, o);
    el('path', { d: 'M-40 -290 Q-41 -283 -36 -280 L36 -280 Q41 -283 40 -290', fill: 'none', stroke: '#4a6377', 'stroke-width': 1.2 }, gg);
    el('rect', { x: -39, y: -292, width: 78, height: 10, rx: 5, fill: 'url(#vTubo)', stroke: '#4a6377', 'stroke-width': 1 }, gg);
    el('line', { x1: -34, y1: -289, x2: 20, y2: -289, stroke: '#fff', 'stroke-width': 1.4, opacity: .9 }, gg);
    K.reflejo(gg, -34, 34, -278, -200, .6);
    el('path', { d: 'M24 -190 L62 -40', stroke: '#fff', 'stroke-width': 2, opacity: .45, 'stroke-linecap': 'round' }, gg);
    return r;
  };

  // ── Botellas y frascos: sombra de la etiqueta curvada y reflejos
  var _pe = K.botellaPE;
  K.botellaPE = function (p, o) {
    var gg = _pe(p, o);
    el('rect', { x: -76, y: -250, width: 152, height: 190, rx: 3, fill: 'url(#vEtq)' }, gg);
    el('rect', { x: -88, y: -330, width: 176, height: 320, fill: '#fff', filter: 'url(#vMart)', opacity: .12 }, gg);
    // anillo de precinto del tapón
    el('rect', { x: -33, y: -414, width: 66, height: 6, rx: 2, fill: '#e8ecee', stroke: '#9aa4aa', 'stroke-width': .8 }, gg);
    return gg;
  };
  var _gl = K.frascoGL;
  K.frascoGL = function (p, o) {
    var gg = _gl(p, o);
    el('rect', { x: -56, y: -160, width: 112, height: 64, fill: 'url(#vEtq)', transform: 'rotate(-1.5 0 -120)' }, gg);
    K.reflejo(gg, -70, 70, -200, -14, .6);
    // fondo grueso: refracción del líquido en la base
    el('path', { d: 'M-62 -6 Q0 -16 62 -6', fill: 'none', stroke: '#8fa9ba', 'stroke-width': 1.4 }, gg);
    return gg;
  };
  var _cg = K.cuentagotas;
  K.cuentagotas = function (p, o) {
    var gg = _cg(p, o);
    el('rect', { x: -34, y: -112, width: 68, height: 72, fill: 'url(#vEtq)' }, gg);
    el('rect', { x: -32, y: -150, width: 5, height: 136, rx: 2.5, fill: '#ffe0b8', opacity: .55 }, gg);
    return gg;
  };
  var _v250 = K.vaso250;
  K.vaso250 = function (p, o) { var gg = _v250(p, o); K.reflejo(gg, -70, 70, -184, -10, .55); return gg; };
})();
