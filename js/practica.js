'use strict';
// ============================================================
//  Valoración ácido-base · práctica de laboratorio
//  Estado, química del matraz y manejo del banco. El dibujo está
//  en banco.js y el guion y el cuaderno, en cuaderno.js.
//
//  Criterio: nada de ruido oculto que no tenga causa. La pipeta
//  da 10,00 mL, la bureta gotea 0,05 mL por gota y el NaOH es
//  0,1000 mol/L. Lo que hace bailar los resultados es lo que haga
//  el alumno: purgar o no la punta, quitar o no el embudo, cuánto
//  abre la llave cerca del final, si agita, si lava las paredes,
//  cómo lee el menisco.
// ============================================================

const REDUCIDO = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CLAVE_TEMA = 'sim-practica-valoracion-tema';
const V_LLENO = -0.45;          // mL: lectura al llenar (un poco por encima del cero)
const V_VACIA = 26.2;           // mL: por debajo, el líquido ya está en el cono
const V_BURBUJA = 0.15;         // mL de aire bajo la llave
const A_GOTA = 0.08, A_CHORRO = 0.35;
const G_CAIDA = 2600;           // px/s²: caída de la gota en el banco

// ── Estado ─────────────────────────────────────────────────
const E = {
    nivel: 'guiada', curso: 'eso', tema: 'claro', fijo: false, prob: null, montaje: 'matraz',
    bur: null, vasos: null, caen: [], anim: null, botella: 1, pipeteos: 0, aguaGastada: 0,
    agitador: false, ph: null, lupa: { modo: 'menisco', yOjo: 0, manual: 0 },
    registros: [], aviso: null, bloqueado: false, panX: 206, tRosa: 0, tCerca: 0,
};
let ahora = 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const guiada = () => E.nivel === 'guiada';

function muestraVacia(donde) {
    return { donde, V: 0, cl: 0, ac: 0, s4: 0, na: 0, local: 0, pared: 0, gotas: 0, pH: 7, estela: 0, giro: 0, tImpacto: -1e9,
        acido: 0, usado: false, V0bur: null, vBase: 0, burbujaSalio: false, n: 0 };
}
function estadoInicial() {
    E.bur = { lleno: false, V: null, llave: 0, burbuja: false, embudo: false, gota: 0, chorro: false, destinoY: 0,
        enjuagada: false, purgada: false, tChorro: 0, vSinPurga: 0, embudoResto: 0, abierta: false };
    E.vasos = { muestra: muestraVacia('banco'), residuos: { donde: 'bajo', agua: 0 } };
    E.caen = []; E.anim = null; E.botella = 1; E.pipeteos = 0; E.aguaGastada = 0;
    E.agitador = false; E.ph = { on: true, cal: false, lectura: null, estable: false, calibrando: 0 };
    E.registros = []; E.tRosa = 0; E.tCerca = 0; E.aviso = null; E.valoraciones = 0;
    E.lupa = { modo: 'menisco', yOjo: 0, manual: 0 };
}

// ── Química del recipiente ─────────────────────────────────
function recalcularPH() { const m = E.vasos.muestra; m.pH = m.V > 0 ? phDe(m, m.V) : 7; }
const nGota = () => C_NAOH * V_GOTA / 1000;
// Lo que cae de la bureta: al recipiente que está debajo
function entregar(vol) {
    const r = E.vasos.residuos, m = E.vasos.muestra;
    if (m.donde === 'bajo') {
        // un Erlenmeyer de 100 mL rebosa hacia los 125 mL; el vaso del pH-metro, hacia los 180
        if (m.V + vol > (phmetro() ? 180 : 125)) {
            if (!m.derramado) { m.derramado = true; if (m.acido) m.usado = true; aviso(i18n.t(phmetro() ? '¡El vaso rebosa! Cierra la llave: se ha perdido muestra.' : '¡El matraz rebosa! Cierra la llave: se ha perdido líquido.')); }
            return;
        }
        m.V += vol; m.local += C_NAOH * vol / 1000; m.vBase += vol; m.tImpacto = ahora; m.estela = Math.max(m.estela, Math.min(1, vol / V_GOTA));
        if (m.acido) m.usado = true;
    } else r.agua += vol;
}
function mezclar(dt) {
    const m = E.vasos.muestra;
    m.giro *= Math.exp(-dt / 0.9);
    if (m.V <= 0) return;
    // la base que acaba de caer se reparte: deprisa si se agita y si queda mucho ácido que la gaste
    const agitado = phmetro() ? (E.agitador ? 4 : 0.5) : 0.2 + 3.2 * m.giro;
    const p0 = protones(m), resto = p0 > 0 ? Math.max(0, p0 - m.na) / p0 : 0;
    const k = agitado * (1 + 25 * resto);
    if (m.local > 0) {
        const pasa = m.local * (1 - Math.exp(-k * dt));
        m.local -= pasa; m.na += pasa;
        if (m.local < 1e-12) m.local = 0;
        recalcularPH();
    }
    const visible = m.local / nGota();
    m.estela = Math.min(1, Math.max(visible * (resto < .02 ? 1.2 : .5), m.estela * Math.exp(-dt * 6)));
}

// ── Bureta ─────────────────────────────────────────────────
function caudal(a) {   // mL/s
    if (a < A_GOTA) return 0;
    if (a < A_CHORRO) return V_GOTA * (0.35 + (a - A_GOTA) / (A_CHORRO - A_GOTA) * 3.65);
    return 0.2 + (a - A_CHORRO) / (1 - A_CHORRO) * 0.45;
}
function yDestino() { return E.vasos.muestra.donde === 'bajo' ? ySuperficie() : posVaso('residuos').y - 22; }
function avanzarBureta(dt) {
    const b = E.bur, m = E.vasos.muestra;
    // el embudo olvidado gotea lo que le quedaba: el nivel sube y la lectura baja
    if (b.embudo && b.embudoResto > 0 && b.lleno) { const d = Math.min(b.embudoResto, 0.012 * dt); b.embudoResto -= d; b.V -= d; }
    if (E.anim && E.anim.que === 'llenar') return;   // el enjuague vacía la bureta por su cuenta
    b.chorro = false;
    if (!b.lleno || b.llave < A_GOTA) { b.tChorro = 0; return; }
    if (!b.abierta) { b.abierta = true; if (m.donde === 'bajo' && m.V0bur == null) m.V0bur = b.V; }
    let dV = caudal(b.llave) * dt;
    if (b.V + dV >= V_VACIA) { dV = Math.max(0, V_VACIA - b.V); b.llave = 0; actualizarZonas(); aviso(i18n.t('La bureta se ha vaciado. Rellénala con la botella de NaOH.')); }
    b.V += dV;
    // la burbuja de la punta: la arrastra un chorro, o sale sola a mitad de la valoración
    if (b.burbuja) {
        if (b.llave >= 0.45) b.tChorro += dt;
        if (m.donde === 'bajo') b.vSinPurga += dV;
        if (b.tChorro > 0.3 || b.vSinPurga > 2.4) {
            b.burbuja = false; b.V += V_BURBUJA;
            if (m.donde === 'bajo' && m.acido) { m.burbujaSalio = true; }
            else { b.purgada = true; anunciar(i18n.t('Ha salido la burbuja de aire de la punta.')); }
            renderBureta();
        }
    }
    if (b.llave >= A_CHORRO) {
        if (b.gota > 0) { entregar(b.gota); b.gota = 0; }
        b.chorro = true; b.destinoY = yDestino();
        entregar(dV);
    } else {
        b.gota += dV;
        while (b.gota >= V_GOTA) { b.gota -= V_GOTA; E.caen.push({ y: yTip() + 3, v: 0, vol: V_GOTA }); }
    }
}
function avanzarGotas(dt) {
    const dest = yDestino();
    E.caen.forEach(c => { c.v += G_CAIDA * dt; c.y += c.v * dt; });
    const llegan = E.caen.filter(c => c.y >= dest);
    if (llegan.length) { llegan.forEach(c => entregar(c.vol)); E.caen = E.caen.filter(c => c.y < dest); }
}
function cerrarLlave() {
    const b = E.bur;
    if (b.llave > 0) { b.llave = 0; actualizarZonas(); }
    if (b.abierta) { b.abierta = false; lupaAuto(true); }
}
function moverLlave(a) {
    const b = E.bur, antes = b.llave;
    b.llave = clamp(Math.round(a * 100) / 100, 0, 1);
    if (b.llave < A_GOTA && antes >= A_GOTA) { b.abierta = false; setTimeout(() => lupaAuto(true), 350); }
    if (b.llave >= A_GOTA && antes < A_GOTA) lupaAuto(true);
    actualizarZonas();
}

