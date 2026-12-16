'use strict';
// ============================================================
//  Guion de la práctica y cuaderno de laboratorio (nivel guiado)
//  El alumno escribe cada lectura y la práctica la comprueba como
//  un técnico que ha estado mirando: qué marcaba la bureta al
//  empezar y al acabar, si el matraz se pasó a fucsia, si salió
//  la burbuja de la punta, qué pH anotó el pH-metro.
// ============================================================

const PASOS_MATRAZ = [
    ['Enjuagar la bureta con un poco de NaOH', 'Con las gafas puestas. Pon debajo el vaso de residuos y toca la botella: el agua que quedara dentro diluiría el NaOH.'],
    ['Llenar la bureta, quitar el embudo y purgar la punta', 'Toca otra vez la botella y quita el embudo. Abre la llave del todo un momento sobre el vaso de residuos: el aire bajo la llave se contaría como volumen gastado. Deja el menisco en el 0 o un poco por debajo.'],
    ['Medir 10,00 mL de ácido con la pipeta aforada', 'Enjuágala antes con el ácido; el matraz, solo con agua. No soples la última gota. Apunta el volumen y la concentración del NaOH (está en la botella).'],
    ['Añadir unos 25 mL de agua y tres gotas de fenolftaleína', 'Mantén pulsado el frasco lavador y toca el cuentagotas. ¿Cambia el agua el resultado? Lo comprobarás.'],
    ['Valoración de tanteo: buscar el volumen aproximado', 'Pon el matraz bajo la bureta y apunta la lectura inicial. Abre la llave (arrástrala) agitando el matraz en círculos y ciérrala en cuanto el rosa no se vaya.'],
    ['Valoración fina: gota a gota cerca del final, agitando', 'Toca el matraz para vaciarlo y prepara otro igual. Lava las paredes con el frasco lavador y acaba con media gota. Para cuando el rosa pálido dure 30 s.'],
    ['Repetir hasta dos volúmenes que difieran menos de 0,10 mL', 'Una sola medida no te dice cuánto te puedes fiar.'],
    ['Calcular la concentración del ácido', 'Escribe la reacción ajustada: de ella sale cuántos moles de NaOH gasta cada mol de ácido.'],
];
const PASOS_PH = [
    ['Enjuagar y llenar la bureta con NaOH', 'Con las gafas puestas. Enjuágala sobre el vaso de residuos, llénala, quita el embudo y purga la punta: sin burbuja bajo la llave.'],
    ['Calibrar el pH-metro con los tampones de pH 7 y 4', 'Pulsa CAL. Aclara el electrodo con agua entre tampón y tampón.'],
    ['Medir 10,00 mL de vinagre diluido 1:10 y añadir unos 50 mL de agua', 'El agua cubre el bulbo del electrodo; no cambia los moles. El técnico ya ha diluido el vinagre: 10 mL hasta 100 mL.'],
    ['Vaso bajo la bureta, tres gotas de fenolftaleína y agitador en marcha', 'Así verás a qué pH cambia de color.'],
    ['Añadir NaOH y anotar el pH: de 1 en 1 mL lejos del salto', 'Cierra la llave, espera a que el pH-metro diga ESTABLE y pulsa ANOTAR; luego escribe la lectura de la bureta. El primer punto, sin NaOH. Lejos del salto el pH apenas cambia.'],
    ['Cerca del salto, de 0,10 en 0,10 mL', 'Aquí una gota cambia el pH en más de una unidad. Sigue hasta pasar de pH 11.'],
    ['Buscar en la curva el punto de equivalencia', 'Es el centro del salto, donde la curva es más empinada. Abre la gráfica y pasa el dedo o el ratón por ella para leer.'],
    ['Calcular la acidez del vinagre y compararla con la etiqueta', 'La etiqueta dice 6° (6 g de ácido acético en 100 mL). El vinagre está diluido 1:10.'],
];
const FILAS_MAX = ['t', 'f1', 'f2', 'f3', 'f4', 'f5'];
let CU = { tocado: {} };
function cuadernoNuevo() {
    CU = { txt: {}, uni: {}, val: {}, ok: {}, tec: null, fila: {}, filas: ['t', 'f1', 'f2'], invalida: {}, latch: {}, resp: {}, respOk: {},
        terminado: false, guionAbierto: false, tocado: {}, avisoBurbuja: false, cursor: null, verHCl: false };
    cerrarGrafica();
}
const pasos = () => phmetro() ? PASOS_PH : PASOS_MATRAZ;

// ── Paso en el que está el alumno ──────────────────────────
function filaHecha(r) { return CU.ok['i_' + r] && CU.ok['f_' + r] && CU.ok['g_' + r]; }
function finasValidas() { return CU.filas.filter(r => r !== 't' && filaHecha(r) && !CU.invalida[r]); }
function parConcordante() {
    const v = finasValidas();
    let mejor = null;
    for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
        const d = Math.abs(CU.val['g_' + v[i]] - CU.val['g_' + v[j]]);
        if (d <= 0.10 + 1e-9 && (!mejor || d < mejor.d)) mejor = { a: v[i], b: v[j], d };
    }
    return mejor;
}
function pasoActual() {
    if (E.nivel !== 'guiada') return 0;
    const b = E.bur, m = E.vasos.muestra, o = CU.ok, L = CU.latch;
    if (phmetro()) {
        if (!(L.p1 = L.p1 || (b.enjuagada && b.lleno && !b.embudo && !b.burbuja && b.llave === 0))) return 1;
        if (!(L.p2 = L.p2 || E.ph.cal)) return 2;
        if (!(L.p3 = L.p3 || (o.va && m.acido && m.V >= 45))) return 3;
        if (!(L.p4 = L.p4 || (m.donde === 'bajo' && m.gotas > 0 && E.agitador))) return 4;
        const filas = filasPH();
        if (!(L.p5 = L.p5 || (filas.length >= 6 && filas[filas.length - 1].pH >= 6))) return 5;
        if (!(L.p6 = L.p6 || (filas.length >= 10 && filas[filas.length - 1].pH >= 10.8))) return 6;
        if (!(o.veq && o.pheq)) return 7;
        if (!(o.cd && o.acidez && CU.respOk.indicador)) return 8;
        return 9;
    }
    if (!(L.p1 = L.p1 || b.enjuagada)) return 1;
    if (!(L.p2 = L.p2 || (b.lleno && !b.embudo && !b.burbuja && b.llave === 0))) return 2;
    if (!(L.p3 = L.p3 || (o.va && o.cb))) return 3;
    if (!(L.p4 = L.p4 || (m.acido && m.V >= 28 && m.gotas > 0))) return 4;
    if (!filaHecha('t')) return 5;
    if (!filaHecha('f1')) return 6;
    if (!parConcordante()) return 7;
    if (!(o.c && CU.respOk.pasado && CU.respOk.agua)) return 8;
    return 9;
}

// ── Guion ──────────────────────────────────────────────────
function renderGuion() {
    if (E.nivel !== 'guiada') return;
    const P = pasos(), N = P.length, a = pasoActual() - 1, completo = a >= N;
    const li = i => `<li class="ahora" aria-current="step"><i>${i + 1}</i><div><b>${i18n.t(P[i][0])}</b><span>${i18n.t(P[i][1])}</span></div></li>`;
    document.getElementById('lista-pasos').innerHTML = P.map((p, i) => i < a
        ? `<li class="hecho"><i aria-hidden="true">✓</i><span class="sr-only">${i18n.t('Hecho:')} </span>${i18n.t(p[0])}</li>`
        : i === a ? li(i) : `<li><i>${i + 1}</i>${i18n.t(p[0])}</li>`).join('');
    const nota = document.getElementById('guion-paso');
    nota.textContent = completo ? '✓ ' + i18n.t('{n} de {n}', { n: N }) : i18n.t('Paso {a} de {n}', { a: a + 1, n: N });
    nota.classList.toggle('completo', completo);
    document.getElementById('obj-texto').innerHTML = i18n.t(phmetro()
        ? '<b>Objetivo:</b> medir la acidez de un vinagre y ver cómo cambia el pH durante la valoración.'
        : '<b>Objetivo:</b> medir la concentración de un ácido con una disolución de NaOH de concentración conocida.');
    document.getElementById('guion-cab').setAttribute('aria-expanded', String(CU.guionAbierto));
    document.getElementById('guion-cuerpo').hidden = !CU.guionAbierto;
    const plegado = document.getElementById('guion-plegado');
    plegado.hidden = CU.guionAbierto || completo;
    plegado.innerHTML = completo ? '' : li(a);
}

