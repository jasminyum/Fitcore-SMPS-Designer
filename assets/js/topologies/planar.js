// ================================================================
// PLANAR TRANSFORMER
// SPDX-License-Identifier: AGPL-3.0-only
// ================================================================

'use strict';

window._pageType = 'planar';

function planarT(key, fallback) {
    if (typeof window.getT === 'function') {
        const v = window.getT(key);
        if (v && v !== key) return v;
    }
    return fallback;
}

function planarDecimal(n, digits) {
    const s = Number(n).toFixed(digits);
    const lang = (document.documentElement.lang || 'en').slice(0, 2);
    return lang === 'en' ? s : s.replace('.', ',');
}

const MU0 = 4 * Math.PI * 1e-7;
const RHO_CU_20 = 1.724e-8;
const EPS0 = 8.854e-12;
const PCB_SLOT_TOL = 0.15;

// ----------------------------------------------------------------
// 1. HAZIR PLANAR NÜVE KATALOĞU (ELP, EQ, ER, RM/ILP)
// ----------------------------------------------------------------
const PLANAR_CORE_CATALOG = [
    { id: "ELP18_4_10", name: "ELP 18/4/10", mfg: "TDK", family: "ELP", centerShape: "rect", A: 18.0, C: 10.0, Dx: 4.0, Dy: 10.0, E: 14.0, B_set: 8.0, F_win: 4.0, Ae: 39.3, le: 24.3, Ve: 955, AL: 2670 },
    { id: "ELP22_6_16", name: "ELP 22/6/16", mfg: "TDK", family: "ELP", centerShape: "rect", A: 21.8, C: 15.8, Dx: 5.0, Dy: 15.8, E: 16.8, B_set: 11.4, F_win: 6.4, Ae: 78.3, le: 32.5, Ve: 2540, AL: 4600 },
    { id: "ELP32_6_20", name: "ELP 32/6/20", mfg: "TDK", family: "ELP", centerShape: "rect", A: 31.75, C: 20.35, Dx: 6.35, Dy: 20.35, E: 25.4, B_set: 12.7, F_win: 6.4, Ae: 130.0, le: 41.4, Ve: 5390, AL: 5700 },
    { id: "ELP38_8_25", name: "ELP 38/8/25", mfg: "TDK", family: "ELP", centerShape: "rect", A: 38.1, C: 25.4, Dx: 7.6, Dy: 25.4, E: 30.8, B_set: 16.5, F_win: 8.9, Ae: 194.0, le: 52.4, Ve: 10200, AL: 7400 },
    { id: "ELP43_10_28", name: "ELP 43/10/28", mfg: "TDK", family: "ELP", centerShape: "rect", A: 43.2, C: 27.9, Dx: 8.1, Dy: 27.9, E: 35.4, B_set: 19.0, F_win: 10.8, Ae: 225.0, le: 61.6, Ve: 13748, AL: 7500 },
    { id: "ELP64_10_50", name: "ELP 64/10/50", mfg: "TDK", family: "ELP", centerShape: "rect", A: 64.0, C: 50.8, Dx: 10.2, Dy: 50.8, E: 53.6, B_set: 20.4, F_win: 10.2, Ae: 519.0, le: 79.9, Ve: 41500, AL: 12500 },
    { id: "ER18_3_10", name: "ER 18/3/10", mfg: "TDK", family: "ER", centerShape: "round", A: 18.0, C: 9.7, Dx: 6.2, Dy: 6.2, E: 15.6, E_min: 13.5, B_set: 6.3, F_win: 3.1, Ae: 30.2, le: 22.1, Ve: 667, AL: 2300 },
    { id: "ER25_6_15", name: "ER 25/6/15", mfg: "TDK", family: "ER", centerShape: "round", A: 25.0, C: 14.8, Dx: 9.4, Dy: 9.4, E: 21.7, E_min: 18.3, B_set: 11.0, F_win: 6.2, Ae: 68.9, le: 34.0, Ve: 2343, AL: 4100 },
    { id: "ER32_5_21", name: "ER 32/5/21", mfg: "TDK", family: "ER", centerShape: "round", A: 32.0, C: 21.0, Dx: 11.2, Dy: 11.2, E: 29.7, E_min: 23.0, B_set: 10.2, F_win: 5.4, Ae: 100.5, le: 38.3, Ve: 3847, AL: 5000 },
    { id: "EQ20_6", name: "EQ 20/6.3/14", mfg: "TDK", family: "EQ", centerShape: "round", A: 20.0, C: 14.0, Dx: 8.8, Dy: 8.8, E: 18.0, E_min: 12.86, B_set: 12.6, F_win: 8.2, Ae: 59.0, le: 33.2, Ve: 1960, AL: 3200 },
    { id: "EQ25_LP", name: "EQ 25/5.6/18", mfg: "TDK", family: "EQ", centerShape: "round", A: 25.0, C: 18.0, Dx: 11.0, Dy: 11.0, E: 22.0, E_min: 14.5, B_set: 11.2, F_win: 6.4, Ae: 93.5, le: 32.95, Ve: 3082, AL: 4800 },
    { id: "EQ30_8", name: "EQ 30/8/20", mfg: "TDK", family: "EQ", centerShape: "round", A: 30.0, C: 20.0, Dx: 11.0, Dy: 11.0, E: 26.0, E_min: 19.45, B_set: 16.0, F_win: 10.6, Ae: 108.0, le: 46.0, Ve: 4970, AL: 4500 },
    { id: "RM10_ILP", name: "RM 10/ILP", mfg: "Ferroxcube", family: "RM", centerShape: "round", A: 24.7, C: 24.7, G: 28.5, W_open: 13.5, B_slot: 5.0, Dx: 10.9, Dy: 10.9, E: 21.2, E_min: 13.5, B_set: 10.5, F_win: 6.7, Ae: 99.1, le: 33.9, Ve: 3360, AL: 7580 },
    { id: "RM12_ILP", name: "RM 12/ILP", mfg: "Ferroxcube", family: "RM", centerShape: "round", A: 29.8, C: 29.8, G: 37.4, W_open: 16.1, B_slot: 5.0, Dx: 12.8, Dy: 12.8, E: 25.0, E_min: 16.1, B_set: 16.8, F_win: 9.0, Ae: 148.0, le: 42.0, Ve: 6200, AL: 6700 },
    { id: "CUSTOM", name: "Custom Planar Core", mfg: "Custom", family: "ELP", centerShape: "rect", A: 32.0, C: 16.2, Dx: 5.2, Dy: 16.2, E: 24.8, B_set: 12.0, F_win: 6.4, Ae: 84.2, le: 38.0, Ve: 3200, AL: 3800 }
];

const PLANAR_MATERIALS = {
    N87: { name: "N87 / 3C90", k: 0.169, alpha: 1.65, beta: 2.50, Bsat: 0.39, mu_r: 2200 },
    N97: { name: "N97 / PC95 / 3C95", k: 0.115, alpha: 1.66, beta: 2.52, Bsat: 0.41, mu_r: 2400 },
    N49: { name: "N49 / 3F36", k: 0.045, alpha: 1.78, beta: 2.65, Bsat: 0.38, mu_r: 1500 },
    PC200: { name: "PC200 / 3F46", k: 0.012, alpha: 1.92, beta: 2.70, Bsat: 0.34, mu_r: 800 }
};

const MOHAN_COEFFS = {
    square: { K1: 2.34, K2: 2.75, c1: 1.27, c2: 2.07, c3: 0.18, c4: 0.13, kp: 4.00 },
    stadium: { K1: 2.30, K2: 2.95, c1: 1.18, c2: 2.20, c3: 0.12, c4: 0.15, kp: 3.70 },
    hexagonal: { K1: 2.33, K2: 3.82, c1: 1.09, c2: 2.23, c3: 0.00, c4: 0.17, kp: 3.46 },
    octagonal: { K1: 2.25, K2: 3.55, c1: 1.07, c2: 2.29, c3: 0.00, c4: 0.19, kp: 3.31 },
    circular: { K1: null, K2: null, c1: 1.00, c2: 2.46, c3: 0.00, c4: 0.20, kp: Math.PI }
};

let lastPlanarState = null;
let chartTurns = null, chartFreq = null, chartInterleave = null;
let currentPlanarView = 'footprint';
let cachedVeOptEl = null, cachedNOutEl = null;

// Three.js nesneleri
let p3dScene = null, p3dCamera = null, p3dRenderer = null, p3dControls = null, p3dAnimId = null;
let p3dParts = { topCore: null, botCore: null, pcbGroup: null, coreMats: [] };

// ----------------------------------------------------------------
// 2. BAŞLATMA VE UI OLAYLARI
// ----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    cachedVeOptEl = document.getElementById('VeOpt');
    cachedNOutEl = document.getElementById('nOutput');
    ensureSecConnectionControl();
    populateCorePresets();
    installPlanarApiInterceptor();
    hesapla(false);
});

// HTML tarafında henüz #secConnectionMode eklenmemişse otomatik oluşturur
function ensureSecConnectionControl() {
    if (document.getElementById('secConnectionMode')) return;
    const interleaveEl = document.getElementById('interleavingMode');
    if (!interleaveEl || !interleaveEl.parentElement) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'col-6 col-md-3';
    wrapper.id = 'secConnectionBox';
    wrapper.innerHTML = `
        <label class="small text-info" data-i18n="planar_sec_conn">${planarT('planar_sec_conn', 'Secondary Connection')}</label>
        <select id="secConnectionMode" class="form-select form-select-sm bg-dark text-light border-info" onchange="hesapla()">
            <option value="series" selected data-i18n="planar_sec_series">${planarT('planar_sec_series', 'Series (Split Across Layers)')}</option>
            <option value="parallel" data-i18n="planar_sec_parallel">${planarT('planar_sec_parallel', 'Parallel (Common Bus Via ||)')}</option>
        </select>
    `;
    interleaveEl.parentElement.insertAdjacentElement('afterend', wrapper);
}

function populateCorePresets() {
    const sel = document.getElementById('planarCorePreset');
    if (!sel) return;
    sel.innerHTML = PLANAR_CORE_CATALOG.map((c, idx) => {
        const name = c.id === 'CUSTOM' ? planarT('planar_custom_core', c.name) : c.name;
        return `<option value="${c.id}" ${idx === 3 ? 'selected' : ''}>${name} (${c.mfg} - Ae:${c.Ae} mm²)</option>`;
    }).join('');
}

window.onCorePresetChange = function () {
    const id = document.getElementById('planarCorePreset').value;
    const customBox = document.getElementById('customCoreDimsBox');
    customBox.style.display = (id === 'CUSTOM') ? 'flex' : 'none';

    const preset = getSelectedCoreGeometry();
    if (preset && id !== 'CUSTOM') {
        const shapeSel = document.getElementById('spiralShape');
        if (preset.centerShape === 'round' && shapeSel.value === 'stadium') {
            shapeSel.value = 'circular';
        } else if (preset.centerShape === 'rect' && shapeSel.value === 'circular') {
            shapeSel.value = 'stadium';
        }
    }
    hesapla(false);
};

window.onPlanarModeChange = function () {
    const mode = document.getElementById('planarComponentMode').value;
    const isAir = (mode === 'air_spiral');
    const isInd = (mode === 'inductor_core');
    const isTrafo = (mode === 'transformer');

    document.getElementById('planarTopology').disabled = (isAir || isInd);
    document.getElementById('corePresetGroup').style.display = isAir ? 'none' : 'block';
    document.getElementById('airOuterBox').style.display = isAir ? 'block' : 'none';
    document.getElementById('gapInputBox').style.display = isAir ? 'none' : 'block';
    document.getElementById('manualN2Col').style.display = isTrafo ? 'block' : 'none';
    document.getElementById('rfTargetFreqBox').style.display = isAir ? 'block' : 'none';

    const secConnBox = document.getElementById('secConnectionBox');
    if (secConnBox) secConnBox.style.display = isTrafo ? 'block' : 'none';

    if (isAir) {
        document.getElementById('testOwnDesignCheck').checked = true;
        document.getElementById('manualWindingBox').style.display = 'flex';
        document.getElementById('spiralShape').value = 'square';
        document.getElementById('pcbLayers').value = '2';
        document.getElementById('copperOz').value = '1';
        document.getElementById('manual_N1').value = '5';
        document.getElementById('manual_W').value = '0.30';
        document.getElementById('traceSpacing').value = '0.20';
    } else if (isInd && parseFloat(document.getElementById('airGapMm').value) === 0) {
        document.getElementById('airGapMm').value = '0.35';
    } else if (isTrafo) {
        document.getElementById('airGapMm').value = '0.00';
    }
    hesapla(false);
};

window.toggleCustomDesign = function () {
    const checked = document.getElementById('testOwnDesignCheck').checked;
    document.getElementById('manualWindingBox').style.display = checked ? 'flex' : 'none';
    hesapla(false);
};

function getSelectedCoreGeometry() {
    const id = document.getElementById('planarCorePreset').value;
    const assembly = document.getElementById('coreAssemblyType').value;
    let base = PLANAR_CORE_CATALOG.find(c => c.id === id) || PLANAR_CORE_CATALOG[3];

    if (id === 'CUSTOM') {
        const A = parseFloat(document.getElementById('c_dimA').value) || 32;
        const C = parseFloat(document.getElementById('c_dimC').value) || 16.2;
        const Dx = parseFloat(document.getElementById('c_dimDx').value) || 5.2;
        const Dy = parseFloat(document.getElementById('c_dimDy').value) || 16.2;
        const E = parseFloat(document.getElementById('c_dimE').value) || 24.8;
        const Ae = parseFloat(document.getElementById('c_Ae').value) || (Dx * Dy);
        const AL = parseFloat(document.getElementById('c_AL').value) || 3800;
        const isRoundCustom = Math.abs(Dx - Dy) < 0.5 && Dy < C * 0.85;
        base = {
            id: "CUSTOM", name: "Custom Planar", mfg: "Custom", family: isRoundCustom ? "ER" : "ELP",
            centerShape: isRoundCustom ? "round" : "rect",
            A, C, Dx, Dy: isRoundCustom ? Dx : C, E,
            E_min: isRoundCustom ? Math.min(E, Math.max(Dx + 1.5, C * 0.82)) : E,
            B_set: 12.0, F_win: 6.4, Ae, le: 38.0, Ve: Ae * 38.0, AL
        };
    }

    const core = { ...base };
    if (assembly === 'EPLT') {
        core.F_win = base.F_win * 0.55;
        core.B_set = base.B_set * 0.72;
        core.le = base.le * 0.84;
        core.Ve = core.Ae * core.le;
    }
    core.assembly = assembly;
    return core;
}

// ----------------------------------------------------------------
// 3. KATMAN & SARIM PLANLAYICI (N1/N2 BİREBİR EŞİTLEME + PARALEL MOD)
// ----------------------------------------------------------------
function distributeSingleWindingTurns(N_eff, numLayers, preferredMode) {
    const L = Math.max(1, numLayers);
    const N = Math.max(1, Math.round(N_eff));

    // 1) Kullanıcı doğrudan Paralel seçtiyse: her katman tam N tur taşır, tüm L katman paralel bağlanır
    if (preferredMode === 'parallel') {
        return {
            turnsList: Array(L).fill(N),
            branchTurns: [N],
            connType: L > 1 ? 'parallel' : 'series',
            parallelBranches: L,
            seriesPerBranch: 1
        };
    }

    // 2) Seri mod: N >= L ise tam sayı Öklid bölüşümü (toplam === N, hiçbir yuvarlama farkı oluşmaz)
    if (N >= L) {
        const base = Math.floor(N / L);
        const rem = N % L;
        const branchTurns = Array.from({ length: L }, (_, i) => base + (i < rem ? 1 : 0));
        return {
            turnsList: branchTurns,
            branchTurns,
            connType: 'series',
            parallelBranches: 1,
            seriesPerBranch: L
        };
    }

    // 3) Seri modda L > N ise (katman sayısı toplam turdan fazlaysa):
    // L'yi bölen en büyük seri grup uzunluğu s <= N seçilir; par = L / s paralel kol oluşturulur.
    // Her paralel kolun seri tur toplamı kesin olarak N'e eşittir!
    let bestSeries = 1;
    for (let s = Math.min(L, N); s >= 1; s--) {
        if (L % s === 0) {
            bestSeries = s;
            break;
        }
    }
    const par = L / bestSeries;
    const base = Math.floor(N / bestSeries);
    const rem = N % bestSeries;
    const branchTurns = Array.from({ length: bestSeries }, (_, i) => base + (i < rem ? 1 : 0));
    const turnsList = [];
    for (let b = 0; b < par; b++) {
        turnsList.push(...branchTurns);
    }

    return {
        turnsList,
        branchTurns,
        connType: bestSeries === 1 ? 'parallel' : 'series_parallel',
        parallelBranches: par,
        seriesPerBranch: bestSeries
    };
}