// ── Acciones ───────────────────────────────────────────────
const ocupado = () => !!E.anim && E.anim.que !== 'lavar';
function usarBotella() {
    const b = E.bur;
    if (ocupado()) return;
    if (b.llave > 0) { aviso(i18n.t('Cierra la llave antes de echar NaOH en la bureta.')); return; }
    if (b.lleno && b.V < 1) { aviso(i18n.t('La bureta ya está llena.')); return; }
    if (!b.enjuagada && E.vasos.residuos.donde !== 'bajo') { aviso(i18n.t('Para enjuagar la bureta, pon debajo el vaso de residuos.')); return; }
    if (guiada() && !b.enjuagada && b.lleno) { b.enjuagada = true; }
    b.embudo = true; actualizarZonas();
    const enjuague = !b.enjuagada;
    E.anim = { que: 'llenar', t: 0, enjuague, desde: b.lleno ? b.V : V_VACIA, hasta: enjuague ? 19.5 : V_LLENO, vertiendo: false };
    renderBotella();
    anunciar(i18n.t(enjuague ? 'Enjuagas la bureta con un poco de NaOH.' : 'Llenas la bureta de NaOH.'));
}
function quitarEmbudo() {
    if (!E.bur.embudo || ocupado()) return;
    E.bur.embudo = false; E.bur.embudoResto = 0; renderBureta(); actualizarZonas();
    anunciar(i18n.t('Embudo quitado.'));
    if (guiada()) actualizarInterfaz();
}
function pipetear() {
    const m = E.vasos.muestra;
    if (ocupado()) return;
    if (m.donde === 'bajo' && !phmetro()) { aviso(i18n.t('Saca antes el matraz de debajo de la bureta: la pipeta no cabe junto a la punta.')); return; }
    if (guiada() && m.acido) { aviso(i18n.t(phmetro() ? 'El vaso ya tiene la muestra.' : 'El matraz ya tiene el ácido. Si ya lo has valorado, tócalo para vaciarlo y lavarlo.')); return; }
    if (guiada() && (m.usado || m.derramado)) { aviso(i18n.t('Vacía y lava antes el matraz: tócalo.')); return; }
    E.anim = { que: 'pipetear', t: 0, pos: null, entregado: 0 };
    renderFrasco();
    anunciar(i18n.t('Mides 10,00 mL con la pipeta aforada.'));
}
function echarFenol() {
    if (ocupado()) return;
    E.anim = { que: 'fenol', t: 0, pos: null, echada: false };
    renderGotero();
}
function empezarLavar() {
    if (ocupado() || (E.anim && E.anim.que === 'lavar')) return;
    E.anim = { que: 'lavar', t: 0, chorro: false, suelta: false };
}
function soltarLavar() { if (E.anim && E.anim.que === 'lavar') E.anim.suelta = true; }
function tocarVaso(q) {
    const v = E.vasos[q], m = E.vasos.muestra, b = E.bur;
    if (ocupado()) return;
    if (v.donde === 'bajo') {
        if (q !== 'muestra') { lupaPon('llave'); return; }
        if (b.gota > 0.003 && b.llave < A_GOTA) {
            m.pared += b.gota; b.gota = 0; renderVasos();
            anunciar(i18n.t('Tocas la punta con la pared: la gota queda en la pared. Arrástrala al líquido con el frasco lavador.'));
            if (guiada()) aviso(i18n.t('Media gota en la pared: arrástrala con un chorrito del frasco lavador.'));
            return;
        }
        if (!phmetro()) { m.giro = 1; anunciar(i18n.t('Agitas el matraz.')); }
        return;
    }
    // en el banco: la muestra ya valorada se vacía; lo demás se cambia por lo que hay bajo la bureta
    if (b.llave > 0 || E.caen.length) { aviso(i18n.t('Cierra la llave antes de cambiar el recipiente.')); return; }
    if (q === 'muestra' && (m.usado || m.derramado)) {
        E.vasos.muestra = muestraVacia('banco'); E.tRosa = 0;
        renderVasos(); anunciar(i18n.t(phmetro() ? 'Vaso vaciado y lavado con agua destilada.' : 'Matraz vaciado y lavado con agua destilada.'));
        if (guiada()) actualizarInterfaz();
        return;
    }
    const otro = q === 'muestra' ? 'residuos' : 'muestra';
    E.vasos[q].donde = 'bajo'; E.vasos[otro].donde = 'banco';
    if (q === 'muestra' && b.lleno) m.V0bur = m.usado ? m.V0bur : null;
    b.gota = 0;
    renderVasos(); renderFlujo();
    lupaAuto(true);
    anunciar(i18n.t(q === 'residuos' ? 'Vaso de residuos bajo la bureta.' : phmetro() ? 'Vaso de la muestra bajo la bureta.' : 'Matraz bajo la bureta.'));
    if (guiada()) actualizarInterfaz();
}
function alternarAgitador() {
    E.agitador = !E.agitador; renderAgitador(); renderVasos();
    anunciar(i18n.t(E.agitador ? 'Agitador en marcha.' : 'Agitador parado.'));
    if (guiada()) actualizarInterfaz();
}

