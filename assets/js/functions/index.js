/**
* ==============================================================================
* HYBRID CORE LOSS MODEL & THEORETICAL BACKGROUND
* ==============================================================================
* This module uses an advanced Hybrid Core Loss Model to calculate magnetic core losses in non-sinusoidal, asymmetric, and temperature-variable conditions.
* Mathematical Foundations and Physical Corrections are based on the following academic literature:
*
* 1. iGSE (Improved Generalized Steinmetz Equation) and k_i Calculation:
* - Losses for non-sinusoidal (triangular, square, etc.) waveforms are calculated using the iGSE
* approach.
* - The numerical integral (I_a) required to find the k_i constant is solved analytically using Gamma functions in a way that perfectly matches the definition 
* in the original articles.
*
* 2. Duty Cycle Asymmetry and DT-IGSE:
* - Standard iGSE loses its accuracy
* at extremely asymmetric duty cycles (D != 0.5). To compensate for this, in the DT-IGSE (Duty-Temperature IGSE) model,
* the proposed asymmetry weighting factor (D_sym) is integrated into the equation.
*
* 3. Trapezoidal Flux and Relaxation Losses:
* - In topologies containing dead-time or "zero voltage" periods such as DAB and LLC, additional losses arise from magnetic relaxation.
* - Asymmetry multipliers and effective waveform parameters are designed to compensate for these "off-time" relaxation effects.
*
* 4. Temperature Dependence and Additive Correction:
* - Core losses are highly dependent on temperature (T_op). Empirical loss modeling
* In accordance with the literature, second-order polynomial corrections and empirical parabolic formulas for MnZn cores have been used.
* - The DT-IGSE temperature term (TEMP = temp_a * T_op^temp_b) is applied additively, matching the form its
* coefficients were fitted against in the original DT-IGSE article. The zero-flux artifact this term can otherwise
* cause (nonzero loss at zero flux swing) is instead handled by a dedicated delta_B<=0 early return, so the
* additive form does not need to be distorted into a multiplicative one to stay physically consistent.
*
* 5. Solid and Litz Wire AC Resistance (Dowell & Geng et al.):
* - Classical Dowell 1D approach is used for solid round wires.
* - For litz wire, the resistance factor is calculated using the accurate approximation derived by Geng et al., capturing both skin and internal proximity effects.
* - 2D limitations of classical Dowell (especially orthogonal fields at winding edges) are accounted for as described by Robert et al.
*
* 6. Gapped-Core Proximity Correction (Holguin et al.):
* - The classical Dowell's method fails for gapped magnetic components due to 2D fringing fields.
* - A correction factor based on the local magnetic field and geometric winding parameters (Holguin et al.) is applied to adjust the proximity effect for gapped cores.
*
*
* REFERENCES:
* [1] Mühlethaler, J., Biela, J., Kolar, J. W., & Ecklebe, A. (2012). "Improved 
*     Core-Loss Calculation for Magnetic Components Employed in Power Electronic 
*     Systems." IEEE Transactions on Power Electronics.
* [2] Wang, Y., Liu, X., & Li, J. (2026). "Improved equations for core loss prediction 
*     under asymmetric triangular excitation waveforms based on improved generalized 
*     Steinmetz equation." Journal of Magnetism and Magnetic Materials.
* [3] Barg, S., & Bertilsson, K. (2021). "Core Loss Calculation of Symmetric Trapezoidal 
*     Magnetic Flux Density Waveform." IEEE Open Journal of Power Electronics.
* [4] Ridley, R., & Nace, A. (2006). "Modeling Ferrite Core Losses." 
*     Switching Power Magazine.
* [5] Zhang, W., Yang, Q., Li, Y., Lin, Z., & Yang, M. (2022). "Temperature Dependence 
*     of Powder Cores Magnetic Properties for Medium-Frequency Applications." 
*     IEEE Transactions on Magnetics.
* [6] Bin, C. (2019). "Design optimisation of an inductor-integrated MF transformer 
*     for a high-power isolated dual-active-bridge DC-DC converter." 
*     IET Power Electronics.
* [7] Zhang, Z., & Andersen, M. A. E. (2016). "High Frequency AC Inductor Analysis 
*     and Design for Dual Active Bridge (DAB) Converters." 
*     Proceedings of IEEE Applied Power Electronics Conference.
* [8] Zengin, S., & Boztepe, M. "Trapezoid Current Modulated DCM AC/DC DAB Converter 
*     for Two-Stage Solid State Transformer." 
*     Ege University.
* [9] Janghorban, S., Teixeira, C., Holmes, D. G., & McGoldrick, P. "Magnetics Design 
*     for a 2.5-kW Battery Charger." 
*     RMIT University & Creative Power Technologies.
* [10] Shimizu, T. (2023). "Loss Evaluation of Magnetic Devices Used in Power Converters." 
*      IEEJ Transactions on Electrical and Electronic Engineering.
* [11] Gao, S., & Zhao, Z. (2020). "Magnetic Integrated LLC Resonant Converter Based 
*      on Independent Inductance Winding." IEEE Access.
* [12] Geng, S., Lu, H., Chu, M., Wang, W., Wan, P., Li, P., & Peng, X. (2021). 
*      "Modelling and optimization of winding resistance for litz wire inductors." 
*      IET Power Electronics.
* [13] Holguín, F. A., Asensi, R., Prieto, R., & Cobos, J. A. (2014). 
*      "Simple analytical approach for the calculation of winding resistance in gapped 
*      magnetic components." IEEE.
* [14] Robert, F., Mathys, P., & Schauwers, J. P. (1998). 
*      "Ohmic losses calculation in SMPS transformers: numerical study of Dowell's 
*      approach accuracy." IEEE Transactions on Magnetics.
* ============================================================================
*/

// ================================================================
// Server Section
// SPDX-License-Identifier: AGPL-3.0-only
// ================================================================

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const staticDbData = require("./smps_database.json");
const { resolvePlanarMagnetics, planarWindowMm } = require("./planar_magnetics");
// ---- [FIX] CRM/DCM corner, flux and bounded-relaxation helpers (inlined) ----
const MagCorners = (function () {
    function reflectedVoltage(vout, vf, turnsRatio) {
        return (vout + vf) * turnsRatio;
    }

    function crmCorner(vin, vr, L_H, pin_W) {
        const D = vr / (vin + vr);
        const Ipk = (2 * pin_W) / (vin * D);
        const f = (vin * D) / (L_H * Ipk);
        return { vin, D1: D, D2: 1 - D, Dz: 0, Ipk, f_Hz: f };
    }

    function fixedFreqPoint(vin, vr, L_H, pin_W, f_Hz) {
        const Dccm = vr / (vin + vr);
        const W = pin_W / f_Hz;
        const L_crit = (vin * vin * Dccm * Dccm) / (2 * f_Hz * pin_W);
        if (L_H <= L_crit * 1.02) {
            const Ipk = Math.sqrt((2 * W) / L_H);
            const D1 = (L_H * Ipk * f_Hz) / vin;
            const D2 = (L_H * Ipk * f_Hz) / vr;
            return { mode: "DCM", vin, D1, D2, Dz: Math.max(0, 1 - D1 - D2), Ipk, f_Hz, L_crit };
        }
        const Idc = pin_W / (vin * Dccm);
        const dI = (vin * Dccm) / (L_H * f_Hz);
        return { mode: "CCM", vin, D1: Dccm, D2: 1 - Dccm, Dz: 0, Ipk: Idc + dI / 2, dI, f_Hz, L_crit };
    }

    function fluxFromPoint(pt, L_act_H, N1, Ae_m2, Amin_m2) {
        const dB = (pt.mode === "CCM")
            ? (pt.vin * pt.D1) / (pt.f_Hz * N1 * Ae_m2)
            : (L_act_H * pt.Ipk) / (N1 * Ae_m2);
        const Bpk = (L_act_H * pt.Ipk) / (N1 * Amin_m2);
        return { deltaB_T: dB, Bpk_T: Bpk };
    }

    function relaxationFactor(Tz_s, tau_s, scale, base) {
        if (!(Tz_s > 0) || !(tau_s > 0)) return 0;
        return scale * (1 - Math.exp(-Tz_s / tau_s)) * base;
    }


    return { reflectedVoltage, crmCorner, fixedFreqPoint, fluxFromPoint, relaxationFactor };
})();

// ================================================================
// HELPER FUNCTIONS
// ================================================================
function findShapeInfo(cleanShape, shapeName, coreShapes) {
    if (!coreShapes || !Array.isArray(coreShapes)) return null;

    const norm = (value) => String(value || "").replace(/[\s\-_\/]+/g, "").toUpperCase();
    const wanted = norm(cleanShape || shapeName);
    const aliasWanted = wanted.startsWith("ELP") ? ("E" + wanted.slice(3)) : (wanted.startsWith("E") && !wanted.startsWith("EQ") && !wanted.startsWith("ER") && !wanted.startsWith("ETD") && !wanted.startsWith("EFD") ? ("ELP" + wanted.slice(1)) : "");

    let match = coreShapes.find(s => {
        const names = [s.name, ...(Array.isArray(s.aliases) ? s.aliases : [])].map(norm);
        return names.includes(wanted) || (aliasWanted && names.includes(aliasWanted));
    });

    if (!match && shapeName) {
        const firstPart = shapeName.split(/[\s/]+/)[0].toUpperCase();
        if (firstPart.length > 2) {
            const regex = new RegExp(`^${firstPart}(?![0-9])`, 'i');
            match = coreShapes.find(s =>
                s.name && regex.test(s.name.replace(/[\s\-_]+/g, '').toUpperCase())
            );
        }
    }
    return match;
}

function getFuzzyWeights(mode) {
    switch (mode) {
        case "low_cost": return { cost: 0.50, eff: 0.30, size: 0.20, mfg: 0.00 };
        case "high_eff": return { cost: 0.20, eff: 0.50, size: 0.30, mfg: 0.00 };
        case "compact": return { cost: 0.20, eff: 0.30, size: 0.50, mfg: 0.00 };
        case "mfg": return { cost: 0.25, eff: 0.25, size: 0.10, mfg: 0.40 }; // DFM
        case "balanced":
        default: return { cost: 0.30, eff: 0.30, size: 0.30, mfg: 0.10 };
    }
}

function getCurrentDensity(fsw_khz) {
    const F_MIN = 10;
    const F_MAX = 1500;
    const J_MAX = 5.0;
    const J_MIN = 3.0;
    if (fsw_khz <= F_MIN) return J_MAX;
    if (fsw_khz >= F_MAX) return J_MIN;
    const logF = Math.log10(fsw_khz);
    const logMin = Math.log10(F_MIN);
    const logMax = Math.log10(F_MAX);
    const result = J_MAX - (J_MAX - J_MIN) * ((logF - logMin) / (logMax - logMin));
    return Math.round(result * 1000) / 1000;
}

function getCopperResistivity(T_C) {
    const rho20 = 1.724e-8;
    const alpha = 0.00393;
    const T_safe = (Number.isFinite(T_C) && T_C > 0) ? T_C : 85;
    return rho20 * (1 + alpha * (T_safe - 20));
}

function getDowellRacFactor(
    f_Hz,
    wire_d_mm,
    layers,
    isLitz,
    strand_d_mm,
    gap_mm,
    rho_T,
    porosity,
    geom = {}
) {
    const mu0 = 4 * Math.PI * 1e-7;

    if (!Number.isFinite(f_Hz) || f_Hz <= 0) return 1.0;

    // Parametre özdirenç (Ohm·m, < 1e-4) veya sıcaklık (°C) olabilir
    const rho = (Number.isFinite(rho_T) && rho_T > 0 && rho_T < 1e-4)
        ? rho_T
        : getCopperResistivity(rho_T);
    const n = Number.isFinite(layers) && layers > 0 ? Math.max(1, Math.round(layers)) : 1;
    const delta_mm = Math.sqrt(rho / (Math.PI * f_Hz * mu0)) * 1000;

    // =========================================================
    // LITZ-WIRE MODEL (Geng et al.)
    // =========================================================
    if (isLitz && Number.isFinite(strand_d_mm) && strand_d_mm > 0) {
        const eta = (Number.isFinite(porosity) && porosity > 0 && porosity <= 1) ? porosity : 0.8;
        const k = Number.isFinite(geom.strandsPerCable) && geom.strandsPerCable > 0 ? geom.strandsPerCable : 1;

        const A = Math.pow(Math.PI / 4, 0.75) * Math.sqrt(eta) * strand_d_mm / delta_mm;
        if (!Number.isFinite(A) || A <= 0) return 1.0;

        const sinhA = Math.sinh(A);
        const sinA = Math.sin(A);
        const coshA = Math.cosh(A);
        const cosA = Math.cos(A);
        const sinh2A = Math.sinh(2 * A);
        const sin2A = Math.sin(2 * A);
        const cosh2A = Math.cosh(2 * A);
        const cos2A = Math.cos(2 * A);

        const denominatorSkin = cosh2A - cos2A;
        const denominatorProx = coshA + cosA;

        if (Math.abs(denominatorSkin) < 1e-15 || Math.abs(denominatorProx) < 1e-15) return 1.0;

        const F_skin = A * (sinh2A + sin2A) / denominatorSkin;
        const F_prox = A * (2 * (k * n * n - 1) / 3) * (sinhA - sinA) / denominatorProx;

        const Fr = F_skin + F_prox;
        return (Number.isFinite(Fr) && Fr >= 1 ? Fr : 1.0);
    }

    // =========================================================
    // SOLID ROUND WIRE (Classical Dowell — exact Δ, 2Δ form)
    // =========================================================
    if (!Number.isFinite(wire_d_mm) || wire_d_mm <= 0) return 1.0;

    const D = wire_d_mm;
    const d_eq = D * Math.sqrt(Math.PI) / 2;
    const eta = (Number.isFinite(porosity) && porosity > 0 && porosity <= 1) ? porosity : 0.8;
    const X = (d_eq / delta_mm) * Math.sqrt(eta);

    if (!Number.isFinite(X) || X <= 0) return 1.0;
    if (X < 0.05) return 1.0;
    if (X > 15) return X * (1 + (2 * (n * n - 1)) / 3);

    const sinhX = Math.sinh(X), sinX = Math.sin(X);
    const coshX = Math.cosh(X), cosX = Math.cos(X);
    const sinh2X = Math.sinh(2 * X), sin2X = Math.sin(2 * X);
    const cosh2X = Math.cosh(2 * X), cos2X = Math.cos(2 * X);

    const denominatorSkin = cosh2X - cos2X;
    const denominatorProx = coshX + cosX;

    if (Math.abs(denominatorSkin) < 1e-15 || Math.abs(denominatorProx) < 1e-15) return 1.0;

    const F_skin = X * (sinh2X + sin2X) / denominatorSkin;
    const F_prox = X * (2 * (n * n - 1) / 3) * (sinhX - sinX) / denominatorProx;
    let Fr_classic = F_skin + F_prox;

    // =================================================================
    // MODIFIED ROUND-WIRE MODEL (Holguin et al. Gapped Core Correction)
    // =================================================================
    const haveGeometry = Number.isFinite(geom.dt_mm) && Number.isFinite(geom.dl_mm) && geom.dt_mm > 0 && geom.dl_mm >= 0;
    const dt_mm = geom.dt_mm;
    const dl_mm = Math.max(0, geom.dl_mm);

    const validGeometry = haveGeometry && D >= 0.1 && D <= 1.0 && dt_mm >= 0.09 && dt_mm <= 3.0 && dl_mm >= 0.1 && dl_mm <= 2.0;

    if (!validGeometry || gap_mm <= 0) {
        return (Number.isFinite(Fr_classic) && Fr_classic >= 1 ? Fr_classic : 1.0);
    }

    const H_factor = dl_mm / gap_mm;
    const x_dist = dl_mm / 2;
    const K_d = 0.0048 * Math.pow(D / x_dist, -2.586) + 0.195;

    let totalProximity = 0;
    for (let m = 1; m <= n; m++) {
        const a1 = 1.045 * (1 + dt_mm / (m * D));
        const b1 = (dl_mm * dt_mm) / (D * D) + 0.13;
        const b2 = -0.037;

        const a0 = ((13.31 + 1.4 * m) + 0.69 * n - 70.9 * K_d) * ((n - (m - 1)) / 1.5);
        const b0 = K_d * Math.log(H_factor);

        const a_m = a1 * m + a0;
        const b_m = b2 * m * m + b1 * m + b0;

        const F_X_m = a_m * Math.pow(X, b_m);

        if (Number.isFinite(F_X_m)) {
            totalProximity += F_X_m;
        }
    }

    const Fr_modified = F_skin + X * (totalProximity / n) * (sinhX - sinX) / denominatorProx;
    return (Number.isFinite(Fr_modified) && Fr_modified >= 1 ? Fr_modified : (Number.isFinite(Fr_classic) && Fr_classic >= 1 ? Fr_classic : 1.0));
}

function calcPlanarDowellFrServer(t_m, delta_m, eta, m) {
    const X = (t_m / Math.max(delta_m, 1e-7)) * Math.sqrt(Math.max(0.1, Math.min(1.0, eta)));
    if (X < 0.05) return 1.0;
    const k = (2 * (m * m - 1)) / 3;
    if (X > 15) return X * (1 + k);
    const M = (Math.sinh(2 * X) + Math.sin(2 * X)) / Math.max(1e-12, Math.cosh(2 * X) - Math.cos(2 * X));
    const D = (Math.sinh(X) - Math.sin(X)) / Math.max(1e-12, Math.cosh(X) + Math.cos(X));
    return Math.max(1.0, X * (M + k * D));
}

function calcPlanarMmfMetricsServer(roles, priTurnsList, N1, priPar, secTurnsList, N2, secPar, isTrafoComp) {
    if (!isTrafoComp || !secTurnsList.length) {
        let M = 0, mmfCuSum = 0, mmfInsSum = 0;
        const totP = Math.max(1, N1 * priPar);
        for (let i = 0; i < roles.length; i++) {
            const dM = (priTurnsList[i] || 1) / totP;
            const M_next = M + dM;
            mmfCuSum += (M * M + M * M_next + M_next * M_next);
            if (i < roles.length - 1) mmfInsSum += M_next * M_next;
            M = M_next;
        }
        return { m_eff_pri: Math.max(1.0, roles.length), m_eff_sec: 1.0, p_int: 1, mmfCuSum, mmfInsSum };
    }
    let pIdx = 0, sIdx = 0, M = 0;
    let priProx = 0, priCnt = 0, secProx = 0, secCnt = 0;
    let interfacesPS = 0, mmfCuSum = 0, mmfInsSum = 0;
    for (let i = 0; i < roles.length; i++) {
        if (i > 0 && roles[i] !== roles[i - 1]) interfacesPS++;
        const isP = (roles[i] === "P");
        const t = isP ? (priTurnsList[pIdx++] || 1) : (secTurnsList[sIdx++] || 1);
        const dM = isP ? (t / Math.max(1, N1 * priPar)) : (-t / Math.max(1, N2 * secPar));
        const M_next = M + dM;
        const prox = Math.abs(dM) > 1e-9 ? Math.max(-1 / 3, (M * M_next) / (dM * dM)) : 0;
        if (isP) { priProx += prox; priCnt++; } else { secProx += prox; secCnt++; }
        mmfCuSum += (M * M + M * M_next + M_next * M_next);
        if (i < roles.length - 1) mmfInsSum += M_next * M_next;
        M = M_next;
    }
    return {
        m_eff_pri: Math.sqrt(Math.max(0.25, 1.0 + 3.0 * (priProx / Math.max(1, priCnt)))),
        m_eff_sec: Math.sqrt(Math.max(0.25, 1.0 + 3.0 * (secProx / Math.max(1, secCnt)))),
        p_int: Math.max(1, interfacesPS),
        mmfCuSum,
        mmfInsSum
    };
}