function planPlanarWindings(compMode, pcbLayers, N1, N2, secConnMode) {
    if (compMode !== 'transformer') {
        const priPlan = distributeSingleWindingTurns(N1, pcbLayers, 'series');
        return {
            priLayers: pcbLayers,
            secLayers: 0,
            priPlan,
            secPlan: { turnsList: [], branchTurns: [], connType: 'none', parallelBranches: 1, seriesPerBranch: 0 }
        };
    }

    const halfL = Math.max(1, Math.floor(pcbLayers / 2));
    let priL, secL;

    if (secConnMode === 'parallel') {
        // Paralel sekonder: sekonder katmanların tamamı N2 tur taşır ve ortak bus via'da paralel birleşir
        secL = halfL;
        priL = pcbLayers - secL;
        // Primer katman sayısı N1'i aşıyor ve tam bölünmüyorsa fazla katmanı paralel sekondere aktar
        if (priL > N1 && (priL % N1 !== 0)) {
            priL = Math.max(1, Math.floor(priL / N1) * N1);
            secL = pcbLayers - priL;
        }
    } else {
        // Seri sekonder: pcbLayers <= N1 + N2 iken her iki sargı da %100 saf seri (katman başı >= 1 tam tur) olur
        if (pcbLayers <= N1 + N2) {
            secL = Math.min(halfL, N2);
            priL = pcbLayers - secL;
            if (priL > N1) {
                priL = N1;
                secL = pcbLayers - priL;
            }
        } else {
            // pcbLayers > N1 + N2 ise fazla katmanları tam paralel kollara ayır
            let bestPri = Math.min(pcbLayers - 1, Math.max(1, halfL >= N1 ? Math.floor(halfL / N1) * N1 : N1));
            let bestSec = pcbLayers - bestPri;
            if (bestSec % N2 !== 0) {
                for (let candSec = 1; candSec < pcbLayers; candSec++) {
                    const candPri = pcbLayers - candSec;
                    if ((candSec % N2 === 0) && (candPri <= N1 || candPri % N1 === 0)) {
                        bestSec = candSec;
                        bestPri = candPri;
                        break;
                    }
                }
            }
            priL = bestPri;
            secL = bestSec;
        }
    }

    const priPlan = distributeSingleWindingTurns(N1, priL, 'series');
    const secPlan = distributeSingleWindingTurns(N2, secL, secConnMode);

    return { priLayers: priL, secLayers: secL, priPlan, secPlan };
}

function buildRoleSequence(priL, secL, interleaving, compMode) {
    const total = priL + secL;
    if (compMode !== 'transformer' || secL <= 0) {
        return Array(total).fill('P');
    }
    if (interleaving === 'non_interleaved') {
        return [...Array(priL).fill('P'), ...Array(secL).fill('S')];
    }
    if (interleaving === 'sandwich') {
        const pTop = Math.ceil(priL / 2);
        const pBot = priL - pTop;
        return [...Array(pTop).fill('P'), ...Array(secL).fill('S'), ...Array(pBot).fill('P')];
    }
    // 'interleaved': simetrik maksimum P-S ardışıklığı
    if (priL === secL) {
        const out = [];
        for (let i = 0; i < priL; i++) out.push('P', 'S');
        return out;
    }
    const majChar = priL > secL ? 'P' : 'S';
    const minChar = priL > secL ? 'S' : 'P';
    const minN = Math.min(priL, secL);
    const minIndices = new Set();
    for (let k = 0; k < minN; k++) {
        let idx = Math.round(((k + 1) * (total + 1)) / (minN + 1)) - 1;
        idx = Math.max(0, Math.min(total - 1, idx));
        while (minIndices.has(idx)) {
            idx = (idx + 1) % total;
        }
        minIndices.add(idx);
    }
    return Array.from({ length: total }, (_, i) => (minIndices.has(i) ? minChar : majChar));
}

// Gerçek katman dizilimi üzerinden kümülatif MMF entegrasyonu ile kesin Dowell m_eff hesabı
function computeStackupDowellMeff(roles, priPlan, N1, secPlan, N2, compMode) {
    if (compMode !== 'transformer' || secPlan.turnsList.length === 0) {
        return { m_eff_pri: Math.max(1.0, priPlan.seriesPerBranch), m_eff_sec: 1.0, p_int: 1 };
    }

    let pIdx = 0, sIdx = 0;
    let M = 0;
    let priProxSum = 0, priCount = 0;
    let secProxSum = 0, secCount = 0;
    let interfacesPS = 0;

    for (let i = 0; i < roles.length; i++) {
        if (i > 0 && roles[i] !== roles[i - 1]) interfacesPS++;
        if (roles[i] === 'P') {
            const t = priPlan.turnsList[pIdx++] || 1;
            const dM = t / Math.max(1, N1 * priPlan.parallelBranches);
            const M_next = M + dM;
            const prox = Math.abs(dM) > 1e-9 ? Math.max(-1 / 3, (M * M_next) / (dM * dM)) : 0;
            priProxSum += prox;
            priCount++;
            M = M_next;
        } else {
            const t = secPlan.turnsList[sIdx++] || 1;
            const dM = -t / Math.max(1, N2 * secPlan.parallelBranches);
            const M_next = M + dM;
            const prox = Math.abs(dM) > 1e-9 ? Math.max(-1 / 3, (M * M_next) / (dM * dM)) : 0;
            secProxSum += prox;
            secCount++;
            M = M_next;
        }
    }

    const m_eff_pri = Math.sqrt(Math.max(1.0, 1.0 + 3.0 * (priProxSum / Math.max(1, priCount))));
    const m_eff_sec = Math.sqrt(Math.max(1.0, 1.0 + 3.0 * (secProxSum / Math.max(1, secCount))));
    return { m_eff_pri, m_eff_sec, p_int: Math.max(1, interfacesPS) };
}

// ----------------------------------------------------------------
// 4. MATEMATİK MOTORU (MOHAN ET AL. + DOWELL + PLANAR MAGNETICS)
// ----------------------------------------------------------------
function calcMohanSpiral(N, d_out_mm, W_mm, S_mm, shapeKey) {
    const coeffs = MOHAN_COEFFS[shapeKey] || MOHAN_COEFFS.square;
    const d_in_mm = d_out_mm - 2 * N * W_mm - 2 * Math.max(0, N - 1) * S_mm;

    if (d_in_mm <= 0.2) {
        return { valid: false, d_in_mm, d_avg_mm: 0, rho: 1, L_mw_uH: 0, L_cs_uH: 0, L_uH: 0, diffPct: 0, length_mm: 0 };
    }

    const d_avg_mm = 0.5 * (d_out_mm + d_in_mm);
    const rho = (d_out_mm - d_in_mm) / (d_out_mm + d_in_mm);
    const d_avg_m = d_avg_mm * 1e-3;

    const L_cs_H = (MU0 * N * N * d_avg_m * coeffs.c1 / 2) *
        (Math.log(coeffs.c2 / Math.max(rho, 1e-4)) + coeffs.c3 * rho + coeffs.c4 * rho * rho);
    const L_cs_uH = L_cs_H * 1e6;

    let L_mw_uH = L_cs_uH;
    if (coeffs.K1 !== null) {
        const L_mw_H = (coeffs.K1 * MU0 * N * N * d_avg_m) / (1 + coeffs.K2 * rho);
        L_mw_uH = L_mw_H * 1e6;
    }

    const L_uH = coeffs.K1 !== null ? L_mw_uH : L_cs_uH;
    const diffPct = L_cs_uH > 0 ? (Math.abs(L_mw_uH - L_cs_uH) / L_cs_uH) * 100 : 0;
    const length_mm = coeffs.kp * d_avg_mm * N;

    return { valid: true, d_in_mm, d_avg_mm, rho, L_mw_uH, L_cs_uH, L_uH, diffPct, length_mm };
}

function calcPlanarDowellFr(t_m, delta_m, eta_fill, m_eff) {
    const X = (t_m / Math.max(delta_m, 1e-7)) * Math.sqrt(Math.max(0.1, Math.min(1.0, eta_fill)));
    if (X < 0.05) return 1.0;
    if (X > 15) return X;

    const sinh2X = Math.sinh(2 * X), sin2X = Math.sin(2 * X);
    const cosh2X = Math.cosh(2 * X), cos2X = Math.cos(2 * X);
    const sinhX = Math.sinh(X), sinX = Math.sin(X);
    const coshX = Math.cosh(X), cosX = Math.cos(X);

    const M_term = (sinh2X + sin2X) / Math.max(1e-12, cosh2X - cos2X);
    const D_term = (sinhX - sinX) / Math.max(1e-12, coshX + cosX);

    const Fr = X * (M_term + ((2 * (m_eff * m_eff - 1)) / 3) * D_term);
    return Math.max(1.0, Fr);
}