// ── pH-metro ───────────────────────────────────────────────
const electrodoDentro = () => E.vasos.muestra.donde === 'bajo' && E.vasos.muestra.V >= 35;
function teclaPH(k) {
    const ph = E.ph;
    if (k === 'on') { ph.on = !ph.on; ph.lectura = null; renderPhmetro(); return; }
    if (!ph.on) { aviso(i18n.t('El pH-metro está apagado: pulsa ON.')); return; }
    if (k === 'cal') {
        if (ph.calibrando) return;
        ph.calibrando = 3.2; ph.cal = false; aviso(i18n.t('Calibrando con los tampones de pH 7,00 y 4,00…'));
        return;
    }
    // anotar
    if (!guiada()) { aviso(i18n.t('En el nivel libre, el pH lo apuntas tú en tu guion.')); return; }
    if (pasoActual() < 5) { aviso(i18n.t('Todavía no: los puntos de la curva se anotan en el paso 5. Sigue el guion.')); return; }
    if (!electrodoDentro()) { aviso(i18n.t('El electrodo no está dentro de la muestra.')); return; }
    if (E.bur.llave > 0 || E.caen.length) { aviso(i18n.t('Cierra la llave antes de anotar.')); return; }
    if (!ph.estable) { aviso(i18n.t('Espera a que el pH-metro marque ESTABLE.')); return; }
    if (E.registros.length && Math.abs(E.registros[E.registros.length - 1].Vreal - E.bur.V) < 0.005) { aviso(i18n.t('Ya has anotado este punto. Añade NaOH antes de anotar otro.')); return; }
    E.aviso = null;
    E.registros.push({ Vreal: E.bur.V - (E.vasos.muestra.V0bur == null ? E.bur.V : E.vasos.muestra.V0bur), lect: E.bur.V, pH: Math.round(ph.lectura * 100) / 100, cal: ph.cal });
    anunciar(i18n.t('pH {p} anotado. Escribe el volumen que lees en la bureta.', { p: i18n.num(ph.lectura, 2) }));
    actualizarInterfaz();
}
function avanzarPH(dt) {
    const ph = E.ph;
    if (!phmetro() || !ph.on) return;
    if (ph.calibrando) {
        ph.calibrando = Math.max(0, ph.calibrando - dt);
        ph.lectura = ph.calibrando > 1.6 ? 7.00 : 4.00; ph.estable = (ph.calibrando % 1.6) < 1;
        if (!ph.calibrando) { ph.cal = true; ph.lectura = null; aviso(i18n.t('pH-metro calibrado con los tampones de pH 7,00 y 4,00.')); if (guiada()) actualizarInterfaz(); }
        return;
    }
    if (!electrodoDentro()) { ph.lectura = null; ph.estable = false; return; }
    const real = E.vasos.muestra.pH + (ph.cal ? 0 : 0.32), tau = E.agitador ? 0.7 : 2.1;
    ph.lectura = ph.lectura == null ? 7 : ph.lectura + (real - ph.lectura) * (1 - Math.exp(-dt / tau));
    ph.estable = Math.abs(real - ph.lectura) < 0.006 && E.bur.llave === 0 && !E.caen.length;
}