// ── Leer lo que escribe el alumno ──────────────────────────
function leerNumero(texto) {
    // admite coma, punto o apóstrofo decimal («10'50») y una unidad pegada detrás («10,50 mL»), que se devuelve aparte
    const t = String(texto || '').trim().replace(/[−–—]/g, '-').replace(/['´’`]/g, ',');
    const m = /^(-?\s*\d+(?:[.,]\d+)?)\s*([a-zA-Zµ°º/·.\-\d³]*)$/.exec(t);
    if (!m) return null;
    const num = m[1].replace(/\s+/g, '').replace(',', '.');
    return { x: parseFloat(num), dec: num.includes('.') ? num.split('.')[1].length : 0, resto: m[2] || '' };
}
function unidad(texto) { return String(texto || '').toLowerCase().replace(/[\s·*.×()]/g, '').replace(/[−–]/g, '-').replace(/³/g, '3').replace(/^molar$/, 'm').replace(/litro|litre|liter/, 'l').replace(/s$/, ''); }
const U_MOLL = ['mol/l', 'moll-1', 'm', 'mol/dm3', 'mol·l-1'];
const U_G100 = ['g/100ml', 'g/100cm3', '°', 'º', 'grado', 'degree', 'grau', 'gradu', 'grao'];
const n1 = v => i18n.num(v, 1), n2 = v => i18n.num(v, 2), n4 = v => i18n.num(v, 4);
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const ORD = { t: 'Tanteo', f1: '1.ª', f2: '2.ª', f3: '3.ª', f4: '4.ª', f5: '5.ª' };

// Revisa una lectura de la bureta. Devuelve el texto del técnico si algo no cuadra.
function revisarLectura(x, dec, real, tanteo) {
    const T = (s, v) => i18n.t(s, v), tol = tanteo ? 0.06 : 0.026;
    if (real < -0.004) return T('El menisco está por encima del 0: ahí no hay escala. Abre la llave sobre el vaso de residuos hasta que el fondo del menisco quede en el 0 o un poco por debajo, y lee entonces.');
    if (Math.abs(x - (25 - real)) < tol && Math.abs(x - real) > tol) return T('La bureta cuenta hacia abajo: el 0 está arriba. No restes de 25: lee el número que hay junto al menisco.');
    if (Math.abs(x - real) > tol) return T('No coincide con lo que marca la bureta. Mira el fondo del menisco con el ojo a su altura (la vista ampliada ×10).');
    if (!tanteo && dec < 2) return T('Faltan cifras: la bureta aprecia 0,05 mL. Escribe dos decimales, por ejemplo {e}.', { e: n2(real) });
    if (dec > 2) return T('Sobran cifras: con divisiones de 0,05 mL no se aprecia la milésima.');
    return '';
}

let pintando = false;
function comprobar(id) {
    const texto = (CU.txt[id] || '').trim();
    if (pintando || !texto || CU.ok[id]) return;
    const T = (s, v) => i18n.t(s, v), b = E.bur, m = E.vasos.muestra, p = E.prob;
    const bien = msg => { CU.ok[id] = true; CU.tec = { tipo: 'bien', msg }; };
    const revisa = msg => { CU.ok[id] = false; CU.tec = { tipo: 'revisa', msg }; };
    const hecho = () => { renderGuion(); renderCuaderno(true); if (CU.tec) anunciar((CU.tec.tipo === 'bien' ? '' : T('Revisa:') + ' ') + CU.tec.msg); };
    const e = leerNumero(texto), conUnidad = ['c', 'cd', 'acidez'].includes(id);
    // la unidad escrita en la casilla del número vale si la de al lado está vacía
    if (e && e.resto && conUnidad && !(CU.uni[id] || '').trim()) { CU.uni[id] = e.resto; e.resto = ''; }
    const u = unidad(CU.uni[id]), fija = id === 'cb' ? U_MOLL : ['ml', 'cm3'];
    if (e && e.resto && !conUnidad && !fija.includes(unidad(e.resto))) { revisa(T('Escribe solo el número, por ejemplo {ej}. La unidad ya está escrita.', { ej: n2(10.5) })); return hecho(); }
    if (!e) { revisa(T(conUnidad ? 'En la primera casilla escribe solo el número, por ejemplo {ej}. La unidad va en la casilla de al lado.' : 'Escribe solo el número, por ejemplo {ej}. La unidad ya está escrita.', { ej: n2(10.5) })); return hecho(); }
    if (conUnidad && !u) { revisa(T('Falta la unidad: un número sin unidad no dice qué has medido. Escríbela en la casilla de al lado.')); return hecho(); }
    const x = e.x;

    if (id === 'va') {
        if (!m.acido) revisa(T('Mide antes la muestra con la pipeta: tócala.'));
        else if (Math.abs(x - 10) > 0.001) revisa(T('Mira la pipeta: es aforada de 10 mL (lo pone en el bulbo y lo dice la franja naranja).'));
        else if (e.dec < 2) revisa(T('Faltan cifras: una pipeta aforada de clase A da 10,00 mL (± 0,02).'));
        else if (e.dec > 2) revisa(T('Sobran cifras: la pipeta da 10,00 mL ± 0,02; la milésima no se conoce.'));
        else { CU.val.va = 10; bien(T('Bien: 10,00 mL, con la incertidumbre de la pipeta (± 0,02 mL).')); }
    } else if (id === 'cb') {
        if (Math.abs(x - C_NAOH) > 1e-6) revisa(T('Míralo en la etiqueta de la botella de NaOH.'));
        else if (e.dec < 4) revisa(T('Copia la concentración con todas sus cifras: 0,1000 mol/L. Los ceros del final también dicen algo.'));
        else { CU.val.cb = C_NAOH; bien(T('Apuntado. Es una disolución valorada: su concentración se conoce bien.')); }
    } else if (/^[ifg]_/.test(id)) {
        const k = id[0], r = id.slice(2), tanteo = r === 't', f = CU.fila[r] || (CU.fila[r] = {});
        if (m.derramado && k !== 'g') { revisa(T(phmetro() ? 'El vaso ha rebosado y se ha perdido muestra: así no vale. Tócalo para vaciarlo y empieza con otra.' : 'El matraz ha rebosado y se ha perdido líquido: esta valoración no vale. Tócalo en el banco para vaciarlo y prepara otro.')); return hecho(); }
        if (k === 'i') {
            if (!b.lleno) revisa(T('La bureta está vacía: llénala antes.'));
            else if (!m.acido || !m.gotas) revisa(T('Prepara antes el matraz: ácido, agua y fenolftaleína.'));
            else if (CU.filas.some(q => q !== r && CU.fila[q] && CU.fila[q].m === m)) revisa(T('Ese matraz ya está valorado. Tócalo en el banco para vaciarlo y lavarlo, y prepara otro.'));
            else {
                const real = m.V0bur != null ? m.V0bur : b.V, pega = revisarLectura(x, e.dec, real, tanteo);
                if (pega) revisa(pega);
                else if (!tanteo && 25 - real < V_EQ(p) + 0.5) revisa(T('Bien leído, pero con lo que queda en la bureta no llegarías al final: el tanteo gastó {v} mL. Rellénala antes de empezar.', { v: n1(CU.val.g_t) }));
                else {
                    f.m = m; CU.val[id] = x;
                    if (tanteo) bien(T('Apuntado. Pon el matraz bajo la bureta si no lo está, abre la llave y agita.'));
                    else { const v = CU.val.g_t; bien(T('El tanteo dio {v} mL. Como empiezas en {i}, puedes ir deprisa hasta leer unos {l} mL; desde ahí, gota a gota. Si se queda fucsia, te has pasado.', { v: n1(v), i: n2(x), l: n1(x + v - 0.7) })); }
                }
            }
        } else if (k === 'f') {
            const real = b.V;
            if (!CU.ok['i_' + r]) revisa(T('Apunta antes la lectura inicial.'));
            else if (f.m !== m || m.donde !== 'bajo') revisa(T('La lectura final se toma con el matraz que has valorado bajo la bureta.'));
            else if (b.llave > 0 || E.caen.length) revisa(T('Cierra la llave antes de leer.'));
            else if (colorMuestra().a < .03) revisa(T('Todavía no has llegado al final: el matraz sigue incoloro. Sigue añadiendo NaOH mientras agitas.'));
            else if (!tanteo && colorFenol(phDe(Object.assign({}, m, { na: m.na + m.local, local: 0 }), m.V), m.gotas, m.V).a < .03) revisa(T('Espera: ese rosa es solo de lo último que ha caído. Agita el matraz: si se va, todavía no has llegado. El final es un rosa pálido que dura 30 s.'));
            else {
                const pega = revisarLectura(x, e.dec, real, tanteo);
                if (pega) revisa(pega);
                else {
                    CU.val[id] = x; f.vBase = m.vBase; f.burbuja = m.burbujaSalio; f.pared = m.pared > 0;
                    const pasa = m.vBase - V_EQ(p) * m.acido;
                    if (!tanteo && pasa > 0.075) { CU.invalida[r] = true; bien(T('Bien leído, pero te has pasado: el matraz está fucsia. Esta no vale como medida fina. Calcula lo gastado y repite con otro matraz.')); }
                    else bien(T('Apuntado. Ahora el NaOH gastado.'));
                }
            }
        } else {
            const a = CU.val['i_' + r], z = CU.val['f_' + r], d = z - a;
            if (!CU.ok['f_' + r]) revisa(T('Apunta antes la lectura final.'));
            else if (Math.abs(x - z) < 0.006 && Math.abs(a) > 0.006) revisa(T('Has copiado la lectura final. El NaOH gastado es la diferencia: lectura final − lectura inicial.'));
            else if (Math.abs(x + d) < 0.006) revisa(T('Al revés: la bureta cuenta hacia abajo, así que gastado = final − inicial.'));
            else if (Math.abs(x - d) > 0.006) revisa(T('Repasa la resta: {z} − {a}.', { z: n2(z), a: n2(a) }));
            else {
                CU.val[id] = Math.round(d * 100) / 100;
                if (tanteo) bien(T('Tanteo: {v} mL. Ya sabes por dónde está el final. Vacía el matraz (tócalo en el banco) y prepara otro igual para la fina.', { v: n2(d) }));
                else { CU.ok[id] = true; bien(mensajeConcordancia(r)); }
                if (r !== 't' && !parConcordante() && filaHecha(r)) {
                    const sig = FILAS_MAX[FILAS_MAX.indexOf(r) + 1];
                    if (sig && !CU.filas.includes(sig) && CU.filas.every(q => q === 't' || filaHecha(q))) CU.filas.push(sig);
                }
            }
        }
    } else if (id === 'c') {
        const par = parConcordante(), Vm = (CU.val['g_' + par.a] + CU.val['g_' + par.b]) / 2, h = ACIDOS[p.acido].h, esp = C_NAOH * Vm / (h * V_PIPETA);
        if (!U_MOLL.includes(u)) revisa(T('Mira la unidad: una concentración se da en mol/L.'));
        else if (h === 2 && Math.abs(x - 2 * esp) / esp < .004) revisa(T('El sulfúrico es diprótico: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O. Cada mol de ácido gasta dos de NaOH, así que c = 0,1000 · {v} / (2 · 10,00).', { v: n2(Vm) }));
        else if (Math.abs(x - C_NAOH * V_PIPETA / Vm) / esp < .01) revisa(T('Al revés: c(ácido) · V(ácido) = c(NaOH) · V(NaOH).'));
        else if (Math.abs(x - esp) / esp > .004) revisa(T('Repasa la cuenta: moles de NaOH = 0,1000 · {v} / 1000; con ellos, los del ácido y su concentración en 10,00 mL.', { v: n2(Vm) }));
        else if (e.dec < 3) revisa(T('Faltan cifras: tus volúmenes tienen cuatro cifras. Escribe la concentración con cuatro, por ejemplo {e}.', { e: n4(esp) }));
        else { CU.val.c = x; bien(T('c = {c} mol/L. Contesta ahora las dos preguntas.', { c: i18n.num(x, e.dec) })); }
    } else if (id === 'veq' || id === 'pheq') {
        const filas = filasPH(), s = saltoMax(filas);
        if (filas.length < 4 || !s) revisa(T('Anota antes los puntos de la curva.'));
        else if (id === 'veq') {
            if (s.b.V - s.a.V > 0.6) revisa(T('Entre {a} y {b} mL no tienes ningún punto, y ahí está todo el salto: así no se puede leer su centro. Repite la curva con otra muestra (↺) y, cerca del salto, añade de 0,10 en 0,10 mL.', { a: n2(s.a.V), b: n2(s.b.V) }));
            else if (x < s.a.V - 0.04 || x > s.b.V + 0.04) revisa(T('Busca dónde la curva es más empinada: entre {a} y {b} mL el pH sube de {p} a {q}. La equivalencia está en ese tramo.', { a: n2(s.a.V), b: n2(s.b.V), p: n2(s.a.pH), q: n2(s.b.pH) }));
            else if (e.dec < 2) revisa(T('Escribe el volumen con dos decimales, como tus lecturas.'));
            else { CU.val.veq = x; bien(T('Bien: la equivalencia está a {v} mL, en el centro del salto.', { v: n2(x) })); }
        } else {
            const ph = phEnCurva(filas, CU.ok.veq ? CU.val.veq : (s.a.V + s.b.V) / 2);
            if (!CU.ok.veq) revisa(T('Busca antes el volumen de la equivalencia.'));
            else if (Math.abs(x - 7) < 0.3 && Math.abs(ph - 7) > 0.6) revisa(T('Mira la curva en {v} mL: no está en pH 7. En el centro del salto, ¿qué pH lees?', { v: n2(CU.val.veq) }));
            else if (Math.abs(x - ph) > 0.55) revisa(T('Lee en la curva el pH que corresponde a {v} mL.', { v: n2(CU.val.veq) }));
            else { CU.val.pheq = x; bien(T('pH {p} en la equivalencia: más de 7. Al final solo queda acetato de sodio, y el acetato es una base débil.', { p: i18n.num(x, e.dec || 1) })); }
        }
    } else if (id === 'cd') {
        const esp = C_NAOH * CU.val.veq / V_PIPETA;
        if (!U_MOLL.includes(u)) revisa(T('Mira la unidad: una concentración se da en mol/L.'));
        else if (Math.abs(x - esp * 10) / esp < .004) revisa(T('Esa es la del vinagre sin diluir. Aquí va la del vinagre diluido que has valorado.'));
        else if (Math.abs(x - esp) / esp > .004) revisa(T('Repasa la cuenta: c = 0,1000 · {v} / 10,00.', { v: n2(CU.val.veq) }));
        else if (e.dec < 3) revisa(T('Faltan cifras: escribe la concentración con cuatro, por ejemplo {e}.', { e: n4(esp) }));
        else { CU.val.cd = x; bien(T('Vinagre diluido: {c} mol/L. Ahora la acidez del vinagre de la botella.', { c: i18n.num(x, e.dec) })); }
    } else if (id === 'acidez') {
        const cd = CU.val.cd, esp = cd * p.dilucion * M_ACETICO / 10;
        if (!U_G100.includes(u)) revisa(T('Mira la unidad: la acidez de un vinagre se da en gramos de ácido acético por 100 mL (g/100 mL), que es lo que significan los grados.'));
        else if (Math.abs(x - esp / p.dilucion) / esp < .01) revisa(T('Falta deshacer la dilución: el vinagre de la botella es diez veces más concentrado que el que has valorado.'));
        else if (Math.abs(x - esp * 10) / esp < .01) revisa(T('Mira los 100 mL: en un litro habría {a} g; en 100 mL, la décima parte.', { a: n1(esp * 10) }));
        else if (Math.abs(x - esp) / esp > .01) revisa(T('Repasa la cuenta: {c} · 10 (dilución) · 60,05 g/mol da los gramos por litro; en 100 mL, la décima parte.', { c: n4(cd) }));
        else { CU.val.acidez = x; const d = (x - p.etiqueta) / p.etiqueta * 100; bien(T('Acidez: {a} g/100 mL. La etiqueta dice 6°: estás a un {p} %. Contesta la pregunta.', { a: i18n.num(x, Math.min(2, e.dec)), p: n1(Math.abs(d)) })); }
    }
    return hecho();
}
// Lo que dice el técnico al cerrar una valoración fina
function mensajeConcordancia(r) {
    const T = (s, v) => i18n.t(s, v), v = CU.val['g_' + r], f = CU.fila[r] || {};
    if (CU.invalida[r]) return T('{v} mL, pero pasado de color: no cuenta. Prepara otro matraz.', { v: n2(v) });
    const par = parConcordante();
    if (par) return T('{a} y {b} mL: se llevan {d} mL, no más de 0,10. Concuerdan: calcula con la media.', { a: n2(CU.val['g_' + par.a]), b: n2(CU.val['g_' + par.b]), d: n2(par.d) });
    const otras = finasValidas().filter(q => q !== r);
    if (!otras.length) return T('{v} mL. Una sola medida no basta: prepara otro matraz y repite.', { v: n2(v) });
    const q = otras[otras.length - 1], d = Math.abs(v - CU.val['g_' + q]), conBurbuja = [r, q].find(k => CU.fila[k] && CU.fila[k].burbuja);
    if (conBurbuja) return T('No concuerdan: se llevan {d} mL. En la valoración {n} salió la burbuja de aire que había bajo la llave: la bureta contó 0,15 mL que nunca llegaron al matraz. Por eso se purga la punta antes de empezar. Repite.', { d: n2(d), n: T(ORD[conBurbuja]) });
    if (f.pared) return T('No concuerdan: se llevan {d} mL. Te dejaste media gota en la pared del matraz sin arrastrarla con el frasco lavador. Repite.', { d: n2(d) });
    return T('No concuerdan: se llevan {d} mL, más de 0,10. Haz otra con más cuidado cerca del final.', { d: n2(d) });
}

// ── Curva de pH (Bachillerato) ─────────────────────────────
function lectura0() { const r0 = E.registros.findIndex((q, i) => CU.ok['l_' + i]); return r0 < 0 ? null : CU.val['l_' + r0]; }
function filasPH() {
    const out = [], L0 = lectura0();
    if (L0 == null) return out;
    E.registros.forEach((q, i) => { if (CU.ok['l_' + i]) out.push({ V: Math.round((CU.val['l_' + i] - L0) * 100) / 100, pH: q.pH, i }); });
    return out.sort((a, b) => a.V - b.V);
}
function saltoMax(f) {
    let s = null;
    for (let i = 1; i < f.length; i++) { const dV = f[i].V - f[i - 1].V; if (dV <= 0) continue; const k = (f[i].pH - f[i - 1].pH) / dV; if (!s || k > s.k) s = { a: f[i - 1], b: f[i], k }; }
    return s;
}
function phEnCurva(f, V) {
    for (let i = 1; i < f.length; i++) if (f[i].V >= V) { const a = f[i - 1], b = f[i], t = b.V > a.V ? (V - a.V) / (b.V - a.V) : 0; return a.pH + (b.pH - a.pH) * t; }
    return f.length ? f[f.length - 1].pH : 7;
}
function comprobarLecturaPH(i) {
    const id = 'l_' + i, texto = (CU.txt[id] || '').trim(), T = (s, v) => i18n.t(s, v);
    if (pintando || !texto || CU.ok[id]) return;
    const e = leerNumero(texto), q = E.registros[i];
    if (!e) CU.tec = { tipo: 'revisa', msg: T('Escribe solo el número, por ejemplo {ej}. La unidad ya está escrita.', { ej: n2(1.4) }) };
    else {
        const pega = revisarLectura(e.x, e.dec, q.lect, false);
        if (pega) CU.tec = { tipo: 'revisa', msg: pega };
        else {
            CU.ok[id] = true; CU.val[id] = e.x;
            const f = filasPH(), n = f.length, ult = f[n - 1];
            let msg = T('Punto {n}: {v} mL, pH {p}.', { n, v: n2(ult.V), p: n2(ult.pH) });
            if (!q.cal) msg += ' ' + T('Ojo: el pH-metro no está calibrado; sus lecturas salen unas décimas altas.');
            if (n > 1) { const a = f[n - 2]; if (ult.pH - a.pH > 1.2 && ult.V - a.V > 0.3) msg += ' ' + T('El pH ha saltado {d} unidades de golpe: estás en el salto. Desde aquí, de 0,10 en 0,10 mL.', { d: n1(ult.pH - a.pH) }); }
            CU.tec = { tipo: 'bien', msg };
        }
    }
    renderGuion(); renderCuaderno(true);
    if (CU.tec) anunciar((CU.tec.tipo === 'bien' ? '' : T('Revisa:') + ' ') + CU.tec.msg);
}

// ── Preguntas de conclusión ────────────────────────────────
function opcionesPasado() {
    const T = (s, v) => i18n.t(s, v), par = parConcordante(), Vm = (CU.val['g_' + par.a] + CU.val['g_' + par.b]) / 2;
    const Vt = V_PIPETA + 25 + Vm, dv = Math.pow(10, 8.2 - 14) * Vt / C_NAOH;
    const datos = T('De pH 7 a pH 8,2 bastan {v} mL de NaOH: la centésima parte de una gota.', { v: i18n.num(dv, 4) });
    return [
        { txt: T('No: el rosa aparece justo al neutralizar, a pH 7.'), exp: T('La fenolftaleína no cambia a pH 7, sino a partir de 8,2. Así que sí te pasas, aunque muy poco.') + ' ' + datos },
        { txt: T('Sí, por una fracción de gota: con un ácido fuerte el salto es tan brusco que no se nota.'), ok: true, exp: datos + ' ' + T('El punto final (cambio de color) no es el de equivalencia, pero con un ácido fuerte está tan cerca que el error es menor que lo que aprecia la bureta.') },
        { txt: T('Sí, bastante: habría que restar casi 1 mL.'), exp: datos + ' ' + T('Cerca de la equivalencia, una sola gota cambia el pH en varias unidades.') },
    ];
}
function opcionesAgua() {
    const T = (s, v) => i18n.t(s, v), par = parConcordante(), Vm = (CU.val['g_' + par.a] + CU.val['g_' + par.b]) / 2;
    const datos = T('El agua no trae ácido ni base: los moles de ácido del matraz son los mismos, y la base que hace falta para gastarlos también. Habrías gastado {v} mL.', { v: n2(Vm) });
    return [
        { txt: T('El doble: hay el doble de líquido.'), exp: datos },
        { txt: T('La mitad: el ácido está más diluido.'), exp: T('Más diluido sí, pero en más volumen: los moles no cambian.') + ' ' + datos },
        { txt: T('Lo mismo: el agua no cambia los moles de ácido.'), ok: true, exp: datos + ' ' + T('Por eso el agua del matraz no se mide con precisión: «unos 25 mL» basta.') },
    ];
}
function opcionesIndicador() {
    const T = (s, v) => i18n.t(s, v), ph = CU.val.pheq;
    const datos = T('En tu curva, la equivalencia está a pH {p}.', { p: n1(ph) });
    return [
        { txt: T('Cualquiera vale: todos cambian en la neutralización.'), exp: datos + ' ' + T('El naranja de metilo cambia entre 3,1 y 4,4: se pondría amarillo mucho antes del final.') },
        { txt: T('La fenolftaleína cambia entre 8,2 y 10, dentro del salto; el naranja de metilo, entre 3,1 y 4,4, mucho antes.'), ok: true, exp: datos + ' ' + T('El indicador tiene que cambiar dentro del salto de pH. Con un ácido débil la equivalencia es básica: la fenolftaleína acierta y el naranja de metilo no.') },
        { txt: T('El naranja de metilo es mejor: la disolución es ácida al final.'), exp: datos + ' ' + T('Al final queda acetato de sodio, que es básico: por eso el pH de la equivalencia pasa de 7.') },
    ];
}
function elegirRespuesta(cual, k) {
    if (CU.respOk[cual]) return;
    CU.resp[cual] = k;
    const o = ({ pasado: opcionesPasado, agua: opcionesAgua, indicador: opcionesIndicador })[cual]()[k];
    if (o.ok) CU.respOk[cual] = true;
    CU.tec = null;
    renderGuion(); renderCuaderno(true);
    anunciar(o.exp);
}

// ── Lo que diría el técnico al final ───────────────────────
function informe() {
    const T = (s, v) => i18n.t(s, v), p = E.prob, out = [];
    if (phmetro()) {
        const real = p.c * p.dilucion * M_ACETICO / 10, veq = V_EQ(p);
        out.push(T('El técnico preparó el vinagre con {a} g/100 mL; tú has medido {b}: un {p} % de diferencia.', { a: n2(real), b: n2(CU.val.acidez), p: n1(Math.abs(CU.val.acidez - real) / real * 100) }));
        out.push(T('La equivalencia de verdad estaba a {v} mL; la tuya, a {w} mL. Cuantos más puntos haya en el salto, mejor se ve su centro.', { v: n2(veq), w: n2(CU.val.veq) }));
        return out;
    }
    const par = parConcordante(), d = par.d, Vm = (CU.val['g_' + par.a] + CU.val['g_' + par.b]) / 2;
    out.push(T('Tus dos volúmenes se llevan {d} mL, un {p} % de la media. La bureta aprecia 0,05 mL y la pipeta, 0,02 mL: tu resultado se fía hasta la tercera cifra.', { d: n2(d), p: n1(d / Vm * 100) }));
    out.push(T('El técnico preparó el ácido a {c} mol/L. Tú tienes {t}: un {p} % de diferencia.', { c: n4(p.c), t: n4(CU.val.c), p: n1(Math.abs(CU.val.c - p.c) / p.c * 100) }));
    return out;
}

// ── Cuaderno ───────────────────────────────────────────────
function abierto(id, paso) {
    if (CU.ok[id]) return false;
    if (id === 'va') return paso === 3;
    if (id === 'cb') return paso === 3 && !!CU.ok.va;
    const m = /^([ifg])_(\w+)$/.exec(id);
    if (m) {
        const r = m[2], k = m[1], actual = CU.filas.find(q => !filaHecha(q));
        if (r !== actual || paso !== (r === 't' ? 5 : r === 'f1' ? 6 : 7)) return false;
        return k === 'i' ? true : k === 'f' ? !!CU.ok['i_' + r] : !!CU.ok['f_' + r];
    }
    if (/^l_\d+$/.test(id)) return paso >= 5;
    if (id === 'c') return paso === 8;
    if (id === 'veq') return paso === 7;
    if (id === 'pheq') return paso === 7 && !!CU.ok.veq;
    if (id === 'cd') return paso === 8;
    if (id === 'acidez') return paso === 8 && !!CU.ok.cd;
    return false;
}
function renderCuaderno(mantenerFoco) {
    if (E.nivel !== 'guiada' || pintando) return;
    pintando = true;
    try { pintarCuaderno(mantenerFoco); } finally { pintando = false; }
}
function pintarCuaderno(mantenerFoco) {
    const cuerpo = document.getElementById('cuaderno-cuerpo'), pie = document.getElementById('cuaderno-pie');
    const activo = document.activeElement, idFoco = activo && cuerpo.contains(activo) ? activo.id : null;
    const paso = pasoActual(), T = (s, v) => i18n.t(s, v), p = E.prob;
    let primera = true;
    const caja = (id, rot, clase) => {
        const ok = !!CU.ok[id], ab = abierto(id, paso), act = ab && primera;
        if (ab) primera = false;
        return `<input id="dato-${id}" class="caja${clase ? ' ' + clase : ''}${ok ? ' hecha' : act ? ' activa' : ''}" type="text" inputmode="decimal" autocomplete="off" aria-label="${esc(rot && rot.ya ? rot.ya : T(rot))}" value="${esc(CU.txt[id] || '')}" ${ok ? 'readonly' : ab ? '' : 'disabled'}>`;
    };
    const cajaUni = (id, rot) => {
        const ok = !!CU.ok[id], ab = abierto(id, paso);
        return `<input id="uni-${id}" class="caja uni${ok ? ' hecha' : ''}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T(rot))}: ${T('unidad')}" placeholder="${ab ? esc(T('unidad')) : ''}" value="${esc(CU.uni[id] || '')}" ${ok ? 'readonly' : ab ? '' : 'disabled'}>`;
    };
    const tecHtml = () => CU.tec ? `<p class="tecnico${CU.tec.tipo === 'revisa' ? ' revisa' : ''}" id="tecnico">${CU.tec.tipo === 'revisa' ? '<span class="sr-only">' + T('Revisa:') + ' </span>' : ''}${esc(CU.tec.msg)}</p>` : '';
    const pista = t => `<p class="tecnico pista" id="tecnico">${esc(t)}</p>`;
    const fila = (id, titulo, sub, unidadFija) => `<tr${abierto(id, paso) ? ' class="act"' : ''}><th scope="row">${T(titulo)}<small>${T(sub)}</small></th><td>${caja(id, titulo)}<span class="u">${unidadFija}</span></td></tr>`;
    let html = '';

    if (!phmetro()) {
        // datos de partida
        html += `<table class="t3 val"><tbody>${fila('va', 'Ácido en el matraz', 'pipeta aforada', 'mL')}${fila('cb', 'Concentración del NaOH', 'etiqueta de la botella', 'mol/L')}</tbody></table>`;
        // valoraciones
        html += `<table class="t3 val tit"><thead><tr><th scope="col">${T('Valoración')}</th><th scope="col">${T('Lectura inicial')}</th><th scope="col">${T('Lectura final')}</th><th scope="col">${T('NaOH gastado')}</th></tr><tr class="uds"><th></th><th>mL</th><th>mL</th><th>mL</th></tr></thead><tbody>`;
        CU.filas.forEach(r => {
            const act = ['i', 'f', 'g'].some(k => abierto(k + '_' + r, paso)), cl = [act ? 'act' : '', r === 't' ? 'aprox' : '', CU.invalida[r] ? 'pasada' : ''].filter(Boolean).join(' ');
            html += `<tr${cl ? ` class="${cl}"` : ''}><th scope="row">${T(ORD[r])}${CU.invalida[r] ? `<small>${T('pasada')}</small>` : ''}</th><td>${caja('i_' + r, { ya: T('{o}: lectura inicial en mL', { o: T(ORD[r]) }) })}</td><td>${caja('f_' + r, { ya: T('{o}: lectura final en mL', { o: T(ORD[r]) }) })}</td><td>${caja('g_' + r, { ya: T('{o}: NaOH gastado en mL', { o: T(ORD[r]) }) })}</td></tr>`;
        });
        html += '</tbody></table>';
        if (paso <= 7) {
            if (CU.tec) html += tecHtml();
            else if (paso === 1) html += pista(T('Toca la botella de NaOH: con el vaso de residuos debajo, enjuagas la bureta. Cada paso del guion te dice qué tocar; el halo azul marca el objeto.'));
            else if (paso === 2 && E.bur.lleno && E.bur.burbuja && !E.bur.embudo) html += pista(T('Mira la punta con la lupa (botón «Llave»): ¿ves aire bajo la llave? Arrastra la llave a la derecha del todo un momento.'));
            else if (paso === 3 && !E.vasos.muestra.acido) html += pista(T('Toca la pipeta: mide 10,00 mL del frasco del problema y los vierte en el matraz.'));
            else if (paso === 5 && !CU.ok.i_t) html += pista(T('Lee la bureta en la vista ampliada ×10: el menisco es la media luna oscura; se lee su borde de abajo. El número de cada mL está encima de su raya.'));
        }
        if (paso >= 8) {
            const par = parConcordante(), Vm = (CU.val['g_' + par.a] + CU.val['g_' + par.b]) / 2;
            html += `<table class="t3 val res"><tbody><tr><th scope="row">${T('NaOH gastado (media)')}<small>(${n2(CU.val['g_' + par.a])} + ${n2(CU.val['g_' + par.b])}) / 2</small></th><td><span class="auto">${n2(Vm)}</span><span class="u">mL</span></td></tr>`
                + `<tr${abierto('c', paso) ? ' class="act"' : ''}><th scope="row">${T('Concentración del ácido')}<small>${ACIDOS[p.acido].formula}</small></th><td>${caja('c', 'Concentración del ácido: valor')}${cajaUni('c', 'Concentración del ácido')}</td></tr></tbody></table>`;
            html += tecHtml();
            if (CU.ok.c) {
                html += pregunta('pasado', T('La fenolftaleína cambia a pH 8,2. ¿Te has pasado del punto de equivalencia?'), opcionesPasado());
                if (CU.respOk.pasado) html += pregunta('agua', T('Si hubieras echado 50 mL de agua en lugar de 25, ¿cuánto NaOH habrías gastado?'), opcionesAgua());
            }
        }
    } else {
        html += `<table class="t3 val"><tbody>${fila('va', 'Vinagre diluido en el vaso', 'pipeta aforada', 'mL')}</tbody></table>`;
        if (paso >= 5 || E.registros.length) {
            html += `<table class="t3 val tit ph"><thead><tr><th scope="col">${T('Punto')}</th><th scope="col">${T('Lectura')}</th><th scope="col">${T('NaOH añadido')}</th><th scope="col">pH</th></tr><tr class="uds"><th></th><th>mL</th><th>mL</th><th></th></tr></thead><tbody>`;
            const L0 = lectura0();
            E.registros.forEach((q, i) => {
                const ok = CU.ok['l_' + i], add = ok && L0 != null ? n2(CU.val['l_' + i] - L0) : '';
                html += `<tr${abierto('l_' + i, paso) && !ok ? ' class="act"' : ''}><th scope="row">${i + 1}</th><td>${caja('l_' + i, { ya: T('Punto {n}: lectura de la bureta en mL', { n: i + 1 }) })}</td><td><span class="auto">${add}</span></td><td><span class="auto">${n2(q.pH)}</span></td></tr>`;
            });
            if (!E.registros.length) html += `<tr><td colspan="4" class="vacio">${T('Pulsa ANOTAR en el pH-metro para el primer punto (sin NaOH).')}</td></tr>`;
            html += '</tbody></table>';
        }
        if (paso >= 5 && filasPH().length >= 2) html += `<div class="mini"><div class="mini-cab"><span>${T('pH frente al NaOH añadido (mL)')}</span><button type="button" class="bot${paso === 7 ? ' bot-lleno' : ''}" id="btn-grafica">⤢ ${T(paso === 7 ? 'Abrir la gráfica' : 'Ampliar')}</button></div><svg id="mini-svg" viewBox="0 0 360 130" role="img"></svg></div>`;
        if (paso <= 6) {
            if (CU.tec) html += tecHtml();
            else if (paso === 1 && !E.bur.enjuagada) html += pista(T('Toca la botella de NaOH: con el vaso de residuos debajo, enjuagas la bureta. Luego otra vez para llenarla, quita el embudo y purga la punta abriendo la llave del todo un momento.'));
            else if (paso === 3 && !E.vasos.muestra.acido) html += pista(T('Toca la pipeta: mide 10,00 mL del vinagre diluido y los vierte en el vaso. Después, el frasco lavador.'));
        }
        if (paso >= 7) {
            html += `<table class="t3 val res"><tbody>`
                + `<tr${abierto('veq', paso) ? ' class="act"' : ''}><th scope="row">${T('Punto de equivalencia')}<small>${T('centro del salto')}</small></th><td>${caja('veq', 'Volumen en la equivalencia, en mL')}<span class="u">mL</span></td></tr>`
                + `<tr${abierto('pheq', paso) ? ' class="act"' : ''}><th scope="row">${T('pH en la equivalencia')}</th><td>${caja('pheq', 'pH en la equivalencia')}<span class="u"></span></td></tr>`;
            if (paso >= 8) html += `<tr${abierto('cd', paso) ? ' class="act"' : ''}><th scope="row">${T('Vinagre diluido')}<small>0,1000 · ${CU.ok.veq ? n2(CU.val.veq) : 'V'} / 10,00</small></th><td>${caja('cd', 'Concentración del vinagre diluido: valor')}${cajaUni('cd', 'Concentración del vinagre diluido')}</td></tr>`
                + `<tr${abierto('acidez', paso) ? ' class="act"' : ''}><th scope="row">${T('Acidez del vinagre')}<small>· 10 ${T('(dilución)')} · 60,05 g/mol</small></th><td>${caja('acidez', 'Acidez del vinagre: valor')}${cajaUni('acidez', 'Acidez del vinagre')}</td></tr>`;
            html += '</tbody></table>';
            html += tecHtml();
            if (CU.ok.acidez) html += pregunta('indicador', T('¿Por qué aquí vale la fenolftaleína y no el naranja de metilo?'), opcionesIndicador());
        }
    }
    if (paso >= 9) {
        html += `<div class="fia"><b>${T('¿Cuánto te fías?')}</b> ${informe().map(esc).join(' ')}</div>`;
        html += `<div class="otro"><p class="nota">${T(phmetro() ? 'Práctica terminada. Reto: en la gráfica, compara tu curva con la de un ácido fuerte de la misma concentración.' : 'Práctica terminada. Prueba con otro problema.')}</p></div>`;
    }
    cuerpo.innerHTML = html;
    pie.innerHTML = `<span class="nota">${esc(ACIDOS[p.acido].reaccion)}</span><button type="button" class="bot" id="btn-csv">⤓ ${T('Exportar CSV')}</button>`;

    cuerpo.querySelectorAll('input.caja').forEach(inp => {
        const uni = inp.id.startsWith('uni-'), id = inp.id.slice(uni ? 4 : 5), conUni = !!document.getElementById('uni-' + id);
        inp.addEventListener('input', () => { if (uni) CU.uni[id] = inp.value; else CU.txt[id] = inp.value; });
        const probar = () => {
            if (pintando) return;
            if (!(CU.txt[id] || '').trim()) { if (uni) document.getElementById('dato-' + id).focus(); return; }
            if (conUni && !uni && !(CU.uni[id] || '').trim()) { const u = document.getElementById('uni-' + id); if (document.activeElement === inp) u.focus(); return; }
            if (/^l_/.test(id)) comprobarLecturaPH(+id.slice(2)); else comprobar(id);
        };
        inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); probar(); } });
        if (uni || !conUni) inp.addEventListener('change', probar);
    });
    cuerpo.querySelectorAll('[data-resp]').forEach(b => b.addEventListener('click', () => { const q = b.dataset.resp.split(':'); elegirRespuesta(q[0], +q[1]); }));
    const msv = document.getElementById('mini-svg');
    if (msv) { dibujarMini(msv); document.getElementById('btn-grafica').addEventListener('click', abrirGrafica); }
    document.getElementById('btn-csv').addEventListener('click', exportarCSV);

    // se ve lo último que hay que mirar, y el foco sigue en el cuaderno
    const ultimo = cuerpo.querySelector('.otro') || cuerpo.querySelector('.bloque:last-of-type .tecnico') || cuerpo.querySelector('#tecnico') || cuerpo.querySelector('.caja.activa');
    if (ultimo && ultimo.scrollIntoView && cuerpo.scrollHeight > cuerpo.clientHeight) ultimo.scrollIntoView({ block: 'nearest' });
    if (idFoco || mantenerFoco) {
        let destino = idFoco && document.getElementById(idFoco);
        if (!destino || destino.readOnly || destino.disabled) destino = cuerpo.querySelector('.caja.activa');
        if (destino && activo !== document.body) destino.focus({ preventScroll: true });
    }
}
function pregunta(cual, titulo, ops) {
    const r = CU.resp[cual];
    let h = `<div class="bloque"><h3>${titulo}</h3><div class="opciones" role="group" aria-label="${esc(titulo)}">` + ops.map((o, k) =>
        `<button type="button" class="opcion${r === k ? (o.ok ? ' acierto' : ' fallo') : ''}" data-resp="${cual}:${k}" ${CU.respOk[cual] ? 'disabled' : ''}>${esc(o.txt)}</button>`).join('') + '</div>';
    if (r != null) h += `<p class="tecnico${ops[r].ok ? '' : ' revisa'}">${esc(ops[r].exp)}</p>`;
    return h + '</div>';
}