function calcCoreMltMeters(Ae_mm2, w_width_mm, dimC_mm, familyType, coreName) {
    const safeAe = Math.max(1.0, Ae_mm2 || 1.0);
    const sqrtAe = Math.sqrt(safeAe);
    const isRoundLeg = ["RM", "PQ", "PM", "EQ", "ER", "PLANARER", "ETD", "EP", "P"].includes(familyType) ||
        /\b(RM|PQ|PM|EQ|ER|ETD|EP)(?=\d|\s|\/|-|_|$)/i.test(coreName || "");

    let perim_mm;
    if (isRoundLeg) {
        perim_mm = 2 * Math.sqrt(Math.PI * safeAe);
    } else if (dimC_mm >= sqrtAe * 0.4 && dimC_mm <= sqrtAe * 4.5) {
        perim_mm = 2 * ((safeAe / dimC_mm) + dimC_mm);
    } else {
        perim_mm = 4 * sqrtAe;
    }

    const radialTerm = w_width_mm > 0 ? (Math.PI * w_width_mm) : (0.5 * sqrtAe);
    return (perim_mm + radialTerm) * 1e-3;
}

function calcInterwindingCapMatrixServer(roles, priTurnsArr, N1, priSer, secTurnsArr, N2, secSer, C_if_F, isFlyback, n_est) {
    if (!(C_if_F > 0) || !Array.isArray(roles) || roles.length < 2) {
        return { C11: 0, C22: 0, C12: 0, C_par_pri: 0 };
    }
    const priBranch = priTurnsArr.slice(0, Math.max(1, priSer));
    const secBranch = secTurnsArr.slice(0, Math.max(1, secSer));
    const layerSpan = (branch, totalN, seqIdx, ser) => {
        const step = seqIdx % Math.max(1, ser);
        let c0 = 0;
        for (let k = 0; k < step; k++) c0 += (branch[k] || 1);
        const c1 = c0 + (branch[step] || 1);
        const uStart = c0 / Math.max(1, totalN);
        const uEnd = c1 / Math.max(1, totalN);
        return (step % 2 === 0) ? [uEnd, uStart] : [uStart, uEnd];
    };

    let pIdx = 0, sIdx = 0;
    const profiles = roles.map((r) => (r === "P")
        ? { isP: true, u: layerSpan(priBranch, N1, pIdx++, priSer) }
        : { isP: false, u: layerSpan(secBranch, N2, sIdx++, secSer) });

    let C11 = 0, C22 = 0, C12_raw = 0;
    for (let i = 0; i < profiles.length - 1; i++) {
        if (profiles[i].isP === profiles[i + 1].isP) continue;
        const [a0, a1] = profiles[i].isP ? profiles[i].u : profiles[i + 1].u;
        const [b0, b1] = profiles[i].isP ? profiles[i + 1].u : profiles[i].u;
        C11 += (C_if_F / 3) * (a0 * a0 + a0 * a1 + a1 * a1);
        C22 += (C_if_F / 3) * (b0 * b0 + b0 * b1 + b1 * b1);
        C12_raw += (C_if_F / 6) * (2 * a0 * b0 + a0 * b1 + a1 * b0 + 2 * a1 * b1);
    }
    const pol = isFlyback ? -1 : 1;
    const C12 = pol * C12_raw;
    const nSafe = Math.max(0.1, n_est || 1);
    const C_par_pri = Math.max(0, C11 - (2 / nSafe) * C12 + C22 / (nSafe * nSafe));
    return { C11, C22, C12, C_par_pri };
}

function sanitizeForJSON(value) {
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : null;
    }
    if (Array.isArray(value)) {
        return value.map(sanitizeForJSON);
    }
    if (value && typeof value === 'object') {
        const out = {};
        for (const key in value) {
            out[key] = sanitizeForJSON(value[key]);
        }
        return out;
    }
    return value;
}

function optimizeWires(
    Irms,
    targetCMA,
    wiresData,
    f_sw_hz = 0,
    T_op = 85,
    insulationData = []
) {
    const candidates = [];

    if (!Number.isFinite(Irms) || Irms <= 0 || !Array.isArray(wiresData)) return candidates;

    const safeCMA = (Number.isFinite(targetCMA) && targetCMA > 0) ? targetCMA : 400;
    const reqArea_mm2 = (Irms * safeCMA) / 1973.525;
    const practicalMaxParallelCables = 25;

    let skinDepth_mm = Infinity;
    if (f_sw_hz > 0) {
        const rho = getCopperResistivity(T_op);
        const mu0 = 4 * Math.PI * 1e-7;
        skinDepth_mm = Math.sqrt(rho / (Math.PI * f_sw_hz * mu0)) * 1000;
    }

    wiresData.forEach(wire => {
        const isLitz = wire.type === "litz";
        let d_mm = 0;
        let strandsPerCable = 1;

        if (isLitz) {
            strandsPerCable = Number.isFinite(wire.numberConductors) && wire.numberConductors > 0 ? wire.numberConductors : 1;
            const strandMatch = wire.strand?.match(/[\d.]+/);
            if (strandMatch) d_mm = parseFloat(strandMatch[0]);
            else {
                const nameMatch = wire.name?.match(/x\s*([0-9.]+)/i);
                if (nameMatch) d_mm = parseFloat(nameMatch[1]);
            }
        } else {
            const d_nom = wire.conductingDiameter?.nominal;
            if (d_nom) d_mm = d_nom * 1000;
        }

        if (!Number.isFinite(d_mm) || d_mm <= 0) return;

        const strandArea_mm2 = Math.PI * Math.pow(d_mm / 2, 2);
        const cablePhysicalArea_mm2 = strandArea_mm2 * strandsPerCable;
        const parallelCables = Math.ceil(reqArea_mm2 / cablePhysicalArea_mm2);

        if (parallelCables <= 0 || parallelCables > practicalMaxParallelCables) return;

        const totalPhysicalArea_mm2 = cablePhysicalArea_mm2 * parallelCables;
        const totalArea_cmil = totalPhysicalArea_mm2 * 1973.525;
        const actualCMA = totalArea_cmil / Irms;
        const totalStrands = parallelCables * strandsPerCable;

        let frequencyClass = "Not evaluated";
        let strandRatio = null;

        if (f_sw_hz > 0) {
            strandRatio = d_mm / skinDepth_mm;
            if (strandRatio <= 1) frequencyClass = "Low strand AC-loss tendency";
            else if (strandRatio <= 2) frequencyClass = "Moderate strand AC-loss tendency";
            else if (strandRatio <= 3) frequencyClass = "High strand AC-loss tendency";
            else frequencyClass = "Very high strand AC-loss tendency";
        }

        const coatingType = isLitz ? (wire.coating?.type || "Bare/Served") : (wire.coating?.type || "Enamelled");
        const coatLower = coatingType.toLowerCase();

        let maxTempClass = 155;
        let thermalCond = 0.2;

        let searchTarget = coatLower;
        if (coatLower.includes("enamelled")) {
            searchTarget = "polyester-imide";
        } else if (coatLower.includes("served")) {
            searchTarget = "nylon 6.6";
        }

        if (coatLower.includes("bare")) {
            maxTempClass = 220;
            thermalCond = 400.0;
        }

        else if (insulationData && insulationData.length > 0) {
            const match = insulationData.find(mat => {
                const matName = mat.name.toLowerCase();
                const aliasMatch = mat.aliases && mat.aliases.some(a => searchTarget.includes(a.toLowerCase()));

                return searchTarget.includes(matName) || matName.includes(searchTarget) || aliasMatch;
            });

            if (match) {
                if (match.temperatureClass) maxTempClass = match.temperatureClass;
                if (match.thermalConductivity) thermalCond = match.thermalConductivity;
            } else {
                if (coatLower.includes("enamelled")) { maxTempClass = 180; thermalCond = 0.22; }
                else if (coatLower.includes("served")) { maxTempClass = 120; thermalCond = 0.25; }
            }
        }

        candidates.push({
            name: wire.name,
            standard: isLitz ? wire.name : (wire.standardName || wire.name || "-"),
            type: isLitz ? "Litz" : "Solid",
            d_mm: d_mm.toFixed(3),
            strands: parallelCables,
            parallelCables,
            strandsPerCable,
            totalStrands,
            totalArea: totalPhysicalArea_mm2.toFixed(3),
            cma: Math.round(actualCMA),
            coating: coatingType,
            skinDepth_mm: Number.isFinite(skinDepth_mm) ? skinDepth_mm.toFixed(4) : null,
            strandToSkinDepth: Number.isFinite(strandRatio) ? strandRatio.toFixed(3) : null,
            frequencyClass: frequencyClass,

            maxTempClass: maxTempClass,
            thermalConductivity: thermalCond
        });
    });

    candidates.sort((a, b) => {
        const cmaErrorA = Math.abs(a.cma - safeCMA) / safeCMA;
        const cmaErrorB = Math.abs(b.cma - safeCMA) / safeCMA;
        const cablePenaltyA = (a.parallelCables - 1) * 0.15;
        const cablePenaltyB = (b.parallelCables - 1) * 0.15;
        const frequencyPenaltyA = a.frequencyClass.includes("Very high") ? 10 : (a.frequencyClass.includes("High") ? 1 : 0);
        const frequencyPenaltyB = b.frequencyClass.includes("Very high") ? 10 : (b.frequencyClass.includes("High") ? 1 : 0);

        return (cmaErrorA + cablePenaltyA + frequencyPenaltyA) - (cmaErrorB + cablePenaltyB + frequencyPenaltyB);
    });

    return candidates.slice(0, 5);
}

function gamma(z) {
    const g = 7;
    const p = [
        0.99999999999980993, 676.5203681218851, -1259.1392167224028,
        771.32342877765313, -176.61502916214059, 12.507343278686905,
        -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    let t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}

function calculate_Ia(alpha) {
    const num = Math.pow(2, alpha + 1) * Math.pow(gamma((alpha + 1) / 2), 2);
    const den = gamma(alpha + 1);
    return num / den;
}

function getEffectiveWaveformParams(topology, mode, D_switch, extra = {}) {
    const safeD = Math.max(0.05, Math.min(0.95, D_switch || 0.5));
    switch (topology) {
        case "buck": case "boost": case "buckboost":
        case "flyback": case "forward": case "pushpull":
        case "sepic": case "cuk": case "zeta":
        case "interleaved_boost":
        case "weinberg":
            if (mode === "CCM") return { D1: safeD, D2: 1 - safeD, Dz: 0, confidence: "high", note: "CCM: switch duty cycle is used directly." };
            if (mode === "DCM" || mode === "CRM") {
                const D1 = extra.D1 ?? safeD;
                const D2 = extra.D2 ?? Math.max(0.05, 1 - D1);
                const Dz = Math.max(0, 1 - (D1 + D2));
                return { D1: D1, D2: D2, Dz: Dz, confidence: "medium", note: `DCM/CRM: active flux segments used directly; relaxation period Dz=${Dz.toFixed(2)}.` };
            }
            return { D1: safeD, D2: 1 - safeD, Dz: 0, confidence: "low", note: "Mode could not be detected, CCM assumed." };
        case "bridge": {
            if (extra.D_eff > 0 && extra.D_eff < 0.99) {
                const dHalf = Math.max(0.05, Math.min(0.5, extra.D_eff / 2));
                const dz = Math.max(0, 1 - 2 * dHalf);
                return { D1: dHalf, D2: dHalf, Dz: dz, confidence: "high", note: `PWM Bridge: active half-cycle D1=D2=${dHalf.toFixed(2)}, Dz=${dz.toFixed(2)}.` };
            }
            return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "high", note: "Bridge topology: symmetrical square wave." };
        }
        case "llc": {
            const fr_ratio = extra.f_sw_over_fr || 1.0;
            const llcMode = extra.llcMode || (Math.abs(fr_ratio - 1) < 0.01 ? "at" : (fr_ratio < 1 ? "below" : "above"));

            if (llcMode === "at") {
                return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "high", note: "LLC at resonance: flux waveform is quasi-sinusoidal." };
            } else if (llcMode === "below") {
                return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "high", note: "Below resonance LLC: Lm+Lr resonance active, continuous moving flux (no relaxation)." };
            } else {
                return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "high", note: "Above resonance LLC: continuous quasi-sinusoidal segments." };
            }
        }
        case "dab": {
            const phaseShift = extra.phaseShift || 0;
            const modulation = (extra.dabMode || "sps").toLowerCase();

            // SAB (istemci topology:"dab" + sabDutyEff gönderir): sargı gerilimi yalnızca doğrultucu iletirken vardır.
            // CCM'de etkin duty 0.5 (sürekli kare dalga), DCM'de <0.5 ve Dz>0 (sıfır-gerilim aralığı).
            if (extra.sabDutyEff > 0) {
                const Dsab = Math.max(0.05, Math.min(0.5, extra.sabDutyEff));
                return { D1: Dsab, D2: Dsab, Dz: Math.max(0, 1 - 2 * Dsab), confidence: "medium", note: `SAB: winding conducts only while the rectifier conducts (D=${Dsab.toFixed(2)}).` };
            }

            if (modulation === "sps") {
                return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "high", note: "DAB-SPS: Pure 50% square wave. Phase shift controls power, no zero-voltage period on transformer." };
            } else {
                const inner_shift = phaseShift * 0.5;
                const actD = Math.max(0.1, 0.5 - inner_shift);
                const dz_est = Math.max(0, 1 - (2 * actD));

                return { D1: actD, D2: actD, Dz: dz_est, confidence: "medium", note: `DAB-${modulation.toUpperCase()}: Intra-bridge phase shift creates symmetrical zero-voltage steps (Dz=${dz_est.toFixed(2)}).` };
            }
        }
        default: return { D1: 0.5, D2: 0.5, Dz: 0, confidence: "low", note: "Unknown topology, default D1=D2=0.5 used." };
    }
}

function calculateLoss_iGSE_Dynamic(k_steinmetz, alpha, beta, f_kHz, delta_B_mT, T_op, wfMeta = {}, matParams = {}, matData = null) {
    const I_a = calculate_Ia(alpha);
    const k_i = k_steinmetz / (Math.pow(2, beta - alpha) * Math.pow(2 * Math.PI, alpha - 1) * I_a);

    const f_Hz = f_kHz * 1000;
    const delta_B_Tesla = delta_B_mT / 1000;

    if (delta_B_Tesla <= 0 || isNaN(delta_B_Tesla)) {
        return {
            Pv_mW_cm3: 0.1,
            Pv_W_m3: 0,
            breakdown: {
                k: k_steinmetz, alpha, beta, I_a: I_a ? I_a.toFixed(4) : "0", k_i: "0",
                K_t: "1.0", delta_B_T: "0.0000", f_kHz: f_kHz.toFixed(1),
                D_used: "-", waveform_factor: "0", gamma_used: "0",
                confidence: "high", note: "Sıfır akı (Flux = 0). Çekirdek kaybı oluşmaz.",
                final_Pv: "0.00"
            }
        };
    }

    let D1 = Math.max(0.001, Math.min(0.999, wfMeta.D1 ?? 0.5));
    let D2 = Math.max(0.001, Math.min(0.999, wfMeta.D2 ?? 0.5));
    let Dz = wfMeta.Dz ?? Math.max(0, 1.0 - (D1 + D2));

    if (D1 + D2 > 1.0) {
        const sum = D1 + D2; D1 /= sum; D2 /= sum; Dz = 0;
    }

    const D_sym = D1 <= 0.5 ? D1 : (1 - D1);
    const gamma_factor = matParams.gamma ?? 0;
    const duty_correction = Math.pow(D_sym, -gamma_factor);

    const safe_Dz = Math.min(0.95, Dz);
    let base_waveform_factor = Math.pow(D1, 1 - alpha) + Math.pow(D2, 1 - alpha);

    let tau_str = "0";
    if (Dz > 0) {
        // [FIX-2] tau = after-effect (relaxation) time constant (us range, Muhlethaler i2GSE: N87 ~6us),
        // NOT mu''/(2*pi*f*mu') (ns range = loss-angle time). Bounded (1-exp) form: can never blow up.
        const tau = matParams.tau_relax || (matParams.isMnZn ? 6e-6 : 4.5e-6);
        if (tau > 0) {
            tau_str = tau.toExponential(3);
            const Tz = Dz / f_Hz;
            base_waveform_factor += MagCorners.relaxationFactor(Tz, tau, (matParams.relax_scale || 0.1), base_waveform_factor);
        }
    }

    const corrected_waveform_factor = base_waveform_factor * duty_correction;

    // Temperature Multiplier (K_t)
    let K_t = 1.0;
    if (matParams.ct0 !== null && matParams.ct0 !== undefined) {
        K_t = matParams.ct0 - (matParams.ct1 * T_op) + (matParams.ct2 * Math.pow(T_op, 2));
    } else if (matParams.isMnZn) {
        K_t = Math.min(2.2, 1 + Math.pow((T_op - 90) / 65, 2));
    }
    if (K_t <= 0.1) K_t = 0.1;

    // DT-IGSE Temperature Correction (Additive, per source paper Eq. 16 —
    // the zero-flux artifact this used to be converted to avoid is already
    // handled by the delta_B_Tesla<=0 early return above)
    const temp_a = matParams.temp_a ?? 0;
    const temp_b = matParams.temp_b ?? 1;
    const TEMP_W_m3 = temp_a * Math.pow(T_op, temp_b);

    // Final Volumetric Loss
    let Pv_W_m3 = k_i * Math.pow(delta_B_Tesla, beta) * Math.pow(f_Hz, alpha) * corrected_waveform_factor;
    Pv_W_m3 = (Pv_W_m3 * K_t) + TEMP_W_m3;

    const Pv_mW_cm3 = Pv_W_m3 / 1000;

    return {
        Pv_mW_cm3: Number.isFinite(Pv_mW_cm3) && Pv_mW_cm3 > 0 ? Pv_mW_cm3 : 0.1,
        Pv_W_m3: Pv_W_m3,
        breakdown: {
            k: k_steinmetz, alpha, beta, I_a: I_a.toFixed(4), k_i: k_i.toExponential(4),
            K_t: K_t.toFixed(3), delta_B_T: delta_B_Tesla.toFixed(4), f_kHz: f_kHz.toFixed(1),
            D_used: `D1:${D1.toFixed(3)}, D2:${D2.toFixed(3)}, Dz:${Dz.toFixed(3)}`,
            waveform_factor: corrected_waveform_factor.toFixed(4),
            gamma_used: gamma_factor.toFixed(3),
            confidence: wfMeta.confidence || "high",
            note: (wfMeta.note || "") + ` i2GSE Relaxation applied (Tau=${tau_str}).`,
            final_Pv: Pv_mW_cm3.toFixed(2)
        }
    };
}

