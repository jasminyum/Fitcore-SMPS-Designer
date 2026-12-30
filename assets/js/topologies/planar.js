// ================================================================
// PLANAR TRANSFORMER
// SPDX-License-Identifier: AGPL-3.0-only
// ================================================================

'use strict';

window._pageType = 'planar';

function getPlanarLang() {
    const l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    return (l === 'tr' || l === 'de') ? l : 'en';
}

const PLANAR_I18N_EXT = {
    tr: {
        planar_ve_core_lbl: 'Ve (nüve)',
        planar_ve_min_lbl: 'Ve(min)',
        planar_j_lbl: 'J (RMS)',
        planar_dt_lbl: 'ΔT (tahmini)',
        planar_chart_llk_nh: 'Kaçak L_lk (nH)',
        planar_chart_cww_pf: 'Kapasitans C_ww (pF)',
        planar_tradeoff_note: '{mode}: L_lk = {llk} nH | P_cu = {pcu} W | C_ww = {cww} pF (düşük L_lk ↔ yüksek dv/dt ortak-mod EMI ödünleşimi)',
        planar_gain_pwm_ok: 'Vmax@{vmin}V: {vmax} V ✓',
        planar_gain_pwm_low: 'Vmax@{vmin}V: {vmax} V < {vout} V ⚠',
        planar_gain_llc_ok: 'LLC Mg: {mmin}–{mmax}× ✓',
        planar_gain_llc_high: 'LLC Mg,max@{vmin}V: {mmax}× (>1.5×) ⚠',
        planar_gain_dab_info: 'DAB M_nom: {mnom}× · L_ser,max: {lmax} µH',
        planar_alert_pwm_vinmin: 'Min. giriş gerilimi uyarısı ({topo}): Vin,min = {vmin} V ve D_max = {dmax} ile mevcut N1:{n1}/N2:{n2} (n={n}) sarım oranı en fazla {vmax} V çıkış verebilir (Hedef: {vout} V). Regülasyon için n ≤ {nmax} olmalı veya rezonans kazançlı LLC topolojisi seçilmelidir.',
        planar_alert_fwd_duty: 'Forward görev oranı uyarısı: D_max = {dmax} > 0.50 seçildi; çekirdek sıfırlama (reset) doyumu yaşamamak için Active-Clamp veya uygun reset sargısı gereklidir.',
        planar_alert_llc_gain: 'LLC kazanç uyarısı: Vin,min = {vmin} V noktasında gereken rezonans tankı kazancı Mg,max = {mmax}× (> 1.50×). Bu kazanç için düşük Ln = Lm/Lr oranı ve hava boşluklu Lm gerekir.',
        planar_alert_dab_lext: 'DAB seri endüktans notu: Vin,min = {vmin} V altında {pout} W güç için maks. seri endüktans {lmax} µH (önerilen L_ser ≈ {lopt} µH). Doğal L_lk = {llk} µH düşük olduğundan harici seri bobin eklenmelidir.',
        planar_gap_inline_warn: '⚠ Flyback için Air Gap > 0 girilmelidir (Önerilen ≈ {g} mm)',
        planar_gap_ind_inline_warn: '⚠ Bobin için Air Gap > 0 girilmelidir (Önerilen ≈ {g} mm)',
        planar_reason_flyback_no_gap: 'Flyback trafosunda enerji depolamak ve nüve doyumunu önlemek için hava boşluğu (Air Gap l_g > 0 mm) zorunludur; 0 mm bırakılamaz (bu çalışma noktası için önerilen l_g ≈ {g} mm)',
        planar_reason_ind_no_gap: 'Ferrit nüveli planar bobinde doyumu önlemek için hava boşluğu (Air Gap l_g > 0 mm) girilmelidir (önerilen l_g ≈ {g} mm)',
        planar_ind_conn: 'Bobin Katman Bağlantısı',
        planar_kpi_energy: 'Depolanan Enerji (W_max)',
        planar_inner_pad_badge_title: 'İç Terminal Notu ({pads}):',
        planar_inner_pad_msg_open: '{pads} ucu tüm {layers} katmanda çok turlu spiralin içinde kalır. Ayrı modülde THT pin/bara lehimlemek için uygundur; aynı {layers} katmanlı ana kartta PCB yoluyla çıkış almak için ekstra boş katman gerekir veya tüm uçları dışa almak için {hint} seçin.',
        planar_inner_pad_msg_ferrite: '{pads} ucu tüm {layers} katmanda spiralin içinde ve yuvarlak ferrit nüve gövdesinin altında kalır (dikey THT pin takılamaz). Ana kartta ekstra iç katmanla çıkış alın veya tüm uçları dışa taşımak için {hint} seçin.',
        planar_inner_pad_hint_ind: 'Series-Parallel (2P×2S) / çift katmanlı Series',
        planar_inner_pad_hint_trafo: 'çift seri katman (Series) veya katman başı 1T',
        planar_air_conn: 'Bobin / Anten Katman Bağlantısı',
        planar_air_no_core_alert: 'Hava nüveli PCB spiral modu ferrit nüve kullanmaz. Dış çap, sarım sayısı, iz genişliği ve katman sayısını doğrudan ayarlayın.',
    },
    en: {
        planar_ve_core_lbl: 'Ve (core)',
        planar_ve_min_lbl: 'Ve(min)',
        planar_j_lbl: 'J (RMS)',
        planar_dt_lbl: 'ΔT (est.)',
        planar_chart_llk_nh: 'Leakage L_lk (nH)',
        planar_chart_cww_pf: 'Capacitance C_ww (pF)',
        planar_tradeoff_note: '{mode}: L_lk = {llk} nH | P_cu = {pcu} W | C_ww = {cww} pF (low L_lk ↔ high dv/dt common-mode EMI trade-off)',
        planar_gain_pwm_ok: 'Vmax@{vmin}V: {vmax} V ✓',
        planar_gain_pwm_low: 'Vmax@{vmin}V: {vmax} V < {vout} V ⚠',
        planar_gain_llc_ok: 'LLC Mg: {mmin}–{mmax}× ✓',
        planar_gain_llc_high: 'LLC Mg,max@{vmin}V: {mmax}× (>1.5×) ⚠',
        planar_gain_dab_info: 'DAB M_nom: {mnom}× · L_ser,max: {lmax} µH',
        planar_alert_pwm_vinmin: 'Min. input voltage warning ({topo}): At Vin,min = {vmin} V and D_max = {dmax}, N1:{n1}/N2:{n2} (n={n}) delivers at most {vmax} V (Target: {vout} V). Reduce ratio to n ≤ {nmax} or select LLC resonant topology.',
        planar_alert_fwd_duty: 'Forward duty warning: D_max = {dmax} > 0.50 requires Active-Clamp or dedicated reset design to prevent core saturation.',
        planar_alert_llc_gain: 'LLC gain warning: Required tank gain at Vin,min = {vmin} V is Mg,max = {mmax}× (> 1.50×). Low Ln = Lm/Lr and gapped Lm are required.',
        planar_alert_dab_lext: 'DAB series inductance note: Max total series L for {pout} W at Vin,min = {vmin} V is {lmax} µH (typical target ≈ {lopt} µH). Since natural L_lk is {llk} µH, include an external series inductor.',
        planar_gap_inline_warn: '⚠ Enter Air Gap > 0 for Flyback (Recommended ≈ {g} mm)',
        planar_gap_ind_inline_warn: '⚠ Enter Air Gap > 0 for Planar Inductor (Recommended ≈ {g} mm)',
        planar_reason_flyback_no_gap: 'Flyback transformers require an air gap (Air Gap l_g > 0 mm) for energy storage and to prevent core saturation; it cannot be left at 0 mm (recommended l_g ≈ {g} mm)',
        planar_reason_ind_no_gap: 'Ferrite-core planar inductors require an air gap (Air Gap l_g > 0 mm) to prevent saturation (recommended l_g ≈ {g} mm)',
        planar_ind_conn: 'Inductor Layer Connection',
        planar_kpi_energy: 'Stored Energy (W_max)',
        planar_inner_pad_badge_title: 'Inner Terminal Note ({pads}):',
        planar_inner_pad_msg_open: '{pads} sits inside the multi-turn spiral on all {layers} layers. Suitable for THT pin/busbar soldering on a standalone module; to route out on the same {layers}-layer mainboard, add an extra layer or switch to {hint} so all terminals exit outside.',
        planar_inner_pad_msg_ferrite: '{pads} is enclosed by the spiral on all {layers} layers and sits under the round ferrite core body (vertical THT pin blocked). Route out on an extra inner mainboard layer or switch to {hint} to move all terminals outside.',
        planar_inner_pad_hint_ind: 'Series-Parallel (2P×2S) / even-layer Series',
        planar_inner_pad_hint_trafo: 'even-layer Series or 1T per layer',
        planar_air_conn: 'Coil / Antenna Layer Connection',
        planar_air_no_core_alert: 'Air-core PCB spiral mode does not use a ferrite core. Adjust outer diameter, turns, trace width, and layer count directly.',
    },
    de: {
        planar_ve_core_lbl: 'Ve (Kern)',
        planar_ve_min_lbl: 'Ve(min)',
        planar_j_lbl: 'J (RMS)',
        planar_dt_lbl: 'ΔT (gesch.)',
        planar_chart_llk_nh: 'Streuung L_lk (nH)',
        planar_chart_cww_pf: 'Kapazität C_ww (pF)',
        planar_tradeoff_note: '{mode}: L_lk = {llk} nH | P_cu = {pcu} W | C_ww = {cww} pF (kleines L_lk ↔ höhere dv/dt-Gleichtakt-EMI)',
        planar_gain_pwm_ok: 'Vmax@{vmin}V: {vmax} V ✓',
        planar_gain_pwm_low: 'Vmax@{vmin}V: {vmax} V < {vout} V ⚠',
        planar_gain_llc_ok: 'LLC Mg: {mmin}–{mmax}× ✓',
        planar_gain_llc_high: 'LLC Mg,max@{vmin}V: {mmax}× (>1.5×) ⚠',
        planar_gain_dab_info: 'DAB M_nom: {mnom}× · L_ser,max: {lmax} µH',
        planar_alert_pwm_vinmin: 'Min.-Eingangsspannungswarnung ({topo}): Bei Vin,min = {vmin} V und D_max = {dmax} liefert N1:{n1}/N2:{n2} (n={n}) maximal {vmax} V (Ziel: {vout} V). Übersetzung auf n ≤ {nmax} senken oder LLC-Topologie wählen.',
        planar_alert_fwd_duty: 'Forward-Tastgradwarnung: D_max = {dmax} > 0.50 erfordert Active-Clamp oder spezielle Entmagnetisierung gegen Kernsättigung.',
        planar_alert_llc_gain: 'LLC-Verstärkungswarnung: Erforderliche Tankverstärkung bei Vin,min = {vmin} V beträgt Mg,max = {mmax}× (> 1.50×). Kleines Ln = Lm/Lr und Luftspalt nötig.',
        planar_alert_dab_lext: 'DAB-Serieninduktivität: Max. Gesamtinduktivität für {pout} W bei Vin,min = {vmin} V beträgt {lmax} µH (Ziel ≈ {lopt} µH). Da L_lk = {llk} µH klein ist, externe Seriendrossel vorsehen.',
        planar_gap_inline_warn: '⚠ Luftspalt > 0 für Flyback eingeben (Empfohlen ≈ {g} mm)',
        planar_gap_ind_inline_warn: '⚠ Luftspalt > 0 für Planardrossel eingeben (Empfohlen ≈ {g} mm)',
        planar_reason_flyback_no_gap: 'Flyback-Transformatoren benötigen zwingend einen Luftspalt (Air Gap l_g > 0 mm) zur Energiespeicherung und gegen Kernsättigung; 0 mm ist unzulässig (empfohlen l_g ≈ {g} mm)',
        planar_reason_ind_no_gap: 'Planardrosseln mit Ferritkern benötigen einen Luftspalt (Air Gap l_g > 0 mm) gegen Sättigung (empfohlen l_g ≈ {g} mm)',
        planar_ind_conn: 'Drossel-Lagenverbindung',
        planar_kpi_energy: 'Gespeicherte Energie (W_max)',
        planar_inner_pad_badge_title: 'Innen-Pad-Hinweis ({pads}):',
        planar_inner_pad_msg_open: '{pads} liegt auf allen {layers} Lagen innerhalb der Spirale. Für THT-Pin/Stromschiene am Einzelmodul geeignet; für Leiterbahnführung auf derselben {layers}-Lagen-Platine ist eine Zusatzlage nötig oder auf {hint} wechseln.',
        planar_inner_pad_msg_ferrite: '{pads} liegt auf allen {layers} Lagen in der Spirale und unter dem runden Ferritkern (kein vertikaler THT-Pin). Über eine zusätzliche Innenlage herausführen oder auf {hint} wechseln.',
        planar_inner_pad_hint_ind: 'Series-Parallel (2P×2S) / geradzahliges Series',
        planar_inner_pad_hint_trafo: 'geradzahliges Series oder 1W/Lage',
        planar_air_conn: 'Spulen-/Antennen-Lagenverbindung',
        planar_air_no_core_alert: 'Der Luftspulen-Modus verwendet keinen Ferritkern. Außendurchmesser, Windungszahl, Leiterbahnbreite und Lagenzahl direkt anpassen.',
    }
};

function planarT(key, fallback) {
    if (typeof window.getT === 'function') {
        const v = window.getT(key);
        if (v && v !== key) return v;
    }
    const langDict = PLANAR_I18N_EXT[getPlanarLang()];
    if (langDict && langDict[key]) return langDict[key];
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
// 1. (ELP, EQ, ER, RM/ILP)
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

// Three.js objects for 3D visualization
let p3dScene = null, p3dCamera = null, p3dRenderer = null, p3dControls = null, p3dAnimId = null;
let p3dParts = { topCore: null, botCore: null, pcbGroup: null, coreMats: [] };

// ----------------------------------------------------------------
// 2. Startup UI Events
// ----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    cachedVeOptEl = document.getElementById('VeOpt');
    cachedNOutEl = document.getElementById('nOutput');
    document.querySelectorAll('#elecInputsGroup input').forEach(inp => {
        inp.addEventListener('change', () => hesapla(false));
    });
    ensureSecConnectionControl();
    populateCorePresets();
    installPlanarApiInterceptor();
    hesapla(false);
});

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
            <option value="parallel" selected data-i18n="planar_sec_parallel">${planarT('planar_sec_parallel', 'Parallel (High Current ||)')}</option>
            <option value="series" data-i18n="planar_sec_series">${planarT('planar_sec_series', 'Series (Split Turns)')}</option>
            <option value="series_parallel" data-i18n="planar_sec_ser_par">${planarT('planar_sec_ser_par', 'Series-Parallel (Auto Bank)')}</option>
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

function syncGapInputUI() {
    const compMode = document.getElementById('planarComponentMode')?.value || 'transformer';
    const topo = document.getElementById('planarTopology')?.value || 'full_bridge';
    const gapBox = document.getElementById('gapInputBox');
    const gapInput = document.getElementById('airGapMm');
    if (!gapBox || !gapInput) return { showGap: false };

    const isAir = (compMode === 'air_spiral');
    const isInd = (compMode === 'inductor_core');
    const isFlybackTrafo = (compMode === 'transformer' && topo === 'flyback');
    const showGap = !isAir && (isInd || isFlybackTrafo);

    gapBox.style.display = showGap ? 'block' : 'none';

    if (!showGap) {
        gapInput.value = '0.00';
        gapInput.classList.remove('border-danger', 'text-warning');
        gapInput.classList.add('border-secondary', 'text-light');
        const inlineWarn = document.getElementById('airGapInlineWarn');
        if (inlineWarn) inlineWarn.style.display = 'none';
    }
    return { showGap, isFlybackTrafo, isInd };
}