// ── Gráfica pH–V ───────────────────────────────────────────
const GR = { w: 796, h: 446, x0: 64, x1: 776, y0: 396, y1: 20 };
function curvaHCl(c, Vw) {   // ácido fuerte de la misma concentración, para el reto
    const pts = [];
    for (let v = 0; v <= 20.001; v += 0.02) pts.push([v, phDe({ cl: c * V_PIPETA / 1000, ac: 0, s4: 0, na: C_NAOH * v / 1000 }, V_PIPETA + Vw + v)]);
    return pts;
}
function dibujarPH(s, R, grande) {
    K.vaciar ? K.vaciar(s) : vaciar(s);
    const el = K.el, f = filasPH(), vmax = Math.max(20, Math.ceil((f.length ? f[f.length - 1].V : 0) / 5) * 5);
    const X = v => R.x0 + (R.x1 - R.x0) * v / vmax, Yp = v => R.y0 - (R.y0 - R.y1) * v / 14;
    el('rect', { x: R.x0, y: R.y1, width: R.x1 - R.x0, height: R.y0 - R.y1, fill: '#fffdf8', stroke: '#b9a58f' }, s);
    if (grande) {
        for (let v = 0; v <= vmax; v += 1) el('line', { x1: X(v), y1: R.y1, x2: X(v), y2: R.y0, stroke: v % 5 ? '#efe2d3' : '#d3bca3', 'stroke-width': v % 5 ? .7 : 1 }, s);
        for (let v = 0; v <= 14; v += 1) el('line', { x1: R.x0, y1: Yp(v), x2: R.x1, y2: Yp(v), stroke: v % 2 ? '#efe2d3' : '#d3bca3', 'stroke-width': v % 2 ? .7 : 1 }, s);
    }
    const fs = grande ? 15 : 12;
    for (let v = 0; v <= vmax; v += 5) K.txt(s, X(v), R.y0 + fs + 4, String(v), { 'font-size': fs, 'text-anchor': 'middle', fill: '#14202b' });
    for (let v = 0; v <= 14; v += 2) K.txt(s, R.x0 - 6, Yp(v) + 5, String(v), { 'font-size': fs, 'text-anchor': 'end', fill: '#14202b' });
    // viraje de la fenolftaleína y pH 7
    el('rect', { x: R.x0, y: Yp(10), width: R.x1 - R.x0, height: Yp(8.2) - Yp(10), fill: '#e0428f', opacity: .12 }, s);
    if (grande) K.txt(s, R.x0 + 8, Yp(10) + 16, i18n.t('viraje de la fenolftaleína'), { 'font-size': 13, fill: '#a3185e', 'font-weight': 600 });
    el('line', { x1: R.x0, y1: Yp(7), x2: R.x1, y2: Yp(7), stroke: '#4a5863', 'stroke-dasharray': '4 4' }, s);
    if (grande) K.txt(s, R.x1 - 6, Yp(7) - 6, 'pH 7', { 'font-size': 13, fill: '#4a5863', 'text-anchor': 'end' });
    if (grande) {
        K.txt(s, (R.x0 + R.x1) / 2, R.h - 4, i18n.t('NaOH añadido (mL)'), { 'font-size': 15, 'text-anchor': 'middle', 'font-weight': 650, fill: '#14202b' });
        K.txt(s, 16, (R.y0 + R.y1) / 2, 'pH', { 'font-size': 15, 'text-anchor': 'middle', 'font-weight': 650, fill: '#14202b', transform: `rotate(-90 16 ${(R.y0 + R.y1) / 2})` });
    }
    if (CU.verHCl && grande) {
        const pts = curvaHCl(E.prob.c, 50);
        el('path', { d: pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Yp(q[1]).toFixed(1)).join(' '), fill: 'none', stroke: '#a3541a', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, s);
        K.txt(s, X(3), Yp(2.2), i18n.t('HCl de la misma concentración'), { 'font-size': 14, 'font-weight': 700, fill: '#a3541a' });
    }
    if (f.length > 1) el('path', { d: f.map((q, i) => (i ? 'L' : 'M') + X(q.V).toFixed(1) + ' ' + Yp(q.pH).toFixed(1)).join(' '), fill: 'none', stroke: '#005a80', 'stroke-width': grande ? 1.8 : 1.4 }, s);
    f.forEach(q => el('circle', { cx: X(q.V), cy: Yp(q.pH), r: grande ? 4 : 2.6, fill: '#14305c', stroke: '#fff', 'stroke-width': 1 }, s));
    if (CU.ok.veq && grande) {
        const ph = phEnCurva(f, CU.val.veq);
        el('line', { x1: X(CU.val.veq), y1: Yp(ph), x2: X(CU.val.veq), y2: R.y0, stroke: '#b3261e', 'stroke-dasharray': '3 3', 'stroke-width': 1.4 }, s);
        el('circle', { cx: X(CU.val.veq), cy: Yp(ph), r: 7, fill: 'none', stroke: '#b3261e', 'stroke-width': 2.2 }, s);
    }
    return { X, Yp, vmax };
}
function dibujarMini(s) { dibujarPH(s, { w: 360, h: 130, x0: 26, x1: 352, y0: 110, y1: 6 }, false); s.setAttribute('aria-label', i18n.t('Curva de pH con {n} puntos', { n: filasPH().length })); }
let grafG = null;
function abrirGrafica() {
    if (E.nivel !== 'guiada') return;
    E.bloqueado = true;
    document.getElementById('velo').hidden = false; document.getElementById('sobre').hidden = false;
    dibujarGrafica();
    document.getElementById('sobre-cerrar').focus();
}
function cerrarGrafica() {
    const s = document.getElementById('sobre'); if (!s || s.hidden) { E.bloqueado = false; return; }
    s.hidden = true; document.getElementById('velo').hidden = true; E.bloqueado = false; previo = performance.now();
    renderGuion(); renderCuaderno();
}
function dibujarGrafica() {
    const s = document.getElementById('graf');
    grafG = dibujarPH(s, GR, true);
    const c = CU.cursor;
    if (c != null) {
        const f = filasPH(), ph = phEnCurva(f, c), X = grafG.X, Yp = grafG.Yp;
        K.el('line', { x1: X(c), y1: GR.y1, x2: X(c), y2: GR.y0, stroke: '#005a80', 'stroke-width': 1.2 }, s);
        K.el('line', { x1: GR.x0, y1: Yp(ph), x2: GR.x1, y2: Yp(ph), stroke: '#005a80', 'stroke-width': 1, opacity: .5 }, s);
        const tx = Math.min(X(c) + 10, GR.x1 - 150);
        K.el('rect', { x: tx - 4, y: GR.y1 + 8, width: 150, height: 26, rx: 6, fill: '#fff', stroke: '#005a80' }, s);
        K.txt(s, tx + 4, GR.y1 + 26, `${n2(c)} mL · pH ${n2(ph)}`, { 'font-size': 15, 'font-weight': 700, fill: '#005a80' });
    }
    const fin = pasoActual() >= 9;
    const bot = document.getElementById('graf-hcl');
    bot.hidden = !fin; bot.textContent = i18n.t(CU.verHCl ? 'Quitar el HCl' : 'Comparar con HCl');
    document.getElementById('graf-texto').innerHTML = CU.verHCl
        ? i18n.t('Con un ácido fuerte de la misma concentración se gasta <b>lo mismo</b>: los moles de ácido son los mismos. Cambia la forma: empieza más abajo, no tiene la zona plana del acetato y la equivalencia está en pH 7.')
        : i18n.t('Pasa el ratón o el dedo por la gráfica para leer el volumen y el pH. El punto de equivalencia es el centro del salto.');
}
function prepararGrafica() {
    const s = document.getElementById('graf');
    const mover = e => {
        if (!grafG) return;
        const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * GR.w;
        const v = (x - GR.x0) / (GR.x1 - GR.x0) * grafG.vmax;
        CU.cursor = v >= 0 && v <= grafG.vmax ? Math.round(v * 100) / 100 : null; dibujarGrafica();
    };
    s.addEventListener('pointermove', mover);
    s.addEventListener('pointerdown', mover);
    s.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    s.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        CU.cursor = clamp((CU.cursor == null ? 10 : CU.cursor) + d * (e.shiftKey ? 1 : 0.05), 0, grafG ? grafG.vmax : 20); dibujarGrafica(); e.preventDefault();
    });
    document.getElementById('sobre-cerrar').addEventListener('click', cerrarGrafica);
    document.getElementById('velo').addEventListener('click', cerrarGrafica);
    document.getElementById('graf-hcl').addEventListener('click', () => { CU.verHCl = !CU.verHCl; dibujarGrafica(); });
}