window.hesapla = function (scrollToAlert = false) {
    const compMode = document.getElementById('planarComponentMode').value;
    const topo = document.getElementById('planarTopology').value;
    const vinMin = parseFloat(document.getElementById('vin_min').value) || 36;
    const vinNom = parseFloat(document.getElementById('vin_nom').value) || 48;
    const vinMax = parseFloat(document.getElementById('vin_max').value) || 60;
    const vout = parseFloat(document.getElementById('vout').value) || 12;
    const iout = parseFloat(document.getElementById('ilout').value) || 15;
    const f_khz = parseFloat(document.getElementById('f_khz').value) || 250;
    const D_max = Math.min(0.95, Math.max(0.05, parseFloat(document.getElementById('duty_max').value) || 0.48));
    const eff = Math.min(0.99, Math.max(0.50, (parseFloat(document.getElementById('verim').value) || 94) / 100));
    const T_c = parseFloat(document.getElementById('temp_c').value) || 85;

    const spiralShape = document.getElementById('spiralShape').value;
    const copperOz = parseFloat(document.getElementById('copperOz').value) || 2;
    const pcbLayers = parseInt(document.getElementById('pcbLayers').value) || 4;
    const interleaving = document.getElementById('interleavingMode').value;
    const secConnMode = document.getElementById('secConnectionMode')?.value || 'series';
    const S_mm = Math.max(0.08, parseFloat(document.getElementById('traceSpacing').value) || 0.25);
    const clearance_mm = Math.max(0.1, parseFloat(document.getElementById('coreClearance').value) || 0.45);
    const h_ins_mm = Math.max(0.05, parseFloat(document.getElementById('prepregThickness').value) || 0.20);
    const isManual = document.getElementById('testOwnDesignCheck').checked;

    const t_cu_um = copperOz * 35.0;
    const t_cu_m = t_cu_um * 1e-6;
    const rho_cu = RHO_CU_20 * (1 + 0.00393 * (T_c - 20));
    const Pout = vout * iout;
    const Pin = Pout / eff;
    const Iin_avg = Pin / Math.max(vinNom, 1);

    // ============================================================
    // A) HAVA NÜVELİ PCB SPİRAL İNDÜKTÖR / ANTEN MODU
    // ============================================================
    if (compMode === 'air_spiral') {
        const d_out_mm = parseFloat(document.getElementById('airDout').value) || 30.0;
        const N_turns = parseFloat(document.getElementById('manual_N1').value) || 5;
        const W_mm = parseFloat(document.getElementById('manual_W').value) || 0.30;
        const f_res_MHz = parseFloat(document.getElementById('targetResMhz').value) || (f_khz / 1000);
        const f_Hz = f_res_MHz * 1e6;

        const spiral = calcMohanSpiral(N_turns, d_out_mm, W_mm, S_mm, spiralShape);
        const delta_m = Math.sqrt(rho_cu / (Math.PI * f_Hz * MU0));
        const l_m = spiral.length_mm * 1e-3;
        const W_m = W_mm * 1e-3;

        const R_dc = spiral.valid ? (rho_cu * l_m) / (W_m * t_cu_m) : 0;
        const R_ac = spiral.valid ? (rho_cu * l_m) / (W_m * delta_m * (1 - Math.exp(-t_cu_m / delta_m))) : 0;
        const Q_est = (spiral.valid && R_ac > 0) ? (2 * Math.PI * f_Hz * (spiral.L_uH * 1e-6)) / R_ac : 0;
        const C_tune_pF = (spiral.valid && spiral.L_uH > 0)
            ? (1 / (Math.pow(2 * Math.PI * f_Hz, 2) * (spiral.L_uH * 1e-6))) * 1e12
            : 0;

        const maxTurnsFit = Math.max(1, Math.floor((d_out_mm / 2 - 0.5) / (W_mm + S_mm)));
        const d_in_safe = Math.max(1.2, spiral.valid ? spiral.d_in_mm : 2.0);

        lastPlanarState = {
            mode: 'air_spiral',
            spiralShape,
            interleaving: interleaving || 'single',
            secConnMode: 'none',
            totalPcbThick_mm: 1.6,
            d_out_mm,
            d_in_mm: spiral.d_in_mm,
            Dx_cut: d_in_safe,
            Dy_cut: d_in_safe,
            N1: N_turns, N2: 0, turnsPerPriLayer: N_turns, turnsPerSecLayer: 0,
            priLayers: 1, secLayers: 0, pcbLayers: 2,
            priParallelFactor: 1, secParallelFactor: 1,
            priConnType: 'series', secConnType: 'none',
            W_pri_mm: W_mm, W_sec_mm: W_mm, S_mm, clearance_mm: 0.0, t_cu_um, h_ins_mm,
            L_uH: spiral.L_uH, L_mw_uH: spiral.L_mw_uH, L_cs_uH: spiral.L_cs_uH, diffPct: spiral.diffPct,
            L_lk_uH: 0, rho_fill: spiral.rho, traceLenPri_mm: spiral.length_mm, traceLenSec_mm: 0,
            R_dc_mOhm: R_dc * 1000, R_dc_pri_mOhm: R_dc * 1000, R_dc_sec_mOhm: 0,
            R_ac_mOhm: R_ac * 1000, Fr: R_dc > 0 ? R_ac / R_dc : 1,
            Q_est, C_tune_pF, f_Hz, delta_um: delta_m * 1e6,
            B_pk_mT: 0, P_fe_W: 0, P_cu_W: 0, maxTurnsFit, windowExceeded: !spiral.valid,
            Wmax_uWs: Math.max(10, Math.round(0.5 * spiral.L_uH * 4)),
            I_pri_rms: 1.0, Iin_avg: 1.0,
            core: {
                name: "Air-Core PCB", family: "CustomAir",
                A: d_out_mm + 4, C: d_out_mm + 4,
                Dx: d_in_safe, Dy: d_in_safe, E: d_out_mm,
                B_set: 1.6, F_win: 1.6,
                centerShape: spiralShape === 'circular' ? 'round' : 'rect'
            },
            layersList: [
                {
                    layer: "L1 (Top Cu)",
                    role: planarT('planar_air_role_coil', 'PCB Spiral Coil'),
                    isPri: true,
                    isParallelLayer: false,
                    turns: N_turns,
                    W: W_mm,
                    S: S_mm,
                    len: spiral.length_mm,
                    rdc: R_dc * 1000,
                    via: planarT('planar_air_via_bridge', 'Center Via -> L2 Bridge')
                },
                {
                    layer: "L2 (Bottom Cu)",
                    role: planarT('planar_air_role_bridge', 'Return Bridge'),
                    isPri: false,
                    isParallelLayer: false,
                    turns: 0.5,
                    W: W_mm * 1.5,
                    S: S_mm,
                    len: Math.max(1, (d_out_mm - d_in_safe) * 0.6),
                    rdc: 8.0,
                    via: planarT('planar_air_via_out', 'OUT Pad')
                }
            ]
        };

        updatePlanarUI(scrollToAlert);
        return;
    }

    // ============================================================
    // B) FERRİT NÜVELİ PLANAR TRAFO & PLANAR BOBİN MODU
    // ============================================================
    const core = getSelectedCoreGeometry();
    const matKey = document.getElementById('planarMaterial').value;
    const mat = PLANAR_MATERIALS[matKey] || PLANAR_MATERIALS.N97;
    const f_Hz = f_khz * 1000;
    const delta_m = Math.sqrt(rho_cu / (Math.PI * f_Hz * MU0));
    let gap_mm = Math.max(0, parseFloat(document.getElementById('airGapMm').value) || 0);
    let gapAuto = false;

    const Ae_m2 = core.Ae * 1e-6;
    const alFromGap = (lgMm) => {
        if (!(lgMm > 0)) return core.AL;
        const R_core = 1 / (core.AL * 1e-9);
        const R_gap = (lgMm * 1e-3) / (MU0 * Ae_m2);
        return (1 / (R_core + R_gap)) * 1e9;
    };
    let AL_eff_nH = alFromGap(gap_mm);

    const rawWindowHalf_mm = (core.E - core.Dx) / 2;
    const physicalBridgeWidth_mm = Math.max(0.6, rawWindowHalf_mm - 2 * PCB_SLOT_TOL);
    const usableWindowWidth_mm = Math.max(0.4, physicalBridgeWidth_mm - 2 * clearance_mm);

    let v_pri_eff = vinNom;
    if (topo === 'half_bridge') v_pri_eff = vinNom / 2;
    const isBipolar = (topo === 'full_bridge' || topo === 'half_bridge');
    const v_turns = (topo === 'flyback' || topo === 'forward') ? vinMin : v_pri_eff;
    const B_target_T = Math.min(mat.Bsat * 0.65, 0.22 * Math.pow(100 / Math.max(f_khz, 50), 0.35));

    let turnsRatio = 1.0;
    let N1 = 6, N2 = 2;

    if (compMode === 'transformer') {
        if (topo === 'flyback') {
            turnsRatio = (vinMin * D_max) / ((vout + 0.5) * (1 - D_max));
        } else if (topo === 'forward') {
            turnsRatio = (vinMin * D_max) / (vout + 0.4);
        } else {
            turnsRatio = (v_pri_eff * (isBipolar ? 2 * D_max : D_max)) / (vout + 0.4);
        }
        turnsRatio = Math.max(0.2, turnsRatio);

        if (isManual) {
            N1 = Math.max(1, parseInt(document.getElementById('manual_N1').value) || 8);
            N2 = Math.max(1, parseInt(document.getElementById('manual_N2').value) || 2);
            turnsRatio = N1 / N2;
        } else {
            const N1_raw = Math.max(1, Math.ceil((v_turns * D_max) / (2 * f_Hz * B_target_T * Ae_m2)));
            N2 = Math.max(1, Math.ceil(N1_raw / turnsRatio));
            N1 = Math.max(N1_raw, Math.round(N2 * turnsRatio));
            turnsRatio = N1 / N2;
        }

        if (topo === 'flyback' && gap_mm <= 0) {
            const L_fly_H = Math.pow(vinMin * D_max, 2) / (2 * Math.max(Pin, 0.1) * f_Hz);
            const gap_m = (MU0 * N1 * N1 * Ae_m2) / Math.max(L_fly_H, 1e-9);
            gap_mm = Math.max(0.02, gap_m * 1e3);
            gapAuto = true;
            AL_eff_nH = alFromGap(gap_mm);
        }
    } else {
        const L_target_H = (vout * (1 - Math.min(0.9, vout / Math.max(vinNom, vout + 1)))) / (0.3 * iout * f_Hz);
        if (isManual) {
            N1 = Math.max(1, parseInt(document.getElementById('manual_N1').value) || 6);
        } else {
            N1 = Math.max(1, Math.ceil(Math.sqrt(L_target_H / (AL_eff_nH * 1e-9))));
        }
        N2 = 0;
        turnsRatio = 1;
    }

    // Katman ve sarım planı: Tablodaki etkin sarımlar her zaman N1 ve N2'ye tam eşittir
    const windingPlan = planPlanarWindings(compMode, pcbLayers, N1, N2, secConnMode);
    const { priLayers, secLayers, priPlan, secPlan } = windingPlan;
    const priParallelFactor = priPlan.parallelBranches;
    const secParallelFactor = secPlan.parallelBranches;

    // En yoğun katmandaki tur sayısına göre pencereye sığan maksimum iz genişliği W
    const maxTurnsPriLayer = Math.max(...priPlan.turnsList);
    const maxTurnsSecLayer = compMode === 'transformer' ? Math.max(...secPlan.turnsList) : 0;

    let W_pri_mm = (usableWindowWidth_mm - Math.max(0, maxTurnsPriLayer - 1) * S_mm) / maxTurnsPriLayer;
    if (isManual) {
        W_pri_mm = Math.max(0.12, parseFloat(document.getElementById('manual_W').value) || 1.2);
    } else {
        W_pri_mm = Math.max(0.15, Math.floor(W_pri_mm * 20) / 20);
    }

    let W_sec_mm = compMode === 'transformer'
        ? Math.max(0.20, Math.floor(((usableWindowWidth_mm - Math.max(0, maxTurnsSecLayer - 1) * S_mm) / Math.max(1, maxTurnsSecLayer)) * 20) / 20)
        : 0;

    const reqWidthPri_mm = maxTurnsPriLayer * W_pri_mm + Math.max(0, maxTurnsPriLayer - 1) * S_mm + 2 * clearance_mm;
    const reqWidthSec_mm = compMode === 'transformer'
        ? (maxTurnsSecLayer * W_sec_mm + Math.max(0, maxTurnsSecLayer - 1) * S_mm + 2 * clearance_mm)
        : 0;
    const totalPcbThick_mm = pcbLayers * (t_cu_um / 1000) + (pcbLayers - 1) * h_ins_mm + 0.10;
    const widthExceeded = Math.max(reqWidthPri_mm, reqWidthSec_mm) > (physicalBridgeWidth_mm + 0.03);
    const heightExceeded = totalPcbThick_mm > core.F_win;
    const windowExceeded = widthExceeded || heightExceeded;

    const Dx_cut = core.Dx + 2 * PCB_SLOT_TOL;
    const Dy_cut = (core.centerShape === 'round' ? core.Dx : core.C) + 2 * PCB_SLOT_TOL;

    // Her farklı tur sayısı için kesin spiral iz uzunluğu önbelleği
    const priLenCache = {};
    const getPriTurnLen = (t) => {
        if (!priLenCache[t]) {
            priLenCache[t] = generateContinuousSpiralPath(0, 0, Dx_cut, Dy_cut, t, W_pri_mm, S_mm, clearance_mm, spiralShape, core, false).turnLen;
        }
        return priLenCache[t];
    };

    const secLenCache = {};
    const getSecTurnLen = (t) => {
        if (!secLenCache[t]) {
            secLenCache[t] = generateContinuousSpiralPath(0, 0, Dx_cut, Dy_cut, t, W_sec_mm, S_mm, clearance_mm, spiralShape, core, true).turnLen;
        }
        return secLenCache[t];
    };

    // Bir seri kolun toplam iz uzunluğu (N1 etkin turun uçtan uca toplam boyu) ve etkin DC direnç
    const traceLenPri_mm = priPlan.branchTurns.reduce((acc, t) => acc + getPriTurnLen(t), 0);
    const R_branch_pri = (rho_cu * (traceLenPri_mm * 1e-3)) / ((W_pri_mm * 1e-3) * t_cu_m);
    const R_dc_pri = R_branch_pri / priParallelFactor;

    let traceLenSec_mm = 0, R_dc_sec = 0;
    if (compMode === 'transformer') {
        traceLenSec_mm = secPlan.branchTurns.reduce((acc, t) => acc + getSecTurnLen(t), 0);
        const R_branch_sec = (rho_cu * (traceLenSec_mm * 1e-3)) / ((W_sec_mm * 1e-3) * t_cu_m);
        R_dc_sec = R_branch_sec / secParallelFactor;
    }

    // Gerçek katman dizilimi ve kümülatif MMF bazlı Dowell faktörü
    const roles = buildRoleSequence(priLayers, secLayers, interleaving, compMode);
    const { m_eff_pri, m_eff_sec, p_int } = computeStackupDowellMeff(roles, priPlan, N1, secPlan, N2, compMode);

    const eta_pri = W_pri_mm / (W_pri_mm + S_mm);
    const Fr_pri = calcPlanarDowellFr(t_cu_m, delta_m, eta_pri, m_eff_pri);
    const R_ac_pri = R_dc_pri * Fr_pri;

    const eta_sec = compMode === 'transformer' ? (W_sec_mm / (W_sec_mm + S_mm)) : eta_pri;
    const Fr_sec = compMode === 'transformer' ? calcPlanarDowellFr(t_cu_m, delta_m, eta_sec, m_eff_sec) : 1;
    const R_ac_sec = R_dc_sec * Fr_sec;

    const Lm_uH = (N1 * N1 * AL_eff_nH) * 1e-3;
    const MLT_m = (traceLenPri_mm / Math.max(1, N1)) * 1e-3;
    const bw_m = Math.max(1e-3, usableWindowWidth_mm * 1e-3);
    const L_lk_H = compMode === 'transformer'
        ? MU0 * N1 * N1 * (MLT_m / bw_m) * (1 / (p_int * p_int)) * ((pcbLayers * t_cu_m) / 3 + ((pcbLayers - 1) * h_ins_mm * 1e-3))
        : 0;
    const L_lk_uH = L_lk_H * 1e6;

    const avgTurnsPriLayer = N1 / Math.max(1, priPlan.seriesPerBranch);
    const avgTurnsSecLayer = compMode === 'transformer' ? (N2 / Math.max(1, secPlan.seriesPerBranch)) : 0;
    const areaPri_m2 = (W_pri_mm * 1e-3) * MLT_m * avgTurnsPriLayer;
    const MLT_sec_m = compMode === 'transformer' ? ((traceLenSec_mm / Math.max(1, N2)) * 1e-3) : MLT_m;
    const areaSec_m2 = compMode === 'transformer' ? ((W_sec_mm * 1e-3) * MLT_sec_m * avgTurnsSecLayer) : 0;
    const overlapArea_m2 = compMode === 'transformer' ? Math.min(areaPri_m2, areaSec_m2) : areaPri_m2;
    const C_ww_pF = compMode === 'transformer'
        ? (EPS0 * 4.4 * (overlapArea_m2 / (h_ins_mm * 1e-3)) * p_int) * 1e12
        : 0;

    const Lm_H_now = (N1 * N1 * AL_eff_nH) * 1e-9;
    let I_pri_rms;
    let I_sec_rms = 0;
    if (compMode !== 'transformer') {
        I_pri_rms = Math.sqrt(iout * iout + Math.pow(0.3 * iout, 2) / 12);
    } else if (topo === 'flyback') {
        I_sec_rms = (Pout / Math.max(vout, 0.1)) * Math.sqrt(4 / (3 * Math.max(D_max, 0.05)));
        I_pri_rms = (vinMin * D_max / (f_Hz * Math.max(Lm_H_now, 1e-9))) * Math.sqrt(D_max / 3);
    } else if (topo === 'forward') {
        I_sec_rms = (Pout / Math.max(vout, 0.1)) / Math.sqrt(Math.max(D_max, 0.05));
        const Imag = (vinMin * D_max) / (f_Hz * Math.max(Lm_H_now, 1e-9));
        I_pri_rms = Math.sqrt(Math.pow(I_sec_rms / Math.max(turnsRatio, 0.2), 2) * D_max + (Imag * Imag) / 3);
    } else {
        const dutySpan = Math.min(0.98, Math.max(0.10, 2 * D_max));
        I_pri_rms = Iin_avg / Math.sqrt(dutySpan);
        I_sec_rms = iout;
    }

    let B_pk_T = 0;
    let deltaB_T = 0;
    const volt_sec = v_turns * (D_max / f_Hz);
    if (compMode === 'transformer') {
        deltaB_T = volt_sec / (N1 * Ae_m2);
        B_pk_T = deltaB_T / 2;
    } else {
        const I_pk = iout * 1.15;
        B_pk_T = ((Lm_uH * 1e-6) * I_pk) / (N1 * Ae_m2);
        deltaB_T = ((Lm_uH * 1e-6) * (0.3 * iout)) / (N1 * Ae_m2);
    }

    const B_ac_amp_T = Math.max(0.001, deltaB_T / 2);
    const Pv_W_m3 = mat.k * Math.pow(f_Hz, mat.alpha) * Math.pow(B_ac_amp_T, mat.beta);
    const P_fe_W = Pv_W_m3 * (core.Ve * 1e-9);
    const P_cu_W = (I_pri_rms * I_pri_rms * R_ac_pri) + (I_sec_rms * I_sec_rms * R_ac_sec);

    const VeOpt_mm3 = Math.max(400, Math.round((Pout / Math.max(f_khz, 20)) * 850));
    const Wmax_uWs = Math.max(5, Math.round(0.5 * Lm_uH * Math.pow(I_pri_rms * 1.4, 2)));

    window.il_rms = I_pri_rms;
    window.A1_req = I_pri_rms / 5.0;
    window.A2_req = I_sec_rms / 5.0;

    const layersList = buildLayerSchedule(
        roles, priPlan, secPlan,
        W_pri_mm, W_sec_mm, S_mm,
        getPriTurnLen, getSecTurnLen,
        rho_cu, t_cu_m
    );

    const d_out_equiv = core.E;
    const d_in_equiv = core.Dx + 2 * clearance_mm;
    const rho_fill = (d_out_equiv - d_in_equiv) / (d_out_equiv + d_in_equiv);
    const maxTurnsFit = Math.max(1, Math.floor((usableWindowWidth_mm + S_mm) / (0.18 + S_mm)));

    lastPlanarState = {
        mode: compMode, topo, core, mat, spiralShape, interleaving, secConnMode,
        N1, N2, turnsRatio, pcbLayers, priLayers, secLayers,
        turnsPerPriLayer: maxTurnsPriLayer,
        turnsPerSecLayer: maxTurnsSecLayer,
        priPlan, secPlan,
        priConnType: priPlan.connType,
        secConnType: secPlan.connType,
        priParallelFactor, secParallelFactor,
        W_pri_mm, W_sec_mm, S_mm, clearance_mm, t_cu_um, h_ins_mm, gap_mm, gapAuto,
        Dx_cut, Dy_cut, usableWindowWidth_mm, physicalBridgeWidth_mm, totalPcbThick_mm,
        L_uH: Lm_uH, L_lk_uH, C_ww_pF, volt_sec, D_max, vinMin, vinNom, vinMax, vout,
        traceLenPri_mm, traceLenSec_mm, rho_fill,
        R_dc_mOhm: (R_dc_pri + R_dc_sec * turnsRatio * turnsRatio) * 1000,
        R_dc_pri_mOhm: R_dc_pri * 1000, R_dc_sec_mOhm: R_dc_sec * 1000,
        R_ac_mOhm: R_ac_pri * 1000, R_ac_sec_mOhm: R_ac_sec * 1000,
        Fr: Fr_pri, Fr_sec, delta_um: delta_m * 1e6, f_Hz,
        B_pk_mT: B_pk_T * 1000, deltaB_mT: deltaB_T * 1000,
        P_fe_W, P_cu_W, I_pri_rms, I_sec_rms, Iin_avg,
        VeOpt_mm3, Wmax_uWs, maxTurnsFit,
        windowExceeded, widthExceeded, heightExceeded,
        saturated: B_pk_T > mat.Bsat * 0.92,
        layersList
    };

    updatePlanarUI(scrollToAlert);
};

