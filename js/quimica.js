'use strict';
// ============================================================
//  Valoración ácido-base · química y problemas
//  El pH sale del balance de cargas resuelto por bisección:
//  [Na⁺] + [H⁺] = [OH⁻] + [Cl⁻] + [CH₃COO⁻] + [HSO₄⁻] + 2·[SO₄²⁻].
//  El ácido sulfúrico pierde el primer protón entero y el segundo
//  con Ka2 = 1,2·10⁻²; el acético, con Ka = 1,75·10⁻⁵.
// ============================================================

const KW = 1e-14, KA_AC = 1.75e-5, KA2_S = 1.2e-2;
const C_NAOH = 0.1000;          // mol/L, la de la etiqueta
const V_GOTA = 0.05;            // mL, una gota de la bureta
const M_ACETICO = 60.05;        // g/mol

// m: moles de cada especie { cl, ac, s4, na } en un volumen V (mL)
function phDe(m, V) {
    const L = V / 1000;
    if (L <= 0) return 7;
    const na = m.na / L, cl = m.cl / L, ac = m.ac / L, s4 = m.s4 / L;
    let lo = -14.5, hi = 1;
    for (let i = 0; i < 60; i++) {
        const x = (lo + hi) / 2, H = Math.pow(10, x);
        const f = na + H - KW / H - cl - ac * KA_AC / (KA_AC + H) - s4 * (H + 2 * KA2_S) / (H + KA2_S);
        if (f > 0) hi = x; else lo = x;
    }
    return -(lo + hi) / 2;
}
// Moles de H⁺ que puede ceder el ácido de una muestra
const protones = m => m.cl + m.ac + 2 * m.s4;

// ── Problemas ──────────────────────────────────────────────
// acido: 'HCl' | 'HAc' | 'H2SO4'; c en mol/L; Va (mL) con la pipeta; montaje 'matraz' o 'phmetro'
const ACIDOS = {
    HCl: { formula: 'HCl', nombre: 'ácido clorhídrico', h: 1, reaccion: 'HCl + NaOH → NaCl + H₂O' },
    HAc: { formula: 'CH₃COOH', nombre: 'ácido acético', h: 1, reaccion: 'CH₃COOH + NaOH → CH₃COONa + H₂O' },
    H2SO4: { formula: 'H₂SO₄', nombre: 'ácido sulfúrico', h: 2, reaccion: 'H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O' },
};
const PROBLEMAS_GUIADA = [
    { id: 'A', curso: 'eso', acido: 'HCl', c: 0.1075, montaje: 'matraz', titulo: 'Problema', letra: 'A' },
    { id: 'B', curso: 'bach', acido: 'HAc', c: 0.1023, montaje: 'phmetro', titulo: 'Vinagre 1:10', letra: 'B', dilucion: 10, etiqueta: 6.0 },
    { id: 'C', curso: 'bach', acido: 'H2SO4', c: 0.0516, montaje: 'matraz', titulo: 'H₂SO₄', letra: 'C' },
];
// Nivel libre: 30 frascos numerados, uno por alumno. Clave: c en mol/L.
const PROBLEMAS_LIBRE = (() => {
    const tipos = ['HCl', 'HAc', 'H2SO4'], lista = [];
    let s = 7;
    const azar = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 1; i <= 30; i++) {
        const acido = tipos[(i - 1) % 3];
        const c = acido === 'H2SO4' ? 0.030 + 0.040 * azar() : 0.060 + 0.080 * azar();
        lista.push({ id: String(i), libre: true, acido, c: Math.round(c * 10000) / 10000, titulo: ACIDOS[acido].formula, letra: 'n.º ' + i });
    }
    return lista;
})();
const V_PIPETA = 10.00;         // mL, pipeta aforada de 10 mL clase A
const V_EQ = p => protones(muestraPipeteada(p)) / C_NAOH * 1000;
function muestraPipeteada(p) {
    const n = p.c * V_PIPETA / 1000;
    return { cl: p.acido === 'HCl' ? n : 0, ac: p.acido === 'HAc' ? n : 0, s4: p.acido === 'H2SO4' ? n : 0 };
}

// Color de la fenolftaleína: fracción en forma rosa (pKa aparente 9,3) por la intensidad que dan las gotas
function colorFenol(pH, gotas, V) {
    if (!gotas || pH < 7.6) return { r: 214, g: 44, b: 138, a: 0 };
    const f = 1 / (1 + Math.pow(10, 9.3 - pH)), k = Math.min(1, gotas / 3) * Math.max(.6, Math.min(1.3, 45 / Math.max(V, 1)));
    return { r: 222 - 16 * f, g: 74 - 40 * f, b: 158 - 26 * f, a: Math.min(.7, .66 * Math.pow(f, 1.6) * k) };
}