// ── Animaciones ────────────────────────────────────────────
const tramo = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const suave = f => f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
const mezcla = (p, q, f) => ({ x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f, rot: p.rot + (q.rot - p.rot) * f });
function avanzarAnim(dt) {
    const a = E.anim; if (!a) return;
    a.t += dt * (REDUCIDO ? 4 : 1);
    if (a.que === 'llenar') animLlenar(a);
    else if (a.que === 'pipetear') animPipeta(a);
    else if (a.que === 'fenol') animFenol(a);
    else if (a.que === 'lavar') animLavar(a, dt);
}
function animLlenar(a) {
    const b = E.bur;
    const dur = Math.abs(a.desde - a.hasta) * 0.075 + .5;
    a.vertiendo = a.t > .35 && a.t < .35 + dur;
    if (a.vertiendo) {
        if (!b.lleno) { b.lleno = true; b.V = a.desde; renderBureta(); }
        b.V = a.desde + (a.hasta - a.desde) * tramo(a.t, .35, .35 + dur);
    }
    const t1 = .35 + dur;
    if (!a.enjuague) {
        if (a.t >= t1 + .3) {
            b.V = a.hasta; E.botella = Math.max(0, E.botella - .04);
            if (!b.purgada) { b.burbuja = true; b.vSinPurga = 0; }
            b.embudoResto = 0.35;
            E.anim = null; renderBotella(); renderBureta(); actualizarZonas(); lupaAuto(true);
            if (guiada()) actualizarInterfaz();
        }
        return;
    }
    // enjuague: se inclina y se gira la bureta y el NaOH sale por la llave al vaso de residuos
    if (a.t >= t1 && a.t < t1 + .9) { if (!a.girada) { a.girada = true; anunciar(i18n.t('Giras la bureta inclinada para mojar todas las paredes.')); } }
    if (a.t >= t1 + .9) {
        const f = tramo(a.t, t1 + .9, t1 + 2.6);
        b.llave = f < 1 ? .9 : 0; b.chorro = f < 1; b.destinoY = yDestino();
        const nuevo = a.hasta + (V_VACIA - a.hasta) * f;
        E.vasos.residuos.agua += Math.max(0, nuevo - b.V); b.V = nuevo;
        if (f >= 1) {
            b.lleno = false; b.V = null; b.llave = 0; b.chorro = false; b.enjuagada = true; E.botella = Math.max(0, E.botella - .02);
            E.anim = null; renderBotella(); renderBureta(); actualizarZonas();
            anunciar(i18n.t('Bureta enjuagada con NaOH. Ahora llénala.'));
            if (guiada()) actualizarInterfaz();
        }
    }
}
function animPipeta(a) {
    const P = K.PIPETA, t = a.t, m = E.vasos.muestra, pm = posVaso('muestra');
    const reposo = Object.assign({ rot: 90 }, PIP_REPOSO());
    const sobreF = { x: 128, y: Y - 300 * S, rot: 0 }, enF = { x: 128, y: Y - 26, rot: 0 }, arribaF = { x: 128, y: Y - 286 * S - 4, rot: 0 };
    const xm = pm.x - (pm.bajo ? 15 : 0);
    const sobreM = { x: xm, y: pm.boca - 26, rot: 0 }, enM = { x: xm, y: pm.boca + (phmetro() ? 34 : 28), rot: 0 };
    let pos, nivel = 0;
    const aforo = -P.yAforo, lleno = aforo + 26;
    // la muestra se entrega entera aunque un fotograma largo se salte el final del vaciado
    if (t >= 4.2) {
        const v = V_PIPETA * tramo(t, 4.2, 5.8) - a.entregado;
        if (v > 0) {
            a.entregado += v;
            const n = muestraPipeteada(E.prob), k = v / V_PIPETA;
            m.cl += n.cl * k; m.ac += n.ac * k; m.s4 += n.s4 * k; m.V += v; recalcularPH();
        }
    }
    if (t < .8) pos = mezcla(reposo, sobreF, suave(tramo(t, 0, .8)));
    else if (t < 1.2) pos = mezcla(sobreF, enF, suave(tramo(t, .8, 1.2)));
    else if (t < 2.4) { pos = enF; nivel = lleno * tramo(t, 1.2, 2.4); }
    else if (t < 3.0) { pos = mezcla(enF, arribaF, suave(tramo(t, 2.4, 2.7))); nivel = lleno - 26 * tramo(t, 2.6, 3.0); }
    else if (t < 3.9) { pos = mezcla(arribaF, sobreM, suave(tramo(t, 3.0, 3.9))); nivel = aforo; }
    else if (t < 4.2) { pos = mezcla(sobreM, enM, suave(tramo(t, 3.9, 4.2))); nivel = aforo; }
    else if (t < 5.8) {
        pos = enM; nivel = aforo - (aforo - 16) * tramo(t, 4.2, 5.8);
    }
    else if (t < 6.3) { pos = Object.assign({}, enM, { x: enM.x + 2.5 * Math.sin((t - 5.8) * 18) }); nivel = 16; }
    else if (t < 7.1) { pos = mezcla(Object.assign({}, enM), reposo, suave(tramo(t, 6.3, 7.1))); }
    else {
        m.acido += 1; E.pipeteos++; E.anim = null; renderFrasco(); renderPipeta(); renderVasos();
        anunciar(i18n.t('10,00 mL de muestra en el recipiente. La última gota se queda en la punta: no se sopla.'));
        if (guiada()) actualizarInterfaz();
        return;
    }
    if (t >= 1.2 && a.fase !== 'dentro') { a.fase = 'dentro'; renderFrasco(); }
    a.pos = Object.assign(pos, { nivel, gota: t > 2.7 && t < 3.0 });
    if (t >= 4.2 && t < 5.8 && Math.floor(t * 8) !== a.ultimo) { a.ultimo = Math.floor(t * 8); renderVasos(); }
}
function animFenol(a) {
    const pm = posVaso('muestra'), t = a.t, xm = pm.x - (pm.bajo ? 16 : 0);
    const desde = { x: 185, y: Y - 210 * S, rot: 0 }, sobre = { x: xm, y: pm.boca - 16, rot: 0 };
    let pos, gotaY = null;
    if (t < .45) pos = mezcla(desde, sobre, suave(tramo(t, 0, .45)));
    else if (t < .8) { pos = sobre; const f = tramo(t, .5, .8); if (t >= .5) gotaY = sobre.y + 3 + (ySuperficieMuestra() - sobre.y) * f * f; }
    else if (t < 1.2) {
        if (!a.echada) {
            a.echada = true; const m = E.vasos.muestra;
            if (m.V > 0) { m.gotas++; m.V += 0.04; recalcularPH(); }
            renderVasos(); anunciar(i18n.t('Una gota de fenolftaleína ({n} en total).', { n: m.gotas }));
            if (guiada() && m.V <= 0) aviso(i18n.t(phmetro() ? 'El vaso está vacío: mide antes la muestra con la pipeta.' : 'El matraz está vacío: mide antes el ácido con la pipeta.'));
            else if (guiada() && m.gotas === 6) aviso(i18n.t('Con tres gotas basta: el indicador también es un ácido débil y gasta algo de NaOH.'));
            if (guiada()) actualizarInterfaz();
        }
        pos = mezcla(sobre, desde, suave(tramo(t, .8, 1.2)));
    } else { E.anim = null; renderGotero(); renderPipeta(); return; }
    a.pos = Object.assign(pos, { gotaY });
}
function ySuperficieMuestra() { const m = E.vasos.muestra, pm = posVaso('muestra'); return m.V > 0 ? (pm.bajo ? ySuperficie() : pm.y - 14) : pm.y - 8; }
function animLavar(a, dt) {
    const m = E.vasos.muestra, cap = phmetro() ? 140 : 95;
    if (a.suelta && a.t > .35) { E.anim = null; renderLavador(); if (guiada()) actualizarInterfaz(); return; }
    a.chorro = a.t > .3 && !a.suelta;
    if (a.chorro) {
        if (m.V >= cap) { a.chorro = false; aviso(i18n.t('El recipiente ya está casi lleno.')); a.suelta = true; return; }
        const v = 7 * dt; m.V += v; E.aguaGastada += v;
        if (m.pared > 0) { m.local += C_NAOH * m.pared / 1000; m.vBase += m.pared; m.pared = 0; if (m.acido) m.usado = true; }
        recalcularPH();
    }
}

// ── Lupa ───────────────────────────────────────────────────
function lupaPon(modo, manual) {
    if (E.lupa.modo !== modo) {
        E.lupa.modo = modo;
        if (modo === 'menisco' && E.bur.lleno) E.lupa.yOjo = clamp(yMenisco(E.bur.V), Y_OJO_MIN(), Y_OJO_MAX());
    }
    if (manual) E.lupa.manual = ahora + 6000;
    renderLupaControles();
}
const Y_OJO_MIN = () => yMenisco(-1.6), Y_OJO_MAX = () => yMenisco(25.9);
// La lupa salta sola a lo que importa: la llave al purgar, el líquido al valorar, el menisco al leer
function lupaAuto(forzar) {
    if (!forzar && E.lupa.manual > ahora) return;
    const b = E.bur, m = E.vasos.muestra;
    let modo = 'menisco';
    if (b.lleno && (b.llave >= A_GOTA || E.caen.length)) modo = m.donde === 'bajo' ? 'matraz' : 'llave';
    else if (guiada() && b.lleno && b.burbuja && !m.acido && E.vasos.residuos.donde === 'bajo') modo = 'llave';
    // en pantallas pequeñas el matraz se ve pequeño: cerca del final la lupa se queda en él
    // hasta que el rosa aguanta (luego vuelve al menisco para leer)
    else if (!document.body.classList.contains('escritorio') && !phmetro() && m.donde === 'bajo' && m.acido && m.gotas
        && E.tRosa <= 4 && (E.tCerca > 0 || colorMuestra().a > .03 || m.estela > .05)) modo = 'matraz';
    if (modo === 'menisco' && E.lupa.modo !== 'menisco' && b.lleno) { E.lupa.modo = 'menisco'; E.lupa.yOjo = clamp(yMenisco(b.V), Y_OJO_MIN(), Y_OJO_MAX()); }
    E.lupa.modo = modo;
    renderLupaControles();
}