function getPhysicalMaxFreqHz(materialName, matData, isPowderCore) {
    const mOnly = String(materialName || "").trim().toLowerCase();
    const s = `${matData?.materialComposition || ""} ${matData?.name || ""} ${mOnly}`.toLowerCase();
    if (/\b67\b/i.test(s)) return 50e6;
    if (/nizn|\b61\b|4f\d|4s\d|4c\d|\b43\b|\b52\b/i.test(s)) {
        if (/\b61\b/i.test(s)) return 25e6;
        if (/4f1|4c65|\b52\b|\b43\b/i.test(s)) return 15e6;
        return 25e6;
    }
    if (isPowderCore) {
        if (/mix\s*(2|6|10|17)\b/i.test(s)) return 50e6;
        return 2e6;
    }
    if (/3f5|ml9[15]|dmr53/i.test(s)) return 5e6;
    if (/pc200|3f46|3f45|n59/i.test(s)) return 4e6;
    if (/3f4\b/i.test(s)) return 3e6;
    if (/n49|3f36|3f3|pc50|dmr51|tpw33/i.test(s)) return 2e6;
    if (/n27|n67|n87|3c81|3c90|pc40|\b77\b|\b78\b|cf139/i.test(s)) return 500e3;
    if (/n92|n95|n97|n99|3c92|3c94|3c95|3c96|3c97|pc47|pc95|\b95\b|\b98\b|dmr44|dmr95|tp4a|cf29[57]/i.test(s) || /^[prf]$/i.test(mOnly)) {
        return 750e3;
    }
    return 1e6;
}