window.onPlanarModeChange = function () {
    const mode = document.getElementById('planarComponentMode').value;
    const isAir = (mode === 'air_spiral');
    const isInd = (mode === 'inductor_core');
    const isTrafo = (mode === 'transformer');

    document.getElementById('planarTopology').disabled = (isAir || isInd);
    const interleaveEl = document.getElementById('interleavingMode');
    if (interleaveEl) interleaveEl.disabled = !isTrafo;
    const clrEl = document.getElementById('coreClearance');
    if (clrEl) clrEl.disabled = isAir;

    document.getElementById('corePresetGroup').style.display = isAir ? 'none' : 'block';
    document.getElementById('airOuterBox').style.display = isAir ? 'block' : 'none';
    document.getElementById('manualN2Col').style.display = isTrafo ? 'block' : 'none';
    document.getElementById('rfTargetFreqBox').style.display = isAir ? 'block' : 'none';

    const secConnBox = document.getElementById('secConnectionBox') || document.getElementById('secConnBox');
    if (secConnBox) {
        secConnBox.style.display = (isTrafo || isInd || isAir) ? 'block' : 'none';
        const lbl = secConnBox.querySelector('label');
        if (lbl) {
            lbl.innerText = isAir
                ? planarT('planar_air_conn', 'Coil / Antenna Layer Connection')
                : (isInd
                    ? planarT('planar_ind_conn', 'Inductor Layer Connection')
                    : planarT('planar_sec_conn', 'Secondary Connection'));
        }
    }

    const connSel = document.getElementById('secConnectionMode');
    if (isAir) {
        window._airForcedManual = true;
        document.getElementById('testOwnDesignCheck').checked = true;
        document.getElementById('manualWindingBox').style.display = 'flex';
        document.getElementById('spiralShape').value = 'square';
        document.getElementById('pcbLayers').value = '2';
        document.getElementById('copperOz').value = '1';
        document.getElementById('manual_N1').value = '5';
        document.getElementById('manual_W').value = '0.30';
        document.getElementById('traceSpacing').value = '0.20';
        if (connSel) connSel.value = 'series';
    } else {
        if (window._airForcedManual) {
            window._airForcedManual = false;
            document.getElementById('testOwnDesignCheck').checked = false;
            document.getElementById('manualWindingBox').style.display = 'none';
            document.getElementById('pcbLayers').value = '4';
            document.getElementById('copperOz').value = '2';
            document.getElementById('traceSpacing').value = '0.25';
            const preset = getSelectedCoreGeometry();
            if (preset) {
                document.getElementById('spiralShape').value = preset.centerShape === 'round' ? 'circular' : 'stadium';
            }
        }
        if (isInd) {
            if ((parseFloat(document.getElementById('airGapMm').value) || 0) <= 0) {
                document.getElementById('airGapMm').value = '0.35';
            }
            if (connSel) connSel.value = 'parallel';
        } else if (isTrafo) {
            document.getElementById('airGapMm').value = '0.00';
            if (connSel) connSel.value = 'parallel';
        }
    }

    syncGapInputUI();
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
// 3. Layer and Turns Distribution Logic
// ----------------------------------------------------------------
function distributeSingleWindingTurns(N_eff, numLayers, preferredMode) {
    const L = Math.max(1, numLayers);
    const N = Math.max(1, Math.round(N_eff));

    if (preferredMode === 'parallel') {
        return {
            turnsList: Array(L).fill(N),
            branchTurns: [N],
            connType: L > 1 ? 'parallel' : 'series',
            parallelBranches: L,
            seriesPerBranch: 1
        };
    }

    if (preferredMode === 'series_parallel' && L >= 4 && (L % 2 === 0)) {
        const par = 2;
        const ser = L / 2;
        if (N >= ser) {
            const base = Math.floor(N / ser);
            const rem = N % ser;
            const branchTurns = Array.from({ length: ser }, (_, i) => base + (i < rem ? 1 : 0));
            const turnsList = [];
            for (let b = 0; b < par; b++) turnsList.push(...branchTurns);
            return {
                turnsList,
                branchTurns,
                connType: 'series_parallel',
                parallelBranches: par,
                seriesPerBranch: ser
            };
        }
    }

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
        const indMode = (compMode === 'air_spiral')
            ? (secConnMode || 'series')
            : (secConnMode || 'parallel');
        const priPlan = distributeSingleWindingTurns(N1, pcbLayers, indMode);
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
        secL = halfL;
        priL = pcbLayers - secL;
        if (priL > N1 && (priL % N1 !== 0)) {
            priL = Math.max(1, Math.floor(priL / N1) * N1);
            secL = pcbLayers - priL;
        }
    } else {
        if (pcbLayers <= N1 + N2) {
            secL = Math.min(halfL, N2);
            priL = pcbLayers - secL;
            if (priL > N1) {
                priL = N1;
                secL = pcbLayers - priL;
            }
        } else {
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

function computeStackupDowellMeff(roles, priPlan, N1, secPlan, N2, compMode) {
    if (compMode !== 'transformer' || secPlan.turnsList.length === 0) {
        return { m_eff_pri: Math.max(1.0, roles.length), m_eff_sec: 1.0, p_int: 1 };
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
// 4. (MOHAN ET AL. + DOWELL + PLANAR MAGNETICS)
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

function calcAirSpiralCouplingK(d_avg_mm, w_coil_mm, t_cu_mm, z_mm) {
    if (z_mm <= 1e-6) return 1.0;
    const a = Math.max(0.5, d_avg_mm / 2);
    const gSelf = Math.max(0.05, 0.2235 * (Math.max(0.1, w_coil_mm) + Math.max(0.01, t_cu_mm)));

    const maxwellF = (r) => {
        const k = (2 * a) / Math.sqrt(4 * a * a + r * r);
        if (k <= 1e-7) return 0;
        let an = 1.0;
        let bn = Math.sqrt(Math.max(1e-15, 1.0 - k * k));
        let sum = 0.5 * k * k;
        let pow2 = 1.0;
        for (let iter = 0; iter < 12; iter++) {
            const aNext = 0.5 * (an + bn);
            const bNext = Math.sqrt(an * bn);
            const cNext = 0.5 * (an - bn);
            sum += pow2 * cNext * cNext;
            pow2 *= 2.0;
            an = aNext;
            bn = bNext;
            if (Math.abs(an - bn) < 1e-12) break;
        }
        const K = Math.PI / (2 * an);
        const E = K * (1.0 - sum);
        return Math.max(0, ((2 / k) - k) * K - (2 / k) * E);
    };

    const fSelf = maxwellF(gSelf);
    if (fSelf <= 1e-12) return 0;
    const fMut = maxwellF(Math.sqrt(z_mm * z_mm + gSelf * gSelf));
    return Math.max(0, Math.min(1.0, fMut / fSelf));
}

function calcMultilayerAirSpiral(N_total, pcbLayers, airConnMode, d_out_mm, W_mm, S_mm, shapeKey, h_ins_mm, t_cu_um) {
    const plan = distributeSingleWindingTurns(N_total, pcbLayers, airConnMode || 'series');
    const turnsList = plan.turnsList;
    const maxTurnsLayer = Math.max(...turnsList);
    const radialSpan = maxTurnsLayer * W_mm + Math.max(0, maxTurnsLayer - 1) * S_mm;
    const d_in_mm = d_out_mm - 2 * radialSpan;

    if (d_in_mm <= 0.4) {
        return {
            valid: false, plan, maxTurnsLayer, d_in_mm, d_avg_mm: 0, rho: 1,
            L_mw_uH: 0, L_cs_uH: 0, L_uH: 0, diffPct: 0, branchLength_mm: 0, layerSpirals: []
        };
    }

    const t_cu_mm = t_cu_um / 1000;
    const zPitch = h_ins_mm + t_cu_mm;
    const layerSpirals = turnsList.map((t) => {
        const layerSpan = t * W_mm + Math.max(0, t - 1) * S_mm;
        const d_out_l = d_in_mm + 2 * layerSpan;
        return calcMohanSpiral(t, d_out_l, W_mm, S_mm, shapeKey);
    });

    const L_count = layerSpirals.length;
    let sumMw = 0, sumCs = 0;
    for (let i = 0; i < L_count; i++) {
        sumMw += layerSpirals[i].L_mw_uH;
        sumCs += layerSpirals[i].L_cs_uH;
        for (let j = i + 1; j < L_count; j++) {
            const z_ij = (j - i) * zPitch;
            const dAvgPair = 0.5 * (layerSpirals[i].d_avg_mm + layerSpirals[j].d_avg_mm);
            const wCoilPair = 0.5 * ((layerSpirals[i].d_avg_mm * layerSpirals[i].rho) + (layerSpirals[j].d_avg_mm * layerSpirals[j].rho));
            const kc = calcAirSpiralCouplingK(dAvgPair, wCoilPair, t_cu_mm, z_ij);
            sumMw += 2 * kc * Math.sqrt(Math.max(0, layerSpirals[i].L_mw_uH * layerSpirals[j].L_mw_uH));
            sumCs += 2 * kc * Math.sqrt(Math.max(0, layerSpirals[i].L_cs_uH * layerSpirals[j].L_cs_uH));
        }
    }

    const parSq = plan.parallelBranches * plan.parallelBranches;
    const L_mw_uH = sumMw / parSq;
    const L_cs_uH = sumCs / parSq;
    const coeffs = MOHAN_COEFFS[shapeKey] || MOHAN_COEFFS.square;
    const L_uH = coeffs.K1 !== null ? L_mw_uH : L_cs_uH;
    const diffPct = L_cs_uH > 0 ? (Math.abs(L_mw_uH - L_cs_uH) / L_cs_uH) * 100 : 0;

    let branchLength_mm = 0;
    for (let i = 0; i < plan.seriesPerBranch; i++) {
        branchLength_mm += (layerSpirals[i]?.length_mm || 0);
    }

    const d_avg_mm = 0.5 * (d_out_mm + d_in_mm);
    const rho = (d_out_mm - d_in_mm) / (d_out_mm + d_in_mm);

    return {
        valid: true, plan, maxTurnsLayer, d_in_mm, d_avg_mm, rho,
        L_mw_uH, L_cs_uH, L_uH, diffPct, branchLength_mm, layerSpirals
    };
}

function calcPlanarDowellFr(t_m, delta_m, eta_fill, m_eff) {
    const X = (t_m / Math.max(delta_m, 1e-7)) * Math.sqrt(Math.max(0.1, Math.min(1.0, eta_fill)));
    if (X < 0.05) return 1.0;
    if (X > 15) return X * (1 + (2 * (m_eff * m_eff - 1)) / 3);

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
    const secConnMode = document.getElementById('secConnectionMode')?.value || 'parallel';
    const S_mm = Math.max(0.08, parseFloat(document.getElementById('traceSpacing').value) || 0.25);
    const clearance_mm = Math.max(0.1, parseFloat(document.getElementById('coreClearance').value) || 0.55);
    const h_ins_mm = Math.max(0.05, parseFloat(document.getElementById('prepregThickness').value) || 0.20);
    const isManual = document.getElementById('testOwnDesignCheck').checked;

    const t_cu_um = copperOz * 35.0;
    const t_cu_m = t_cu_um * 1e-6;
    const rho_cu = RHO_CU_20 * (1 + 0.00393 * (T_c - 20));
    const Pout = vout * iout;
    const Pin = Pout / eff;
    const Iin_avg = Pin / Math.max(vinNom, 1);

    // ============================================================
    // A) antenna mode
    // ============================================================
    if (compMode === 'air_spiral') {
        const d_out_mm = parseFloat(document.getElementById('airDout').value) || 30.0;
        const N_turns = Math.max(1, Math.round(parseFloat(document.getElementById('manual_N1').value) || 5));
        const W_mm = Math.max(0.10, parseFloat(document.getElementById('manual_W').value) || 0.30);
        const f_res_MHz = parseFloat(document.getElementById('targetResMhz').value) || (f_khz / 1000);
        const f_Hz = f_res_MHz * 1e6;
        const airConnMode = secConnMode || 'series';

        const multi = calcMultilayerAirSpiral(
            N_turns, pcbLayers, airConnMode, d_out_mm, W_mm, S_mm, spiralShape, h_ins_mm, t_cu_um
        );
        const priPlan = multi.plan;
        const priParallelFactor = priPlan.parallelBranches;
        const totalPcbThick_mm = pcbLayers * (t_cu_um / 1000) + (pcbLayers - 1) * h_ins_mm + 0.10;

        const delta_m = Math.sqrt(rho_cu / (Math.PI * f_Hz * MU0));
        const l_branch_m = multi.branchLength_mm * 1e-3;
        const W_m = W_mm * 1e-3;

        const R_dc = multi.valid ? ((rho_cu * l_branch_m) / (W_m * t_cu_m)) / priParallelFactor : 0;
        const R_skin = multi.valid
            ? ((rho_cu * l_branch_m) / (W_m * delta_m * (1 - Math.exp(-t_cu_m / delta_m)))) / priParallelFactor
            : 0;
        const eta_air = W_mm / (W_mm + S_mm);
        const m_eff_air = Math.max(1.0, pcbLayers);
        const Fr_dowell = calcPlanarDowellFr(t_cu_m, delta_m, eta_air, m_eff_air);
        const R_ac = multi.valid ? Math.max(R_skin, R_dc * Fr_dowell) : 0;

        const Q_est = (multi.valid && R_ac > 0) ? (2 * Math.PI * f_Hz * (multi.L_uH * 1e-6)) / R_ac : 0;
        const C_tune_pF = (multi.valid && multi.L_uH > 0)
            ? (1 / (Math.pow(2 * Math.PI * f_Hz, 2) * (multi.L_uH * 1e-6))) * 1e12
            : 0;

        const maxTurnsPerLayerFit = Math.max(1, Math.floor((d_out_mm / 2 - 0.8) / (W_mm + S_mm)));
        const maxTurnsFit = maxTurnsPerLayerFit * priPlan.seriesPerBranch;
        const d_in_safe = Math.max(1.2, multi.valid ? multi.d_in_mm : 2.0);
        const A_cu_air_mm2 = Math.max(1e-4, W_mm * (t_cu_um / 1000) * priParallelFactor);
        const J_air = 1.0 / A_cu_air_mm2;
        const A_surf_cm2 = Math.max(2.0, 2.0 * Math.pow(d_out_mm / 10, 2));
        const Rth_air = 1 / (0.0012 * A_surf_cm2);
        const P_cu_air = 1.0 * R_ac;

        const layersList = priPlan.turnsList.map((turns, idx) => {
            const spL = multi.layerSpirals[idx];
            const lenL = spL ? spL.length_mm : 0;
            const rdcL = ((rho_cu * (lenL * 1e-3)) / (W_m * t_cu_m)) * 1000;
            const lName = idx === 0
                ? 'L1 (Top Cu)'
                : (idx === pcbLayers - 1 ? `L${idx + 1} (Bot Cu)` : `L${idx + 1} (Inner)`);
            return {
                layer: lName,
                role: planarT('planar_air_role_coil', 'PCB Spiral Coil'),
                isPri: true,
                isParallelLayer: priParallelFactor > 1,
                turns,
                W: W_mm,
                S: S_mm,
                len: lenL,
                rdc: rdcL,
                via: formatWindingConnectionVia(true, priPlan, idx)
            };
        });

        lastPlanarState = {
            mode: 'air_spiral',
            spiralShape,
            interleaving: interleaving || 'single',
            secConnMode: airConnMode,
            T_c, rho_cu, m_eff_pri: m_eff_air, m_eff_sec: 1.0,
            totalPcbThick_mm,
            d_out_mm,
            d_in_mm: multi.d_in_mm,
            Dx_cut: d_in_safe,
            Dy_cut: d_in_safe,
            N1: N_turns, N2: 0,
            turnsPerPriLayer: multi.maxTurnsLayer, turnsPerSecLayer: 0,
            priLayers: pcbLayers, secLayers: 0, pcbLayers,
            priPlan,
            secPlan: { turnsList: [], branchTurns: [], connType: 'none', parallelBranches: 1, seriesPerBranch: 0 },
            priParallelFactor, secParallelFactor: 1,
            priConnType: priPlan.connType, secConnType: 'none',
            W_pri_mm: W_mm, W_sec_mm: W_mm, S_mm, clearance_mm: 0.0, t_cu_um, h_ins_mm,
            L_uH: multi.L_uH, L_mw_uH: multi.L_mw_uH, L_cs_uH: multi.L_cs_uH, diffPct: multi.diffPct,
            L_lk_uH: 0, rho_fill: multi.rho, traceLenPri_mm: multi.branchLength_mm, traceLenSec_mm: 0,
            R_dc_mOhm: R_dc * 1000, R_dc_pri_mOhm: R_dc * 1000, R_dc_sec_mOhm: 0,
            R_ac_mOhm: R_ac * 1000, Fr: R_dc > 0 ? R_ac / R_dc : 1,
            Q_est, C_tune_pF, f_Hz, delta_um: delta_m * 1e6,
            B_pk_mT: 0, P_fe_W: 0, P_cu_W: P_cu_air,
            J_pri_A_mm2: J_air, J_sec_A_mm2: 0, Rth_est_C_W: Rth_air, deltaT_est_C: P_cu_air * Rth_air,
            maxTurnsFit, windowExceeded: !multi.valid,
            interleavingCompare: {
                non_interleaved: { llk_nH: 0, pcu_W: P_cu_air, cww_pF: 0 },
                sandwich: { llk_nH: 0, pcu_W: P_cu_air, cww_pF: 0 },
                interleaved: { llk_nH: 0, pcu_W: P_cu_air, cww_pF: 0 }
            },
            Wmax_uWs: Math.max(10, Math.round(0.5 * multi.L_uH * 4)),
            I_pri_rms: 1.0, Iin_avg: 1.0,
            core: {
                name: "Air-Core PCB", family: "CustomAir",
                A: d_out_mm, C: d_out_mm,
                Dx: d_in_safe, Dy: d_in_safe, E: d_out_mm,
                B_set: totalPcbThick_mm, F_win: Math.max(totalPcbThick_mm * 1.5, 4.0), Ve: 0,
                centerShape: spiralShape === 'circular' ? 'round' : 'rect'
            },
            layersList
        };

        updatePlanarUI(scrollToAlert);
        return;
    }

    // ============================================================
    // B) FERRİT Core Transformer / Flyback Inductor Mode
    // ============================================================
    const core = getSelectedCoreGeometry();
    const matKey = document.getElementById('planarMaterial').value;
    const mat = PLANAR_MATERIALS[matKey] || PLANAR_MATERIALS.N97;
    const f_Hz = f_khz * 1000;
    const delta_m = Math.sqrt(rho_cu / (Math.PI * f_Hz * MU0));
    const { showGap } = syncGapInputUI();
    const rawGapInput = parseFloat(document.getElementById('airGapMm')?.value);
    let gap_mm = (showGap && Number.isFinite(rawGapInput) && rawGapInput > 0) ? rawGapInput : 0;
    let gapMissing = false;
    let recGap_mm = 0;
    let L_fly_req_uH = 0;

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

    const isHalfBridgeLike = (topo === 'half_bridge' || topo === 'llc_hb');
    const isResonantLLC = (topo === 'llc_fb' || topo === 'llc_hb');
    const isDAB = (topo === 'dab');
    const isPwmBridge = (topo === 'full_bridge' || topo === 'half_bridge');
    const isBipolar = (isPwmBridge || isResonantLLC || isDAB);

    const Vd_drop = (topo === 'flyback') ? 0.5 : (isDAB ? 0.0 : 0.4);
    const v_pri_nom = isHalfBridgeLike ? (vinNom / 2) : vinNom;
    const v_pri_min = isHalfBridgeLike ? (vinMin / 2) : vinMin;
    const v_pri_max = isHalfBridgeLike ? (vinMax / 2) : vinMax;

    const D_bridge_eff = Math.min(0.98, D_max <= 0.50 ? (2 * D_max) : D_max);
    const B_target_T = Math.min(mat.Bsat * 0.65, 0.22 * Math.pow(100 / Math.max(f_khz, 50), 0.35));

    let turnsRatio = 1.0;
    let n_max_reg = null;
    let N1 = 6, N2 = 2;

    if (compMode === 'transformer') {
        if (topo === 'flyback') {
            n_max_reg = (vinMin * D_max) / ((vout + Vd_drop) * Math.max(0.05, 1 - D_max));
            turnsRatio = n_max_reg;
        } else if (topo === 'forward') {
            n_max_reg = (vinMin * D_max) / (vout + Vd_drop);
            turnsRatio = n_max_reg;
        } else if (isPwmBridge) {
            n_max_reg = (v_pri_min * D_bridge_eff) / (vout + Vd_drop);
            turnsRatio = n_max_reg;
        } else if (isResonantLLC) {
            turnsRatio = v_pri_nom / (vout + Vd_drop);
        } else if (isDAB) {
            turnsRatio = v_pri_nom / Math.max(vout, 0.1);
        }
        turnsRatio = Math.max(0.15, turnsRatio);

        if (isManual) {
            N1 = Math.max(1, parseInt(document.getElementById('manual_N1').value) || 8);
            N2 = Math.max(1, parseInt(document.getElementById('manual_N2').value) || 2);
            turnsRatio = N1 / N2;
        } else {
            let volt_sec_design;
            if (isResonantLLC || isDAB) {
                volt_sec_design = v_pri_nom * (0.5 / f_Hz);
            } else if (isPwmBridge) {
                volt_sec_design = v_pri_min * ((D_bridge_eff / 2) / f_Hz);
            } else {
                volt_sec_design = vinMin * (D_max / f_Hz);
            }

            const fluxSwingDiv = isBipolar ? (2 * B_target_T * Ae_m2) : (B_target_T * Ae_m2);
            const N1_raw = Math.max(1, Math.ceil(volt_sec_design / Math.max(fluxSwingDiv, 1e-12)));

            if (n_max_reg !== null && topo !== 'flyback') {
                N2 = Math.max(1, Math.ceil(N1_raw / Math.max(0.15, n_max_reg)));
                let N1_cand = Math.floor(N2 * n_max_reg);
                if (N1_cand < N1_raw || (N2 === 1 && (N1_cand / n_max_reg) < 0.82 && pcbLayers >= 4)) {
                    const N2_alt = N2 + 1;
                    const N1_alt = Math.floor(N2_alt * n_max_reg);
                    if (N1_alt >= N1_raw) {
                        N2 = N2_alt;
                        N1_cand = N1_alt;
                    }
                }
                N1 = Math.max(1, N1_cand);
            } else {
                N2 = Math.max(1, Math.round(N1_raw / turnsRatio));
                N1 = Math.max(N1_raw, Math.round(N2 * turnsRatio));
            }
            turnsRatio = N1 / N2;
        }

        if (topo === 'flyback') {
            const L_fly_H = Math.pow(vinMin * D_max, 2) / (2 * Math.max(Pin, 0.1) * f_Hz);
            L_fly_req_uH = L_fly_H * 1e6;
            const R_core = 1 / (core.AL * 1e-9);
            const R_target = (N1 * N1) / Math.max(L_fly_H, 1e-9);
            recGap_mm = Math.max(0.05, MU0 * Ae_m2 * Math.max(0, R_target - R_core) * 1e3);
            if (gap_mm <= 0) {
                gapMissing = true;
            }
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
        if (gap_mm <= 0) {
            gapMissing = true;
            const R_core = 1 / (core.AL * 1e-9);
            const R_target = (N1 * N1) / Math.max(L_target_H, 1e-9);
            recGap_mm = Math.max(0.05, MU0 * Ae_m2 * Math.max(0, R_target - R_core) * 1e3);
        }
    }

    let topoCheck = { ok: true, badgeText: '', alertMsg: '', warnLevel: 'none' };
    if (compMode === 'transformer') {
        const topoLabelMap = {
            full_bridge: 'Full-Bridge PWM',
            half_bridge: 'Half-Bridge PWM',
            llc_fb: 'LLC (FB)',
            llc_hb: 'LLC (HB)',
            dab: 'DAB',
            forward: 'Forward',
            flyback: 'Flyback'
        };
        const topoLabel = topoLabelMap[topo] || topo;

        if (isPwmBridge || topo === 'forward' || topo === 'flyback') {
            let voutMaxAtVinMin = 0;
            let nAllowedMax = turnsRatio;
            if (isPwmBridge) {
                voutMaxAtVinMin = (v_pri_min * D_bridge_eff) / turnsRatio - Vd_drop;
                nAllowedMax = (v_pri_min * D_bridge_eff) / (vout + Vd_drop);
            } else if (topo === 'forward') {
                voutMaxAtVinMin = (vinMin * D_max) / turnsRatio - Vd_drop;
                nAllowedMax = (vinMin * D_max) / (vout + Vd_drop);
            } else {
                voutMaxAtVinMin = ((vinMin * D_max) / (turnsRatio * Math.max(0.05, 1 - D_max))) - Vd_drop;
                nAllowedMax = (vinMin * D_max) / ((vout + Vd_drop) * Math.max(0.05, 1 - D_max));
            }
            voutMaxAtVinMin = Math.max(0, voutMaxAtVinMin);

            if (voutMaxAtVinMin + 0.05 < vout) {
                topoCheck.ok = false;
                topoCheck.warnLevel = 'err';
                topoCheck.badgeText = planarT('planar_gain_pwm_low', 'Vmax@{vmin}V: {vmax} V < {vout} V ⚠')
                    .replace('{vmin}', vinMin.toFixed(0))
                    .replace('{vmax}', voutMaxAtVinMin.toFixed(1))
                    .replace('{vout}', vout.toFixed(1));
                topoCheck.alertMsg = planarT('planar_alert_pwm_vinmin', '')
                    .replace('{topo}', topoLabel)
                    .replace('{vmin}', vinMin.toFixed(0))
                    .replace('{dmax}', D_max.toFixed(2))
                    .replace('{n1}', N1)
                    .replace('{n2}', N2)
                    .replace('{n}', turnsRatio.toFixed(2))
                    .replace('{vmax}', voutMaxAtVinMin.toFixed(2))
                    .replace('{vout}', vout.toFixed(1))
                    .replace('{nmax}', nAllowedMax.toFixed(2));
            } else {
                topoCheck.badgeText = planarT('planar_gain_pwm_ok', 'Vmax@{vmin}V: {vmax} V ✓')
                    .replace('{vmin}', vinMin.toFixed(0))
                    .replace('{vmax}', voutMaxAtVinMin.toFixed(1));
                if (topo === 'forward' && D_max > 0.50) {
                    topoCheck.warnLevel = 'warn';
                    topoCheck.alertMsg = planarT('planar_alert_fwd_duty', '').replace('{dmax}', D_max.toFixed(2));
                }
            }
        } else if (isResonantLLC) {
            const Mg_min = (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_max, 0.1);
            const Mg_max = (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_min, 0.1);
            if (Mg_max > 1.50) {
                topoCheck.ok = false;
                topoCheck.warnLevel = 'warn';
                topoCheck.badgeText = planarT('planar_gain_llc_high', 'LLC Mg,max@{vmin}V: {mmax}× (>1.5×) ⚠')
                    .replace('{vmin}', vinMin.toFixed(0))
                    .replace('{mmax}', Mg_max.toFixed(2));
                topoCheck.alertMsg = planarT('planar_alert_llc_gain', '')
                    .replace('{vmin}', vinMin.toFixed(0))
                    .replace('{mmax}', Mg_max.toFixed(2));
            } else {
                topoCheck.badgeText = planarT('planar_gain_llc_ok', 'LLC Mg: {mmin}–{mmax}× ✓')
                    .replace('{mmin}', Mg_min.toFixed(2))
                    .replace('{mmax}', Mg_max.toFixed(2));
            }
        } else if (isDAB) {
            const M_nom = (turnsRatio * vout) / Math.max(v_pri_nom, 0.1);
            const L_dab_max_uH = ((turnsRatio * v_pri_min * vout) / (8 * f_Hz * Math.max(Pout, 1))) * 1e6;
            topoCheck.badgeText = planarT('planar_gain_dab_info', 'DAB M_nom: {mnom}× · L_ser,max: {lmax} µH')
                .replace('{mnom}', M_nom.toFixed(2))
                .replace('{lmax}', L_dab_max_uH.toFixed(2));
            topoCheck.L_dab_max_uH = L_dab_max_uH;
        }
    }

    const windingPlan = planPlanarWindings(compMode, pcbLayers, N1, N2, secConnMode);
    const { priLayers, secLayers, priPlan, secPlan } = windingPlan;
    const priParallelFactor = priPlan.parallelBranches;
    const secParallelFactor = secPlan.parallelBranches;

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

    const traceLenPri_mm = priPlan.branchTurns.reduce((acc, t) => acc + getPriTurnLen(t), 0);
    const R_branch_pri = (rho_cu * (traceLenPri_mm * 1e-3)) / ((W_pri_mm * 1e-3) * t_cu_m);
    const R_dc_pri = R_branch_pri / priParallelFactor;

    let traceLenSec_mm = 0, R_dc_sec = 0;
    if (compMode === 'transformer') {
        traceLenSec_mm = secPlan.branchTurns.reduce((acc, t) => acc + getSecTurnLen(t), 0);
        const R_branch_sec = (rho_cu * (traceLenSec_mm * 1e-3)) / ((W_sec_mm * 1e-3) * t_cu_m);
        R_dc_sec = R_branch_sec / secParallelFactor;
    }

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

    if (compMode === 'transformer' && isDAB && topoCheck.L_dab_max_uH && L_lk_uH < topoCheck.L_dab_max_uH * 0.25) {
        topoCheck.dabNote = planarT('planar_alert_dab_lext', '')
            .replace('{vmin}', vinMin.toFixed(0))
            .replace('{pout}', Pout.toFixed(0))
            .replace('{lmax}', topoCheck.L_dab_max_uH.toFixed(2))
            .replace('{lopt}', (topoCheck.L_dab_max_uH * 0.68).toFixed(2))
            .replace('{llk}', L_lk_uH.toFixed(3));
    }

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
    let deltaI_L = 0;
    if (compMode !== 'transformer') {
        const D_ind = Math.min(0.92, Math.max(0.05, vout / Math.max(vinNom, vout + 0.5)));
        deltaI_L = (vout * (1 - D_ind)) / Math.max(Lm_H_now * f_Hz, 1e-9);
        I_pri_rms = Math.sqrt(iout * iout + (deltaI_L * deltaI_L) / 12);
    } else if (topo === 'flyback') {
        I_sec_rms = (Pout / Math.max(vout, 0.1)) * Math.sqrt(4 / (3 * Math.max(1 - D_max, 0.05)));
        I_pri_rms = (vinMin * D_max / (f_Hz * Math.max(Lm_H_now, 1e-9))) * Math.sqrt(D_max / 3) + (Iin_avg / Math.sqrt(Math.max(D_max, 0.05)));
    } else if (topo === 'forward') {
        const D_fwd_nom = Math.min(D_max, (turnsRatio * (vout + Vd_drop)) / Math.max(vinNom, 1));
        I_sec_rms = iout * Math.sqrt(Math.max(D_fwd_nom, 0.05));
        const Imag = (vinNom * D_fwd_nom) / (f_Hz * Math.max(Lm_H_now, 1e-9));
        I_pri_rms = Math.sqrt(Math.pow(iout / Math.max(turnsRatio, 0.15), 2) * Math.max(D_fwd_nom, 0.05) + (Imag * Imag) / 3);
    } else if (isResonantLLC) {
        const kSin = Math.PI / (2 * Math.SQRT2);
        const Imag_pk = (v_pri_nom * 0.5) / (2 * f_Hz * Math.max(Lm_H_now, 1e-9));
        I_sec_rms = iout * kSin;
        const I_pri_load = (iout / Math.max(turnsRatio, 0.15)) * kSin;
        I_pri_rms = Math.sqrt(I_pri_load * I_pri_load + (Imag_pk * Imag_pk) / 3);
    } else if (isDAB) {
        I_sec_rms = iout * 1.15;
        I_pri_rms = (I_sec_rms / Math.max(turnsRatio, 0.15));
    } else {
        const D_nom_eff = Math.min(D_bridge_eff, Math.max(0.10, (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_nom, 1)));
        I_sec_rms = iout * Math.sqrt(D_nom_eff);
        const Imag_rms = ((v_pri_nom * (D_nom_eff / 2)) / (f_Hz * Math.max(Lm_H_now, 1e-9))) / Math.sqrt(3);
        const I_pri_reflected = I_sec_rms / Math.max(turnsRatio, 0.15);
        I_pri_rms = Math.sqrt(I_pri_reflected * I_pri_reflected + Imag_rms * Imag_rms);
    }

    let B_pk_T = 0;
    let deltaB_T = 0;
    let volt_sec = 0;
    if (compMode === 'transformer') {
        if (isResonantLLC || isDAB) {
            volt_sec = v_pri_nom * (0.5 / f_Hz);
            deltaB_T = volt_sec / (N1 * Ae_m2);
            B_pk_T = deltaB_T / 2;
        } else if (isPwmBridge) {
            const D_nom_eff = Math.min(D_bridge_eff, (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_nom, 1));
            volt_sec = v_pri_nom * ((D_nom_eff / 2) / f_Hz);
            deltaB_T = volt_sec / (N1 * Ae_m2);
            B_pk_T = deltaB_T / 2;
        } else if (topo === 'forward') {
            const D_fwd_nom = Math.min(D_max, (turnsRatio * (vout + Vd_drop)) / Math.max(vinNom, 1));
            volt_sec = vinNom * (D_fwd_nom / f_Hz);
            deltaB_T = volt_sec / (N1 * Ae_m2);
            B_pk_T = deltaB_T;
        } else {
            volt_sec = vinMin * (D_max / f_Hz);
            deltaB_T = volt_sec / (N1 * Ae_m2);
            const I_pk_fly = I_pri_rms * 1.65;
            B_pk_T = Math.max(deltaB_T, (Lm_H_now * I_pk_fly) / (N1 * Ae_m2));
        }
    } else {
        const I_pk = iout + deltaI_L / 2;
        B_pk_T = (Lm_H_now * I_pk) / (N1 * Ae_m2);
        deltaB_T = (Lm_H_now * deltaI_L) / (N1 * Ae_m2);
    }

    const B_ac_amp_T = Math.max(0.001, deltaB_T / 2);
    const Pv_W_m3 = mat.k * Math.pow(f_Hz, mat.alpha) * Math.pow(B_ac_amp_T, mat.beta);
    const P_fe_W = Pv_W_m3 * (core.Ve * 1e-9);
    const P_cu_W = (I_pri_rms * I_pri_rms * R_ac_pri) + (I_sec_rms * I_sec_rms * R_ac_sec);

    // (planar Ku ≈ 0.25, J_ref = 5 A/mm²)
    const Ku_planar = 0.25;
    const J_ref_A_m2 = 5.0e6;
    const Kf_topo = (topo === 'forward' || topo === 'flyback') ? 2.22 : 4.0;
    const P_apparent_W = Pout * (1 + 1 / eff);
    const Ap_req_mm4 = (P_apparent_W / (Kf_topo * Ku_planar * Math.max(B_target_T, 0.03) * J_ref_A_m2 * f_Hz)) * 1e12;
    const VeOpt_mm3 = Math.max(500, Math.round(4.8 * Math.pow(Math.max(Ap_req_mm4, 100), 0.78)));
    const L_energy_uH = (compMode === 'transformer' && topo === 'flyback' && gapMissing && L_fly_req_uH > 0) ? L_fly_req_uH : Lm_uH;
    const Wmax_uWs = Math.max(5, Math.round(0.5 * L_energy_uH * Math.pow(I_pri_rms * 1.4, 2)));

    // RMS J (A/mm²) and ΔT (°C)
    const A_cu_pri_mm2 = Math.max(1e-4, W_pri_mm * (t_cu_um / 1000) * priParallelFactor);
    const A_cu_sec_mm2 = compMode === 'transformer' ? Math.max(1e-4, W_sec_mm * (t_cu_um / 1000) * secParallelFactor) : 0;
    const J_pri_A_mm2 = I_pri_rms / A_cu_pri_mm2;
    const J_sec_A_mm2 = compMode === 'transformer' ? (I_sec_rms / A_cu_sec_mm2) : 0;

    const Ve_cm3 = Math.max(0.3, (core.Ve || 1000) / 1000);
    const Rth_est_C_W = 48.0 * Math.pow(Ve_cm3, -0.54);
    const deltaT_est_C = (P_fe_W + P_cu_W) * Rth_est_C_W;

    // Interleaving graphics and metrics
    const calcModeMetrics = (modeKey) => {
        const rSeq = buildRoleSequence(priLayers, secLayers, modeKey, compMode);
        const { m_eff_pri: mp, m_eff_sec: ms, p_int: pint } = computeStackupDowellMeff(rSeq, priPlan, N1, secPlan, N2, compMode);
        const frP = calcPlanarDowellFr(t_cu_m, delta_m, eta_pri, mp);
        const frS = compMode === 'transformer' ? calcPlanarDowellFr(t_cu_m, delta_m, eta_sec, ms) : 1;
        const pcuM = (I_pri_rms * I_pri_rms * R_dc_pri * frP) + (I_sec_rms * I_sec_rms * R_dc_sec * frS);
        const llkM_nH = compMode === 'transformer'
            ? (MU0 * N1 * N1 * (MLT_m / bw_m) * (1 / (pint * pint)) * ((pcbLayers * t_cu_m) / 3 + ((pcbLayers - 1) * h_ins_mm * 1e-3))) * 1e9
            : 0;
        const cwwM_pF = compMode === 'transformer'
            ? (EPS0 * 4.4 * (overlapArea_m2 / (h_ins_mm * 1e-3)) * pint) * 1e12
            : 0;
        return { llk_nH: llkM_nH, pcu_W: pcuM, cww_pF: cwwM_pF };
    };

    const interleavingCompare = {
        non_interleaved: calcModeMetrics('non_interleaved'),
        sandwich: calcModeMetrics('sandwich'),
        interleaved: calcModeMetrics('interleaved')
    };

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
        T_c, rho_cu, m_eff_pri, m_eff_sec,
        N1, N2, turnsRatio, pcbLayers, priLayers, secLayers,
        turnsPerPriLayer: maxTurnsPriLayer,
        turnsPerSecLayer: maxTurnsSecLayer,
        priPlan, secPlan,
        priConnType: priPlan.connType,
        secConnType: secPlan.connType,
        priParallelFactor, secParallelFactor,
        W_pri_mm, W_sec_mm, S_mm, clearance_mm, t_cu_um, h_ins_mm,
        gap_mm, gapMissing, recGap_mm, L_fly_req_uH,
        Dx_cut, Dy_cut, usableWindowWidth_mm, physicalBridgeWidth_mm, totalPcbThick_mm,
        L_uH: Lm_uH, L_lk_uH, C_ww_pF, deltaI_L, AL_eff_nH, volt_sec, D_max, vinMin, vinNom, vinMax, vout,
        traceLenPri_mm, traceLenSec_mm, rho_fill,
        R_dc_mOhm: (R_dc_pri + R_dc_sec * turnsRatio * turnsRatio) * 1000,
        R_dc_pri_mOhm: R_dc_pri * 1000, R_dc_sec_mOhm: R_dc_sec * 1000,
        R_ac_mOhm: R_ac_pri * 1000, R_ac_sec_mOhm: R_ac_sec * 1000,
        Fr: Fr_pri, Fr_sec, delta_um: delta_m * 1e6, f_Hz,
        B_pk_mT: B_pk_T * 1000, deltaB_mT: deltaB_T * 1000,
        P_fe_W, P_cu_W, I_pri_rms, I_sec_rms, Iin_avg,
        J_pri_A_mm2, J_sec_A_mm2, Rth_est_C_W, deltaT_est_C,
        VeOpt_mm3, VeCore_mm3: Math.round(core.Ve || 0), Wmax_uWs, maxTurnsFit,
        topoCheck, interleavingCompare,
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
// 5. Interface with DOM elements for advanced optimizer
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
        if (dIlEl) dIlEl.innerText = (s.deltaI_L > 0 ? s.deltaI_L : (s.I_pri_rms || 1) * 0.3).toFixed(2);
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

function detectInnerTerminalTrap(s) {
    if (!s) {
        return { trappedPads: [], hasPri: false, hasSec: false, underFerrite: false };
    }

    const checkSide = (isSec) => {
        const plan = isSec ? s.secPlan : s.priPlan;
        if (!plan || !plan.turnsList || plan.turnsList.length === 0) return null;
        const ser = Math.max(1, plan.seriesPerBranch || 1);
        const turnsList = plan.turnsList;
        const allSingleTurn = turnsList.every(t => Math.abs(t - 1.0) < 1e-3);
        const lastTurn = turnsList[(ser - 1) % turnsList.length];
        const lastLayerSingle = !allSingleTurn && ser >= 3 && (ser % 2 === 1) && Math.abs(lastTurn - 1.0) < 1e-3;
        const needsInnerTerminal = !allSingleTurn && (ser % 2 === 1) && !lastLayerSingle;
        if (!needsInnerTerminal) return null;

        const padName = isSec ? 'S2' : 'P2';
        const isPolar = Boolean(
            (s.core && s.core.centerShape === 'round' && s.core.family !== 'CustomAir') ||
            s.spiralShape === 'circular' || s.spiralShape === 'octagonal' || s.spiralShape === 'hexagonal'
        );
        const baseHalfY = isPolar ? (Math.max(s.Dx_cut, s.Dy_cut) / 2) : (s.Dy_cut / 2);
        const W = isSec ? s.W_sec_mm : s.W_pri_mm;
        const body = coreBodySize(s.core);
        const yApprox = baseHalfY + s.clearance_mm + W / 2;
        const underCore = Boolean(s.mode !== 'air_spiral' && s.core && s.core.centerShape === 'round' && yApprox < (body.h / 2));

        return { padName, isSec, underCore };
    };

    const list = [];
    const pTrap = checkSide(false);
    if (pTrap) list.push(pTrap);
    if (s.mode === 'transformer') {
        const sTrap = checkSide(true);
        if (sTrap) list.push(sTrap);
    }

    return {
        trappedPads: list.map(x => x.padName),
        hasPri: list.some(x => !x.isSec),
        hasSec: list.some(x => x.isSec),
        underFerrite: list.some(x => x.underCore)
    };
}

function updatePlanarUI(scrollToAlert = false) {
    const s = lastPlanarState;
    if (!s) return;

    if (!cachedVeOptEl) cachedVeOptEl = document.getElementById('VeOpt') || document.getElementById('VeOpt_planar');
    if (!cachedNOutEl) cachedNOutEl = document.getElementById('nOutput') || document.getElementById('nOutput_planar');
    const veEl = cachedVeOptEl;
    const veCoreEl = document.getElementById('VeCoreOut');
    const nEl = cachedNOutEl;
    const topoGainEl = document.getElementById('topoGainCheckOut');
    const jOutEl = document.getElementById('currentDensityOut');
    const dtOutEl = document.getElementById('tempRiseOut');

    const lOutEl = document.getElementById('lOutput');
    if (lOutEl) lOutEl.innerText = s.L_uH.toFixed(2);

    const llkEl = document.getElementById('llkOutput');
    if (llkEl) llkEl.innerText = s.L_lk_uH.toFixed(3);

    if (s.mode === 'air_spiral') {
        document.getElementById('lbl_kpi_L').innerText = planarT('planar_kpi_L_spiral', 'Spiral Inductance (L)');
        document.getElementById('sub_L_models').innerHTML = `Wheeler: ${s.L_mw_uH.toFixed(2)} | Sheet: ${s.L_cs_uH.toFixed(2)} µH`;
        document.getElementById('turnsSummary').innerText = `${s.N1} ${planarT('planar_turns_air', 'turns (air)')} (${s.pcbLayers}L${s.priParallelFactor > 1 ? ` · ${s.priParallelFactor}P` : ''})`;
        if (nEl) nEl.innerText = "1.00";
        if (topoGainEl) topoGainEl.innerText = '';
        document.getElementById('traceWidthOut').innerText = s.W_pri_mm.toFixed(2);
        document.getElementById('traceLenOut').innerText = s.traceLenPri_mm.toFixed(0);
        document.getElementById('fillRatioOut').innerText = (s.rho_fill * 100).toFixed(1);
        if (jOutEl) jOutEl.innerText = `${planarT('planar_j_lbl', 'J (RMS)')}: ${(s.J_pri_A_mm2 || 0).toFixed(1)} A/mm²`;
        document.getElementById('racOutput').innerText = s.R_ac_mOhm.toFixed(0);
        document.getElementById('rdcOutput').innerText = s.R_dc_mOhm.toFixed(0);
        document.getElementById('frOutput').innerText = s.Fr.toFixed(2);
        document.getElementById('bmaxOutput').innerText = planarT('planar_air_core', 'Air core');
        if (veCoreEl) veCoreEl.innerText = "0";
        if (veEl) veEl.innerText = "0";
        document.getElementById('ptotLossOut').innerText = (s.P_cu_W || 0).toFixed(2);
        document.getElementById('pfeOut').innerText = "0";
        document.getElementById('pcuOut').innerText = (s.P_cu_W || 0).toFixed(2);
        if (dtOutEl) {
            const dtVal = s.deltaT_est_C || 0;
            dtOutEl.style.color = dtVal > 45 ? '#ef5350' : (dtVal > 30 ? '#ffb74d' : '#81c784');
            dtOutEl.innerText = `${planarT('planar_dt_lbl', 'ΔT (est.)')}: +${dtVal.toFixed(1)} °C`;
        }
        document.getElementById('footprintAreaOut').innerText = `${s.d_out_mm.toFixed(1)}×${s.d_out_mm.toFixed(1)}`;
        document.getElementById('totalHeightOut').innerText = (s.totalPcbThick_mm || 1.6).toFixed(2);
        document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_q', 'Q Factor & C_tune');
        document.getElementById('extraMetricOut').innerText = `Q ≈ ${s.Q_est.toFixed(0)} | ${s.C_tune_pF.toFixed(1)} pF`;
        document.getElementById('skinDepthOut').innerText = s.delta_um.toFixed(1);
    } else {
        const body = coreBodySize(s.core);
        const llkNhText = s.mode === 'transformer' ? ` (${(s.L_lk_uH * 1000).toFixed(1)} nH)` : '';
        document.getElementById('lbl_kpi_L').innerText = s.mode === 'transformer'
            ? planarT('planar_kpi_Lm', 'Magnetizing Ind. (Lm)')
            : planarT('planar_kpi_L_coil', 'Planar Coil Ind. (L)');
        document.getElementById('sub_L_models').innerHTML = s.mode === 'transformer'
            ? `${planarT('planar_leakage', 'Leakage (L_lk)')}: <span id="llkOutput">${s.L_lk_uH.toFixed(3)}</span> µH${llkNhText}`
            : `ΔI_L: ${(s.deltaI_L || 0).toFixed(2)} A · AL_eff: ${Math.round(s.AL_eff_nH || 0)} nH/T²`;

        const secParBadge = (s.mode === 'transformer' && s.secParallelFactor > 1) ? ` · ${s.secParallelFactor}P` : '';
        document.getElementById('turnsSummary').innerText = s.mode === 'transformer'
            ? `N1:${s.N1} / N2:${s.N2} (${s.pcbLayers}L${secParBadge})`
            : `N:${s.N1} (${s.pcbLayers}L${s.priParallelFactor > 1 ? ` · ${s.priParallelFactor}P` : ''})`;

        if (nEl) nEl.innerText = s.turnsRatio.toFixed(2);
        if (topoGainEl) {
            if (s.mode === 'transformer' && s.topoCheck && s.topoCheck.badgeText) {
                const col = s.topoCheck.warnLevel === 'err' ? '#ef5350' : (s.topoCheck.warnLevel === 'warn' ? '#ffb74d' : '#81c784');
                topoGainEl.style.color = col;
                topoGainEl.innerText = s.topoCheck.badgeText;
            } else {
                topoGainEl.innerText = '';
            }
        }

        document.getElementById('traceWidthOut').innerText = s.mode === 'transformer'
            ? `P:${s.W_pri_mm.toFixed(2)} / S:${s.W_sec_mm.toFixed(2)}`
            : s.W_pri_mm.toFixed(2);
        document.getElementById('traceLenOut').innerText = s.mode === 'transformer'
            ? `P:${s.traceLenPri_mm.toFixed(0)} / S:${s.traceLenSec_mm.toFixed(0)}`
            : s.traceLenPri_mm.toFixed(0);
        document.getElementById('fillRatioOut').innerText = (s.rho_fill * 100).toFixed(1);

        if (jOutEl) {
            jOutEl.innerText = s.mode === 'transformer'
                ? `${planarT('planar_j_lbl', 'J (RMS)')}: P ${s.J_pri_A_mm2.toFixed(1)} / S ${s.J_sec_A_mm2.toFixed(1)} A/mm²`
                : `${planarT('planar_j_lbl', 'J (RMS)')}: ${s.J_pri_A_mm2.toFixed(1)} A/mm²`;
        }

        document.getElementById('racOutput').innerText = s.R_ac_mOhm.toFixed(1);
        document.getElementById('rdcOutput').innerText = s.mode === 'transformer'
            ? `${s.R_dc_pri_mOhm.toFixed(1)} / ${s.R_dc_sec_mOhm.toFixed(1)}`
            : s.R_dc_pri_mOhm.toFixed(1);
        document.getElementById('frOutput').innerText = s.Fr.toFixed(2);
        document.getElementById('bmaxOutput').innerText = `${s.B_pk_mT.toFixed(0)} / Δ${s.deltaB_mT.toFixed(0)}`;
        if (veCoreEl) veCoreEl.innerText = (s.VeCore_mm3 || Math.round(s.core.Ve || 0)).toFixed(0);
        if (veEl) veEl.innerText = s.VeOpt_mm3.toFixed(0);

        document.getElementById('ptotLossOut').innerText = (s.P_fe_W + s.P_cu_W).toFixed(2);
        document.getElementById('pfeOut').innerText = s.P_fe_W.toFixed(2);
        document.getElementById('pcuOut').innerText = s.P_cu_W.toFixed(2);
        if (dtOutEl) {
            const T_est_total = (s.T_c || 85) + s.deltaT_est_C;
            const dtCol = (s.deltaT_est_C > 45 || T_est_total > 125) ? '#ef5350' : (s.deltaT_est_C > 30 ? '#ffb74d' : '#81c784');
            dtOutEl.style.color = dtCol;
            dtOutEl.innerText = `${planarT('planar_dt_lbl', 'ΔT (est.)')}: +${s.deltaT_est_C.toFixed(1)} °C (~${Math.round(T_est_total)} °C · ${s.Rth_est_C_W.toFixed(1)} °C/W)`;
        }

        document.getElementById('footprintAreaOut').innerText = `${body.w.toFixed(1)}×${body.h.toFixed(1)}`;
        document.getElementById('totalHeightOut').innerText = s.core.B_set.toFixed(1);
        if (s.mode === 'transformer') {
            document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_cww', 'Winding Capacitance (C_ww)');
            document.getElementById('extraMetricOut').innerText = `${s.C_ww_pF.toFixed(1)} pF`;
        } else {
            document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_energy', 'Stored Energy (W_max)');
            document.getElementById('extraMetricOut').innerText = `${s.Wmax_uWs} µWs`;
        }
        document.getElementById('skinDepthOut').innerText = s.delta_um.toFixed(1);
    }

    syncAdvancedOptimizerDomFlags(s);

    const gapBoxEl = document.getElementById('gapInputBox');
    const gapInputEl = document.getElementById('airGapMm');
    if (gapBoxEl && gapInputEl) {
        let inlineWarn = document.getElementById('airGapInlineWarn');
        if (!inlineWarn) {
            inlineWarn = document.createElement('div');
            inlineWarn.id = 'airGapInlineWarn';
            inlineWarn.className = 'text-warning fw-semibold mt-1';
            inlineWarn.style.cssText = 'font-size:11px; line-height:1.25;';
            gapBoxEl.appendChild(inlineWarn);
        }
        if (s.mode !== 'air_spiral' && s.gapMissing) {
            gapInputEl.classList.remove('border-secondary', 'text-light');
            gapInputEl.classList.add('border-danger', 'text-warning');
            const warnKey = s.mode === 'transformer' ? 'planar_gap_inline_warn' : 'planar_gap_ind_inline_warn';
            inlineWarn.innerText = planarT(warnKey, '⚠ Enter Air Gap > 0 (Recommended ≈ {g} mm)')
                .replace('{g}', (s.recGap_mm || 0.25).toFixed(2));
            inlineWarn.style.display = 'block';
        } else {
            gapInputEl.classList.remove('border-danger', 'text-warning');
            gapInputEl.classList.add('border-secondary', 'text-light');
            inlineWarn.style.display = 'none';
        }
    }

    const alertDiv = document.getElementById('planarDesignAlert');
    const racTitleEl = document.getElementById('racOutput')?.closest('.card, .kpi-card, div')?.querySelector('.small, h6, .kpi-label');
    if (racTitleEl) {
        if (!racTitleEl.dataset.origText) racTitleEl.dataset.origText = racTitleEl.innerText;
        racTitleEl.innerText = s.mode === 'transformer'
            ? planarT('planar_kpi_rac_pri', 'DCR & R_AC (Pri)')
            : racTitleEl.dataset.origText;
    }
    if (s.mode === 'air_spiral') {
        if (s.windowExceeded) {
            alertDiv.innerHTML = `<div class="planar-badge-err"><b>${planarT('planar_alert_geom_title', 'Geometry error:')}</b> ${planarT('planar_alert_geom', 'The selected turns ({n}) and trace width ({w} mm) do not fit the outer diameter ({d} mm). Reduce the trace width or enlarge the outer size.').replace('{n}', s.N1).replace('{w}', s.W_pri_mm).replace('{d}', s.d_out_mm)}</div>`;
        } else if (s.diffPct > 5.0) {
            alertDiv.innerHTML = `<div class="planar-badge-warn"><b>${planarT('planar_alert_hollow_title', 'Model warning (hollow coil, ρ={rho}%):').replace('{rho}', (s.rho_fill * 100).toFixed(1))}</b> ${planarT('planar_alert_hollow', 'Modified Wheeler ({mw} µH) and Current-Sheet ({cs} µH) models differ by {pct}%. Measure the first PCB prototype before fixing the resonance capacitor.').replace('{mw}', s.L_mw_uH.toFixed(3)).replace('{cs}', s.L_cs_uH.toFixed(3)).replace('{pct}', s.diffPct.toFixed(1))}</div>`;
        } else {
            alertDiv.innerHTML = `<div class="planar-badge-ok"><b>${planarT('planar_alert_spiral_ok_title', 'PCB spiral verified:')}</b> ${planarT('planar_alert_spiral_ok', 'Inner opening d_in = {din} mm. The two analytical models agree within {pct}%.').replace('{din}', s.d_in_mm.toFixed(2)).replace('{pct}', s.diffPct.toFixed(2))}</div>`;
        }
    } else if (s.gapMissing || s.windowExceeded || s.saturated || (s.topoCheck && s.topoCheck.warnLevel === 'err')) {
        let reasons = [];
        if (s.gapMissing) {
            const gapReasonKey = s.mode === 'transformer' ? 'planar_reason_flyback_no_gap' : 'planar_reason_ind_no_gap';
            reasons.push(
                planarT(gapReasonKey, 'Flyback transformers require an air gap (Air Gap l_g > 0 mm); it cannot be left at 0 mm (recommended l_g ≈ {g} mm)')
                    .replace('{g}', (s.recGap_mm || 0.25).toFixed(2))
            );
        }
        if (s.widthExceeded) reasons.push(planarT('planar_reason_width', 'PCB traces exceed the core window width ({w} mm)').replace('{w}', s.physicalBridgeWidth_mm.toFixed(2)));
        if (s.heightExceeded) reasons.push(planarT('planar_reason_height', 'Total PCB thickness ({t} mm) exceeds the core window height ({h} mm)').replace('{t}', s.totalPcbThick_mm.toFixed(2)).replace('{h}', s.core.F_win.toFixed(2)));
        if (s.saturated) reasons.push(planarT('planar_reason_sat', 'Peak flux density ({b} mT) is close to ferrite saturation').replace('{b}', s.B_pk_mT.toFixed(0)));
        if (s.topoCheck && s.topoCheck.alertMsg) reasons.push(s.topoCheck.alertMsg);

        const showSizeHint = s.windowExceeded || (!s.gapMissing && s.saturated);
        const hint = showSizeHint ? ` ${planarT('planar_alert_phys_hint', 'Choose a larger planar core (e.g. ELP 43/10/28) or more PCB layers.')}` : '';
        alertDiv.innerHTML = `<div class="planar-badge-err"><b>${planarT('planar_alert_phys_title', 'Physical / electrical warning:')}</b> ${reasons.join(' | ')}.${hint}</div>`;
    } else if (s.topoCheck && s.topoCheck.warnLevel === 'warn' && s.topoCheck.alertMsg) {
        alertDiv.innerHTML = `<div class="planar-badge-warn">${s.topoCheck.alertMsg}</div>`;
    } else {
        const dabNote = (s.topoCheck && s.topoCheck.dabNote) ? ` ${s.topoCheck.dabNote}` : '';
        alertDiv.innerHTML = `<div class="planar-badge-ok"><b>${planarT('planar_alert_ok_title', 'Planar design OK ({core}):').replace('{core}', s.core.name)}</b> ${planarT('planar_alert_ok', 'PCB thickness {t} mm fits the {h} mm window height. Interleaving keeps leakage at {llk} µH.').replace('{t}', s.totalPcbThick_mm.toFixed(2)).replace('{h}', s.core.F_win.toFixed(2)).replace('{llk}', s.L_lk_uH.toFixed(3))}${dabNote}</div>`;
    }

    const trapInfo = detectInnerTerminalTrap(s);
    if (alertDiv && trapInfo.trappedPads.length > 0) {
        const padsTxt = trapInfo.trappedPads.join(', ');
        const hintTxt = s.mode === 'transformer'
            ? planarT('planar_inner_pad_hint_trafo', 'even-layer Series or 1T per layer')
            : planarT('planar_inner_pad_hint_ind', 'Series-Parallel (2P×2S) / even-layer Series');
        const msgKey = trapInfo.underFerrite ? 'planar_inner_pad_msg_ferrite' : 'planar_inner_pad_msg_open';
        const badgeTitle = planarT('planar_inner_pad_badge_title', 'Inner Terminal Note ({pads}):')
            .replace('{pads}', padsTxt);
        const badgeBody = planarT(msgKey, '')
            .replace(/{pads}/g, padsTxt)
            .replace(/{layers}/g, s.pcbLayers)
            .replace('{hint}', hintTxt);
        alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-warn mt-2"><b>⚠ ${badgeTitle}</b> ${badgeBody}</div>`);
    }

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

    if (s.layersList.length > 0) {
        const effTurnsCol = s.mode === 'transformer' ? `N1:${s.N1} / N2:${s.N2}` : `N:${s.N1}`;
        const effWCol = s.mode === 'transformer' ? `${s.W_pri_mm.toFixed(2)} / ${s.W_sec_mm.toFixed(2)}` : s.W_pri_mm.toFixed(2);
        const effLenCol = s.mode === 'transformer'
            ? `${s.traceLenPri_mm.toFixed(0)} / ${s.traceLenSec_mm.toFixed(0)}`
            : s.traceLenPri_mm.toFixed(0);
        const effRdcCol = s.mode === 'transformer'
            ? `${s.R_dc_pri_mOhm.toFixed(2)} / ${s.R_dc_sec_mOhm.toFixed(2)}`
            : s.R_dc_pri_mOhm.toFixed(2);
        const priSummary = formatPlanSummaryTag(s.mode === 'air_spiral' ? 'Coil' : 'Pri', s.N1, s.priPlan);
        const secSummary = s.mode === 'transformer' ? ` | ${formatPlanSummaryTag('Sec', s.N2, s.secPlan)}` : '';

        tableRowsHtml += `
        <tr style="background: rgba(0, 174, 239, 0.10); border-top: 2px solid #00AEEF; font-weight: 700;">
            <td class="text-info">${planarT('planar_tbl_eff_total', 'Effective Total')}</td>
            <td class="text-light">${s.mode === 'transformer' ? planarT('planar_tbl_eff_roles', 'Effective Pri / Sec') : (s.mode === 'air_spiral' ? planarT('planar_air_role_coil', 'PCB Spiral Coil') : planarT('planar_role_pri', 'Primary (Pri)'))}</td>
            <td class="text-warning">${effTurnsCol}</td>
            <td>${effWCol}</td>
            <td>${s.S_mm.toFixed(2)}</td>
            <td>${effLenCol}</td>
            <td class="text-info">${effRdcCol}</td>
            <td class="small text-warning">${priSummary}${secSummary}</td>
        </tr>`;
    }
    tbody.innerHTML = tableRowsHtml;

    syncFootprintLayerDropdown(s);
    render2DFootprint();
    render2DStackup();
    if (currentPlanarView === '3d') render3DPlanarModel();
    updateCharts();

    if (scrollToAlert && alertDiv) {
        alertDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function syncFootprintLayerDropdown(s) {
    const sel = document.getElementById('viewLayerSelect');
    if (!sel || !s || !Array.isArray(s.layersList)) return;
    const prevVal = sel.value;
    const opts = [
        `<option value="all">${planarT('planar_view_all_layers', 'All Layers (Footprint)')}</option>`,
        ...s.layersList.map((l, idx) => {
            const shortRole = s.mode === 'air_spiral' ? 'Coil' : (l.isPri !== false ? 'Pri' : 'Sec');
            const parTag = l.isParallelLayer ? ' ||' : '';
            return `<option value="layer_${idx}">L${idx + 1}: ${shortRole} (${l.turns}T${parTag})</option>`;
        })
    ];
    sel.innerHTML = opts.join('');
    if (Array.from(sel.options).some(o => o.value === prevVal)) {
        sel.value = prevVal;
    } else if (prevVal === 'sec') {
        const firstSecIdx = s.layersList.findIndex(l => l.isPri === false);
        sel.value = firstSecIdx >= 0 ? `layer_${firstSecIdx}` : 'all';
    } else {
        sel.value = 'all';
    }
}

// ----------------------------------------------------------------
// 6. Geometry / view switching for planar design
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

function generateContinuousSpiralPath(
    cx, cy, innerW, innerH, turns, W, S, clearance,
    shapeKey = 'stadium', core = null, flip180 = false,
    mirrorX = false, oppKeepoutY = 0, connectInnerCenter = false,
    selfKeepoutY = 0, startXOverride = 0
) {
    const pts = [];
    const pitch = W + S;
    const r0 = clearance + W / 2;
    const safeTurns = Math.max(0.5, Number(turns) || 1);
    const isRoundCore = Boolean(core && core.centerShape === 'round' && core.family !== 'CustomAir');
    const usePolar = isRoundCore || shapeKey === 'circular' || shapeKey === 'octagonal' || shapeKey === 'hexagonal';
    const keepout = Math.max(0, Number(oppKeepoutY) || 0);
    const selfKeepout = Math.max(0, Number(selfKeepoutY) || 0);

    const pushPt = (x, y) => {
        if (pts.length === 0 || Math.hypot(pts[pts.length - 1][0] - x, pts[pts.length - 1][1] - y) > 1e-5) {
            pts.push([x, y]);
        }
    };
    const pushLine = (x1, y1, x2, y2, segs = 8) => {
        for (let s = 1; s <= segs; s++) {
            const t = s / segs;
            pushPt(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
        }
    };

    const polarSideBump = (theta, baseR, targetAng, amount) => {
        if (amount <= 0) return 0;
        let openHalf = Math.PI * 0.32;
        if (isRoundCore) {
            const rCav = (core.E || (baseR * 2 + 4)) / 2;
            const xOpen = (core.W_open || core.E_min || core.E * 0.75) / 2;
            openHalf = Math.max(0.35, Math.asin(Math.min(0.92, Math.max(0.40, xOpen / rCav))) * 0.90);
        }
        let d = ((theta - targetAng) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
        const absD = Math.abs(d);
        if (absD >= openHalf) return 0;
        const plateau = openHalf * 0.32;
        if (absD <= plateau) return amount;
        const t = (absD - plateau) / Math.max(1e-4, openHalf - plateau);
        return amount * 0.5 * (1 + Math.cos(Math.PI * t));
    };

    const polarTotalBump = (theta, baseR) =>
        polarSideBump(theta, baseR, -Math.PI / 2, keepout) +
        polarSideBump(theta, baseR, Math.PI / 2, selfKeepout);

    // A) Tek turlu sargı (turns === 1.0)
    if (Math.abs(safeTurns - 1.0) < 1e-3) {
        if (usePolar) {
            const baseR = Math.max(innerW, innerH) / 2;
            const R = baseR + r0;
            const nSides = shapeKey === 'octagonal' ? 8 : (shapeKey === 'hexagonal' ? 6 : 0);
            const halfGap = Math.min((R + selfKeepout) * 0.58, Math.max(W / 2 + Math.max(S, 0.55) / 2, W * 0.60));
            const gapAng = Math.asin(Math.min(0.84, halfGap / Math.max(R + selfKeepout, 0.5)));
            const startAngOff1T = Math.asin(Math.max(-0.42, Math.min(0.42, (Number(startXOverride) || 0) / Math.max(R + selfKeepout, 0.5))));
            const aStart = connectInnerCenter ? (Math.PI / 2 - startAngOff1T) : (Math.PI / 2 - gapAng);
            const aEnd = -1.5 * Math.PI + gapAng;

            const polarPt = (theta) => {
                let R_eff = R + polarTotalBump(theta, baseR);
                if (nSides > 0 && !isRoundCore) {
                    const sector = (2 * Math.PI) / nSides;
                    let mod = (theta + Math.PI / nSides) % sector;
                    if (mod < 0) mod += sector;
                    const angLocal = mod - sector / 2;
                    const polyScale = Math.cos(sector / 2) / Math.max(0.4, Math.cos(angLocal));
                    R_eff = R_eff * (0.14 + 0.86 * polyScale);
                }
                return [R_eff * Math.cos(theta), R_eff * Math.sin(theta)];
            };

            const pStartArc = polarPt(aStart);
            const pEndArc = polarPt(aEnd);
            const yStub = Math.max(pEndArc[1], R + selfKeepout) + Math.max(1.3, Math.min(3.0, W * 0.30 + 0.9));

            if (connectInnerCenter) {
                pushPt(pStartArc[0], pStartArc[1]);
            } else {
                pushPt(pStartArc[0], yStub);
                pushLine(pStartArc[0], yStub, pStartArc[0], pStartArc[1], 4);
            }
            const arcSteps = 160;
            for (let i = 1; i <= arcSteps; i++) {
                const theta = aStart + (aEnd - aStart) * (i / arcSteps);
                const p = polarPt(theta);
                pushPt(p[0], p[1]);
            }
            pushLine(pEndArc[0], pEndArc[1], pEndArc[0], yStub, 4);
        } else {
            const hx = innerW / 2;
            const hyPos = innerH / 2 + selfKeepout;
            const hyNeg = innerH / 2 + keepout;
            const isSquare = (shapeKey === 'square');
            const arcSteps = 24;
            const cornerPt = (cx_c, cy_c, r, ang) => {
                const ca = Math.cos(ang), sa = Math.sin(ang);
                if (!isSquare) return [cx_c + r * ca, cy_c + r * sa];
                const pExp = 6;
                const norm = Math.pow(Math.pow(Math.abs(ca), pExp) + Math.pow(Math.abs(sa), pExp), 1 / pExp);
                return [cx_c + (r * ca) / norm, cy_c + (r * sa) / norm];
            };

            const xChannel = hx + r0;
            const minHalfGap = W / 2 + Math.max(S, 0.55) / 2;
            let xTerm = Math.min(xChannel, Math.max(minHalfGap, hx * 0.55 + W * 0.22));
            const yLoop = hyPos + r0;
            const yStub = yLoop + Math.max(1.3, Math.min(3.0, W * 0.28 + 0.9));

            let a0_br = Math.PI / 2;
            let yJoin = yLoop;
            if (xTerm >= hx) {
                const cosA = Math.min(1.0, Math.max(0.0, (xTerm - hx) / Math.max(r0, 1e-4)));
                a0_br = Math.acos(cosA);
                const pJoin = cornerPt(hx, hyPos, r0, a0_br);
                xTerm = pJoin[0];
                yJoin = pJoin[1];
            }

            if (connectInnerCenter) {
                const xStart1T = Math.max(-hx, Math.min(hx, Number(startXOverride) || 0));
                pushPt(xStart1T, yLoop);
                pushLine(xStart1T, yLoop, hx, yLoop, 5);
                for (let s = 1; s <= arcSteps; s++) {
                    const p = cornerPt(hx, hyPos, r0, (Math.PI / 2) * (1 - s / arcSteps));
                    pushPt(p[0], p[1]);
                }
            } else {
                pushPt(xTerm, yStub);
                pushLine(xTerm, yStub, xTerm, yJoin, 4);
                if (xTerm < hx) pushLine(xTerm, yLoop, hx, yLoop, 4);
                for (let s = 1; s <= arcSteps; s++) {
                    const p = cornerPt(hx, hyPos, r0, a0_br * (1 - s / arcSteps));
                    pushPt(p[0], p[1]);
                }
            }

            pushLine(hx + r0, hyPos, hx + r0, -hyNeg, 10);
            for (let s = 1; s <= arcSteps; s++) {
                const p = cornerPt(hx, -hyNeg, r0, -(Math.PI / 2) * (s / arcSteps));
                pushPt(p[0], p[1]);
            }
            pushLine(hx, -hyNeg - r0, -hx, -hyNeg - r0, 8);
            for (let s = 1; s <= arcSteps; s++) {
                const p = cornerPt(-hx, -hyNeg, r0, -Math.PI / 2 - (Math.PI / 2) * (s / arcSteps));
                pushPt(p[0], p[1]);
            }
            pushLine(-hx - r0, -hyNeg, -hx - r0, hyPos, 10);

            const aEnd_bl = Math.PI - a0_br;
            for (let s = 1; s <= arcSteps; s++) {
                const p = cornerPt(-hx, hyPos, r0, Math.PI - (Math.PI - aEnd_bl) * (s / arcSteps));
                pushPt(p[0], p[1]);
            }
            if (xTerm < hx) pushLine(-hx, yLoop, -xTerm, yLoop, 4);
            pushLine(-xTerm, yJoin, -xTerm, yStub, 4);
        }
    }
    // B) Çok turlu polar spiral (ER/EQ/RM)
    else if (usePolar) {
        const baseR = Math.max(innerW, innerH) / 2;
        const nSides = shapeKey === 'octagonal' ? 8 : (shapeKey === 'hexagonal' ? 6 : 0);
        let rampSpan = Math.PI * 0.34;
        if (isRoundCore) {
            const rCav = (core.E || (baseR * 2 + 4)) / 2;
            const xOpen = (core.W_open || core.E_min || core.E * 0.75) / 2;
            const openHalfAngle = Math.asin(Math.min(0.92, Math.max(0.42, xOpen / rCav)));
            rampSpan = Math.max(0.38, openHalfAngle * 0.90);
        }

        const stepsPerTurn = 180;
        const rampFrac = rampSpan / (2 * Math.PI);
        const nonRamp = 1 - rampFrac;
        const rStart = baseR + r0 + selfKeepout;
        const startAngOff = Math.asin(Math.max(-0.42, Math.min(0.42, (Number(startXOverride) || 0) / Math.max(rStart, 0.5))));
        const thetaStart = Math.PI / 2 - startAngOff;

        const baseTurnPts = [];
        for (let m = 0; m <= stepsPerTurn; m++) {
            const frac = m / stepsPerTurn;
            let rBase;
            if (frac <= nonRamp) {
                rBase = baseR + r0;
            } else {
                const t = (frac - nonRamp) / rampFrac;
                const sVal = 0.5 * (1 - Math.cos(Math.PI * t));
                rBase = baseR + r0 + sVal * pitch;
            }
            const theta = thetaStart - frac * 2 * Math.PI;
            let R_eff = rBase + polarTotalBump(theta, baseR);
            if (nSides > 0 && !isRoundCore) {
                const sector = (2 * Math.PI) / nSides;
                let mod = (theta + Math.PI / nSides) % sector;
                if (mod < 0) mod += sector;
                const angLocal = mod - sector / 2;
                const polyScale = Math.cos(sector / 2) / Math.max(0.4, Math.cos(angLocal));
                R_eff = R_eff * (0.14 + 0.86 * polyScale);
            }
            baseTurnPts.push([R_eff * Math.cos(theta), R_eff * Math.sin(theta)]);
        }

        const baseNormals = [];
        for (let m = 0; m <= stepsPerTurn; m++) {
            const pPrev = baseTurnPts[Math.max(0, m - 1)];
            const pNext = baseTurnPts[Math.min(stepsPerTurn, m + 1)];
            const dx = pNext[0] - pPrev[0];
            const dy = pNext[1] - pPrev[1];
            const L = Math.hypot(dx, dy) || 1;
            baseNormals.push([-dy / L, dx / L]);
        }

        const endLimitU = safeTurns >= 1.5 ? (safeTurns - rampFrac * 0.72) : safeTurns;
        const endStepsTotal = Math.max(20, Math.round(endLimitU * stepsPerTurn));
        for (let i = 0; i <= endStepsTotal; i++) {
            const u = i / stepsPerTurn;
            const k = Math.floor(u);
            const m = Math.min(stepsPerTurn, i - k * stepsPerTurn);
            const [bx, by] = baseTurnPts[m];
            const [nx, ny] = baseNormals[m];
            pushPt(bx + k * pitch * nx, by + k * pitch * ny);
        }
    }
    // C) Çok turlu kare spiral
    else if (shapeKey === 'square') {
        const hx = innerW / 2;
        const hyPos = innerH / 2 + selfKeepout;
        const hyNeg = innerH / 2 + keepout;
        const fullTurns = Math.floor(safeTurns);
        const rem = safeTurns - fullTurns;
        const totalLoops = fullTurns + (rem > 1e-3 ? 1 : 0);
        const chamBase = Math.max(0.15, Math.min(W * 0.45, Math.min(hx, hyPos) * 0.35));
        const t225 = Math.SQRT2 - 1;
        const maxXStart = Math.max(0, hx + r0 - chamBase - 0.15);
        const xStart = Math.max(-maxXStart, Math.min(maxXStart, Number(startXOverride) || 0));

        for (let k = 0; k < totalLoops; k++) {
            const isLast = (k === totalLoops - 1);
            const rk = r0 + k * pitch;
            const fracLim = (isLast && rem > 1e-3) ? rem : 1.0;
            const X = hx + rk;
            const Ypos = hyPos + rk;
            const Yneg = hyNeg + rk;
            const c = Math.min(chamBase + k * pitch * t225, Math.min(X, Ypos) * 0.62);

            if (k === 0) {
                pushPt(xStart, Ypos);
                pushLine(xStart, Ypos, X - c, Ypos, 5);
            } else {
                pushLine(pts[pts.length - 1][0], Ypos, X - c, Ypos, 6);
            }
            if (fracLim < 0.2) break;

            pushLine(X - c, Ypos, X, Ypos - c, 3);
            pushLine(X, Ypos - c, X, -Yneg + c, 8);
            if (fracLim < 0.45) break;

            pushLine(X, -Yneg + c, X - c, -Yneg, 3);
            pushLine(X - c, -Yneg, -X + c, -Yneg, 6);
            if (fracLim < 0.7) break;

            pushLine(-X + c, -Yneg, -X, -Yneg + c, 3);
            if (!isLast) {
                pushLine(-X, -Yneg + c, -X, Ypos - c, 8);
                pushLine(-X, Ypos - c, -X + c + pitch, Ypos + pitch, 5);
            } else {
                pushLine(-X, -Yneg + c, -X, Ypos + Math.max(1.0, W * 0.35), 9);
            }
        }
    }
    // D) Çok turlu stadium spiral (ELP / dikdörtgen)
    else {
        const hx = innerW / 2;
        const hyPos = innerH / 2 + selfKeepout;
        const hyNeg = innerH / 2 + keepout;
        const fullTurns = Math.floor(safeTurns);
        const rem = safeTurns - fullTurns;
        const totalLoops = fullTurns + (rem > 1e-3 ? 1 : 0);
        const arcSteps = 28;
        const xStart = Math.max(-hx, Math.min(hx, Number(startXOverride) || 0));

        for (let k = 0; k < totalLoops; k++) {
            const isLast = (k === totalLoops - 1);
            const rk = r0 + k * pitch;
            const fracLim = (isLast && rem > 1e-3) ? rem : 1.0;

            if (k === 0) {
                pushPt(xStart, hyPos + rk);
                pushLine(xStart, hyPos + rk, hx, hyPos + rk, 5);
            } else {
                pushLine(-hx, hyPos + rk, hx, hyPos + rk, 8);
            }
            if (fracLim < 0.2) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = (Math.PI / 2) * (1 - s / arcSteps);
                pushPt(hx + rk * Math.cos(a), hyPos + rk * Math.sin(a));
            }
            pushLine(hx + rk, hyPos, hx + rk, -hyNeg, 10);
            if (fracLim < 0.45) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = -(Math.PI / 2) * (s / arcSteps);
                pushPt(hx + rk * Math.cos(a), -hyNeg + rk * Math.sin(a));
            }
            pushLine(hx, -hyNeg - rk, -hx, -hyNeg - rk, 8);
            if (fracLim < 0.7) break;

            for (let s = 1; s <= arcSteps; s++) {
                const a = -Math.PI / 2 - (Math.PI / 2) * (s / arcSteps);
                pushPt(-hx + rk * Math.cos(a), -hyNeg + rk * Math.sin(a));
            }
            pushLine(-hx - rk, -hyNeg, -hx - rk, hyPos, 10);

            const endStep = isLast ? Math.round(arcSteps * 0.56) : arcSteps;
            for (let s = 1; s <= endStep; s++) {
                const alpha = (Math.PI / 2) * (s / arcSteps);
                const ca = Math.cos(alpha), sa = Math.sin(alpha);
                const x0 = -r0 * ca;
                const y0 = (r0 + pitch) * sa;
                const nx = -(r0 + pitch) * ca;
                const ny = r0 * sa;
                const nlen = Math.hypot(nx, ny) || 1;
                pushPt(-hx + x0 + k * pitch * (nx / nlen), hyPos + y0 + k * pitch * (ny / nlen));
            }
        }
    }

    const finalPts = pts.map(([x, y]) => {
        const mx = mirrorX ? -x : x;
        return flip180 ? [cx - mx, cy - y] : [cx + mx, cy + y];
    });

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

function calcInnerViaDims(W, S, clearance, maxDia = 2.0) {
    const maxFromTrace = W + Math.min(S, 0.25) * 0.35;
    const maxFromEdge = Math.max(0.50, (clearance + W / 2 - 0.52) * 2);
    const size = Math.max(0.50, Math.min(maxDia, W * 0.90, maxFromTrace, maxFromEdge));
    const drill = Math.max(0.25, Math.min(size - 0.24, size * 0.48));
    return { size, drill, r: size / 2 };
}


function buildPlanarFootprintLayout(s) {
    const isAir = (s.mode === 'air_spiral');
    const coreArg = isAir ? null : s.core;
    const isInductor = (s.mode === 'inductor_core');
    const body = coreBodySize(s.core);
    const nLayers = s.layersList.length;
    const isoGap = isAir ? (Math.max(s.S_mm, 0.25) + 0.20) : (Math.max(s.S_mm, 0.55) + 0.25);
    const isPolarGeom = Boolean(
        (coreArg && coreArg.centerShape === 'round' && coreArg.family !== 'CustomAir') ||
        s.spiralShape === 'circular' || s.spiralShape === 'octagonal' || s.spiralShape === 'hexagonal'
    );
    const baseHalfY = isPolarGeom ? (Math.max(s.Dx_cut, s.Dy_cut) / 2) : (s.Dy_cut / 2);

    const viaPriD = isAir
        ? Math.max(1.6, Math.min(2.4, calcSafeViaRadius(s.W_pri_mm, s.S_mm, 0.55) * 2))
        : Math.max(isInductor ? 2.6 : 2.0, calcSafeViaRadius(s.W_pri_mm, s.S_mm, s.clearance_mm) * 2);
    const drillPriD = isAir
        ? Math.max(0.75, viaPriD * 0.46)
        : Math.max(isInductor ? 1.1 : 0.8, viaPriD * 0.46);
    const viaSecD = s.mode === 'transformer'
        ? Math.max(2.0, calcSafeViaRadius(s.W_sec_mm, s.S_mm, s.clearance_mm) * 2)
        : viaPriD;
    const drillSecD = Math.max(0.8, viaSecD * 0.46);

    const terminalPads = [];
    const internalVias = [];
    const layers = [];

    const buildSplitKicadPads = (spPts, mainW, startNode, startLead, endNode, endLead) => {
        const allSegs = [];
        if (startLead && startLead.pts && startLead.pts.length >= 2) allSegs.push(startLead);
        allSegs.push({ pts: spPts, width: mainW });
        if (endLead && endLead.pts && endLead.pts.length >= 2) allSegs.push(endLead);

        if (!startNode || !endNode || startNode.name === endNode.name || spPts.length < 3) {
            const anchor = endNode || startNode;
            return {
                segments: allSegs,
                kicadPads: [{ padName: anchor.name, anchorPad: anchor, segments: allSegs }]
            };
        }

        let splitIdx = Math.floor(spPts.length / 2);
        let bestMinDist = -1;
        for (let i = 1; i < spPts.length - 1; i++) {
            const dStart = Math.hypot(spPts[i][0] - startNode.x, spPts[i][1] - startNode.y);
            const dEnd = Math.hypot(spPts[i][0] - endNode.x, spPts[i][1] - endNode.y);
            const minD = Math.min(dStart, dEnd);
            if (minD > bestMinDist) {
                bestMinDist = minD;
                splitIdx = i;
            }
        }

        const segs1 = [];
        if (startLead && startLead.pts && startLead.pts.length >= 2) segs1.push(startLead);
        segs1.push({ pts: spPts.slice(0, splitIdx + 1), width: mainW });

        const segs2 = [{ pts: spPts.slice(splitIdx), width: mainW }];
        if (endLead && endLead.pts && endLead.pts.length >= 2) segs2.push(endLead);

        return {
            segments: allSegs,
            kicadPads: [
                { padName: startNode.name, anchorPad: startNode, segments: segs1 },
                { padName: endNode.name, anchorPad: endNode, segments: segs2 }
            ]
        };
    };

    const hasSec = (s.mode === 'transformer' && s.layersList.some(l => l.isPri === false));

    const analyzeWinding = (isSec) => {
        const plan = isSec ? s.secPlan : s.priPlan;
        const ser = Math.max(1, plan?.seriesPerBranch || 1);
        const W = isSec ? s.W_sec_mm : s.W_pri_mm;
        const termD = isSec ? viaSecD : viaPriD;
        const termDrill = isSec ? drillSecD : drillPriD;
        let seq = 0;
        const items = [];
        s.layersList.forEach((l, idx) => {
            const layerIsSec = (l.isPri === false && s.mode === 'transformer');
            if (layerIsSec !== isSec) return;
            const kiLayer = idx === 0 ? 'F.Cu' : (idx === nLayers - 1 ? 'B.Cu' : `In${idx}.Cu`);
            const seqIdx = seq++;
            const seriesStep = seqIdx % ser;
            items.push({ idx, kiLayer, isSec, seqIdx, seriesStep, ser, turns: l.turns, W: l.W });
        });

        const allSingleTurn = items.length > 0 && items.every(it => Math.abs(it.turns - 1.0) < 1e-3);
        const lastSeriesItem = items.find(it => it.seriesStep === ser - 1);
        const lastLayerSingle = !allSingleTurn && ser >= 3 && (ser % 2 === 1) &&
            Boolean(lastSeriesItem && Math.abs(lastSeriesItem.turns - 1.0) < 1e-3);
        const needsInnerVia = !allSingleTurn && ser >= 2;
        const needsInnerTerminal = !allSingleTurn && (ser % 2 === 1) && !lastLayerSingle;
        const innerViaCount = needsInnerVia ? Math.floor(ser / 2) : 0;
        const innerCount = innerViaCount + (needsInnerTerminal ? 1 : 0);
        const useInnerPocket = !isAir && !allSingleTurn && (innerCount >= 2 || lastLayerSingle);

        let innerDims, yInnerMag, selfKeepoutY, innerPitch, innerXAt;

        if (isAir) {
            let maxAirDia = needsInnerTerminal
                ? Math.min(termD, Math.max(1.1, Math.min(1.8, (s.Dx_cut - 2 * isoGap) * 0.45)))
                : Math.max(0.55, Math.min(1.2, W * 1.8));
            if (innerCount >= 2) {
                const availSpan = Math.max(1.2, (isPolarGeom ? s.Dx_cut * 0.72 : s.Dx_cut) - 2 * isoGap);
                const maxFitDia = (availSpan - (innerCount - 1) * isoGap) / innerCount;
                maxAirDia = Math.max(0.45, Math.min(maxAirDia, maxFitDia));
            }
            const airViaSize = Math.max(0.45, maxAirDia);
            const airViaDrill = Math.max(0.20, Math.min(airViaSize - 0.22, airViaSize * 0.48));
            innerDims = { size: airViaSize, drill: airViaDrill, r: airViaSize / 2 };
            innerPitch = innerDims.size + isoGap;
            innerXAt = (k) => innerCount <= 1 ? 0 : ((k - (innerCount - 1) / 2) * innerPitch);
            selfKeepoutY = 0;

            if (isPolarGeom) {
                const xMaxInner = innerCount > 1 ? Math.abs(innerXAt(0)) : 0;
                const rLim = Math.max(0, baseHalfY - isoGap - innerDims.r);
                yInnerMag = xMaxInner < rLim ? Math.sqrt(rLim * rLim - xMaxInner * xMaxInner) : 0;
            } else {
                yInnerMag = Math.max(0, baseHalfY - isoGap - innerDims.r);
            }
        } else {
            let maxInnerDia = needsInnerTerminal ? termD : 2.0;
            if (innerCount >= 2) {
                const maxFitDia = ((s.Dx_cut - 0.6) - (innerCount - 1) * isoGap) / innerCount;
                maxInnerDia = Math.max(0.65, Math.min(maxInnerDia, maxFitDia));
            }
            innerDims = calcInnerViaDims(W, s.S_mm, s.clearance_mm, maxInnerDia);
            yInnerMag = useInnerPocket
                ? (baseHalfY + s.clearance_mm + innerDims.r)
                : (baseHalfY + s.clearance_mm + W / 2);
            selfKeepoutY = useInnerPocket ? (innerDims.size + isoGap) : 0;
            innerPitch = innerDims.size + isoGap;
            innerXAt = (k) => innerCount <= 1 ? 0 : ((k - (innerCount - 1) / 2) * innerPitch);
        }

        // Ferrit indüktörde dikdörtgen nüvenin tek iç bağlantısı için yatay çoklu via dizisi hesabı
        let innerStitchOffsets = [];
        let innerStitchD = 0;
        let innerStitchDrill = 0;
        if (isInductor && !isSec && !allSingleTurn && !useInnerPocket && innerCount === 1 && !isPolarGeom) {
            const stD = Math.max(0.75, Math.min(innerDims.size, 1.45));
            const stDrill = Math.max(0.35, Math.min(stD - 0.24, stD * 0.46));
            const dxFlank = innerDims.r + stD / 2 + 0.40;
            const hxLimit = s.Dx_cut / 2 - 0.15;
            if (dxFlank + stD / 2 <= hxLimit) {
                innerStitchOffsets = [-dxFlank, +dxFlank];
                innerStitchD = stD;
                innerStitchDrill = stDrill;
            }
        }

        return {
            isSec, items, ser, W, termD, termDrill,
            allSingleTurn, lastLayerSingle, needsInnerVia, needsInnerTerminal,
            innerViaCount, innerCount, useInnerPocket, selfKeepoutY,
            innerDims, yInnerMag, innerXAt,
            innerStitchOffsets, innerStitchD, innerStitchDrill,
            dir: isSec ? -1 : +1
        };
    };

    const priMeta = analyzeWinding(false);
    const secMeta = hasSec ? analyzeWinding(true) : null;

    const baseInnerEdge = baseHalfY + s.clearance_mm;
    const secExtraBotY = (!isAir && priMeta.innerCount > 0)
        ? Math.max(0, (priMeta.yInnerMag + priMeta.innerDims.r + isoGap) - baseInnerEdge)
        : 0;
    const priExtraTopY = (!isAir && secMeta && secMeta.innerCount > 0)
        ? Math.max(0, (secMeta.yInnerMag + secMeta.innerDims.r + isoGap) - baseInnerEdge)
        : 0;

    const buildSpirals = (meta, oppKeepoutY) => {
        if (!meta) return;
        meta.items.forEach(item => {
            const isSingle = Math.abs(item.turns - 1.0) < 1e-3;
            const isLastSingle = meta.lastLayerSingle && (item.seriesStep === meta.ser - 1);
            const mirrorX = !meta.allSingleTurn && !isLastSingle && meta.ser > 1 && (item.seriesStep % 2 === 1);
            const connectInnerCenter = !meta.allSingleTurn && isSingle && meta.ser > 1 && !isLastSingle;

            let targetInnerX = 0;
            if (!meta.allSingleTurn && !isLastSingle && meta.innerCount > 0) {
                const isEven = (item.seriesStep % 2 === 0);
                const pairIdx = Math.floor(item.seriesStep / 2);
                const nodeIdx = (isEven && item.seriesStep === meta.ser - 1 && meta.needsInnerTerminal)
                    ? meta.innerViaCount
                    : Math.min(meta.innerCount - 1, pairIdx);
                targetInnerX = meta.innerXAt(nodeIdx);
            }
            const xSign = (meta.isSec ? -1 : 1) * (mirrorX ? -1 : 1);
            let localStartX = (meta.useInnerPocket || (isAir && meta.innerCount >= 2)) ? (xSign * targetInnerX) : 0;
            if (meta.innerStitchOffsets.length > 0 && !meta.allSingleTurn && !isLastSingle) {
                localStartX = -Math.abs(meta.innerStitchOffsets[0]);
            }

            item.mirrorX = mirrorX;
            item.connectInnerCenter = connectInnerCenter;
            item.sp = generateContinuousSpiralPath(
                0, 0, s.Dx_cut, s.Dy_cut,
                item.turns, item.W, s.S_mm, s.clearance_mm,
                s.spiralShape, coreArg, meta.isSec, mirrorX, oppKeepoutY, connectInnerCenter,
                meta.selfKeepoutY, localStartX
            );
        });
    };
    buildSpirals(priMeta, priExtraTopY);
    buildSpirals(secMeta, secExtraBotY);

    let globalMaxBotY = isAir ? 0 : (body.h / 2);
    let globalMaxTopY = isAir ? 0 : (body.h / 2);
    const allItems = [...priMeta.items, ...(secMeta ? secMeta.items : [])];
    allItems.forEach(({ sp, W }) => {
        const halfW = W / 2;
        globalMaxBotY = Math.max(globalMaxBotY, sp.maxY + halfW);
        globalMaxTopY = Math.max(globalMaxTopY, -sp.minY + halfW);
    });

    const finalizeWinding = (meta) => {
        if (!meta || meta.items.length === 0) return null;
        const {
            isSec, items, ser, W, termD, termDrill,
            allSingleTurn, lastLayerSingle, needsInnerTerminal,
            innerViaCount, innerDims, yInnerMag, innerXAt,
            innerStitchOffsets, innerStitchD, innerStitchDrill, dir
        } = meta;
        const pPrefix = isSec ? 'S' : 'P';
        const leftName = isSec ? 'S2' : 'P1';
        const rightName = isSec ? 'S1' : 'P2';
        const outerEvenName = isSec ? 'S1' : 'P1';
        const outerOddName = isSec ? 'S2' : 'P2';

        const extBridgeCount = allSingleTurn
            ? Math.max(0, ser - 1)
            : (ser >= 3 ? Math.floor((ser - 1) / 2) : 0);

        const W_lead = (allSingleTurn || lastLayerSingle)
            ? Math.min(W, Math.max(termD * 1.05, 2.4))
            : Math.min(W, Math.max(termD * 1.25, 3.6));

        const bridgeDia = isAir
            ? Math.max(0.65, Math.min(1.6, Math.max(W * 2.0, 0.65)))
            : Math.max(1.6, Math.min(termD, Math.max(W_lead * 0.85, 1.8)));
        const bridgeDrill = isAir
            ? Math.max(0.30, Math.min(bridgeDia - 0.24, bridgeDia * 0.46))
            : Math.max(0.7, bridgeDia * 0.46);
        const stepPitch = Math.max(termD, bridgeDia, W_lead) + isoGap + (isAir ? 0.5 : 0.7);
        const minHalfSpan = ((extBridgeCount + 1) * stepPitch) / 2;
        const hasOuterSingle = allSingleTurn || lastLayerSingle;
        const maxStubX = hasOuterSingle
            ? Math.max(...items
                .filter(it => Math.abs(it.turns - 1.0) < 1e-3)
                .map(it => Math.max(Math.abs(it.sp.startPt[0]), Math.abs(it.sp.endPt[0]))))
            : 0;
        const padOffsetX = Math.max(
            minHalfSpan,
            Math.min(body.w * 0.34, isAir ? 6.5 : 7.8),
            hasOuterSingle ? (maxStubX + Math.max(termD, bridgeDia) / 2 + W_lead / 2 + isoGap) : 0
        );

        const maxSideY = isSec ? globalMaxTopY : globalMaxBotY;
        const yChan1 = dir * (maxSideY + isoGap + W_lead / 2);
        const yChan2 = dir * (Math.abs(yChan1) + W_lead + isoGap);
        const yPad = extBridgeCount > 0
            ? dir * (Math.abs(yChan2) + W_lead / 2 + Math.max(termD / 2, bridgeDia / 2, W_lead / 2) + isoGap)
            : dir * (maxSideY + isoGap + Math.max(termD / 2, W_lead / 2) + 0.4);

        const cleanPolyline = (pts) => {
            const out = [];
            for (let i = 0; i < pts.length; i++) {
                if (!out.length || Math.hypot(pts[i][0] - out[out.length - 1][0], pts[i][1] - out[out.length - 1][1]) > 1e-4) {
                    out.push(pts[i]);
                }
            }
            return out;
        };

        const leftPad = { name: leftName, label: leftName, isSec, x: -padOffsetX, y: yPad, tailY: yPad, size: termD, drill: termDrill, mask: true };
        const rightPad = { name: rightName, label: rightName, isSec, x: +padOffsetX, y: yPad, tailY: yPad, size: termD, drill: termDrill, mask: true };
        const padMap = { [leftName]: leftPad, [rightName]: rightPad };

        const chainSplitIdx = Math.floor((ser + 1) / 2);
        const chainNameAt = (nodeOrder) => (nodeOrder < chainSplitIdx ? outerEvenName : outerOddName);
        const singleChainNameAt = (nodeOrder) => (nodeOrder < chainSplitIdx ? leftName : rightName);

        const stViaD = Math.max(0.95, Math.min(bridgeDia, W_lead, 1.55));
        const stViaDrill = Math.max(0.45, Math.min(stViaD - 0.24, stViaD * 0.46));
        const stViaPitch = stViaD + 0.40;
        let maxOuterExtent = Math.abs(yPad) + Math.max(termD, bridgeDia) / 2;

        const addVerticalStitching = (node, extraCount, firstGap) => {
            if (!isInductor || isSec || extraCount <= 0) return;
            let curY = node.y;
            for (let k = 0; k < extraCount; k++) {
                curY = (k === 0)
                    ? (node.y + dir * firstGap)
                    : (curY + dir * stViaPitch);
                internalVias.push({
                    name: node.name, label: '', isSec,
                    x: node.x, y: curY, size: stViaD, drill: stViaDrill, mask: false, kind: 'stitch'
                });
            }
            node.tailY = curY;
            maxOuterExtent = Math.max(maxOuterExtent, Math.abs(curY) + stViaD / 2);
        };

        const extBridges = [];
        for (let b = 0; b < extBridgeCount; b++) {
            const frac = (b + 1) / (extBridgeCount + 1);
            const bx = -padOffsetX + frac * (2 * padOffsetX);
            const bPadName = allSingleTurn
                ? singleChainNameAt(b + 1)
                : chainNameAt(2 * (b + 1));
            const bSize = isInductor ? stViaD : bridgeDia;
            const bDrill = isInductor ? stViaDrill : bridgeDrill;
            const bv = {
                name: bPadName, label: `${pPrefix}B${b + 1}`, isSec,
                x: bx, y: yPad, tailY: yPad, size: bSize, drill: bDrill, mask: false, kind: 'bridge'
            };
            extBridges.push(bv);
            internalVias.push(bv);
            if (isInductor) {
                addVerticalStitching(bv, 2, stViaPitch);
            }
        }

        const yInner = dir * yInnerMag;
        const innerVias = [];
        for (let v = 0; v < innerViaCount; v++) {
            const vPadName = chainNameAt(2 * v + 1);
            const iv = {
                name: vPadName, label: `${pPrefix}V${v + 1}`, isSec,
                x: innerXAt(v), y: yInner, tailY: yInner, size: innerDims.size, drill: innerDims.drill, mask: false, kind: 'inner'
            };
            innerVias.push(iv);
            internalVias.push(iv);
        }

        let innerTermPad = null;
        if (needsInnerTerminal) {
            const targetObj = padMap[outerOddName];
            targetObj.x = innerXAt(innerViaCount);
            targetObj.y = yInner;
            targetObj.tailY = yInner;
            targetObj.size = innerDims.size;
            targetObj.drill = innerDims.drill;
            innerTermPad = targetObj;
        }

        if (isInductor && !isSec) {
            const termFirstGap = termD / 2 + stViaD / 2 + 0.35;
            if (leftPad !== innerTermPad) addVerticalStitching(leftPad, 2, termFirstGap);
            if (rightPad !== innerTermPad) addVerticalStitching(rightPad, 2, termFirstGap);

            if (innerStitchOffsets.length > 0) {
                const centerInnerNode = innerTermPad || innerVias[0];
                if (centerInnerNode) {
                    innerStitchOffsets.forEach(dx => {
                        internalVias.push({
                            name: centerInnerNode.name, label: '', isSec: false,
                            x: centerInnerNode.x + dx, y: yInner,
                            size: innerStitchD, drill: innerStitchDrill, mask: false, kind: 'inner_stitch'
                        });
                    });
                }
            }
        }

        terminalPads.push(padMap[`${pPrefix}1`], padMap[`${pPrefix}2`]);

        const routeOuterSingleTurnLeads = (leftPt, rightPt, fromNode, toNode) => {
            const minSep = W_lead + isoGap;
            let yStart = yChan1;
            let yEnd = yChan1;

            if (fromNode.x + minSep > rightPt[0]) {
                yEnd = yChan1;
                yStart = yChan2;
            } else if (leftPt[0] + minSep > toNode.x) {
                yStart = yChan1;
                yEnd = yChan2;
            }

            return {
                startLead: {
                    pts: cleanPolyline([
                        [fromNode.x, fromNode.tailY],
                        [fromNode.x, fromNode.y],
                        [fromNode.x, yStart],
                        [leftPt[0], yStart],
                        leftPt
                    ]),
                    width: W_lead
                },
                endLead: {
                    pts: cleanPolyline([
                        rightPt,
                        [rightPt[0], yEnd],
                        [toNode.x, yEnd],
                        [toNode.x, toNode.y],
                        [toNode.x, toNode.tailY]
                    ]),
                    width: W_lead
                }
            };
        };

        items.forEach(item => {
            const { idx, kiLayer, seriesStep, turns, W: lW, sp } = item;
            let built;
            let padName = outerEvenName;
            let anchorPad = padMap[outerEvenName];

            if (allSingleTurn) {
                const orderedPts = sp.startPt[0] <= sp.endPt[0] ? sp.pts : sp.pts.slice().reverse();
                const leftPt = orderedPts[0];
                const rightPt = orderedPts[orderedPts.length - 1];

                if (ser === 1) {
                    const startLead = {
                        pts: cleanPolyline([[leftPad.x, leftPad.tailY], [leftPad.x, leftPad.y], [leftPt[0], leftPad.y], leftPt]),
                        width: W_lead
                    };
                    const endLead = {
                        pts: cleanPolyline([rightPt, [rightPt[0], rightPad.y], [rightPad.x, rightPad.y], [rightPad.x, rightPad.tailY]]),
                        width: W_lead
                    };
                    built = buildSplitKicadPads(orderedPts, lW, leftPad, startLead, rightPad, endLead);
                    padName = rightPad.name;
                    anchorPad = rightPad;
                } else {
                    const chain = [leftPad, ...extBridges, rightPad];
                    const fromNode = chain[seriesStep];
                    const toNode = chain[seriesStep + 1];
                    const { startLead, endLead } = routeOuterSingleTurnLeads(leftPt, rightPt, fromNode, toNode);
                    built = buildSplitKicadPads(orderedPts, lW, fromNode, startLead, toNode, endLead);
                    padName = (fromNode === leftPad) ? leftPad.name : (toNode === rightPad ? rightPad.name : fromNode.name);
                    anchorPad = (fromNode === leftPad) ? leftPad : (toNode === rightPad ? rightPad : fromNode);
                }
            } else if (lastLayerSingle && seriesStep === ser - 1) {
                const orderedPts = sp.startPt[0] <= sp.endPt[0] ? sp.pts : sp.pts.slice().reverse();
                const leftPt = orderedPts[0];
                const rightPt = orderedPts[orderedPts.length - 1];
                const bridgeNode = extBridges[extBridges.length - 1];
                const outerTermNode = padMap[outerOddName];
                const sNode = !isSec ? bridgeNode : outerTermNode;
                const eNode = !isSec ? outerTermNode : bridgeNode;
                const { startLead, endLead } = routeOuterSingleTurnLeads(leftPt, rightPt, sNode, eNode);

                built = buildSplitKicadPads(orderedPts, lW, sNode, startLead, eNode, endLead);
                padName = outerTermNode.name;
                anchorPad = outerTermNode;
            } else if (ser === 1) {
                const outerPad = padMap[outerEvenName];
                const startLead = (innerStitchOffsets.length === 0 && innerTermPad && Math.hypot(sp.startPt[0] - innerTermPad.x, sp.startPt[1] - innerTermPad.y) > 0.05)
                    ? { pts: cleanPolyline([[innerTermPad.x, innerTermPad.y], sp.startPt]), width: Math.min(lW, innerDims.size) }
                    : null;
                const endLead = {
                    pts: cleanPolyline([sp.endPt, [sp.endPt[0], outerPad.y], [outerPad.x, outerPad.y], [outerPad.x, outerPad.tailY]]),
                    width: W_lead
                };
                built = buildSplitKicadPads(sp.pts, lW, innerTermPad || outerPad, startLead, outerPad, endLead);
                padName = outerPad.name;
                anchorPad = outerPad;
            } else {
                const isEven = (seriesStep % 2 === 0);
                const pairIdx = Math.floor(seriesStep / 2);
                const outerTarget = isEven
                    ? (seriesStep === 0 ? padMap[outerEvenName] : extBridges[pairIdx - 1])
                    : (seriesStep === ser - 1 ? padMap[outerOddName] : extBridges[pairIdx]);
                const innerTarget = (isEven && seriesStep === ser - 1) ? innerTermPad : innerVias[pairIdx];

                const startLead = (innerStitchOffsets.length === 0 && innerTarget && Math.hypot(sp.startPt[0] - innerTarget.x, sp.startPt[1] - innerTarget.y) > 0.05)
                    ? { pts: cleanPolyline([[innerTarget.x, innerTarget.y], sp.startPt]), width: Math.min(lW, innerDims.size) }
                    : null;
                const endLead = extBridgeCount > 0
                    ? { pts: cleanPolyline([sp.endPt, [sp.endPt[0], yChan1], [outerTarget.x, yChan1], [outerTarget.x, outerTarget.y], [outerTarget.x, outerTarget.tailY]]), width: W_lead }
                    : { pts: cleanPolyline([sp.endPt, [sp.endPt[0], outerTarget.y], [outerTarget.x, outerTarget.y], [outerTarget.x, outerTarget.tailY]]), width: W_lead };
                built = buildSplitKicadPads(sp.pts, lW, innerTarget || outerTarget, startLead, outerTarget, endLead);
                padName = outerTarget.name;
                anchorPad = outerTarget;
            }

            layers.push({
                idx, kiLayer, isSec, turns, W: lW, sp, padName, anchorPad,
                segments: built.segments,
                kicadPads: built.kicadPads
            });
        });

        return { maxExtent: maxOuterExtent };
    };

    const priExtent = finalizeWinding(priMeta);
    const secExtent = hasSec ? finalizeWinding(secMeta) : null;
    layers.sort((a, b) => a.idx - b.idx);

    let minX = isAir ? Infinity : (-body.w / 2 - 1.6);
    let maxX = isAir ? -Infinity : (body.w / 2 + 1.6);
    let minY = isAir ? Infinity : (-body.h / 2 - 1.6);
    let maxY = isAir ? -Infinity : (body.h / 2 + 1.6);
    layers.forEach(l => {
        l.segments.forEach(seg => {
            const hw = seg.width / 2;
            seg.pts.forEach(([x, y]) => {
                if (x - hw < minX) minX = x - hw;
                if (x + hw > maxX) maxX = x + hw;
                if (y - hw < minY) minY = y - hw;
                if (y + hw > maxY) maxY = y + hw;
            });
        });
    });
    [...terminalPads, ...internalVias].forEach(p => {
        const r = p.size / 2;
        if (p.x - r < minX) minX = p.x - r;
        if (p.x + r > maxX) maxX = p.x + r;
        if (p.y - r < minY) minY = p.y - r;
        if (p.y + r > maxY) maxY = p.y + r;
    });
    if (!Number.isFinite(minX)) {
        minX = -body.w / 2; maxX = body.w / 2; minY = -body.h / 2; maxY = body.h / 2;
    }

    const textTopY = secExtent ? -(secExtent.maxExtent + 2.5) : (minY - 2.5);
    const textBotY = priExtent ? (priExtent.maxExtent + 2.5) : (maxY + 2.5);

    return {
        hasSec, layers, terminalPads, internalVias,
        bounds: { minX: minX - 2.0, maxX: maxX + 2.0, minY: minY - 2.5, maxY: maxY + 2.5 },
        textTopY, textBotY
    };
}


window.render2DFootprint = function () {
    const container = document.getElementById('footprintSvgContainer');
    if (!container || !lastPlanarState) return;
    const s = lastPlanarState;
    const showDims = document.getElementById('showDimsCheck')?.checked ?? true;
    const viewLayer = document.getElementById('viewLayerSelect')?.value || 'all';
    const layout = buildPlanarFootprintLayout(s);

    const { minX, maxX, minY, maxY } = layout.bounds;
    const totalSpanX = Math.max(8, maxX - minX);
    const totalSpanY = Math.max(8, maxY - minY);
    const strokeSilk = Math.max(0.13, Math.min(totalSpanX, totalSpanY) * 0.0055);
    const innerW = s.Dx_cut;
    const innerH = s.Dy_cut;
    const fontSizeHoriz = Math.max(0.95, Math.min(innerW * 0.185, totalSpanX * 0.038));
    const fontSizeVert = Math.max(1.05, Math.min(innerH * 0.16, innerW * 0.24, totalSpanX * 0.042));

    let activeIdx = -1;
    if (viewLayer.startsWith('layer_')) {
        activeIdx = parseInt(viewLayer.split('_')[1], 10);
    } else if (viewLayer === 'sec' && s.mode === 'transformer') {
        activeIdx = layout.layers.findIndex(l => l.isSec);
    }
    const isAllView = (viewLayer === 'all' || activeIdx < 0);

    const layerColorsPri = ['#c9332e', '#e67e22', '#d35400', '#e74c3c'];
    const layerColorsSec = ['#2979ff', '#26c6da', '#00acc1', '#4fc3f7'];
    let pColIdx = 0, sColIdx = 0;
    const colorByLayer = new Map();
    layout.layers.forEach(l => {
        const col = l.isSec
            ? layerColorsSec[(sColIdx++) % layerColorsSec.length]
            : layerColorsPri[(pColIdx++) % layerColorsPri.length];
        colorByLayer.set(l.idx, col);
    });

    const ptsToD = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(3)} ${p[1].toFixed(3)}`).join(' ');

    const orderedLayers = isAllView
        ? layout.layers.slice().reverse()
        : [...layout.layers.filter(l => l.idx !== activeIdx), ...layout.layers.filter(l => l.idx === activeIdx)];

    let tracesSvg = '';
    orderedLayers.forEach(l => {
        const col = colorByLayer.get(l.idx);
        const opacity = isAllView ? 0.72 : (l.idx === activeIdx ? 0.96 : 0.16);
        l.segments.forEach(seg => {
            if (!seg.pts || seg.pts.length < 2) return;
            tracesSvg += `<path d="${ptsToD(seg.pts)}" fill="none" stroke="${col}" stroke-width="${seg.width.toFixed(3)}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
        });
    });

    let viasSvg = '';
    layout.internalVias.forEach(v => {
        const r = v.size / 2;
        const dr = v.drill / 2;
        const ringCol = v.isSec ? '#4fc3f7' : '#ffb74d';
        viasSvg += `
            <circle cx="${v.x.toFixed(3)}" cy="${v.y.toFixed(3)}" r="${r.toFixed(3)}" fill="${ringCol}" stroke="#102030" stroke-width="${(strokeSilk * 0.6).toFixed(3)}"/>
            <circle cx="${v.x.toFixed(3)}" cy="${v.y.toFixed(3)}" r="${dr.toFixed(3)}" fill="#02101e"/>
            ${v.label ? `<text x="${v.x.toFixed(3)}" y="${(v.y - r - 0.55).toFixed(3)}" fill="${ringCol}" font-family="Consolas, monospace" font-size="${Math.max(0.85, r * 0.95).toFixed(2)}" text-anchor="middle">${v.label}</text>` : ''}`;
    });

    // (P1, P2, S1, S2)
    let padsSvg = '';
    layout.terminalPads.forEach(p => {
        const r = p.size / 2;
        const dr = p.drill / 2;
        const lblFs = Math.max(0.95, Math.min(1.6, r * 0.95));
        const hasTail = (typeof p.tailY === 'number' && Math.abs(p.tailY - p.y) > 0.05);
        const edgeY = hasTail
            ? (p.y >= 0 ? p.tailY + 0.85 : p.tailY - 0.85)
            : (p.y >= 0 ? p.y + r : p.y - r);
        const textY = p.y >= 0 ? (edgeY + lblFs * 1.15) : (edgeY - 0.5);
        padsSvg += `
            <circle cx="${p.x.toFixed(3)}" cy="${p.y.toFixed(3)}" r="${r.toFixed(3)}" fill="#d4af37" stroke="#8d6e63" stroke-width="${(strokeSilk * 0.6).toFixed(3)}"/>
            <circle cx="${p.x.toFixed(3)}" cy="${p.y.toFixed(3)}" r="${dr.toFixed(3)}" fill="#02101e"/>
            <text x="${p.x.toFixed(3)}" y="${textY.toFixed(3)}" fill="#ffe082" font-family="Consolas, monospace" font-weight="bold" font-size="${lblFs.toFixed(2)}" text-anchor="middle">${p.label}</text>`;
    });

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
        const aw = Math.min(innerW, innerH) * 0.14;
        const isCircleCut = (s.mode !== 'air_spiral' && s.core.centerShape === 'round') || (s.mode === 'air_spiral' && s.spiralShape === 'circular');
        if (isCircleCut) {
            const dStr = `⌀${planarDecimal(innerW, 1)} mm`;
            dimsSvg = `
            <g stroke="#dcdca0" stroke-width="${strokeSilk}" fill="none">
                <line x1="${(-innerW / 2 + strokeSilk).toFixed(2)}" y1="0" x2="${(innerW / 2 - strokeSilk).toFixed(2)}" y2="0"/>
                <polyline points="${(-innerW / 2 + aw).toFixed(2)},${(-aw * 0.6).toFixed(2)} ${(-innerW / 2 + strokeSilk).toFixed(2)},0 ${(-innerW / 2 + aw).toFixed(2)},${(aw * 0.6).toFixed(2)}"/>
                <polyline points="${(innerW / 2 - aw).toFixed(2)},${(-aw * 0.6).toFixed(2)} ${(innerW / 2 - strokeSilk).toFixed(2)},0 ${(innerW / 2 - aw).toFixed(2)},${(aw * 0.6).toFixed(2)}"/>
            </g>
            <text x="0" y="${(-fontSizeHoriz * 0.45).toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSizeHoriz.toFixed(2)}" text-anchor="middle">${dStr}</text>`;
        } else {
            const wStr = `${planarDecimal(innerW, 1)} mm`;
            const hStr = `${planarDecimal(innerH, 1)} mm`;
            const yHoriz = -innerH * 0.15;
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
            <text x="0" y="${(yHoriz - fontSizeHoriz * 0.40).toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSizeHoriz.toFixed(2)}" text-anchor="middle">${wStr}</text>
            <text x="${(-fontSizeVert * 0.52).toFixed(2)}" y="${yVertText.toFixed(2)}" fill="#dcdca0" font-family="Consolas, monospace" font-size="${fontSizeVert.toFixed(2)}" text-anchor="middle" transform="rotate(-90, ${(-fontSizeVert * 0.52).toFixed(2)}, ${yVertText.toFixed(2)})">${hStr}</text>`;
        }
    }

    container.innerHTML = `
    <svg id="planarFootprintSvg" xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(2)} ${minY.toFixed(2)} ${totalSpanX.toFixed(2)} ${totalSpanY.toFixed(2)}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:100%; background:#02101e;">
        ${tracesSvg}
        ${viasSvg}
        ${padsSvg}
        ${cutoutsSvg}
        ${dimsSvg}
    </svg>`;
};

// ----------------------------------------------------------------
// 7. 2D Layer Cutoff (PCB STACKUP & Core Frame)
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
    const stackLabel = s.mode === 'air_spiral'
        ? `AIR-CORE (${s.pcbLayers}L · ${(s.priConnType || 'series').toUpperCase()})`
        : ((s.interleaving || 'interleaved').toUpperCase() + secConnSuffix);

    container.innerHTML = `
        <svg viewBox="0 0 ${W_svg} ${H_svg}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:100%;">
            ${coreSvg}
            ${layersSvg}
            <text x="380" y="385" fill="#ffb74d" font-size="12" text-anchor="middle">${planarT('planar_stackup_footer', 'Stack: {mode} | PCB thickness ≈ {t} mm | Copper: {cu} µm').replace('{mode}', stackLabel).replace('{t}', (s.totalPcbThick_mm || 1.6).toFixed(2)).replace('{cu}', (s.t_cu_um || 35).toFixed(0))}</text>
        </svg>
    `;
};

// ----------------------------------------------------------------
// 8. 3D PLANAR TRANSFORMER & PCB MODELING (THREE.JS + EXPLODE + X-RAY)
// ----------------------------------------------------------------
function ensureCCW2D(pts) {
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
        area += p1[0] * p2[1] - p2[0] * p1[1];
    }
    return area >= 0 ? pts : pts.slice().reverse();
}

function buildCopperTraceGroup(pts, yCenter, width, thickness, material) {
    const group = new THREE.Group();
    const cleanPts = [];
    for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!cleanPts.length || Math.hypot(p[0] - cleanPts[cleanPts.length - 1][0], p[1] - cleanPts[cleanPts.length - 1][1]) > 1e-4) {
            cleanPts.push(p);
        }
    }
    if (cleanPts.length < 2) return group;

    const capGeom = new THREE.CylinderGeometry(width / 2, width / 2, thickness, 16);
    const addCap = (pt) => {
        const cap = new THREE.Mesh(capGeom, material);
        cap.position.set(pt[0], yCenter, pt[1]);
        group.add(cap);
    };

    // Kısa/köşeli çıkış izlerinde 90° bükümlerde daralma olmaması için segment + yuvarlak köşe kapağı
    if (cleanPts.length <= 12) {
        for (let i = 1; i < cleanPts.length; i++) {
            group.add(buildFlatSpiralMesh([cleanPts[i - 1], cleanPts[i]], yCenter, width, thickness, material));
        }
        cleanPts.forEach(addCap);
    } else {
        group.add(buildFlatSpiralMesh(cleanPts, yCenter, width, thickness, material));
        addCap(cleanPts[0]);
        addCap(cleanPts[cleanPts.length - 1]);
    }
    return group;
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
    if (p3dControls) {
        p3dControls.dispose();
        p3dControls = null;
    }
    if (p3dRenderer) p3dRenderer.dispose();
    host.innerHTML = '';

    const s = lastPlanarState;
    const layout = buildPlanarFootprintLayout(s);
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

    const body = coreBodySize(s.core);
    const boardMinX = Math.min(-body.w / 2 - 2.6, layout.bounds.minX);
    const boardMaxX = Math.max(body.w / 2 + 2.6, layout.bounds.maxX);
    const boardMinY = Math.min(-body.h / 2 - 2.6, layout.bounds.minY);
    const boardMaxY = Math.max(body.h / 2 + 2.6, layout.bounds.maxY);
    const pcbW = boardMaxX - boardMinX;
    const pcbL = boardMaxY - boardMinY;
    const pcbThick = s.mode === 'air_spiral'
        ? Math.max(0.8, s.totalPcbThick_mm || 1.6)
        : Math.min(F_win * 0.85, Math.max(1.4, s.totalPcbThick_mm || 1.6));
    const cuThick = Math.min(0.14, Math.max(0.05, (s.t_cu_um || 70) / 1000));
    const xray = document.getElementById('xrayCoreCheck')?.checked || false;

    const pcbGroup = new THREE.Group();
    const boardShape = new THREE.Shape();
    boardShape.moveTo(boardMinX, boardMinY);
    boardShape.lineTo(boardMaxX, boardMinY);
    boardShape.lineTo(boardMaxX, boardMaxY);
    boardShape.lineTo(boardMinX, boardMaxY);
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
    const pcbMat = new THREE.MeshStandardMaterial({
        color: 0x0d5c2f, roughness: 0.45, metalness: 0.15,
        transparent: xray, opacity: xray ? 0.34 : 1.0, depthWrite: !xray
    });
    pcbGroup.add(new THREE.Mesh(pcbGeom, pcbMat));

    const copperMatsPri = [
        new THREE.MeshStandardMaterial({ color: 0xd96b38, roughness: 0.3, metalness: 0.85, side: THREE.DoubleSide }),
        new THREE.MeshStandardMaterial({ color: 0xe68a3e, roughness: 0.3, metalness: 0.82, side: THREE.DoubleSide })
    ];
    const copperMatsSec = [
        new THREE.MeshStandardMaterial({ color: 0x2979ff, roughness: 0.3, metalness: 0.78, side: THREE.DoubleSide }),
        new THREE.MeshStandardMaterial({ color: 0x4fc3f7, roughness: 0.3, metalness: 0.75, side: THREE.DoubleSide })
    ];
    const padMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.25, metalness: 0.9 });
    const viaPriMat = new THREE.MeshStandardMaterial({ color: 0xffb74d, roughness: 0.28, metalness: 0.85 });
    const viaSecMat = new THREE.MeshStandardMaterial({ color: 0x4fc3f7, roughness: 0.28, metalness: 0.82 });
    const drillMat = new THREE.MeshStandardMaterial({ color: 0x040b14, roughness: 0.95, metalness: 0.0 });

    // Tüm katmanların (F.Cu, In*.Cu, B.Cu) spirallerini ve çıkış izlerini gerçek kotlarında ekle
    const totalLayers = Math.max(1, s.layersList.length);
    let pMatIdx = 0, sMatIdx = 0;
    layout.layers.forEach((l) => {
        let yCenter;
        if (totalLayers === 1 || l.idx === 0) {
            yCenter = pcbThick / 2 + cuThick / 2;
        } else if (l.idx === totalLayers - 1) {
            yCenter = -pcbThick / 2 - cuThick / 2;
        } else {
            const frac = l.idx / (totalLayers - 1);
            yCenter = (pcbThick / 2 - cuThick) * (1 - 2 * frac);
        }

        const mat = l.isSec
            ? copperMatsSec[(sMatIdx++) % copperMatsSec.length]
            : copperMatsPri[(pMatIdx++) % copperMatsPri.length];

        l.segments.forEach((seg) => {
            if (!seg.pts || seg.pts.length < 2) return;
            pcbGroup.add(buildCopperTraceGroup(seg.pts, yCenter, seg.width, cuThick, mat));
        });
    });

    // Delik içi terminal pedleri (P1, P2, S1, S2) ve ara/köprü viaları (PV, SB)
    const addPlatedHole = (item, ringMat, isTerminal) => {
        const hOuter = isTerminal ? (pcbThick + cuThick * 2.8) : (pcbThick + cuThick * 1.6);
        const outerMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(item.size / 2, item.size / 2, hOuter, 24),
            ringMat
        );
        outerMesh.position.set(item.x, 0, item.y);
        pcbGroup.add(outerMesh);

        const drillMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(item.drill / 2, item.drill / 2, hOuter + 0.04, 18),
            drillMat
        );
        drillMesh.position.set(item.x, 0, item.y);
        pcbGroup.add(drillMesh);
    };

    layout.internalVias.forEach((v) => {
        addPlatedHole(v, v.isSec ? viaSecMat : viaPriMat, false);
    });
    layout.terminalPads.forEach((p) => {
        addPlatedHole(p, padMat, true);
    });

    scene.add(pcbGroup);

    p3dParts = { topCore: null, botCore: null, pcbGroup, coreMats: [], pcbMat };
    if (s.mode !== 'air_spiral') {
        const ferriteMat = new THREE.MeshStandardMaterial({
            color: 0x4a5360, roughness: 0.48, metalness: 0.28,
            transparent: xray, opacity: xray ? 0.32 : 1.0, depthWrite: !xray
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
        m.depthWrite = !enabled;
        m.needsUpdate = true;
    });
    if (p3dParts.pcbMat) {
        p3dParts.pcbMat.transparent = enabled;
        p3dParts.pcbMat.opacity = enabled ? 0.34 : 1.0;
        p3dParts.pcbMat.depthWrite = !enabled;
        p3dParts.pcbMat.needsUpdate = true;
    }
};

// ----------------------------------------------------------------
// 9. GRAPHS (CHART.JS)
// ----------------------------------------------------------------
function updateCharts() {
    const s = lastPlanarState;
    if (!s || typeof Chart === 'undefined') return;

    const rhoUsed = s.rho_cu || RHO_CU_20;
    const labelsN = [], dataL = [], dataR = [];
    const maxN = Math.min(35, Math.max(8, s.maxTurnsFit));
    for (let n = 1; n <= maxN; n++) {
        if (s.mode === 'air_spiral') {
            const sp = calcMultilayerAirSpiral(
                n, s.pcbLayers, s.secConnMode || 'series',
                s.d_out_mm, s.W_pri_mm, s.S_mm, s.spiralShape, s.h_ins_mm, s.t_cu_um
            );
            if (!sp.valid) break;
            labelsN.push(n);
            dataL.push(Number(sp.L_uH.toFixed(3)));
            const rdc = ((rhoUsed * (sp.branchLength_mm * 1e-3)) / ((s.W_pri_mm * 1e-3) * (s.t_cu_um * 1e-6))) / sp.plan.parallelBranches;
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
    const mEffUsed = s.m_eff_pri || (s.interleaving === 'interleaved' ? 1 : 2);
    const racCurve = freqs.map(fk => {
        const f = fk * 1000;
        const delta = Math.sqrt(rhoUsed / (Math.PI * f * MU0));
        if (s.mode === 'air_spiral') {
            const l_m = (s.traceLenPri_mm || 10) * 1e-3;
            const W_m = (s.W_pri_mm || 0.3) * 1e-3;
            const rSkin = ((rhoUsed * l_m) / (W_m * delta * (1 - Math.exp(-(s.t_cu_um * 1e-6) / delta)))) / (s.priParallelFactor || 1);
            const frD = calcPlanarDowellFr(s.t_cu_um * 1e-6, delta, s.W_pri_mm / (s.W_pri_mm + s.S_mm), mEffUsed);
            const rac = Math.max(rSkin * 1000, s.R_dc_pri_mOhm * frD);
            return Number(rac.toFixed(2));
        }
        const fr = calcPlanarDowellFr(s.t_cu_um * 1e-6, delta, s.W_pri_mm / (s.W_pri_mm + s.S_mm), mEffUsed);
        return Number((s.R_dc_pri_mOhm * fr).toFixed(2));
    });

    if (chartFreq) chartFreq.destroy();
    chartFreq = new Chart(document.getElementById('freqRacChart'), {
        type: 'line',
        data: {
            labels: freqs.map(f => f >= 1000 ? `${f / 1000}M` : `${f}k`),
            datasets: [{ label: `R_AC @ ${s.T_c || 85}°C (mΩ)`, data: racCurve, borderColor: '#ffb74d', backgroundColor: 'rgba(255,183,77,0.15)', fill: true, tension: 0.3 }]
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

    const cmp = s.interleavingCompare || {
        non_interleaved: { llk_nH: (s.L_lk_uH || 0) * 4000, pcu_W: (s.P_cu_W || 0) * 2.2, cww_pF: (s.C_ww_pF || 0) * 0.33 },
        sandwich: { llk_nH: (s.L_lk_uH || 0) * 1800, pcu_W: (s.P_cu_W || 0) * 1.4, cww_pF: (s.C_ww_pF || 0) * 0.67 },
        interleaved: { llk_nH: (s.L_lk_uH || 0) * 1000, pcu_W: (s.P_cu_W || 0), cww_pF: (s.C_ww_pF || 0) }
    };

    const pcuData = [cmp.non_interleaved.pcu_W, cmp.sandwich.pcu_W, cmp.interleaved.pcu_W].map(v => Number(v.toFixed(3)));
    const llkDataNh = [cmp.non_interleaved.llk_nH, cmp.sandwich.llk_nH, cmp.interleaved.llk_nH].map(v => Number(v.toFixed(1)));
    const cwwDataPf = [cmp.non_interleaved.cww_pF, cmp.sandwich.cww_pF, cmp.interleaved.cww_pF].map(v => Number(v.toFixed(1)));

    const datasetsInterleave = [
        {
            type: 'bar',
            label: planarT('planar_chart_pcu', 'Copper loss (W)'),
            data: pcuData,
            backgroundColor: 'rgba(129, 199, 132, 0.85)',
            yAxisID: 'y',
            order: 2
        },
        {
            type: 'bar',
            label: planarT('planar_chart_llk_nh', 'Leakage L_lk (nH)'),
            data: llkDataNh,
            backgroundColor: 'rgba(79, 195, 247, 0.88)',
            yAxisID: 'y1',
            order: 3
        }
    ];

    const scalesInterleave = {
        x: { ticks: { color: '#aaa', font: { size: 10 } } },
        y: {
            type: 'linear',
            position: 'left',
            beginAtZero: true,
            ticks: { color: '#81c784' },
            title: {
                display: true,
                text: planarT('planar_axis_pcu', 'P_cu (W)'),
                color: '#81c784',
                font: { size: 10 }
            }
        },
        y1: {
            type: 'linear',
            position: 'right',
            beginAtZero: true,
            ticks: { color: '#4fc3f7' },
            grid: { drawOnChartArea: false },
            title: {
                display: true,
                text: planarT('planar_axis_llk', 'L_lk (nH)'),
                color: '#4fc3f7',
                font: { size: 10 }
            }
        }
    };

    const showCww = s.mode === 'transformer' || cwwDataPf.some(v => v > 0);
    if (showCww) {
        datasetsInterleave.push({
            type: 'line',
            label: planarT('planar_chart_cww_pf', 'Interwinding C_ww (pF)'),
            data: cwwDataPf,
            borderColor: '#ce93d8',
            backgroundColor: 'rgba(206, 147, 216, 0.2)',
            pointBackgroundColor: '#ce93d8',
            pointRadius: 4,
            borderWidth: 2,
            tension: 0.25,
            yAxisID: 'y2',
            order: 1
        });
        scalesInterleave.y2 = {
            type: 'linear',
            position: 'right',
            beginAtZero: true,
            ticks: { color: '#ce93d8' },
            grid: { drawOnChartArea: false },
            title: {
                display: true,
                text: planarT('planar_axis_cww', 'C_ww (pF)'),
                color: '#ce93d8',
                font: { size: 10 }
            }
        };
    }


    const interleaveCanvas =
        document.getElementById('interleaveChart') ||
        document.getElementById('interleavingChart') ||
        document.getElementById('interleaveCompChart') ||
        document.getElementById('planarInterleaveChart');

    const activeKey = s.interleaving in cmp ? s.interleaving : 'interleaved';
    const activeMetrics = cmp[activeKey];
    const modeLabelMap = {
        non_interleaved: planarT('planar_ilv_none', 'Non-Interleaved (P-S)'),
        sandwich: planarT('planar_ilv_sandwich', 'Sandwich (P-S-P)'),
        interleaved: planarT('planar_ilv_full', 'Interleaved (P-S-P-S)')
    };
    const tradeoffText = planarT(
        'planar_tradeoff_note',
        '{mode}: L_lk = {llk} nH | P_cu = {pcu} W | C_ww = {cww} pF'
    )
        .replace('{mode}', modeLabelMap[activeKey] || activeKey)
        .replace('{llk}', activeMetrics.llk_nH.toFixed(1))
        .replace('{pcu}', activeMetrics.pcu_W.toFixed(2))
        .replace('{cww}', activeMetrics.cww_pF.toFixed(1));

    const tradeoffNoteEl =
        document.getElementById('interleaveTradeoffNote') ||
        document.getElementById('planarTradeoffNote');
    if (tradeoffNoteEl) {
        tradeoffNoteEl.innerText = tradeoffText;
    }

    if (interleaveCanvas) {
        if (chartInterleave) chartInterleave.destroy();
        chartInterleave = new Chart(interleaveCanvas, {
            type: 'bar',
            data: {
                labels: [
                    modeLabelMap.non_interleaved,
                    modeLabelMap.sandwich,
                    modeLabelMap.interleaved
                ],
                datasets: datasetsInterleave
            },
            options: {
                responsive: true,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: {
                        labels: { color: '#e0e0e0', boxWidth: 12, font: { size: 11 } }
                    },
                    subtitle: {
                        display: !tradeoffNoteEl,
                        text: tradeoffText,
                        color: '#b0bec5',
                        font: { size: 10 }
                    }
                },
                scales: scalesInterleave
            }
        });
    }
}


// ----------------------------------------------------------------
// 10. STANDARD MODE TABLE & FIREBASE ADVANCED AI INTEGRATION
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
                payload.volt_sec = (s.topo === 'half_bridge' || s.topo === 'llc_hb')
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
                payload.L_H = ((s.gapMissing && s.L_fly_req_uH > 0) ? s.L_fly_req_uH : (s.L_uH || 10)) * 1e-6;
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
    if (s.mode === 'air_spiral') {
        alert(planarT('planar_air_no_core_alert', 'Air-core PCB spiral mode does not use a ferrite core. Adjust outer diameter, turns, trace width, and layer count directly.'));
        return;
    }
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
        let turnsCell;
        if (s.mode === 'inductor_core') {
            const lg_m = Math.max(0.05, s.gap_mm || 0.35) * 1e-3;
            const al_c = 1 / ((1 / (c.AL * 1e-9)) + (lg_m / (MU0 * c.Ae * 1e-6)));
            const N_ind = Math.max(1, Math.ceil(Math.sqrt(Math.max(1e-7, (s.L_uH || 10) * 1e-6) / al_c)));
            turnsCell = `N: ${N_ind}`;
        } else {
            const N1_raw = Math.max(1, Math.ceil((v_turns * D_used) / (2 * s.f_Hz * B_target_T * (c.Ae * 1e-6))));
            const N2_c = Math.max(1, Math.ceil(N1_raw / Math.max(0.2, s.turnsRatio)));
            const N1_c = Math.max(N1_raw, Math.round(N2_c * s.turnsRatio));
            turnsCell = `${N1_c} / ${N2_c}`;
        }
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
                <td class="text-warning fw-bold">${turnsCell}</td>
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
// 11. SVG and (.kicad_mod) Footprint Export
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
    const body = coreBodySize(s.core);
    const layout = buildPlanarFootprintLayout(s);

    let kicad = `(footprint "${fpName}" (version 20221018) (generator "ATAQ_Planar_Tool")\n`;
    kicad += `  (layer "F.Cu")\n`;
    kicad += layout.hasSec
        ? `  (net_tie_pad_groups "P1,P2" "S1,S2")\n`
        : `  (net_tie_pad_groups "P1,P2")\n`;
    const refDes = s.mode === 'transformer' ? 'TR1' : 'L1';
    kicad += `  (fp_text reference "${refDes}" (at 0 ${layout.textTopY.toFixed(2)}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))\n`;
    kicad += `  (fp_text value "${fpName}" (at 0 ${layout.textBotY.toFixed(2)}) (layer "F.Fab") (effects (font (size 1 1) (thickness 0.15))))\n`;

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

    layout.layers.forEach(l => {
        const padsToEmit = (l.kicadPads && l.kicadPads.length)
            ? l.kicadPads
            : [{ padName: l.padName, anchorPad: l.anchorPad, segments: l.segments }];

        padsToEmit.forEach(kp => {
            const px = kp.anchorPad.x;
            const py = kp.anchorPad.y;
            const minSegW = Math.min(...kp.segments.map(seg => seg.width));
            const anchorD = Math.max(0.30, Math.min(kp.anchorPad.size * 0.6, minSegW)).toFixed(3);
            kicad += `  (pad "${kp.padName}" smd custom (at ${px.toFixed(3)} ${py.toFixed(3)}) (size ${anchorD} ${anchorD}) (layers "${l.kiLayer}")\n`;
            kicad += `    (options (clearance outline) (anchor circle))\n`;
            kicad += `    (primitives\n`;
            kp.segments.forEach(seg => {
                for (let i = 1; i < seg.pts.length; i++) {
                    const x1 = (seg.pts[i - 1][0] - px).toFixed(3);
                    const y1 = (seg.pts[i - 1][1] - py).toFixed(3);
                    const x2 = (seg.pts[i][0] - px).toFixed(3);
                    const y2 = (seg.pts[i][1] - py).toFixed(3);
                    kicad += `      (gr_line (start ${x1} ${y1}) (end ${x2} ${y2}) (width ${seg.width.toFixed(3)}))\n`;
                }
            });
            kicad += `    )\n`;
            kicad += `  )\n`;
        });
    });

    layout.internalVias.forEach(v => {
        kicad += `  (pad "${v.name}" thru_hole circle (at ${v.x.toFixed(3)} ${v.y.toFixed(3)}) (size ${v.size.toFixed(3)} ${v.size.toFixed(3)}) (drill ${v.drill.toFixed(3)}) (layers "*.Cu"))\n`;
    });

    layout.terminalPads.forEach(p => {
        kicad += `  (pad "${p.name}" thru_hole circle (at ${p.x.toFixed(3)} ${p.y.toFixed(3)}) (size ${p.size.toFixed(3)} ${p.size.toFixed(3)}) (drill ${p.drill.toFixed(3)}) (layers "*.Cu" "*.Mask"))\n`;
    });

    kicad += `)\n`;

    const blob = new Blob([kicad], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fpName}.kicad_mod`;
    a.click();
    URL.revokeObjectURL(url);
};