// ── Avisos ─────────────────────────────────────────────────
function aviso(texto) { E.aviso = { txt: texto, t: ahora }; anunciar(texto); }
let ultimoAnuncio = '';
function anunciar(texto) {
    const a = document.getElementById('anuncio');
    a.textContent = texto === ultimoAnuncio ? texto + ' ' : texto;
    ultimoAnuncio = a.textContent;
}
let chipAnterior = '';
function textoEstado() {
    const m = E.vasos.muestra;
    if (!guiada() || m.donde !== 'bajo' || !m.acido || !m.gotas) return null;
    if (E.tRosa > 4) return colorMuestra().a > .55 ? ['Fucsia: te has pasado del final', 'aviso'] : ['✓ Rosa pálido estable: has llegado al final', 'bien'];
    if (E.tCerca > 0) return ['Cerca del final: la estela rosa tarda en irse', ''];
    return null;
}
function renderChip() {
    const chip = document.getElementById('chip');
    if (E.aviso && ahora - E.aviso.t > 5200) E.aviso = null;
    const est = E.aviso ? [E.aviso.txt, 'aviso'] : textoEstado();
    const txt = est ? (E.aviso ? est[0] : i18n.t(est[0])) : '', clase = est ? est[1] : '';
    if (txt + clase === chipAnterior) return;
    chipAnterior = txt + clase;
    chip.hidden = !txt; chip.className = 'estado ' + clase; chip.textContent = txt;
}
function vigilarFinal(dt) {
    const m = E.vasos.muestra;
    if (m.donde !== 'bajo' || !m.gotas || !m.acido) { E.tRosa = 0; E.tCerca = 0; return; }
    const col = colorMuestra();
    E.tRosa = col.a > .05 && m.local < nGota() * .2 && E.bur.llave === 0 ? E.tRosa + dt : 0;
    const p0 = protones(m), resto = p0 - m.na - m.local;
    E.tCerca = resto > 0 && resto < nGota() * 8 && col.a < .05 ? 1 : 0;
}

function describirInstrumentos() {
    const T = (s, v) => i18n.t(s, v), b = E.bur, m = E.vasos.muestra;
    const partes = [];
    partes.push(b.lleno ? T('Bureta: el menisco está en {v} mL; llave {l}.', { v: i18n.num(b.V, 2), l: T(b.llave < A_GOTA ? 'cerrada' : b.llave < A_CHORRO ? 'abierta gota a gota' : 'abierta en chorro') }) : T('Bureta vacía.'));
    if (b.burbuja) partes.push(T('Hay una burbuja de aire bajo la llave.'));
    if (b.embudo) partes.push(T('El embudo sigue puesto.'));
    partes.push(T(m.donde === 'bajo' ? 'Bajo la bureta está la muestra.' : 'Bajo la bureta está el vaso de residuos.'));
    if (m.V > 0) partes.push(T('La muestra tiene unos {v} mL y está {c}.', { v: Math.round(m.V), c: T(colorMuestra().a > .42 ? 'fucsia' : colorMuestra().a > .05 ? 'rosa pálido' : 'incolora') }));
    if (phmetro() && E.ph.on && E.ph.lectura != null) partes.push(T('pH-metro: {p}.', { p: i18n.num(E.ph.lectura, 2) }));
    aviso(partes.join(' '));
}

// ── Parámetros del enlace ──────────────────────────────────
function listaProblemas() { return guiada() ? PROBLEMAS_GUIADA.filter(p => p.curso === E.curso) : PROBLEMAS_LIBRE; }
function buscarProblema(id) { return PROBLEMAS_GUIADA.concat(PROBLEMAS_LIBRE).find(p => String(p.id).toUpperCase() === String(id).toUpperCase()); }
function leerParametros() {
    const p = new URLSearchParams(location.search);
    const pedido = p.get('problema') ? buscarProblema(p.get('problema')) : null;
    if (p.get('nivel') === 'libre' || (pedido && pedido.libre && p.get('nivel') !== 'guiada')) E.nivel = 'libre';
    if (/^bach/i.test(p.get('curso') || '') || (pedido && pedido.curso === 'bach')) E.curso = 'bach';
    const lista = listaProblemas();
    E.prob = pedido && lista.includes(pedido) ? pedido : guiada() ? lista[0] : lista[Math.floor(Math.random() * lista.length)];
    E.fijo = p.get('fijo') === '1' && E.prob === pedido;
    let tema = p.get('tema');
    const valido = t => ['claro', 'oscuro', 'contraste'].includes(t);
    if (!valido(tema)) { try { tema = localStorage.getItem(CLAVE_TEMA); } catch (e) { tema = null; } }
    if (valido(tema)) E.tema = tema;
}
function nombreProblema(p) { return p.libre ? i18n.t('Frasco n.º {n}', { n: p.id }) : i18n.t(p.id === 'B' ? 'Vinagre {n}' : 'Problema {n}', { n: p.id }); }
function rellenarProblemas() {
    const sel = document.getElementById('select-problema');
    sel.innerHTML = '';
    listaProblemas().forEach(p => { const o = document.createElement('option'); o.value = p.id; o.textContent = nombreProblema(p); sel.appendChild(o); });
    sel.value = String(E.prob.id);
}
function enlaceClase() {
    const u = new URL(location.href), p = new URLSearchParams();
    if (i18n.lang !== 'es') p.set('lang', i18n.lang);
    p.set('nivel', E.nivel); p.set('curso', E.curso); p.set('problema', E.prob.id); p.set('fijo', 1);
    u.search = p.toString(); u.hash = '';
    return u.toString();
}

// ── Empezar ────────────────────────────────────────────────
function reiniciar() {
    E.montaje = E.prob.montaje || (E.curso === 'bach' ? 'phmetro' : 'matraz');
    estadoInicial();
    arrastre = null;
    cuadernoNuevo();
    Object.keys(visto).forEach(k => delete visto[k]);
    dibujarBanco();
    E.lupa.yOjo = yMenisco(0);
    renderLupa(); renderOjo(); renderLupaControles();
    prepararTeclasBanco();
    pasoAnterior = -1;
    document.body.classList.toggle('montaje-phmetro', phmetro());
    actualizarMandos();
    actualizarInterfaz();
}
// Antes de borrar un cuaderno con trabajo hecho se pide un segundo toque
let confirma = { que: '', t: 0 };
function hayTrabajo() { return guiada() ? Object.values(CU.ok).some(Boolean) : !!(E.bur.lleno || E.vasos.muestra.acido); }
function seguro(que) {
    if (!hayTrabajo() || (confirma.que === que && ahora - confirma.t < 6000)) { confirma = { que: '', t: 0 }; return true; }
    confirma = { que, t: ahora };
    aviso(i18n.t('Se borrará todo lo que llevas hecho. Pulsa otra vez para confirmar.'));
    return false;
}
function elegirProblema(id) {
    E.prob = listaProblemas().find(p => String(p.id) === String(id)) || E.prob;
    document.getElementById('select-problema').value = String(E.prob.id);
    reiniciar();
}

