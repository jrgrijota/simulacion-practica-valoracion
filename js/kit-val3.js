/*
 * Valoración ácido-base · boceto v3 (2026-12-13), tras «acercarnos todo lo posible al hiperrealismo».
 * Se carga después de kit-valoracion.js y sustituye: fondo (encimera en y = 640, sin placas),
 * colocación de piezas (sombra en la pared, sombra de contacto y reflejo en la encimera),
 * bureta (25 mL, números esmaltados sobre el vidrio, menisco real) y matraz (Erlenmeyer de 100 mL).
 * Banco a 0,9 px/mm (ESC = 0,45 sobre los 2 px/mm de las piezas).
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, txt = K.txt, g = K.g, n = 0;
  var AZUL = '#1a3a7c';
  K.Y3 = 640;

  var _defs = K.defsVal;
  K.defsVal = function (svg) {
    var d = _defs(svg);
    function grad(id, horiz, stops) {
      var gr = el('linearGradient', horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    // líquido incoloro en un tubo: bordes oscuros por refracción, centro claro
    grad('wLiq', true, [[0, '#4f84ac', .72], [.12, '#9fc2da', .5], [.35, '#d6e8f4', .36], [.62, '#e0eef7', .32], [.86, '#a3c5dc', .5], [1, '#4c80a8', .74]]);
    // pared de vidrio (canto): banda oscura, luego filo de luz
    grad('wPared', true, [[0, '#3b566b', .7], [.22, '#9db4c4', .32], [.75, '#e8f0f5', .45], [1, '#ffffff', .7]]);
    grad('wLiqT', true, [[0, '#3f79a6', .8], [.2, '#8fb9d6', .6], [.55, '#d3e8f5', .5], [.85, '#8fb6d2', .62], [1, '#3a729e', .85]]);
    grad('wPalaR', true, [[0, '#dfe4e7'], [.16, '#ffffff'], [.5, '#eef1f3'], [.82, '#c3cad0'], [1, '#939ea8']]);
    grad('wParedR', true, [[0, '#ffffff', .55], [.3, '#d5e2ea', .4], [.75, '#8aa5b8', .4], [1, '#34506a', .75]]);
    // superficie cóncava del menisco: clara arriba, algo más densa en el fondo
    grad('wMenisco', false, [[0, '#e9f1f6', .5], [.4, '#b5cbd9', .45], [.8, '#5f819b', .7], [1, '#27455e', .92]]);
    // reflejo de ventana con los extremos difuminados
    grad('wVentana', false, [[0, '#fff', 0], [.04, '#fff', .9], [.47, '#fff', .9], [.49, '#fff', .15], [.52, '#fff', .9], [.96, '#fff', .85], [1, '#fff', 0]]);
    grad('wFundido', false, [[0, '#fff', .2], [1, '#fff', 0]]);
    d.insertAdjacentHTML('beforeend',
      '<filter id="wMuro" filterUnits="userSpaceOnUse" x="-20" y="-20" width="990" height="740"><feDropShadow dx="11" dy="12" stdDeviation="8" flood-color="#1c2b38" flood-opacity=".17"/></filter>' +
      '<filter id="wB05" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation=".5"/></filter>' +
      '<filter id="wB2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>' +
      '<filter id="wB8" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<linearGradient id="wRefMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>');
    return d;
  };

  // Fondo: el mismo alicatado y la misma encimera de la biblioteca, 88 px más abajo para ganar pared
  K.fondo3 = function (svg) {
    var gg = g(svg), dy = K.Y3 - 552;
    el('rect', { x: 0, y: 0, width: 946, height: dy + 4, fill: '#f2f5f7' }, gg);
    LAB.fondoDisolucion(g(gg, { transform: 'translate(0,' + dy + ')' }), { placas: [] });
    for (var jx = 143; jx < 946; jx += 300) { el('line', { x1: jx, y1: 0, x2: jx, y2: dy + 2, stroke: '#b9c4cc', 'stroke-width': 1.6, opacity: .55 }, gg); el('line', { x1: jx + 1.4, y1: 0, x2: jx + 1.4, y2: dy + 2, stroke: '#fff', 'stroke-width': 1, opacity: .8 }, gg); }
    el('line', { x1: 0, y1: 6, x2: 946, y2: 6, stroke: '#b9c4cc', 'stroke-width': 1.6, opacity: .55 }, gg);
    return gg;
  };

  // Coloca una pieza (dibujada a 2 px/mm) en el banco. Añade sombra sobre la pared, sombra de contacto
  // (ancho «w» en px de pieza) y un reflejo tenue en la encimera pulida.
  K.pieza = function (p, x, y, s, o) {
    o = o === false ? { muro: false } : (o || {});
    var id = 'wp' + (++n), apoyada = o.apoyo !== false && Math.abs(y - K.Y3) < 30;
    if (o.w) {
      el('ellipse', { cx: x + 5, cy: y + 4, rx: o.w * s / 2 + 8, ry: 5, fill: '#1f2e3a', opacity: .26, filter: 'url(#wB8)' }, p);
      el('ellipse', { cx: x + 1, cy: y + 1, rx: o.w * s / 2, ry: 1.8, fill: '#10181f', opacity: .5, filter: 'url(#wB2)' }, p);
    }
    if (apoyada && o.reflejo !== false) {
      var cid = id + 'c', mid = id + 'm';
      el('clipPath', { id: cid }, p).appendChild(el('rect', { x: 0, y: K.Y3 + .5, width: 946, height: 12 }));
      var m = el('mask', { id: mid, maskUnits: 'userSpaceOnUse', x: 0, y: K.Y3, width: 946, height: 14 }, p);
      el('rect', { x: 0, y: K.Y3, width: 946, height: 14, fill: 'url(#wRefMask)' }, m);
      var r = g(g(p, { 'clip-path': 'url(#' + cid + ')' }), { mask: 'url(#' + mid + ')', opacity: .3 });
      el('use', { href: '#' + id, transform: 'translate(0,' + (2 * K.Y3) + ') scale(1,-1)' }, r);
    }
    var ext = g(p, o.muro === false ? {} : { filter: 'url(#wMuro)' });
    return g(ext, { id: id, transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
  };

  // ───────────────────── Bureta de 25 mL, clase A, división 0,05 mL ─────────────────────
  // Origen: punta. Largo total 550 mm; tubo Ø ext. 11,4, int. 9,4 mm; 1 mL = 14,4 mm (28,8 px).
  var B = K.BURETA = { yLl: -110, y25: -240, mL: 28.8, y0: -960, top: -1100, re: 11.4, ri: 9.4, hm: 4.6, cap: 25 };
  K.yBureta = function (V) { return B.y0 + V * B.mL; };
  // perfil del menisco: fondo en ym, sube hm en la pared (casquete)
  function yMen(x, ym) { var u = Math.min(1, Math.abs(x) / B.ri); return ym - B.hm * (1 - Math.sqrt(1 - u * u * .985)); }
  function liquido(gg, o) {
    if (o.V == null) return;
    var ri = B.ri, yLl = B.yLl, ym = Math.max(K.yBureta(o.V), B.top + 20), x, d;
    // 3 · líquido: su borde de arriba es el fondo del menisco
    var pts = [];
    for (x = -ri; x <= ri + .01; x += .47) pts.push(x.toFixed(2) + ' ' + yMen(x, ym).toFixed(2));
    d = 'M' + pts.join(' L');
    el('path', { d: d + ' L' + ri + ' -204 Q' + ri + ' -191 4.4 -179 L4.4 ' + (yLl - 16) + ' L-4.4 ' + (yLl - 16) + ' L-4.4 -179 Q' + (-ri) + ' -191 ' + (-ri) + ' -204 Z', fill: 'url(#wLiq)' }, gg);
    // 4 · menisco: la corona de líquido que trepa por la pared se ve como una media luna clara
    //     entre la línea de contacto (recta) y el fondo de la superficie (curvo, donde se lee)
    var yc = ym - B.hm;
    el('path', { d: 'M' + (-ri) + ' ' + yc + ' L' + ri + ' ' + yc + ' L' + pts.slice().reverse().join(' L') + ' Z', fill: 'url(#wMenisco)' }, gg);
    el('path', { d: d, fill: 'none', stroke: '#1f3b52', 'stroke-width': .42, opacity: .9 }, gg);                       // fondo del menisco
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': .5, opacity: .8, transform: 'translate(0,.75)' }, gg); // luz refractada justo debajo
    el('line', { x1: -ri, y1: yc, x2: ri, y2: yc, stroke: '#6f93ad', 'stroke-width': .3, opacity: .8 }, gg); el('line', { x1: -ri + .6, y1: yc + .45, x2: ri - .6, y2: yc + .45, stroke: '#fff', 'stroke-width': .35, opacity: .85 }, gg);           // línea de contacto
  }
  K.buretaLiquido = function (gg, o) { var LQ = gg._liq; while (LQ.firstChild) LQ.removeChild(LQ.firstChild); liquido(LQ, o); };
  K.bureta = function (p, o) {
    var gg = g(p), re = B.re, ri = B.ri, yLl = B.yLl, ym = Math.max(K.yBureta(o.V), B.top + 20), det = !!o.detalle, x, d;
    var cono = function (r) { return 'L' + (-r) + ' -204 Q' + (-r) + ' -190 ' + (-(r > 10 ? 7 : 4.4)) + ' -178 L' + (-(r > 10 ? 7 : 4.4)) + ' ' + (yLl - 16) + ' L' + (r > 10 ? 7 : 4.4) + ' ' + (yLl - 16) + ' L' + (r > 10 ? 7 : 4.4) + ' -178 Q' + r + ' -190 ' + r + ' -204 '; };
    // 1 · interior del tubo (vidrio visto a través)
    el('path', { d: 'M' + (-re) + ' ' + (B.top + 6) + ' ' + cono(re) + 'L' + re + ' ' + (B.top + 6) + ' Z', fill: '#f6fafc', opacity: .42 }, gg);
    // 2 · mitad trasera de los anillos de cada mL
    var tr = g(gg);
    for (var k = 0; k <= B.cap; k++) { var yy = B.y0 + k * B.mL; el('path', { d: 'M' + (-ri) + ' ' + yy + ' Q0 ' + (yy - 3) + ' ' + ri + ' ' + yy, fill: 'none', stroke: AZUL, 'stroke-width': .45, opacity: det ? .16 : .3 }, tr); }
    // 3-4 · líquido y menisco, en su propio grupo para poder moverlos sin redibujar la bureta
    var LQ = g(gg); liquido(LQ, o); gg._liq = LQ;
    // 5 · graduación esmaltada sobre el vidrio: anillo cada mL, raya media cada 0,5, corta cada 0,1 y 0,05; número sobre el vidrio
    var gr = g(gg);
    for (k = 0; k <= B.cap * 20; k++) {
      var y = B.y0 + k * B.mL / 20, ent = k % 20 === 0, med = k % 10 === 0, dec = k % 2 === 0;
      if (!ent && !med && !det) continue;
      var x0 = ent ? -re + .4 : med ? -re * .7 : dec ? -re * .56 : -re * .46, x1 = ent ? re - .4 : med ? re * .22 : dec ? re * .02 : -re * .1;
      el('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: AZUL, 'stroke-width': ent ? .46 : .34, opacity: .95 }, gr);
      if (ent && k / 20 > 0 || k === 0) txt(gr, re * .6, y - 1.5, String(k / 20), { 'font-size': 5.4, fill: AZUL, 'font-weight': 700, 'text-anchor': 'middle' });
    }
    // rótulo esmaltado en la cabeza
    [['25 mL', 4.6, 700], ['±' + i18n.num(0.03, 2), 4, 500], ['Ex 20 °C', 3.1, 500], ['A', 6, 800]].forEach(function (t, i) { txt(gr, 1.6, B.y0 - 70 + i * 9, t[0], { 'font-size': t[1], 'font-weight': t[2], fill: AZUL, 'text-anchor': 'middle' }); });
    // 6 · paredes del tubo: canto oscuro con filo de luz; contorno fino
    el('rect', { x: -re, y: B.top + 6, width: re - ri, height: -204 - B.top - 6, fill: 'url(#wPared)' }, gg);
    el('rect', { x: ri, y: B.top + 6, width: re - ri, height: -204 - B.top - 6, fill: 'url(#wParedR)' }, gg);
    el('path', { d: 'M' + (-re) + ' ' + (B.top + 6) + ' ' + cono(re) + 'L' + re + ' ' + (B.top + 6), fill: 'none', stroke: '#33506a', 'stroke-width': .7, 'stroke-linejoin': 'round' }, gg);
    // 7 · reflejos de la ventana (bandas largas, difuminadas en los extremos) y un reflejo ancho muy tenue
    el('rect', { x: -ri + .9, y: B.top + 30, width: 1.7, height: 830, fill: 'url(#wVentana)', filter: det ? '' : 'url(#wB05)', opacity: det ? .5 : .95 }, gg);
    el('rect', { x: -ri + 3.3, y: B.top + 60, width: .6, height: 760, fill: 'url(#wVentana)', opacity: det ? .3 : .5 }, gg);
    el('rect', { x: ri - 3, y: B.top + 44, width: 1.1, height: 800, fill: 'url(#wVentana)', opacity: det ? .3 : .55 }, gg);
    // 8 · boca: borde requemado, algo más grueso
    el('path', { d: 'M' + (-re - 1.6) + ' ' + (B.top + 1) + ' Q' + (-re - 2) + ' ' + (B.top + 6) + ' ' + (-re) + ' ' + (B.top + 8) + ' L' + re + ' ' + (B.top + 8) + ' Q' + (re + 2) + ' ' + (B.top + 6) + ' ' + (re + 1.6) + ' ' + (B.top + 1) + ' Z', fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .7 }, gg);
    el('ellipse', { cx: 0, cy: B.top + 1, rx: re + 1.6, ry: 1.7, fill: '#f3f8fb', stroke: '#33506a', 'stroke-width': .6 }, gg);
    el('ellipse', { cx: 0, cy: B.top + 1, rx: ri, ry: 1, fill: '#c9d8e2', opacity: .7 }, gg);
    // 9 · llave de PTFE vista de lado: boca del barril (anillo de vidrio), macho blanco y maneta.
    //     Cerrada = maneta perpendicular al tubo; abierta = alineada con él.
    var LL = g(gg), ab = o.llave || 0, ang = 90 - 90 * ab, liq = 'url(#wLiq)';
    el('rect', { x: -7, y: yLl - 34, width: 14, height: 68, fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .7 }, LL);
    if (o.V != null) el('rect', { x: -4.4, y: yLl - 34, width: 8.8, height: 20, fill: 'url(#wLiq)' }, LL);
    el('circle', { cx: 2, cy: yLl + 3, r: 19, fill: '#1c2b38', opacity: .14, filter: 'url(#wB2)' }, LL);
    el('circle', { cx: 0, cy: yLl, r: 18.5, fill: '#eef4f7', 'fill-opacity': .75, stroke: '#33506a', 'stroke-width': .9 }, LL);
    el('circle', { cx: 0, cy: yLl, r: 18.5, fill: 'url(#vTubo)' }, LL);
    el('circle', { cx: 0, cy: yLl, r: 15.2, fill: 'none', stroke: '#7f9bb0', 'stroke-width': .8 }, LL);
    el('circle', { cx: 0, cy: yLl, r: 13.6, fill: 'url(#vPTFE)', stroke: '#8793a0', 'stroke-width': .7 }, LL);
    el('path', { d: 'M-12 ' + (yLl - 7) + ' A14 14 0 0 1 4 ' + (yLl - 13), fill: 'none', stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, LL);
    el('rect', { x: -48, y: yLl - 6, width: 96, height: 17, rx: 8, fill: '#1c2b38', opacity: .2, filter: 'url(#wB2)', transform: 'rotate(' + (ang - 90) + ' 0 ' + yLl + ') translate(2,3)' }, LL);
    var M = g(LL, { transform: 'rotate(' + ang + ' 0 ' + yLl + ')' });
    el('rect', { x: -2.8, y: yLl - 13.6, width: 5.6, height: 27.2, rx: 1.6, fill: ab > .05 ? '#b8d3e4' : '#e3e8eb', stroke: '#a4afb7', 'stroke-width': .4 }, M);
    el('path', { d: 'M-6.5 ' + (yLl - 47) + ' Q0 ' + (yLl - 51) + ' 6.5 ' + (yLl - 47) + ' L8.5 ' + (yLl - 9) + ' Q0 ' + (yLl - 5) + ' -8.5 ' + (yLl - 9) + ' Z', fill: 'url(#wPalaR)', stroke: '#6b7882', 'stroke-width': .7 }, M);
    el('path', { d: 'M-8.5 ' + (yLl + 9) + ' Q0 ' + (yLl + 5) + ' 8.5 ' + (yLl + 9) + ' L6.5 ' + (yLl + 47) + ' Q0 ' + (yLl + 51) + ' -6.5 ' + (yLl + 47) + ' Z', fill: 'url(#wPalaR)', stroke: '#6b7882', 'stroke-width': .7 }, M);
    el('line', { x1: 0, y1: yLl - 45, x2: 0, y2: yLl - 12, stroke: '#aeb8c0', 'stroke-width': .8 }, M); el('line', { x1: 0, y1: yLl + 12, x2: 0, y2: yLl + 45, stroke: '#aeb8c0', 'stroke-width': .8 }, M);
    el('line', { x1: -3.6, y1: yLl - 44, x2: -3.6, y2: yLl - 13, stroke: '#fff', 'stroke-width': 1.5 }, M); el('line', { x1: -3.6, y1: yLl + 13, x2: -3.6, y2: yLl + 44, stroke: '#fff', 'stroke-width': 1.5 }, M);
    el('circle', { cx: 0, cy: yLl, r: 9.5, fill: 'url(#vPTFE)', stroke: '#76838e', 'stroke-width': .8 }, M);
    el('circle', { cx: 0, cy: yLl, r: 5, fill: 'none', stroke: '#b7c0c7', 'stroke-width': .7 }, M);
    el('ellipse', { cx: -3, cy: yLl - 3.4, rx: 3, ry: 2, fill: '#fff', opacity: .95 }, LL);
    // 10 · tubo de salida y punta afilada, con el líquido (o el aire) dentro
    liq = 'url(#wLiqT)';
    var pl = g(gg), bore = 'M-3.6 ' + (yLl + 16) + ' L-3.6 -62 Q-3.6 -42 -2 -24 L-1 0 L1 0 L2 -24 Q3.6 -42 3.6 -62 L3.6 ' + (yLl + 16) + ' Z';
    el('path', { d: bore, fill: o.V == null ? '#f6fafc' : liq, opacity: o.V == null ? .4 : 1 }, pl);
    if (o.burbuja) {
      var b0 = yLl + 24, b1 = yLl + 46;
      el('path', { d: 'M-3.6 ' + (b0 + 4) + ' Q-3.6 ' + (b0 - .5) + ' 0 ' + (b0 - .8) + ' Q3.6 ' + (b0 - .5) + ' 3.6 ' + (b0 + 4) + ' L3.6 ' + (b1 - 4) + ' Q3.6 ' + (b1 + .5) + ' 0 ' + (b1 + .8) + ' Q-3.6 ' + (b1 + .5) + ' -3.6 ' + (b1 - 4) + ' Z', fill: '#fdfeff', stroke: '#35566f', 'stroke-width': .7 }, pl);
      el('line', { x1: -1.9, y1: b0 + 4, x2: -1.9, y2: b1 - 5, stroke: '#fff', 'stroke-width': 1.1, 'stroke-linecap': 'round' }, pl);
      el('path', { d: 'M2.4 ' + (b0 + 3) + ' L2.4 ' + (b1 - 3), stroke: '#6f90a8', 'stroke-width': .7, opacity: .8 }, pl);
      el('ellipse', { cx: -1.4, cy: b0 + 2.4, rx: 1, ry: .7, fill: '#fff' }, pl);
    }
    el('path', { d: 'M-7 ' + (yLl + 16) + ' L-7 -62 Q-7 -42 -4.4 -24 L-2.6 0 L2.6 0 L4.4 -24 Q7 -42 7 -62 L7 ' + (yLl + 16) + ' Z', fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .7, 'stroke-linejoin': 'round' }, gg);
    el('line', { x1: -5.2, y1: yLl + 22, x2: -5, y2: -46, stroke: '#fff', 'stroke-width': 1, opacity: .85 }, gg);
    if (o.gota) { var rg = 2 + 3 * o.gota; el('path', { d: 'M-2.4 -1 Q-2.6 ' + (rg * .6) + ' ' + (-rg) + ' ' + (rg * 1.5) + ' A' + rg + ' ' + rg + ' 0 1 0 ' + rg + ' ' + (rg * 1.5) + ' Q2.6 ' + (rg * .6) + ' 2.4 -1 Z', fill: 'url(#vGota)', stroke: '#4f7896', 'stroke-width': .5 }, gg); el('ellipse', { cx: -rg * .35, cy: rg * 1.3, rx: rg * .22, ry: rg * .34, fill: '#fff', opacity: .95 }, gg); }
    // 11 · embudo de vidrio en la boca al llenar (Ø 40 mm)
    if (o.embudo) {
      var e = g(gg), yb = B.top - 10;
      el('path', { d: 'M-3.6 ' + (B.top + 50) + ' L-3.6 ' + yb + ' L-40 ' + (yb - 52) + ' L40 ' + (yb - 52) + ' L3.6 ' + yb + ' L3.6 ' + (B.top + 50) + ' Z', fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .8, 'stroke-linejoin': 'round' }, e);
      el('path', { d: 'M-34 ' + (yb - 46) + ' L34 ' + (yb - 46) + ' L3 ' + (yb - 2) + ' L-3 ' + (yb - 2) + ' Z', fill: '#f6fafc', opacity: .35 }, e);
      el('ellipse', { cx: 0, cy: yb - 52, rx: 40, ry: 3.2, fill: '#f1f6f9', stroke: '#33506a', 'stroke-width': .8 }, e);
      el('ellipse', { cx: 0, cy: yb - 52, rx: 37, ry: 2.2, fill: 'none', stroke: '#9fb4c2', 'stroke-width': .6 }, e);
      el('path', { d: 'M-33 ' + (yb - 46) + ' L-7 ' + (yb - 8), stroke: '#fff', 'stroke-width': 2.2, opacity: .9, 'stroke-linecap': 'round' }, e);
      el('path', { d: 'M27 ' + (yb - 44) + ' L8 ' + (yb - 14), stroke: '#fff', 'stroke-width': 1, opacity: .5, 'stroke-linecap': 'round' }, e);
    }
    return gg;
  };

  // ───────────────────── Erlenmeyer de 100 mL de cuello estrecho ─────────────────────
  // Ø base 64 mm, alto 105 mm, cuello Ø 22 mm desde 75 mm. Origen: centro de la base.
  var E = { R: 64, rn: 22, yc: -150, yt: -210, fondo: 6, r0: 30.4, r1: 9.4, zc: 71 };
  K.volErlen = function (h) { var v = 0, dz = .2; for (var z = 0; z < h; z += dz) { var r = z < E.zc ? E.r0 - (E.r0 - E.r1) * z / E.zc : E.r1; v += Math.PI * r * r * dz; } return v / 1000; };
  K.hErlen = function (V) { var lo = 0, hi = 100; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (K.volErlen(m) < V) lo = m; else hi = m; } return lo; };
  K.erlen = function (p, o) {
    var gg = g(p), R = E.R, rn = E.rn, yc = E.yc, yt = E.yt, fondo = E.fondo, y;
    var rIn = function (yy) { var z = (-yy - fondo) / 2; return 2 * (z < E.zc ? E.r0 - (E.r0 - E.r1) * z / E.zc : E.r1); };
    var col = o.color || (o.pH == null ? null : K.colorFenol(o.pH));
    // cáustica delante de la base
    el('ellipse', { cx: 12, cy: 1.5, rx: 46, ry: 3, fill: 'url(#vCaustica)', opacity: .85 }, gg);
    if (col && col.a > .05) el('ellipse', { cx: 12, cy: 1.5, rx: 38, ry: 2.2, fill: K.rgba(col, 1.3) }, gg);
    var ext = 'M' + (-R + 9) + ' 0 Q' + (-R - 1) + ' 0 ' + (-R + 1) + ' -11 L' + (-rn - 1) + ' ' + (yc + 6) + ' Q' + (-rn) + ' ' + yc + ' ' + (-rn) + ' ' + (yc - 8) + ' L' + (-rn) + ' ' + (yt + 8) + ' L' + rn + ' ' + (yt + 8) + ' L' + rn + ' ' + (yc - 8) + ' Q' + rn + ' ' + yc + ' ' + (rn + 1) + ' ' + (yc + 6) + ' L' + (R - 1) + ' -11 Q' + (R + 1) + ' 0 ' + (R - 9) + ' 0 Z';
    el('path', { d: ext, fill: '#f6fafc', 'fill-opacity': .4 }, gg);
    if (o.V > 0) {
      var h = K.hErlen(o.V), yl = -fondo - 2 * h, giro = o.giro || 0, yL = yl - giro * 11, yR = yl + giro * 11, curva = (yL + yR) / 2 + 3 + Math.abs(giro) * 5;
      var d = 'M' + (-(rIn(-fondo) - 3)) + ' ' + (-fondo - .5);
      for (y = -fondo - 2; y >= yL; y -= 3) d += ' L' + (-(rIn(y) - 1)) + ' ' + y;
      d += ' L' + (-(rIn(yL) - 1)) + ' ' + yL + ' Q0 ' + curva + ' ' + (rIn(yR) - 1) + ' ' + yR;
      for (y = Math.ceil(yR / 3) * 3; y <= -fondo - 2; y += 3) d += ' L' + (rIn(y) - 1) + ' ' + y;
      d += ' L' + (rIn(-fondo) - 3) + ' ' + (-fondo - .5) + ' Z';
      var id = 'wEr' + (++n);
      el('clipPath', { id: id }, gg).appendChild(el('path', { d: d }));
      var lq = g(gg, { 'clip-path': 'url(#' + id + ')' });
      el('rect', { x: -R, y: yl - 24, width: 2 * R, height: -yl + 24, fill: 'url(#wLiq)' }, lq);
      el('rect', { x: -R, y: yl - 24, width: 2 * R, height: -yl + 24, fill: '#dcebf5', opacity: .25 }, lq);
      if (col && col.a > 0) el('rect', { x: -R, y: yl - 24, width: 2 * R, height: -yl + 24, fill: K.rgba(col) }, lq);
      if (o.estela) {
        var es = o.estela, ys0 = (yL + yR) / 2 + 3, rx = R * .74, ry = 5, paso = (-fondo - ys0 - 6) / 6.2, cf = { r: 212, g: 30, b: 124, a: 1 };
        var tramo = function (t0, t1, op, w, blur) {
          var dd = '';
          for (var t = t0; t <= t1 + 1e-6; t += .06) { var rr = rx * Math.min(1, .1 + t / 2.8), xx = 3 + rr * Math.sin(t), yy = ys0 + 2 + t * paso + ry * (1 - Math.cos(t)); dd += (dd ? ' L' : 'M') + xx.toFixed(1) + ' ' + yy.toFixed(1); }
          el('path', { d: dd, fill: 'none', stroke: K.rgba(cf, op * es), 'stroke-width': w, 'stroke-linecap': 'round', filter: blur }, lq);
        };
        tramo(0, 6, .2, 15, 'url(#vBlur6)'); tramo(0, 1.7, .95, 2.6, 'url(#vBlur1)'); tramo(1.7, 4.7, .34, 2, 'url(#vBlur1)'); tramo(4.7, 6.2, .5, 2.6, 'url(#vBlur3)'); tramo(.1, 1.5, .5, .9, '');
        el('ellipse', { cx: 3, cy: ys0 + 2, rx: 6, ry: 2.6, fill: K.rgba(cf, .9 * es), filter: 'url(#vBlur1)' }, lq);
      }
      // superficie: se ve como una elipse muy cerrada (línea de contacto delante y detrás)
      el('path', { d: 'M' + (-(rIn(yL) - 1)) + ' ' + yL + ' Q0 ' + (curva - 5) + ' ' + (rIn(yR) - 1) + ' ' + yR, fill: 'none', stroke: '#7fa3bd', 'stroke-width': .7, opacity: .6 }, gg);
      el('path', { d: 'M' + (-(rIn(yL) - 1)) + ' ' + yL + ' Q0 ' + curva + ' ' + (rIn(yR) - 1) + ' ' + yR, fill: 'none', stroke: '#fff', 'stroke-width': 1.8, opacity: .95 }, gg);
      el('path', { d: 'M' + (-(rIn(yL) - 1)) + ' ' + (yL + 1.3) + ' Q0 ' + (curva + 1.3) + ' ' + (rIn(yR) - 1) + ' ' + (yR + 1.3), fill: 'none', stroke: col && col.a > .05 ? '#a02a6c' : '#5d87a6', 'stroke-width': .7, opacity: .55 }, gg);
      if (o.impacto) [[6, 1.4, .95], [13, 2.6, .6], [21, 3.8, .32]].forEach(function (r) { el('ellipse', { cx: 3, cy: curva - 1.5, rx: r[0], ry: r[1], fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: r[2] }, gg); });
    }
    // fondo grueso: lente de vidrio
    el('path', { d: 'M' + (-R + 8) + ' -1.2 Q0 -3 ' + (R - 8) + ' -1.2 L' + (R - 7) + ' ' + (-fondo) + ' Q0 ' + (-fondo - 4.5) + ' ' + (-R + 7) + ' ' + (-fondo) + ' Z', fill: '#cfe0ea', opacity: .55 }, gg);
    el('path', { d: 'M' + (-R + 7) + ' ' + (-fondo) + ' Q0 ' + (-fondo - 4.5) + ' ' + (R - 7) + ' ' + (-fondo), fill: 'none', stroke: '#6f8ea4', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (-R + 12) + ' -1.6 L' + (R - 12) + ' -1.6', stroke: '#fff', 'stroke-width': 1.3, opacity: .85 }, gg);
    // paredes: contorno, canto interior, reflejos de ventana a lo largo del cono
    el('path', { d: ext, fill: 'none', stroke: '#33506a', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-R + 6.5) + ' -10 L' + (-rn + 2.6) + ' ' + (yc + 5) + ' L' + (-rn + 2.6) + ' ' + (yt + 9) + ' M' + (R - 6.5) + ' -10 L' + (rn - 2.6) + ' ' + (yc + 5) + ' L' + (rn - 2.6) + ' ' + (yt + 9), fill: 'none', stroke: '#7f9bb0', 'stroke-width': .7, opacity: .85 }, gg);
    el('path', { d: 'M' + (-R + 14) + ' -18 L' + (-rn + 6) + ' ' + (yc + 10) + ' L' + (-rn + 10) + ' ' + (yc + 10) + ' L' + (-R + 22) + ' -18 Z', fill: '#fff', opacity: .82, filter: 'url(#wB05)' }, gg);
    el('path', { d: 'M' + (-R + 27) + ' -18 L' + (-rn + 13) + ' ' + (yc + 22), stroke: '#fff', 'stroke-width': 1.2, 'stroke-linecap': 'round', opacity: .5 }, gg);
    el('path', { d: 'M' + (R - 12) + ' -18 L' + (rn - 4.6) + ' ' + (yc + 10), stroke: '#2c4558', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: .16 }, gg);
    el('path', { d: 'M' + (R - 19) + ' -24 L' + (rn - 8) + ' ' + (yc + 22), stroke: '#fff', 'stroke-width': 1.3, 'stroke-linecap': 'round', opacity: .5 }, gg);
    el('rect', { x: -rn + 4.4, y: yt + 14, width: 3, height: yc - yt - 20, rx: 1.5, fill: '#fff', opacity: .85 }, gg);
    el('rect', { x: rn - 6, y: yt + 14, width: 1.2, height: yc - yt - 20, fill: '#fff', opacity: .5 }, gg);
    // boca con reborde
    el('rect', { x: -rn - 5, y: yt, width: 2 * rn + 10, height: 9, rx: 4.5, fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .9 }, gg);
    el('rect', { x: -rn - 5, y: yt, width: 2 * rn + 10, height: 9, rx: 4.5, fill: '#f6fafc', opacity: .45 }, gg);
    el('line', { x1: -rn - 1, y1: yt + 2.6, x2: rn - 8, y2: yt + 2.6, stroke: '#fff', 'stroke-width': 1.3, opacity: .95 }, gg);
    // graduación aproximada y campo de rotular (esmalte blanco)
    var e = g(gg, { opacity: .96 });
    [25, 50, 75].forEach(function (v) { var yy = -fondo - 2 * K.hErlen(v), hw = rIn(yy); el('line', { x1: hw * .12, y1: yy, x2: hw * .5, y2: yy, stroke: '#fff', 'stroke-width': 1.8 }, e); el('line', { x1: hw * .12, y1: yy + 1, x2: hw * .5, y2: yy + 1, stroke: '#8ea2b0', 'stroke-width': .4 }, e); txt(e, hw * .54, yy + 3.2, String(v), { 'font-size': 8.5, fill: '#fff', stroke: '#8194a2', 'stroke-width': .3, 'font-weight': 700 }); });
    el('rect', { x: -30, y: -122, width: 34, height: 30, rx: 3, fill: '#fff', opacity: .88 }, e);
    txt(e, -13, -108, '100', { 'font-size': 10, 'font-weight': 800, 'text-anchor': 'middle', fill: '#fff', stroke: '#8194a2', 'stroke-width': .3 }).setAttribute('transform', 'translate(34,0)');
    txt(e, 21, -97, 'mL', { 'font-size': 8, 'font-weight': 700, 'text-anchor': 'middle', fill: '#fff', stroke: '#8194a2', 'stroke-width': .3 });
    return { g: gg, yt: yt, rn: rn };
  };
  K.ERLEN = E;
})();
