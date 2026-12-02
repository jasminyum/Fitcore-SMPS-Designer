/* Bench envelope and loss correlation.
   SPDX-License-Identifier: AGPL-3.0-only
   Reads the topology page after Calculate.
   This is an engineering correlation tool: it compares the model with the
   measurements the user enters. It is not an independent hardware validation.

   Leakage inductance (Llk): topology classes, default ratios and the clamp ratio all come
   from leakage_model.js (window.LeakageModel). Load that file before this one. */
(function () {
    // Llk default ratios and the clamp ratio are defined once in leakage_model.js.
    var LM = window.LeakageModel;
    if (!LM) { console.error("LeakageModel (leakage_model.js) is not loaded before bench_lab.js."); return; }
    var CLAMP_RATIO = LM.CLAMP_RATIO;
    var DEFAULT_ACC = 1;         // meter uncertainty, percent
    // Model uncertainty, percent of the measured loss. This is an engineering assumption for the
    // typical spread of the loss model (Rds(on), Coss, iGSE, ESR and datasheet tolerances), not a
    // validated tolerance. It is a user field; this is only its default.
    var DEFAULT_MODEL_UNC = 5;
    var MIN_BAND_W = 0.25;       // acceptance band never narrower than this, in watts
    var COVERAGE_K = 2;          // coverage factor of the Pin / efficiency consistency check (about 95 %)

    var STR = {
        tr: {
            title: "Tezgah zarfı",
            lossTitle: "Detaylı kayıp analizi",
            corrNote: "Bu bölüm bağımsız bir donanım doğrulaması değildir. Model sonuçlarını girdiğiniz ölçümlerle karşılaştıran bir mühendislik korelasyonudur.",
            colLoad: "Büyüklük",
            noLoad: "Yüksüz",
            ten: "%10 yük",
            full: "Tam yük",
            diag: "Eşik aşılırsa olası neden",
            vds: "Vds tepe",
            diode: "Diyot ters toparlanma (Irr / trr)",
            ipri: "Primer / bobin tepe akımı",
            ripple: "Çıkış dalgalanması (pk-pk)",
            vdsDiag: "Üstündeyse sarım ters veya snubber yok.",
            diodeDiag: "CCM'de bundan uzunsa diyot yavaş.",
            ipriDiag: "Üstündeyse nüve doyuyor.",
            rippleDiag: "Üstündeyse kondansatör yetmiyor.",
            diodeV: "Diyot ters gerilimi",
            diodeVDiag: "Üstündeyse sekonder halkalanma veya dönüş oranı hatası.",
            naRec: "Irr / trr girilmedi (Schottky/SiC diyotta PN toparlanması yoktur).",
            naCap: "Çıkış kondansatörü değeri okunamadı.",
            naRes: "Rezonanslı topolojilerde dalgalanma bu modelde hesaplanmaz.",
            naEst: "Tahmini: ripple akımı sayfadan okunamadı.",
            needCalc: "Önce hesaplayın. Zarf, sonuç tablosundaki L, C ve N ile dolar.",
            measVout: "Ölçülen Vout (V)",
            measIout: "Ölçülen Iout (A)",
            measEta: "Ölçülen verim (%)",
            measPin: "Ölçülen Pin (W, isteğe bağlı)",
            meterAcc: "Cihaz belirsizliği (%)",
            tCase: "Kutu sıcaklığı (°C, isteğe bağlı)",
            tAmb: "Ortam (°C)",
            llkIn: "Llk (µH, primere indirgenmiş)",
            clampIn: "Kelepçe / yansıyan gerilim oranı",
            compare: "Test et",
            needInput: "Verim (%) ya da Pin (W) girin.",
            pinLow: "Pin, Pout'tan büyük olmalı.",
            termCore: "Nüve (iGSE)",
            termCopper: "Bakır",
            termSw: "Anahtar (iletim + anahtarlama)",
            termDiode: "Diyot",
            termSnub: "Snubber / kelepçe (kaçak)",
            termOther: "ESR ve IC",
            model: "Model kaybı",
            measured: "Ölçülen kayıp",
            gap: "Fark (ölçülen − model)",
            tolBand: "Kabul bandı (ölçüm belirsizliği + model)",
            etaUsed: "Verim (kullanılan)",
            poutUsed: "Pout (ölçülen çalışma noktası)",
            closes: "Kayıp kabul bandı içinde uyuyor.",
            noCloseAssumed: "Llk ve kelepçe varsayım. Kapanış kesin değil.",
            tempHot: "Kutu sıcak.",
            tempMismatch: "Sıcaklık kayıpla uyuşmuyor.",
            rcdNote: "RCD: Vkelepçe/(Vkelepçe−Vyansıyan).",
            noReal: "Gerçek verim modu kapalı.",
            coreMissing: "Nüve kaybı yok.",
            suspectCore: "Olası kaynak: nüve.",
            suspectSnub: "Olası kaynak: snubber / kelepçe.",
            suspectLlk: "Olası kaynak: Llk bilinmiyor, snubber kaybı modelde eksik olabilir.",
            suspectRing: "Olası kaynak: Llk kaynaklı sekonder halka ve sönümleme.",
            suspectCu: "Olası kaynak: bakır.",
            suspectSw: "Olası kaynak: anahtar.",
            suspectDiode: "Olası kaynak: diyot.",
            over: "Model ölçülenden büyük.",
            cool: "Kutu serin, model yüksek.",
            tempLine: "Kutu-ortam farkı",
            heatLine: "ΔT/Rth ile kayıp tahmini",
            rthNote: "Rth, kutu-ortam sınırını temsil etmeli.",
            opPoint: "Ölçülen çalışma noktası nominalden %{0} farklı. Model nominal noktada hesaplı.",
            llkEntered: "Llk (girildi)",
            llkEst: "Llk (varsayım: primer L'nin %{0}'i)",
            llkUnknown: "Llk bilinmiyor. Llk girin ya da gelişmiş seçimde trafo seçin.",
            llkRecovered: "Llk enerjisi DC baraya döner. Kayıp kalemi değil.",
            llkResonant: "Llk rezonans/seri endüktansın parçasıdır. Kayıp kalemi değil.",
            hint: "Kesin hüküm değil, sezgisel teşhis.",
            vdsClamp: "Vds tepe (kelepçe ile sınırlı)",
            vdsClampDiag: "Üstündeyse kelepçe yetersiz, Llk varsayımdan büyük ya da sarım ters.",
            vdsUndamped: "Vds tepe (kelepçesiz, teorik)",
            vdsUndampedDiag: "Kelepçe yokken Llk–Coss rezonans tepesi. Gerçek tepe kelepçeyle sınırlanır.",
            vdsLlkUnknown: "Llk bilinmiyor: kaçak endüktans sıçraması dahil değil, gerçek tepe daha yüksek olabilir.",
            modelUnc: "Model belirsizliği (%)",
            modelUncNote: "Varsayılan %5 ölçülmüş bir değer değildir. Kayıp modelinin tipik sapması için mühendislik varsayımıdır; kendi kalibrasyonunuza göre değiştirin.",
            tolDetail: "Bant = √(ölçüm belirsizliği² + (%{0} × ölçülen kayıp)²), en az 0,25 W. Model payı bir varsayımdır, doğrulanmış tolerans değildir.",
            etaInconsistent: "Pin'den hesaplanan verim %{0}, girilen verim %{1}. Fark {2} puan, ölçüm belirsizliği (k=2) ±{3} puan. Ölçümler tutarsız. Kayıp Pin'den hesaplandı.",
            stCorrelated: "Korelasyon var.",
            stConditional: "Koşullu.",
            stIncomplete: "Eksik veri.",
            stMismatch: "Uyumsuz.",
            termSR: "Senkron doğrultucu (SR MOSFET)",
            diodeVSR: "SR MOSFET Vds (kapalı durum)",
            suspectSR: "Olası kaynak: SR MOSFET.",
            incBand: "Kayıp kabul bandında ama model eksik: Llk bilinmediği için snubber / kelepçe kaybı hesaba katılmadı. Bu eşleşme doğrulama sayılmaz.",
            incNoData: "Modelde kayıp verisi yok. Karşılaştırma yapılamaz.",
            condMeas: "Pin ve verim ölçümleri birbirini tutmuyor, eşleşme koşullu.",
            watts: "W"
        },
        en: {
            title: "Bench envelope",
            lossTitle: "Detailed loss analysis",
            corrNote: "This section is not an independent hardware validation. It is an engineering correlation between the model and the measurements you enter.",
            colLoad: "Quantity",
            noLoad: "No load",
            ten: "10% load",
            full: "Full load",
            diag: "Likely cause if exceeded",
            vds: "Vds peak",
            diode: "Diode reverse recovery (Irr / trr)",
            ipri: "Primary / choke peak current",
            ripple: "Output ripple (pk-pk)",
            vdsDiag: "Above this: winding reversed or no snubber.",
            diodeDiag: "Longer than this in CCM: slow diode.",
            ipriDiag: "Above this: core is saturating.",
            rippleDiag: "Above this: capacitor is too small.",
            diodeV: "Diode reverse voltage",
            diodeVDiag: "Above this: secondary ringing or wrong turns ratio.",
            naRec: "Irr / trr not entered (Schottky/SiC diodes have no PN recovery).",
            naCap: "Output capacitance not available.",
            naRes: "Ripple is not modeled for resonant topologies.",
            naEst: "Estimate: ripple current not available from the page.",
            needCalc: "Run Calculate first. The envelope fills from L, C and N in the results table.",
            measVout: "Measured Vout (V)",
            measIout: "Measured Iout (A)",
            measEta: "Measured efficiency (%)",
            measPin: "Measured Pin (W, optional)",
            meterAcc: "Meter uncertainty (%)",
            tCase: "Case temperature (°C, optional)",
            tAmb: "Ambient (°C)",
            llkIn: "Llk (µH, referred to primary)",
            clampIn: "Clamp / reflected voltage ratio",
            compare: "Test",
            needInput: "Enter efficiency (%) or Pin (W).",
            pinLow: "Pin must be greater than Pout.",
            termCore: "Core (iGSE)",
            termCopper: "Copper",
            termSw: "Switch (conduction + switching)",
            termDiode: "Diode",
            termSnub: "Snubber / clamp (leakage)",
            termOther: "ESR and IC",
            model: "Model loss",
            measured: "Measured loss",
            gap: "Gap (measured − model)",
            tolBand: "Acceptance band (measurement uncertainty + model)",
            etaUsed: "Efficiency (used)",
            poutUsed: "Pout (measured operating point)",
            closes: "Loss matches within the acceptance band.",
            noCloseAssumed: "Llk and clamp are assumed. Closure is not certain.",
            tempHot: "Case is hot.",
            tempMismatch: "Temperature does not match the loss.",
            rcdNote: "RCD: Vclamp/(Vclamp−Vreflected).",
            noReal: "Real efficiency mode is off.",
            coreMissing: "No core loss.",
            suspectCore: "Likely source: core.",
            suspectSnub: "Likely source: snubber / clamp.",
            suspectLlk: "Likely source: Llk is unknown, snubber loss may be missing from the model.",
            suspectRing: "Likely source: Llk-driven secondary ringing and damping.",
            suspectCu: "Likely source: copper.",
            suspectSw: "Likely source: switch.",
            suspectDiode: "Likely source: diode.",
            over: "Model is higher than measured.",
            cool: "Case is cool, model is high.",
            tempLine: "Case-to-ambient rise",
            heatLine: "Loss estimate from ΔT/Rth",
            rthNote: "Rth must represent the case-to-ambient boundary.",
            opPoint: "Measured operating point differs from nominal by {0}%. The model is computed at nominal.",
            llkEntered: "Llk (entered)",
            llkEst: "Llk (assumed: {0}% of primary L)",
            llkUnknown: "Llk is unknown. Enter Llk or select a transformer in advanced mode.",
            llkRecovered: "Llk energy returns to the DC bus. Not a loss item.",
            llkResonant: "Llk is part of the resonant/series inductance. Not a loss item.",
            hint: "Heuristic diagnosis, not a verdict.",
            vdsClamp: "Vds peak (limited by clamp)",
            vdsClampDiag: "Above this: clamp is too weak, Llk is larger than assumed, or winding is reversed.",
            vdsUndamped: "Vds peak (no clamp, theoretical)",
            vdsUndampedDiag: "Llk–Coss resonant peak without a clamp. The real peak is limited by the clamp.",
            vdsLlkUnknown: "Llk is unknown: the leakage spike is not included, the real peak may be higher.",
            modelUnc: "Model uncertainty (%)",
            modelUncNote: "The default 5% is not a measured value. It is an engineering assumption for the typical spread of the loss model; change it to match your own calibration.",
            tolDetail: "Band = √(measurement uncertainty² + ({0}% × measured loss)²), at least 0.25 W. The model share is an assumption, not a validated tolerance.",
            etaInconsistent: "Efficiency from Pin is {0}%, entered efficiency is {1}%. Difference {2} points, measurement uncertainty (k=2) ±{3} points. The measurements are inconsistent. Loss was computed from Pin.",
            stCorrelated: "Correlated.",
            stConditional: "Conditional.",
            stIncomplete: "Incomplete.",
            stMismatch: "Mismatch.",
            termSR: "Synchronous rectifier (SR MOSFET)",
            diodeVSR: "SR MOSFET Vds (off state)",
            suspectSR: "Likely source: SR MOSFET.",
            incBand: "Loss is inside the acceptance band but the model is incomplete: Llk is unknown, so snubber / clamp loss is not counted. This match is not a validation.",
            incNoData: "The model has no loss data. No comparison is possible.",
            condMeas: "Pin and efficiency measurements disagree, the match is conditional.",
            watts: "W"
        },
        de: {
            title: "Labor-Hüllkurve",
            lossTitle: "Detaillierte Verlustanalyse",
            corrNote: "Dieser Abschnitt ist keine unabhängige Hardware-Validierung. Er ist eine technische Korrelation zwischen Modell und den eingegebenen Messwerten.",
            colLoad: "Größe",
            noLoad: "Leerlauf",
            ten: "10 % Last",
            full: "Vollast",
            diag: "Mögliche Ursache bei Überschreitung",
            vds: "Vds-Spitze",
            diode: "Dioden-Sperrerholung (Irr / trr)",
            ipri: "Primär- / Drosselspitzenstrom",
            ripple: "Ausgangswelligkeit (pk-pk)",
            vdsDiag: "Darüber: Wickelsinn falsch oder kein Snubber.",
            diodeDiag: "Im CCM länger: Diode zu langsam.",
            ipriDiag: "Darüber: Kern sättigt.",
            rippleDiag: "Darüber: Kondensator zu klein.",
            diodeV: "Diodensperrspannung",
            diodeVDiag: "Darüber: Sekundär-Klingeln oder falsches Übersetzungsverhältnis.",
            naRec: "Irr / trr nicht eingegeben (Schottky/SiC-Dioden haben keine PN-Erholung).",
            naCap: "Ausgangskapazität nicht verfügbar.",
            naRes: "Welligkeit wird für Resonanztopologien nicht modelliert.",
            naEst: "Schätzwert: Stromwelligkeit nicht von der Seite verfügbar.",
            needCalc: "Zuerst berechnen. Die Hülle füllt sich aus L, C und N der Ergebnistabelle.",
            measVout: "Gemessene Vout (V)",
            measIout: "Gemessener Iout (A)",
            measEta: "Gemessener Wirkungsgrad (%)",
            measPin: "Gemessene Pin (W, optional)",
            meterAcc: "Messunsicherheit (%)",
            tCase: "Gehäusetemperatur (°C, optional)",
            tAmb: "Umgebung (°C)",
            llkIn: "Llk (µH, auf Primär bezogen)",
            clampIn: "Verhältnis Klemm- / Spiegelspannung",
            compare: "Testen",
            needInput: "Wirkungsgrad (%) oder Pin (W) eingeben.",
            pinLow: "Pin muss größer als Pout sein.",
            termCore: "Kern (iGSE)",
            termCopper: "Kupfer",
            termSw: "Schalter (Leitung + Schalten)",
            termDiode: "Diode",
            termSnub: "Snubber / Klemmung (Streuung)",
            termOther: "ESR und IC",
            model: "Modellverlust",
            measured: "Gemessener Verlust",
            gap: "Differenz (gemessen − Modell)",
            tolBand: "Akzeptanzband (Messunsicherheit + Modell)",
            etaUsed: "Wirkungsgrad (verwendet)",
            poutUsed: "Pout (gemessener Arbeitspunkt)",
            closes: "Verlust passt innerhalb des Akzeptanzbands.",
            noCloseAssumed: "Llk und Klemmung sind angenommen. Schluss nicht sicher.",
            tempHot: "Gehäuse ist heiß.",
            tempMismatch: "Temperatur passt nicht zum Verlust.",
            rcdNote: "RCD: Vclamp/(Vclamp−Vreflektiert).",
            noReal: "Realer Wirkungsgrad ist aus.",
            coreMissing: "Kein Kernverlust.",
            suspectCore: "Mögliche Quelle: Kern.",
            suspectSnub: "Mögliche Quelle: Snubber / Klemmung.",
            suspectLlk: "Mögliche Quelle: Llk unbekannt, Snubberverlust fehlt evtl. im Modell.",
            suspectRing: "Mögliche Quelle: Llk-bedingtes Klingeln und Dämpfung auf der Sekundärseite.",
            suspectCu: "Mögliche Quelle: Kupfer.",
            suspectSw: "Mögliche Quelle: Schalter.",
            suspectDiode: "Mögliche Quelle: Diode.",
            over: "Modell liegt über der Messung.",
            cool: "Gehäuse kühl, Modell hoch.",
            tempLine: "Gehäuse-zu-Umgebung",
            heatLine: "Verlustschätzung aus ΔT/Rth",
            rthNote: "Rth muss die Grenze Gehäuse-Umgebung abbilden.",
            opPoint: "Der gemessene Arbeitspunkt weicht um {0} % vom Nennpunkt ab. Das Modell gilt für den Nennpunkt.",
            llkEntered: "Llk (eingegeben)",
            llkEst: "Llk (angenommen: {0} % der Primär-L)",
            llkUnknown: "Llk unbekannt. Llk eingeben oder im erweiterten Modus einen Trafo wählen.",
            llkRecovered: "Llk-Energie fließt in den Zwischenkreis zurück. Kein Verlustposten.",
            llkResonant: "Llk ist Teil der Resonanz-/Serieninduktivität. Kein Verlustposten.",
            hint: "Heuristischer Befund, kein Urteil.",
            vdsClamp: "Vds-Spitze (durch Klemmung begrenzt)",
            vdsClampDiag: "Darüber: Klemmung zu schwach, Llk größer als angenommen oder Wickelsinn falsch.",
            vdsUndamped: "Vds-Spitze (ohne Klemmung, theoretisch)",
            vdsUndampedDiag: "Llk–Coss-Resonanzspitze ohne Klemmung. Die reale Spitze wird von der Klemmung begrenzt.",
            vdsLlkUnknown: "Llk unbekannt: der Streuspitzenanteil fehlt, die reale Spitze kann höher sein.",
            modelUnc: "Modellunsicherheit (%)",
            modelUncNote: "Die Vorgabe von 5 % ist kein Messwert. Sie ist eine technische Annahme für die typische Streuung des Verlustmodells; an die eigene Kalibrierung anpassen.",
            tolDetail: "Band = √(Messunsicherheit² + ({0} % × gemessener Verlust)²), mindestens 0,25 W. Der Modellanteil ist eine Annahme, keine validierte Toleranz.",
            etaInconsistent: "Wirkungsgrad aus Pin: {0} %, eingegeben: {1} %. Differenz {2} Punkte, Messunsicherheit (k=2) ±{3} Punkte. Die Messungen widersprechen sich. Verlust wurde aus Pin berechnet.",
            stCorrelated: "Korreliert.",
            stConditional: "Bedingt.",
            stIncomplete: "Unvollständig.",
            stMismatch: "Abweichung.",
            termSR: "Synchrongleichrichter (SR-MOSFET)",
            diodeVSR: "SR-MOSFET Vds (Sperrzustand)",
            suspectSR: "Mögliche Quelle: SR-MOSFET.",
            incBand: "Verlust liegt im Akzeptanzband, aber das Modell ist unvollständig: Llk unbekannt, daher fehlt der Snubber- / Klemmverlust. Diese Übereinstimmung ist keine Validierung.",
            incNoData: "Das Modell enthält keine Verlustdaten. Kein Vergleich möglich.",
            condMeas: "Pin- und Wirkungsgradmessung widersprechen sich, die Übereinstimmung ist bedingt.",
            watts: "W"
        }
    };

    function lang() {
        var l = (document.documentElement.lang || "tr").slice(0, 2);
        return STR[l] ? l : "tr";
    }
    function t(key) { return STR[lang()][key] || STR.tr[key] || key; }
    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
        });
    }

    function num(id, fallback) {
        var el = document.getElementById(id);
        if (!el) return fallback;
        var raw = el.value != null && String(el.value).length ? el.value : el.innerText;
        var v = parseFloat(String(raw).replace(",", "."));
        return isNaN(v) ? fallback : v;
    }
    function wattsOf(id) {
        var el = document.getElementById(id);
        if (!el) return null;
        var m = String(el.innerText).replace(",", ".").match(/-?\d+(\.\d+)?/);
        if (!m) return null;
        var v = parseFloat(m[0]);
        return isNaN(v) ? null : v;
    }
    function sumIds(ids) {
        var s = 0, any = false;
        ids.forEach(function (id) {
            var w = wattsOf(id);
            if (w != null) { s += w; any = true; }
        });
        return any ? s : 0;
    }
    function inputNum(id) {
        var el = document.getElementById(id);
        if (!el) return NaN;
        return parseFloat(String(el.value).replace(",", "."));
    }

    function family() { return LM.familyFromPath(location.pathname); }
    function readDesign() {
        var fam = family();
        var vout = Math.abs(num("vout", num("vout_nom", NaN)));
        var iout = num("ilout", num("iout", NaN));
        var vin = num("vin_nom", num("vin", NaN));
        var fKhz = num("f_khz", num("f", NaN));
        var L = num("lOutput", num("lOutput1", NaN));
        if (!(vout > 0) || !(iout > 0) || !(vin > 0) || !(fKhz > 0) || !(L > 0)) return null;
        var n = num("nOutput", 1);
        if (!(n > 0.05)) n = 1;
        var cout = num("cout_calc", NaN);
        var cUF = (fam === "llc-half" || fam === "llc-full")
            ? (cout > 0 ? cout : 0)
            : num("cOutput", num("c2Output", cout > 0 ? cout : 0));
        return {
            fam: fam,
            sync: fam === "dab" || isSync(),
            vin: vin,
            vout: vout,
            iout: iout,
            f: fKhz * 1000,
            fKhz: fKhz,
            L: L * 1e-6,
            C: Math.max(cUF, 0) * 1e-6,
            n: n,
            dIL: Math.max(num("deltaILMax", num("deltaIL1Max", 0)), 0),
            vf: num("p_vd", 0.7),
            trr: num("p_trr", 0) * 1e-9,
            irr: num("p_irr", 0),
            coss: Math.max(num("p_coss_h", 150), 20) * 1e-12,
            esr: Math.max(num("p_esrcout", 0.01), 0),
            eta: (function () {
                var fromTable = wattsOf("res_peff");
                var v = fromTable != null ? fromTable : num("verim", 90);
                return Math.min(0.99, Math.max(0.5, v / 100));
            })()
        };
    }

    function isResonant(fam) { return LM.isResonant(fam); }

    /* Synchronous rectification selected on the page (LLC: rectifierType = "sr";
       buck / boost family: rectifierMode = "sync"). There is then no rectifier diode:
       no PN reverse recovery, and the secondary loss belongs to the SR MOSFET. */
    function isSync() {
        var r = document.getElementById("rectifierType");
        if (r) return r.value === "sr";
        var m = document.getElementById("rectifierMode");
        return !!m && m.value === "sync";
    }

    /* Leakage inductance only exists where there is a transformer (or coupled winding).
       Inductor-only topologies get no Llk, no snubber term and no Llk field. */
    function leakClass(fam) { return LM.classOf(fam); }

    /* Primary-side inductance the 2.5% estimate is based on, in henry. 0 when unknown. */
    function primaryL(d) {
        if (d.fam === "flyback") return d.L;
        if (d.fam === "weinberg") {
            var c = window.weinbergLastCalc;
            return (c && c.L > 0) ? c.L : d.L;
        }
        var mag = window.fitcoreMagnetics || {};
        return mag.LpriUH > 0 ? mag.LpriUH * 1e-6 : 0;
    }

    function leakInfo(d, llkUH) {
        var cls = leakClass(d.fam);
        var info = { cls: cls, LlkH: 0, source: "none", ratio: 0 };
        if (cls === "none" || cls === "resonant") return info;
        if (llkUH > 0) {
            info.LlkH = llkUH * 1e-6;
            info.source = "entered";
            return info;
        }
        var Lpri = primaryL(d);
        if (Lpri > 0) {
            info.ratio = LM.ratioOf(d.fam);
            info.LlkH = info.ratio * Lpri;
            info.source = "estimated";
        }
        return info;
    }

    /* Primary-side peak current. On forward/bridge pages Ipk is the output choke current,
       so it is referred to the primary with the turns ratio. Flyback and Weinberg already
       report the primary peak. */
    function priPeak(d, pt) {
        if (!(pt && pt.Ipk > 0)) return 0;
        return LM.primaryPeak(d.fam, pt.Ipk, d.n);
    }

    function dutyCcm(d) {
        var vin = d.vin, vout = d.vout, n = d.n, vf = d.vf;
        switch (d.fam) {
            case "flyback": return (vout + vf) * n / ((vout + vf) * n + vin);
            case "boost":
            case "pfc":
            case "2-phase-boost": return Math.min(0.95, Math.max(0.02, 1 - vin / Math.max(vout, vin + 0.1)));
            case "buck": return Math.min(0.95, Math.max(0.02, vout / vin));
            case "buck-boost":
            case "sepic":
            case "cuk":
            case "zeta": return vout / (vin + vout);
            case "full-bridge": return Math.min(0.48, (vout + vf) * n / (2 * vin));
            case "llc-half":
            case "llc-full":
            case "dab":
            case "sab": return 0.5;
            default: return Math.min(0.48, (vout + vf) * n / vin);
        }
    }

    function inductorDrive(d) {
        if (d.fam === "buck") return { Von: Math.max(d.vin - d.vout, 0), IavgOf: function (io) { return io; } };
        if (d.fam === "boost" || d.fam === "pfc") return { Von: d.vin, IavgOf: function (io) { return io * d.vout / d.vin; } };
        if (d.fam === "2-phase-boost") return { Von: d.vin, IavgOf: function (io) { return 0.5 * io * d.vout / d.vin; } };
        if (d.fam === "buck-boost" || d.fam === "sepic" || d.fam === "cuk" || d.fam === "zeta") {
            return { Von: d.vin, IavgOf: function (io) { return io * (d.vin + d.vout) / d.vin; } };
        }
        var vsec = d.vin / Math.max(d.n, 0.05);
        if (d.fam === "half-bridge") vsec = (d.vin / 2) / Math.max(d.n, 0.05);
        return { Von: Math.max(vsec - d.vout, 0), IavgOf: function (io) { return io; } };
    }

    function point(d, k) {
        var io = d.iout * k;
        if (isResonant(d.fam)) {
            var fullPeak = (typeof window.Imax_global === "number" && window.Imax_global > 0) ? window.Imax_global : NaN;
            if (k < 0.99) return { D: 0.5, Ipk: NaN, Isec: NaN, dcm: false, io: io, ripple: 0 };
            return { D: 0.5, Ipk: fullPeak, Isec: NaN, dcm: false, io: d.iout, ripple: 0 };
        }
        if (d.fam === "weinberg") return weinbergPoint(d, k);
        if (k < 0.02) return { D: 0, Ipk: 0, Isec: 0, dcm: true, io: 0, ripple: 0 };
        if (d.fam === "flyback") return flybackPoint(d, io);
        var Dccm = dutyCcm(d);
        var drive = inductorDrive(d);
        var Iavg = drive.IavgOf(io);
        var dIL = drive.Von * Dccm / (d.L * d.f);
        var dcm = dIL > 2 * Math.max(Iavg, 1e-9);
        if (!dcm) return { D: Dccm, Ipk: Iavg + dIL / 2, Isec: 0, dcm: false, io: io, ripple: dIL };
        var D = dcmDuty(d, io, drive.Von);
        var Ipk = drive.Von * D / (d.L * d.f);
        return { D: D, Ipk: Ipk, Isec: 0, dcm: true, io: io, ripple: Ipk };
    }

    function dcmDuty(d, io, Von) {
        var L = d.L, f = d.f, vin = d.vin, vout = d.vout;
        if (d.fam === "buck") return Math.sqrt(2 * L * f * io * vout / Math.max(vin * (vin - vout), 1e-9));
        if (d.fam === "boost" || d.fam === "pfc" || d.fam === "2-phase-boost") {
            var iPhase = d.fam === "2-phase-boost" ? io / 2 : io;
            return Math.sqrt(2 * L * f * iPhase * Math.max(vout - vin, 0)) / Math.max(vin, 1e-9);
        }
        if (d.fam === "buck-boost" || d.fam === "sepic" || d.fam === "cuk" || d.fam === "zeta") {
            return Math.sqrt(2 * L * f * io * vout) / Math.max(vin, 1e-9);
        }
        var vsec = Von + vout;
        return Math.sqrt(2 * L * f * io * vout / Math.max(vsec * (vsec - vout), 1e-9));
    }

    function flybackPoint(d, io) {
        var D = dutyCcm(d);
        var ILs = io * (d.vout + d.vf) / d.vin;
        var dIL = d.vin * D / (d.L * d.f);
        var Icrit = D > 0 ? (2 * ILs) / D : 0;
        var dcm = dIL > Icrit;
        var Ipk;
        if (dcm) {
            var Psec = (d.vout + d.vf) * io;
            D = Math.min(0.85, Math.sqrt(Math.max(2 * Psec * d.L * d.f, 0)) / d.vin);
            Ipk = d.vin * D / (d.L * d.f);
        } else {
            Ipk = ILs / Math.max(D, 1e-4) + 0.5 * dIL;
        }
        return { D: D, Ipk: Ipk, Isec: Ipk * d.n, dcm: dcm, io: io, ripple: dIL };
    }

    function weinbergPoint(d, k) {
        var n = d.n;
        var calc = window.weinbergLastCalc;
        if (calc && calc.n > 0) n = calc.n;
        var Vr = (calc && calc.Vr > 0) ? calc.Vr : (d.vout + d.vf) * n;
        var L = (calc && calc.L > 0) ? calc.L : d.L;
        var io = d.iout * k;
        if (k < 0.02 || !(Vr > 0) || Vr >= d.vin * 0.995) return { D: 0, Ipk: 0, Isec: 0, dcm: true, io: io, ripple: 0, Vr: Vr };
        var Iin = (d.vout + d.vf) * io / d.vin;
        var T2 = 1 / (2 * d.f);
        var t1c = (Vr / d.vin) * T2;
        var Ip = Iin / Math.max(t1c / T2, 1e-6);
        var rip = (d.vin - Vr) * t1c / L;
        if (rip > 2 * Ip) {
            var t1 = Math.sqrt(L * Iin / (d.f * Math.max(d.vin - Vr, 1e-6)));
            var IpkD = (d.vin - Vr) * t1 / L;
            return { D: t1 * d.f, Ipk: IpkD, Isec: IpkD * n, dcm: true, io: io, ripple: IpkD, Vr: Vr };
        }
        return { D: t1c * d.f, Ipk: Ip + rip / 2, Isec: (Ip + rip / 2) * n, dcm: false, io: io, ripple: rip, Vr: Vr };
    }

    /* Undamped leakage spike on the switch: Ipri * sqrt(Llk / Coss).
       Only for topologies where Llk energy goes to a clamp, and only when Llk is known. */
    function leakSpike(d, pt, leak) {
        if (!leak || leak.cls !== "clamp" || !(leak.LlkH > 0)) return 0;
        var ip = priPeak(d, pt);
        if (!(ip > 0) || !(d.coss > 0)) return 0;
        return ip * Math.sqrt(leak.LlkH / d.coss);
    }

    /* Clamp levels from the same inputs the loss model uses (leakage_model.js), so Vds stress and
       snubber loss rest on one set of Llk and clamp assumptions. */
    function clampRatioFrom(v) { return v > 1 ? v : CLAMP_RATIO; }
    function clampLevels(d, pt, clampRatio) {
        var Vref = LM.clampRefVoltage(d.fam, { vin: d.vin, vout: d.vout, vf: d.vf, n: d.n, Vr: pt && pt.Vr });
        if (!(Vref > 0)) return null;
        var ratio = clampRatioFrom(clampRatio);
        return { Vref: Vref, Vclamp: ratio * Vref, ratio: ratio };
    }

    /* Vds peak. For a clamp-class topology with known Llk two numbers exist:
       undamped: base + Ipri*sqrt(Llk/Coss), the theoretical LC peak with no clamp;
       peak:     the spike cannot exceed the clamp overshoot (Vclamp - Vref), so
                 base + min(spike, Vclamp - Vref). This is the figure to compare with the bench. */
    function vdsPeak(d, pt, leak, clampRatio) {
        var base = vdsBase(d, pt);
        var spike = leakSpike(d, pt, leak);
        var out = { base: base, spike: spike, undamped: base + spike, peak: base + spike, clampActive: false };
        if (spike > 0) {
            var cl = clampLevels(d, pt, clampRatio);
            if (cl) {
                var overshoot = Math.max(cl.Vclamp - cl.Vref, 0);
                out.peak = base + Math.min(spike, overshoot);
                out.clampActive = spike > overshoot;
            }
        }
        return out;
    }

    function vdsBase(d, pt) {
        if (d.fam === "weinberg") return d.vin + 2 * (pt.Vr || (d.vout + d.vf) * d.n);
        if (d.fam === "flyback") return d.vin + d.n * (d.vout + d.vf);
        if (d.fam === "single") return 2 * d.vin;
        if (d.fam === "two-transistor") return d.vin + d.vf;
        if (d.fam === "buck") return d.vin;
        if (d.fam === "boost" || d.fam === "pfc" || d.fam === "2-phase-boost") return d.vout;
        if (d.fam === "buck-boost" || d.fam === "sepic" || d.fam === "cuk" || d.fam === "zeta") return d.vin + d.vout;
        return d.vin;
    }

    /* Reverse voltage of the secondary rectifier device (diode, or the SR MOSFET Vds when sync).
       Per family, from each page's own model / circuit:
         flyback          Vout + Vin/n
         weinberg         max( D1/D2: 2 (Vout + Vd),  D3: (Vin - Vr)/n + Vout )   (same as weinberg.js)
         single, 2-trans  Vin/n         forward diode and freewheel diode both block Vsec = Vin/n
         half-bridge      Vin/(2n)      diode bridge on the secondary, Vsec = Vin/(2n)
         full-bridge      Vin/n         diode bridge on the secondary, Vsec = Vin/n
         llc-half         2 Vout        center-tapped; llc-full: Vout (bridge). The page's own "vdRev"
                                        is used when it has been calculated.
         dab, sab         Vout          secondary bridge devices see Vout
         inductor-only    as in the switch topologies below */
    function pageVdRev() {
        var el = document.getElementById("vdRev");
        if (!el) return NaN;
        var v = parseFloat(String(el.innerText).replace(",", "."));
        return v > 0 ? v : NaN;
    }
    function diodeVr(d) {
        switch (d.fam) {
            case "flyback": return d.vout + d.vin / d.n;
            case "weinberg":
                var c = window.weinbergLastCalc;
                var wn = (c && c.n > 0) ? c.n : d.n;
                var wVr = (c && c.Vr > 0) ? c.Vr : (d.vout + d.vf) * wn;
                return Math.max(2 * (d.vout + d.vf), (d.vin - wVr) / wn + d.vout);
            case "buck": return d.vin;
            case "boost":
            case "pfc":
            case "2-phase-boost": return d.vout;
            case "buck-boost":
            case "sepic":
            case "cuk":
            case "zeta": return d.vin + d.vout;
            case "llc-half":
            case "llc-full":
                var pv = pageVdRev();
                if (pv > 0) return pv;
                return d.fam === "llc-half" ? 2 * d.vout : d.vout;
            case "dab":
            case "sab": return d.vout;
            case "single":
            case "two-transistor":
            case "full-bridge": return d.vin / d.n;
            case "half-bridge": return d.vin / (2 * d.n);
            default: return d.vin / d.n + d.vout;
        }
    }

    /* Output ripple. Returns { v, est, why }:
       v is NaN when the value is unknown (never reported as 0), why = "cap" | "res" | "noload";
       est is true when the ripple current had to be guessed. */
    function ripplePk(d, pt) {
        if (isResonant(d.fam)) return { v: NaN, est: false, why: "res" };
        if (!(d.C > 0)) return { v: NaN, est: false, why: "cap" };
        if (!(pt.io > 0)) return { v: NaN, est: false, why: "noload" };
        var cap, est = false;
        if (d.fam === "buck") {
            var rip = pt.ripple || d.dIL;
            if (!rip) { rip = d.iout * 0.3; est = true; }
            cap = rip / (8 * d.f * d.C);
            return { v: cap + rip * d.esr, est: est, why: "" };
        }
        if (d.fam === "flyback") {
            cap = pt.io * (1 - Math.min(pt.D, 0.95)) / (d.f * d.C);
            return { v: cap + (pt.Isec || 0) * d.esr, est: false, why: "" };
        }
        var rip2 = pt.ripple || d.dIL;
        if (!rip2) { rip2 = pt.io; est = true; }
        cap = pt.io * Math.min(pt.D, 0.95) / (d.f * d.C);
        return { v: cap + rip2 * d.esr, est: est, why: "" };
    }

    function naCell(key) { return "<span title=\"" + esc(t(key)) + "\" style=\"cursor:help;opacity:.75;\">N/A</span>"; }
    function rippleCell(r) {
        if (r.why === "noload") return "—";
        if (r.why === "cap") return naCell("naCap");
        if (r.why === "res") return naCell("naRes");
        var txt = fmtRipple(r.v);
        return r.est ? "<span title=\"" + esc(t("naEst")) + "\" style=\"cursor:help;\">≈ " + txt + "</span>" : txt;
    }

    function fmtV(v) {
        if (!(v > 0)) return "0 V";
        return (v >= 100 ? v.toFixed(0) : v.toFixed(1)) + " V";
    }
    function fmtA(a) { return (a >= 10 ? a.toFixed(1) : a.toFixed(2)) + " A"; }
    function fmtRipple(v) {
        if (v < 1) return (v * 1000).toFixed(0) + " mV";
        return v.toFixed(2) + " V";
    }
    function fmtW(w) { return (Math.abs(w) >= 10 ? w.toFixed(2) : w.toFixed(3)) + " W"; }
    function fmtUH(h) { return (h * 1e6 >= 10 ? (h * 1e6).toFixed(1) : (h * 1e6).toFixed(2)) + " µH"; }

    function envelopeRows(d, leak, clampRatio) {
        var loads = [0, 0.1, 1];
        var showUndamped = leak.cls === "clamp" && leak.LlkH > 0;
        var llkMissing = leak.cls === "clamp" && !(leak.LlkH > 0);
        var full = point(d, 1);
        var pagePeak = (typeof window.Imax_global === "number" && window.Imax_global > 0) ? window.Imax_global : 0;
        if (pagePeak > 0 && !isResonant(d.fam)) full.Ipk = pagePeak;
        var vr = diodeVr(d);
        var cells = loads.map(function (k) {
            var pt = point(d, k);
            if (pagePeak > 0 && k >= 0.99 && !isResonant(d.fam)) pt.Ipk = pagePeak;
            // Reverse recovery only exists in CCM under load; unknown Irr / trr is N/A, not 0
            var rec;
            if (pt.dcm || k < 0.1 || !(pt.Ipk > 0)) rec = "—";
            else if (!(d.irr > 0)) rec = naCell("naRec");
            else rec = "Irr " + d.irr.toFixed(2) + " A" + (d.trr > 0 ? " / " + (d.trr * 1e9).toFixed(0) + " ns" : "");
            var vp = vdsPeak(d, pt, leak, clampRatio);
            var vdsTxt = fmtV(vp.peak);
            // Llk unknown on a clamp topology: the spike is missing, so this is a lower bound
            if (llkMissing) vdsTxt = "<span title=\"" + esc(t("vdsLlkUnknown")) + "\" style=\"cursor:help;\">≥ " + vdsTxt + "</span>";
            return {
                vds: vdsTxt,
                vdsU: fmtV(vp.undamped),
                dvr: fmtV(vr),
                rec: rec,
                ipk: (pt.Ipk > 0 || pt.Ipk === 0) ? fmtA(pt.Ipk) : "—",
                rip: rippleCell(ripplePk(d, pt))
            };
        });
        return { cells: cells, full: full, showUndamped: showUndamped, sync: !!d.sync };
    }

    /* Leakage-related loss for the topology class.
       clamp:     RCD-equivalent dissipation, P = 0.5 Llk Ipri^2 f Vclamp / (Vclamp - Vref)
       recovered: energy returns to the bus; reported for information, not added to the model
       resonant / none: nothing */
    function leakLoss(d, full, leak, clampRatio, clampEntered) {
        var out = { cls: leak.cls, watts: null, recoveredW: null, assumed: false, clampRatio: clampRatio };
        if (!(leak.LlkH > 0)) return out;
        var ip = priPeak(d, full);
        if (!(ip > 0)) return out;
        var base = 0.5 * leak.LlkH * ip * ip * d.f;
        if (leak.cls === "clamp") {
            var cl = clampLevels(d, full, clampRatio);
            if (!cl) return out;
            var dsn = LM.clampDesign({ LlkH: leak.LlkH, Ipk: ip, fHz: d.f, Vref: cl.Vref, ratio: cl.ratio });
            if (!dsn) return out;
            out.watts = dsn.P_W;
            out.assumed = leak.source !== "entered" || !clampEntered;
        } else if (leak.cls === "recovered") {
            var events = d.fam === "two-transistor" ? 1 : 2;
            out.recoveredW = base * events;
        }
        return out;
    }

    function lossBuckets(d, ll) {
        var fly = d.fam === "flyback";
        var copper = sumIds(["res_pl_dcr", "res_ptr_dcr", "res_pl1_dcr", "res_pl2_dcr", "res_pl_fly_pri", "res_pl_fly_sec", "res_ppp_pri", "res_ppp_sec"]);
        if (fly) copper += sumIds(["res_pcin"]);
        var switching = sumIds(["res_psw", "res_psw_h", "res_psw_l", "res_psw_mos", "res_psw_pri", "res_psw_sec", "res_pcoss", "res_pg", "res_pgate", "res_pon", "res_pon_h", "res_pon_l", "res_pon_mos", "res_pon_pri", "res_pbody"]);
        var diode = sumIds(["res_pon_d", "res_pdiode", "res_pdiode_cond", "res_pdiode_rr", "res_prr", "res_pd"]);
        var other = sumIds(["res_pic", "res_pcout", "res_pc1"]);
        if (!fly) other += sumIds(["res_pcin"]);
        var mag = window.fitcoreMagnetics || {};
        var core = mag.coreLossW > 0 ? mag.coreLossW : 0;
        if (mag.copperLossW > copper) copper = mag.copperLossW;
        var snub = ll && ll.watts > 0 ? ll.watts : null;
        return {
            core: core,
            coreKnown: !!(mag.igse && core > 0),
            copper: copper,
            switching: switching,
            diode: diode,
            sync: !!d.sync,
            snubber: snub,
            snubberAssumed: !!(ll && ll.watts > 0 && ll.assumed),
            leakCls: ll ? ll.cls : "none",
            recoveredW: ll ? ll.recoveredW : null,
            other: other,
            // any real loss data at all: table (with the final copper figure), iGSE core or snubber
            hasLossData: (copper + switching + diode + other + core + (snub || 0)) > 0
        };
    }

    function ensurePanel() {
        if (document.getElementById("fitcoreLab")) return;
        if (!document.getElementById("calculateButton")) return;
        var host = document.getElementById("powerLossSection") || document.getElementById("charts");
        if (!host || !host.parentNode) return;
        var wrap = document.createElement("div");
        wrap.id = "fitcoreLab";
        wrap.style.cssText = "margin:18px 0 8px;padding:16px;border:1px solid #3f51b5;border-radius:10px;background:#161616;color:#e0e0e0;";
        host.parentNode.insertBefore(wrap, host.nextSibling);
    }

    function envelopeTableHtml(env) {
        var keys, labels, diags;
        if (env.showUndamped) {
            keys = ["vds", "vdsU", "dvr", "rec", "ipk", "rip"];
            labels = ["vdsClamp", "vdsUndamped", "diodeV", "diode", "ipri", "ripple"];
            diags = ["vdsClampDiag", "vdsUndampedDiag", "diodeVDiag", "diodeDiag", "ipriDiag", "rippleDiag"];
        } else {
            keys = ["vds", "dvr", "rec", "ipk", "rip"];
            labels = ["vds", "diodeV", "diode", "ipri", "ripple"];
            diags = ["vdsDiag", "diodeVDiag", "diodeDiag", "ipriDiag", "rippleDiag"];
        }
        // Synchronous rectifier: no diode recovery row, and the voltage row is the SR MOSFET stress
        if (env.sync) {
            var ri = keys.indexOf("rec");
            keys.splice(ri, 1); labels.splice(ri, 1); diags.splice(ri, 1);
            labels[labels.indexOf("diodeV")] = "diodeVSR";
        }
        var s = t;
        var html = "<div style=\"overflow-x:auto;\"><table class=\"table table-sm\" style=\"color:#e0e0e0;min-width:720px;\"><thead><tr>";
        html += "<th>" + s("colLoad") + "</th><th>" + s("noLoad") + "</th><th>" + s("ten") + "</th><th>" + s("full") + "</th><th>" + s("diag") + "</th></tr></thead><tbody>";
        for (var r = 0; r < keys.length; r++) {
            var label = s(labels[r]);
            html += "<tr><td>" + label + "</td>";
            for (var c = 0; c < 3; c++) html += "<td>" + env.cells[c][keys[r]] + "</td>";
            html += "<td style=\"color:#ffcc80;font-size:13px;\">" + s(diags[r]) + "</td></tr>";
        }
        html += "</tbody></table></div>";
        return html;
    }

    function renderEnvelope(d) {
        ensurePanel();
        var wrap = document.getElementById("fitcoreLab");
        if (!wrap) return;
        var s = t;
        if (!d) {
            wrap.innerHTML = "<h2 style=\"margin:0 0 8px;font-size:1.25rem;\">" + s("title") + "</h2><p style=\"margin:0;color:#ffb74d;\">" + s("needCalc") + "</p>";
            return;
        }
        var kept = window.fitcoreLossInput || {};
        var leak = leakInfo(d, parseFloat(kept.llk));
        var env = envelopeRows(d, leak, clampRatioFrom(parseFloat(kept.clamp)));
        window.fitcoreLabState = { design: d, env: env };
        var html = "<h2 style=\"margin:0 0 8px;font-size:1.25rem;\">" + s("title") + "</h2>";
        html += "<div id=\"fitcoreEnvWrap\">" + envelopeTableHtml(env) + "</div>";
        html += lossFormHtml(d, leak);
        wrap.innerHTML = html;
        var btn = document.getElementById("fitcoreLossBtn");
        if (btn) btn.addEventListener("click", closeLosses);
    }

    function lossFormHtml(d, leak) {
        var kept = window.fitcoreLossInput || {};
        function val(key, def) { return kept[key] != null ? kept[key] : def; }
        var html = "<h2 style=\"margin:16px 0 4px;font-size:1.25rem;\">" + t("lossTitle") + "</h2>" +
            "<p style=\"margin:0 0 10px;color:#9e9e9e;font-size:12px;\">" + t("corrNote") + "</p>" +
            "<div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:end;\">" +
            field("fitcoreMeasVout", t("measVout"), val("vout", ""), fmtPlain(d.vout)) +
            field("fitcoreMeasIout", t("measIout"), val("iout", ""), fmtPlain(d.iout)) +
            field("fitcoreMeasEta", t("measEta"), val("eta", ""), "") +
            field("fitcoreMeasPin", t("measPin"), val("pin", ""), "") +
            field("fitcoreMeterAcc", t("meterAcc"), val("acc", String(DEFAULT_ACC)), "") +
            field("fitcoreModelUnc", t("modelUnc"), val("munc", String(DEFAULT_MODEL_UNC)), "") +
            field("fitcoreCaseTemp", t("tCase"), val("tcase", ""), "") +
            field("fitcoreAmbTemp", t("tAmb"), val("tamb", "25"), "") +
            "</div>" +
            "<p style=\"margin:6px 0 0;color:#9e9e9e;font-size:12px;\">" + t("modelUncNote") + "</p>";
        // Leakage fields only where a transformer exists and Llk is a loss mechanism
        if (leak.cls === "clamp" || leak.cls === "recovered") {
            var ph = leak.source === "estimated" ? fmtPlain(leak.LlkH * 1e6) : "";
            html += "<div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin-top:8px;\">" +
                field("fitcoreLlk", t("llkIn"), val("llk", ""), ph);
            if (leak.cls === "clamp") html += field("fitcoreClamp", t("clampIn"), val("clamp", ""), String(CLAMP_RATIO));
            html += "</div>";
            if (leak.cls === "recovered") html += "<p style=\"margin:6px 0 0;color:#9e9e9e;font-size:12px;\">" + t("llkRecovered") + "</p>";
        } else if (leak.cls === "resonant") {
            html += "<p style=\"margin:8px 0 0;color:#9e9e9e;font-size:12px;\">" + t("llkResonant") + "</p>";
        }
        html += "<div style=\"margin-top:10px;\"><button type=\"button\" class=\"btn btn-info\" id=\"fitcoreLossBtn\" style=\"font-weight:700;\">" + t("compare") + "</button></div>" +
            "<div id=\"fitcoreLossOut\" style=\"margin-top:12px;\"></div>";
        return html;
    }
    function fmtPlain(v) {
        if (!(v > 0)) return "";
        return String(parseFloat(v >= 100 ? v.toFixed(1) : v.toPrecision(3)));
    }
    function field(id, label, value, placeholder) {
        return "<label style=\"font-size:13px;color:#bdbdbd;\">" + esc(label) +
            "<input id=\"" + id + "\" type=\"number\" step=\"any\" value=\"" + esc(value) + "\" placeholder=\"" + esc(placeholder) + "\" style=\"display:block;margin-top:4px;background:#111;color:#fff;border:1px solid #555;border-radius:4px;padding:6px 8px;width:160px;\"></label>";
    }

    /* Measured loss and its uncertainty.
       With Pin: Ploss = Pin - Pout.
       With efficiency only: Ploss = Pout (1/eta - 1).
       With both: Pin is used, and the efficiency from Pin is compared with the entered one.
         eta_Pin = 100 Pout / Pin, relative uncertainty u*sqrt(3) (V, I and Pin each carry u),
         entered eta carries u. Inconsistent when |eta_Pin - eta| > k * RSS of the two.
       u is the relative uncertainty of each meter reading; V and I each carry u. */
    function measuredLoss(vo, io, pin, etaPct, u) {
        var pout = vo * io;
        var dPout = pout * u * Math.SQRT2;
        if (pin > 0) {
            if (!(pin > pout)) return { error: "pinLow" };
            var dPin = pin * u;
            var res = {
                pout: pout,
                loss: pin - pout,
                unc: Math.sqrt(dPin * dPin + dPout * dPout),
                etaUsed: 100 * pout / pin,
                src: "pin"
            };
            if (etaPct > 1 && etaPct < 100) {
                var dEtaPin = res.etaUsed * u * Math.sqrt(3);
                var dEtaMeas = etaPct * u;
                var delta = etaPct - res.etaUsed;
                var tolE = COVERAGE_K * Math.sqrt(dEtaPin * dEtaPin + dEtaMeas * dEtaMeas);
                res.etaCheck = { etaPin: res.etaUsed, etaMeas: etaPct, delta: delta, tol: tolE, ok: Math.abs(delta) <= tolE };
            }
            return res;
        }
        if (etaPct > 1 && etaPct < 100) {
            var e = etaPct / 100;
            var dE = e * u;
            var a = (1 / e - 1) * dPout;
            var b = pout / (e * e) * dE;
            return {
                pout: pout,
                loss: pout * (1 / e - 1),
                unc: Math.sqrt(a * a + b * b),
                etaUsed: etaPct,
                src: "eta"
            };
        }
        return { error: "needInput" };
    }

    function closeLosses() {
        var out = document.getElementById("fitcoreLossOut");
        var state = window.fitcoreLabState;
        if (!out || !state) return;
        var d = state.design;

        var eta = inputNum("fitcoreMeasEta");
        var pin = inputNum("fitcoreMeasPin");
        var vMeas = inputNum("fitcoreMeasVout");
        var iMeas = inputNum("fitcoreMeasIout");
        var acc = inputNum("fitcoreMeterAcc");
        var modelUnc = inputNum("fitcoreModelUnc");
        var tCase = inputNum("fitcoreCaseTemp");
        var tAmb = inputNum("fitcoreAmbTemp");
        var llkUH = inputNum("fitcoreLlk");
        var clampIn = inputNum("fitcoreClamp");
        if (isNaN(tAmb)) tAmb = 25;
        if (isNaN(acc) || acc < 0) acc = DEFAULT_ACC;
        if (isNaN(modelUnc) || modelUnc < 0) modelUnc = DEFAULT_MODEL_UNC;

        window.fitcoreLossInput = {
            vout: valOf("fitcoreMeasVout"),
            iout: valOf("fitcoreMeasIout"),
            eta: valOf("fitcoreMeasEta"),
            pin: valOf("fitcoreMeasPin"),
            acc: valOf("fitcoreMeterAcc"),
            munc: valOf("fitcoreModelUnc"),
            tcase: valOf("fitcoreCaseTemp"),
            tamb: valOf("fitcoreAmbTemp"),
            llk: valOf("fitcoreLlk"),
            clamp: valOf("fitcoreClamp")
        };

        // Llk and clamp ratio entered by the user change both the Vds peak and the snubber loss,
        // so the envelope is redrawn from the same two assumptions the loss model uses below.
        var clampEntered = clampIn > 1;
        var clampRatio = clampRatioFrom(clampIn);
        var leak = leakInfo(d, llkUH);
        state.env = envelopeRows(d, leak, clampRatio);
        var envWrap = document.getElementById("fitcoreEnvWrap");
        if (envWrap) envWrap.innerHTML = envelopeTableHtml(state.env);

        var vo = vMeas > 0 ? vMeas : d.vout;
        var io = iMeas > 0 ? iMeas : d.iout;
        var m = measuredLoss(vo, io, pin, eta, acc / 100);
        if (m.error) {
            out.innerHTML = "<p style=\"color:#ffb74d;margin:0;\">" + t(m.error) + "</p>";
            return;
        }

        var ll = leakLoss(d, state.env.full, leak, clampRatio, clampEntered);
        var b = lossBuckets(d, ll);
        var measured = m.loss;
        var snubW = b.snubber > 0 ? b.snubber : 0;
        var model = b.core + b.copper + b.switching + b.diode + b.other + snubW;
        var gap = measured - model;
        var tol = Math.max(Math.sqrt(m.unc * m.unc + Math.pow(modelUnc / 100 * measured, 2)), MIN_BAND_W);
        var hasTemp = !isNaN(tCase);
        var dT = hasTemp ? tCase - tAmb : NaN;
        var inconsistent = !!(m.etaCheck && !m.etaCheck.ok);
        var verdict = verdictOf(b, leak, gap, tol, dT, measured, inconsistent);

        var rows = [
            [t("termCore"), b.coreKnown ? fmtW(b.core) : "—"],
            [t("termCopper"), fmtW(b.copper)],
            [t("termSw"), fmtW(b.switching)]
        ];
        // With a synchronous rectifier the "diode" figures are the SR MOSFET loss.
        // Buck / boost pages report it under the switch term, so the row is left out when it is 0.
        if (!d.sync) rows.push([t("termDiode"), fmtW(b.diode)]);
        else if (b.diode > 0) rows.push([t("termSR"), fmtW(b.diode)]);
        // The snubber row only exists for transformer topologies where Llk is a loss
        if (leak.cls === "clamp") rows.push([t("termSnub"), b.snubber > 0 ? fmtW(b.snubber) : "—"]);
        rows.push([t("termOther"), fmtW(b.other)]);
        if (leak.LlkH > 0 && (leak.cls === "clamp" || leak.cls === "recovered")) {
            rows.push([leak.source === "entered" ? t("llkEntered") : t("llkEst").replace("{0}", String(+(leak.ratio * 100).toFixed(2)).replace(".", lang() === "en" ? "." : ",")), fmtUH(leak.LlkH)]);
        }
        rows.push([t("model"), fmtW(model)]);
        rows.push([t("poutUsed"), fmtW(m.pout)]);
        rows.push([t("etaUsed"), m.etaUsed.toFixed(2) + " %"]);
        rows.push([t("measured"), fmtW(measured) + " ± " + fmtW(m.unc)]);
        rows.push([t("gap"), fmtW(gap)]);
        rows.push([t("tolBand"), "± " + fmtW(tol)]);

        var html = "<table class=\"table table-sm\" style=\"color:#e0e0e0;max-width:560px;\"><tbody>";
        rows.forEach(function (r) {
            html += "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>";
        });
        html += "</tbody></table>";

        var small = "margin:0 0 6px;color:#9e9e9e;font-size:13px;";
        var warn = "margin:0 0 6px;color:#ffb74d;font-size:13px;";
        html += "<p style=\"" + small + "\">" + t("tolDetail").replace("{0}", String(modelUnc)) + "</p>";
        if (inconsistent) {
            var ec = m.etaCheck;
            html += "<p style=\"" + warn + "\">" + t("etaInconsistent")
                .replace("{0}", ec.etaPin.toFixed(1)).replace("{1}", ec.etaMeas.toFixed(1))
                .replace("{2}", Math.abs(ec.delta).toFixed(1)).replace("{3}", ec.tol.toFixed(1)) + "</p>";
        }
        var nominalP = d.vout * d.iout;
        var dev = Math.abs(m.pout - nominalP) / nominalP * 100;
        if (dev > 5) html += "<p style=\"" + warn + "\">" + t("opPoint").replace("{0}", dev.toFixed(0)) + "</p>";

        if (hasTemp) {
            var line = t("tempLine") + ": " + dT.toFixed(1) + " °C";
            var heat = caseRiseWatts(dT);
            if (heat != null) line += ". " + t("heatLine") + ": " + fmtW(heat) + ". " + t("rthNote");
            html += "<p style=\"" + small + "\">" + line + "</p>";
        }
        if (b.snubberAssumed) html += "<p style=\"" + small + "\">" + t("rcdNote") + " (" + clampRatio.toFixed(2) + ")</p>";
        if (leak.cls === "clamp" && !(leak.LlkH > 0)) html += "<p style=\"" + warn + "\">" + t("llkUnknown") + "</p>";
        if (b.leakCls === "recovered" && b.recoveredW > 0) html += "<p style=\"" + small + "\">" + t("llkRecovered") + " (" + fmtW(b.recoveredW) + ")</p>";
        if (!b.hasLossData) html += "<p style=\"" + warn + "\">" + t("noReal") + "</p>";
        if (!b.coreKnown) html += "<p style=\"" + warn + "\">" + t("coreMissing") + "</p>";
        var sty = STATUS_STYLE[verdict.status] || STATUS_STYLE.incomplete;
        html += "<p style=\"margin:0;padding:10px;border-left:4px solid " + sty.c + ";background:" + sty.bg + ";\">" +
            "<strong style=\"color:" + sty.c + ";\">" + t(sty.key) + "</strong> " + verdict.text +
            " <span style=\"color:#9e9e9e;font-size:12px;\">" + t("hint") + "</span></p>";
        out.innerHTML = html;
    }
    function valOf(id) {
        var el = document.getElementById(id);
        return el ? el.value : "";
    }

    function caseRiseWatts(dT) {
        var rth = NaN;
        var manual = document.getElementById("advRth");
        var sel = document.getElementById("advRthSelect");
        if (sel && sel.value && sel.value !== "manual") rth = parseFloat(sel.value);
        if (!(rth > 0) && manual) rth = parseFloat(manual.value);
        if (!(rth > 0) || !(dT > 0)) return null;
        return dT / rth;
    }

    var STATUS_STYLE = {
        correlated:  { key: "stCorrelated",  c: "#81c784", bg: "#1b241c" },
        conditional: { key: "stConditional", c: "#ffb74d", bg: "#2a2418" },
        incomplete:  { key: "stIncomplete",  c: "#90a4ae", bg: "#1d2327" },
        mismatch:    { key: "stMismatch",    c: "#e57373", bg: "#2a1c1c" }
    };

    /* Correlation status. Returns { status, text }.
       correlated:  loss inside the band and nothing it depends on is assumed or contradicted
       conditional: loss inside the band but Llk / clamp is assumed, or Pin and efficiency disagree
       incomplete:  a required loss component is unknown (Llk on a clamp topology, or no loss data),
                    so a match proves nothing
       mismatch:    loss outside the band with a complete model */
    function verdictOf(b, leak, gap, tol, dT, measured, inconsistent) {
        var heat = isNaN(dT) ? null : caseRiseWatts(dT);
        var tempBit = "";
        if (heat != null && Math.abs(heat - measured) / Math.max(measured, 0.1) > 0.4) tempBit = " " + t("tempMismatch");
        else if (!isNaN(dT) && dT >= 40) tempBit = " " + t("tempHot");
        var llkMissing = leak.cls === "clamp" && !(leak.LlkH > 0);
        var noData = !b.hasLossData;
        var incomplete = llkMissing || noData;
        if (Math.abs(gap) <= tol) {
            if (incomplete) return { status: "incomplete", text: t(noData ? "incNoData" : "incBand") + tempBit };
            if (b.snubberAssumed) return { status: "conditional", text: t("noCloseAssumed") + (inconsistent ? " " + t("condMeas") : "") + tempBit };
            if (inconsistent) return { status: "conditional", text: t("condMeas") + tempBit };
            return { status: "correlated", text: t("closes") + tempBit };
        }
        // Model already above the measurement: a missing term cannot explain it, so it is a mismatch
        if (gap < 0) return { status: "mismatch", text: t("over") + tempBit };
        if (noData) return { status: "incomplete", text: t("incNoData") + tempBit };
        var cause;
        if (!b.coreKnown && !isNaN(dT) && dT >= 25) cause = t("suspectCore");
        else if (b.snubber > 0 && b.snubber > Math.abs(gap)) cause = t("suspectSnub");
        else if (llkMissing) cause = t("suspectLlk");
        else if (leak.cls === "recovered" && b.recoveredW > 0.5 * Math.abs(gap)) cause = t("suspectRing");
        else if (b.diode > b.switching && b.diode > 0.2 * Math.abs(gap)) cause = t(b.sync ? "suspectSR" : "suspectDiode");
        else if (b.copper >= b.switching) cause = t("suspectCu");
        else cause = t("suspectSw");
        return { status: llkMissing ? "incomplete" : "mismatch", text: cause + tempBit };
    }

    function hidePanel() {
        var el = document.getElementById("fitcoreLab");
        if (el) el.remove();
    }

    window.fitcoreRefreshLab = function () {
        var mode = document.querySelector('input[name="coreSelectionMode"]:checked');
        if (!mode || mode.value !== "advanced") {
            hidePanel();
            return;
        }
        var d = readDesign();
        if (!d) {
            hidePanel();
            return;
        }
        renderEnvelope(d);
    };

    function arm() {
        if (!document.getElementById("calculateButton")) return;
        document.addEventListener("click", function (e) {
            var btn = e.target && e.target.closest ? e.target.closest("#calculateButton") : null;
            if (!btn) return;
            hidePanel();
        }, true);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arm);
    else arm();
})();