// ── Bucle ──────────────────────────────────────────────────
const visto = {};
function cambia(clave, valor) { if (visto[clave] === valor) return false; visto[clave] = valor; return true; }
let previo = 0, pasoAnterior = -1;
function tic(t) {
    ahora = t;
    const dt = Math.min(0.05, Math.max(0, (t - previo) / 1000 || 0));
    previo = t;
    if (!E.bloqueado) {
        const animAntes = E.anim && E.anim.que;
        avanzarAnim(dt);
        avanzarBureta(dt);
        avanzarGotas(dt);
        mezclar(dt);
        avanzarPH(dt);
        vigilarFinal(dt);
        lupaAuto(false);
        try {   // un fallo en el cuaderno no debe parar el banco
            const paso = pasoActual();
            if (paso !== pasoAnterior) { pasoAnterior = paso; actualizarInterfaz(); }
        } catch (err) { console.error(err); }
        const b = E.bur, m = E.vasos.muestra, a = E.anim;
        if (cambia('burEst', [b.lleno, b.burbuja, b.embudo, b.llave.toFixed(2)].join())) renderBureta();
        else if (b.lleno && Math.abs(b.V - visto.buretaV) > 0.002) { moverLiquido(); visto.buretaV = b.V; }
        if (cambia('flujo', [b.gota.toFixed(4), E.caen.map(c => c.y.toFixed(0)).join(','), b.chorro, a && a.que === 'llenar' && a.vertiendo].join())) renderFlujo();
        if (cambia('vasos', [m.V.toFixed(2), m.pH.toFixed(2), m.estela.toFixed(2), m.giro > .02 ? Math.round(t / 40) : 0, ahora - m.tImpacto < 300 ? 1 : 0, m.gotas, m.pared, m.donde, E.vasos.residuos.agua.toFixed(0)].join())) renderVasos();
        if (a && (a.que === 'pipetear' || a.que === 'fenol')) renderPipeta();
        if (a && a.que === 'lavar' || animAntes === 'lavar' && !a) { if (cambia('lav', a ? (a.t < .35 ? a.t.toFixed(2) : 'f' + a.chorro) : 'no')) renderLavador(); }
        if (cambia('ph', E.ph.on + '|' + (E.ph.lectura == null ? '-' : E.ph.lectura.toFixed(2)) + E.ph.estable)) renderPhmetro();
        if (cambia('lupa', claveLupa())) renderLupa();
        if (cambia('ojo', E.lupa.modo + E.lupa.yOjo.toFixed(1))) renderOjo();
        if (cambia('pulso', objetoDelPaso())) renderPulso(posPulso(objetoDelPaso()));
    }
    renderChip();
    mantenerFoco();
    requestAnimationFrame(tic);
}
// Los objetos del banco se redibujan a menudo: si el que tenía el foco desaparece, el foco pasa al nuevo
let focoBanco = '';
const claveFoco = g => (g.dataset && g.dataset.modo) || String(g.getAttribute('aria-label') || '').split(/[.,:]/)[0];
function mantenerFoco() {
    const a = document.activeElement, lienzo = document.getElementById('lienzo');
    if (a && a !== document.body && lienzo.contains(a) && a.getAttribute('tabindex') != null) { focoBanco = claveFoco(a); return; }
    if (a && a !== document.body) { focoBanco = ''; return; }
    if (!focoBanco) return;
    const nuevo = [].find.call(lienzo.querySelectorAll('[tabindex]'), g => claveFoco(g) === focoBanco);
    if (nuevo) nuevo.focus({ preventScroll: true });
    else focoBanco = '';
}