function formatWindingConnectionVia(isPri, plan, seqIndex) {
    const par = plan.parallelBranches;
    const ser = plan.seriesPerBranch;
    const branchIdx = Math.floor(seqIndex / Math.max(1, ser)) + 1;
    const stepIdx = (seqIndex % Math.max(1, ser)) + 1;

    if (par === 1 && ser === 1) {
        return isPri
            ? planarT('planar_via_pri_direct', 'Primary direct terminals')
            : planarT('planar_via_sec_direct', 'Secondary direct terminals');
    }
    if (par === 1 && ser > 1) {
        return (isPri
            ? planarT('planar_via_pri_series_step', 'Primary series via ({idx}/{tot})')
            : planarT('planar_via_sec_series_step', 'Secondary series via ({idx}/{tot})'))
            .replace('{idx}', stepIdx)
            .replace('{tot}', ser);
    }
    if (par > 1 && ser === 1) {
        return (isPri
            ? planarT('planar_via_pri_par_bus', 'Primary parallel via (Branch #{b}/{par} ||)')
            : planarT('planar_via_sec_par_bus', 'Secondary parallel bus via (Branch #{b}/{par} ||)'))
            .replace('{b}', branchIdx)
            .replace('{par}', par);
    }
    return (isPri
        ? planarT('planar_via_pri_sp', 'Primary {par}P×{ser}S (Branch #{b}, Series {idx}/{ser})')
        : planarT('planar_via_sec_sp', 'Secondary {par}P×{ser}S (Branch #{b}, Series {idx}/{ser})'))
        .replace('{par}', par)
        .replace(/{ser}/g, ser)
        .replace('{b}', branchIdx)
        .replace('{idx}', stepIdx);
}

function buildLayerSchedule(roles, priPlan, secPlan, Wp, Ws, S, getPriLen, getSecLen, rho_cu, t_cu_m) {
    const pcbLayers = roles.length;
    let pIdx = 0, sIdx = 0;

    return roles.map((r, idx) => {
        const isPri = (r === 'P');
        const seqIdx = isPri ? pIdx++ : sIdx++;
        const plan = isPri ? priPlan : secPlan;
        const turns = plan.turnsList[seqIdx] || 1;
        const W = isPri ? Wp : Ws;
        const len = isPri ? getPriLen(turns) : getSecLen(turns);
        const rdc = ((rho_cu * (len * 1e-3)) / ((W * 1e-3) * t_cu_m)) * 1000;
        const lName = idx === 0
            ? 'L1 (Top Cu)'
            : (idx === pcbLayers - 1 ? `L${idx + 1} (Bot Cu)` : `L${idx + 1} (Inner)`);

        return {
            layer: lName,
            role: isPri ? planarT('planar_role_pri', 'Primary (Pri)') : planarT('planar_role_sec', 'Secondary (Sec)'),
            isPri,
            isParallelLayer: plan.parallelBranches > 1,
            turns,
            W,
            S,
            len,
            rdc,
            via: formatWindingConnectionVia(isPri, plan, seqIdx)
        };
    });
}

// ----------------------------------------------------------------
// 5. ARAYÜZ, TABLO VE ADVANCED OPTIMIZER DOM SENKRONU
// ----------------------------------------------------------------
function syncAdvancedOptimizerDomFlags(s) {
    if (!cachedVeOptEl) cachedVeOptEl = document.getElementById('VeOpt') || document.getElementById('VeOpt_planar');
    if (!cachedNOutEl) cachedNOutEl = document.getElementById('nOutput') || document.getElementById('nOutput_planar');
    const veEl = cachedVeOptEl;
    const nEl = cachedNOutEl;
    const wmaxEl = document.getElementById('wmax1');
    const dIlEl = document.getElementById('deltaILMax');
    const iinEl = document.getElementById('iin');

    const isIsoTrafo = (s.mode === 'transformer' && s.topo !== 'flyback');
    const isFlyback = (s.mode === 'transformer' && s.topo === 'flyback');

    if (isIsoTrafo) {
        if (veEl) veEl.id = 'VeOpt';
        if (nEl) nEl.id = 'nOutput';
        if (wmaxEl) wmaxEl.innerText = '-';
        if (dIlEl) dIlEl.innerText = '-';
        if (iinEl) iinEl.innerText = (s.Iin_avg || 1).toFixed(2);
    } else if (isFlyback) {
        if (veEl) veEl.id = 'VeOpt_planar';
        if (nEl) nEl.id = 'nOutput';
        if (wmaxEl) wmaxEl.innerText = String(s.Wmax_uWs || 50);
        if (dIlEl) dIlEl.innerText = ((s.I_pri_rms || 1) * 0.4).toFixed(2);
        if (iinEl) iinEl.innerText = (s.Iin_avg || 1).toFixed(2);
    } else {
        if (veEl) veEl.id = 'VeOpt_planar';
        if (nEl) nEl.id = 'nOutput_planar';
        if (wmaxEl) wmaxEl.innerText = String(s.Wmax_uWs || 50);
        if (dIlEl) dIlEl.innerText = ((s.I_pri_rms || 1) * 0.3).toFixed(2);
        if (iinEl) iinEl.innerText = (s.Iin_avg || 1).toFixed(2);
    }
}

function formatPlanSummaryTag(label, N_eff, plan) {
    if (!plan || plan.turnsList.length === 0) return '';
    if (plan.parallelBranches === 1) {
        const sumExpr = plan.branchTurns.length > 1 ? `${plan.branchTurns.join('+')}=` : '';
        return `${label}: ${sumExpr}${N_eff}T (${planarT('planar_conn_tag_series', 'Series')})`;
    }
    if (plan.seriesPerBranch === 1) {
        const pTag = planarT('planar_conn_tag_parallel', '{n}x Parallel').replace('{n}', plan.parallelBranches);
        return `${label}: ${N_eff}T (${pTag})`;
    }
    const spTag = planarT('planar_conn_tag_sp', '{p}P×{s}S')
        .replace('{p}', plan.parallelBranches)
        .replace('{s}', plan.seriesPerBranch);
    return `${label}: ${plan.branchTurns.join('+')}=${N_eff}T (${spTag})`;
}

function updatePlanarUI() {
    const s = lastPlanarState;
    if (!s) return;

    if (!cachedVeOptEl) cachedVeOptEl = document.getElementById('VeOpt') || document.getElementById('VeOpt_planar');
    if (!cachedNOutEl) cachedNOutEl = document.getElementById('nOutput') || document.getElementById('nOutput_planar');
    const veEl = cachedVeOptEl;
    const nEl = cachedNOutEl;

    const lOutEl = document.getElementById('lOutput');
    if (lOutEl) lOutEl.innerText = s.L_uH.toFixed(2);

    const llkEl = document.getElementById('llkOutput');
    if (llkEl) llkEl.innerText = s.L_lk_uH.toFixed(3);

    if (s.mode === 'air_spiral') {
        document.getElementById('lbl_kpi_L').innerText = planarT('planar_kpi_L_spiral', 'Spiral Inductance (L)');
        document.getElementById('sub_L_models').innerHTML = `Wheeler: ${s.L_mw_uH.toFixed(2)} | Sheet: ${s.L_cs_uH.toFixed(2)} µH`;
        document.getElementById('turnsSummary').innerText = `${s.N1} ${planarT('planar_turns_air', 'turns (air)')}`;
        if (nEl) nEl.innerText = "1.00";
        document.getElementById('traceWidthOut').innerText = s.W_pri_mm.toFixed(2);
        document.getElementById('traceLenOut').innerText = s.traceLenPri_mm.toFixed(0);
        document.getElementById('fillRatioOut').innerText = (s.rho_fill * 100).toFixed(1);
        document.getElementById('racOutput').innerText = s.R_ac_mOhm.toFixed(0);
        document.getElementById('rdcOutput').innerText = s.R_dc_mOhm.toFixed(0);
        document.getElementById('frOutput').innerText = s.Fr.toFixed(2);
        document.getElementById('bmaxOutput').innerText = planarT('planar_air_core', 'Air core');
        if (veEl) veEl.innerText = "0";
        document.getElementById('ptotLossOut').innerText = "0.00";
        document.getElementById('pfeOut').innerText = "0";
        document.getElementById('pcuOut').innerText = "0";
        document.getElementById('footprintAreaOut').innerText = `${s.d_out_mm.toFixed(1)}×${s.d_out_mm.toFixed(1)}`;
        document.getElementById('totalHeightOut').innerText = "1.6";
        document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_q', 'Q Factor & C_tune');
        document.getElementById('extraMetricOut').innerText = `Q ≈ ${s.Q_est.toFixed(0)} | ${s.C_tune_pF.toFixed(1)} pF`;
        document.getElementById('skinDepthOut').innerText = s.delta_um.toFixed(1);
    } else {
        const body = coreBodySize(s.core);
        document.getElementById('lbl_kpi_L').innerText = s.mode === 'transformer' ? planarT('planar_kpi_Lm', 'Magnetizing Ind. (Lm)') : planarT('planar_kpi_L_coil', 'Planar Coil Ind. (L)');
        document.getElementById('sub_L_models').innerHTML = `${planarT('planar_leakage', 'Leakage (L_lk)')}: <span id="llkOutput">${s.L_lk_uH.toFixed(3)}</span> µH`;

        const secParBadge = (s.mode === 'transformer' && s.secParallelFactor > 1) ? ` · ${s.secParallelFactor}P` : '';
        document.getElementById('turnsSummary').innerText = s.mode === 'transformer'
            ? `N1:${s.N1} / N2:${s.N2} (${s.pcbLayers}L${secParBadge})`
            : `N:${s.N1} (${s.pcbLayers}L${s.priParallelFactor > 1 ? ` · ${s.priParallelFactor}P` : ''})`;

        if (nEl) nEl.innerText = s.turnsRatio.toFixed(2);
        document.getElementById('traceWidthOut').innerText = s.mode === 'transformer'
            ? `P:${s.W_pri_mm.toFixed(2)} / S:${s.W_sec_mm.toFixed(2)}`
            : s.W_pri_mm.toFixed(2);
        document.getElementById('traceLenOut').innerText = s.traceLenPri_mm.toFixed(0);
        document.getElementById('fillRatioOut').innerText = (s.rho_fill * 100).toFixed(1);
        document.getElementById('racOutput').innerText = s.R_ac_mOhm.toFixed(1);
        document.getElementById('rdcOutput').innerText = s.mode === 'transformer'
            ? `${s.R_dc_pri_mOhm.toFixed(1)} / ${s.R_dc_sec_mOhm.toFixed(1)}`
            : s.R_dc_pri_mOhm.toFixed(1);
        document.getElementById('frOutput').innerText = s.Fr.toFixed(2);
        document.getElementById('bmaxOutput').innerText = `${s.B_pk_mT.toFixed(0)} / Δ${s.deltaB_mT.toFixed(0)}`;
        if (veEl) veEl.innerText = s.VeOpt_mm3.toFixed(0);
        document.getElementById('ptotLossOut').innerText = (s.P_fe_W + s.P_cu_W).toFixed(2);
        document.getElementById('pfeOut').innerText = s.P_fe_W.toFixed(2);
        document.getElementById('pcuOut').innerText = s.P_cu_W.toFixed(2);
        document.getElementById('footprintAreaOut').innerText = `${body.w.toFixed(1)}×${body.h.toFixed(1)}`;
        document.getElementById('totalHeightOut').innerText = s.core.B_set.toFixed(1);
        document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_cww', 'Winding Capacitance (C_ww)');
        document.getElementById('extraMetricOut').innerText = `${s.C_ww_pF.toFixed(1)} pF`;
        document.getElementById('skinDepthOut').innerText = s.delta_um.toFixed(1);
    }

    syncAdvancedOptimizerDomFlags(s);

    // Uyarı Bandı
    const alertDiv = document.getElementById('planarDesignAlert');
    if (s.mode === 'air_spiral') {
        if (s.windowExceeded) {
            alertDiv.innerHTML = `<div class="planar-badge-err"><b>${planarT('planar_alert_geom_title', 'Geometry error:')}</b> ${planarT('planar_alert_geom', 'The selected turns ({n}) and trace width ({w} mm) do not fit the outer diameter ({d} mm). Reduce the trace width or enlarge the outer size.').replace('{n}', s.N1).replace('{w}', s.W_pri_mm).replace('{d}', s.d_out_mm)}</div>`;
        } else if (s.diffPct > 5.0) {
            alertDiv.innerHTML = `<div class="planar-badge-warn"><b>${planarT('planar_alert_hollow_title', 'Model warning (hollow coil, ρ={rho}%):').replace('{rho}', (s.rho_fill * 100).toFixed(1))}</b> ${planarT('planar_alert_hollow', 'Modified Wheeler ({mw} µH) and Current-Sheet ({cs} µH) models differ by {pct}%. Measure the first PCB prototype before fixing the resonance capacitor.').replace('{mw}', s.L_mw_uH.toFixed(3)).replace('{cs}', s.L_cs_uH.toFixed(3)).replace('{pct}', s.diffPct.toFixed(1))}</div>`;
        } else {
            alertDiv.innerHTML = `<div class="planar-badge-ok"><b>${planarT('planar_alert_spiral_ok_title', 'PCB spiral verified:')}</b> ${planarT('planar_alert_spiral_ok', 'Inner opening d_in = {din} mm. The two analytical models agree within {pct}%.').replace('{din}', s.d_in_mm.toFixed(2)).replace('{pct}', s.diffPct.toFixed(2))}</div>`;
        }
    } else if (s.windowExceeded || s.saturated) {
        let reasons = [];
        if (s.widthExceeded) reasons.push(planarT('planar_reason_width', 'PCB traces exceed the core window width ({w} mm)').replace('{w}', s.physicalBridgeWidth_mm.toFixed(2)));
        if (s.heightExceeded) reasons.push(planarT('planar_reason_height', 'Total PCB thickness ({t} mm) exceeds the core window height ({h} mm)').replace('{t}', s.totalPcbThick_mm.toFixed(2)).replace('{h}', s.core.F_win.toFixed(2)));
        if (s.saturated) reasons.push(planarT('planar_reason_sat', 'Peak flux density ({b} mT) is close to ferrite saturation').replace('{b}', s.B_pk_mT.toFixed(0)));
        alertDiv.innerHTML = `<div class="planar-badge-err"><b>${planarT('planar_alert_phys_title', 'Physical / magnetic warning:')}</b> ${reasons.join(' | ')}. ${planarT('planar_alert_phys_hint', 'Choose a larger planar core (e.g. ELP 43/10/28) or more PCB layers.')}</div>`;
    } else {
        const gapNote = s.gapAuto
            ? ` ${planarT('planar_alert_gap', 'Flyback air gap set to {g} mm for Lprim = (Vin·D)²/(2·P·f).').replace('{g}', s.gap_mm.toFixed(2))}`
            : '';
        alertDiv.innerHTML = `<div class="planar-badge-ok"><b>${planarT('planar_alert_ok_title', 'Planar design OK ({core}):').replace('{core}', s.core.name)}</b> ${planarT('planar_alert_ok', 'PCB thickness {t} mm fits the {h} mm window height. Interleaving keeps leakage at {llk} µH.').replace('{t}', s.totalPcbThick_mm.toFixed(2)).replace('{h}', s.core.F_win.toFixed(2)).replace('{llk}', s.L_lk_uH.toFixed(3))}${gapNote}</div>`;
    }

    // Katman Tablosu + Özet Kartıyla Birebir Eşleşen Etkin Toplam Satırı
    const tbody = document.querySelector('#planarStackupTable tbody');
    let tableRowsHtml = s.layersList.map(l => {
        const parMarker = l.isParallelLayer
            ? ` <span class="badge bg-info text-dark" style="font-size:10px; vertical-align:middle;" title="Parallel">||</span>`
            : '';
        return `
        <tr>
            <td class="fw-bold">${l.layer}</td>
            <td style="color:${l.isPri !== false ? '#ff7043' : '#4fc3f7'}; font-weight:600;">${l.role}</td>
            <td class="fw-bold">${l.turns}${parMarker}</td>
            <td>${l.W.toFixed(2)}</td>
            <td>${l.S.toFixed(2)}</td>
            <td>${l.len.toFixed(1)}</td>
            <td>${l.rdc.toFixed(2)}</td>
            <td class="small text-muted">${l.via}</td>
        </tr>`;
    }).join('');

    if (s.mode !== 'air_spiral') {
        const effTurnsCol = s.mode === 'transformer' ? `N1:${s.N1} / N2:${s.N2}` : `N:${s.N1}`;
        const effWCol = s.mode === 'transformer' ? `${s.W_pri_mm.toFixed(2)} / ${s.W_sec_mm.toFixed(2)}` : s.W_pri_mm.toFixed(2);
        const effLenCol = s.mode === 'transformer'
            ? `${s.traceLenPri_mm.toFixed(0)} / ${s.traceLenSec_mm.toFixed(0)}`
            : s.traceLenPri_mm.toFixed(0);
        const effRdcCol = s.mode === 'transformer'
            ? `${s.R_dc_pri_mOhm.toFixed(2)} / ${s.R_dc_sec_mOhm.toFixed(2)}`
            : s.R_dc_pri_mOhm.toFixed(2);
        const priSummary = formatPlanSummaryTag('Pri', s.N1, s.priPlan);
        const secSummary = s.mode === 'transformer' ? ` | ${formatPlanSummaryTag('Sec', s.N2, s.secPlan)}` : '';

        tableRowsHtml += `
        <tr style="background: rgba(0, 174, 239, 0.10); border-top: 2px solid #00AEEF; font-weight: 700;">
            <td class="text-info">${planarT('planar_tbl_eff_total', 'Effective Total')}</td>
            <td class="text-light">${s.mode === 'transformer' ? planarT('planar_tbl_eff_roles', 'Effective Pri / Sec') : planarT('planar_role_pri', 'Primary (Pri)')}</td>
            <td class="text-warning">${effTurnsCol}</td>
            <td>${effWCol}</td>
            <td>${s.S_mm.toFixed(2)}</td>
            <td>${effLenCol}</td>
            <td class="text-info">${effRdcCol}</td>
            <td class="small text-warning">${priSummary}${secSummary}</td>
        </tr>`;
    }
    tbody.innerHTML = tableRowsHtml;

    render2DFootprint();
    render2DStackup();
    if (currentPlanarView === '3d') render3DPlanarModel();
    updateCharts();
}

