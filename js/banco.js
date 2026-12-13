'use strict';
// ============================================================
//  Valoración ácido-base · banco de laboratorio (SVG)
//  Escala única: 0,9 px = 1 mm (cada pieza se dibuja a 2 px/mm y
//  se coloca a escala 0,45), vista frontal, luz arriba a la
//  izquierda, encimera en y = 640. Dos montajes: «matraz»
//  (Erlenmeyer sobre azulejo blanco, fenolftaleína) y «phmetro»
//  (vaso sobre agitador magnético con el electrodo del pH-metro).
// ============================================================

const K = window.KIT;
const W = 946, H = 692, Y = K.Y3, S = 0.45;
const XR = 392, XB = XR - 110 * S, YB = Y - 30 * S, YT = YB - 14 * S;   // varilla, bureta, azulejo, matraz
const YAG = YB - 130 * S, SV = S * 0.85, K150 = 0.614;                    // vaso de 150 mL sobre el agitador
const X_BANCO = 490;                                                      // sitio del recipiente que espera
const LUPA = { x: 742, y: 286, r: 150 };
const BASE_SOP = { bx0: -270, bx1: 130 };
const X_OJO = XB + 58;
const PH_X = 625;

let svg = null;
const capa = {};
const vaciar = g => { while (g.firstChild) g.removeChild(g.firstChild); };
const phmetro = () => E.montaje === 'phmetro';
const yTip = () => phmetro() ? YB - 270 * S : YT - 180 * S;
const yLlave = () => yTip() + K.BURETA.yLl * S;
const yMenisco = V => yTip() + K.yBureta(V) * S;
const vDeY = y => ((y - yTip()) / S - K.BURETA.y0) / K.BURETA.mL;