async function optimizeCores(
    reqVal, mode, type, L_H, f_sw_hz, T_op, deltaIL, volt_sec,
    gapRequirement, componentType, dbData, staticDbsPayload,
    pri_Irms = 0, turnsRatio = 0, topology = "unknown", smpsMode = "CCM",
    D_switch = 0.5, extraModeParams = {}, planarConfig = null, sec_Irms = 0
) {

    let candidates = [];

    let minCost = Infinity, maxCost = 0, minLoss = Infinity, minVol = Infinity;
    const mu0 = 4 * Math.PI * 1e-7;
    const f_kHz = f_sw_hz / 1000;

    const coreList = Array.isArray(dbData?.cores) ? dbData.cores : [];
    const bobbinList = Array.isArray(dbData?.bobbins) ? dbData.bobbins : [];
    let errorCount = 0;

    const CHUNK_SIZE = 1000;

    for (let i = 0; i < coreList.length; i += CHUNK_SIZE) {
        const chunk = coreList.slice(i, i + CHUNK_SIZE);

        chunk.forEach(core => {
            try {
                const gappingInfo = core.functionalDescription?.gapping;
                const coreName = (core.name || "").toLowerCase();
                const materialLower = (core.functionalDescription?.material || "").toLowerCase();

                const isPowderCore = core.customStructure === "powder" || /kool|sendust|iron|powder|mpp|flux|edge|mix\s*\d+|ms\s*\d+|\bms\b|fs\s*\d+|\bfs\b|hf\s*\d+|\bhf\b|cs\s*\d+|\bcs\b|hs\s*\d+|\bhs\b|permalloy|carbonyl|optilloy/i.test(materialLower) ||
                    /kool|sendust|iron|powder|mpp|flux|edge|mix\s*\d+|ms\s*\d+|\bms\b|fs\s*\d+|\bfs\b|hf\s*\d+|\bhf\b|cs\s*\d+|\bcs\b|hs\s*\d+|\bhs\b|permalloy|carbonyl|optilloy/i.test(coreName);

                const isEmiFerrite = /\bj\b|\bw\b|\bt38\b|\bn30\b|h5k|h7k|h10k/i.test(materialLower) ||
                    /\bj\b|\bw\b|\bt38\b|\bn30\b|h5k|h7k|h10k/i.test(coreName);

                if (isEmiFerrite) {
                    return;
                }

                if ((componentType === "trafo" || componentType === "linear_trafo") && isPowderCore) {
                    return;
                }

                const isNiZnCore = /nizn|\b43\b|\b52\b|\b61\b|\b67\b|4f\d|4s\d|4c\d/i.test(materialLower);

                let isGapped = false;

                if (gappingInfo && gappingInfo.length > 0) isGapped = true;
                else if (coreName.includes("gapped") && !coreName.includes("ungapped")) isGapped = true;
                else if (isPowderCore) isGapped = true;

                let datasheet_gap_mm = 0;
                if (gappingInfo && gappingInfo.length > 0) {
                    const subGap = gappingInfo.find(g => g.type === "subtractive" || g.type === "spacer") || gappingInfo[0];
                    if (subGap && subGap.type !== "residual") {
                        const rawGap = parseFloat(subGap.length ?? subGap.value ?? subGap.nominal ?? subGap.gap ?? 0);
                        if (rawGap > 1e-4) {
                            datasheet_gap_mm = rawGap < 0.05 ? rawGap * 1000 : rawGap;
                        }
                    }
                }
                if (datasheet_gap_mm <= 0) {
                    const nameMatch = coreName.match(/gapped\s+([\d.]+)\s*mm/i);
                    if (nameMatch) datasheet_gap_mm = parseFloat(nameMatch[1]);
                }

                const shapeName = core.functionalDescription?.shape || "";
                const cleanShape = shapeName.replace(/[\s\-_]+/g, '').toUpperCase();

                let raw_AL_db = (parseFloat(core.AL) || parseFloat(core.al) || 0) * 1e-9;
                let Ae = (parseFloat(core.Ae) || parseFloat(core.ae) || 0) * 1e-6;
                let le = (parseFloat(core.le) || 0) * 1e-3;
                let Amin = (parseFloat(core.Amin) || parseFloat(core.amin) || 0) * 1e-6;

                let physData = null;
                if (staticDbsPayload && Array.isArray(staticDbsPayload)) {
                    for (const db of staticDbsPayload) {
                        if (Array.isArray(db)) {
                            physData = db.find(d => String(d[1]).replace(/\s+/g, '').toUpperCase() === cleanShape && d.length >= 8);
                            if (physData) break;
                        }
                    }
                }

                const shapeInfo = findShapeInfo(cleanShape, shapeName, dbData.coreShapes);

                let fallback_AL = 0;
                if (physData) {
                    fallback_AL = parseFloat(physData[4]) * 1e-9;
                    if (!Ae || isNaN(Ae) || Ae <= 0) Ae = parseFloat(physData[5]) * 1e-6;
                    if (!le || isNaN(le) || le <= 0) le = parseFloat(physData[6]) * 1e-3;
                    if (!Amin || isNaN(Amin) || Amin <= 0) Amin = parseFloat(physData[7]) * 1e-6;
                } else if (shapeInfo && shapeInfo.dimensions) {
                    fallback_AL = parseFloat(shapeInfo.al) * 1e-9;
                    if (!Ae || isNaN(Ae) || Ae <= 0) Ae = (parseFloat(shapeInfo.ain) || parseFloat(core.Ae) || 0) * 1e-6;
                    if (!le || isNaN(le) || le <= 0) le = (parseFloat(shapeInfo.lin) || parseFloat(core.le) || 0) * 1e-3;
                    if (!Amin || isNaN(Amin) || Amin <= 0) Amin = (parseFloat(shapeInfo.amin) || parseFloat(shapeInfo.ain) || parseFloat(core.Amin) || parseFloat(core.Ae) || 0) * 1e-6;
                }

                let AL = raw_AL_db || fallback_AL;

                if (core.isCustom && core.AL > 0) {
                    AL = core.AL * 1e-9;
                } else if (core.isCustom && (!AL || isNaN(AL) || AL <= 0) && Ae > 0 && le > 0) {
                    const muEst = isPowderCore ? 60 : (isNiZnCore ? 125 : 2000);
                    const lg_m = Math.max(0, datasheet_gap_mm) * 1e-3;
                    AL = (mu0 * Ae) / ((le / muEst) + lg_m);
                }

                if (!core.isCustom) {
                    if (gapRequirement === "ungapped_only" && isGapped) return;
                    if (gapRequirement === "gapped_only" && !isGapped && !isNiZnCore) return;
                }

                if ((!Ae || !le || !AL || (isNiZnCore && !raw_AL_db)) && (core.customStructure === "planar" || isPlanarCoreRecord(core, dbData.coreShapes))) {
                    const mag = resolvePlanarMagnetics(shapeName || core.name, shapeInfo, core.functionalDescription?.material || core.name);
                    if (mag) {
                        if (!Ae || isNaN(Ae) || Ae <= 0) Ae = mag.Ae * 1e-6;
                        if (!le || isNaN(le) || le <= 0) le = mag.le * 1e-3;
                        if (!Amin || isNaN(Amin) || Amin <= 0) Amin = (mag.Amin || mag.Ae) * 1e-6;
                        if (!AL || isNaN(AL) || AL <= 0 || (isNiZnCore && !raw_AL_db)) {
                            AL = mag.al_nH * 1e-9;
                            fallback_AL = AL;
                        }
                    }
                }
                if (isNiZnCore && !raw_AL_db && Ae > 0 && le > 0) {
                    const muNiZn = /\b67\b/.test(materialLower) ? 40
                        : (/4f1/.test(materialLower) ? 80
                            : (/\b61\b|4c65/.test(materialLower) ? 125
                                : (/\b52\b/.test(materialLower) ? 250 : 800)));
                    const alNiZn = (mu0 * muNiZn * Ae) / le;
                    if (AL > alNiZn * 1.8) {
                        AL = alNiZn;
                        fallback_AL = AL;
                    }
                }

                let base_AL = fallback_AL > 0 ? fallback_AL : (raw_AL_db > 0 ? raw_AL_db : 0);
                let mu_i = 2000;
                if (base_AL > 0 && Ae > 0 && le > 0) {
                    mu_i = (base_AL * le) / (mu0 * Ae);
                }
                if (!isPowderCore && !isNiZnCore && mu_i < 500) {
                    mu_i = 2000;
                }

                if (datasheet_gap_mm > 0 && !isPowderCore) {
                    let explicit_al = 0;
                    if (gappingInfo && gappingInfo.length > 0) {
                        const g = gappingInfo[0];
                        const rawAlVal = parseFloat(g.alValue ?? g.al ?? g.AL ?? g.Al ?? 0);
                        if (rawAlVal > 0) explicit_al = rawAlVal * 1e-9;
                    }
                    if (explicit_al > 0) AL = explicit_al;
                    else if (raw_AL_db > 0 && fallback_AL > 0 && raw_AL_db < fallback_AL * 0.8) AL = raw_AL_db;
                    else {
                        const base_AL = fallback_AL > 0 ? fallback_AL : (raw_AL_db > 0 ? raw_AL_db : 0);
                        if (base_AL > 0 && Ae > 0) {
                            const lg_m = datasheet_gap_mm / 1000;
                            const reluctance_core = 1 / base_AL;
                            const reluctance_gap = lg_m / (mu0 * Ae);
                            AL = 1 / (reluctance_core + reluctance_gap);
                        }
                    }
                }

                if (!AL || !Ae || !le || isNaN(AL) || isNaN(Ae) || isNaN(le) || AL <= 0 || Ae <= 0 || le <= 0) return;

                // EPLT manyetik yol düzeltmesi
                if (planarConfig?.assembly === "EPLT" && !core.isCustom) {
                    le *= 0.84;
                    // Yalnızca nüve relüktansı kısalır; hava boşluğu relüktansı aynı kalır
                    const R_gap = (!isPowderCore && datasheet_gap_mm > 0) ? (datasheet_gap_mm * 1e-3) / (mu0 * Ae) : 0;
                    const R_core = (1 / AL) - R_gap;
                    if (R_core > 0) AL = 1 / (0.84 * R_core + R_gap);
                }

                const Aele = Ae * le;
                const volume_cm3 = Aele * 1e6;
                const mue = (AL * le) / (mu0 * Ae);
                if (!mue || mue <= 0 || isNaN(mue)) return;

                const mu0e = mu0 * mue;
                let isValid = false;
                let Bmax_calc_mT = 0;
                let N1_calc = 1;
                let N2_calc = 0;
                let actualReqVal = 0;
                let l_actual_H = 0;

                let dynamic_B_sat_T = 0.35;
                if (isPowderCore) {
                    if (materialLower.includes("xflux")) dynamic_B_sat_T = 1.6;
                    else if (materialLower.includes("high flux")) dynamic_B_sat_T = 1.4;
                    else if (materialLower.includes("kool mu ultra")) dynamic_B_sat_T = 0.8;
                    else if (materialLower.includes("mpp")) dynamic_B_sat_T = 0.7;
                    else dynamic_B_sat_T = 1.0;
                } else {
                    let B_base = 0.48;
                    if (isNiZnCore) {
                        B_base = /\b(61|67)\b/.test(materialLower) ? 0.25 : 0.34;
                    } else if (materialLower.includes("n27") || materialLower.includes("3c81") || materialLower.includes("n87")) {
                        B_base = 0.45;
                    }
                    let currentTemp = Math.max(25, Math.min(150, T_op));
                    dynamic_B_sat_T = B_base - ((currentTemp - 25) * 0.0013);
                    dynamic_B_sat_T = Math.max(0.20, Math.min(0.55, dynamic_B_sat_T));
                }

                const wf = getEffectiveWaveformParams(topology, smpsMode, D_switch, extraModeParams);

                // 1) Name standardization (Removes spaces, dashes, and µ characters, converts to lowercase)
                const materialName = core.functionalDescription?.material || 'Unknown';
                const normalizeName = (name) => (name || "").replace(/[\s\-_µμ]+/gi, '').toLowerCase();
                const normTargetMat = normalizeName(materialName);

                let dbMatParams = null;
                let matAbsMinFreq = Infinity;
                let matAbsMaxFreq = 0;

                const coreMats = dbData.coreMaterials || dbData.materials || dbData.core_materials || [];

                // 2) Find Material in the Database
                const matData = coreMats.find(m => normalizeName(m.name) === normTargetMat);

                // 3) Extract Steinmetz data from the correct JSON path or apply a fallback
                let steinmetzRanges = [];
                let isFallback = false;

                if (matData && matData.volumetricLosses && Array.isArray(matData.volumetricLosses.default)) {
                    // Find data defined with the "steinmetz" method
                    const sData = matData.volumetricLosses.default.find(d => d.method === "steinmetz");
                    if (sData && Array.isArray(sData.ranges)) {
                        steinmetzRanges = sData.ranges;
                    }
                }

                // 4) Match Frequency Range or Apply Fallbacks
                if (steinmetzRanges.length > 0) {
                    steinmetzRanges.forEach(r => {
                        const minF = parseFloat(r.minimumFrequency) || 0;
                        const maxF = parseFloat(r.maximumFrequency) || Infinity;
                        if (minF < matAbsMinFreq) matAbsMinFreq = minF;
                        if (maxF > matAbsMaxFreq) matAbsMaxFreq = maxF;
                    });

                    dbMatParams = steinmetzRanges.find(r => {
                        const minF = parseFloat(r.minimumFrequency) || 0;
                        const maxF = parseFloat(r.maximumFrequency) || Infinity;
                        return f_sw_hz >= minF && f_sw_hz <= maxF;
                    });

                    if (!dbMatParams) {
                        // Select the closest band if outside range
                        dbMatParams = steinmetzRanges.reduce((prev, curr) => {
                            const pMin = parseFloat(prev.minimumFrequency) || 0;
                            const pMax = parseFloat(prev.maximumFrequency) || Infinity;
                            const cMin = parseFloat(curr.minimumFrequency) || 0;
                            const cMax = parseFloat(curr.maximumFrequency) || Infinity;

                            const prevDiff = Math.min(Math.abs(f_sw_hz - pMin), Math.abs(f_sw_hz - pMax));
                            const currDiff = Math.min(Math.abs(f_sw_hz - cMin), Math.abs(f_sw_hz - cMax));
                            return currDiff < prevDiff ? curr : prev;
                        });
                    }
                } else {
                    // SPECIAL ADJUSTMENT FOR MATERIALS LACKING STEINMETZ COEFFICIENTS!!!
                    isFallback = true;
                    const comp = (matData?.materialComposition || "").toLowerCase();
                    const mName = (matData?.name || materialName).toLowerCase();

                    // Assign generic Steinmetz parameters based on material properties (Corrected multipliers for Hz, Tesla -> W/m³)
                    const matString = comp + " " + mName;

                    if (/nizn|\b43\b|\b52\b|\b61\b|\b67\b|4f\d|4s\d|4c\d/i.test(matString)) {
                        dbMatParams = { k: 0.79244, alpha: 1.6, beta: 2.6 };

                    } else if (/mnzn|3c\d*|3f\d*|n27|n49|n87|n92|n95|n97|n99|pc\d+|tp\d+|mb\d+|ml\d+|\bp[45]\d*|\b7[789]\b/i.test(matString)) {
                        dbMatParams = { k: 0.16917, alpha: 1.65, beta: 2.5 };

                    } else if (isPowderCore) {
                        dbMatParams = { k: 18.974, alpha: 1.5, beta: 2.2 };

                    } else {
                        dbMatParams = { k: 0.16917, alpha: 1.65, beta: 2.5 };
                    }
                    const isNiZnMat = /nizn|\b43\b|\b52\b|\b61\b|\b67\b|4f\d|4s\d|4c\d/i.test(matString);
                    const isHfMnZn = /pc200|3f4|3f46|3f5|n49|3f36/i.test(matString);
                    matAbsMinFreq = isNiZnMat ? 1000000 : (isHfMnZn ? 200000 : 10000);
                    matAbsMaxFreq = isNiZnMat ? 25000000 : (isHfMnZn ? 4000000 : 1000000);
                }

                const physMaxFreq = getPhysicalMaxFreqHz(materialName, matData, isPowderCore);
                if (!Number.isFinite(matAbsMaxFreq) || matAbsMaxFreq <= 0 || matAbsMaxFreq > physMaxFreq) {
                    matAbsMaxFreq = physMaxFreq;
                }

                if (!dbMatParams) return;

                // 5) Strictly parse data to FLOAT
                const hasCT = dbMatParams.ct0 !== undefined && dbMatParams.ct0 !== null;

                const matParams = {
                    k: parseFloat(dbMatParams.k) || 0,
                    alpha: parseFloat(dbMatParams.alpha) || 0,
                    beta: parseFloat(dbMatParams.beta) || 0,
                    ct0: hasCT ? parseFloat(dbMatParams.ct0) : null,
                    ct1: hasCT ? parseFloat(dbMatParams.ct1) : null,
                    ct2: hasCT ? parseFloat(dbMatParams.ct2) : null,
                    gamma: parseFloat(dbMatParams.gamma) || 0.0,
                    temp_a: parseFloat(dbMatParams.temp_a) || 0.0,
                    temp_b: parseFloat(dbMatParams.temp_b) || 1.0,
                    isMnZn: (matData?.materialComposition || "").toLowerCase().includes("mnzn") || (!isPowderCore && !isNiZnCore && isFallback),
                    relax_scale: parseFloat(dbMatParams.relax_scale) || (isPowderCore ? 0.15 : ((matData?.materialComposition || "").toLowerCase().includes("nizn") ? 0.05 : 0.1))
                };

                // Skip if missing critical Steinmetz data
                if (matParams.k <= 0 || matParams.alpha <= 0 || matParams.beta <= 0) return;

                let dimA = 0, dimB = 0, dimC = 0, dimD = 0, dimE = 0, dimF = 0;
                let familyType = "E";

                if (shapeInfo && shapeInfo.dimensions) {
                    familyType = (shapeInfo.family || "E").toUpperCase();
                    if (familyType === "E" || familyType === "") {
                        if (cleanShape.includes("ETD")) familyType = "ETD";
                        else if (cleanShape.includes("RM")) familyType = "RM";
                        else if (cleanShape.includes("PQ")) familyType = "PQ";
                        else if (cleanShape.includes("PM")) familyType = "PM";
                        else if (cleanShape.includes("ER")) familyType = "ER";
                        else if (cleanShape.includes("EFD")) familyType = "EFD";
                    }
                    const d = shapeInfo.dimensions;
                    const getVal = (dim) => {
                        if (!dim) return 0;
                        let v = dim.nominal || ((dim.minimum || 0) + (dim.maximum || 0)) / 2;
                        return v < 1 ? v * 1000 : v;
                    };
                    dimA = getVal(d.A); dimB = getVal(d.B); dimC = getVal(d.C);
                    dimD = getVal(d.D); dimE = getVal(d.E); dimF = getVal(d.F);
                }

                const Wmax_core_J = (0.5 * Math.pow(dynamic_B_sat_T, 2) * Math.pow(Amin, 2)) / AL;
                let delta_B_mT = 0;

                if (componentType === "linear_trafo") {
                    const Ve_mm3 = Aele * 1e9;
                    actualReqVal = reqVal;
                    if (Ve_mm3 >= reqVal || core.isCustom) {
                        N1_calc = Math.max(1, Math.ceil(Math.sqrt(L_H / AL)));
                        const I1_peak = pri_Irms * Math.SQRT2;
                        Bmax_calc_mT = ((AL * N1_calc * I1_peak) / Ae) * 1000;

                        delta_B_mT = Bmax_calc_mT * 2;

                        if (Bmax_calc_mT <= (dynamic_B_sat_T * 1000) || core.isCustom) isValid = true;
                    }
                } else if (type === "energy") {
                    const safe_Ipeak = Math.max(pri_Irms, 0.1) * 1.5;
                    actualReqVal = reqVal > 0 ? reqVal : (0.5 * L_H * Math.pow(safe_Ipeak, 2));

                    if ((Wmax_core_J >= actualReqVal || core.isCustom) && L_H > 0) {
                        const I_peak_est = Math.sqrt((actualReqVal * 2) / L_H);
                        const B_design_limit_T = dynamic_B_sat_T * 0.85;
                        const N1_sat = Math.ceil((L_H * I_peak_est) / (B_design_limit_T * Amin));

                        if (core.isCustom && AL > 0) {
                            N1_calc = Math.max(1, Math.round(Math.sqrt(L_H / AL)));
                        }
                        else if (datasheet_gap_mm > 0 || isPowderCore || isNiZnCore) {
                            const N1_al = Math.round(Math.sqrt(L_H / AL));
                            N1_calc = Math.max(1, N1_al, N1_sat);
                        } else {
                            N1_calc = Math.max(1, N1_sat);
                        }

                        if (AL > 0) l_actual_H = AL * Math.pow(N1_calc, 2);

                        const B_peak_T = (L_H * I_peak_est) / (N1_calc * Amin);
                        if (deltaIL > 0) {
                            delta_B_mT = ((L_H * deltaIL) / (N1_calc * Ae)) * 1000;
                            Bmax_calc_mT = delta_B_mT / 2;
                        } else {
                            delta_B_mT = B_peak_T * 1000;
                            Bmax_calc_mT = B_peak_T * 500;
                        }
                        if (B_peak_T <= dynamic_B_sat_T || core.isCustom) isValid = true;
                    }
                } else if (type === "volume") {
                    const Ve_mm3 = Aele * 1e9;
                    actualReqVal = reqVal;

                    const isUnipolarTrafo = (topology === "forward");
                    if (Ve_mm3 >= reqVal || core.isCustom) {
                        const deltaB_satCeiling = (isUnipolarTrafo ? 1 : 2) * dynamic_B_sat_T * 0.85;
                        const targetPv_mW_cm3 = 300; // mW/cm³
                        const targetPv_W_m3 = targetPv_mW_cm3 * 1000;

                        const I_a = calculate_Ia(matParams.alpha);
                        const k_i = matParams.k / (Math.pow(2, matParams.beta - matParams.alpha) * Math.pow(2 * Math.PI, matParams.alpha - 1) * I_a);

                        let D1 = Math.max(0.001, Math.min(0.999, wf.D1 ?? 0.5));
                        let D2 = Math.max(0.001, Math.min(0.999, wf.D2 ?? 0.5));
                        let Dz = wf.Dz ?? Math.max(0, 1.0 - (D1 + D2)); // dead-time relaxation period

                        if (D1 + D2 > 1.0) {
                            const sum = D1 + D2;
                            D1 /= sum;
                            D2 /= sum;
                            Dz = 0;
                        }

                        const D_sym = D1 <= 0.5 ? D1 : (1 - D1);
                        const gamma_factor = matParams.gamma ?? 0;
                        const duty_correction = Math.pow(D_sym, -gamma_factor);

                        const safe_Dz_sizing = Math.min(0.95, Dz);
                        let base_waveform_factor = Math.pow(D1, 1 - matParams.alpha) + Math.pow(D2, 1 - matParams.alpha);

                        if (Dz > 0) {
                            const tau = matParams.tau_relax || (matParams.isMnZn ? 6e-6 : 4.5e-6); // [FIX-2]
                            if (tau > 0) {
                                const Tz = Dz / f_sw_hz;
                                base_waveform_factor += MagCorners.relaxationFactor(Tz, tau, (matParams.relax_scale || 0.1), base_waveform_factor);
                            }
                        }

                        const waveform_factor = base_waveform_factor * duty_correction;

                        let K_t = 1.0;
                        if (matParams.ct0 !== null && matParams.ct0 !== undefined) {
                            K_t = matParams.ct0 - (matParams.ct1 * T_op) + (matParams.ct2 * Math.pow(T_op, 2));
                        } else if (matParams.isMnZn) {
                            K_t = Math.min(2.2, 1 + Math.pow((T_op - 90) / 65, 2));
                        }
                        if (K_t <= 0.1) K_t = 0.1;

                        const temp_a = matParams.temp_a ?? 0;
                        const temp_b = matParams.temp_b ?? 1;
                        const TEMP_W_m3 = temp_a * Math.pow(T_op, temp_b);

                        const denom = k_i * Math.pow(f_kHz * 1000, matParams.alpha) * waveform_factor * K_t;

                        const deltaB_lossTarget = Math.pow(Math.max(0, targetPv_W_m3 - TEMP_W_m3) / denom, 1 / matParams.beta);
                        const deltaB_limit_new = Math.min(deltaB_satCeiling, Number.isFinite(deltaB_lossTarget) && deltaB_lossTarget > 0 ? deltaB_lossTarget : deltaB_satCeiling);

                        if (volt_sec > 0) {
                            N1_calc = Math.ceil(volt_sec / (deltaB_limit_new * Ae));
                            delta_B_mT = (volt_sec / (N1_calc * Ae)) * 1000;
                            Bmax_calc_mT = isUnipolarTrafo ? delta_B_mT : (delta_B_mT / 2);
                        } else {
                            delta_B_mT = deltaB_limit_new * 1000;
                            Bmax_calc_mT = isUnipolarTrafo ? delta_B_mT : (delta_B_mT / 2);
                        }

                        if ((Bmax_calc_mT / 1000) <= dynamic_B_sat_T) isValid = true;
                    }
                }

                let copper_loss_W = 0;
                let diel_loss_W = 0;
                let planarFrPri = null, planarFrSec = null, planarLlkUh = null, planarCwwPf = null, planarSrfKhz = null;
                let cornerWorst = null; // [FIX-1] worst Vin corner (flux + loss) for CRM/DCM flyback
                let windowPenalty = 1.0;
                let windowExceeded = false;
                let fillRatio = 0;

                let w_height = 0;
                let wire_d_pri_mm = 0;
                let isLitz = false;

                const isExplicitNonPlanar = core.isCustom && core.customStructure && core.customStructure !== "planar";
                const isPlanarPcbMode = !isExplicitNonPlanar && Boolean(planarConfig);

                if (core.isCustom) {
                    isValid = true;
                }

                if (isValid) {
                    const isPlanar = !isExplicitNonPlanar && (
                        isPlanarPcbMode ||
                        core.customStructure === "planar" ||
                        coreName.includes("planar")
                    );

                    const isToroid = core.customStructure === "toroid" ||
                        core.customStructure === "powder" ||
                        (core.functionalDescription?.type || "").toLowerCase() === "toroidal" ||
                        /^t\s*\d/i.test(coreName) ||
                        /toroid|ring/i.test(coreName);

                    let Aw_mm2 = 0, w_width = 0;
                    let bobbin_margin_mm = isPlanarPcbMode ? 0.0 : ((core.isCustom || isPlanar) ? 0.2 : 1.0);
                    if (isToroid) bobbin_margin_mm = 0.5;

                    // 1. WINDOW AREA CALCULATION
                    if (isToroid) {
                        let r_inner = dimD > 0
                            ? (dimD / 2)
                            : ((dimB > 0 && dimA > dimB) ? (dimB / 2) : (Math.sqrt((Amin || Ae) * 1e6) * 0.8));
                        if (r_inner > bobbin_margin_mm) r_inner -= bobbin_margin_mm;
                        Aw_mm2 = Math.PI * Math.pow(r_inner, 2);
                        w_width = r_inner;
                        w_height = r_inner;
                    } else {
                        const planarWin = (isPlanarPcbMode && !core.isCustom) ? planarWindowMm(shapeInfo, shapeName) : null;
                        if (planarWin && planarWin.width > 0 && planarWin.height > 0) {
                            w_width = planarWin.width;
                            w_height = planarConfig?.assembly === "EPLT" ? (planarWin.height * 0.55) : planarWin.height;
                        } else if (familyType === "RM" || familyType === "PQ" || familyType === "PM") {
                            if (dimA > 0 && dimD > 0) w_width = (dimA - dimD) / 3;
                            else if (dimE > 0 && dimD > 0) w_width = (dimE - dimD) / 2;
                            if (dimF > 0) w_height = dimF;
                            else if (dimB > 0 && dimD > 0) w_height = (dimB - dimD / 2);
                        } else {
                            if (dimE > 0 && dimD > 0) w_width = (dimE - dimD) / 2;
                            else if (dimA > 0 && dimD > 0) w_width = (dimA - 2 * dimD) / 2;
                            const isCustomPlanar = core.isCustom && (isPlanarPcbMode || core.customStructure === "planar");
                            if (dimF > 0) w_height = isCustomPlanar ? dimF : (dimF * 2);
                            else if (dimB > 0 && dimD > 0) w_height = isCustomPlanar ? (dimB * 0.54) : ((dimB - dimD / 2) * 2);
                        }
                        if (w_width > bobbin_margin_mm) w_width -= bobbin_margin_mm; else w_width = 0;
                        if (w_height > bobbin_margin_mm) w_height -= bobbin_margin_mm; else w_height = 0;
                        if (w_width > 0 && w_height > 0) Aw_mm2 = w_width * w_height;
                    }

                    if (Aw_mm2 <= 0 && !core.isCustom) return;

                    let J_target = getCurrentDensity(f_kHz);
                    if (volume_cm3 < 3.0) J_target *= (isPlanarPcbMode ? 1.15 : 1.25);
                    else if (volume_cm3 > 15.0) J_target *= 0.85;

                    if (!isPlanarPcbMode && (core.isCustom || isPlanar)) {
                        J_target *= 1.50;
                    }

                    if (isPlanarPcbMode && turnsRatio > 0) {
                        const N1_min = Math.max(1, N1_calc);
                        const n2Start = Math.max(1, Math.ceil(N1_min / turnsRatio));
                        let bestN1 = Math.max(N1_min, Math.round(n2Start * turnsRatio));
                        let bestN2 = n2Start;
                        let bestErr = Math.abs((bestN1 / bestN2) - turnsRatio) / turnsRatio;

                        if (bestErr > 0.04) {
                            for (let candN2 = n2Start; candN2 <= n2Start + 4; candN2++) {
                                const candN1 = Math.max(N1_min, Math.round(candN2 * turnsRatio));
                                const err = Math.abs((candN1 / candN2) - turnsRatio) / turnsRatio;
                                if (err + 1e-6 < bestErr) {
                                    bestErr = err;
                                    bestN1 = candN1;
                                    bestN2 = candN2;
                                    if (bestErr <= 0.02) break;
                                }
                            }
                        }
                        N1_calc = bestN1;
                        N2_calc = bestN2;

                        if (type === "volume" && volt_sec > 0 && Ae > 0) {
                            delta_B_mT = (volt_sec / (N1_calc * Ae)) * 1000;
                            Bmax_calc_mT = (topology === "forward") ? delta_B_mT : (delta_B_mT / 2);
                        } else if (type === "energy" && L_H > 0 && Ae > 0 && Amin > 0) {
                            if (AL > 0) l_actual_H = AL * Math.pow(N1_calc, 2);
                            const I_peak_est = Math.sqrt((actualReqVal * 2) / L_H);
                            const B_peak_T = (L_H * I_peak_est) / (N1_calc * Amin);
                            if (deltaIL > 0) {
                                delta_B_mT = ((L_H * deltaIL) / (N1_calc * Ae)) * 1000;
                                Bmax_calc_mT = delta_B_mT / 2;
                            } else {
                                delta_B_mT = B_peak_T * 1000;
                                Bmax_calc_mT = B_peak_T * 500;
                            }
                        }
                    }

                    const xp = extraModeParams || {};
                    if (type === "energy" && !core.isCustom && AL > 0 && actualReqVal > 0 &&
                        (smpsMode === "CRM" || smpsMode === "DCM") && xp.vr > 0 && xp.vin_nom > 0) {
                        const Lact = AL * N1_calc * N1_calc;
                        l_actual_H = Lact;
                        const pin_W = actualReqVal * f_sw_hz;
                        let worstBpk = 0;
                        [xp.vin_min, xp.vin_nom, xp.vin_max].filter(v => v > 0).forEach(v => {
                            const pt = (smpsMode === "CRM")
                                ? MagCorners.crmCorner(v, xp.vr, Lact, pin_W)
                                : MagCorners.fixedFreqPoint(v, xp.vr, Lact, pin_W, f_sw_hz);
                            const fl = MagCorners.fluxFromPoint(pt, Lact, N1_calc, Ae, Amin);
                            worstBpk = Math.max(worstBpk, fl.Bpk_T);
                            const res = calculateLoss_iGSE_Dynamic(matParams.k, matParams.alpha, matParams.beta,
                                pt.f_Hz / 1000, fl.deltaB_T * 1000, T_op,
                                {
                                    D1: pt.D1, D2: pt.D2, Dz: pt.Dz, confidence: "medium",
                                    note: `Corner Vin=${v}V: f=${(pt.f_Hz / 1000).toFixed(0)}kHz, Ipk=${pt.Ipk.toFixed(1)}A, Bpk=${(fl.Bpk_T * 1000).toFixed(0)}mT, L_act=${(Lact * 1e6).toFixed(2)}uH.`
                                },
                                matParams, matData);
                            if (!cornerWorst || res.Pv_W_m3 > cornerWorst.res.Pv_W_m3) cornerWorst = { res, fl, pt, v };
                        });
                        if (worstBpk > dynamic_B_sat_T * 0.90) isValid = false;
                        if (cornerWorst) {
                            delta_B_mT = cornerWorst.fl.deltaB_T * 1000;
                            Bmax_calc_mT = delta_B_mT / 2;
                        }
                    }

                    const safe_pri_Irms = Math.max(pri_Irms, 0.05);
                    const safe_sec_Irms = (Number.isFinite(sec_Irms) && sec_Irms > 0)
                        ? sec_Irms
                        : (turnsRatio > 0 ? (safe_pri_Irms * turnsRatio) : 0);
                    const RHO_CU_20C = 1.724e-8;
                    const rho_cu_T = RHO_CU_20C * (1 + 0.00393 * (T_op - 20));

                    // =====================================================
                    // PLANAR PCB FİZİKSEL PENCERE SIĞMA VE BAKIR KAYBI MODELİ
                    // =====================================================
                    if (isPlanar && planarConfig) {
                        const pcbLayers = Math.max(2, parseInt(planarConfig.pcbLayers) || 4);
                        const copperOz = Math.max(0.5, parseFloat(planarConfig.copperOz) || 2);
                        const t_cu_mm = copperOz * 0.035;
                        const S_mm = Math.max(0.08, parseFloat(planarConfig.traceSpacing_mm) || 0.25);
                        const clr_mm = Math.max(0.15, parseFloat(planarConfig.coreClearance_mm) || 0.45);
                        const prepreg_mm = Math.max(0.06, parseFloat(planarConfig.prepreg_mm) || 0.20);
                        const secConn = planarConfig.secConnectionMode || "parallel";
                        const isTrafoComp = componentType.includes("trafo") || componentType.includes("flyback");

                        const halfL = Math.max(1, Math.floor(pcbLayers / 2));
                        let priL = pcbLayers, secL = 0;

                        if (isTrafoComp && N2_calc > 0) {
                            if (secConn === "parallel") {
                                secL = halfL;
                                priL = pcbLayers - secL;
                                if (priL > N1_calc && (priL % N1_calc !== 0)) {
                                    priL = Math.max(1, Math.floor(priL / N1_calc) * N1_calc);
                                    secL = pcbLayers - priL;
                                }
                            } else {
                                if (pcbLayers <= N1_calc + N2_calc) {
                                    secL = Math.min(halfL, N2_calc);
                                    priL = pcbLayers - secL;
                                    if (priL > N1_calc) {
                                        priL = N1_calc;
                                        secL = pcbLayers - priL;
                                    }
                                } else {
                                    let bestPri = Math.min(pcbLayers - 1, Math.max(1, halfL >= N1_calc ? Math.floor(halfL / N1_calc) * N1_calc : N1_calc));
                                    let bestSec = pcbLayers - bestPri;
                                    if (bestSec % N2_calc !== 0) {
                                        for (let candSec = 1; candSec < pcbLayers; candSec++) {
                                            const candPri = pcbLayers - candSec;
                                            if ((candSec % N2_calc === 0) && (candPri <= N1_calc || candPri % N1_calc === 0)) {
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
                        }

                        const distLayers = (N_eff, L_cnt, pref) => {
                            const L = Math.max(1, L_cnt);
                            const N = Math.max(1, Math.round(N_eff));
                            if (pref === "parallel") {
                                return { par: L, ser: 1, arr: Array(L).fill(N), maxT: N };
                            }
                            if (pref === "series_parallel" && L >= 4 && L % 2 === 0 && N >= L / 2) {
                                const ser = L / 2, b = Math.floor(N / ser), r = N % ser;
                                const br = Array.from({ length: ser }, (_, i) => b + (i < r ? 1 : 0));
                                return { par: 2, ser, arr: [...br, ...br], maxT: Math.max(...br) };
                            }
                            let ser = N >= L ? L : 1;
                            if (N < L) {
                                for (let s = Math.min(L, N); s >= 1; s--) {
                                    if (L % s === 0) { ser = s; break; }
                                }
                            }
                            const par = L / ser, b = Math.floor(N / ser), r = N % ser;
                            const br = Array.from({ length: ser }, (_, i) => b + (i < r ? 1 : 0));
                            const arr = [];
                            for (let k = 0; k < par; k++) arr.push(...br);
                            return { par, ser, arr, maxT: Math.max(...br) };
                        };

                        const priDist = distLayers(N1_calc, priL, isTrafoComp ? "series" : secConn);
                        const priPar = priDist.par, priSer = priDist.ser, maxTurnsPriLayer = priDist.maxT;
                        const priTurnsArr = priDist.arr;

                        let secPar = 1, secSer = 1, maxTurnsSecLayer = 0, secTurnsArr = [];
                        if (isTrafoComp && N2_calc > 0) {
                            const secDist = distLayers(N2_calc, secL, secConn);
                            secPar = secDist.par;
                            secSer = secDist.ser;
                            maxTurnsSecLayer = secDist.maxT;
                            secTurnsArr = secDist.arr;
                        }

                        const usableWinW = Math.max(0.1, w_width - 0.30 - 2 * clr_mm);
                        const totalPcbThick = pcbLayers * t_cu_mm + (pcbLayers - 1) * prepreg_mm + 0.10;

                        const W_pri_avail = (usableWinW - Math.max(0, maxTurnsPriLayer - 1) * S_mm) / Math.max(1, maxTurnsPriLayer);
                        const W_sec_avail = (isTrafoComp && maxTurnsSecLayer > 0)
                            ? (usableWinW - Math.max(0, maxTurnsSecLayer - 1) * S_mm) / maxTurnsSecLayer
                            : W_pri_avail;

                        const J_max_pcb = 12.0; // Gömülü FR-4 iç katman termal akım yoğunluğu üst sınırı (A/mm²)
                        const W_pri_req = (safe_pri_Irms / J_max_pcb) / Math.max(1e-4, t_cu_mm * priPar);
                        const W_sec_req = (isTrafoComp && N2_calc > 0)
                            ? (safe_sec_Irms / J_max_pcb) / Math.max(1e-4, t_cu_mm * secPar)
                            : 0;

                        const reqSpanPri = maxTurnsPriLayer * Math.max(0.18, W_pri_req) + Math.max(0, maxTurnsPriLayer - 1) * S_mm;
                        const reqSpanSec = (isTrafoComp && maxTurnsSecLayer > 0)
                            ? (maxTurnsSecLayer * Math.max(0.22, W_sec_req) + Math.max(0, maxTurnsSecLayer - 1) * S_mm)
                            : 0;

                        const widthRatio = Math.max(reqSpanPri, reqSpanSec) / Math.max(0.2, usableWinW);
                        const heightRatio = w_height > 0 ? (totalPcbThick / w_height) : 0;
                        fillRatio = Math.max(widthRatio, heightRatio);

                        if (fillRatio > 1.0 || W_pri_avail < 0.18 || (isTrafoComp && W_sec_avail < 0.20)) {
                            windowExceeded = true;
                            windowPenalty = Math.max(2.5, Math.pow(Math.max(fillRatio, 1.25), 3.0));
                        }

                        const W_pri_used = Math.max(0.15, W_pri_avail);
                        const W_sec_used = Math.max(0.18, W_sec_avail);
                        const Ae_mm2_est = Ae * 1e6;
                        const MLT_m = calcCoreMltMeters(Ae_mm2_est, Math.max(1.0, w_width), dimC, familyType, coreName);

                        const delta_m = Math.sqrt(rho_cu_T / (Math.PI * f_sw_hz * mu0));
                        const t_cu_m = t_cu_mm * 1e-3;
                        const ilv = planarConfig.interleaving || "interleaved";
                        const buildRolesServer = () => {
                            const total = priL + secL;
                            if (!isTrafoComp || secL <= 0) return Array(total).fill("P");
                            if (ilv === "non_interleaved") return [...Array(priL).fill("P"), ...Array(secL).fill("S")];
                            if (ilv === "sandwich") {
                                const pTop = Math.ceil(priL / 2);
                                return [...Array(pTop).fill("P"), ...Array(secL).fill("S"), ...Array(priL - pTop).fill("P")];
                            }
                            if (priL === secL) {
                                const out = [];
                                for (let k = 0; k < priL; k++) out.push("P", "S");
                                return out;
                            }
                            const majChar = priL > secL ? "P" : "S";
                            const minChar = priL > secL ? "S" : "P";
                            const minN = Math.min(priL, secL);
                            const minIndices = new Set();
                            for (let k = 0; k < minN; k++) {
                                let idx = Math.round(((k + 1) * (total + 1)) / (minN + 1)) - 1;
                                idx = Math.max(0, Math.min(total - 1, idx));
                                while (minIndices.has(idx)) idx = (idx + 1) % total;
                                minIndices.add(idx);
                            }
                            return Array.from({ length: total }, (_, idx) => (minIndices.has(idx) ? minChar : majChar));
                        };
                        const rolesServer = buildRolesServer();
                        const mmf = calcPlanarMmfMetricsServer(
                            rolesServer, priTurnsArr, N1_calc, priPar, secTurnsArr, N2_calc, secPar, isTrafoComp
                        );
                        planarFrPri = calcPlanarDowellFrServer(t_cu_m, delta_m, W_pri_used / Math.max(0.05, W_pri_used + S_mm), mmf.m_eff_pri);
                        planarFrSec = isTrafoComp ? calcPlanarDowellFrServer(t_cu_m, delta_m, W_sec_used / Math.max(0.05, W_sec_used + S_mm), mmf.m_eff_sec) : 1.0;

                        const R_dc_pri = (rho_cu_T * N1_calc * MLT_m) / ((W_pri_used * 1e-3) * t_cu_m * priPar);
                        copper_loss_W = safe_pri_Irms * safe_pri_Irms * R_dc_pri * planarFrPri;

                        if (isTrafoComp && N2_calc > 0) {
                            const R_dc_sec = (rho_cu_T * N2_calc * MLT_m) / ((W_sec_used * 1e-3) * t_cu_m * secPar);
                            copper_loss_W += safe_sec_Irms * safe_sec_Irms * R_dc_sec * planarFrSec;

                            const bw_m = Math.max(1e-3, usableWinW * 1e-3);
                            planarLlkUh = mu0 * N1_calc * N1_calc * (MLT_m / bw_m) *
                                ((t_cu_m / 3) * mmf.mmfCuSum + (prepreg_mm * 1e-3) * mmf.mmfInsSum) * 1e6;
                            const er_pcb = parseFloat(planarConfig.er) || 4.4;
                            const tanD_pcb = parseFloat(planarConfig.tanD) || 0.02;
                            const areaP_m2 = (W_pri_used * 1e-3) * MLT_m * (N1_calc / Math.max(1, priSer));
                            const areaS_m2 = (W_sec_used * 1e-3) * MLT_m * (N2_calc / Math.max(1, secSer));
                            const C_if_F = 8.854e-12 * er_pcb * (Math.min(areaP_m2, areaS_m2) / (prepreg_mm * 1e-3));
                            const C_ww_F = C_if_F * mmf.p_int;
                            planarCwwPf = C_ww_F * 1e12;

                            const n_est = Math.max(0.1, N1_calc / Math.max(1, N2_calc));
                            const cMat = calcInterwindingCapMatrixServer(
                                rolesServer, priTurnsArr, N1_calc, priSer, secTurnsArr, N2_calc, secSer,
                                C_if_F, (topology === "flyback" || componentType === "flyback"), n_est
                            );
                            const vPriRms = parseFloat(planarConfig.vPriNom) || 48;
                            diel_loss_W = 2 * Math.PI * f_sw_hz * cMat.C_par_pri * vPriRms * vPriRms * tanD_pcb;

                            const Lm_H_est = Math.max(1e-10, AL * N1_calc * N1_calc);
                            const C_srf_F = Math.max(0.2e-12, cMat.C_par_pri + 0.05 * C_if_F);
                            planarSrfKhz = (1 / (2 * Math.PI * Math.sqrt(Lm_H_est * C_srf_F))) / 1000;
                        }
                        wire_d_pri_mm = W_pri_used;
                        isLitz = false;
                    } else {
                        // STANDART TEL / LITZ SARGI MODELİ
                        let primary_Cu_mm2 = N1_calc * (safe_pri_Irms / J_target);
                        const n2_cu_turns = N2_calc > 0 ? N2_calc : (turnsRatio > 0 ? Math.max(1, Math.round(N1_calc / turnsRatio)) : 0);
                        let secondary_Cu_mm2 = (n2_cu_turns > 0 && (componentType.includes("trafo") || componentType.includes("flyback")))
                            ? (n2_cu_turns * (safe_sec_Irms / J_target))
                            : 0;
                        const packing_and_insulation_factor = 1.25;
                        let total_Cu_mm2 = (primary_Cu_mm2 + secondary_Cu_mm2) * packing_and_insulation_factor;
                        if (!componentType.includes("trafo") && !componentType.includes("flyback")) {
                            total_Cu_mm2 = N1_calc * (safe_pri_Irms / J_target) * packing_and_insulation_factor;
                        }

                        let Ku_limit = 0.40;
                        if (familyType === "RM" || familyType === "PQ" || familyType === "PM" || familyType === "EP" || familyType === "P") Ku_limit = 0.30;
                        if (isToroid) Ku_limit = 0.35;
                        if (isPlanar) Ku_limit = 0.18;

                        fillRatio = (Aw_mm2 > 0 && Ku_limit > 0) ? (total_Cu_mm2 / (Aw_mm2 * Ku_limit)) : 0;
                        if (fillRatio > 1.0) {
                            windowExceeded = true;
                            windowPenalty = Math.max(1.5, Math.pow(fillRatio, 2.5));
                        }

                        let MLT_m = 0;
                        if (isToroid) {
                            let h = dimC > 0 ? dimC : (dimB > 0 ? dimB : Math.sqrt(Ae * 1e6) * 2);
                            let outerD = dimA > 0 ? dimA : dimD + Math.sqrt(Ae * 1e6) * 2;
                            let innerD = (dimB > 0 && dimB < outerD) ? dimB : (dimD > 0 ? dimD : outerD * 0.55);
                            let thickness = (outerD - innerD) / 2;
                            MLT_m = ((h * 2) + (thickness * 2) + (Math.PI * w_width * 0.5)) / 1000;
                        } else {
                            const Ae_mm2_est = Ae * 1e6;
                            MLT_m = calcCoreMltMeters(Ae_mm2_est, w_width, dimC, familyType, coreName);
                        }

                        const dl_assumed_mm = 0.1;
                        wire_d_pri_mm = Math.sqrt((4 * primary_Cu_mm2) / (Math.PI * Math.max(1, N1_calc)));
                        const est_layers = Math.max(1, Math.ceil(N1_calc / Math.max(1, w_height / Math.max(0.08, wire_d_pri_mm))));

                        isLitz = (f_kHz >= 20);
                        let strand_d_mm = 0;
                        let est_total_strands_pri = 1;
                        if (isLitz) {
                            const skinDepth_mm = 66 / Math.sqrt(f_sw_hz);
                            strand_d_mm = (skinDepth_mm * 2 < 0.1) ? 0.05 : 0.1;
                            const single_strand_area_mm2 = Math.PI * Math.pow(strand_d_mm / 2, 2);
                            est_total_strands_pri = Math.max(1, Math.ceil((primary_Cu_mm2 / N1_calc) / single_strand_area_mm2));
                        }

                        const turns_per_layer_pri = Math.max(1, N1_calc / est_layers);
                        const pitch_pri_mm = w_height / turns_per_layer_pri;
                        const d_equiv_pri_mm = wire_d_pri_mm * (Math.sqrt(Math.PI) / 2);
                        const eta_pri = isLitz ? 0.8 : Math.min(1, pitch_pri_mm > 0 ? (d_equiv_pri_mm / pitch_pri_mm) : 0.8);
                        const Fr_pri = getDowellRacFactor(f_sw_hz, wire_d_pri_mm, est_layers, isLitz, strand_d_mm, datasheet_gap_mm, rho_cu_T, eta_pri, {
                            dt_mm: Math.max(0, pitch_pri_mm - wire_d_pri_mm),
                            dl_mm: dl_assumed_mm,
                            strandsPerCable: isLitz ? est_total_strands_pri : 1
                        });

                        copper_loss_W = Fr_pri * (N1_calc * safe_pri_Irms * rho_cu_T * MLT_m) * (J_target * 1e6);

                        if ((componentType.includes("trafo") || componentType.includes("flyback")) && turnsRatio > 0) {
                            const n2_est = Math.max(1, Math.round(N1_calc / turnsRatio));
                            const sec_Irms_est = safe_sec_Irms > 0 ? safe_sec_Irms : (safe_pri_Irms * turnsRatio);
                            const wire_d_sec_mm = Math.sqrt((4 * secondary_Cu_mm2) / (Math.PI * Math.max(1, n2_est)));
                            const est_layers_sec = Math.max(1, Math.ceil(n2_est / Math.max(1, w_height / Math.max(0.08, wire_d_sec_mm))));
                            let est_total_strands_sec = 1;
                            if (isLitz && strand_d_mm > 0) {
                                const single_strand_area_mm2 = Math.PI * Math.pow(strand_d_mm / 2, 2);
                                est_total_strands_sec = Math.max(1, Math.ceil((secondary_Cu_mm2 / n2_est) / single_strand_area_mm2));
                            }
                            const turns_per_layer_sec = Math.max(1, n2_est / est_layers_sec);
                            const pitch_sec_mm = w_height / turns_per_layer_sec;
                            const d_equiv_sec_mm = wire_d_sec_mm * (Math.sqrt(Math.PI) / 2);
                            const eta_sec = isLitz ? 0.8 : Math.min(1, pitch_sec_mm > 0 ? (d_equiv_sec_mm / pitch_sec_mm) : 0.8);
                            const Fr_sec = getDowellRacFactor(f_sw_hz, wire_d_sec_mm, est_layers_sec, isLitz, strand_d_mm, datasheet_gap_mm, rho_cu_T, eta_sec, {
                                dt_mm: Math.max(0, pitch_sec_mm - wire_d_sec_mm),
                                dl_mm: dl_assumed_mm,
                                strandsPerCable: isLitz ? est_total_strands_sec : 1
                            });
                            copper_loss_W += Fr_sec * (n2_est * sec_Irms_est * rho_cu_T * MLT_m * J_target * 1e6);
                        }
                    }

                    if (!Number.isFinite(copper_loss_W) || copper_loss_W < 0) copper_loss_W = 0;
                }

                if (!isValid) return;

                let utilizationRatio = 1.0;
                if (type === "energy" && actualReqVal > 0) {
                    utilizationRatio = actualReqVal / Wmax_core_J;
                } else if (type === "volume" && actualReqVal > 0) {
                    utilizationRatio = actualReqVal / (Aele * 1e9);
                }

                const igseResult = cornerWorst ? cornerWorst.res
                    : calculateLoss_iGSE_Dynamic(matParams.k, matParams.alpha, matParams.beta, f_kHz, delta_B_mT, T_op, wf, matParams, matData);
                const fOverMult = f_sw_hz > matAbsMaxFreq ? Math.pow(f_sw_hz / Math.max(1, matAbsMaxFreq), 1.5) : 1.0;
                const Pv_mW_cm3 = igseResult.Pv_mW_cm3 * fOverMult;
                const Pv_W_m3 = igseResult.Pv_W_m3 * fOverMult;
                if (fOverMult > 1.01 && igseResult.breakdown) {
                    igseResult.breakdown.final_Pv = Pv_mW_cm3.toFixed(2);
                    igseResult.breakdown.note = (igseResult.breakdown.note || "") +
                        ` Out-of-band eddy/FMR excess loss multiplier (${fOverMult.toFixed(2)}x) applied above ${(matAbsMaxFreq / 1000).toFixed(0)} kHz.`;
                }

                const core_loss_W = Pv_W_m3 * Aele;
                const lossFactor = core_loss_W;
                const totalLossW = core_loss_W + copper_loss_W + diel_loss_W;

                const est_Rth_CW = 48.0 * Math.pow(Math.max(0.25, volume_cm3), -0.54);
                const est_deltaT_C = totalLossW * est_Rth_CW;

                if (!core.isCustom && (Pv_mW_cm3 > 1200 || totalLossW > 150 || !isFinite(totalLossW))) {
                    return;
                }

                let overLossPenalty = 1.0;
                if (Pv_mW_cm3 > 600) {
                    overLossPenalty *= 0.05;
                }
                if (isPlanarPcbMode && est_deltaT_C > 45) {
                    overLossPenalty *= Math.max(0.06, Math.pow(45 / est_deltaT_C, 2.2));
                }
                if (isPlanarPcbMode && planarSrfKhz > 0) {
                    const srfRatio = f_kHz / planarSrfKhz;
                    if (srfRatio >= 0.90) overLossPenalty *= 0.08;
                    else if (srfRatio >= 0.50) overLossPenalty *= Math.max(0.35, 1 - (srfRatio - 0.50));
                }

                // [FIX-1] achieved inductance far from target => soft penalty beyond +-15 %
                if (cornerWorst && l_actual_H > 0 && L_H > 0) {
                    const devAbs = Math.abs(l_actual_H - L_H) / L_H * 100;
                    if (devAbs > 15) overLossPenalty *= Math.max(0.1, 1 - (devAbs - 15) / 100);
                }

                let lowestCost = null;
                let selectedDistributor = null;

                if (core.distributorsInfo && Array.isArray(core.distributorsInfo) && core.distributorsInfo.length > 0) {
                    core.distributorsInfo.forEach(dist => {
                        const rawCost = dist?.cost;
                        if (rawCost !== undefined && rawCost !== null) {
                            const val = typeof rawCost === 'object' ? parseFloat(rawCost.value) : parseFloat(rawCost);
                            if (!isNaN(val) && val > 0) {
                                if (lowestCost === null || val < lowestCost) {
                                    lowestCost = val;
                                    selectedDistributor = dist;
                                }
                            }
                        }
                    });
                }

                const typeNorm = String(core.functionalDescription?.type || "").toLowerCase().replace(/[\s\-_]+/g, "");
                const isTwoPieceSet = (typeNorm === "twopieceset");
                let singlePiecePrice = 999;
                let totalSetCost = 999;

                if (lowestCost !== null) {
                    singlePiecePrice = lowestCost;

                    if (isTwoPieceSet) {
                        totalSetCost = lowestCost * 2;
                    } else {
                        totalSetCost = lowestCost;
                    }
                }

                const cost = totalSetCost;
                const stackCount = core.functionalDescription?.numberStacks || 1;
                const totalCost = (cost === 999) ? 999 : cost * stackCount;

                const compatibleBobbin = bobbinList.find(
                    b => b.functionalDescription?.shape?.replace(/\s+/g, '').toUpperCase() === cleanShape
                );

                let required_gap_mm = 0;
                if (!isPowderCore && L_H > 0 && N1_calc > 0 && componentType !== "linear_trafo") {
                    const lg_initial_m = Math.max(0, (mu0 * Ae * Math.pow(N1_calc, 2)) / L_H - le / mu_i);
                    let final_lg_m = lg_initial_m;

                    if (lg_initial_m > 0) {
                        const est_w_height_m = w_height > 0 ? (w_height / 1000) : (dimF > 0 ? (dimF * 2 / 1000) : (Math.sqrt(Ae) * 2));

                        let lg_iter = lg_initial_m;
                        for (let i = 0; i < 10; i++) {
                            if (lg_iter <= 0 || !isFinite(lg_iter)) { lg_iter = 0; break; }
                            const F = 1 + (lg_iter / Math.sqrt(Ae)) * Math.log((2 * est_w_height_m) / lg_iter);
                            if (!isFinite(F)) { lg_iter = lg_initial_m; break; }
                            lg_iter = Math.max(0, F * ((mu0 * Ae * Math.pow(N1_calc, 2)) / L_H - le / mu_i));
                        }
                        final_lg_m = lg_iter;
                    }

                    required_gap_mm = final_lg_m * 1000;
                    if (!isFinite(required_gap_mm) || isNaN(required_gap_mm) || required_gap_mm < 0.005) required_gap_mm = 0;
                }

                let gap_mm = 0;
                let gap_is_builtin = false;
                if (datasheet_gap_mm > 0) {
                    gap_mm = datasheet_gap_mm;
                    gap_is_builtin = true;
                } else if (gapRequirement !== "ungapped_only") {
                    gap_mm = required_gap_mm;
                }

                let n2_calc = 0;
                if (turnsRatio > 0 && (componentType === "trafo" || componentType === "flyback" || topology === "weinberg")) {
                    n2_calc = N2_calc > 0 ? N2_calc : Math.max(1, Math.round(N1_calc / turnsRatio));
                }

                let l_deviation_pct = 0;
                if (l_actual_H > 0 && L_H > 0) {
                    l_deviation_pct = ((l_actual_H - L_H) / L_H) * 100;
                    if (Math.abs(l_deviation_pct) > 3 && igseResult.breakdown) {
                        igseResult.breakdown.note = (igseResult.breakdown.note || "") +
                            ` Achieved inductance ${(l_actual_H * 1e6).toFixed(2)}uH vs target ${(L_H * 1e6).toFixed(2)}uH ` +
                            `(${l_deviation_pct > 0 ? '+' : ''}${l_deviation_pct.toFixed(1)}%) — Note: N1 and N2 turns are rounded to integers to match the turns-ratio and prevent saturation, which shifts the final inductance.`;
                    }
                }

                candidates.push({
                    name: core.name || shapeName,
                    isCustom: core.isCustom === true,
                    customStructure: core.customStructure || null,
                    estDeltaT: Number(est_deltaT_C.toFixed(1)),
                    mfgName: core.manufacturerInfo?.name || core.manufacturer || core.brand || "Unknown",
                    componentType: componentType,
                    material: materialName,
                    costPerUnit: singlePiecePrice,
                    totalCost: totalCost,
                    isTwoPieceSet: isTwoPieceSet,
                    volume: volume_cm3,
                    lossFactor: lossFactor,
                    fuzzyScore: 0,
                    pv: Pv_mW_cm3,
                    igseBreakdown: igseResult.breakdown,
                    coreLossW: core_loss_W,
                    copperLossW: copper_loss_W,
                    totalLossW: totalLossW,
                    planarFrPri: planarFrPri ? Number(planarFrPri.toFixed(2)) : null,
                    planarFrSec: planarFrSec ? Number(planarFrSec.toFixed(2)) : null,
                    planarLlkUh: planarLlkUh !== null ? Number(planarLlkUh.toFixed(3)) : null,
                    planarCwwPf: planarCwwPf !== null ? Number(planarCwwPf.toFixed(1)) : null,
                    planarDielLossW: diel_loss_W > 0 ? Number(diel_loss_W.toFixed(4)) : 0,
                    planarSrfKhz: planarSrfKhz ? Number(planarSrfKhz.toFixed(0)) : null,
                    bmax: Bmax_calc_mT,
                    n1_calc: N1_calc,
                    n2_calc: n2_calc,
                    al_nH: AL * 1e9,
                    Ae_mm2: Ae * 1e6,
                    bobbinName: compatibleBobbin ? compatibleBobbin.name : "-",
                    distributor: selectedDistributor ? selectedDistributor.name : (core.distributorsInfo?.[0]?.name || "Unknown Stock"),
                    url: selectedDistributor ? selectedDistributor.link : (core.distributorsInfo?.[0]?.link || "#"),
                    family: familyType,
                    dim_A: dimA, dim_B: dimB, dim_C: dimC, dim_D: dimD, dim_E: dimE, dim_F: dimF,
                    gap_mm: gap_mm,
                    gap_is_builtin: gap_is_builtin,
                    required_gap_mm: required_gap_mm,
                    utilizationRatio: utilizationRatio,
                    windowAreaSource: "dims",
                    windowPenalty: windowPenalty,
                    windowExceeded: windowExceeded,
                    fillRatio: fillRatio,
                    overLossPenalty: overLossPenalty,
                    l_target_H: (type === "energy" && L_H > 0) ? L_H : null,
                    l_actual_H: l_actual_H > 0 ? l_actual_H : null,
                    l_deviation_pct: l_actual_H > 0 ? l_deviation_pct : null,
                    matAbsMinFreq: matAbsMinFreq,
                    matAbsMaxFreq: matAbsMaxFreq,
                    wire_d_pri_mm: wire_d_pri_mm,
                    w_height: w_height,
                    isLitz: isLitz
                });

                if (singlePiecePrice !== 999 && singlePiecePrice > 0) {
                    if (singlePiecePrice < minCost) minCost = singlePiecePrice;
                    if (singlePiecePrice > maxCost) maxCost = singlePiecePrice;
                }

                if (totalLossW < minLoss) minLoss = totalLossW;
                if (volume_cm3 < minVol) minVol = volume_cm3;

            } catch (e) {
                errorCount++;
                if (errorCount > 20) {
                    throw new Error(`Critical error while processing the core database: ${e.message}`);
                }
            }
        });

        await new Promise(resolve => setImmediate(resolve));
    }

    const BASE_LOSS_W = 0.1;
    const weights = getFuzzyWeights(mode);

    const validCandidates = candidates.filter(c => !c.windowExceeded || c.isCustom);

    const refCandidates = validCandidates.length > 0 ? validCandidates : candidates;

    let calcMinCost = Infinity, calcMaxCost = 0, calcMinLoss = Infinity, calcMinVol = Infinity;
    refCandidates.forEach(c => {
        if (c.totalCost !== 999 && c.totalCost > 0) {
            if (c.totalCost < calcMinCost) calcMinCost = c.totalCost;
            if (c.totalCost > calcMaxCost) calcMaxCost = c.totalCost;
        }
        if (c.totalLossW < calcMinLoss) calcMinLoss = c.totalLossW;
        if (c.volume < calcMinVol) calcMinVol = c.volume;
    });

    const logMin = (calcMinCost !== Infinity && calcMinCost > 0) ? Math.log(calcMinCost) : 0;
    const logMax = (calcMaxCost > 0) ? Math.log(calcMaxCost) : 0;
    const logDiff = logMax - logMin;

    let robustMinLoss = Infinity, robustMinVol = Infinity;
    refCandidates.forEach(c => {
        if (c.utilizationRatio >= 0.15) {
            if (c.totalLossW < robustMinLoss) robustMinLoss = c.totalLossW;
            if (c.volume < robustMinVol) robustMinVol = c.volume;
        }
    });
    if (robustMinLoss === Infinity) robustMinLoss = calcMinLoss;
    if (robustMinVol === Infinity) robustMinVol = calcMinVol;

    candidates.forEach(c => {
        let scoreCost = 0.01;

        if (c.totalCost !== 999 && c.totalCost > 0) {
            if (logDiff > 0) {
                const logPrice = Math.log(c.totalCost);
                scoreCost = Math.max(0.01, (logMax - logPrice) / logDiff);
            } else {
                scoreCost = 1.0;
            }
        }

        const scoreEff = Math.min(1.0, (robustMinLoss + BASE_LOSS_W) / (c.totalLossW + BASE_LOSS_W));

        const sizeRatio = robustMinVol / c.volume;
        const scoreSize = Math.pow(Math.min(1.0, sizeRatio), 1.5);

        let overSizePenalty = 1.0;
        if (c.utilizationRatio < 0.4) {
            overSizePenalty = Math.max(0.1, c.utilizationRatio * 2.5);
        }

        let matSuitability = 1.0;
        let freqScoreMult = 1.0;
        let matNote = "";
        const f_Hz = f_sw_hz;

        if (f_Hz < c.matAbsMinFreq) {
            matSuitability = 0.6 + (0.4 * (f_Hz / c.matAbsMinFreq));
            matNote = ` Operating frequency is below the material's ideal frequency band (${(c.matAbsMinFreq / 1000).toFixed(0)} kHz). (Multiplier: ${matSuitability.toFixed(2)}).`;
        } else if (f_Hz > c.matAbsMaxFreq) {
            const overRatio = f_Hz / Math.max(1, c.matAbsMaxFreq);
            matSuitability = overRatio > 2.0
                ? Math.max(0.05, 0.40 / overRatio)
                : Math.max(0.4, 1.0 - ((f_Hz - c.matAbsMaxFreq) / c.matAbsMaxFreq));
            freqScoreMult = Math.max(0.08, 1.0 / Math.pow(overRatio, 1.4));
            matNote = ` WARNING: Operating frequency exceeds the material's supported maximum frequency (${(c.matAbsMaxFreq / 1000).toFixed(0)} kHz)! Losses may drastically increase (Multiplier: ${matSuitability.toFixed(2)}).`;
        } else {
            matSuitability = 1.2;
            matNote = ` Material is used in its ideal operating frequency band. (Bonus: 1.20).`;
        }

        if (c.igseBreakdown) {
            c.igseBreakdown.note = (c.igseBreakdown.note || "") + matNote;
            if (overSizePenalty < 1.0) {
                c.igseBreakdown.note += ` Core capacity is well above the design target; an unnecessary volume penalty was applied (Multiplier: ${overSizePenalty.toFixed(2)}).`;
            }
            if (c.windowExceeded) {
                c.igseBreakdown.note += `ATTENTION: Wrappers do not fit in the window (Quiet Issue)! Shown to the user, but penalized by the algorithm.`;
            }
            c.igseBreakdown.note += ` Loss Distribution: Core ${c.coreLossW.toFixed(3)}W + Copper ${c.copperLossW.toFixed(3)}W = Total ${c.totalLossW.toFixed(3)}W.`;
            if (c.planarSrfKhz) {
                c.igseBreakdown.note += ` Planar HF: Fr=${c.planarFrPri}x, L_lk=${c.planarLlkUh}µH, C_ww=${c.planarCwwPf}pF, f_SRF≈${c.planarSrfKhz}kHz.`;
            }
            if (c.planarDielLossW > 0) {
                c.igseBreakdown.note += ` Dielectric Loss: ${c.planarDielLossW}W.`;
            }
        }

        let internalWindowModifier = 1.0;
        if (c.windowExceeded) {
            internalWindowModifier = Math.max(0.1, 1.0 / (c.windowPenalty || 1.5));
        }

        const internalOversizeModifier = overSizePenalty;
        const internalLossModifier = c.overLossPenalty || 1.0;

        const fCost = scoreCost;
        const fEff = Math.min(1.0, scoreEff * matSuitability) * internalWindowModifier * internalLossModifier;
        const fSize = scoreSize * internalOversizeModifier * internalWindowModifier;

        let windingScore = 1.0;
        let windowScore = 1.0;
        let coreScore = 1.0;
        let wireScore = 1.0;
        let gapScore = 1.0;

        // 1. Winding Complexity
        let est_layers = 1;
        if (c.w_height > 0 && c.wire_d_pri_mm > 0) {
            let turnsPerLayer = Math.floor(c.w_height / c.wire_d_pri_mm);
            if (turnsPerLayer < 1) turnsPerLayer = 1;
            est_layers = Math.ceil(c.n1_calc / turnsPerLayer);
        }
        if (est_layers <= 2) windingScore = 1.0;
        else if (est_layers <= 4) windingScore = 0.90;
        else if (est_layers <= 6) windingScore = 0.75;
        else if (est_layers <= 8) windingScore = 0.50;
        else windingScore = 0.20;

        // 2. Window Utilization
        if (c.fillRatio <= 0.50) windowScore = 1.0;
        else if (c.fillRatio <= 0.70) windowScore = 0.90;
        else if (c.fillRatio <= 0.85) windowScore = 0.75;
        else if (c.fillRatio <= 0.95) windowScore = 0.50;
        else windowScore = 0.20;

        // 3. Wire Complexity
        if (c.isLitz) wireScore -= 0.15;
        if (c.wire_d_pri_mm < 0.15) wireScore -= 0.20;
        else if (c.wire_d_pri_mm > 1.5) wireScore -= 0.15;
        wireScore = Math.max(0.1, wireScore);

        // 4. Gap & Insulation Complexity
        if (c.required_gap_mm > 0) {
            if (c.gap_is_builtin) gapScore = 0.95;
            else gapScore = 0.75;

            if (c.required_gap_mm < 0.1 || c.required_gap_mm > 1.5) {
                gapScore -= 0.15;
            }
        }

        // 5. Core Assembly
        const shapeStr = (c.name || "").toUpperCase();
        if (shapeStr.includes("TOROID") || shapeStr.includes("RING") || c.customStructure === "toroid") {
            coreScore = 0.40;
        } else if (shapeStr.includes("PLANAR") || shapeStr.includes("EQ") || c.customStructure === "planar") {
            coreScore = 1.0;
        } else if (shapeStr.includes("RM") || shapeStr.includes("PQ") || shapeStr.includes("EP")) {
            coreScore = 0.85;
        } else {
            coreScore = 0.95;
        }

        // DFM (Design for Manufacturing)
        const fMfg = (0.30 * windingScore) +
            (0.25 * windowScore) +
            (0.20 * coreScore) +
            (0.15 * wireScore) +
            (0.10 * gapScore);

        // [0.01 - 100]
        let rawFuzzyScore = (
            (weights.cost * fCost) +
            (weights.size * fSize) +
            (weights.eff * fEff) +
            ((weights.mfg || 0) * fMfg)
        ) * 100 * freqScoreMult;
        c.fuzzyScore = Math.max(0.01, Math.min(100, rawFuzzyScore));
    });

    let finalCandidates = candidates.filter(c => !c.windowExceeded || c.isCustom);

    if (finalCandidates.length === 0) {
        finalCandidates = candidates;
    }

    finalCandidates.sort((a, b) => b.fuzzyScore - a.fuzzyScore);

    const KNOWN_STOCK_GUARANTEE = 30;
    const OVERALL_LIMIT = 30;

    const topOverall = finalCandidates.slice(0, OVERALL_LIMIT);
    const topKnownStock = finalCandidates
        .filter(c => !!c.distributor && c.distributor !== "Unknown Stock")
        .slice(0, KNOWN_STOCK_GUARANTEE);

    const merged = [...topOverall];
    const seen = new Set(merged.map(c => `${c.name}|${c.mfgName}`));
    topKnownStock.forEach(c => {
        const key = `${c.name}|${c.mfgName}`;
        if (!seen.has(key)) {
            seen.add(key);
            merged.push(c);
        }
    });

    merged.sort((a, b) => b.fuzzyScore - a.fuzzyScore);
    return merged;
}

// ================================================================
// EXPORTS AND UTILS REMAINING
// ================================================================

function interp1(xs, ys, xq, scaleToZero = false) {
    if (!xs || !ys || xs.length === 0 || xs.length !== ys.length) return null;
    if (xs.length === 1) return ys[0];
    const pts = xs.map((x, i) => [x, ys[i]]).sort((a, b) => a[0] - b[0]);
    if (xq <= pts[0][0]) {
        if (scaleToZero && pts[0][0] > 0) return pts[0][1] * (xq / pts[0][0]);
        return pts[0][1];
    }
    const lastIdx = pts.length - 1;
    if (xq >= pts[lastIdx][0]) {
        if (lastIdx > 0) {
            const x1 = pts[lastIdx - 1][0];
            const y1 = pts[lastIdx - 1][1];
            const x2 = pts[lastIdx][0];
            const y2 = pts[lastIdx][1];

            if (x2 !== x1) {
                const slope = (y2 - y1) / (x2 - x1);
                return Math.max(0, y2 + slope * (xq - x2));
            }
        }
        return pts[lastIdx][1];
    }
    for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        if (xq >= x0 && xq <= x1) {
            if (x1 === x0) return y0;
            const t = (xq - x0) / (x1 - x0);
            return y0 + t * (y1 - y0);
        }
    }
    return pts[pts.length - 1][1];
}

// tau calculation based on complex permeability data
function getDynamicRelaxationTau(matData, f_sw_hz) {
    if (!matData || !matData.permeability || !matData.permeability.complex) return 0;

    const complexPerm = matData.permeability.complex;
    if (!complexPerm.real || !complexPerm.imaginary) return 0;

    const freqs_real = complexPerm.real.map(d => d.frequency);
    const vals_real = complexPerm.real.map(d => d.value);

    const freqs_imag = complexPerm.imaginary.map(d => d.frequency);
    const vals_imag = complexPerm.imaginary.map(d => d.value);

    const mu_real = interp1(freqs_real, vals_real, f_sw_hz);
    const mu_imag = interp1(freqs_imag, vals_imag, f_sw_hz);

    if (mu_real && mu_imag && mu_real > 0) {
        return mu_imag / (2 * Math.PI * f_sw_hz * mu_real);
    }
    return 0;
}

function findClosestEntry(entries, targets) {
    let best = null;
    let bestScore = Infinity;
    for (const e of entries) {
        let score = 0;
        for (const key in targets) {
            let val = e[key];
            if (val === undefined || val === null) continue;
            if (Array.isArray(val)) continue;
            const denom = Math.max(Math.abs(targets[key]), 1);
            score += Math.abs(val - targets[key]) / denom;
        }
        if (score < bestScore) {
            bestScore = score;
            best = e;
        }
    }
    return best || entries[0];
}

const parseCurve = (data) => {
    if (!data) return null;
    if (typeof data === 'string') {
        try { return JSON.parse(data); } catch (e) { return null; }
    }
    return data;
};

function interpMatrixValue(entry, T_op, V_op) {
    if (!entry) return null;
    let sub = parseCurve(entry.values);
    if (!Array.isArray(sub)) return null;

    let tArr = parseCurve(entry.T);
    if (Array.isArray(tArr) && tArr.length > 0) {
        let tIdx = 0, bestT = Infinity;
        tArr.forEach((t, idx) => {
            const diff = Math.abs(t - T_op);
            if (diff < bestT) { bestT = diff; tIdx = idx; }
        });
        let tempT = parseCurve(sub[tIdx]);
        if (Array.isArray(tempT)) sub = tempT;
    }

    let vArr = parseCurve(entry.v);
    if (Array.isArray(vArr) && vArr.length > 0) {
        let vIdx = 0, bestV = Infinity;
        vArr.forEach((v, idx) => {
            if (V_op > 0 && v <= 0) return;
            const diff = Math.abs(v - V_op);
            if (diff < bestV) { bestV = diff; vIdx = idx; }
        });
        let tempV = parseCurve(sub[vIdx]);
        if (Array.isArray(tempV)) sub = tempV;
    }
    if (!Array.isArray(sub)) return null;
    return sub;
}

function extractConductionCurve(iRaw, valRaw, isMainSwitch) {
    let max_x = 0, max_y = 0;
    for (let k = 0; k < iRaw.length; k++) {
        let x = Math.abs(parseFloat(iRaw[k])) || 0;
        let y = Math.abs(parseFloat(valRaw[k])) || 0;
        if (x > max_x) max_x = x;
        if (y > max_y) max_y = y;
    }

    let actualI = iRaw;
    let actualV = valRaw;

    if (max_x < 40 && max_y > max_x * 2) {
        actualI = valRaw;
        actualV = iRaw;
    }

    let ptsMap = new Map();
    ptsMap.set(0, 0);

    for (let k = 0; k < actualI.length; k++) {
        let i = parseFloat(actualI[k]);
        let v = parseFloat(actualV[k]);
        if (isNaN(i) || isNaN(v)) continue;

        if (isMainSwitch) {
            if (i > 0) ptsMap.set(i, Math.abs(v));
        } else {
            let absI = Math.abs(i);
            let absV = Math.abs(v);

            if (absI > 0.01 && absV < 0.01) continue;

            if (!ptsMap.has(absI) || ptsMap.get(absI) < absV) {
                ptsMap.set(absI, absV);
            }
        }
    }

    let pts = Array.from(ptsMap.entries()).sort((a, b) => a[0] - b[0]);
    if (pts.length < 2) {
        let fallbackI = actualI.map(x => Math.abs(parseFloat(x) || 0)).sort((a, b) => a - b);
        let fallbackV = actualV.map(x => Math.abs(parseFloat(x) || 0)).sort((a, b) => a - b);
        return { iClean: fallbackI, vClean: fallbackV };
    }

    return { iClean: pts.map(p => p[0]), vClean: pts.map(p => p[1]) };
}

function extractEnergyCurve(iRaw, eRaw) {
    let ptsMap = new Map();
    ptsMap.set(0, 0);
    for (let k = 0; k < iRaw.length; k++) {
        let i = Math.abs(parseFloat(iRaw[k]));
        let e = Math.abs(parseFloat(eRaw[k]));
        if (isNaN(i) || isNaN(e)) continue;
        if (!ptsMap.has(i) || ptsMap.get(i) < e) {
            ptsMap.set(i, e);
        }
    }
    let pts = Array.from(ptsMap.entries()).sort((a, b) => a[0] - b[0]);
    return { iClean: pts.map(p => p[0]), eClean: pts.map(p => p[1]) };
}

function estimateConductionDrop(sw, T_op, I_op) {
    if (sw.isCustom) {
        return { type: "mosfet", r_ds_on: sw.r_ds_on || 0.01 };
    }
    const typeStr = (sw.type || "").toUpperCase();
    const nameStr = (sw.name || "").toUpperCase();
    const isDiode = typeStr.includes("DIODE") || nameStr.includes("DIODE");
    const isMosLike = typeStr.includes("MOSFET") || typeStr.includes("GAN") || typeStr.includes("SIC");

    let targetData = sw.switch;
    if (isDiode && sw.diode && sw.diode.channel && sw.diode.channel.length > 0) {
        targetData = sw.diode;
    } else if (!targetData || !targetData.channel || targetData.channel.length === 0) {
        if (sw.diode && sw.diode.channel && sw.diode.channel.length > 0) {
            targetData = sw.diode;
        } else {
            return null;
        }
    }

    if (!targetData || !targetData.channel || targetData.channel.length === 0) return null;
    const safe_I_op = Math.max(Math.abs(I_op), 0.01);

    if (isMosLike && !isDiode) {
        let rThArr = parseCurve(targetData.r_channel_th);
        if (Array.isArray(rThArr) && rThArr.length > 0) {
            const usable = rThArr.filter(e => e.graph_t_r || (Array.isArray(parseCurve(e.T)) && Array.isArray(parseCurve(e.values))));
            if (usable.length > 0) {
                const maxVg = Math.max(...usable.map(e => e.v_g ?? 0));
                const entry = findClosestEntry(usable.filter(e => (e.v_g ?? 0) === maxVg), { i_channel: safe_I_op });
                if (entry) {
                    let raw = null;
                    const curve = parseCurve(entry.graph_t_r);
                    if (curve && curve[0]?.length > 0) raw = interp1(curve[0], curve[1], T_op);
                    else {
                        let tArr = parseCurve(entry.T);
                        let vArr = parseCurve(entry.values);
                        if (Array.isArray(tArr) && Array.isArray(vArr)) raw = interp1(tArr, vArr, T_op);
                    }
                    if (raw !== null && raw > 0) {
                        if (entry.dataset_type === "t_factor" && entry.r_channel_nominal) return { type: "mosfet", r_ds_on: entry.r_channel_nominal * raw };
                        return { type: "mosfet", r_ds_on: raw };
                    }
                    if (entry.r_channel_nominal) return { type: "mosfet", r_ds_on: entry.r_channel_nominal };
                }
            }
        }

        let channelArr = parseCurve(targetData.channel);
        if (Array.isArray(channelArr) && channelArr.length > 0) {
            const matrixEntries = channelArr.filter(e => Array.isArray(parseCurve(e.i)) && Array.isArray(parseCurve(e.values)));
            if (matrixEntries.length > 0) {
                const maxVg = Math.max(...matrixEntries.map(e => e.v_g ?? 15));
                const entry = findClosestEntry(matrixEntries.filter(e => (e.v_g ?? 15) === maxVg), { t_j: T_op }) || matrixEntries[0];
                const vArrRaw = interpMatrixValue(entry, T_op, maxVg);
                if (vArrRaw) {
                    const { iClean, vClean } = extractConductionCurve(parseCurve(entry.i), vArrRaw, true);
                    const v_at_i = interp1(iClean, vClean, safe_I_op);
                    if (v_at_i !== null && v_at_i > 0) return { type: "mosfet", r_ds_on: v_at_i / safe_I_op };
                }
            } else {
                const legacy = channelArr.filter(e => e.graph_v_i);
                if (legacy.length > 0) {
                    const entry = findClosestEntry(legacy, { t_j: T_op, v_g: 15 });
                    const curve = parseCurve(entry.graph_v_i);
                    if (curve && curve[0]?.length > 1) {
                        const { iClean, vClean } = extractConductionCurve(curve[1], curve[0], true);
                        const v_at_i = interp1(iClean, vClean, safe_I_op);
                        if (v_at_i !== null && v_at_i > 0) return { type: "mosfet", r_ds_on: v_at_i / safe_I_op };
                    }
                }
            }
        }
        return null;
    } else {
        let channelArr = parseCurve(targetData.channel);
        if (Array.isArray(channelArr) && channelArr.length > 0) {
            const matrixEntries = channelArr.filter(e => Array.isArray(parseCurve(e.i)) && Array.isArray(parseCurve(e.values)));
            const isMainSwitch = !isDiode;

            if (matrixEntries.length > 0) {
                const maxVg = Math.max(...matrixEntries.map(e => e.v_g ?? 0));
                const entry = findClosestEntry(matrixEntries, { t_j: T_op }) || matrixEntries[0];
                const vArrRaw = interpMatrixValue(entry, T_op, maxVg);
                if (vArrRaw) {
                    const { iClean, vClean } = extractConductionCurve(parseCurve(entry.i), vArrRaw, isMainSwitch);
                    const v_drop = interp1(iClean, vClean, safe_I_op);
                    if (v_drop !== null && v_drop > 0) return { type: "diode", v_drop: v_drop };
                }
            } else {
                const legacy = channelArr.filter(e => e.graph_v_i);
                if (legacy.length > 0) {
                    const entry = findClosestEntry(legacy, { t_j: T_op });
                    const curve = parseCurve(entry.graph_v_i);
                    if (curve && curve[0]?.length > 1) {
                        const { iClean, vClean } = extractConductionCurve(curve[1], curve[0], isMainSwitch);
                        const v_drop = interp1(iClean, vClean, safe_I_op);
                        if (v_drop !== null && v_drop > 0) return { type: "diode", v_drop: v_drop };
                    }
                }
            }
        }
        return null;
    }
}

function estimateSwitchingEnergy(sw, V_op, I_op, T_op) {
    const typeStr = (sw.type || "").toUpperCase();
    const nameStr = (sw.name || "").toUpperCase();
    const isDiode = typeStr.includes("DIODE") || nameStr.includes("DIODE");

    let targetData = sw.switch;
    if (isDiode && sw.diode && (sw.diode.e_on?.length > 0 || sw.diode.e_off?.length > 0)) {
        targetData = sw.diode;
    } else if (!targetData || (!targetData.e_on?.length && !targetData.e_off?.length)) {
        if (sw.diode && (sw.diode.e_on?.length > 0 || sw.diode.e_off?.length > 0)) targetData = sw.diode;
    }

    if (!targetData) return { e_on_J: 0, e_off_J: 0, v_supply_on: V_op, v_supply_off: V_op };

    function pickEnergy(rawList) {
        let list = parseCurve(rawList);
        if (!Array.isArray(list) || list.length === 0) return { e_J: 0, v_supply: V_op };

        for (const entry of list) {
            let iArr = parseCurve(entry.i);
            let valArr = parseCurve(entry.values);

            if (Array.isArray(iArr) && Array.isArray(valArr)) {
                const eArrRaw = interpMatrixValue(entry, T_op, V_op);
                if (eArrRaw && eArrRaw.length === iArr.length) {
                    const { iClean, eClean } = extractEnergyCurve(iArr, eArrRaw);
                    const e_at_i = interp1(iClean, eClean, Math.abs(I_op), true);
                    if (e_at_i !== null) {
                        let vRef = V_op;
                        let vArr = parseCurve(entry.v);
                        if (Array.isArray(vArr) && vArr.length > 0) {
                            let bestDiff = Infinity;
                            vArr.forEach(v => {
                                if (V_op > 0 && v <= 0) return;
                                const d = Math.abs(v - V_op);
                                if (d < bestDiff) { bestDiff = d; vRef = v; }
                            });
                        }
                        return { e_J: Math.max(0, e_at_i), v_supply: Math.max(1, vRef) };
                    }
                }
            }

            if (entry.dataset_type === "graph_i_e" && entry.graph_i_e) {
                const curve = parseCurve(entry.graph_i_e);
                if (curve && curve[0]?.length > 0) {
                    const { iClean, eClean } = extractEnergyCurve(curve[0], curve[1]);
                    const e_at_i = interp1(iClean, eClean, Math.abs(I_op), true);
                    if (e_at_i !== null) return { e_J: Math.max(0, e_at_i), v_supply: entry.v_supply || V_op };
                }
            }
        }
        return { e_J: 0, v_supply: V_op };
    }

    const onRes = pickEnergy(targetData.e_on);
    const offRes = pickEnergy(targetData.e_off);

    if (onRes.e_J === 0 && offRes.e_J === 0 && sw.switching_times_reference) {
        const tr_val = sw.switching_times_reference.tr_ns ?? sw.switching_times_reference.t_r_ns;
        const tf_val = sw.switching_times_reference.tf_ns ?? sw.switching_times_reference.t_f_ns;

        const tr = parseFloat(tr_val) || 0;
        const tf = parseFloat(tf_val) || 0;
        const I_safe = Math.abs(I_op);

        if (tr > 0) {
            onRes.e_J = 0.5 * V_op * I_safe * (tr * 1e-9);
            onRes.v_supply = V_op;
        }
        if (tf > 0) {
            offRes.e_J = 0.5 * V_op * I_safe * (tf * 1e-9);
            offRes.v_supply = V_op;
        }
    }

    return { e_on_J: onRes.e_J, e_off_J: offRes.e_J, v_supply_on: onRes.v_supply, v_supply_off: offRes.v_supply };
}

async function optimizeSwitches(topology, V_op, I_peak, Irms, f_sw_hz, switchesData, T_op = 100, P_est = 100, smpsMode = "CCM", extraModeParams = {}) {
    let candidates = [];
    const V_MARGIN_MIN = 1.1;
    const f_sw_khz = f_sw_hz / 1000;

    let errorCount = 0;

    const CHUNK_SIZE = 250;
    for (let i = 0; i < switchesData.length; i += CHUNK_SIZE) {
        const chunk = switchesData.slice(i, i + CHUNK_SIZE);

        chunk.forEach(sw => {
            const isCustom = sw.isCustom === true;
            let voltageRatio = 1.0;

            if (!isCustom) {
                if (!sw.v_abs_max || sw.v_abs_max < V_op * V_MARGIN_MIN) return;
                voltageRatio = sw.v_abs_max / V_op;
                if (voltageRatio > 4.0) return;
            }

            let safe_i_max = sw.i_cont || sw.i_abs_max || 0;

            if (safe_i_max === 0 && !isCustom) {
                let max_i = 0;
                const checkMaxI = (data) => {
                    const arr = parseCurve(data);
                    if (Array.isArray(arr)) {
                        arr.forEach(entry => {
                            const iArr = parseCurve(entry.i);
                            if (Array.isArray(iArr)) {
                                iArr.forEach(val => {
                                    if (Math.abs(val) > max_i) max_i = Math.abs(val);
                                });
                            } else if (entry.graph_v_i) {
                                const c = parseCurve(entry.graph_v_i);
                                if (c && c[1]) c[1].forEach(val => {
                                    if (Math.abs(val) > max_i) max_i = Math.abs(val);
                                });
                            }
                        });
                    }
                };
                if (sw.switch) { checkMaxI(sw.switch.channel); checkMaxI(sw.switch.e_on); }
                if (sw.diode) { checkMaxI(sw.diode.channel); checkMaxI(sw.diode.e_on); }

                safe_i_max = max_i > 0 ? max_i : 9999;
            }

            if (!isCustom && safe_i_max < I_peak * 1.05) return;

            const housingStr = (sw.housing_type || "").toLowerCase();
            const commentStr = (sw.comment || "").toLowerCase();
            const isDualBlock = housingStr.includes("dual") || housingStr.includes("asymmetric") || housingStr.includes("half-bridge") || commentStr.includes("dual asymmetric");

            const singleSwitchTopologies = ["buck", "boost", "buckboost", "flyback", "forward", "sepic", "cuk", "zeta"];
            const currentTopo = (topology || "").toLowerCase();
            if (singleSwitchTopologies.includes(currentTopo) && isDualBlock) {
                return;
            }

            const typeUp = (sw.type || "").toUpperCase();

            let p_cond_W = 0, p_sw_W = 0;
            try {
                const safeIrms = Math.max(Irms, 0.01);
                const safeIpeak = Math.max(I_peak, 0.01);

                const cond = estimateConductionDrop(sw, T_op, safeIrms);
                if (!cond) return;

                if (cond.type === "mosfet") p_cond_W = Math.pow(safeIrms, 2) * cond.r_ds_on;
                else p_cond_W = cond.v_drop * safeIrms;

                const sw_e = estimateSwitchingEnergy(sw, V_op, safeIpeak, T_op);
                const onFactor = V_op / (sw_e.v_supply_on || V_op || 1);
                const offFactor = V_op / (sw_e.v_supply_off || V_op || 1);

                let e_on_multiplier = 1.0;
                let e_off_multiplier = 1.0;

                if (currentTopo === "llc") {
                    const llcModeUsed = extraModeParams?.llcMode || "at";
                    if (llcModeUsed === "above") {
                        e_on_multiplier = 0.1;
                        e_off_multiplier = 1.25;
                    } else if (llcModeUsed === "below") {
                        e_on_multiplier = 0.25;
                        e_off_multiplier = 1.0;
                    } else {
                        e_on_multiplier = 0.1;
                        e_off_multiplier = 1.0;
                    }
                } else if (currentTopo === "dab") {
                    const dabModulation = extraModeParams?.dabMode || "sps";
                    if (dabModulation === "sps") {
                        e_on_multiplier = 0.1;
                        e_off_multiplier = 1.0;
                    } else {
                        e_on_multiplier = 0.35;
                        e_off_multiplier = 1.0;
                    }
                }

                let qrr_loss_W = 0;
                const hardSwitchedTopologies = ["buck", "boost", "buckboost", "forward", "interleaved_boost"];

                if (smpsMode === "CCM" && hardSwitchedTopologies.includes(currentTopo)) {
                    let qrr_nC = 0;
                    if (sw.diode && sw.diode.qrr) qrr_nC = parseFloat(sw.diode.qrr);
                    else if (sw.reverse_recovery && sw.reverse_recovery.qrr_nc) qrr_nC = parseFloat(sw.reverse_recovery.qrr_nc);
                    else if (typeUp.includes("SIC") || typeUp.includes("GAN")) qrr_nC = 0;
                    else qrr_nC = Math.max(I_peak * 50, 150);

                    const qrr_C = qrr_nC * 1e-9;
                    qrr_loss_W = qrr_C * V_op * f_sw_hz;
                }

                p_sw_W = ((sw_e.e_on_J * onFactor * e_on_multiplier) + (sw_e.e_off_J * offFactor * e_off_multiplier)) * f_sw_hz + qrr_loss_W;

                if (sw.coss_pf > 0) {
                    const coss_loss_W = 0.5 * (sw.coss_pf * 1e-12) * Math.pow(V_op, 2) * f_sw_hz;
                    p_sw_W += coss_loss_W;
                }

            } catch (e) {
                if (e instanceof TypeError || e instanceof ReferenceError) {
                    throw e;
                }

                errorCount++;
                if (errorCount > 20) {
                    throw new Error(`Critical calculation error detected. Please check your circuit parameters. Detail: ${e.message}`);
                }
                console.warn(`[optimizeSwitches] Calculation skipped (Switch: ${sw.name || sw.type || 'Unknown'}): ${e.message}`);
                return;
            }

            const p_tot_W = p_cond_W + p_sw_W;
            if (!isCustom && p_tot_W > 75.0) return;

            let techPenalty = 1.0;
            if (typeUp.includes("SIC") || typeUp.includes("GAN")) {
                if (P_est < 300) techPenalty = 8.0;
                else if (P_est < 800) techPenalty = 2.0;
            } else if (typeUp.includes("IGBT")) {
                techPenalty = 1.0;
                if (f_sw_khz > 50) techPenalty *= 10.0;
                if (V_op < 300) techPenalty *= 5.0;
            } else {
                if (P_est > 2000) techPenalty = 4.0;
            }

            let currentPenalty = 1.0;
            if (!isCustom) {
                const currentRatio = safe_i_max / Math.max(I_peak, 1);
                if (currentRatio > 5.0) {
                    currentPenalty = Math.max(1, Math.pow(currentRatio / 5.0, 1.3));
                }
            }

            const overratingPenalty = Math.max(1, Math.pow(voltageRatio, 1.5)) * currentPenalty;
            const finalRankScore = p_tot_W * overratingPenalty * techPenalty;

            if (!isCustom && (isNaN(p_cond_W) || isNaN(p_sw_W) || isNaN(p_tot_W) || isNaN(finalRankScore))) return;

            candidates.push({
                name: sw.name || "-", manufacturer: sw.manufacturer || "Unknown", type: sw.type || "Unknown",
                housing: sw.housing_type || "-", v_max: sw.v_abs_max, i_max: safe_i_max, p_cond_W: p_cond_W,
                p_sw_W: p_sw_W, p_tot_W: p_tot_W, rankScore: finalRankScore, link: sw.datasheet_hyperlink || "#"
            });
        });

        await new Promise(resolve => setTimeout(resolve, 0));
    }

    candidates.sort((a, b) => a.rankScore - b.rankScore);
    return candidates.slice(0, 50);
}

// ================================================================
// PLANAR TRANSFORMER & PCB TRACK EXTENSION (NON-INTRUSIVE PATCH)
// ================================================================
function isPlanarCoreRecord(core, coreShapes) {
    if (!core) return false;
    if (core.isCustom) return true;

    const cName = (core.name || "").toUpperCase();
    const sName = (core.functionalDescription?.shape || "").toUpperCase();
    const combined = `${cName} ${sName}`;

    if ((core.functionalDescription?.type || "").toLowerCase() === "toroidal") return false;

    const planarRegex = /(\bELP\b|\bE-LP\b|\bPLT\b|\bEQ\b|\bILP\b|\/ILP\b|\/LP\b|\bRM\s*\d+\s*LP\b|\bLP\s*\d+|\bPLANAR\b)/i;
    if (planarRegex.test(combined)) return true;

    const erMatch = sName.match(/\bER\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/i) ||
        cName.match(/\bER\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/i);
    if (erMatch && parseFloat(erMatch[2]) < parseFloat(erMatch[3]) * 0.75) return true;

    const cleanShape = sName.replace(/[\s\-_]+/g, '');
    const shapeObj = findShapeInfo(cleanShape, sName, coreShapes);
    if (shapeObj) {
        const sub = String(shapeObj.familySubtype || "").toLowerCase();
        const fam = String(shapeObj.family || "").toUpperCase();
        if (sub === "lp" || ["PLANARER", "ELP", "EQ", "PLT", "LP"].includes(fam)) return true;
    }
    if (/\bE\s*(14\/3\.5\/5|18\/4\/10|22\/6\/16|32\/6\/20|38\/8\/25|43\/10\/28|58\/11\/38|64\/10\/50|102\/20\/38)\b/i.test(combined)) {
        return true;
    }
    return false;
}

function optimizePlanarWires(Irms, targetCMA, wiresData, f_sw_hz = 100000, T_op = 85, planarConfig = {}, isInductorOnly = false) {
    const candidates = [];
    if (!Number.isFinite(Irms) || Irms <= 0) return candidates;

    const safeCMA = (Number.isFinite(targetCMA) && targetCMA > 0) ? targetCMA : 450;
    const reqArea_mm2 = (Irms * safeCMA) / 1973.525;
    const rho = getCopperResistivity(T_op);
    const mu0 = 4 * Math.PI * 1e-7;
    const skinDepth_mm = f_sw_hz > 0 ? Math.sqrt(rho / (Math.PI * f_sw_hz * mu0)) * 1000 : 0.15;

    const getNomMm = (field) => {
        if (!field) return 0;
        const v = typeof field === 'number' ? field : (field.nominal ?? field.maximum ?? field.minimum ?? 0);
        return v > 0 && v < 0.2 ? v * 1000 : v;
    };

    if (Array.isArray(wiresData)) {
        wiresData.forEach(w => {
            const wType = String(w.type || "").toLowerCase();
            if (wType !== "planar" && wType !== "rectangular" && wType !== "foil") return;

            const width_mm = getNomMm(w.conductingWidth) || getNomMm(w.outerWidth);
            const height_mm = getNomMm(w.conductingHeight) || getNomMm(w.outerHeight);
            const area_mm2 = (w.conductingArea?.nominal ? w.conductingArea.nominal * 1e6 : 0) || (width_mm * height_mm);

            if (area_mm2 <= 0) return;

            const parallelLayers = Math.ceil(reqArea_mm2 / area_mm2);
            if (parallelLayers < 1 || parallelLayers > 16) return;

            const totArea_mm2 = area_mm2 * parallelLayers;
            const actualCMA = (totArea_mm2 * 1973.525) / Irms;
            const d_equiv_mm = 2 * Math.sqrt(area_mm2 / Math.PI);

            candidates.push({
                name: w.name || `${wType.toUpperCase()} ${width_mm.toFixed(2)}x${height_mm.toFixed(3)}mm`,
                standard: w.name || `${width_mm.toFixed(2)}×${(height_mm * 1000).toFixed(0)}µm`,
                type: "Planar",
                d_mm: `${width_mm.toFixed(2)}×${height_mm.toFixed(3)}` || d_equiv_mm.toFixed(3),
                strands: parallelLayers,
                parallelCables: parallelLayers,
                strandsPerCable: 1,
                totalStrands: parallelLayers,
                totalArea: totArea_mm2.toFixed(3),
                cma: Math.round(actualCMA),
                coating: wType === "foil" ? "Copper Foil (Planar)" : "PCB Planar Track (FR4)",
                skinDepth_mm: skinDepth_mm.toFixed(4),
                strandToSkinDepth: (height_mm / skinDepth_mm).toFixed(3),
                frequencyClass: (height_mm / skinDepth_mm) <= 1.5 ? "Low strand AC-loss tendency" : "Moderate strand AC-loss tendency",
                maxTempClass: 130,
                thermalConductivity: 0.35
            });
        });
    }

    [1, 2, 3, 4].forEach(oz => {
        const t_mm = oz * 0.035;
        const totalL = Math.max(2, parseInt(planarConfig?.pcbLayers) || 4);
        const maxLayers = isInductorOnly ? totalL : Math.max(1, Math.floor(totalL / 2));
        for (let pLayers = 1; pLayers <= Math.min(6, maxLayers); pLayers++) {
            const w_req_mm = reqArea_mm2 / (t_mm * pLayers);
            if (w_req_mm < 0.20 || w_req_mm > 22.0) continue;

            const w_round = Math.ceil(w_req_mm * 20) / 20;
            const totArea_mm2 = w_round * t_mm * pLayers;
            const actualCMA = (totArea_mm2 * 1973.525) / Irms;

            candidates.push({
                name: `PCB Track ${w_round.toFixed(2)}mm (${oz} oz Cu)`,
                standard: `PCB ${oz}oz (${(t_mm * 1000).toFixed(0)}µm) - W=${w_round.toFixed(2)}mm`,
                type: "Planar",
                d_mm: `${w_round.toFixed(2)}×${t_mm.toFixed(3)}`,
                strands: pLayers,
                parallelCables: pLayers,
                strandsPerCable: 1,
                totalStrands: pLayers,
                totalArea: totArea_mm2.toFixed(3),
                cma: Math.round(actualCMA),
                coating: `PCB Planar Track (${oz} oz FR4)`,
                skinDepth_mm: skinDepth_mm.toFixed(4),
                strandToSkinDepth: (t_mm / skinDepth_mm).toFixed(3),
                frequencyClass: (t_mm / skinDepth_mm) <= 1.5 ? "Low strand AC-loss tendency" : "Moderate strand AC-loss tendency",
                maxTempClass: 140,
                thermalConductivity: 0.40
            });
        }
    });

    candidates.sort((a, b) => {
        const errA = Math.abs(a.cma - safeCMA) / safeCMA;
        const errB = Math.abs(b.cma - safeCMA) / safeCMA;
        const skinPenA = parseFloat(a.strandToSkinDepth) > 2.0 ? 0.6 : 0;
        const skinPenB = parseFloat(b.strandToSkinDepth) > 2.0 ? 0.6 : 0;
        return (errA + skinPenA) - (errB + skinPenB);
    });

    return candidates.slice(0, 6);
}

exports.runSmpsOptimization = onCall({
    cors: true,
    region: "us-central1",
    timeoutSeconds: 60,
    memory: "1GiB"
}, async (request) => {
    const data = request.data;
    const {
        optMode, f_sw_khz, T_op,
        hasVeOpt, veOpt,
        hasWmax, wmax, L_H, deltaIL,
        volt_sec,
        trafoGapReq, coilGapReq,
        isFlyback, isCoilOnly, isTransformerWithCoil,
        pri_Irms, sec_Irms, coilWire_Irms,
        CMA_target, maxStrandD,
        staticDbsPayload,
        selectedManufacturer,
        hasBias, biasWire_Irms,
        isLinearTrafo,
        vin_nom, vout,
        calculateSwitches,
        sw_Irms, sw_Vmax, sw_Ipeak, turnsRatio,
        topology, smpsMode, D_switch, extraModeParams
    } = data;

    try {
        const dbData = { ...staticDbData };

        const isPlanarRequest = data.isPlanar === true;

        if (isPlanarRequest && Array.isArray(dbData.cores)) {
            const planarFiltered = dbData.cores.filter(c => isPlanarCoreRecord(c, dbData.coreShapes));
            if (planarFiltered.length > 0) {
                dbData.cores = planarFiltered.map(c => ({
                    ...c,
                    customStructure: "planar"
                }));
            }
        }
        let active_CMA = CMA_target;

        const prepareCustomDb = (baseDb, customC) => {
            if (!customC) return baseDb;
            const newDb = { ...baseDb, cores: [customC], coreShapes: [...(baseDb.coreShapes || [])] };
            customC.isCustom = true;
            const hasUserDims = Boolean(customC.customDimensions && customC.customDimensions.A > 0);
            let dims = hasUserDims
                ? { ...customC.customDimensions }
                : { A: 30, B: 15, C: 15, D: 10, E: 22, F: 10 };
            const struct = (customC.customStructure || "ferrite").toLowerCase();
            if (struct !== "toroid" && struct !== "powder" && dims.D > dims.E && dims.E > 0) {
                let temp = dims.D; dims.D = dims.E; dims.E = temp;
            }
            const shapeFamily = (struct === "toroid" || struct === "powder") ? "T" : (struct === "planar" ? "ELP" : "E");
            const customShapeEntry = {
                name: customC.name.replace(/ gapped/i, "").trim().toUpperCase(),
                family: shapeFamily,
                dimensions: {
                    A: { nominal: dims.A }, B: { nominal: dims.B }, C: { nominal: dims.C },
                    D: { nominal: dims.D }, E: { nominal: dims.E }, F: { nominal: dims.F }
                }
            };
            if (hasUserDims) newDb.coreShapes.unshift(customShapeEntry);
            else newDb.coreShapes.push(customShapeEntry);
            customC.functionalDescription = customC.functionalDescription || {};
            customC.functionalDescription.shape = customC.name.replace(/ gapped/i, "").trim();
            if (customC.customGap > 0) {
                customC.functionalDescription.gapping = [{
                    type: "spacer", value: customC.customGap, alValue: customC.AL
                }];
            }
            return newDb;
        };
        if (data.customSwitch) {
            data.customSwitch.isCustom = true;
            dbData.switches = [data.customSwitch];
        }

        let result = { trafoCores: [], coilCores: [], priWires: [], secWires: [], coilWires: [], biasWires: [], switches: [] };

        const f_sw = f_sw_khz * 1000;
        const v_in = parseFloat(vin_nom) || 24;

        if (calculateSwitches !== false && dbData.switches && dbData.switches.length > 0) {
            let availableSwitches = dbData.switches;
            if (selectedManufacturer && selectedManufacturer.trim() !== "" && selectedManufacturer.toLowerCase() !== "all") {
                const targetMfg = selectedManufacturer.toLowerCase().trim();
                const mfgFiltered = availableSwitches.filter(sw => {
                    const mfgName = (sw.manufacturer || "").toLowerCase();
                    const swName = (sw.name || "").toLowerCase();
                    return mfgName.includes(targetMfg) || swName.includes(targetMfg);
                });
                if (mfgFiltered.length > 0) availableSwitches = mfgFiltered;
            }

            let v_switch_max = sw_Vmax || v_in;
            let actual_sw_Irms = sw_Irms || pri_Irms || coilWire_Irms || 1;
            let i_peak = (sw_Ipeak > 0) ? sw_Ipeak : actual_sw_Irms * Math.SQRT2;
            let P_est = v_in * actual_sw_Irms;
            if (isNaN(P_est) || P_est <= 0) P_est = 150;

            result.switches = await optimizeSwitches(topology, v_switch_max, i_peak, actual_sw_Irms, f_sw, availableSwitches, T_op, P_est, smpsMode, extraModeParams);
        } else {
            result.switches = [];
        }

        const trafoCustomObj = data.customTrafoCore || data.customCore;
        const coilCustomObj = data.customCoilCore || (isFlyback ? data.customTrafoCore : null) || data.customCore;
        const trafo_CMA = (trafoCustomObj && trafoCustomObj.customCMA > 0) ? trafoCustomObj.customCMA : active_CMA;
        const coil_CMA = (coilCustomObj && coilCustomObj.customCMA > 0) ? coilCustomObj.customCMA : active_CMA;

        const planarCfgArg = isPlanarRequest ? (data.planarConfig || {}) : null;

        if (hasVeOpt) {
            const trafoType = isLinearTrafo ? "linear_trafo" : "trafo";
            const trafoDb = prepareCustomDb(dbData, data.customTrafoCore || data.customCore);

            result.trafoCores = await optimizeCores(
                veOpt, optMode, "volume", L_H, f_sw, T_op, 0, volt_sec,
                trafoGapReq, trafoType, trafoDb, staticDbsPayload,
                pri_Irms, turnsRatio, topology, smpsMode, D_switch, extraModeParams,
                planarCfgArg, sec_Irms
            );

            result.priWires = optimizeWires(pri_Irms, trafo_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
            result.secWires = optimizeWires(sec_Irms, trafo_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
        }

        if (hasWmax) {
            const cType = isFlyback ? "flyback" : "coil";
            const effective_Irms = isFlyback ? pri_Irms : coilWire_Irms;
            const coilDb = prepareCustomDb(dbData, data.customCoilCore || (isFlyback ? data.customTrafoCore : null) || data.customCore);

            result.coilCores = await optimizeCores(
                wmax * 1e-6, optMode, "energy", L_H, f_sw, T_op, deltaIL, volt_sec,
                isFlyback ? trafoGapReq : coilGapReq, cType, coilDb, staticDbsPayload,
                effective_Irms, turnsRatio, topology, smpsMode, D_switch, extraModeParams,
                planarCfgArg, isFlyback ? sec_Irms : 0
            );

            if (isFlyback) {
                result.priWires = optimizeWires(pri_Irms, coil_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
                result.secWires = optimizeWires(sec_Irms, coil_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
                if (hasBias && biasWire_Irms > 0) result.biasWires = optimizeWires(biasWire_Irms, active_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
            } else {
                result.coilWires = optimizeWires(coilWire_Irms, coil_CMA, dbData.wires, f_sw, T_op, dbData.insulationMaterials);
            }
        }

        if (isPlanarRequest) {
            if (hasVeOpt || isFlyback) {
                result.priWires = optimizePlanarWires(pri_Irms, (isFlyback ? coil_CMA : trafo_CMA), dbData.wires, f_sw, T_op, data.planarConfig);
                result.secWires = optimizePlanarWires(sec_Irms, (isFlyback ? coil_CMA : trafo_CMA), dbData.wires, f_sw, T_op, data.planarConfig);
            }
            if (hasWmax && !isFlyback) {
                result.coilWires = optimizePlanarWires(coilWire_Irms, coil_CMA, dbData.wires, f_sw, T_op, data.planarConfig, true);
            }
        }
        return sanitizeForJSON(result);

    } catch (error) {
        console.error("Server Optimization Error:", error);
        throw new HttpsError('internal', 'An error occurred during optimization: ' + error.message);
    }
});