// ----------------------------------------------------------------
// 6. GÖRÜNTÜLEME SEKMELERİ VE FOOTPRINT GEOMETRİ MOTORU
// ----------------------------------------------------------------
window.switchPlanarView = function (view) {
    currentPlanarView = view;
    const setShown = (id, shown, displayClass) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('d-none', !shown);
        if (displayClass) el.classList.toggle(displayClass, shown);
        el.style.display = shown ? '' : 'none';
    };
    setShown('stage2DFootprint', view === 'footprint');
    setShown('stage3DModel', view === '3d');
    setShown('stage2DStackup', view === 'stackup');
    setShown('footprintControls', view === 'footprint', 'd-flex');
    setShown('controls3D', view === '3d', 'd-flex');

    ['tabBtn2DFootprint', 'tabBtn3DModel', 'tabBtn2DStackup'].forEach(id => {
        const btn = document.getElementById(id);
        btn.classList.remove('btn-info', 'text-dark');
        btn.classList.add('btn-outline-info');
    });
    const activeBtnId = view === 'footprint' ? 'tabBtn2DFootprint' : (view === '3d' ? 'tabBtn3DModel' : 'tabBtn2DStackup');
    const activeBtn = document.getElementById(activeBtnId);
    activeBtn.classList.remove('btn-outline-info');
    activeBtn.classList.add('btn-info', 'text-dark');

    if (view === '3d') render3DPlanarModel();
    else if (view === 'stackup') render2DStackup();
    else render2DFootprint();
};

function coreCornerRadius(core) {
    const span = Math.min(core.A || 20, core.C || 12);
    return Math.max(0.6, Math.min(1.5, span * 0.08));
}

function coreBodySize(core) {
    if (core.family === 'RM') {
        const g = core.G || (core.A * 1.15);
        const wOpen = core.W_open || core.E_min || (core.A * 0.55);
        const halfDiag = core.A / Math.SQRT2;
        const yMax = Math.max(core.E / 2 + 1.0, halfDiag - wOpen / 2);
        return { w: g, h: yMax * 2 };
    }
    return { w: core.A, h: core.C };
}

function roundedRectOutline(halfW, halfH, cornerR, steps) {
    const r = Math.max(0.15, Math.min(cornerR, halfW - 0.05, halfH - 0.05));
    const pts = [];
    const corners = [
        [halfW - r, halfH - r, 0],
        [-(halfW - r), halfH - r, Math.PI / 2],
        [-(halfW - r), -(halfH - r), Math.PI],
        [halfW - r, -(halfH - r), 1.5 * Math.PI]
    ];
    const n = Math.max(4, steps || 8);
    corners.forEach(([cx, cy, a0]) => {
        for (let i = 0; i <= n; i++) {
            const a = a0 + (i / n) * (Math.PI / 2);
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
    });
    return pts;
}

function rmBodyOutlinePoints(core, grow) {
    const g = grow || 0;
    const hw = (core.G || core.A * 1.15) / 2 + g;
    const halfDiag = (core.A / Math.SQRT2) + g * Math.SQRT2;
    const xOpen = (core.W_open || core.E_min || core.A * 0.55) / 2;
    const yTip = Math.max(1.5, halfDiag - hw);
    const yOpen = Math.max(yTip + 1.0, halfDiag - xOpen);
    return [
        [xOpen, yOpen], [hw, yTip], [hw, -yTip], [xOpen, -yOpen],
        [-xOpen, -yOpen], [-hw, -yTip], [-hw, yTip], [-xOpen, yOpen]
    ];
}

function planarLegPolygons(core, tol = PCB_SLOT_TOL) {
    if (core.family === 'RM') {
        const hw = (core.G || core.A * 1.15) / 2 + tol;
        const halfDiag = (core.A / Math.SQRT2) + tol * Math.SQRT2;
        const rCav = Math.max(core.Dx / 2 + 1.0, core.E / 2 - tol);
        const xOpen = Math.min(rCav - 0.4, (core.W_open || core.E_min || core.A * 0.55) / 2 + tol);
        const yTip = Math.max(1.2, halfDiag - hw);
        const yOut = Math.max(yTip + 0.6, halfDiag - xOpen);
        const aMax = Math.acos(Math.min(0.96, xOpen / rCav));

        const makeWing = (side) => {
            const pts = [];
            const arcSteps = 20;
            for (let i = 0; i <= arcSteps; i++) {
                const a = -aMax + (2 * aMax * i) / arcSteps;
                pts.push([side * rCav * Math.cos(a), rCav * Math.sin(a)]);
            }
            pts.push([side * xOpen, yOut]);
            pts.push([side * hw, yTip]);
            pts.push([side * hw, -yTip]);
            pts.push([side * xOpen, -yOut]);
            return pts;
        };
        return [makeWing(1), makeWing(-1)];
    }

    if (core.centerShape === 'round') {
        const halfW = core.A / 2 + tol;
        const halfH = core.C / 2 + tol;
        const cornerR = coreCornerRadius(core) + tol;
        const rCav = Math.max(core.Dx / 2 + 0.8, core.E / 2 - tol);
        const xExit = Math.min(
            rCav - 0.25,
            Math.max(core.Dx / 2 + 0.5, ((core.E_min || core.E * 0.75) / 2) + tol * 0.5)
        );
        const yArcLim = Math.min(halfH, Math.sqrt(Math.max(0.25, rCav * rCav - xExit * xExit)));

        const makeCrescentLeg = (side) => {
            const pts = [];
            const arcSteps = 20;
            for (let i = 0; i <= arcSteps; i++) {
                const y = -yArcLim + (2 * yArcLim * i) / arcSteps;
                const xCirc = Math.sqrt(Math.max(0, rCav * rCav - y * y));
                pts.push([side * xCirc, y]);
            }
            if (yArcLim < halfH - 0.05) {
                pts.push([side * xExit, halfH]);
            }
            const cSteps = 6;
            const r = Math.min(cornerR, halfW - xExit - 0.05, halfH - 0.1);
            if (r > 0.15) {
                for (let i = 0; i <= cSteps; i++) {
                    const a = (Math.PI / 2) * (1 - i / cSteps);
                    pts.push([side * (halfW - r + r * Math.cos(a)), halfH - r + r * Math.sin(a)]);
                }
                for (let i = 0; i <= cSteps; i++) {
                    const a = -(Math.PI / 2) * (i / cSteps);
                    pts.push([side * (halfW - r + r * Math.cos(a)), -(halfH - r) + r * Math.sin(a)]);
                }
            } else {
                pts.push([side * halfW, halfH], [side * halfW, -halfH]);
            }
            if (yArcLim < halfH - 0.05) {
                pts.push([side * xExit, -halfH]);
            }
            return pts;
        };
        return [makeCrescentLeg(1), makeCrescentLeg(-1)];
    }

    const halfH = core.C / 2 + tol;
    const legOuter = core.A / 2 + tol;
    const legInner = core.E / 2 - tol;
    return [
        [[-legOuter, -halfH], [-legInner, -halfH], [-legInner, halfH], [-legOuter, halfH]],
        [[legInner, -halfH], [legOuter, -halfH], [legOuter, halfH], [legInner, halfH]]
    ];
}

function svgPolygon(pts, stroke, sw, dash = '') {
    const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(3)} ${p[1].toFixed(3)}`).join(' ') + ' Z';
    const dashAttr = dash ? ` stroke-dasharray="${dash}" opacity="0.55"` : '';
    return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dashAttr}/>`;
}

function planarCutoutSvg(core, stroke, sw) {
    const tol = PCB_SLOT_TOL;
    let svg = '';

    const dashPattern = `${(sw * 3.2).toFixed(2)},${(sw * 2.4).toFixed(2)}`;
    if (core.family === 'RM') {
        svg += svgPolygon(rmBodyOutlinePoints(core, 0), '#7f93ad', (sw * 0.85).toFixed(3), dashPattern);
    } else if (core.centerShape === 'round') {
        svg += svgPolygon(roundedRectOutline(core.A / 2, core.C / 2, coreCornerRadius(core), 7), '#7f93ad', (sw * 0.85).toFixed(3), dashPattern);
    } else {
        svg += `<rect x="${(-core.A / 2).toFixed(2)}" y="${(-core.C / 2).toFixed(2)}" width="${core.A.toFixed(2)}" height="${core.C.toFixed(2)}" fill="none" stroke="#7f93ad" stroke-width="${(sw * 0.85).toFixed(3)}" stroke-dasharray="${dashPattern}" opacity="0.5"/>`;
    }

    if (core.centerShape === 'round') {
        const holeR = core.Dx / 2 + tol;
        svg += `<circle cx="0" cy="0" r="${holeR.toFixed(3)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
    } else {
        const innerW = core.Dx + 2 * tol;
        const innerH = core.C + 2 * tol;
        svg += `<rect x="${(-innerW / 2).toFixed(3)}" y="${(-innerH / 2).toFixed(3)}" width="${innerW.toFixed(3)}" height="${innerH.toFixed(3)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
    }

    planarLegPolygons(core, tol).forEach((pts) => {
        svg += svgPolygon(pts, stroke, sw);
    });

    return svg;
}