function interactivo(g, rotulo, rol) {
    g.setAttribute('class', 'coger');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', rol || 'button');
    g.setAttribute('aria-label', rotulo);
}
function marcoFoco(g, x, y, w, h, r) {
    return K.el('rect', { class: 'foco', x, y, width: w, height: h, rx: r || 8, fill: 'none', stroke: '#005a80', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, g);
}
function zona(g, x, y, w, h) { return K.el('rect', { x, y, width: w, height: h, fill: '#fff', opacity: 0 }, g); }

function crearLienzo() {
    const cont = document.getElementById('lienzo');
    cont.innerHTML = '';
    svg = K.el('svg', { id: 'svg', viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'group', 'aria-label': i18n.t('Banco de laboratorio') }, cont);
    K.defs(svg); K.defsVal(svg);
    ['fondo', 'botella', 'frasco', 'gotero', 'lavador', 'soporte', 'vBanco', 'pinzaAtras', 'vBajo', 'bureta', 'flujo', 'pinzaDelante',
        'electrodo', 'phmetro', 'pipeta', 'anim', 'zonas', 'guia', 'lupa', 'lupaCtl', 'ojo', 'pulso'].forEach(n => { capa[n] = K.g(svg); });
    capa.pulso.setAttribute('class', 'pulso');
}

// ── Lo que no cambia ───────────────────────────────────────
function dibujarBanco() {
    crearLienzo();
    K.fondo3(capa.fondo);
    K.cartelIndicadores(capa.fondo, { x: 12, y: 14, W: 292 });
    // soporte, base blanca o agitador, pinza
    K.soporteBureta(K.pieza(capa.soporte, XR, Y, S, { w: 400, reflejo: false }), Object.assign({ alto: phmetro() ? 1400 : 1300 }, BASE_SOP));
    if (phmetro()) {
        capa.agitadorG = K.g(capa.soporte);
        renderAgitador();
        const ye = YAG - 30 * SV, yp = ye - 205 * S;
        K.pinzaBureta(K.pieza(capa.electrodo, XR, yp, S), { dx: (XB + 17 - XR) / S, rb: 12 });
        K.electrodo(K.pieza(capa.electrodo, XB + 17, ye, S, false), {});
        K.pinzaBuretaDelante(K.pieza(capa.electrodo, XR, yp, S, false), { dx: (XB + 17 - XR) / S, rb: 12 });
        const xe = XB + 17, y0 = ye - 270 * S, xp = PH_X - 89;
        K.el('path', { d: `M${xe} ${y0} C${xe} ${y0 - 34} ${xe + 58} ${y0 - 40} ${xe + 70} ${y0 + 14} C${xe + 92} ${Y - 110} ${xe + 96} ${Y - 36} ${xp} ${Y - 34}`, fill: 'none', stroke: '#15191d', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, capa.electrodo);
    } else K.azulejo(K.pieza(capa.soporte, XB, YB, S, false));
    const ypz = yTip() - 420 * S;
    K.pinzaBureta(K.pieza(capa.pinzaAtras, XR, ypz, S), { dx: -110, rb: 11.4 });
    K.pinzaBuretaDelante(K.pieza(capa.pinzaDelante, XR, ypz, S, false), { dx: -110, rb: 11.4 });
    if (!phmetro()) {
        K.papel(K.pieza(capa.fondo, 728, Y, S, false), { w: 940 });
    } else K.papel(K.pieza(capa.fondo, 770, Y + 22, S, false), { w: 700 });
    prepararZonas();
    renderTodo();
}

function renderTodo() {
    renderBotella(); renderFrasco(); renderGotero(); renderLavador(); renderVasos(); renderBureta(); renderFlujo();
    renderPipeta(); renderPhmetro(); renderLupa(); renderOjo();
}

// ── Botella de NaOH, frasco del problema, cuentagotas y frasco lavador ──
function renderBotella() {
    vaciar(capa.botella);
    if (E.anim && E.anim.que === 'llenar') return;   // la tiene el alumno en la mano, encima de la bureta
    const g = K.g(capa.botella);
    K.botellaPE(K.pieza(g, 50, Y, S, { w: 180 }), { nivel: .55 + .15 * E.botella });
    zona(g, 8, Y - 192, 84, 192);
    marcoFoco(g, 6, Y - 196, 88, 198, 10);
    interactivo(g, i18n.t('Botella de NaOH 0,1000 mol/L. Intro: echar NaOH en la bureta.'));
    capa.botellaG = g;
}
function renderFrasco() {
    vaciar(capa.frasco);
    const p = E.prob, abierto = E.anim && E.anim.que === 'pipetear';
    const t = { titulo: i18n.t(p.titulo), letra: p.libre ? i18n.t('n.º {n}', { n: p.id }) : p.letra };
    K.frascoGL(K.pieza(capa.frasco, 128, Y, S, { w: 140 }), Object.assign(t, { nivel: 170 - 10 * E.pipeteos, sinTapon: abierto }));
}
function renderGotero() {
    vaciar(capa.gotero);
    const g = K.g(capa.gotero), fuera = E.anim && E.anim.que === 'fenol';
    const q = K.pieza(g, 185, Y, S, { w: 80 });
    K.cuentagotas(q, {});
    if (fuera) {   // la pipeta del cuentagotas está fuera: se ve la boca abierta
        K.el('rect', { x: -22, y: -222, width: 44, height: 62, fill: '#f2f5f7' }, q);
        K.el('rect', { x: -16, y: -170, width: 32, height: 12, rx: 2, fill: 'url(#vAmbar)', stroke: '#2c1302', 'stroke-width': 1 }, q);
    }
    zona(g, 165, Y - 100, 40, 100);
    marcoFoco(g, 162, Y - 104, 46, 106, 8);
    interactivo(g, i18n.t('Fenolftaleína. Intro: echar una gota en la muestra.'));
    capa.goteroG = g;
}
function renderLavador() {
    vaciar(capa.lavador);
    const g = K.g(capa.lavador), a = E.anim && E.anim.que === 'lavar' ? E.anim : null;
    if (a) {
        // en la mano, junto a la boca del recipiente, apretado: el chorro sale por la punta
        const d = posVaso('muestra'), f = Math.min(1, a.t / .3), x0 = 238, y0 = Y;
        const xm = d.x + 58, ym = d.boca - 2 + 131;
        const x = x0 + (xm - x0) * f, y = y0 + (ym - y0) * f;
        LAB.frascoLavadorDisolucion(K.pieza(g, 0, 0, 1, { apoyo: false }), { x, y, agua: 300 - E.aguaGastada, escala: S, textos: { AGUA: i18n.t('AGUA'), destilada: i18n.t('destilada') } });
        if (f >= 1 && a.chorro) {
            const tx = x - 86 * S, ty = y - 292 * S;
            K.chorro(g, `M${tx} ${ty} Q${tx - 9} ${ty - 2} ${d.x + 7} ${d.boca + 10}`, 1.8);
        }
    } else LAB.frascoLavadorDisolucion(K.pieza(g, 0, 0, 1, { apoyo: false }), { x: 238, y: Y, agua: 300 - E.aguaGastada, escala: S, textos: { AGUA: i18n.t('AGUA'), destilada: i18n.t('destilada') } });
    if (!a) { zona(g, 210, Y - 140, 56, 140); marcoFoco(g, 206, Y - 144, 64, 146, 10); }
    interactivo(g, i18n.t('Frasco lavador. Mantén pulsado (o Intro) para echar agua destilada en la muestra.'));
    capa.lavadorG = g;
}

// ── Recipientes: la muestra y el vaso de residuos ─────────
// Base (x, y) y altura de la boca (y) de un recipiente según dónde esté
function posVaso(quien) {
    const v = E.vasos[quien], bajo = v.donde === 'bajo';
    if (quien === 'residuos') { const y = bajo ? (phmetro() ? YAG : YT) : Y; return { x: bajo ? XB : X_BANCO, y, boca: y - 132 * S * 1.05, bajo }; }
    if (phmetro()) { const y = bajo ? YAG : Y; return { x: bajo ? XB : X_BANCO, y, boca: y - 190 * SV, bajo }; }
    const y = bajo ? YT : Y; return { x: bajo ? XB : X_BANCO, y, boca: y - 210 * S, bajo };
}
// Altura de la superficie del líquido de la muestra (para las gotas)
function ySuperficie() {
    const m = E.vasos.muestra, p = posVaso('muestra');
    if (phmetro()) return p.y + (-6 - 2 * (m.V / K150) * 1000 / (Math.PI * 33 * 33)) * SV;
    return p.y - (6 + 2 * K.hErlen(Math.max(m.V, .2))) * S;
}
function colorMuestra() { const m = E.vasos.muestra; return colorFenol(m.pH, m.gotas, m.V); }
function dibujarMuestra(p, x, y, esc, conSombra) {
    const m = E.vasos.muestra, col = colorMuestra();
    if (phmetro()) {
        const vv = K.vaso250(K.pieza(p, x, y, esc, conSombra ? { w: 140 } : false), { V: m.V / K150, color: col.a > 0 ? col : null, iman: true, girando: E.agitador });
        const ET = { 50: '30', 100: '60', 150: '90', 200: '120' };
        [].forEach.call(vv.querySelectorAll('text'), t => { if (ET[t.textContent]) t.textContent = ET[t.textContent]; });
        return vv;
    }
    const giro = m.giro * Math.sin(ahora / 1000 * 9);
    return K.erlen(K.pieza(p, x, y, esc, conSombra ? { w: 128 } : false), { V: m.V, color: col.a > 0 ? col : null, estela: m.gotas ? m.estela : 0, giro, impacto: ahora - m.tImpacto < 260 });
}
function renderVasos() {
    vaciar(capa.vBajo); vaciar(capa.vBanco);
    ['muestra', 'residuos'].forEach(q => {
        const v = E.vasos[q], p = posVaso(q), dest = p.bajo ? capa.vBajo : capa.vBanco;
        if (E.anim && E.anim.que === 'cambiar' && E.anim.quien === q) return;
        const g = K.g(dest);
        if (q === 'residuos') LAB.vasoDisolucion(K.pieza(g, 0, 0, 1, { apoyo: false }), { x: p.x, y: p.y, escala: S * 1.05, agua: Math.min(95, v.agua), varilla: false });
        else dibujarMuestra(g, p.x, p.y, phmetro() ? SV : S, !p.bajo);
        // gota de NaOH que se ha quedado en la pared (media gota sin arrastrar)
        if (q === 'muestra' && E.vasos.muestra.pared > 0) K.gotaBanco(g, p.x + (phmetro() ? -20 : -7), p.boca + 16, 1.3);
        const w = phmetro() || q === 'residuos' ? 60 : 62, h = p.y - p.boca + 8;
        zona(g, p.x - w / 2, p.boca - 6, w, h);
        marcoFoco(g, p.x - w / 2 - 3, p.boca - 9, w + 6, h + 6, 10);
        interactivo(g, rotuloVaso(q));
        capa[q + 'G'] = g;
    });
}
function rotuloVaso(q) {
    const T = s => i18n.t(s), bajo = E.vasos[q].donde === 'bajo';
    if (q === 'residuos') return T(bajo ? 'Vaso de residuos, bajo la bureta.' : 'Vaso de residuos. Intro: ponerlo bajo la bureta.');
    const n = T(phmetro() ? 'Vaso de la muestra' : 'Matraz Erlenmeyer');
    return n + '. ' + T(bajo ? 'Intro: agitar. Arrástralo en círculos para agitarlo.' : E.vasos.muestra.usado ? 'Intro: vaciarlo y lavarlo.' : 'Intro: ponerlo bajo la bureta.');
}

// ── Bureta ─────────────────────────────────────────────────
function estadoBureta() {
    const b = E.bur;
    return { V: b.lleno ? b.V : null, llave: b.llave, burbuja: b.burbuja && b.lleno, embudo: b.embudo, gota: 0 };
}
function renderBureta() {
    vaciar(capa.bureta);
    capa.buretaG = K.bureta(K.pieza(capa.bureta, XB, yTip(), S, { muro: true }), estadoBureta());
    visto.buretaV = E.bur.V;
}
function moverLiquido() { K.buretaLiquido(capa.buretaG, estadoBureta()); }

// Gota que cuelga de la punta, gotas que caen y chorro
function renderFlujo() {
    vaciar(capa.flujo);
    const b = E.bur, yt = yTip();
    if (b.gota > 0.004) { const r = 1.1 + 1.25 * Math.cbrt(b.gota / V_GOTA); K.gotaBanco(capa.flujo, XB, yt + r * 1.2, r); }
    E.caen.forEach(c => K.gotaBanco(capa.flujo, XB, c.y, 1.9));
    if (b.chorro) K.chorro(capa.flujo, `M${XB} ${yt} L${XB} ${b.destinoY}`, 1 + 1.4 * Math.min(1, (b.llave - .35) / .5));
    if (E.anim && E.anim.que === 'llenar' && E.anim.vertiendo) {
        const top = yt + K.BURETA.top * S - 20;
        K.chorro(capa.flujo, `M${XB + 4} 0 Q${XB + 2} ${top * .5} ${XB} ${top + 8}`, 2.4);
    }
}

// ── Pipeta ─────────────────────────────────────────────────
// En reposo, tumbada sobre el papel de filtro (punta a la izquierda); en uso, de pie con la pera encima.
const PIP_REPOSO = () => phmetro() ? { x: 640, y: Y + 22 - 15 * S } : { x: 548, y: Y - 2.5 - 15 * S };
function renderPipeta() {
    vaciar(capa.pipeta); vaciar(capa.anim);
    const a = E.anim;
    if (a && a.que === 'pipetear') {
        const q = a.pos;
        K.pipetaV(K.g(capa.anim, { transform: `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.rot.toFixed(1)}) scale(${S})` }), { nivel: q.nivel, pera: true });
        if (q.gota) K.gotaBanco(capa.anim, q.x, q.y + 3, 1.4);
    } else {
        if (!phmetro()) K.pera(K.pieza(capa.pipeta, 893, Y - 3, S, false));   // la pera espera junto a la pipeta
        const r = PIP_REPOSO(), g = K.g(capa.pipeta);
        K.pipetaV(K.g(g, { transform: `translate(${r.x} ${r.y}) rotate(90) scale(${S})` }), { nivel: 0, tumbada: true });
        zona(g, r.x - 4, r.y - 12, 322, 22);
        marcoFoco(g, r.x - 8, r.y - 16, 330, 30, 10);
        interactivo(g, i18n.t('Pipeta aforada de 10 mL. Intro: medir 10,00 mL de la muestra problema.'));
        capa.pipetaG = g;
    }
    if (a && a.que === 'fenol') {
        const q = a.pos;
        K.goteroV(K.g(capa.anim, { transform: `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${S})` }));
        if (q.gotaY != null) K.gotaBanco(capa.anim, q.x, q.gotaY, 1.4);
    }
}

// ── pH-metro y agitador ────────────────────────────────────
function renderPhmetro() {
    vaciar(capa.phmetro);
    if (!phmetro()) return;
    const ph = E.ph, lect = ph.on && ph.lectura != null ? ph.lectura : null;
    K.phmetro(K.pieza(capa.phmetro, PH_X, Y, S, { w: 400 }), { pH: lect, T: i18n.num(21.4, 1), estable: ph.on && ph.estable,
        teclas: [['CAL', 0], [i18n.t('ANOTAR'), 0], [ph.on ? 'OFF' : 'ON', 0]] });
    const g = capa.phmetro, x0 = PH_X + (200 - 92) * S, w = 76 * S, h = 30 * S, y0 = Y - 160 * S;
    capa.teclas = ['cal', 'anotar', 'on'].map((k, i) => {
        const t = K.g(g), y = y0 + (26 + i * 40) * S;
        zona(t, x0, y, w, h); marcoFoco(t, x0 - 2, y - 2, w + 4, h + 4, 5);
        interactivo(t, i18n.t({ cal: 'pH-metro: calibrar con los tampones de pH 7 y 4.', anotar: 'pH-metro: anotar el pH en el cuaderno.', on: 'pH-metro: encender o apagar.' }[k]));
        t.setAttribute('class', 'tecla coger'); t.dataset.tecla = k;
        return t;
    });
}
function renderAgitador() {
    vaciar(capa.agitadorG);
    K.agitador(K.pieza(capa.agitadorG, XB, YB, S, false), { vel: E.agitador ? .55 : 0 });
    const g = K.g(capa.agitadorG), cx = XB + (-160 + 62) * S, cy = YB + (-60 + 4) * S;
    K.el('circle', { cx, cy, r: 16, fill: '#fff', opacity: 0 }, g);
    K.el('circle', { class: 'foco', cx, cy, r: 16, fill: 'none', stroke: '#005a80', 'stroke-width': 3, 'stroke-dasharray': '6 3' }, g);
    interactivo(g, i18n.t(E.agitador ? 'Agitador magnético en marcha. Intro: pararlo.' : 'Agitador magnético parado. Intro: ponerlo en marcha.'));
    capa.mandoAgitador = g;
}

// ── Zonas de la bureta: botella encima, embudo y llave ─────
function prepararZonas() {
    vaciar(capa.zonas);
    const yl = yLlave();
    const ll = K.g(capa.zonas);
    zona(ll, XB - 30, yl - 26, 60, 52);
    marcoFoco(ll, XB - 32, yl - 28, 64, 56, 10);
    interactivo(ll, i18n.t('Llave de la bureta. Arrástrala hacia la derecha para abrirla y a la izquierda para cerrarla; con el teclado, flechas.'), 'slider');
    capa.llave = ll;
    const em = K.g(capa.zonas), ye = yTip() + (K.BURETA.top - 62) * S;
    zona(em, XB - 22, ye - 6, 44, 34);
    marcoFoco(em, XB - 24, ye - 8, 48, 38, 8);
    interactivo(em, i18n.t('Embudo. Intro: quitarlo de la bureta.'));
    capa.embudo = em;
    actualizarZonas();
}
function actualizarZonas() {
    capa.embudo.style.display = E.bur.embudo ? '' : 'none';
    capa.llave.setAttribute('aria-valuetext', i18n.t(E.bur.llave < .02 ? 'Cerrada' : E.bur.llave < .35 ? 'Abierta un poco: gota a gota' : 'Abierta: chorro'));
}

// ── Lupa y ojo ─────────────────────────────────────────────
function modoLupa() { return E.lupa.modo; }
function renderLupa() {
    vaciar(capa.lupa); vaciar(capa.guia);
    const R = LUPA.r, modo = modoLupa(), st = estadoBureta(), T = s => i18n.t(s);
    if (modo === 'llave') {
        const M = 4, cy = yTip() - 86 * S, hw = R / M;
        K.guia(capa.guia, XB - 20, cy - hw, 40, 2 * hw, LUPA.x, LUPA.y, R);
        K.lupa(capa.lupa, { x: LUPA.x, y: LUPA.y, r: R, fondo: '#f2f5f7', titulo: T('VISTA AMPLIADA · 4 AUMENTOS'), contenido: c => {
            K.bureta(K.g(c, { transform: `translate(0,${(yTip() - cy) * M}) scale(${S * M})` }), st);
            if (E.bur.gota > .004) { const r = (1.1 + 1.25 * Math.cbrt(E.bur.gota / V_GOTA)) * M; K.gotaBanco(c, 0, (yTip() - cy) * M + r * 1.2, r); }
            if (E.bur.chorro) K.chorro(c, `M0 ${(yTip() - cy) * M} L0 ${R}`, 4 + 4 * Math.min(1, (E.bur.llave - .35) / .5));
        } });
    } else if (modo === 'matraz') {
        const M = 3, cy = phmetro() ? yTip() + 18 : ySuperficie() - 6;
        K.guia(capa.guia, XB - R / M, cy - R / M, 2 * R / M, 2 * R / M, LUPA.x, LUPA.y, R);
        K.lupa(capa.lupa, { x: LUPA.x, y: LUPA.y, r: R, fondo: '#f2f5f7', titulo: T('VISTA AMPLIADA · 3 AUMENTOS'), contenido: c => {
            const tr = (x, y, s) => K.g(c, { transform: `translate(${(x - XB) * M},${(y - cy) * M}) scale(${s * M})` });
            K.soporteBureta(tr(XR, Y, S), BASE_SOP);
            if (phmetro()) {
                K.agitador(tr(XB, YB, S), { vel: E.agitador ? .55 : 0 });
                if (E.vasos.muestra.donde === 'bajo') dibujarMuestra(c, 0, (YAG - cy) * M, SV * M, false);
                const ye = YAG - 30 * SV;
                K.electrodo(tr(XB + 17, ye, S), {});
            } else {
                K.azulejo(tr(XB, YB, S));
                if (E.vasos.muestra.donde === 'bajo') dibujarMuestra(c, 0, (YT - cy) * M, S * M, false);
                else LAB.vasoDisolucion(c, { x: 0, y: (YT - cy) * M, escala: S * 1.05 * M, agua: Math.min(95, E.vasos.residuos.agua), varilla: false });
            }
            K.bureta(tr(XB, yTip(), S), st);
            E.caen.forEach(q => K.gotaBanco(c, 0, (q.y - cy) * M, 1.9 * M));
            if (E.bur.gota > .004) { const r = (1.1 + 1.25 * Math.cbrt(E.bur.gota / V_GOTA)) * M; K.gotaBanco(c, 0, (yTip() - cy) * M + r * 1.2, r); }
            if (E.bur.chorro) K.chorro(c, `M0 ${(yTip() - cy) * M} L0 ${(E.bur.destinoY - cy) * M}`, 3 + 3 * Math.min(1, (E.bur.llave - .35) / .5));
        } });
    } else {
        const M = 10, yo = E.lupa.yOjo;
        K.guia(capa.guia, XB - 13, yo - 11, 26, 22, LUPA.x, LUPA.y, R);
        K.lupa(capa.lupa, { x: LUPA.x, y: LUPA.y, r: R, reticula: 'h', fondo: '#f7f9fa', titulo: T('VISTA AMPLIADA · 10 AUMENTOS'), contenido: c => {
            K.el('rect', { x: -R, y: -R, width: 2 * R, height: 2 * R, fill: '#f4f1ea' }, c);
            K.bureta(K.g(c, { transform: `translate(0,${(yTip() - yo) * M}) scale(${S * M})` }), Object.assign({ detalle: true }, st));
        } });
    }
    capa.lupa.setAttribute('aria-hidden', 'true');
    visto.lupaClave = claveLupa();
}
function claveLupa() {
    const b = E.bur, m = E.vasos.muestra, modo = modoLupa();
    if (modo === 'menisco') return 'm' + E.lupa.yOjo.toFixed(1) + '|' + (b.lleno ? b.V.toFixed(4) : '-') + b.embudo + b.burbuja + b.llave.toFixed(2);
    if (modo === 'llave') return 'l' + b.llave.toFixed(2) + b.burbuja + b.gota.toFixed(3) + b.chorro + (b.lleno ? 1 : 0);
    return 'x' + b.llave.toFixed(2) + E.caen.map(c => c.y.toFixed(0)).join(',') + b.gota.toFixed(3) + b.chorro + m.V.toFixed(2) + m.estela.toFixed(2) + m.pH.toFixed(2) + (m.giro > .02 ? ahora.toFixed(0) : '') + m.donde + E.vasos.residuos.donde + E.agitador;
}
function renderOjo() {
    vaciar(capa.ojo);
    if (modoLupa() !== 'menisco') { capa.ojoG = null; return; }
    const g = K.ojo(capa.ojo, X_OJO, E.lupa.yOjo, { linea: [-44, 0] });
    zona(g, -26, -36, 52, 72);
    marcoFoco(g, -28, -38, 56, 76, 14);
    interactivo(g, i18n.t('Ojo: súbelo o bájalo hasta la altura del menisco para leer la bureta. Flechas arriba y abajo.'), 'slider');
    g.setAttribute('aria-valuetext', i18n.t('Lectura a la altura de {v} mL', { v: i18n.num(Math.max(0, vDeY(E.lupa.yOjo)), 1) }));
    capa.ojoG = g;
}

// Halo que marca, en el nivel guiado, qué objeto toca manejar
function renderPulso(q) {
    vaciar(capa.pulso);
    if (!q) return;
    K.el('circle', { cx: q.x, cy: q.y, r: q.r || 22, fill: 'none', stroke: '#0078aa', 'stroke-width': 3 }, capa.pulso);
}