// ── CSV para corregir ──────────────────────────────────────
function exportarCSV() {
    const sep = i18n.lang === 'en' ? ',' : ';', T = s => i18n.t(s);
    const filas = [[T('Problema'), E.prob.id, T('Curso'), E.curso === 'bach' ? T('Bachillerato') : 'ESO'], []];
    if (phmetro()) {
        filas.push([T('Lectura') + ' (mL)', T('NaOH añadido') + ' (mL)', 'pH']);
        const L0 = lectura0() || 0;
        E.registros.forEach((q, i) => { if (CU.ok['l_' + i]) filas.push([n2(CU.val['l_' + i]), n2(CU.val['l_' + i] - L0), n2(q.pH)]); });
        filas.push([]);
        if (CU.ok.veq) filas.push([T('Punto de equivalencia') + ' (mL)', n2(CU.val.veq)]);
        if (CU.ok.pheq) filas.push([T('pH en la equivalencia'), String(CU.txt.pheq)]);
        if (CU.ok.cd) filas.push([T('Vinagre diluido') + ' (mol/L)', String(CU.txt.cd)]);
        if (CU.ok.acidez) filas.push([T('Acidez del vinagre') + ' (g/100 mL)', String(CU.txt.acidez)]);
    } else {
        filas.push([T('Valoración'), T('Lectura inicial') + ' (mL)', T('Lectura final') + ' (mL)', T('NaOH gastado') + ' (mL)']);
        CU.filas.forEach(r => { if (CU.ok['i_' + r]) filas.push([T(ORD[r]) + (CU.invalida[r] ? ' (' + T('pasada') + ')' : ''), CU.ok['i_' + r] ? n2(CU.val['i_' + r]) : '', CU.ok['f_' + r] ? n2(CU.val['f_' + r]) : '', CU.ok['g_' + r] ? n2(CU.val['g_' + r]) : '']); });
        filas.push([]);
        if (CU.ok.c) filas.push([T('Concentración del ácido') + ' (mol/L)', String(CU.txt.c)]);
    }
    const texto = '﻿' + filas.map(f => f.map(c => `"${String(c).replace(/"/g, '""')}"`).join(sep)).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], { type: 'text/csv;charset=utf-8' }));
    a.download = `valoracion-${E.prob.id}-${E.curso}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function prepararCuaderno() {
    document.getElementById('guion-cab').addEventListener('click', () => { CU.guionAbierto = !CU.guionAbierto; renderGuion(); });
    prepararGrafica();
}

// Objeto del banco que toca manejar en el paso guiado (para el halo azul)
function objetoDelPaso() {
    if (!guiada() || arrastre || E.anim) return '';
    const paso = pasoActual(), b = E.bur, m = E.vasos.muestra, r = E.vasos.residuos;
    if (paso === 1 || (paso === 2 && !b.lleno) || (phmetro() && paso === 1 && !b.lleno)) return r.donde !== 'bajo' ? 'residuos' : 'botella';
    if ((paso === 2 || (phmetro() && paso === 1)) && b.embudo) return 'embudo';
    if ((paso === 2 || (phmetro() && paso === 1)) && b.burbuja) return 'llave';
    if (phmetro() && paso === 2) return 'cal';
    if (paso === 3 && !m.acido) return m.donde === 'bajo' && !phmetro() ? 'residuos' : 'pipeta';
    if (phmetro() && paso === 3 && m.V < 45) return 'lavador';
    if (!phmetro() && paso === 4) return m.V < 28 ? 'lavador' : !m.gotas ? 'gotero' : '';
    if (phmetro() && paso === 4) return m.donde !== 'bajo' ? 'muestra' : !m.gotas ? 'gotero' : !E.agitador ? 'agitador' : '';
    if (!phmetro() && paso >= 5 && paso <= 7) {
        if (m.usado && m.donde === 'banco') return 'muestra';
        if (m.usado && m.donde === 'bajo' && filaHecha(CU.filas.find(q => CU.fila[q] && CU.fila[q].m === m) || 'x')) return 'residuos';
        if (!m.acido) return m.donde === 'bajo' ? 'residuos' : 'pipeta';
        if (m.V < 28) return 'lavador';
        if (!m.gotas) return 'gotero';
        if (m.donde !== 'bajo') return 'muestra';
    }
    if (phmetro() && paso >= 5 && paso <= 6 && b.llave === 0 && E.ph.estable && (!E.registros.length || Math.abs(E.registros[E.registros.length - 1].lect - b.V) > .005)) return 'anotar';
    return '';
}
function posPulso(q) {
    if (!q) return null;
    const pv = n => posVaso(n);
    if (q === 'botella') return { x: 50, y: Y - 100, r: 52 };
    if (q === 'embudo') return { x: XB, y: yTip() + (K.BURETA.top - 50) * S, r: 26 };
    if (q === 'llave') return { x: XB, y: yLlave(), r: 26 };
    if (q === 'pipeta') { const r = PIP_REPOSO(); return { x: r.x + 160, y: r.y, r: 40 }; }
    if (q === 'lavador') return { x: 238, y: Y - 72, r: 40 };
    if (q === 'gotero') return { x: 185, y: Y - 52, r: 32 };
    if (q === 'agitador') return { x: XB + (-160 + 62) * S, y: YB + (-60 + 4) * S, r: 20 };
    if (q === 'cal' || q === 'anotar') { const i = q === 'cal' ? 0 : 1; return { x: PH_X + (200 - 54) * S, y: Y - 160 * S + (26 + 15 + i * 40) * S, r: 22 }; }
    if (q === 'muestra' || q === 'residuos') { const p = pv(q); return { x: p.x, y: (p.y + p.boca) / 2, r: 40 }; }
    return null;
}