function generateContinuousSpiralPath(cx, cy, innerW, innerH, turns, W, S, clearance, shapeKey = 'stadium', core = null, flip180 = false) {
    const pts = [];
    const pitch = W + S;
    const r0 = clearance + W / 2;
    const safeTurns = Math.max(0.5, Number(turns) || 1);
    const isRoundCore = Boolean(core && core.centerShape === 'round' && core.family !== 'CustomAir');
    const usePolar = isRoundCore || shapeKey === 'circular' || shapeKey === 'octagonal' || shapeKey === 'hexagonal';

    if (usePolar) {
        const baseR = Math.max(innerW, innerH) / 2;
        const nSides = shapeKey === 'octagonal' ? 8 : (shapeKey === 'hexagonal' ? 6 : 0);

        let rampHalf = Math.PI * 0.22;
        if (isRoundCore) {
            const rCav = (core.E || (baseR * 2 + 4)) / 2;
            const xOpen = ((core.W_open || core.E_min || core.E * 0.7) / 2);
            const openHalfAngle = Math.asin(Math.min(0.92, Math.max(0.35, xOpen / rCav)));
            rampHalf = Math.max(0.38, openHalfAngle * 0.82);
        }

        const stepsPerTurn = 180;
        const totalSteps = Math.max(24, Math.round(safeTurns * stepsPerTurn));
        const rampFrac = (2 * rampHalf) / (2 * Math.PI);
        const nonRamp = 1 - rampFrac;
        const thetaStart = Math.PI / 2 - rampHalf * 0.85;

        for (let i = 0; i <= totalSteps; i++) {
            const u = (i / totalSteps) * safeTurns;
            const k = Math.floor(u);
            const frac = u - k;

            let rOff;
            if (frac <= nonRamp) {
                rOff = r0 + k * pitch;
            } else {
                const t = (frac - nonRamp) / rampFrac;
                const sVal = 0.5 * (1 - Math.cos(Math.PI * t));
                rOff = r0 + (k + sVal) * pitch;
            }

            const theta = thetaStart - u * 2 * Math.PI;
            const R = baseR + rOff;
            let R_eff = R;

            if (nSides > 0 && !isRoundCore) {
                const sector = (2 * Math.PI) / nSides;
                let mod = (theta + Math.PI / nSides) % sector;
                if (mod < 0) mod += sector;
                const angLocal = mod - sector / 2;
                const polyScale = Math.cos(sector / 2) / Math.max(0.4, Math.cos(angLocal));
                R_eff = R * (0.14 + 0.86 * polyScale);
            }

            pts.push([R_eff * Math.cos(theta), R_eff * Math.sin(theta)]);
        }

        const trimCount = Math.max(3, Math.round(stepsPerTurn * 0.045));
        if (pts.length > trimCount + 10) {
            pts.length -= trimCount;
        }
    } else {
        const hx = innerW / 2;
        const hy = innerH / 2;
        const isSquare = (shapeKey === 'square');
        const fullTurns = Math.floor(safeTurns);
        const rem = safeTurns - fullTurns;
        const totalLoops = fullTurns + (rem > 1e-3 ? 1 : 0);
        const arcSteps = 24;

        const cornerPt = (cx_c, cy_c, r, ang) => {
            const ca = Math.cos(ang), sa = Math.sin(ang);
            if (!isSquare) {
                return [cx_c + r * ca, cy_c + r * sa];
            }
            const pExp = 6;
            const norm = Math.pow(Math.pow(Math.abs(ca), pExp) + Math.pow(Math.abs(sa), pExp), 1 / pExp);
            return [cx_c + (r * ca) / norm, cy_c + (r * sa) / norm];
        };

        const pushLine = (x1, y1, x2, y2, segs = 8) => {
            for (let s = 1; s <= segs; s++) {
                const t = s / segs;
                pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
            }
        };

        for (let k = 0; k < totalLoops; k++) {
            const isLast = (k === totalLoops - 1);
            const rk = r0 + k * pitch;
            const fracLim = (isLast && rem > 1e-3) ? rem : 1.0;

            const xStart = (k === 0) ? (-hx * 0.45) : (-hx);
            if (k === 0) pts.push([xStart, hy + rk]);

            pushLine(xStart, hy + rk, hx, hy + rk, 6);
            if (fracLim < 0.2) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = (Math.PI / 2) * (1 - s / arcSteps);
                pts.push(cornerPt(hx, hy, rk, a));
            }

            pushLine(hx + rk, hy, hx + rk, -hy, 10);
            if (fracLim < 0.45) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = -(Math.PI / 2) * (s / arcSteps);
                pts.push(cornerPt(hx, -hy, rk, a));
            }

            pushLine(hx, -hy - rk, -hx, -hy - rk, 6);
            if (fracLim < 0.7) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = -Math.PI / 2 - (Math.PI / 2) * (s / arcSteps);
                pts.push(cornerPt(-hx, -hy, rk, a));
            }

            pushLine(-hx - rk, -hy, -hx - rk, hy, 10);

            const endStep = isLast ? Math.round(arcSteps * 0.84) : arcSteps;
            for (let s = 1; s <= endStep; s++) {
                const alpha = (Math.PI / 2) * (s / arcSteps);
                const ca = Math.cos(alpha), sa = Math.sin(alpha);
                if (!isSquare) {
                    const x0 = -r0 * ca;
                    const y0 = (r0 + pitch) * sa;
                    const nx = -(r0 + pitch) * ca;
                    const ny = r0 * sa;
                    const nlen = Math.hypot(nx, ny) || 1;
                    pts.push([-hx + x0 + k * pitch * (nx / nlen), hy + y0 + k * pitch * (ny / nlen)]);
                } else {
                    const rStep = rk + pitch * (sa * sa);
                    pts.push(cornerPt(-hx, hy, rStep, Math.PI - alpha));
                }
            }
        }
    }

    const finalPts = pts.map(([x, y]) => (
        flip180 ? [cx - x, cy - y] : [cx + x, cy + y]
    ));

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let turnLen = 0;
    for (let i = 0; i < finalPts.length; i++) {
        const [x, y] = finalPts[i];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        if (i > 0) {
            turnLen += Math.hypot(x - finalPts[i - 1][0], y - finalPts[i - 1][1]);
        }
    }

    return {
        d: finalPts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p[0].toFixed(3)} ${p[1].toFixed(3)}`).join(' '),
        pts: finalPts,
        startPt: finalPts[0],
        endPt: finalPts[finalPts.length - 1],
        minX, minY, maxX, maxY,
        turnLen
    };
}

function calcSafeViaRadius(W, S, clearance) {
    const clearanceBound = W / 2 + Math.max(0.06, Math.min(S, clearance > 0 ? clearance : S) * 0.42);
    return Math.min(1.25, clearanceBound, Math.max(W * 0.56, 0.24));
}

function buildFlatSpiralMesh(pts, yCenter, width, thickness, material) {
    const positions = [];
    const indices = [];
    const halfW = Math.max(0.08, width / 2);
    const halfT = Math.max(0.02, thickness / 2);
    const n = pts.length;
    const left = [];
    const right = [];

    for (let i = 0; i < n; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(n - 1, i + 1)];
        let tx = next[0] - prev[0];
        let tz = next[1] - prev[1];
        const len = Math.hypot(tx, tz) || 1;
        tx /= len;
        tz /= len;
        const nx = -tz;
        const nz = tx;
        left.push([pts[i][0] + nx * halfW, pts[i][1] + nz * halfW]);
        right.push([pts[i][0] - nx * halfW, pts[i][1] - nz * halfW]);
    }

    const yTop = yCenter + halfT;
    const yBot = yCenter - halfT;
    for (let i = 0; i < n; i++) {
        positions.push(left[i][0], yTop, left[i][1]);
        positions.push(right[i][0], yTop, right[i][1]);
        positions.push(left[i][0], yBot, left[i][1]);
        positions.push(right[i][0], yBot, right[i][1]);
    }

    for (let i = 0; i < n - 1; i++) {
        const a = i * 4;
        const b = (i + 1) * 4;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
        indices.push(a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
        indices.push(a, a + 2, b, a + 2, b + 2, b);
        indices.push(a + 1, b + 1, a + 3, a + 3, b + 1, b + 3);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return new THREE.Mesh(geom, material);
}

window.render2DFootprint = function () {
    const container = document.getElementById('footprintSvgContainer');
    if (!container || !lastPlanarState) return;
    const s = lastPlanarState;
    const viewLayer = document.getElementById('viewLayerSelect')?.value || 'pri';
    const showDims = document.getElementById('showDimsCheck')?.checked ?? true;

    const isSec = (viewLayer === 'sec' && s.mode === 'transformer');
    const turns = isSec ? s.turnsPerSecLayer : s.turnsPerPriLayer;
    const W = isSec ? s.W_sec_mm : s.W_pri_mm;
    const S = s.S_mm;
    const traceColor = isSec ? '#2979ff' : '#c9332e';

    const innerW = s.Dx_cut;
    const innerH = s.Dy_cut;
    const coreArg = s.mode === 'air_spiral' ? null : s.core;

    const spiral = generateContinuousSpiralPath(0, 0, innerW, innerH, turns, W, S, s.clearance_mm, s.spiralShape, coreArg, isSec);
    const viaOuterR = calcSafeViaRadius(W, S, s.clearance_mm);
    const padMargin = viaOuterR + W * 0.75 + 2.2;

    let minX = spiral.minX - padMargin;
    let minY = spiral.minY - padMargin;
    let maxX = spiral.maxX + padMargin;
    let maxY = spiral.maxY + padMargin;
    if (s.mode !== 'air_spiral') {
        const body = coreBodySize(s.core);
        minX = Math.min(minX, -body.w / 2 - 1.6);
        maxX = Math.max(maxX, body.w / 2 + 1.6);
        minY = Math.min(minY, -body.h / 2 - 1.6);
        maxY = Math.max(maxY, body.h / 2 + 1.6);
    }

    const totalSpanX = Math.max(8, maxX - minX);
    const totalSpanY = Math.max(8, maxY - minY);
    const strokeSilk = Math.max(0.13, Math.min(totalSpanX, totalSpanY) * 0.0055);
    const fontSize = Math.max(1.15, Math.min(innerW * 0.30, totalSpanX * 0.048));

    let cutoutsSvg = '';
    if (s.mode !== 'air_spiral') {
        cutoutsSvg += planarCutoutSvg(s.core, '#dcdca0', strokeSilk);
    } else if (s.spiralShape === 'circular') {
        cutoutsSvg += `<circle cx="0" cy="0" r="${(innerW / 2).toFixed(2)}" fill="none" stroke="#dcdca0" stroke-dasharray="${(strokeSilk * 3).toFixed(2)}" stroke-width="${strokeSilk}"/>`;
    } else {
        cutoutsSvg += `<rect x="${(-innerW / 2).toFixed(2)}" y="${(-innerH / 2).toFixed(2)}" width="${innerW.toFixed(2)}" height="${innerH.toFixed(2)}" fill="none" stroke="#dcdca0" stroke-dasharray="${(strokeSilk * 3).toFixed(2)}" stroke-width="${strokeSilk}"/>`;
    }

    let dimsSvg = '';
    if (showDims) {
        const aw = Math.min(innerW, innerH) * 0.15;
        const isCircleCut = (s.mode !== 'air_spiral' && s.core.centerShape === 'round') || (s.mode === 'air_spiral' && s.spiralShape === 'circular');
        if (isCircleCut) {
            const dStr = `⌀${planarDecimal(innerW, 1)}`;
            dimsSvg = `
            <g stroke="#dcdca0" stroke-width="${strokeSilk}" fill="none">
                <line x1="${(-innerW / 2 + strokeSilk).toFixed(2)}" y1="0" x2="${(innerW / 2 - strokeSilk).toFixed(2)}" y2="0"/>
                <polyline points="${(-innerW / 2 + aw).toFixed(2)},${(-aw * 0.6).toFixed(2)} ${(-innerW / 2 + strokeSilk).toFixed(2)},0 ${(-innerW / 2 + aw).toFixed(2)},${(aw * 0.6).toFixed(2)}"/>
                <polyline points="${(innerW / 2 - aw).toFixed(2)},${(-aw * 0.6).toFixed(2)} ${(innerW / 2 - strokeSilk).toFixed(2)},0 ${(innerW / 2 - aw).toFixed(2)},${(aw * 0.6).toFixed(2)}"/>
            </g>
            <text x="0" y="${(-fontSize * 0.42).toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSize.toFixed(2)}" text-anchor="middle">${dStr}</text>`;
        } else {
            const wStr = planarDecimal(innerW, 1);
            const hStr = planarDecimal(innerH, 1);
            const yHoriz = -innerH * 0.14;
            const yVertText = innerH * 0.22;
            dimsSvg = `
            <g stroke="#dcdca0" stroke-width="${strokeSilk}" fill="none">
                <line x1="${(-innerW / 2 + strokeSilk).toFixed(2)}" y1="${yHoriz.toFixed(2)}" x2="${(innerW / 2 - strokeSilk).toFixed(2)}" y2="${yHoriz.toFixed(2)}"/>
                <polyline points="${(-innerW / 2 + aw).toFixed(2)},${(yHoriz - aw * 0.6).toFixed(2)} ${(-innerW / 2 + strokeSilk).toFixed(2)},${yHoriz.toFixed(2)} ${(-innerW / 2 + aw).toFixed(2)},${(yHoriz + aw * 0.6).toFixed(2)}"/>
                <polyline points="${(innerW / 2 - aw).toFixed(2)},${(yHoriz - aw * 0.6).toFixed(2)} ${(innerW / 2 - strokeSilk).toFixed(2)},${yHoriz.toFixed(2)} ${(innerW / 2 - aw).toFixed(2)},${(aw * 0.6 + yHoriz).toFixed(2)}"/>
                <line x1="0" y1="${(-innerH / 2 + strokeSilk).toFixed(2)}" x2="0" y2="${(innerH / 2 - strokeSilk).toFixed(2)}"/>
                <polyline points="${(-aw * 0.6).toFixed(2)},${(-innerH / 2 + aw).toFixed(2)} 0,${(-innerH / 2 + strokeSilk).toFixed(2)} ${(aw * 0.6).toFixed(2)},${(-innerH / 2 + aw).toFixed(2)}"/>
                <polyline points="${(-aw * 0.6).toFixed(2)},${(innerH / 2 - aw).toFixed(2)} 0,${(innerH / 2 - strokeSilk).toFixed(2)} ${(aw * 0.6).toFixed(2)},${(innerH / 2 - aw).toFixed(2)}"/>
            </g>
            <text x="0" y="${(yHoriz - fontSize * 0.35).toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSize.toFixed(2)}" text-anchor="middle">${wStr}</text>
            <text x="${(-fontSize * 0.48).toFixed(2)}" y="${yVertText.toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSize.toFixed(2)}" text-anchor="middle" transform="rotate(-90, ${(-fontSize * 0.48).toFixed(2)}, ${yVertText.toFixed(2)})">${hStr}</text>`;
        }
    }

    const viaDrillR = viaOuterR * 0.46;

    container.innerHTML = `
    <svg id="planarFootprintSvg" xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(2)} ${minY.toFixed(2)} ${totalSpanX.toFixed(2)} ${totalSpanY.toFixed(2)}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:100%; background:#02101e;">
        <path d="${spiral.d}" fill="none" stroke="${traceColor}" stroke-width="${W.toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${spiral.startPt[0].toFixed(3)}" cy="${spiral.startPt[1].toFixed(3)}" r="${viaOuterR.toFixed(3)}" fill="#d4af37" stroke="#8d6e63" stroke-width="${(strokeSilk * 0.55).toFixed(3)}"/>
        <circle cx="${spiral.startPt[0].toFixed(3)}" cy="${spiral.startPt[1].toFixed(3)}" r="${viaDrillR.toFixed(3)}" fill="#02101e"/>
        <circle cx="${spiral.endPt[0].toFixed(3)}" cy="${spiral.endPt[1].toFixed(3)}" r="${viaOuterR.toFixed(3)}" fill="#d4af37" stroke="#8d6e63" stroke-width="${(strokeSilk * 0.55).toFixed(3)}"/>
        <circle cx="${spiral.endPt[0].toFixed(3)}" cy="${spiral.endPt[1].toFixed(3)}" r="${viaDrillR.toFixed(3)}" fill="#02101e"/>
        ${cutoutsSvg}
        ${dimsSvg}
    </svg>`;
};

// ----------------------------------------------------------------
// 7. 2D KATMAN KESİTİ (PCB STACKUP & NÜVE PENCERESİ)
// ----------------------------------------------------------------
window.render2DStackup = function () {
    const container = document.getElementById('stackupSvgContainer');
    if (!container || !lastPlanarState) return;
    const s = lastPlanarState;

    const W_svg = 760, H_svg = 400;
    const coreColor = "#37474f";
    const fr4Color = "#1b5e20";

    let layersSvg = '';
    const nL = s.layersList.length;
    const pcbTop = 95, pcbBot = 305;
    const layerStep = (pcbBot - pcbTop) / Math.max(1, nL);

    layersSvg += `<rect x="135" y="${pcbTop - 10}" width="350" height="${pcbBot - pcbTop + 20}" rx="4" fill="${fr4Color}" opacity="0.55" stroke="#4caf50" stroke-width="1.2"/>`;

    s.layersList.forEach((l, i) => {
        const y = pcbTop + i * layerStep + layerStep * 0.32;
        const col = l.isPri !== false ? '#e53935' : '#29b6f6';
        const turnsDraw = Math.min(8, Math.max(1, Math.round(l.turns)));
        const leftWinStart = 152, leftWinEnd = 248;
        const rightWinStart = 372, rightWinEnd = 468;
        const pitchL = (leftWinEnd - leftWinStart) / turnsDraw;
        const parTxt = l.isParallelLayer ? ' ||' : '';

        for (let t = 0; t < turnsDraw; t++) {
            const tw = Math.max(4, pitchL * 0.68);
            layersSvg += `<rect x="${(leftWinStart + t * pitchL).toFixed(1)}" y="${y.toFixed(1)}" width="${tw.toFixed(1)}" height="7" rx="1" fill="${col}"/>`;
            layersSvg += `<rect x="${(rightWinStart + t * pitchL).toFixed(1)}" y="${y.toFixed(1)}" width="${tw.toFixed(1)}" height="7" rx="1" fill="${col}"/>`;
        }
        layersSvg += `<text x="498" y="${(y + 6).toFixed(1)}" fill="${col}" font-size="11" font-family="sans-serif" font-weight="bold">${l.layer}: ${l.role} (${l.turns}T${parTxt})</text>`;
    });

    let coreSvg = '';
    if (s.mode !== 'air_spiral') {
        const isEPLT = s.core.assembly === 'EPLT';
        coreSvg = `
            <rect x="90" y="38" width="440" height="38" rx="3" fill="${coreColor}" stroke="#90a4ae"/>
            <rect x="90" y="76" width="45" height="${isEPLT ? 246 : 122}" fill="${coreColor}" stroke="#90a4ae"/>
            <rect x="262" y="76" width="96" height="${isEPLT ? (s.gap_mm > 0 ? 236 : 246) : (s.gap_mm > 0 ? 116 : 124)}" fill="${coreColor}" stroke="#90a4ae"/>
            <rect x="485" y="76" width="45" height="${isEPLT ? 246 : 122}" fill="${coreColor}" stroke="#90a4ae"/>
            <rect x="90" y="324" width="440" height="38" rx="3" fill="${coreColor}" stroke="#90a4ae"/>
            ${isEPLT ? '' : `
                <rect x="90" y="202" width="45" height="122" fill="${coreColor}" stroke="#90a4ae"/>
                <rect x="262" y="${s.gap_mm > 0 ? 208 : 200}" width="96" height="${s.gap_mm > 0 ? 116 : 124}" fill="${coreColor}" stroke="#90a4ae"/>
                <rect x="485" y="202" width="45" height="122" fill="${coreColor}" stroke="#90a4ae"/>
            `}
            <text x="310" y="61" fill="#eceff1" font-size="13" text-anchor="middle" font-weight="bold">${s.core.name} (${s.core.assembly}) - ${planarT('planar_stackup_center', 'Center-leg cross-section')}</text>
        `;
    }

    const secConnSuffix = (s.mode === 'transformer' && s.secParallelFactor > 1) ? ` (${s.secParallelFactor}P Sec)` : '';
    const stackLabel = (s.mode === 'air_spiral' ? 'AIR-CORE (2L)' : (s.interleaving || 'interleaved').toUpperCase() + secConnSuffix);

    container.innerHTML = `
        <svg viewBox="0 0 ${W_svg} ${H_svg}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:100%;">
            ${coreSvg}
            ${layersSvg}
            <text x="380" y="385" fill="#ffb74d" font-size="12" text-anchor="middle">${planarT('planar_stackup_footer', 'Stack: {mode} | PCB thickness ≈ {t} mm | Copper: {cu} µm').replace('{mode}', stackLabel).replace('{t}', (s.totalPcbThick_mm || 1.6).toFixed(2)).replace('{cu}', (s.t_cu_um || 35).toFixed(0))}</text>
        </svg>
    `;
};

// ----------------------------------------------------------------
// 8. 3D PLANAR TRAFO & PCB MODELLEME (THREE.JS + EXPLODE + X-RAY)
// ----------------------------------------------------------------
function ensureCCW2D(pts) {
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
        area += p1[0] * p2[1] - p2[0] * p1[1];
    }
    return area >= 0 ? pts : pts.slice().reverse();
}

window.render3DPlanarModel = async function () {
    if (!lastPlanarState) return;
    try {
        if (typeof window.loadThreeJS === 'function') await window.loadThreeJS();
    } catch (e) {
        console.error("Three.js yüklenemedi:", e);
        return;
    }
    if (typeof THREE === 'undefined') return;

    const host = document.getElementById('planar3DCanvas');
    if (!host) return;

    if (p3dAnimId) cancelAnimationFrame(p3dAnimId);
    if (p3dRenderer) p3dRenderer.dispose();
    host.innerHTML = '';

    const s = lastPlanarState;
    const scene = new THREE.Scene();
    p3dScene = scene;

    const w = host.clientWidth || 500;
    const h = host.clientHeight || 430;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 1000);
    p3dCamera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
    p3dRenderer = renderer;

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const dir1 = new THREE.DirectionalLight(0xffffff, 0.85);
    dir1.position.set(35, 60, 45);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0x90caf9, 0.35);
    dir2.position.set(-40, -30, -30);
    scene.add(dir2);

    const Dx = s.core.Dx || 7.6;
    const Dy = s.core.centerShape === 'round' ? Dx : (s.core.C || s.core.Dy || 25);
    const B_set = s.core.B_set || 16;
    const F_win = s.core.F_win || 8.5;
    const backThick = Math.max(1.5, (B_set - F_win) / 2);

    const coreArg = s.mode === 'air_spiral' ? null : s.core;
    const topLayerInfo = s.layersList[0] || { turns: s.turnsPerPriLayer, W: s.W_pri_mm, isPri: true };
    const botLayerInfo = s.layersList.length > 1 ? s.layersList[s.layersList.length - 1] : null;

    const topSpiral = generateContinuousSpiralPath(0, 0, s.Dx_cut, s.Dy_cut, topLayerInfo.turns, topLayerInfo.W, s.S_mm, s.clearance_mm, s.spiralShape, coreArg, topLayerInfo.isPri === false);
    const botSpiral = (s.mode !== 'air_spiral' && botLayerInfo && botLayerInfo.turns > 0)
        ? generateContinuousSpiralPath(0, 0, s.Dx_cut, s.Dy_cut, botLayerInfo.turns, botLayerInfo.W, s.S_mm, s.clearance_mm, s.spiralShape, coreArg, botLayerInfo.isPri === false)
        : null;

    const body = coreBodySize(s.core);
    const tracePad = Math.max(s.W_pri_mm, s.W_sec_mm || 0) / 2 + 2.4;
    let pcbHalfW = Math.max(body.w / 2 + 3.2, Math.abs(topSpiral.minX), Math.abs(topSpiral.maxX)) + tracePad;
    let pcbHalfL = Math.max(body.h / 2 + 3.2, Math.abs(topSpiral.minY), Math.abs(topSpiral.maxY)) + tracePad;
    if (botSpiral) {
        pcbHalfW = Math.max(pcbHalfW, Math.abs(botSpiral.minX) + tracePad, Math.abs(botSpiral.maxX) + tracePad);
        pcbHalfL = Math.max(pcbHalfL, Math.abs(botSpiral.minY) + tracePad, Math.abs(botSpiral.maxY) + tracePad);
    }
    const pcbW = pcbHalfW * 2;
    const pcbL = pcbHalfL * 2;
    const pcbThick = Math.min(F_win * 0.85, Math.max(1.4, s.totalPcbThick_mm || 1.6));
    const cuThick = Math.max(0.05, (s.t_cu_um || 70) / 1000);

    const pcbGroup = new THREE.Group();
    const boardShape = new THREE.Shape();
    boardShape.moveTo(-pcbW / 2, -pcbL / 2);
    boardShape.lineTo(pcbW / 2, -pcbL / 2);
    boardShape.lineTo(pcbW / 2, pcbL / 2);
    boardShape.lineTo(-pcbW / 2, pcbL / 2);
    boardShape.closePath();

    if (s.mode !== 'air_spiral') {
        if (s.core.centerShape === 'round') {
            const hole = new THREE.Path();
            hole.absarc(0, 0, Dx / 2 + PCB_SLOT_TOL, 0, Math.PI * 2, true);
            boardShape.holes.push(hole);
        } else {
            const hole = new THREE.Path();
            const hw = Dx / 2 + PCB_SLOT_TOL, hh = Dy / 2 + PCB_SLOT_TOL;
            hole.moveTo(-hw, -hh); hole.lineTo(-hw, hh); hole.lineTo(hw, hh); hole.lineTo(hw, -hh); hole.closePath();
            boardShape.holes.push(hole);
        }
        planarLegPolygons(s.core, PCB_SLOT_TOL).forEach((pts) => {
            const cwPts = ensureCCW2D(pts).slice().reverse();
            const hPath = new THREE.Path();
            hPath.moveTo(cwPts[0][0], cwPts[0][1]);
            for (let i = 1; i < cwPts.length; i++) hPath.lineTo(cwPts[i][0], cwPts[i][1]);
            hPath.closePath();
            boardShape.holes.push(hPath);
        });
    }

    const pcbGeom = new THREE.ExtrudeGeometry(boardShape, { depth: pcbThick, bevelEnabled: false });
    pcbGeom.rotateX(Math.PI / 2);
    pcbGeom.translate(0, pcbThick / 2, 0);
    const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0d5c2f, roughness: 0.45, metalness: 0.15 });
    pcbGroup.add(new THREE.Mesh(pcbGeom, pcbMat));

    const copperMatPri = new THREE.MeshStandardMaterial({ color: 0xd96b38, roughness: 0.3, metalness: 0.85, side: THREE.DoubleSide });
    const copperMatSec = new THREE.MeshStandardMaterial({ color: 0x4fc3f7, roughness: 0.3, metalness: 0.75, side: THREE.DoubleSide });
    const padMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.25, metalness: 0.9 });

    const addSpiralOnBoard = (spiral, yCenter, width, mat) => {
        const group = new THREE.Group();
        group.add(buildFlatSpiralMesh(spiral.pts, yCenter, width, cuThick, mat));
        const viaR = calcSafeViaRadius(width, s.S_mm, s.clearance_mm);
        const viaGeom = new THREE.CylinderGeometry(viaR, viaR, pcbThick + cuThick * 2.2, 18);
        const viaMesh = new THREE.Mesh(viaGeom, padMat);
        viaMesh.position.set(spiral.startPt[0], 0, spiral.startPt[1]);
        group.add(viaMesh);
        const padGeom = new THREE.CylinderGeometry(viaR, viaR, cuThick * 1.5, 18);
        const endPad = new THREE.Mesh(padGeom, padMat);
        endPad.position.set(spiral.endPt[0], yCenter, spiral.endPt[1]);
        group.add(endPad);
        return group;
    };

    pcbGroup.add(addSpiralOnBoard(topSpiral, pcbThick / 2 + cuThick / 2, topLayerInfo.W, topLayerInfo.isPri !== false ? copperMatPri : copperMatSec));
    if (botSpiral && botLayerInfo) {
        pcbGroup.add(addSpiralOnBoard(botSpiral, -pcbThick / 2 - cuThick / 2, botLayerInfo.W, botLayerInfo.isPri !== false ? copperMatPri : copperMatSec));
    }
    scene.add(pcbGroup);

    p3dParts = { topCore: null, botCore: null, pcbGroup, coreMats: [] };
    if (s.mode !== 'air_spiral') {
        const xray = document.getElementById('xrayCoreCheck')?.checked || false;
        const ferriteMat = new THREE.MeshStandardMaterial({
            color: 0x4a5360, roughness: 0.48, metalness: 0.28,
            transparent: xray, opacity: xray ? 0.35 : 1.0
        });
        p3dParts.coreMats = [ferriteMat];

        const makeExtrudedY = (pts2d, height, yCenter) => {
            const ccw = ensureCCW2D(pts2d);
            const sh = new THREE.Shape();
            sh.moveTo(ccw[0][0], ccw[0][1]);
            for (let i = 1; i < ccw.length; i++) sh.lineTo(ccw[i][0], ccw[i][1]);
            sh.closePath();
            const geom = new THREE.ExtrudeGeometry(sh, { depth: height, bevelEnabled: false });
            geom.rotateX(Math.PI / 2);
            geom.translate(0, yCenter + height / 2, 0);
            return new THREE.Mesh(geom, ferriteMat);
        };

        const backOutline = s.core.family === 'RM'
            ? rmBodyOutlinePoints(s.core, 0)
            : (s.core.centerShape === 'round'
                ? roundedRectOutline(s.core.A / 2, s.core.C / 2, coreCornerRadius(s.core), 7)
                : [[-s.core.A / 2, -s.core.C / 2], [s.core.A / 2, -s.core.C / 2], [s.core.A / 2, s.core.C / 2], [-s.core.A / 2, s.core.C / 2]]);
        const legPolysZeroTol = planarLegPolygons(s.core, 0);

        const buildCoreHalf = (isTop, isFlatPlate) => {
            const g = new THREE.Group();
            const dir = isTop ? 1 : -1;
            const legH = isFlatPlate ? 0 : (s.core.assembly === 'EPLT' ? F_win : F_win / 2);

            g.add(makeExtrudedY(backOutline, backThick, dir * (legH + backThick / 2)));

            if (!isFlatPlate && legH > 0) {
                const centerLegH = Math.max(0.2, legH - (s.gap_mm || 0) / 2);
                const centerGeom = s.core.centerShape === 'round'
                    ? new THREE.CylinderGeometry(Dx / 2, Dx / 2, centerLegH, 36)
                    : new THREE.BoxGeometry(Dx, centerLegH, Dy);
                const cMesh = new THREE.Mesh(centerGeom, ferriteMat);
                cMesh.position.y = dir * (legH - centerLegH / 2);
                g.add(cMesh);

                legPolysZeroTol.forEach(poly => {
                    g.add(makeExtrudedY(poly, legH, dir * (legH / 2)));
                });
            }
            return g;
        };

        const isEPLT = (s.core.assembly === 'EPLT');
        p3dParts.topCore = buildCoreHalf(true, false);
        p3dParts.botCore = buildCoreHalf(false, isEPLT);
        scene.add(p3dParts.topCore, p3dParts.botCore);
    }

    const explodeVal = parseFloat(document.getElementById('explodeRange')?.value || 22);
    update3DExplode(explodeVal);

    const modelBox = new THREE.Box3().setFromObject(scene);
    const modelSize = modelBox.getSize(new THREE.Vector3());
    const maxD = Math.max(modelSize.x, modelSize.y, modelSize.z, pcbW, pcbL, 20);
    camera.position.set(maxD * 0.95, maxD * 0.78, maxD * 1.05);
    camera.lookAt(0, 0, 0);

    p3dControls = new THREE.OrbitControls(camera, renderer.domElement);
    p3dControls.enableDamping = true;

    const animate = () => {
        p3dAnimId = requestAnimationFrame(animate);
        if (document.getElementById('autoRotate3DCheck')?.checked) {
            scene.rotation.y += 0.0035;
        }
        p3dControls.update();
        renderer.render(scene, camera);
    };
    animate();

    if (!window._planar3DResizeBound) {
        window._planar3DResizeBound = true;
        window.addEventListener('resize', () => {
            const canvasHost = document.getElementById('planar3DCanvas');
            if (!canvasHost || !p3dRenderer || !p3dCamera) return;
            const nw = canvasHost.clientWidth || 500;
            const nh = canvasHost.clientHeight || 430;
            p3dCamera.aspect = nw / Math.max(nh, 1);
            p3dCamera.updateProjectionMatrix();
            p3dRenderer.setSize(nw, nh);
        });
    }
};

window.update3DExplode = function (val) {
    const offset = (parseFloat(val) || 0) * 0.16;
    if (p3dParts.topCore) p3dParts.topCore.position.y = offset;
    if (p3dParts.botCore) p3dParts.botCore.position.y = -offset;
};

window.toggle3DXray = function (enabled) {
    p3dParts.coreMats.forEach(m => {
        m.transparent = enabled;
        m.opacity = enabled ? 0.32 : 1.0;
        m.needsUpdate = true;
    });
};

// ----------------------------------------------------------------
// 9. GRAFİKLER (CHART.JS)
// ----------------------------------------------------------------
function updateCharts() {
    const s = lastPlanarState;
    if (!s || typeof Chart === 'undefined') return;

    const labelsN = [], dataL = [], dataR = [];
    const maxN = Math.min(35, Math.max(8, s.maxTurnsFit));
    for (let n = 1; n <= maxN; n++) {
        if (s.mode === 'air_spiral') {
            const sp = calcMohanSpiral(n, s.d_out_mm, s.W_pri_mm, s.S_mm, s.spiralShape);
            if (!sp.valid) break;
            labelsN.push(n);
            dataL.push(Number(sp.L_uH.toFixed(3)));
            const rdc = (RHO_CU_20 * (sp.length_mm * 1e-3)) / ((s.W_pri_mm * 1e-3) * (s.t_cu_um * 1e-6));
            dataR.push(Number(rdc.toFixed(3)));
        } else {
            labelsN.push(n);
            const AL_eff = s.L_uH / Math.max(1, s.N1 * s.N1);
            dataL.push(Number((n * n * AL_eff).toFixed(2)));
            const unitR = (s.R_dc_pri_mOhm / 1000) / Math.max(1, s.N1);
            dataR.push(Number((n * unitR).toFixed(4)));
        }
    }

    if (chartTurns) chartTurns.destroy();
    chartTurns = new Chart(document.getElementById('turnsSweepChart'), {
        type: 'line',
        data: {
            labels: labelsN,
            datasets: [
                { label: planarT('planar_chart_L', 'Inductance (µH)'), data: dataL, borderColor: '#00AEEF', yAxisID: 'y', tension: 0.25 },
                { label: planarT('planar_chart_Rdc', 'DC Resistance (Ω)'), data: dataR, borderColor: '#ffb74d', borderDash: [5, 4], yAxisID: 'y1', tension: 0.25 }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: '#e0e0e0' } } },
            scales: {
                x: { ticks: { color: '#aaa' }, title: { display: true, text: planarT('planar_chart_turns', 'Turns (N)'), color: '#aaa' } },
                y: { position: 'left', ticks: { color: '#00AEEF' } },
                y1: { position: 'right', ticks: { color: '#ffb74d' }, grid: { drawOnChartArea: false } }
            }
        }
    });

    const freqs = [25, 50, 100, 250, 500, 1000, 2000, 5000];
    const racCurve = freqs.map(fk => {
        const f = fk * 1000;
        const delta = Math.sqrt(RHO_CU_20 / (Math.PI * f * MU0));
        const fr = calcPlanarDowellFr(s.t_cu_um * 1e-6, delta, s.W_pri_mm / (s.W_pri_mm + s.S_mm), s.interleaving === 'interleaved' ? 1 : 2);
        const baseR = s.mode === 'air_spiral' ? s.R_dc_mOhm : s.R_dc_pri_mOhm;
        return Number((baseR * fr).toFixed(2));
    });

    if (chartFreq) chartFreq.destroy();
    chartFreq = new Chart(document.getElementById('freqRacChart'), {
        type: 'line',
        data: {
            labels: freqs.map(f => f >= 1000 ? `${f / 1000}M` : `${f}k`),
            datasets: [{ label: 'R_AC (mΩ)', data: racCurve, borderColor: '#ffb74d', backgroundColor: 'rgba(255,183,77,0.15)', fill: true, tension: 0.3 }]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: '#e0e0e0' } } },
            scales: {
                x: { ticks: { color: '#aaa' } },
                y: { ticks: { color: '#ffb74d' } }
            }
        }
    });

    const baseLlk = Math.max(0.02, s.L_lk_uH * (s.interleaving === 'interleaved' ? 4 : (s.interleaving === 'sandwich' ? 1.8 : 1)));
    const basePcu = Math.max(0.05, s.P_cu_W * (s.interleaving === 'interleaved' ? 2.4 : (s.interleaving === 'sandwich' ? 1.4 : 1)));

    if (chartInterleave) chartInterleave.destroy();
    chartInterleave = new Chart(document.getElementById('interleavingChart'), {
        type: 'bar',
        data: {
            labels: [planarT('planar_chart_sep', 'Separated (P-P-S-S)'), planarT('planar_chart_sand', 'Sandwich (P-S-S-P)'), planarT('planar_chart_int', 'Interleaved (P-S-P-S)')],
            datasets: [
                { label: planarT('planar_chart_llk', 'Leakage L (µH)'), data: [baseLlk.toFixed(3), (baseLlk * 0.45).toFixed(3), (baseLlk * 0.22).toFixed(3)], backgroundColor: '#4fc3f7' },
                { label: planarT('planar_chart_pcu', 'Copper loss (W)'), data: [basePcu.toFixed(2), (basePcu * 0.62).toFixed(2), (basePcu * 0.41).toFixed(2)], backgroundColor: '#81c784' }
            ]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: '#e0e0e0' } } },
            scales: {
                x: { ticks: { color: '#aaa' } },
                y: { ticks: { color: '#e0e0e0' } }
            }
        }
    });
}

// ----------------------------------------------------------------
// 10. STANDART MOD TABLOSU & FIREBASE ADVANCED AI ENTEGRASYONU
// ----------------------------------------------------------------
function installPlanarApiInterceptor() {
    if (!window.apiService || window.apiService._planarPatched) return;
    const origSingle = window.apiService.runSmpsOptimizationSingle.bind(window.apiService);

    window.apiService.runSmpsOptimizationSingle = async function (payload) {
        let isIsolatedPlanarTrafo = false;

        if (window._pageType === 'planar' && lastPlanarState) {
            const s = lastPlanarState;
            const isFly = (s.mode === 'transformer' && s.topo === 'flyback');
            const isInd = (s.mode !== 'transformer');
            isIsolatedPlanarTrafo = (!isFly && !isInd);

            const f_sw_hz = (payload.f_sw_khz || (s.f_Hz / 1000) || 250) * 1000;
            const D_used = s.D_max || 0.48;
            const vinNom = s.vinNom || payload.vin_nom || 48;
            const vinMin = s.vinMin || vinNom;

            payload.isPlanar = true;
            payload.calculateSwitches = false;
            payload.pri_Irms = s.I_pri_rms || 1;
            payload.sec_Irms = s.I_sec_rms || 1;
            payload.coilWire_Irms = s.I_pri_rms || 1;

            if (isIsolatedPlanarTrafo) {
                payload.topology = (s.topo === 'forward') ? 'forward' : 'bridge';
                payload.D_switch = (s.topo === 'forward') ? D_used : 0.5;
                payload.volt_sec = (s.topo === 'half_bridge')
                    ? ((vinNom / 2) * (D_used / f_sw_hz))
                    : ((s.topo === 'forward' ? vinMin : vinNom) * (D_used / f_sw_hz));
                payload.turnsRatio = s.turnsRatio || 1;

                payload.hasVeOpt = true;
                payload.veOpt = s.VeOpt_mm3 || payload.veOpt || 1000;
                payload.trafoGapReq = "ungapped_only";

                payload.hasWmax = false;
                payload.wmax = 0;
                payload.L_H = 0;
                payload.deltaIL = 0;
                payload.isFlyback = false;
                payload.isCoilOnly = false;
                payload.isTransformerWithCoil = false;

                payload.sw_Vmax = (s.topo === 'forward') ? (s.vinMax || vinNom) * 2 : (s.vinMax || vinNom);
                payload.sw_Irms = (s.topo === 'forward') ? s.I_pri_rms : (s.I_pri_rms / Math.SQRT2);
            } else if (isFly) {
                payload.topology = 'flyback';
                payload.D_switch = D_used;
                payload.volt_sec = vinMin * (D_used / f_sw_hz);
                payload.turnsRatio = s.turnsRatio || 1;

                payload.hasVeOpt = false;
                payload.veOpt = 0;
                payload.hasWmax = true;
                payload.wmax = s.Wmax_uWs || 50;
                payload.L_H = (s.L_uH || 10) * 1e-6;
                payload.trafoGapReq = "gapped_only";
                payload.isFlyback = true;
                payload.isCoilOnly = false;
                payload.isTransformerWithCoil = false;
            } else {
                payload.topology = 'buck';
                payload.turnsRatio = 0;
                payload.hasVeOpt = false;
                payload.veOpt = 0;
                payload.hasWmax = true;
                payload.wmax = s.Wmax_uWs || 50;
                payload.L_H = (s.L_uH || 10) * 1e-6;
                payload.coilGapReq = "gapped_only";
                payload.isFlyback = false;
                payload.isCoilOnly = true;
                payload.isTransformerWithCoil = false;
            }

            payload.planarConfig = {
                pcbLayers: s.pcbLayers,
                copperOz: parseFloat(document.getElementById('copperOz')?.value) || 2,
                traceSpacing_mm: s.S_mm,
                coreClearance_mm: s.clearance_mm,
                prepreg_mm: s.h_ins_mm,
                interleaving: s.interleaving,
                secConnectionMode: s.secConnMode
            };
        }

        const response = await origSingle(payload);

        if (isIsolatedPlanarTrafo && response && response.data) {
            response.data.coilCores = [];
            response.data.coilWires = [];
            response.data.switches = [];
            if (Array.isArray(response.data.trafoCores)) {
                response.data.trafoCores.forEach(c => {
                    if (!c.gap_is_builtin) {
                        c.gap_mm = 0;
                        c.required_gap_mm = 0;
                    }
                });
            }
        }

        return response;
    };
    window.apiService._planarPatched = true;
}

window.openSelectedPlanarTable = function () {
    if (!lastPlanarState) hesapla(false);
    const s = lastPlanarState;
    syncAdvancedOptimizerDomFlags(s);

    const mode = document.querySelector('input[name="coreSelectionMode"]:checked')?.value || 'standard';

    if (mode === 'advanced') {
        if (typeof window.openAdvancedPreCheck === 'function') {
            const isFly = (s.mode === 'transformer' && s.topo === 'flyback');
            const isIsoTrafo = (s.mode === 'transformer' && !isFly);
            const modalType = isIsoTrafo ? 'trafo_coil' : (isFly ? 'flyback' : 'single');
            window.openAdvancedPreCheck(modalType);

            if (isIsoTrafo) {
                const coilChk = document.getElementById('hasCustomCore_Coil');
                const coilParams = document.getElementById('customCoreParams_Coil');
                if (coilChk && coilChk.parentElement) coilChk.parentElement.style.display = 'none';
                if (coilParams) coilParams.style.display = 'none';
            }
        } else if (typeof window.openAdvancedTable === 'function') {
            window.openAdvancedTable();
        }
        return;
    }

    const f_khz = (s.f_Hz || 250000) / 1000;
    const B_target_T = Math.min((s.mat?.Bsat || 0.41) * 0.65, 0.22 * Math.pow(100 / Math.max(f_khz, 50), 0.35));
    const v_turns = (s.topo === 'flyback' || s.topo === 'forward')
        ? (s.vinMin || 36)
        : (s.topo === 'half_bridge' ? (s.vinNom || 48) / 2 : (s.vinNom || 48));
    const D_used = s.D_max || 0.48;

    const rowsHtml = PLANAR_CORE_CATALOG.filter(c => c.id !== 'CUSTOM').map((c, i) => {
        const winHalf = (c.E - c.Dx) / 2 - 2 * PCB_SLOT_TOL - 2 * s.clearance_mm;
        const N1_raw = Math.max(1, Math.ceil((v_turns * D_used) / (2 * s.f_Hz * B_target_T * (c.Ae * 1e-6))));
        const N2_c = Math.max(1, Math.ceil(N1_raw / Math.max(0.2, s.turnsRatio)));
        const N1_c = Math.max(N1_raw, Math.round(N2_c * s.turnsRatio));
        const fits = winHalf > 1.0 && (s.totalPcbThick_mm || 1.6) <= c.F_win;
        const badge = fits
            ? `<span class="badge bg-success">${planarT('planar_fit_ok', 'Fits')}</span>`
            : `<span class="badge bg-danger">${planarT('planar_fit_tight', 'Window tight')}</span>`;
        const bSize = coreBodySize(c);

        return `
            <tr style="cursor:pointer;" onclick="selectCatalogPlanarCore('${c.id}')">
                <td>${i + 1}</td>
                <td class="fw-bold text-info">${c.name}</td>
                <td>${c.mfg}</td>
                <td>${c.Ae}</td>
                <td>${c.Ve}</td>
                <td>${c.AL}</td>
                <td>${bSize.w.toFixed(1)} × ${bSize.h.toFixed(1)} × ${c.B_set}</td>
                <td class="text-warning fw-bold">${N1_c} / ${N2_c}</td>
                <td>${badge}</td>
            </tr>`;
    }).join('');

    const html = `
        <div class="p-2">
            <p class="small text-muted mb-2">${planarT('planar_modal_hint', 'Click any planar core in the table to apply it to the design and the 2D/3D model.')}</p>
            <div class="table-responsive">
                <table class="table table-dark table-hover table-bordered text-center align-middle" style="font-size:13px;">
                    <thead>
                        <tr class="text-warning">
                            <th>#</th><th>${planarT('planar_th_core', 'Planar core')}</th><th>${planarT('planar_th_mfg', 'Manufacturer')}</th><th>Ae (mm²)</th><th>Ve (mm³)</th>
                            <th>AL (nH)</th><th>${planarT('planar_th_size', 'Outer size A×C×B (mm)')}</th><th>${planarT('planar_th_n', 'Estimated N1/N2')}</th><th>${planarT('planar_th_status', 'Status')}</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        </div>`;

    document.getElementById('coreModalTitle').innerText = planarT('planar_modal_title', 'Standard Planar Core Catalog (ELP / EQ / ER / ILP)');
    document.getElementById('modalDynamicBody').innerHTML = html;
    if (typeof UIModal !== 'undefined') UIModal.showSafeModal();
};

window.selectCatalogPlanarCore = function (coreId) {
    document.getElementById('planarCorePreset').value = coreId;
    onCorePresetChange();
    const modalEl = document.getElementById('coreSelectionModal');
    if (modalEl && typeof bootstrap !== 'undefined') {
        bootstrap.Modal.getInstance(modalEl)?.hide();
    }
};

// ----------------------------------------------------------------
// 11. SVG VE ÇOK KATMANLI KiCad (.kicad_mod) FOOTPRINT DIŞA AKTARIM
// ----------------------------------------------------------------
window.exportPlanarSVG = function () {
    const svgEl = document.getElementById('planarFootprintSvg');
    if (!svgEl) return;
    const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Planar_Footprint_${lastPlanarState?.core?.name?.replace(/\W+/g, '_') || 'PCB'}.svg`;
    a.click();
    URL.revokeObjectURL(url);
};