// ── Ratón, dedo y teclado ──────────────────────────────────
let arrastre = null;
function puntoBanco(e) {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
}
function objetoEn(e) {
    const en = g => g && g.contains(e.target);
    if (en(capa.ojoG)) return 'ojo';
    if (capa.lupaBotones && capa.lupaBotones.some(b => en(b))) return 'lupaBoton';
    if (en(capa.llave)) return 'llave';
    if (E.bur.embudo && en(capa.embudo)) return 'embudo';
    if (en(capa.muestraG)) return 'muestra';
    if (en(capa.residuosG)) return 'residuos';
    if (en(capa.botellaG)) return 'botella';
    if (en(capa.pipetaG)) return 'pipeta';
    if (en(capa.goteroG)) return 'gotero';
    if (en(capa.lavadorG)) return 'lavador';
    if (en(capa.mandoAgitador)) return 'agitador';
    if (capa.teclas && capa.teclas.some(t => en(t))) return 'tecla';
    return '';
}
function pulsar(g, ms) { g.classList.add('pulsada'); setTimeout(() => g.classList.remove('pulsada'), ms || 140); }
function prepararPuntero() {
    const cont = document.getElementById('lienzo');
    cont.addEventListener('pointerdown', e => {
        if (E.bloqueado || e.button > 0 || arrastre) return;
        const q = puntoBanco(e), que = objetoEn(e);
        if (!que) return;
        if (que === 'lupaBoton') { const b = capa.lupaBotones.find(x => x.contains(e.target)); lupaPon(b.dataset.modo, true); CU.tocado.lupa = true; e.preventDefault(); return; }
        if (que === 'botella') { usarBotella(); e.preventDefault(); return; }
        if (que === 'embudo') { quitarEmbudo(); e.preventDefault(); return; }
        if (que === 'pipeta') { pipetear(); e.preventDefault(); return; }
        if (que === 'gotero') { echarFenol(); e.preventDefault(); return; }
        if (que === 'agitador') { alternarAgitador(); e.preventDefault(); return; }
        if (que === 'tecla') { const t = capa.teclas.find(x => x.contains(e.target)); pulsar(t); teclaPH(t.dataset.tecla); e.preventDefault(); return; }
        if (que === 'lavador') { empezarLavar(); arrastre = { que }; }
        else if (que === 'llave') arrastre = { que, x0: q.x, a0: E.bur.llave, movido: false };
        else if (que === 'ojo') { arrastre = { que, dy: q.y - E.lupa.yOjo }; E.lupa.manual = ahora + 6000; CU.tocado.ojo = true; }
        else if (que === 'muestra' || que === 'residuos') arrastre = { que, x0: q.x, y0: q.y, ang: null, movido: false, giro: 0 };
        arrastre.id2 = e.pointerId;
        try { cont.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
        cont.classList.add('cogiendo');
        e.preventDefault();
    });
    cont.addEventListener('pointermove', e => {
        const a = arrastre; if (!a || e.pointerId !== a.id2) return;
        const q = puntoBanco(e);
        if (a.que === 'llave') { if (Math.abs(q.x - a.x0) > 3) a.movido = true; if (a.movido) moverLlave(a.a0 + (q.x - a.x0) / 55); }
        else if (a.que === 'ojo') E.lupa.yOjo = clamp(q.y - a.dy, Y_OJO_MIN(), Y_OJO_MAX());
        else if (a.que === 'muestra' && E.vasos.muestra.donde === 'bajo' && !phmetro()) {
            // agitar: círculos pequeños alrededor del punto donde se cogió
            const dx = q.x - a.x0, dy = q.y - a.y0;
            if (Math.hypot(dx, dy) < 6) return;
            a.movido = true;
            const ang = Math.atan2(dy, dx);
            if (a.ang != null) { let d = ang - a.ang; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; E.vasos.muestra.giro = clamp(E.vasos.muestra.giro + Math.abs(d) * .22, 0, 1); }
            a.ang = ang;
        } else if (Math.hypot(q.x - a.x0, q.y - a.y0) > 6) a.movido = true;
    });
    const fin = e => {
        const a = arrastre; if (!a || (e.pointerId != null && e.pointerId !== a.id2)) return;
        arrastre = null; cont.classList.remove('cogiendo');
        if (a.que === 'lavador') soltarLavar();
        else if (a.que === 'llave' && !a.movido) { lupaPon('llave', true); }
        else if ((a.que === 'muestra' || a.que === 'residuos') && !a.movido) tocarVaso(a.que);
        else if (a.que === 'muestra' && a.movido) anunciar(i18n.t('Agitas el matraz.'));
        if (guiada()) actualizarInterfaz();
    };
    cont.addEventListener('pointerup', fin);
    cont.addEventListener('pointercancel', fin);
    cont.addEventListener('lostpointercapture', fin);
    window.addEventListener('blur', () => fin({}));
    document.addEventListener('pointerdown', () => { focoBanco = ''; }, true);   // con ratón o dedo el foco no se recupera solo
    // el frasco lavador se suelta aunque la tecla se levante con el foco en otro sitio
    document.addEventListener('keyup', e => { if ((e.key === 'Enter' || e.key === ' ') && E.anim && E.anim.que === 'lavar') soltarLavar(); });
    window.addEventListener('beforeunload', e => { if (hayTrabajo()) { e.preventDefault(); e.returnValue = ''; } });
    // en el móvil, touch-action no basta dentro de un SVG: sin esto la página se desplaza y el gesto se cancela
    const coge = e => e.target.closest && e.target.closest('.coger');
    cont.addEventListener('touchstart', e => { if (coge(e)) e.preventDefault(); }, { passive: false });
    cont.addEventListener('touchmove', e => { if (arrastre) e.preventDefault(); }, { passive: false });
}
// Teclado, con el foco en cada objeto (se vuelve a preparar cada vez que se redibuja el banco)
function intro(g, f) { if (g) g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { f(); e.preventDefault(); e.stopPropagation(); } }; }
function prepararTeclasBanco() {
    intro(capa.botellaG, usarBotella);
    intro(capa.embudo, quitarEmbudo);
    intro(capa.pipetaG, pipetear);
    intro(capa.goteroG, echarFenol);
    intro(capa.mandoAgitador, alternarAgitador);
    capa.llave.onkeydown = e => {
        const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
        if (d) { moverLlave(E.bur.llave + d * (e.shiftKey ? .25 : .05)); e.preventDefault(); }
        else if (e.key === 'Home' || e.key === 'Escape') { moverLlave(0); e.preventDefault(); e.stopPropagation(); }
    };
    if (capa.lavadorG) {
        capa.lavadorG.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { empezarLavar(); e.preventDefault(); } };
        capa.lavadorG.onkeyup = e => { if (e.key === 'Enter' || e.key === ' ') { soltarLavar(); e.preventDefault(); } };
    }
    (capa.teclas || []).forEach(t => intro(t, () => { pulsar(t); teclaPH(t.dataset.tecla); }));
}
// Los recipientes y el ojo se redibujan a menudo: su teclado se engancha por delegación
function prepararTeclado() {
    document.getElementById('lienzo').addEventListener('keydown', e => {
        const g = e.target;
        if (capa.ojoG && g === capa.ojoG) {
            const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
            if (d) { E.lupa.yOjo = clamp(E.lupa.yOjo + d * (e.shiftKey ? 10 : 1), Y_OJO_MIN(), Y_OJO_MAX()); E.lupa.manual = ahora + 6000; CU.tocado.ojo = true; e.preventDefault(); }
            return;
        }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (g === capa.muestraG) { tocarVaso('muestra'); e.preventDefault(); }
        else if (g === capa.residuosG) { tocarVaso('residuos'); e.preventDefault(); }
        else if (capa.lupaBotones && capa.lupaBotones.includes(g)) { lupaPon(g.dataset.modo, true); e.preventDefault(); }
    });
}

// ── Botones de la lupa: qué se mira ────────────────────────
function renderLupaControles() {
    if (!svg || !capa.lupaCtl) return;
    const clave = E.lupa.modo + phmetro();   // lupaAuto la llama en cada fotograma: solo se redibuja si cambia
    if (capa.lupaCtl.firstChild && capa.lupaCtl._clave === clave) return;
    capa.lupaCtl._clave = clave;
    vaciar(capa.lupaCtl);
    const modos = [['llave', 'Llave'], ['matraz', phmetro() ? 'Vaso' : 'Matraz'], ['menisco', 'Menisco']], w = 92, x0 = LUPA.x - 1.5 * w, y = LUPA.y + LUPA.r + 18;
    capa.lupaBotones = modos.map((m, i) => {
        const g = K.g(capa.lupaCtl), on = E.lupa.modo === m[0], x = x0 + i * w;
        K.el('rect', { x: x + 2, y, width: w - 4, height: 28, rx: 14, fill: on ? '#005a80' : '#fff', stroke: '#005a80', 'stroke-width': 1.6 }, g);
        K.txt(g, x + w / 2, y + 19, i18n.t(m[1]), { 'font-size': 14.5, 'font-weight': 650, fill: on ? '#fff' : '#005a80', 'text-anchor': 'middle' });
        marcoFoco(g, x - 1, y - 3, w + 2, 34, 17);
        interactivo(g, i18n.t('Mirar con la lupa: {q}', { q: i18n.t(m[1]) }));
        g.setAttribute('aria-pressed', String(on)); g.dataset.modo = m[0];
        return g;
    });
}

