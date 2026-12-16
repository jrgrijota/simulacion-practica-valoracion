/*
 * Valoración ácido-base · material que se mueve en la práctica construida (2026-12-13).
 * Mismo lenguaje que el resto del kit: cada pieza a 2 px = 1 mm en su propio origen,
 * vista frontal, luz arriba a la izquierda; en el banco se coloca a escala 0,45.
 *  · K.pipetaV: pipeta aforada de 10 mL de pie, con el líquido hasta la altura que se pida y la pera encima.
 *  · K.goteroV: pipeta del frasco cuentagotas (vidrio topacio con tetina negra), de pie.
 *  · K.chorro: chorro o gota de líquido entre dos puntos del banco.
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, txt = K.txt, g = K.g;
  var AZUL = '#1a3a7c';

  // ───────────── Pipeta aforada de 10 mL, clase A (350 mm), de pie ─────────────
  // Origen: punta. Tallo inferior 125 mm, bulbo Ø 15 × 70 mm, tallo superior con el aforo a 280 mm de la punta.
  var P = K.PIPETA = { yb0: -250, yb1: -390, ytop: -700, yAforo: -560, rb: 15, r: 3.3 };
  function rOut(y) {               // radio exterior a la altura y (y < 0, hacia arriba)
    var a = -y;
    if (a < 40) return 1.3 + (P.r - 1.3) * a / 40;
    if (a < -P.yb0) return P.r;
    if (a < -P.yb0 + 26) { var t = (a + P.yb0) / 26; return P.r + (P.rb - P.r) * Math.sin(t * Math.PI / 2); }
    if (a < -P.yb1 - 26) return P.rb;
    if (a < -P.yb1) { var u = (a + P.yb1 + 26) / 26; return P.rb - (P.rb - P.r) * (1 - Math.cos((1 - u) * Math.PI / 2)); }
    return P.r;
  }
  function perfil(dr, y1) {
    var izq = [], der = [];
    for (var y = 0; y >= y1 - .01; y -= 4) { var r = Math.max(.4, rOut(y) - dr); izq.push((-r).toFixed(2) + ' ' + y); der.push(r.toFixed(2) + ' ' + y); }
    return 'M' + izq.join(' L') + ' L' + der.reverse().join(' L') + ' Z';
  }
  K.pipetaV = function (p, o) {
    o = o || {}; var gg = g(p), nivel = o.nivel == null ? 0 : o.nivel;          // nivel: altura del líquido (px de pieza, ≥ 0)
    el('path', { d: perfil(0, P.ytop), fill: '#f6fafc', opacity: .35 }, gg);
    if (nivel > 0) el('path', { d: perfil(1.2, -nivel), fill: 'url(#wLiq)' }, gg);
    if (nivel > 0) { var rr = rOut(-nivel) - 1.2; el('path', { d: 'M' + (-rr) + ' ' + (-nivel - .6) + ' Q0 ' + (-nivel + 1.4) + ' ' + rr + ' ' + (-nivel - .6), fill: 'none', stroke: '#27455e', 'stroke-width': .7 }, gg); }
    el('path', { d: perfil(0, P.ytop), fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('rect', { x: -P.rb + 4, y: P.yb1 + 30, width: 3.4, height: P.yb0 - P.yb1 - 60, rx: 1.7, fill: '#fff', opacity: .85 }, gg);
    el('line', { x1: -1.6, y1: -50, x2: -1.6, y2: P.yb0 + 10, stroke: '#fff', 'stroke-width': 1, opacity: .8 }, gg);
    el('line', { x1: -1.6, y1: P.yb1 - 20, x2: -1.6, y2: P.ytop + 30, stroke: '#fff', 'stroke-width': 1, opacity: .8 }, gg);
    // aforo (anillo completo) y rótulo esmaltado del bulbo
    el('path', { d: 'M' + (-P.r) + ' ' + P.yAforo + ' Q0 ' + (P.yAforo - 2.4) + ' ' + P.r + ' ' + P.yAforo, fill: 'none', stroke: AZUL, 'stroke-width': .7, opacity: .5 }, gg);
    el('line', { x1: -P.r, y1: P.yAforo, x2: P.r, y2: P.yAforo, stroke: AZUL, 'stroke-width': .9 }, gg);
    var yc = (P.yb0 + P.yb1) / 2;
    if (o.tumbada) txt(g(gg, { transform: 'rotate(-90 0 ' + yc + ')' }), 0, yc + 3.2, '10 mL  A  Ex 20 °C', { 'font-size': 8.5, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle' });
    else ['10 mL', 'A  Ex', '20 °C'].forEach(function (t, i) { txt(gg, 1, yc - 14 + i * 12, t, { 'font-size': i ? 8 : 9.5, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle' }); });
    el('rect', { x: -P.r - .4, y: -652, width: 2 * P.r + .8, height: 18, fill: '#e8791c', opacity: .9 }, gg);   // banda naranja: 10 mL
    if (o.pera) {   // pera de tres válvulas encajada arriba (la de la encimera, girada)
      var q = g(gg, { transform: 'translate(' + 36 + ',' + (P.ytop - 100) + ') rotate(-90)' });
      K.pera(q);
    }
    return gg;
  };

  // ───────────── Pipeta del cuentagotas (vidrio topacio, tetina negra), de pie ─────────────
  // Origen: punta. 80 mm.
  K.goteroV = function (p) {
    var gg = g(p);
    el('path', { d: 'M-1.6 0 L-4.5 -40 L-4.5 -130 L4.5 -130 L4.5 -40 L1.6 0 Z', fill: 'url(#vAmbar)', stroke: '#2c1302', 'stroke-width': .9 }, gg);
    el('line', { x1: -2.4, y1: -36, x2: -2.4, y2: -126, stroke: '#ffd9a8', 'stroke-width': 1.2, opacity: .7 }, gg);
    el('rect', { x: -21, y: -154, width: 42, height: 24, rx: 3, fill: 'url(#vTapaNegra)', stroke: '#000', 'stroke-width': 1 }, gg);
    for (var i = -17; i <= 17; i += 4.5) el('line', { x1: i, y1: -151, x2: i, y2: -133, stroke: '#5b646c', 'stroke-width': .8, opacity: .6 }, gg);
    el('path', { d: 'M-13 -154 L-13 -170 Q-16 -204 0 -206 Q16 -204 13 -170 L13 -154 Z', fill: 'url(#vTetina)', stroke: '#000', 'stroke-width': 1 }, gg);
    el('path', { d: 'M-8 -174 Q-9 -196 -2 -200', stroke: '#8d979f', 'stroke-width': 2, fill: 'none', opacity: .7, 'stroke-linecap': 'round' }, gg);
    return gg;
  };

  // ───────────── Gota que cae (en coordenadas del banco) ─────────────
  K.gotaBanco = function (p, x, y, r) {
    r = r || 1.9;
    el('ellipse', { cx: x, cy: y, rx: r, ry: r * 1.3, fill: 'url(#vGota)', stroke: '#4f7896', 'stroke-width': .4 }, p);
    el('ellipse', { cx: x - r * .3, cy: y - r * .25, rx: r * .26, ry: r * .4, fill: '#fff' }, p);
  };
  // Chorro fino: un trazo con borde y brillo
  K.chorro = function (p, d, w) {
    w = w || 1.6;
    el('path', { d: d, fill: 'none', stroke: '#5f8eb0', 'stroke-width': w + .8, 'stroke-linecap': 'round', opacity: .55 }, p);
    el('path', { d: d, fill: 'none', stroke: '#dcecf6', 'stroke-width': w, 'stroke-linecap': 'round', opacity: .9 }, p);
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': w * .35, 'stroke-linecap': 'round', opacity: .9, transform: 'translate(-.3,0)' }, p);
  };
})();