window.exportKiCadFootprint = function () {
    if (!lastPlanarState) return;
    const s = lastPlanarState;
    const fpName = `ATAQ_Planar_${(s.core?.name || 'Spiral').replace(/\W+/g, '_')}`;
    const hw = s.Dx_cut / 2;
    const hh = s.Dy_cut / 2;
    const coreArg = s.mode === 'air_spiral' ? null : s.core;
    const body = coreBodySize(s.core);

    let kicad = `(footprint "${fpName}" (version 20221018) (generator "ATAQ_Planar_Tool")\n`;
    kicad += `  (layer "F.Cu")\n`;
    kicad += `  (fp_text reference "TR1" (at 0 ${(-body.h / 2 - 4.5).toFixed(2)}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))\n`;
    kicad += `  (fp_text value "${fpName}" (at 0 ${(body.h / 2 + 4.5).toFixed(2)}) (layer "F.Fab") (effects (font (size 1 1) (thickness 0.15))))\n`;

    if (s.mode !== 'air_spiral') {
        if (s.core.family === 'RM') {
            const fabPts = rmBodyOutlinePoints(s.core, 0);
            const closedFab = [...fabPts, fabPts[0]].map(p => `(xy ${p[0].toFixed(3)} ${p[1].toFixed(3)})`).join(' ');
            kicad += `  (fp_poly (pts ${closedFab}) (stroke (width 0.12) (type solid)) (fill none) (layer "F.Fab"))\n`;
        } else {
            kicad += `  (fp_rect (start ${(-body.w / 2).toFixed(3)} ${(-body.h / 2).toFixed(3)}) (end ${(body.w / 2).toFixed(3)} ${(body.h / 2).toFixed(3)}) (stroke (width 0.12) (type solid)) (fill none) (layer "F.Fab"))\n`;
        }

        if (s.core.centerShape === 'round') {
            kicad += `  (fp_circle (center 0 0) (end ${hw.toFixed(3)} 0) (stroke (width 0.15) (type solid)) (fill none) (layer "Edge.Cuts"))\n`;
        } else {
            kicad += `  (fp_rect (start ${(-hw).toFixed(3)} ${(-hh).toFixed(3)}) (end ${hw.toFixed(3)} ${hh.toFixed(3)}) (stroke (width 0.15) (type solid)) (fill none) (layer "Edge.Cuts"))\n`;
        }

        planarLegPolygons(s.core, PCB_SLOT_TOL).forEach((pts) => {
            const closed = [...pts, pts[0]].map(p => `(xy ${p[0].toFixed(3)} ${p[1].toFixed(3)})`).join(' ');
            kicad += `  (fp_poly (pts ${closed}) (stroke (width 0.15) (type solid)) (fill none) (layer "Edge.Cuts"))\n`;
        });
    }

    // Tablodaki tüm PCB katmanlarını (F.Cu, In1.Cu..InN.Cu, B.Cu) gerçek tur sayılarıyla çiz
    const nLayers = s.layersList.length;
    let firstPriSpiral = null;
    let firstSecSpiral = null;

    s.layersList.forEach((l, idx) => {
        if (s.mode === 'air_spiral' && idx > 0) return;
        const kiLayer = idx === 0 ? 'F.Cu' : (idx === nLayers - 1 ? 'B.Cu' : `In${idx}.Cu`);
        const isSec = (l.isPri === false);
        const sp = generateContinuousSpiralPath(0, 0, s.Dx_cut, s.Dy_cut, l.turns, l.W, s.S_mm, s.clearance_mm, s.spiralShape, coreArg, isSec);
        if (!isSec && !firstPriSpiral) firstPriSpiral = sp;
        if (isSec && !firstSecSpiral) firstSecSpiral = sp;

        for (let i = 1; i < sp.pts.length; i++) {
            const [x1, y1] = sp.pts[i - 1];
            const [x2, y2] = sp.pts[i];
            kicad += `  (fp_line (start ${x1.toFixed(3)} ${y1.toFixed(3)}) (end ${x2.toFixed(3)} ${y2.toFixed(3)}) (stroke (width ${l.W.toFixed(3)}) (type solid)) (layer "${kiLayer}"))\n`;
        }
    });

    if (firstPriSpiral) {
        const viaPriD = calcSafeViaRadius(s.W_pri_mm, s.S_mm, s.clearance_mm) * 2;
        const drillPriD = Math.max(0.25, viaPriD * 0.46);
        kicad += `  (pad "P1" thru_hole circle (at ${firstPriSpiral.endPt[0].toFixed(3)} ${firstPriSpiral.endPt[1].toFixed(3)}) (size ${viaPriD.toFixed(3)} ${viaPriD.toFixed(3)}) (drill ${drillPriD.toFixed(3)}) (layers "*.Cu" "*.Mask"))\n`;
        kicad += `  (pad "P2" thru_hole circle (at ${firstPriSpiral.startPt[0].toFixed(3)} ${firstPriSpiral.startPt[1].toFixed(3)}) (size ${viaPriD.toFixed(3)} ${viaPriD.toFixed(3)}) (drill ${drillPriD.toFixed(3)}) (layers "*.Cu" "*.Mask"))\n`;
    }

    if (s.mode === 'transformer' && firstSecSpiral) {
        const viaSecD = calcSafeViaRadius(s.W_sec_mm, s.S_mm, s.clearance_mm) * 2;
        const drillSecD = Math.max(0.25, viaSecD * 0.46);
        kicad += `  (pad "S1" thru_hole circle (at ${firstSecSpiral.endPt[0].toFixed(3)} ${firstSecSpiral.endPt[1].toFixed(3)}) (size ${viaSecD.toFixed(3)} ${viaSecD.toFixed(3)}) (drill ${drillSecD.toFixed(3)}) (layers "*.Cu" "*.Mask"))\n`;
        kicad += `  (pad "S2" thru_hole circle (at ${firstSecSpiral.startPt[0].toFixed(3)} ${firstSecSpiral.startPt[1].toFixed(3)}) (size ${viaSecD.toFixed(3)} ${viaSecD.toFixed(3)}) (drill ${drillSecD.toFixed(3)}) (layers "*.Cu" "*.Mask"))\n`;
    }

    kicad += `)\n`;

    const blob = new Blob([kicad], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fpName}.kicad_mod`;
    a.click();
    URL.revokeObjectURL(url);
};