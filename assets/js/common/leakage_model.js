// ================================================================
// Leakage Inductance Model (single source of truth)
// SPDX-License-Identifier: AGPL-3.0-only
// Every module that needs a leakage inductance (Llk) estimate reads it
// from here: advanced_optimizer.js, bench_lab.js and the Falstad/CircuitJS
// topology pages. Load this file BEFORE them.
//
// Llk is handled per topology class:
//   clamp      flyback, weinberg, single (forward): Llk energy is dissipated in a clamp/snubber
//   recovered  two-transistor, half-bridge, full-bridge: Llk energy returns to the DC bus
//   resonant   llc, dab, sab: Llk is part of the resonant/series inductance, not a loss
//   none       inductor-only topologies (buck, boost, ...): no Llk at all
// ================================================================
(function () {
    "use strict";

    // Assumed Llk / primary magnetizing inductance when the user does not enter Llk.
    // A fixed percentage is only a fallback: Llk depends on winding geometry, not on core
    // permeability, so a measured value (LCR meter, secondary shorted) always beats these.
    //
    // Gapped / coupled-inductor types (flyback, weinberg): 3%.
    //   Rule of thumb 3-5% of Lm (Monolithic Power Systems; Wurth Elektronik flyback seminar),
    //   "as much as 5%" (EDN, Recover the leakage energy of a flyback transformer),
    //   1-3% for a 10 W design (Cadence, Magnetics First). 3% sits inside the overlap.
    // Ungapped forward / bridge / resonant transformers: 0.5%.
    //   Often ~0.1% of Lm for ungapped cores (Ridley Engineering, Leakage Inductance
    //   Considerations for Custom Transformers), 0.1-0.5% for planar (Payton Group),
    //   design goal below 1% (Ridley, cited in a DiVA thesis). 0.5% is a conservative pick.
    // Ridley also calls the generic "1% of Lm" rule a myth, hence the user override.
    var RATIO_COUPLED = 0.03;
    var RATIO_XFMR = 0.005;

    // Assumed Vclamp / Vreflected. Typical RCD design puts the clamp overshoot at half the
    // reflected voltage, so the clamp dissipates 3x the leakage energy (Analog Devices,
    // Flyback Snubber Design). Vclamp = 1.5 x Vreflected gives exactly that factor of 3.
    var CLAMP_RATIO = 1.5;

    // Order matters: longer / more specific names first ("llc-half" before "half-bridge").
    var FAMILY_NAMES = ["llc-half", "llc-full", "two-transistor", "half-bridge", "full-bridge",
        "buck-boost", "2-phase-boost", "flyback", "weinberg", "sepic", "zeta", "single",
        "boost", "buck", "cuk", "pfc", "dab", "sab", "planar"];

    function familyFromPath(path) {
        var p = String(path || "").toLowerCase();
        for (var i = 0; i < FAMILY_NAMES.length; i++) {
            if (p.indexOf(FAMILY_NAMES[i]) >= 0) return FAMILY_NAMES[i];
        }
        return "generic";
    }

    function isResonant(fam) {
        return fam === "llc-half" || fam === "llc-full" || fam === "dab" || fam === "sab";
    }

    function classOf(fam) {
        if (fam === "flyback" || fam === "weinberg" || fam === "single") return "clamp";
        if (fam === "two-transistor" || fam === "half-bridge" || fam === "full-bridge" || fam === "planar") return "recovered";
        if (isResonant(fam)) return "resonant";
        return "none";
    }

    // Llk / Lpri ratio for the family. 0 for inductor-only topologies.
    function ratioOf(fam) {
        if (classOf(fam) === "none") return 0;
        return (fam === "flyback" || fam === "weinberg") ? RATIO_COUPLED : RATIO_XFMR;
    }

    // Estimated Llk for a primary inductance given in uH.
    function estimateUH(fam, LpriUH) {
        var ratio = ratioOf(fam);
        var L = parseFloat(LpriUH);
        return {
            cls: classOf(fam),
            ratio: ratio,
            LlkUH: (ratio > 0 && L > 0) ? ratio * L : 0
        };
    }

    // Primary-side peak current. Flyback/weinberg pages already report the primary peak;
    // on forward/bridge pages the value is the output choke current, so it is referred to the
    // primary with the turns ratio n = Np/Ns.
    function primaryPeak(fam, Ipk, n) {
        if (!(Ipk > 0)) return 0;
        if (fam === "flyback" || fam === "weinberg") return Ipk;
        return Ipk / Math.max(n, 0.05);
    }

    // Voltage the clamp works against (reflected voltage; reset voltage on a single-switch forward).
    // p = { vin, vout, vf, n, Vr } with Vr optional (weinberg reflected voltage when the page knows it).
    function clampRefVoltage(fam, p) {
        if (fam === "single") return p.vin;
        if (fam === "weinberg" && p.Vr > 0) return p.Vr;
        return p.n * (p.vout + (p.vf || 0));
    }

    // RCD clamp design, one model for every module.
    //   Vclamp  = ratio x Vref                          (ratio defaults to CLAMP_RATIO)
    //   E_leak  = 0.5 Llk Ipk^2                         energy stored in the leakage inductance
    //   E_clamp = E_leak x Vclamp / (Vclamp - Vref)     energy dissipated in the clamp per cycle
    //   P       = E_clamp x f ;  R = Vclamp^2 / P
    // p = { LlkH, Ipk, fHz, Vref, ratio }. Returns null when an input is unknown.
    function clampDesign(p) {
        var ratio = p.ratio > 1 ? p.ratio : CLAMP_RATIO;
        if (!(p.LlkH > 0) || !(p.Ipk > 0) || !(p.fHz > 0) || !(p.Vref > 0)) return null;
        var Vclamp = ratio * p.Vref;
        var factor = Vclamp / (Vclamp - p.Vref);
        var E_leak = 0.5 * p.LlkH * p.Ipk * p.Ipk;
        var E_clamp = E_leak * factor;
        var P = E_clamp * p.fHz;
        return { ratio: ratio, Vref: p.Vref, Vclamp: Vclamp, factor: factor,
                 E_leak_J: E_leak, E_clamp_J: E_clamp, P_W: P, R_ohm: Vclamp * Vclamp / P };
    }

    // Value for the Falstad / CircuitJS topology files (replaces "leakage_fraction = 0.025").
    function falstadFraction(fam) {
        return ratioOf(fam);
    }

    // Ratio as a percentage string, e.g. "3" or "0,5" (decimal comma unless lang is en).
    function percentText(fam, lang) {
        var s = String(+(ratioOf(fam) * 100).toFixed(2));
        return lang === "en" ? s : s.replace(".", ",");
    }

    window.LeakageModel = Object.freeze({
        RATIO_COUPLED: RATIO_COUPLED,
        RATIO_XFMR: RATIO_XFMR,
        CLAMP_RATIO: CLAMP_RATIO,
        familyFromPath: familyFromPath,
        isResonant: isResonant,
        classOf: classOf,
        ratioOf: ratioOf,
        estimateUH: estimateUH,
        falstadFraction: falstadFraction,
        primaryPeak: primaryPeak,
        clampRefVoltage: clampRefVoltage,
        clampDesign: clampDesign,
        percentText: percentText
    });
})();