// ── Botones y cabecera ─────────────────────────────────────
function actualizarMandos() {
    document.querySelectorAll('button[data-parte]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.parte === 'der') === (E.panX > 100)));
}
function setNivel(n) {
    E.nivel = n;
    document.body.classList.toggle('nivel-guiada', n === 'guiada');
    document.body.classList.toggle('nivel-libre', n === 'libre');
    document.getElementById('nivel-guiada').setAttribute('aria-pressed', n === 'guiada');
    document.getElementById('nivel-libre').setAttribute('aria-pressed', n === 'libre');
}
function setCurso(c) {
    E.curso = c;
    document.body.classList.toggle('curso-eso', c === 'eso');
    document.body.classList.toggle('curso-bach', c === 'bach');
    document.getElementById('curso-eso').setAttribute('aria-pressed', c === 'eso');
    document.getElementById('curso-bach').setAttribute('aria-pressed', c === 'bach');
}
function setTema(tema, guardar) {
    E.tema = tema;
    document.body.dataset.tema = tema;
    document.querySelectorAll('.menu-temas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tema === tema));
    if (guardar) { try { localStorage.setItem(CLAVE_TEMA, tema); } catch (e) { /* sin almacenamiento */ } }
}
function actualizarInterfaz() {
    renderGuion();
    renderCuaderno();
    document.getElementById('libre-problema').textContent = nombreProblema(E.prob) + ' · ' + ACIDOS[E.prob.acido].formula;
}
function prepararControles() {
    const sel = document.getElementById('select-problema');
    rellenarProblemas();
    sel.addEventListener('change', () => { if (seguro('problema:' + sel.value)) elegirProblema(sel.value); else sel.value = String(E.prob.id); sel.blur(); });
    sel.disabled = E.fijo;
    document.body.classList.toggle('fijo', E.fijo);
    const nuevoProblema = () => { const lista = listaProblemas(); E.prob = guiada() ? lista[0] : lista[Math.floor(Math.random() * lista.length)]; rellenarProblemas(); reiniciar(); };
    const cambiarNivel = n => { if (E.nivel === n || !seguro('nivel:' + n)) return; setNivel(n); nuevoProblema(); };
    document.getElementById('nivel-guiada').addEventListener('click', () => cambiarNivel('guiada'));
    document.getElementById('nivel-libre').addEventListener('click', () => cambiarNivel('libre'));
    const cambiarCurso = c => { if (E.curso === c || !seguro('curso:' + c)) return; setCurso(c); if (guiada()) nuevoProblema(); else reiniciar(); };
    document.getElementById('curso-eso').addEventListener('click', () => cambiarCurso('eso'));
    document.getElementById('curso-bach').addEventListener('click', () => cambiarCurso('bach'));
    document.getElementById('btn-reiniciar').addEventListener('click', () => { if (seguro('reiniciar')) reiniciar(); });
    document.querySelectorAll('button[data-parte]').forEach(b => b.addEventListener('click', () => { E.panX = b.dataset.parte === 'der' ? 206 : 0; ajustar(); actualizarMandos(); }));

    // menú de ajustes
    const menu = document.getElementById('menu-ajustes'), bAj = document.getElementById('btn-ajustes');
    const cerrar = () => { menu.hidden = true; bAj.setAttribute('aria-expanded', 'false'); };
    bAj.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; bAj.setAttribute('aria-expanded', String(!menu.hidden)); });
    document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) cerrar(); });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (!menu.hidden) { cerrar(); bAj.focus(); } else cerrarGrafica();
    });
    menu.querySelectorAll('.menu-temas button').forEach(b => b.addEventListener('click', () => setTema(b.dataset.tema, true)));
    document.getElementById('btn-azar').addEventListener('click', () => { const l = listaProblemas().filter(m => m !== E.prob); if (l.length && seguro('azar')) elegirProblema(l[Math.floor(Math.random() * l.length)].id); cerrar(); });
    document.getElementById('btn-describir').addEventListener('click', () => { describirInstrumentos(); cerrar(); });
    document.getElementById('btn-enlace').addEventListener('click', () => {
        const url = enlaceClase(), nota = document.getElementById('nota-enlace');
        const hecho = () => { nota.textContent = i18n.t('Enlace copiado.'); anunciar(i18n.t('Enlace copiado.')); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(hecho, () => { nota.textContent = url; });
        else nota.textContent = url;
    });
    document.getElementById('btn-pantalla').addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    });
    const sello = document.getElementById('sello');
    if (['en', 'ca', 'eu', 'gl', 'va', 'pt'].includes(i18n.lang)) sello.href = 'https://simulaciencia.es/' + i18n.lang + '/';

    // pestañas del móvil
    const pest = p => {
        document.body.dataset.pestana = p;
        document.getElementById('tab-guion').setAttribute('aria-selected', p === 'guion');
        document.getElementById('tab-cuaderno').setAttribute('aria-selected', p === 'cuaderno');
    };
    document.getElementById('tab-guion').addEventListener('click', () => pest('guion'));
    document.getElementById('tab-cuaderno').addEventListener('click', () => pest('cuaderno'));
    pest('cuaderno');
}

// ── Tamaño: el diseño de 1366 × 768 se escala entero ───────
function ajustar(sinTransicion) {
    const raiz = document.documentElement;
    const vw = Math.min(window.innerWidth, raiz.clientWidth || window.innerWidth), vh = Math.min(window.innerHeight, raiz.clientHeight || window.innerHeight), b = document.body;
    const app = document.getElementById('app'), banco = document.getElementById('banco'), esc = document.getElementById('escenario');
    // Móvil girado (apaisado y con poco alto): el banco entero a la izquierda, a todo el alto,
    // y el guion y el cuaderno a la derecha con su propio desplazamiento
    const apaisado = vw >= 700 && vh <= 560 && vw > vh;
    const modo = apaisado ? 'apaisado' : vw < 700 ? 'movil' : vw < 1000 ? 'apilado' : 'escritorio';
    b.classList.toggle('escritorio', modo === 'escritorio');
    b.classList.toggle('apilado', modo === 'apilado' || modo === 'movil');
    b.classList.toggle('apaisado', modo === 'apaisado');
    banco.style.width = '';
    b.classList.toggle('movil', modo === 'movil');
    esc.style.transition = sinTransicion === true ? 'none' : '';
    if (modo === 'apaisado') {
        app.style.height = ''; app.style.transform = '';
        const cab = app.querySelector('.cabecera');
        const ew = esc.offsetWidth || 946, eh = esc.offsetHeight || 692;
        const s = Math.max(0.2, Math.min((vh - (cab ? cab.offsetHeight : 44) - 14) / eh, vw * 0.62 / ew));
        esc.style.transform = `scale(${s})`;
        banco.style.width = (ew * s) + 'px';
        banco.style.height = (eh * s) + 'px';
        return;
    }
    if (modo === 'escritorio') {
        const s = Math.min(vw / 1366, vh / 768);
        app.style.height = (vh / s) + 'px';
        app.style.transform = `translate(${Math.max(0, (vw - 1366 * s) / 2)}px, 0) scale(${s})`;
        esc.style.transform = ''; banco.style.height = '';
    } else {
        app.style.height = ''; app.style.transform = '';
        const bw = banco.clientWidth;
        if (modo === 'movil') {
            // El banco se ve por partes (740 de sus 946 unidades de ancho)
            const s = bw / 740;
            esc.style.transform = `scale(${s}) translate(${-E.panX}px, 0)`;
            banco.style.height = (H - 6) * s + 'px';
        } else {
            const s = bw / W;
            esc.style.transform = `scale(${s})`;
            banco.style.height = (H * s) + 'px';
        }
    }
}

// ── Arranque ───────────────────────────────────────────────
function arrancar() {
    leerParametros();
    setNivel(E.nivel);
    setCurso(E.curso);
    setTema(E.tema, false);
    estadoInicial();
    cuadernoNuevo();
    prepararControles();
    prepararCuaderno();
    ajustar();
    reiniciar();
    prepararPuntero();
    prepararTeclado();
    window.addEventListener('resize', () => ajustar());
    previo = performance.now();
    requestAnimationFrame(tic);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
else arrancar();
