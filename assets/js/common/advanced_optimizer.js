// ================================================================
// Common Advanced Mode
// SPDX-License-Identifier: AGPL-3.0-only
// ================================================================

const sanitizeHTML = (str) => {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"'`=\/]/g, function (s) {
        return {
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
            "'": '&#39;', '/': '&#x2F;', '`': '&#x60;', '=': '&#x3D;'
        }[s];
    });
};

const sanitizeURL = (url) => {
    if (!url || url === '#') return '#';
    const strUrl = String(url);
    if (strUrl.trim().toLowerCase().startsWith('javascript:')) return '#';
    return sanitizeHTML(strUrl);
};

let lastOptimizationResults = { coilCores: [], trafoCores: [], priWires: [], secWires: [], coilWires: [], switches: [] };

const safeGetT = function (key) {
    if (typeof window.getT === 'function') return window.getT(key);
    return key;
};

let _threeJsLoadPromise = null;
window.loadThreeJS = function () {
    if (typeof THREE !== 'undefined' && typeof THREE.OrbitControls !== 'undefined') {
        return Promise.resolve();
    }
    if (_threeJsLoadPromise) return _threeJsLoadPromise;

    _threeJsLoadPromise = new Promise((resolve, reject) => {
        const loadOrbit = () => {
            if (typeof THREE !== 'undefined' && typeof THREE.OrbitControls !== 'undefined') {
                return resolve();
            }
            const s2 = document.createElement('script');
            s2.src = "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js";
            s2.onload = resolve;
            s2.onerror = (err) => { _threeJsLoadPromise = null; reject(err); };
            document.head.appendChild(s2);
        };

        if (typeof THREE !== 'undefined') {
            return loadOrbit();
        }
        const s1 = document.createElement('script');
        s1.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
        s1.onload = loadOrbit;
        s1.onerror = (err) => { _threeJsLoadPromise = null; reject(err); };
        document.head.appendChild(s1);
    });
    return _threeJsLoadPromise;
};

// ================================================================
// Table Window (Injected Into the Modal)
// ================================================================
window.openAdvancedPreCheck = function (modalType = 'single') {
    window.customCoreModalType = modalType;

    const existingPreModal = document.getElementById('preCheckModal');
    if (existingPreModal) {
        if (typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(existingPreModal)?.dispose();
        }
        existingPreModal.remove();
    }

    const isPlanarPage = (window._pageType || "").toLowerCase() === "planar" ||
        (document.title || "").toLowerCase().includes("planar");
    const renderedSuffixes = [];

    const genCoreInputHTML = (idSuffix, label, hideGap = false) => {
        renderedSuffixes.push(idSuffix);
        return `
        <div class="form-check mb-2 mt-2">
            <input class="form-check-input" type="checkbox" id="hasCustomCore${idSuffix}" onchange="document.getElementById('customCoreParams${idSuffix}').style.display = this.checked ? 'block' : 'none'">
            <label class="form-check-label" style="color:#ffb74d; font-weight:bold;">${label}</label>
        </div>
        <div id="customCoreParams${idSuffix}" style="display:none;" class="mb-3 p-2 border border-secondary rounded">
            <input type="text" id="custCoreName${idSuffix}" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_core_name') || (isPlanarPage ? 'Nüve Adı (örn: ELP 38/8/25)' : 'Nüve Adı (örn: EQ20)'))}">
            <select id="custCoreStruct${idSuffix}" class="form-select form-select-sm mb-1 bg-dark text-light border-secondary" onchange="window.onCustomStructChange('${idSuffix}')">
                <option value="ferrite" ${isPlanarPage ? '' : 'selected'}>${sanitizeHTML(safeGetT('cust_struct_ferrite') || 'Standart Ferrit (E, RM, PQ vb.)')}</option>
                <option value="planar" ${isPlanarPage ? 'selected' : ''}>${sanitizeHTML(safeGetT('cust_struct_planar') || 'Planar Nüve (ELP, EQ, ER)')}</option>
                <option value="toroid">${sanitizeHTML(safeGetT('cust_struct_toroid') || 'Ferrit Toroid')}</option>
                <option value="powder">${sanitizeHTML(safeGetT('cust_struct_powder') || 'Toz Nüve / Powder Core')}</option>
            </select>
            <input type="number" id="custAe${idSuffix}" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_ae') || 'Ae (mm²)')}">
            <input type="number" id="custLe${idSuffix}" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_le') || 'le (mm)')}">
            <div class="row g-1 mb-1">
                <div class="${hideGap ? 'col-12' : 'col-6'}"><input type="number" id="custAL${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_al') || 'AL (nH)')}"></div>
                ${hideGap ? '' : `<div class="col-6"><input type="number" id="custGap${idSuffix}" step="0.01" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_gap') || 'Air Gap (mm)')}"></div>`}
            </div>
            ${hideGap ? '' : `<p style="font-size:10px; color:#aaa; margin:0 0 8px 0; line-height:1.2;">${sanitizeHTML(safeGetT('cust_al_gap_note') || '* Not: Gireceğiniz AL değeri, hava boşluklu (gapped) duruma göre düşürülmüş efektif değer olmalıdır.')}</p>`}
            <input type="text" id="custMaterial${idSuffix}" class="form-control form-control-sm mb-3 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_material') || 'Materyal (örn: N97 / 3C95)')}">
            <label class="form-label mb-1" style="font-size:11px; color:#ffb74d;">${sanitizeHTML(safeGetT('cust_dim_label') || 'Fiziksel Dış Boyutlar (mm):')}</label>
            <div class="row g-1 mb-1">
                <div class="col-4"><input type="number" id="custDimA${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_a') || 'A (Genişlik)')}"></div>
                <div class="col-4"><input type="number" id="custDimB${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_b') || 'B (Yükseklik)')}"></div>
                <div class="col-4"><input type="number" id="custDimC${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_c') || 'C (Derinlik)')}"></div>
            </div>
            <div class="row g-1 mb-3">
                <div class="col-4"><input type="number" id="custDimD${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_d') || 'D (İç Çap)')}"></div>
                <div class="col-4"><input type="number" id="custDimE${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_e') || 'E (Pencere)')}"></div>
                <div class="col-4"><input type="number" id="custDimF${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_dim_f') || 'F (Ops.)')}"></div>
            </div>
            <label class="form-label mb-1" style="font-size:11px; color:#81c784;">${sanitizeHTML(safeGetT('cust_cma_label') || 'Tel Kalınlığı Hedefi (İsteğe Bağlı):')}</label>
            <input type="number" id="custCMA${idSuffix}" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_cma') || 'Özel CMA (Örn: 150)')}">
        </div>
    `;
    };

    let coreSectionHTML = '';

    if (modalType === 'dual_inductor') {
        coreSectionHTML = genCoreInputHTML('_L1', sanitizeHTML(safeGetT('adv_custom_core_l1_checkbox') || 'L1 Bobini için özel nüve seçtim'), false) +
            genCoreInputHTML('_L2', sanitizeHTML(safeGetT('adv_custom_core_l2_checkbox') || 'L2 Bobini için özel nüve seçtim'), false);
    } else if (modalType === 'trafo_coil') {
        coreSectionHTML = genCoreInputHTML('_Trafo', sanitizeHTML(safeGetT('adv_custom_core_trafo_checkbox') || 'Trafo için özel nüve seçtim'), true) +
            genCoreInputHTML('_Coil', sanitizeHTML(safeGetT('adv_custom_core_coil_checkbox') || 'Bobin için özel nüve seçtim'), false);
    } else if (modalType === 'weinberg') {
        const wbN = (window.weinbergLastCalc && window.weinbergLastCalc.n) ? window.weinbergLastCalc.n.toFixed(3) : '';
        coreSectionHTML = genCoreInputHTML('_Trafo', sanitizeHTML(safeGetT('adv_custom_core_wb_trafo_checkbox')), true) +
            genCoreInputHTML('_Coil', sanitizeHTML(safeGetT('adv_custom_core_wb_coil_checkbox')), false) +
            `<div class="mb-2"><label class="form-label mb-1" style="font-size:11px; color:#ffb74d;">${sanitizeHTML(safeGetT('cust_wb_np_ns_label'))}</label>
            <input type="number" step="0.001" id="custWbNpNs" class="form-control form-control-sm bg-dark text-light" value="${wbN}"></div>`;
    } else if (modalType === 'flyback') {
        coreSectionHTML = genCoreInputHTML('_Trafo', sanitizeHTML(safeGetT('adv_custom_core_trafo_checkbox') || 'Flyback Trafosu için özel nüve seçtim'), false);
    } else {
        coreSectionHTML = genCoreInputHTML('', sanitizeHTML(safeGetT('adv_custom_core_coil_checkbox') || 'Bobin için özel nüve seçtim'), false);
    }

    const switchSectionHTML = isPlanarPage ? '' : `
                    <div class="form-check mb-3 mt-4" style="border-top:1px solid #444; padding-top:10px;">
                        <input class="form-check-input" type="checkbox" id="hasCustomSwitch" onchange="document.getElementById('customSwitchParams').style.display = this.checked ? 'block' : 'none'">
                        <label class="form-check-label">${sanitizeHTML(safeGetT('adv_custom_switch_checkbox'))}</label>
                    </div>
                    <div id="customSwitchParams" style="display:none;" class="mb-3 p-2 border border-secondary rounded">
                        <input type="text" id="custSwName" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_sw_name') || 'Mosfet Adı')}">
                        <div class="row g-1 mb-1">
                            <div class="col-6"><input type="number" id="custVdsMax" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_vds_max') || 'Vds Max (V)')}"></div>
                            <div class="col-6"><input type="number" id="custIdMax" class="form-control form-control-sm bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_id_max') || 'Id Max (A)')}"></div>
                        </div>
                        <input type="number" id="custRds" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_rds') || 'Rds(on) (ohm)')}">
                        <input type="number" id="custTr" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_tr') || 'tr (ns)')}">
                        <input type="number" id="custTf" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_tf') || 'tf (ns)')}">
                        <input type="number" id="custCoss" class="form-control form-control-sm mb-1 bg-dark text-light" placeholder="${sanitizeHTML(safeGetT('cust_coss') || 'Coss (pF)')}">
                    </div>`;

    const preCheckHtml = `
    <div class="modal fade" id="preCheckModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content bg-dark text-light border-secondary">
                <div class="modal-header">
                    <h5 class="modal-title text-warning">${sanitizeHTML(safeGetT('adv_custom_component_title'))}</h5>
                </div>
                <div class="modal-body">
                    ${coreSectionHTML}
                    ${switchSectionHTML}
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="window.proceedToAdvancedTable()">${sanitizeHTML(safeGetT('btn_continue'))}</button>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', preCheckHtml);
    if (isPlanarPage) {
        renderedSuffixes.forEach(suf => window.onCustomStructChange(suf));
    }
    new bootstrap.Modal(document.getElementById('preCheckModal')).show();
};


window.onCustomStructChange = function (idSuffix) {
    const struct = document.getElementById(`custCoreStruct${idSuffix}`)?.value || 'ferrite';
    const setPh = (id, key, fallback) => {
        const el = document.getElementById(id + idSuffix);
        if (el) {
            const tr = safeGetT(key);
            el.placeholder = (tr && tr !== key) ? tr : fallback;
        }
    };
    if (struct === 'toroid' || struct === 'powder') {
        setPh('custDimA', 'cust_dim_toroid_a', 'A - Dış Çap OD (mm)');
        setPh('custDimB', 'cust_dim_toroid_b', 'B - İç Çap ID (mm)');
        setPh('custDimC', 'cust_dim_toroid_c', 'C - Yükseklik H (mm)');
        setPh('custDimD', 'cust_dim_opt_d', 'D (Opsiyonel)');
        setPh('custDimE', 'cust_dim_opt_e', 'E (Opsiyonel)');
        setPh('custDimF', 'cust_dim_opt_f', 'F (Opsiyonel)');
    } else if (struct === 'planar') {
        setPh('custDimA', 'cust_dim_planar_a', 'A - Dış Genişlik (mm)');
        setPh('custDimB', 'cust_dim_planar_b', 'B - Set Yükseklik (mm)');
        setPh('custDimC', 'cust_dim_planar_c', 'C - Derinlik (mm)');
        setPh('custDimD', 'cust_dim_planar_d', 'D - Orta Bacak (mm)');
        setPh('custDimE', 'cust_dim_planar_e', 'E - Pencere Açıklığı (mm)');
        setPh('custDimF', 'cust_dim_planar_f', 'F - Pencere Yük. (mm)');
    } else {
        setPh('custDimA', 'cust_dim_a', 'A (Genişlik)');
        setPh('custDimB', 'cust_dim_b', 'B (Yarı Yükseklik)');
        setPh('custDimC', 'cust_dim_c', 'C (Derinlik)');
        setPh('custDimD', 'cust_dim_d', 'D (Orta Bacak)');
        setPh('custDimE', 'cust_dim_e', 'E (Pencere Açıklığı)');
        setPh('custDimF', 'cust_dim_f', 'F (İç Pencere Yük.)');
    }
};

window.proceedToAdvancedTable = function () {
    const getCoreData = (idSuffix) => {
        if (!document.getElementById(`hasCustomCore${idSuffix}`)?.checked) return null;
        let coreName = document.getElementById(`custCoreName${idSuffix}`).value.trim() || "Custom Core";
        let gapVal = 0;

        const gapEl = document.getElementById(`custGap${idSuffix}`);
        if (gapEl) gapVal = parseFloat(gapEl.value) || 0;

        if (gapVal > 0 && !coreName.toLowerCase().includes("gapped")) {
            coreName += " Gapped";
        }

        return {
            name: coreName,
            customStructure: document.getElementById(`custCoreStruct${idSuffix}`).value,
            Ae: parseFloat(document.getElementById(`custAe${idSuffix}`).value),
            Amin: parseFloat(document.getElementById(`custAe${idSuffix}`).value),
            le: parseFloat(document.getElementById(`custLe${idSuffix}`).value),
            AL: parseFloat(document.getElementById(`custAL${idSuffix}`).value),
            customGap: gapVal,
            material: document.getElementById(`custMaterial${idSuffix}`).value,
            functionalDescription: { material: document.getElementById(`custMaterial${idSuffix}`).value },
            distributorsInfo: [{ name: "Custom", cost: "Unknown", link: "#" }],
            customDimensions: {
                A: parseFloat(document.getElementById(`custDimA${idSuffix}`).value) || 0,
                B: parseFloat(document.getElementById(`custDimB${idSuffix}`).value) || 0,
                C: parseFloat(document.getElementById(`custDimC${idSuffix}`).value) || 0,
                D: parseFloat(document.getElementById(`custDimD${idSuffix}`).value) || 0,
                E: parseFloat(document.getElementById(`custDimE${idSuffix}`).value) || 0,
                F: parseFloat(document.getElementById(`custDimF${idSuffix}`).value) || 0
            },
            customCMA: parseFloat(document.getElementById(`custCMA${idSuffix}`).value) || null
        };
    };

    window.customSelections = { core: null, coreL1: null, coreL2: null, coreTrafo: null, coreCoil: null, switch: null };

    if (window.customCoreModalType === 'dual_inductor') {
        window.customSelections.coreL1 = getCoreData('_L1');
        window.customSelections.coreL2 = getCoreData('_L2');
    } else if (window.customCoreModalType === 'trafo_coil' || window.customCoreModalType === 'weinberg') {
        window.customSelections.coreTrafo = getCoreData('_Trafo');
        window.customSelections.coreCoil = getCoreData('_Coil');
        if (window.customCoreModalType === 'weinberg' && window.customSelections.coreCoil) {
            // gapped coupled inductor (flyback-type): Np/Ns of the coupled inductor
            window.customSelections.coreCoil.coupledInductor = true;
            window.customSelections.coreCoil.turnsRatioNpNs = parseFloat(document.getElementById('custWbNpNs')?.value) || (window.weinbergLastCalc ? window.weinbergLastCalc.n : null);
        }
    } else if (window.customCoreModalType === 'flyback') {
        window.customSelections.coreTrafo = getCoreData('_Trafo');
        window.customSelections.coreCoil = window.customSelections.coreTrafo;
    } else {
        window.customSelections.core = getCoreData('');
    }

    if (document.getElementById('hasCustomSwitch')?.checked) {
        window.customSelections.switch = {
            name: document.getElementById('custSwName').value || "Custom MOSFET",
            type: "MOSFET",
            v_abs_max: parseFloat(document.getElementById('custVdsMax').value) || 9999,
            i_cont: parseFloat(document.getElementById('custIdMax').value) || 9999,
            r_ds_on: parseFloat(document.getElementById('custRds').value) || 0,
            coss_pf: parseFloat(document.getElementById('custCoss').value) || 0,
            switching_times_reference: {
                tr_ns: parseFloat(document.getElementById('custTr').value) || 0,
                tf_ns: parseFloat(document.getElementById('custTf').value) || 0
            }
        };
    }

    bootstrap.Modal.getInstance(document.getElementById('preCheckModal')).hide();
    window.openAdvancedTable();
};

window.openAdvancedTable = function () {
    const pageTitle = (document.title || "").toLowerCase();
    const isSepic = pageTitle.includes('sepic');
    const isCuk = pageTitle.includes('cuk');
    const isZeta = pageTitle.includes('zeta');
    const isInterleaved = pageTitle.includes('interleaved');
    const isDualCoil = isSepic || isCuk || isZeta || isInterleaved;

    let lOutputValid = false;
    let veOptValid = false;

    if (isDualCoil) {
        const lOutput1Str = document.getElementById('lOutput1')?.innerText;
        const lOutput2Str = document.getElementById('lOutput2')?.innerText;
        const l1Valid = lOutput1Str && lOutput1Str !== "-" && lOutput1Str !== "" && !isNaN(parseFloat(lOutput1Str)) && parseFloat(lOutput1Str) > 0;
        const l2Valid = lOutput2Str && lOutput2Str !== "-" && lOutput2Str !== "" && !isNaN(parseFloat(lOutput2Str)) && parseFloat(lOutput2Str) > 0;
        lOutputValid = l1Valid && l2Valid;
    } else {
        const lOutputStr = document.getElementById('lOutput')?.innerText;
        const veOptStr = document.getElementById('VeOpt')?.innerText;
        lOutputValid = lOutputStr && lOutputStr !== "-" && lOutputStr !== "" && !isNaN(parseFloat(lOutputStr));
        veOptValid = veOptStr && veOptStr !== "-" && veOptStr !== "" && !isNaN(parseFloat(veOptStr));
    }

    if (!lOutputValid && !veOptValid) {
        alert(safeGetT('adv_alert_calc_first') || "Lütfen önce hesaplama yapın!");
        return;
    }

    const pType = (window._pageType || "").toLowerCase();
    let pageFreq = 100;

    if (pType.includes('linear') && window.lastTrafoResults) {
        pageFreq = window.lastTrafoResults.freq / 1000;
    } else {
        const freqEl = document.getElementById('f_khz') || document.getElementById('p_fsw');
        pageFreq = parseFloat(freqEl?.value || 0);
        if (!pageFreq || isNaN(pageFreq)) pageFreq = 100;

        if (pageTitle.includes('llc') || pageTitle.includes('resonant')) {
            const vNom = parseFloat(document.getElementById('vin_nom')?.value) || 390;
            const vTest = parseFloat(document.getElementById('vin_test')?.value) || vNom;
            pageFreq = pageFreq * (vTest / Math.max(vNom, 1));
        }
    }

    let titleStr = sanitizeHTML(safeGetT('adv_page_title') || 'Gelişmiş Optimizasyon');

    const estVout = Math.abs(parseFloat((document.getElementById('vout') || document.getElementById('vout_nom'))?.value)) || 12;
    const ioutEl = document.getElementById('ilout') || document.getElementById('iout') || document.getElementById('Iout');
    let estIout = parseFloat(ioutEl?.value) || 0;
    if (estIout <= 0) estIout = 10;

    const estEff = parseFloat(document.getElementById('verim')?.value || 85) / 100;
    const estPout = estVout * estIout;
    const estPloss = estPout * ((1 / estEff) - 1);

    const pageTempVal = parseFloat(document.getElementById('temp_c')?.value || document.getElementById('T_amb')?.value) || 85;

    let autoRth = estPloss > 0 ? (10 / estPloss) : 2.0;
    autoRth = Math.max(0.5, Math.min(autoRth, 5)).toFixed(1);

    let biasHtml = "";
    if (pageTitle.includes('flyback')) {
        biasHtml = `
            <div class="input-group input-group-sm" style="width:auto;">
                <div class="input-group-text bg-dark border-secondary">
                    <input class="form-check-input mt-0" type="checkbox" id="advHasBias" onchange="document.getElementById('biasSettings').style.display = this.checked ? 'flex' : 'none'">
                </div>
                <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_add_bias') || 'Bias (Aux) Ekle')}</span>
            </div>
            <div class="input-group input-group-sm" id="biasSettings" style="display:none; width:auto;">
                <span class="input-group-text bg-dark text-light border-secondary">V(bias)</span>
                <input type="number" id="advVbias" class="form-control bg-dark text-light border-secondary" value="12" style="max-width:60px;">
                <span class="input-group-text bg-dark text-light border-secondary">I(bias)</span>
                <input type="number" id="advIbias" class="form-control bg-dark text-light border-secondary" value="0.2" step="0.1" style="max-width:60px;">
            </div>
        `;
    }

    const htmlContent = `
    <style>
        .adv-wrapper { color: var(--text-main); font-size:13px; }
        .adv-box { background: var(--surface-dark); padding: 15px; border-radius: 8px; border: 1px solid var(--border-color); overflow: hidden; margin-bottom: 20px;}
        .adv-table { border-collapse: collapse; width: 100%; color: var(--text-main); font-size: 13px; margin-top:10px; margin-bottom: 25px; min-width: 600px; }
        .adv-table th, .adv-table td { border: 1px solid var(--border-color); text-align: center; padding: 10px 8px; }
        .adv-table th { background-color: #272727; position: sticky; top: 0; color: var(--color-yellow); }
        .adv-table tbody tr { transition: background 0.2s; }
        .adv-table tbody tr:hover { background-color: rgba(255,255,255,0.05); color: white; }
        .row-best-opt { background-color: rgba(129, 199, 132, 0.15); border-left: 4px solid var(--color-green); }
        .section-title { color: var(--color-green); border-bottom: 2px dashed var(--border-color); padding-bottom: 5px; margin-top: 15px; margin-bottom: 10px; }
    </style>

    <div class="adv-wrapper">
        <div class="adv-box" style="box-shadow:0 3px 6px rgba(0,0,0,0.5);">
            <h4 style="color:#ffb74d; border-bottom: 1px solid #444; padding-bottom:10px; margin-bottom:15px; margin-top:0; font-size: 16px;">
                ${sanitizeHTML(safeGetT('adv_opt_priority_settings') || 'Optimizasyon Önceliği Ayarları')}
            </h4>
            
            <div class="d-flex flex-wrap align-items-center gap-3">
                <!-- Radio Group -->
                <div class="d-flex flex-wrap align-items-center gap-3">
                    <div class="form-check m-0">
                        <input class="form-check-input" type="radio" name="optMode" id="optBalanced" value="balanced" checked>
                        <label class="form-check-label text-light" for="optBalanced">${sanitizeHTML(safeGetT('adv_opt_balanced') || 'Dengeli')}</label>
                    </div>
                    <div class="form-check m-0">
                        <input class="form-check-input" type="radio" name="optMode" id="optLowCost" value="low_cost">
                        <label class="form-check-label text-light" for="optLowCost">${sanitizeHTML(safeGetT('adv_opt_low_cost') || 'Düşük Maliyet')}</label>
                    </div>
                    <div class="form-check m-0">
                        <input class="form-check-input" type="radio" name="optMode" id="optHighEff" value="high_eff">
                        <label class="form-check-label text-light" for="optHighEff">${sanitizeHTML(safeGetT('adv_opt_high_eff') || 'Yüksek Verim')}</label>
                    </div>
                    <div class="form-check m-0">
                        <input class="form-check-input" type="radio" name="optMode" id="optCompact" value="compact">
                        <label class="form-check-label text-light" for="optCompact">${sanitizeHTML(safeGetT('adv_opt_compact') || 'Kompakt Boyut')}</label>
                    </div>
                    <div class="form-check m-0">
                        <input class="form-check-input" type="radio" name="optMode" id="optMfg" value="mfg">
                        <label class="form-check-label text-light" for="optMfg">${sanitizeHTML(safeGetT('adv_opt_mfg') || 'Üretim Kolaylığı')}</label>
                    </div>
                </div>

                <div class="d-flex flex-wrap align-items-center gap-2 mt-2 mt-lg-0 w-100">
                    <div class="input-group input-group-sm" style="width: auto;">
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_temp_label') || 'Sıcaklık (°C)')}</span>
                        <input type="number" id="operatingTemp" class="form-control bg-dark text-light border-secondary" value="${pageTempVal}" style="max-width: 70px;">
                    </div>

                    <div class="input-group input-group-sm" style="width: auto;">
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('gap_mat_label') || 'Boşluk (Gap) Materyali:')}</span>
                        <select id="custGapMat" class="form-select bg-dark text-light border-secondary" style="max-width: 170px;">
                            <option value="kapton"> ${sanitizeHTML(safeGetT('gap_kapton') || 'Kapton Bant (< 0.5 mm)')}</option>
                            <option value="fr4"> ${sanitizeHTML(safeGetT('gap_fr4') || 'FR4 Spacer (0.5 - 2 mm)')}</option>
                            <option value="mica"> ${sanitizeHTML(safeGetT('gap_mica') || 'Mica / Seramik')}</option>
                        </select>
                    </div>

                    <div class="input-group input-group-sm" style="width: auto;" title="${sanitizeHTML(safeGetT('adv_cooling_tooltip') || 'Sistem termal direnci ve soğutma profili seçiminiz.')}">
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_cooling_label') || 'Sistem Soğutma Tipi')}</span>
                        <select id="advRthSelect" class="form-select bg-dark text-light border-secondary" style="max-width: 170px;" onchange="document.getElementById('manualRthWrapper').style.display = (this.value === 'manual') ? 'flex' : 'none'">
                            <option value="manual" selected>${sanitizeHTML(safeGetT('adv_cool_manual') || 'Manuel Değer Gir')}</option>
                            <option value="5.0">${sanitizeHTML(safeGetT('adv_cool_closed') || 'Doğal Konveksiyon (Kapalı Kutu)')}</option>
                            <option value="3.0">${sanitizeHTML(safeGetT('adv_cool_open') || 'Doğal Konveksiyon (Açık Sistem)')}</option>
                            <option value="1.5">${sanitizeHTML(safeGetT('adv_cool_small_hs') || 'Küçük Alüminyum Soğutucu')}</option>
                            <option value="0.8">${sanitizeHTML(safeGetT('adv_cool_large_hs') || 'Büyük Alüminyum Soğutucu')}</option>
                            <option value="0.3">${sanitizeHTML(safeGetT('adv_cool_fan') || 'Fan Soğutma (Zorlanmış Akış)')}</option>
                            <option value="0.1">${sanitizeHTML(safeGetT('adv_cool_water') || 'Özel / Sıvı Soğutma')}</option>
                        </select>
                    </div>
                    
                    <div id="manualRthWrapper" class="input-group input-group-sm" style="width: auto;">
                        <input type="number" id="advRth" class="form-control bg-dark text-light border-secondary" value="${autoRth}" step="0.1" style="max-width: 70px;">
                        <span class="input-group-text bg-dark text-muted border-secondary">°C/W</span>
                    </div>

                    <div class="input-group input-group-sm" style="width: auto;">
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_freq_label') || 'Frekans (kHz)')}</span>
                        <input type="number" id="advFreq" class="form-control bg-dark text-light border-secondary" value="${pageFreq}" style="max-width: 80px;" ${pType.includes('linear') ? 'disabled' : ''}>
                    </div>
                    
                    ${biasHtml}

                    <div class="input-group input-group-sm" style="width: auto;">
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_manufacturer_label') || 'Üretici')}</span>
                        <select id="manufacturerFilter" class="form-select bg-dark text-light border-secondary" style="max-width: 120px;" onchange="window.filterResultsByManufacturer()">
                            <option value="all">${sanitizeHTML(safeGetT('adv_manufacturer_all') || 'Tümü')}</option>
                        </select>
                    </div>

                    <div class="input-group input-group-sm" style="width:auto;">
                        <div class="input-group-text bg-dark border-secondary">
                            <input class="form-check-input mt-0" type="checkbox" id="advOnlyKnownStock" onchange="window.filterResultsByManufacturer()">
                        </div>
                        <span class="input-group-text bg-dark text-light border-secondary">${sanitizeHTML(safeGetT('adv_only_known_stock') || 'Sadece Stok Bilinenler')}</span>
                    </div>

                    <div class="ms-auto d-flex gap-2 mt-2 mt-lg-0">
                        <button class="btn btn-primary btn-sm px-3 fw-bold" onclick="window.executeAdvancedOptimization()">${sanitizeHTML(safeGetT('adv_btn_run_ai') || 'Yapay Zekayı Çalıştır')}</button>
                        <button class="btn btn-success btn-sm px-3 fw-bold" id="exportBtn" style="display:none;" onclick="window.exportAdvancedResultsToCSV()">CSV</button>
                    </div>
                </div>
            </div>
        </div>
        
        <div id="advancedResults" class="adv-box mt-3">
        <div id="viewer3D" style="width:100%; height:350px; background: linear-gradient(135deg, #547A95 0%, #a2b0c1 100%); border: 1px solid var(--border-color); border-radius: 10px; margin-top:10px; margin-bottom:20px; display:none; position: relative;">
                <h4 style="position:absolute; top:10px; left:10px; color:#ffb74d; margin:0; z-index:10; border:none;">${sanitizeHTML(safeGetT('adv_3d_preview_title') || '3D Core Preview')}</h4>
            </div>
            <p style="color:var(--text-muted);text-align:center;padding:40px 20px;">${sanitizeHTML(safeGetT('adv_init_msg') || 'Başlamak için butona tıklayın.')}</p>
        </div>
    </div>`;

    document.getElementById('coreModalTitle').innerText = titleStr;
    document.getElementById('modalDynamicBody').innerHTML = htmlContent;

    window.loadThreeJS().catch(() => { });

    if (typeof UIModal !== 'undefined') {
        UIModal.showSafeModal();
    }
};

// ================================================================
// Global Methods
// ================================================================

let currentAnimationId = null;
let currentScene = null;
let currentRenderer = null;

window.addEventListener('resize', function () {
    if (!currentRenderer || !currentScene) return;
    const viewerDiv = document.getElementById("viewer3D");
    if (!viewerDiv || viewerDiv.style.display === "none") return;
    if (window.currentCamera) {
        window.currentCamera.aspect = viewerDiv.clientWidth / viewerDiv.clientHeight;
        window.currentCamera.updateProjectionMatrix();
    }
    currentRenderer.setSize(viewerDiv.clientWidth, viewerDiv.clientHeight);
}, false);

window.showIgseModal = function (coreDataString) {
    if (!coreDataString || coreDataString === '{}') return alert(safeGetT('igse_no_data') || "Veri yok.");
    const item = JSON.parse(decodeURIComponent(coreDataString));
    const bd = item.igseBreakdown;
    if (!bd) return alert(safeGetT('igse_no_data') || "Detay verisi bulunamadı.");

    const confColor = bd.confidence === "high" ? "#81c784" : (bd.confidence === "medium" ? "#ffb74d" : "#ef5350");
    const confLabel = bd.confidence === "high" ? (safeGetT('igse_conf_high') || "Yüksek Güven")
        : (bd.confidence === "medium" ? (safeGetT('igse_conf_med') || "Orta Güven")
            : (safeGetT('igse_conf_low') || "Düşük Güven"));

    const tdStyleL = "padding:12px 8px; color:#9e9e9e; border:none; border-bottom:1px solid #333; font-size:13px; vertical-align:top;";
    const tdStyleR = "padding:12px 8px; text-align:right; border:none; border-bottom:1px solid #333; font-weight: 500; font-size:13px; word-break: break-word;";

    const safeNote = sanitizeHTML(bd.note);
    const safeK = sanitizeHTML(bd.k);
    const safeAlpha = sanitizeHTML(bd.alpha);
    const safeBeta = sanitizeHTML(bd.beta);
    const safeKt = sanitizeHTML(bd.K_t);
    const safeIa = sanitizeHTML(bd.I_a);
    const safeKi = sanitizeHTML(bd.k_i);
    const safeDeltaB = sanitizeHTML(bd.delta_B_T);
    const safeFkhz = sanitizeHTML(bd.f_kHz);
    const safeDUsed = sanitizeHTML(bd.D_used);
    const safeWaveForm = sanitizeHTML(bd.waveform_factor);
    const safeFinalPv = sanitizeHTML(bd.final_Pv);

    const existingModal = document.getElementById('igseOverlayModal');
    if (existingModal) existingModal.remove();

    const modalHtml = `
        <div id="igseOverlayModal" style="position:fixed; inset:0; background:rgba(0,0,0,0.75); z-index:9999; display:flex; align-items:center; justify-content:center; padding:15px; backdrop-filter: blur(4px);" onclick="this.remove()">
            
            <div style="background:#1e1e1e; border:1px solid #444; border-radius:12px; max-width:550px; width:100%; max-height:85vh; display:flex; flex-direction:column; box-shadow: 0 10px 40px rgba(0,0,0,0.6);" onclick="event.stopPropagation()">
                
                <div style="display:flex; justify-content:space-between; align-items:center; padding: 16px 20px; border-bottom: 1px solid #333; background: rgba(255,255,255,0.02); border-radius: 12px 12px 0 0;">
                    <h4 style="color:#ffb74d; margin:0; font-size: 16px; font-weight: 600;">
                        ${sanitizeHTML(safeGetT('igse_modal_title') || 'iGSE Core Loss Calculation Details')}
                    </h4>
                    <button onclick="document.getElementById('igseOverlayModal').remove()" style="background:transparent; border:none; color:#888; font-size:24px; cursor:pointer; line-height:1; padding:0 5px; margin:0; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#888'" title="${sanitizeHTML(safeGetT('modal_btn_close') || 'Close')}">&times;</button>
                </div>

                <div style="padding: 20px; overflow-y: auto; flex: 1;">
                    
                    <div style="background:${confColor}1A; border-left:4px solid ${confColor}; padding:12px 16px; margin-bottom:20px; border-radius:6px;">
                        <b style="color:${confColor}; font-size: 14px;">${sanitizeHTML(confLabel)}</b>
                        <p style="font-size:13px; color:#d0d0d0; margin:8px 0 0 0; line-height: 1.5;">${safeNote}</p>
                    </div>
                    
                    <div style="overflow-x: auto; margin-bottom: 20px;">
                        <table style="width:100%; min-width:300px; color:#e0e0e0; border-collapse:collapse; margin:0;">
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_mat_steinmetz') || 'Material Steinmetz (k, α, β)')}</td><td style="${tdStyleR}">${safeK},<br>${safeAlpha},<br>${safeBeta}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_temp_coef') || 'Temperature Coefficient (K_t)')}</td><td style="${tdStyleR}">${safeKt}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_num_integral') || 'Numerical Integral (I_α)')}</td><td style="${tdStyleR}">${safeIa}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_ki_const') || 'Derived k_i Constant')}</td><td style="${tdStyleR}">${safeKi}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_delta_b') || 'ΔB (Peak-to-Peak, T)')}</td><td style="${tdStyleR}">${safeDeltaB}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_freq') || 'Frequency (kHz)')}</td><td style="${tdStyleR}">${safeFkhz}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_duty_used') || 'Used Duty Cycle (D)')}</td><td style="${tdStyleR}">${safeDUsed}</td></tr>
                            <tr><td style="${tdStyleL}">${sanitizeHTML(safeGetT('igse_waveform_factor') || 'Waveform Factor')}</td><td style="${tdStyleR}">${safeWaveForm}</td></tr>
                            <tr>
                                <td style="padding:16px 8px 10px 8px; color:#81c784; font-weight:bold; border:none; font-size: 14px;">${sanitizeHTML(safeGetT('igse_result_pv') || 'Result (Pv)')}</td>
                                <td style="text-align:right; padding:16px 8px 10px 8px; color:#81c784; font-weight:bold; border:none; font-size: 15px;">${safeFinalPv} mW/cm³</td>
                            </tr>
                        </table>
                    </div>
                    
                    <div style="padding: 12px; background: rgba(0,0,0,0.3); border-radius: 8px; border: 1px dashed #555;">
                        <p style="font-size:12px; color:#999; margin:0; line-height: 1.5;">
                            ${sanitizeHTML(safeGetT('igse_validation_note') || 'Validation: Measure the core surface temperature on the prototype with a thermal camera or thermocouple...')}
                        </p>
                    </div>

                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
};

window.render3DCore = async function (coreDataString) {
    try {
        await window.loadThreeJS();
    } catch (e) {
        alert(safeGetT('adv_3d_load_error') || "Failed to load 3D engine. Please check your internet connection.");
        return;
    }

    const coreData = JSON.parse(decodeURIComponent(coreDataString));
    const viewerDiv = document.getElementById("viewer3D");
    if (!viewerDiv) return;

    viewerDiv.style.display = "block";
    if (currentAnimationId !== null) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    if (currentScene) {
        currentScene.traverse(function (child) {
            if (child.isMesh) {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    if (Array.isArray(child.material)) child.material.forEach(mat => mat.dispose());
                    else child.material.dispose();
                }
            }
        });
    }

    if (currentRenderer) currentRenderer.dispose();
    while (viewerDiv.firstChild) viewerDiv.removeChild(viewerDiv.firstChild);

    const _tr = function (key, defaultText) {
        const translated = safeGetT(key);
        return translated === key ? defaultText : translated;
    };

    const cName = (coreData.name || "").toUpperCase();
    const structOverride = (coreData.customStructure || "").toLowerCase();
    let family = (coreData.family || "E").toUpperCase();

    if (structOverride === "toroid" || structOverride === "powder") {
        family = "T";
    } else if (structOverride === "ferrite") {
        if (cName.includes("PM")) family = "PM";
        else if (/^P\s*\d/.test(cName) || cName.includes("POT")) family = "P";
        else if (cName.includes("PQ")) family = "PQ";
        else if (cName.includes("RM")) family = "RM";
        else if (cName.includes("ETD")) family = "ETD";
        else if (cName.includes("EFD")) family = "EFD";
        else if (cName.includes("EP")) family = "EP";
        else if (cName.includes("ER") || cName.includes("EER")) family = "ER";
        else if (/^U\s*\d|^UR\s*\d/.test(cName)) family = "U";
        else family = "E";
    } else if (structOverride === "planar") {
        if (cName.includes("EQ")) family = "EQ";
        else if (cName.includes("ER")) family = "ER";
        else if (cName.includes("RM")) family = "RM";
        else family = "ELP";
    } else {
        if (cName.startsWith("T ") || cName.includes("TOROID")) family = "T";
        else if (cName.includes("ELP") || cName.includes("PLT") || cName.includes("E-LP")) family = "ELP";
        else if (cName.includes("EQ")) family = "EQ";
        else if (cName.includes("ER") || cName.includes("EER") || cName.startsWith("EC ")) family = "ER";
        else if (cName.includes("ETD")) family = "ETD";
        else if (cName.includes("EFD")) family = "EFD";
        else if (cName.includes("PQ")) family = "PQ";
        else if (cName.includes("RM")) family = "RM";
        else if (cName.includes("PM")) family = "PM";
        else if (cName.includes("EPX") || cName.includes("EPO") || /\bEP\s*\d/.test(cName)) family = "EP";
        else if (/^P\s*\d/.test(cName) || cName.includes("POT")) family = "P";
        else if (/^UR?\s*\d/.test(cName)) family = "U";
    }

    const isPlanarPCBView = (structOverride === "planar") ||
        (structOverride !== "ferrite" && structOverride !== "toroid" && structOverride !== "powder" &&
            window._pageType === "planar" && !["T", "PM", "P", "U"].includes(family));

    const nameHasUngapped = /\bungapped\b/i.test(coreData.name || "");
    const isPureTrafo = (coreData.componentType === "trafo" || coreData.componentType === "linear_trafo");
    let effectiveGapMm = parseFloat(coreData.gap_mm) || 0;
    if ((isPureTrafo && nameHasUngapped && !coreData.gap_is_builtin) || effectiveGapMm < 0.025) {
        effectiveGapMm = 0;
    }

    let titlePrefix = "3D: ";
    if (coreData.componentType === 'flyback' || coreData.componentType === 'trafo' || coreData.componentType === 'linear_trafo') {
        titlePrefix = _tr('adv_3d_prefix_trafo', "3D Trafo: ");
    } else if (coreData.componentType === 'coil') {
        titlePrefix = _tr('adv_3d_prefix_coil', "3D Bobin: ");
    }

    const t_controls = sanitizeHTML(_tr('adv_3d_controls', 'Rotate with mouse, zoom in/out with scroll wheel.'));
    const t_core = sanitizeHTML(
        family === "T"
            ? _tr('adv_3d_toroid_core', 'Toroidal Core')
            : _tr('adv_3d_core_halves', '2-piece Ferrite Core assembly')
    );
    const t_winding = sanitizeHTML(
        isPlanarPCBView
            ? _tr('adv_3d_planar_tracks', 'Planar Copper Tracks (Pri/Sec)')
            : _tr('adv_3d_winding', 'Winding (Copper/Enameled wire)')
    );
    const t_bobbin = sanitizeHTML(
        isPlanarPCBView
            ? _tr('adv_3d_planar_pcb', 'Multilayer FR4 PCB')
            : _tr('adv_3d_flange', 'Bobbin (Plastic Body)')
    );

    const gapVal = effectiveGapMm.toFixed(3);
    const gapLabel = coreData.gap_is_builtin
        ? _tr('adv_3d_gap_builtin', 'Air Gap (Datasheet)')
        : _tr('adv_3d_gap_calculated', 'Gerekli Air Gap');

    let gapHTML = '';
    if (effectiveGapMm > 0) {
        let extraGapInfo = "";
        if (coreData.gap_is_builtin && coreData.required_gap_mm > 0.025) {
            extraGapInfo = ` <span style="color:#aaa; font-size:11px; font-weight:normal;">(Required: ${coreData.required_gap_mm.toFixed(3)} mm)</span>`;
        }
        gapHTML = '<p style="margin:3px 0; color:#00AEEF;">🟦 <b>' + sanitizeHTML(gapLabel) + ': ' + sanitizeHTML(gapVal) + ' mm</b>' + extraGapInfo + '</p>';
    }

    const advMeasTitle = sanitizeHTML(_tr("adv_meas_title", "Ölçüm Araçları"));
    const advMeasOff = sanitizeHTML(_tr("adv_meas_off", "Kapat"));
    const advMeasPointDesc = sanitizeHTML(_tr("adv_meas_point_desc", "İki noktaya tıklayarak ölçüm yapın"));
    const advMeasPoint = sanitizeHTML(_tr("adv_meas_point", "Nokta"));
    const advMeasBoxDesc = sanitizeHTML(_tr("adv_meas_box_desc", "Dış boyutlar (X,Y,Z) ve Hacim"));
    const advMeasBox = sanitizeHTML(_tr("adv_meas_box", "Kutu"));
    const advMeasUnit = sanitizeHTML(_tr("adv_meas_unit", "Birim:"));
    const advMeasClear = sanitizeHTML(_tr("adv_meas_clear", "Temizle"));
    const advMeasModeOff = sanitizeHTML(_tr("adv_meas_mode_off", "Ölçüm Modu Kapalı"));
    const advEstWeightLabel = sanitizeHTML(_tr("adv_est_weight", "Tahmini Ağırlık:"));

    const bobbinLegendHtml = family === "T"
        ? ''
        : `<p style="margin:3px 0; color:${isPlanarPCBView ? '#4caf50' : '#888'};">${isPlanarPCBView ? '🟩' : '⚫'} <b>${t_bobbin}</b></p>`;

    viewerDiv.innerHTML =
        '<style>' +
        '.v3d-title { position:absolute; top:10px; left:10px; color:#ffb74d; margin:0; z-index:10; text-shadow: 1px 1px 2px #000; pointer-events:none; border:none; max-width: calc(100% - 270px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
        '.v3d-legend { position:absolute; bottom:10px; left:10px; background:rgba(18, 18, 18, 0.75); padding:10px; border-radius:8px; font-size:12px; color:#e0e0e0; z-index:10; pointer-events:none; border: 1px solid #333; backdrop-filter: blur(4px); max-width: 50%; }' +
        '.v3d-meas { position:absolute; top:10px; right:10px; background:rgba(18, 18, 18, 0.88); padding:10px; border-radius:8px; font-size:12px; color:#e0e0e0; z-index:20; border: 1px solid #444; backdrop-filter: blur(4px); box-shadow: 0 4px 6px rgba(0,0,0,0.5); width: 240px; box-sizing: border-box; }' +
        '@media (max-width: 768px) {' +
        '    #viewer3D { height: 450px !important; }' +
        '    .v3d-title { max-width: calc(100% - 20px); white-space: normal; font-size: 14px; top: 5px; left: 10px; }' +
        '    .v3d-legend { top: 45px; bottom: auto; max-width: calc(100% - 20px); font-size: 11px; padding: 8px; }' +
        '    .v3d-meas { top: auto; bottom: 10px; right: 10px; width: calc(100% - 20px); max-width: 400px; padding: 8px; font-size: 11px; }' +
        '}' +
        '</style>' +
        '<h4 class="v3d-title">' + sanitizeHTML(titlePrefix) + sanitizeHTML(coreData.name) + '</h4>' +
        '<div class="v3d-legend">' +
        '<p style="margin:0 0 6px 0; border-bottom:1px solid #444; padding-bottom:5px;">🖱️ <i>' + t_controls + '</i></p>' +
        '<p style="margin:3px 0; color:#aaa;">⬛ <b>' + t_core + '</b></p>' +
        '<p style="margin:3px 0; color:#d48246;">🟤 <b>' + t_winding + '</b></p>' +
        bobbinLegendHtml +
        gapHTML +
        '</div>' +
        '<div class="v3d-meas">' +
        '<div style="margin-bottom:8px; font-weight:bold; color:#ffb74d; border-bottom:1px solid #444; padding-bottom:4px;">📐 ' + advMeasTitle + '</div>' +
        '<div style="display:flex; gap:5px; margin-bottom:8px;">' +
        '<button id="btnMeasOff" style="flex:1; padding:4px; font-size:11px; background:#3f51b5; border:none; color:white; border-radius:3px; cursor:pointer;">' + advMeasOff + '</button>' +
        '<button id="btnMeasPoint" style="flex:1; padding:4px; font-size:11px; background:#333; border:1px solid #555; color:white; border-radius:3px; cursor:pointer;" title="' + advMeasPointDesc + '">' + advMeasPoint + '</button>' +
        '<button id="btnMeasBox" style="flex:1; padding:4px; font-size:11px; background:#333; border:1px solid #555; color:white; border-radius:3px; cursor:pointer;" title="' + advMeasBoxDesc + '">' + advMeasBox + '</button>' +
        '</div>' +
        '<div style="display:flex; gap:5px; margin-bottom:5px; align-items:center;">' +
        '<span style="color:#aaa;">' + advMeasUnit + '</span>' +
        '<select id="measUnit" style="background:#222; color:#fff; border:1px solid #555; border-radius:3px; padding:2px; font-size:11px; outline:none; cursor:pointer;">' +
        '<option value="mm">mm</option>' +
        '<option value="cm">cm</option>' +
        '</select>' +
        '<button id="btnMeasClear" style="padding:3px 8px; font-size:11px; background:#d32f2f; border:none; color:white; border-radius:3px; cursor:pointer; margin-left:auto;">' + advMeasClear + '</button>' +
        '</div>' +
        '<div id="measResult" style="margin-top:8px; color:#81c784; font-size:11px; min-height:36px; background:#111; padding:6px 8px; border-radius:4px; border:1px inset #333; display:flex; flex-direction:column; justify-content:center; gap:3px; box-sizing:border-box;">' + advMeasModeOff + '</div>' +
        '<div style="margin-top:8px; padding-top:6px; border-top:1px dashed #555; display:flex; justify-content:space-between; align-items:center;">' +
        '<span style="color:#aaa; font-weight:bold;">' + advEstWeightLabel + '</span>' +
        '<span id="estWeightDisp" style="color:#ffb74d; font-weight:bold; font-size:14px;">...</span>' +
        '</div>' +
        '</div>' +
        '<div id="measDistLabel" style="position:absolute; color:#000; background:#ffeb3b; padding:2px 6px; border-radius:4px; font-size:12px; font-weight:bold; pointer-events:none; display:none; transform:translate(-50%, -50%); z-index:30; box-shadow: 0 2px 4px rgba(0,0,0,0.5);"></div>';

    const viewW = viewerDiv.clientWidth || 720;
    const viewH = viewerDiv.clientHeight || 350;

    const scene = new THREE.Scene();
    currentScene = scene;

    const measurementGroup = new THREE.Group();
    scene.add(measurementGroup);

    const camera = new THREE.PerspectiveCamera(42, viewW / viewH, 0.1, 1500);
    window.currentCamera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    currentRenderer = renderer;
    renderer.setSize(viewW, viewH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    viewerDiv.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(25, 55, 45);
    const fillLight = new THREE.DirectionalLight(0x90caf9, 0.3);
    fillLight.position.set(-30, -25, -35);
    scene.add(ambientLight, dirLight, fillLight);

    // ------------------------------------------------------------
    // YARDIMCI GEOMETRİ FONKSİYONLARI (STADYUM / RACETRACK SARGI)
    // ------------------------------------------------------------
    function createRoundedRectShape(hx, hz, r) {
        const cr = Math.max(0.05, Math.min(r, hx * 0.95, hz * 0.95));
        const ix = hx - cr, iz = hz - cr;
        const shape = new THREE.Shape();
        shape.absarc(ix, iz, cr, 0, Math.PI / 2, false);
        shape.absarc(-ix, iz, cr, Math.PI / 2, Math.PI, false);
        shape.absarc(-ix, -iz, cr, Math.PI, 1.5 * Math.PI, false);
        shape.absarc(ix, -iz, cr, 1.5 * Math.PI, Math.PI * 2, false);
        shape.closePath();
        return shape;
    }

    // Dikdörtgen orta bacak etrafında köşelere saplanmayan analitik stadyum halka (Racetrack Tube)
    function createRacetrackTubeGeometry(hx, hz, rCorner, tubeR, segsPerArc = 10, radialSegs = 8) {
        const ringCenters = [];
        const corners = [
            { x: hx, z: hz, a0: 0, a1: Math.PI / 2 },
            { x: -hx, z: hz, a0: Math.PI / 2, a1: Math.PI },
            { x: -hx, z: -hz, a0: Math.PI, a1: 1.5 * Math.PI },
            { x: hx, z: -hz, a0: 1.5 * Math.PI, a1: 2 * Math.PI }
        ];
        corners.forEach(c => {
            for (let s = 0; s <= segsPerArc; s++) {
                const a = c.a0 + (s / segsPerArc) * (c.a1 - c.a0);
                const nx = Math.cos(a), nz = Math.sin(a);
                ringCenters.push({ cx: c.x + rCorner * nx, cz: c.z + rCorner * nz, nx, nz });
            }
        });
        ringCenters.push(ringCenters[0]);

        const positions = [];
        const normals = [];
        const indices = [];
        const M = ringCenters.length;

        for (let i = 0; i < M; i++) {
            const { cx, cz, nx, nz } = ringCenters[i];
            for (let j = 0; j <= radialSegs; j++) {
                const phi = (j / radialSegs) * Math.PI * 2;
                const cosP = Math.cos(phi), sinP = Math.sin(phi);
                positions.push(cx + tubeR * cosP * nx, tubeR * sinP, cz + tubeR * cosP * nz);
                normals.push(cosP * nx, sinP, cosP * nz);
            }
        }
        const stride = radialSegs + 1;
        for (let i = 0; i < M - 1; i++) {
            for (let j = 0; j < radialSegs; j++) {
                const a = i * stride + j;
                const b = (i + 1) * stride + j;
                const c = (i + 1) * stride + (j + 1);
                const d = i * stride + (j + 1);
                indices.push(a, d, b, b, d, c);
            }
        }
        const geom = new THREE.BufferGeometry();
        geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        geom.setIndex(indices);
        return geom;
    }

    // ------------------------------------------------------------
    // BOYUT NORMALİZASYONU (IEC 62317 / OpenMagnetics D vs F Çözümü)
    // ------------------------------------------------------------
    let rawA = parseFloat(coreData.dim_A) || 0;
    let rawB = parseFloat(coreData.dim_B) || 0;
    let rawC = parseFloat(coreData.dim_C) || 0;
    let rawD = parseFloat(coreData.dim_D) || 0;
    let rawE = parseFloat(coreData.dim_E) || 0;
    let rawF = parseFloat(coreData.dim_F) || 0;
    if (rawA > 0 && rawA < 1.0) {
        rawA *= 1000; rawB *= 1000; rawC *= 1000; rawD *= 1000; rawE *= 1000; rawF *= 1000;
    }

    const coreGroup = new THREE.Group();
    const coreMat = new THREE.MeshStandardMaterial({ color: 0x30343b, roughness: 0.55, metalness: 0.48 });
    const priMat = new THREE.MeshStandardMaterial({ color: 0xc87533, roughness: 0.35, metalness: 0.78 });
    const secMat = new THREE.MeshStandardMaterial({ color: 0x9e2a2b, roughness: 0.42, metalness: 0.65 });

    let totalCopperVolumeMm3 = 0;
    let coreMaterialVolMm3 = 0;
    let maxSceneDim = 40;

    // ============================================================
    // DURUM 1: TOROID NÜVE GÖRÜNTÜLEMESİ
    // ============================================================
    if (family === "T") {
        const tMatch = cName.match(/T\s*([\d.]+)\s*\/\s*([\d.]+)\s*\/\s*([\d.]+)/);
        const OD = rawA > 0 ? rawA : (tMatch ? parseFloat(tMatch[1]) : 30);
        const ID = (rawB > 0 && rawB < OD * 0.9) ? rawB : (tMatch ? parseFloat(tMatch[2]) : OD * 0.55);
        const HT = rawC > 0 ? rawC : (tMatch ? parseFloat(tMatch[3]) : OD * 0.35);

        const rOut = OD / 2;
        const rIn = Math.max(1.0, Math.min(ID / 2, rOut * 0.85));

        const tShape = new THREE.Shape();
        tShape.absarc(0, 0, rOut, 0, Math.PI * 2, false);
        const tHole = new THREE.Path();
        tHole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
        tShape.holes.push(tHole);

        const tGeom = new THREE.ExtrudeGeometry(tShape, { depth: HT, bevelEnabled: true, bevelThickness: Math.min(0.4, HT * 0.06), bevelSize: Math.min(0.3, (rOut - rIn) * 0.06), bevelSegments: 2, curveSegments: 48 });
        tGeom.rotateX(Math.PI / 2);
        tGeom.translate(0, HT / 2, 0);
        const toroidMat = new THREE.MeshStandardMaterial({ color: 0x2b4c7e, roughness: 0.45, metalness: 0.3 });
        coreGroup.add(new THREE.Mesh(tGeom, toroidMat));

        coreMaterialVolMm3 = Math.PI * (rOut * rOut - rIn * rIn) * HT;

        const nTurns = Math.min(90, Math.max(4, coreData.n1_calc || coreData.n1 || 18));
        const maxWireD = Math.min(2.0, (2 * Math.PI * rIn * 0.78) / nTurns);
        const wireR = Math.max(0.12, maxWireD / 2);
        const turnLoopGeom = createRacetrackTubeGeometry((rOut - rIn) / 2 + 0.15, HT / 2 + 0.15, wireR * 1.15, wireR, 6, 7);
        turnLoopGeom.rotateX(Math.PI / 2);

        const rMid = (rOut + rIn) / 2;
        for (let i = 0; i < nTurns; i++) {
            const ang = (i / nTurns) * Math.PI * 2;
            const turnMesh = new THREE.Mesh(turnLoopGeom, priMat);
            turnMesh.position.set(rMid * Math.cos(ang), 0, rMid * Math.sin(ang));
            turnMesh.rotation.y = -ang;
            coreGroup.add(turnMesh);
        }
        const loopPerim = 2 * ((rOut - rIn) + HT) + 2 * Math.PI * wireR;
        totalCopperVolumeMm3 = nTurns * (Math.PI * wireR * wireR) * loopPerim;
        maxSceneDim = Math.max(OD, HT * 2);
    }
    // ============================================================
    // DURUM 2: E, ELP, EFD, ETD, ER, EQ, PQ, RM, PM, EP, P NÜVELER
    // ============================================================
    else {
        const isRoundCenter = ["ETD", "RM", "PQ", "PM", "ER", "EP", "EQ", "P"].includes(family);
        const isPotCore = (family === "PM" || family === "P");
        const isUCore = (family === "U");
        const Ae_mm2 = parseFloat(coreData.Ae_mm2) || 0;

        let A = rawA > 0 ? rawA : 38;
        let C = isPotCore ? A : (rawC > 0 ? rawC : (Ae_mm2 > 0 ? Math.max(4.5, Math.sqrt(Ae_mm2) * 1.15) : A * 0.48));

        // Yarı-yükseklik (halfB) tespiti: Veritabanında B bazen tek yarı, bazen montajlı çift yüksekliğidir
        let halfB = rawB > 0 ? rawB : (A * 0.35);
        let bWasFullHeight = false;
        const slashNums = cName.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?/);
        if (coreData.isCustom && isPlanarPCBView && rawB > 0) {
            // Custom Planar formunda B = Set Yükseklik (tam yükseklik), F = Pencere Yüksekliği (tam pencere)
            halfB = rawB / 2;
            bWasFullHeight = true;
        } else if (slashNums) {
            const n2_name = parseFloat(slashNums[2]);
            if (isPotCore || ["PQ", "EQ", "RM"].includes(family)) {
                if (n2_name > 0 && rawB > n2_name * 0.72) { halfB = rawB / 2; bWasFullHeight = true; }
            } else if (family === "ELP" && rawB > n2_name * 1.45) {
                halfB = rawB / 2; bWasFullHeight = true;
            }
        }

        const expCenterW = isRoundCenter
            ? (Ae_mm2 > 0 ? 2 * Math.sqrt(Ae_mm2 / Math.PI) : A * 0.36)
            : ((Ae_mm2 > 0 && C > 0) ? (Ae_mm2 / C) : (rawE > 0 && rawE < A ? A - rawE : A * 0.28));

        let winSpanE = rawE;
        let cand1 = rawF, cand2 = rawD;
        if (rawD > rawE && rawD >= A * 0.52 && rawD <= A * 0.94) {
            winSpanE = rawD; cand1 = rawE; cand2 = rawF;
        }
        if (winSpanE <= 0 || winSpanE >= A * 0.95 || winSpanE <= A * 0.38) {
            winSpanE = A - Math.min(A * 0.38, Math.max(A * 0.14, expCenterW * 0.65));
        }

        let centerW = expCenterW;
        let legHeight = 0;
        if (coreData.isCustom) {
            centerW = rawD > 0 ? rawD : expCenterW;
            if (rawF > 0) {
                legHeight = isPlanarPCBView ? (rawF / 2) : (rawF >= halfB * 0.92 ? rawF / 2 : rawF);
            }
        } else if (cand1 > 0 && cand2 > 0) {
            const dHalf = (bWasFullHeight && cand2 > halfB * 0.92) ? cand2 / 2 : cand2;
            const fHalf = (bWasFullHeight && cand1 > halfB * 0.92) ? cand1 / 2 : cand1;
            const errStd = Math.abs(cand1 - expCenterW) + (dHalf >= halfB * 0.94 ? 50 : 0);
            const errSwp = Math.abs(cand2 - expCenterW) + (fHalf >= halfB * 0.94 ? 50 : 0);
            if (errStd <= errSwp) { centerW = cand1; legHeight = dHalf; }
            else { centerW = cand2; legHeight = fHalf; }
        } else if (cand2 > 0) {
            centerW = expCenterW;
            legHeight = (cand2 < halfB * 0.9) ? cand2 : (cand2 / 2 < halfB * 0.88 ? cand2 / 2 : 0);
        }

        centerW = Math.max(A * 0.14, Math.min(centerW, winSpanE - 1.4, A * 0.56));
        winSpanE = Math.max(centerW + 1.4, Math.min(winSpanE, A * 0.92));

        const outerLegThick = Math.max(0.8, (A - winSpanE) / 2);
        const centerDepth = isRoundCenter ? centerW : C;

        if (legHeight >= halfB * 0.90 && (legHeight / 2) >= halfB * 0.35) legHeight /= 2;
        const defaultBackThick = Math.min(halfB * 0.44, Math.max(halfB * 0.18, outerLegThick * 0.9));
        if (legHeight <= 0 || legHeight >= halfB * 0.88 || legHeight < halfB * 0.25) {
            legHeight = halfB - defaultBackThick;
        }
        const backPlateThick = halfB - legHeight;

        const isPlanarEPLT = isPlanarPCBView && (document.getElementById('coreAssemblyType')?.value === 'EPLT');
        const effectiveWinHalfH = isPlanarEPLT ? (legHeight * 0.55) : legHeight;
        const visualGap = effectiveGapMm > 0 ? Math.min(effectiveWinHalfH * 0.42, Math.max(effectiveGapMm, effectiveWinHalfH * 0.05)) : 0;
        const activeLegHeight = Math.max(0.15, effectiveWinHalfH - (visualGap / 2));
        const isDistributedGap = /distributed/i.test(coreData.name || "");

        const useCurvedSideWings = ["PQ", "EQ", "RM"].includes(family) || (isPlanarPCBView && family === "ER");

        function ensureCCW2DLocal(pts) {
            let area = 0;
            for (let i = 0; i < pts.length; i++) {
                const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
                area += p1[0] * p2[1] - p2[0] * p1[1];
            }
            return area >= 0 ? pts : pts.slice().reverse();
        }

        // Yan bacak poligonları: hem ferrit çizimi (tol=0) hem PCB kesimi (tol>0) aynı geometriyi kullanır
        function computeCurvedWingPolygons(tol = 0) {
            const hw = A / 2 + tol;
            const hd = C / 2 + tol;
            const rCav = Math.max(centerW / 2 + 0.6, Math.min(winSpanE / 2, Math.hypot(hw, hd) * 0.92) - tol);
            const xOpen = Math.min(rCav - 0.25, Math.max(centerW * 0.56, hd * 0.62) + tol * 0.5);
            const zLim = Math.min(hd, Math.sqrt(Math.max(0.2, rCav * rCav - xOpen * xOpen)));
            const out = [];
            [-1, 1].forEach(side => {
                const pts = [];
                const steps = 18;
                for (let i = 0; i <= steps; i++) {
                    const z = -zLim + (2 * zLim * i) / steps;
                    const xArc = side * Math.sqrt(Math.max(0, rCav * rCav - z * z));
                    pts.push([xArc, z]);
                }
                if (family === "RM") {
                    const tipZ = hd * 0.58;
                    pts.push([side * xOpen, hd * 0.92]);
                    pts.push([side * hw, tipZ]);
                    pts.push([side * hw, -tipZ]);
                    pts.push([side * xOpen, -hd * 0.92]);
                } else {
                    pts.push([side * xOpen, hd]);
                    pts.push([side * hw, hd]);
                    pts.push([side * hw, -hd]);
                    pts.push([side * xOpen, -hd]);
                }
                out.push(pts);
            });
            return out;
        }

        function shapeFromPts(pts) {
            const ccw = ensureCCW2DLocal(pts);
            const sh = new THREE.Shape();
            sh.moveTo(ccw[0][0], ccw[0][1]);
            for (let i = 1; i < ccw.length; i++) sh.lineTo(ccw[i][0], ccw[i][1]);
            sh.closePath();
            return sh;
        }

        function extrudeYShape(shape, height, yCenter) {
            const geom = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 36 });
            geom.rotateX(Math.PI / 2);
            geom.translate(0, yCenter + height / 2, 0);
            return new THREE.Mesh(geom, coreMat);
        }

        // AİLEYE ÖZEL GERÇEK FERRİT NÜVE YARISI OLUŞTURUCU
        function createCoreHalf(isTop, isFlatPlate = false) {
            const halfGroup = new THREE.Group();
            const dir = isTop ? 1 : -1;
            const winH = effectiveWinHalfH;
            const fullLegH = isPlanarEPLT ? (winH * 2) : winH;
            const centerH = isPlanarEPLT ? Math.max(0.2, fullLegH - visualGap) : activeLegHeight;
            const outerLegH = isDistributedGap ? centerH : fullLegH;
            const outerLegY = isPlanarEPLT
                ? (isDistributedGap ? (winH - outerLegH / 2) : 0)
                : dir * (isDistributedGap ? (winH - activeLegHeight / 2) : (winH / 2));
            const centerLegY = isPlanarEPLT
                ? (winH - centerH / 2)
                : dir * (winH - activeLegHeight / 2);

            if (isPotCore) {
                const rOut = A / 2;
                const rCav = winSpanE / 2;
                const slotHalfAngle = family === "PM" ? 0.44 : 0.30;

                const backShape = new THREE.Shape();
                backShape.absarc(0, 0, rOut, 0, Math.PI * 2, false);
                if (rawC > 0 && rawC < A * 0.25) {
                    const cHole = new THREE.Path();
                    cHole.absarc(0, 0, Math.min(rawC / 2, centerW * 0.28), 0, Math.PI * 2, true);
                    backShape.holes.push(cHole);
                }
                halfGroup.add(extrudeYShape(backShape, backPlateThick, dir * (winH + backPlateThick / 2)));

                if (!isFlatPlate) {
                    [0, Math.PI].forEach(baseAng => {
                        const a1 = baseAng + slotHalfAngle;
                        const a2 = baseAng + Math.PI - slotHalfAngle;
                        const wallShape = new THREE.Shape();
                        wallShape.absarc(0, 0, rOut, a1, a2, false);
                        wallShape.absarc(0, 0, rCav, a2, a1, true);
                        wallShape.closePath();
                        halfGroup.add(extrudeYShape(wallShape, outerLegH, outerLegY));
                    });

                    if (rawC > 0 && rawC < centerW * 0.55) {
                        const cShape = new THREE.Shape();
                        cShape.absarc(0, 0, centerW / 2, 0, Math.PI * 2, false);
                        const hPath = new THREE.Path();
                        hPath.absarc(0, 0, rawC / 2, 0, Math.PI * 2, true);
                        cShape.holes.push(hPath);
                        halfGroup.add(extrudeYShape(cShape, centerH, centerLegY));
                    } else {
                        const cMesh = new THREE.Mesh(new THREE.CylinderGeometry(centerW / 2, centerW / 2, centerH, 40), coreMat);
                        cMesh.position.y = centerLegY;
                        halfGroup.add(cMesh);
                    }
                }
            } else if (isUCore) {
                const legW = Math.max(outerLegThick * 1.6, (A - winSpanE) / 2);
                const backMesh = new THREE.Mesh(new THREE.BoxGeometry(A, backPlateThick, C), coreMat);
                backMesh.position.y = dir * (winH + backPlateThick / 2);
                halfGroup.add(backMesh);

                if (!isFlatPlate) {
                    const isUR = cName.startsWith("UR");
                    const uLegGeom = isUR
                        ? new THREE.CylinderGeometry(legW / 2, legW / 2, centerH, 32)
                        : new THREE.BoxGeometry(legW, centerH, C);
                    const lLeg = new THREE.Mesh(uLegGeom, coreMat);
                    lLeg.position.set(-(A / 2 - legW / 2), centerLegY, 0);
                    const rLeg = new THREE.Mesh(uLegGeom, coreMat);
                    rLeg.position.set((A / 2 - legW / 2), centerLegY, 0);
                    halfGroup.add(lLeg, rLeg);
                }
            } else if (useCurvedSideWings) {
                const hw = A / 2, hd = C / 2;
                const backShape = family === "RM"
                    ? (() => {
                        const s = new THREE.Shape();
                        const cut = Math.min(hw, hd) * 0.34;
                        s.moveTo(-hw + cut, -hd); s.lineTo(hw - cut, -hd); s.lineTo(hw, -hd + cut);
                        s.lineTo(hw, hd - cut); s.lineTo(hw - cut, hd); s.lineTo(-hw + cut, hd);
                        s.lineTo(-hw, hd - cut); s.lineTo(-hw, -hd + cut); s.closePath();
                        return s;
                    })()
                    : createRoundedRectShape(hw, hd, Math.min(hw, hd) * 0.14);

                halfGroup.add(extrudeYShape(backShape, backPlateThick, dir * (winH + backPlateThick / 2)));

                if (!isFlatPlate) {
                    computeCurvedWingPolygons(0).forEach(pts => {
                        halfGroup.add(extrudeYShape(shapeFromPts(pts), outerLegH, outerLegY));
                    });
                    const cMesh = new THREE.Mesh(new THREE.CylinderGeometry(centerW / 2, centerW / 2, centerH, 36), coreMat);
                    cMesh.position.y = centerLegY;
                    halfGroup.add(cMesh);
                }
            } else {
                const backMesh = new THREE.Mesh(new THREE.BoxGeometry(A, backPlateThick, C), coreMat);
                backMesh.position.y = dir * (winH + backPlateThick / 2);
                halfGroup.add(backMesh);

                if (!isFlatPlate) {
                    const centerLegGeom = isRoundCenter
                        ? new THREE.CylinderGeometry(centerW / 2, centerW / 2, centerH, 36)
                        : new THREE.BoxGeometry(centerW, centerH, centerDepth);
                    const centerMesh = new THREE.Mesh(centerLegGeom, coreMat);
                    centerMesh.position.y = centerLegY;
                    halfGroup.add(centerMesh);

                    const outerLegGeom = new THREE.BoxGeometry(outerLegThick, outerLegH, C);
                    const leftLeg = new THREE.Mesh(outerLegGeom, coreMat);
                    leftLeg.position.set(-(A / 2 - outerLegThick / 2), outerLegY, 0);
                    const rightLeg = new THREE.Mesh(outerLegGeom, coreMat);
                    rightLeg.position.set((A / 2 - outerLegThick / 2), outerLegY, 0);
                    halfGroup.add(leftLeg, rightLeg);

                    if (family === "EP") {
                        const rearWall = new THREE.Mesh(new THREE.BoxGeometry(A - 2 * outerLegThick, outerLegH, outerLegThick), coreMat);
                        rearWall.position.set(0, outerLegY, -(C / 2 - outerLegThick / 2));
                        halfGroup.add(rearWall);
                    }
                }
            }
            return halfGroup;
        }

        coreGroup.add(createCoreHalf(true, false), createCoreHalf(false, isPlanarEPLT));

        const backArea = isPotCore ? (Math.PI * Math.pow(A / 2, 2)) : (A * C);
        const centerArea = isUCore ? 0 : (isRoundCenter ? (Math.PI * Math.pow(centerW / 2, 2)) : (centerW * centerDepth));
        coreMaterialVolMm3 = 2 * (backArea * backPlateThick + centerArea * activeLegHeight + 2 * outerLegThick * C * (isDistributedGap ? activeLegHeight : effectiveWinHalfH));

        if (effectiveGapMm > 0 && !isUCore) {
            const gapW = isDistributedGap ? (A * 1.02) : (centerW * 1.10);
            const gapD = isDistributedGap ? (C * 1.02) : (isRoundCenter ? centerW * 1.10 : centerDepth * 1.04);
            const gapGeom = (isRoundCenter && !isDistributedGap) || (isPotCore && isDistributedGap)
                ? new THREE.CylinderGeometry(gapW / 2, gapW / 2, Math.max(visualGap, centerW * 0.05), 32)
                : new THREE.BoxGeometry(gapW, Math.max(visualGap, centerW * 0.05), gapD);
            const gapMat = new THREE.MeshStandardMaterial({
                color: 0x00AEEF, transparent: true, opacity: 0.55, emissive: 0x00AEEF, emissiveIntensity: 0.45
            });
            const gapMesh = new THREE.Mesh(gapGeom, gapMat);
            if (isPlanarEPLT) gapMesh.position.y = -(effectiveWinHalfH - visualGap / 2);
            gapMesh.name = "visualGapMarker";
            coreGroup.add(gapMesh);
        }

        const n1 = Math.max(1, coreData.n1_calc || coreData.n1 || 12);
        const n2 = Math.max(1, coreData.n2_calc || coreData.n2 || Math.max(2, Math.round(n1 / 2)));
        const windowWidthSingle = isUCore ? Math.max(1.5, (winSpanE) / 2.2) : (winSpanE - centerW) / 2;
        const windowHeightTotal = effectiveWinHalfH * 2;
        const isTrafoLike = (coreData.componentType === 'trafo' || coreData.componentType === 'flyback' || coreData.componentType === 'linear_trafo');

        if (isPlanarPCBView) {
            // PLANAR FR4 PCB + ÇOK KATMANLI SPIRAL + DIŞ PED/VIA MOTORU
            const slotTol = 0.15;
            const pcbLayersUI = Math.max(2, parseInt(document.getElementById('pcbLayers')?.value, 10) || 4);
            const copperOzUI = Math.max(0.5, parseFloat(document.getElementById('copperOz')?.value) || 2);
            const S_ui = Math.max(0.08, parseFloat(document.getElementById('traceSpacing')?.value) || 0.25);
            const clr_ui = Math.max(0.15, parseFloat(document.getElementById('coreClearance')?.value) || 0.55);
            const prepreg_ui = Math.max(0.06, parseFloat(document.getElementById('prepregThickness')?.value) || 0.20);
            const spiralShapeUI = document.getElementById('spiralShape')?.value || (isRoundCenter ? 'circular' : 'stadium');
            const interleavingUI = document.getElementById('interleavingMode')?.value || 'interleaved';
            const secConnUI = document.getElementById('secConnectionMode')?.value || 'parallel';

            const cuThickReal = copperOzUI * 0.035;
            const cuThickVis = Math.min(0.14, Math.max(0.05, cuThickReal));
            const estPcbThick = pcbLayersUI * cuThickReal + (pcbLayersUI - 1) * prepreg_ui + 0.10;
            const pcbThick = Math.min(windowHeightTotal * 0.85, Math.max(1.0, estPcbThick));

            // planar.js yüklüyse aynı buildPlanarFootprintLayout motorunu kullan (SVG / KiCad ile 1:1 eşit)
            let fpLayout = null;
            if (typeof window.buildPlanarFootprintLayout === 'function' &&
                typeof window.planPlanarWindings === 'function' &&
                typeof window.buildRoleSequence === 'function') {
                try {
                    const compModeP = isTrafoLike ? 'transformer' : 'inductor_core';
                    const physBridgeW = Math.max(0.6, (winSpanE - centerW) / 2 - 2 * slotTol);
                    const usableWinW = Math.max(0.4, physBridgeW - 2 * clr_ui);
                    const planObj = window.planPlanarWindings(compModeP, pcbLayersUI, n1, n2, secConnUI);
                    const roles = window.buildRoleSequence(planObj.priLayers, planObj.secLayers, interleavingUI, compModeP);
                    const maxTPri = Math.max(...planObj.priPlan.turnsList);
                    const maxTSec = compModeP === 'transformer' ? Math.max(...planObj.secPlan.turnsList) : 0;
                    const W_pri = Math.max(0.15, Math.floor(((usableWinW - Math.max(0, maxTPri - 1) * S_ui) / Math.max(1, maxTPri)) * 20) / 20);
                    const W_sec = compModeP === 'transformer'
                        ? Math.max(0.20, Math.floor(((usableWinW - Math.max(0, maxTSec - 1) * S_ui) / Math.max(1, maxTSec)) * 20) / 20)
                        : 0;
                    let pSeq = 0, sSeq = 0;
                    const layersList = roles.map((r) => {
                        const isPri = (r === 'P');
                        const turns = isPri ? (planObj.priPlan.turnsList[pSeq++] || 1) : (planObj.secPlan.turnsList[sSeq++] || 1);
                        return { isPri, turns, W: isPri ? W_pri : W_sec };
                    });
                    const synthState = {
                        mode: compModeP,
                        core: {
                            family: family,
                            centerShape: isRoundCenter ? 'round' : 'rect',
                            A: A, C: C, Dx: centerW, Dy: isRoundCenter ? centerW : C,
                            E: winSpanE, E_min: Math.min(winSpanE, Math.max(centerW + 1.5, C * 0.78)),
                            G: family === 'RM' ? A : undefined,
                            W_open: family === 'RM' ? Math.min(winSpanE * 0.78, Math.max(centerW * 1.12, C * 0.55)) : undefined
                        },
                        layersList,
                        priPlan: planObj.priPlan,
                        secPlan: planObj.secPlan,
                        W_pri_mm: W_pri,
                        W_sec_mm: W_sec,
                        S_mm: S_ui,
                        clearance_mm: clr_ui,
                        spiralShape: isRoundCenter && spiralShapeUI === 'stadium' ? 'circular' : spiralShapeUI,
                        Dx_cut: centerW + 2 * slotTol,
                        Dy_cut: (isRoundCenter ? centerW : C) + 2 * slotTol
                    };
                    fpLayout = window.buildPlanarFootprintLayout(synthState);
                } catch (e) {
                    console.warn('Planar 3D layout fallback:', e);
                    fpLayout = null;
                }
            }

            const boardMinX = fpLayout ? Math.min(-A / 2 - 2.2, fpLayout.bounds.minX) : -(A / 2 + Math.max(2.0, A * 0.08));
            const boardMaxX = fpLayout ? Math.max(A / 2 + 2.2, fpLayout.bounds.maxX) : +(A / 2 + Math.max(2.0, A * 0.08));
            const boardMinY = fpLayout ? Math.min(-C / 2 - 2.2, fpLayout.bounds.minY) : -(C / 2 + Math.max(4.0, windowWidthSingle * 1.6));
            const boardMaxY = fpLayout ? Math.max(C / 2 + 2.2, fpLayout.bounds.maxY) : +(C / 2 + Math.max(4.0, windowWidthSingle * 1.6));

            const boardShape = new THREE.Shape();
            boardShape.moveTo(boardMinX, boardMinY);
            boardShape.lineTo(boardMaxX, boardMinY);
            boardShape.lineTo(boardMaxX, boardMaxY);
            boardShape.lineTo(boardMinX, boardMaxY);
            boardShape.closePath();

            // Merkez bacak kesimi
            if (isRoundCenter) {
                const cHole = new THREE.Path();
                cHole.absarc(0, 0, centerW / 2 + slotTol, 0, Math.PI * 2, true);
                boardShape.holes.push(cHole);
            } else {
                const cHole = new THREE.Path();
                const hw = centerW / 2 + slotTol, hd = centerDepth / 2 + slotTol;
                cHole.moveTo(-hw, -hd); cHole.lineTo(-hw, hd); cHole.lineTo(hw, hd); cHole.lineTo(hw, -hd); cHole.closePath();
                boardShape.holes.push(cHole);
            }

            // Yan bacak kesimleri (EQ / RM / ER için kavisli kanatlarla birebir eşleşir!)
            if (useCurvedSideWings) {
                computeCurvedWingPolygons(slotTol).forEach(pts => {
                    const cwPts = ensureCCW2DLocal(pts).slice().reverse();
                    const hPath = new THREE.Path();
                    hPath.moveTo(cwPts[0][0], cwPts[0][1]);
                    for (let i = 1; i < cwPts.length; i++) hPath.lineTo(cwPts[i][0], cwPts[i][1]);
                    hPath.closePath();
                    boardShape.holes.push(hPath);
                });
            } else {
                const addLegSlot = (xMin, xMax, zHalf) => {
                    const slot = new THREE.Path();
                    slot.moveTo(xMin, -zHalf); slot.lineTo(xMin, zHalf); slot.lineTo(xMax, zHalf); slot.lineTo(xMax, -zHalf); slot.closePath();
                    boardShape.holes.push(slot);
                };
                addLegSlot(-A / 2 - slotTol, -winSpanE / 2 + slotTol, C / 2 + slotTol);
                addLegSlot(winSpanE / 2 - slotTol, A / 2 + slotTol, C / 2 + slotTol);
            }

            const pcbGeom = new THREE.ExtrudeGeometry(boardShape, { depth: pcbThick, bevelEnabled: false });
            pcbGeom.rotateX(Math.PI / 2);
            pcbGeom.translate(0, pcbThick / 2, 0);
            const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0e6333, roughness: 0.45, metalness: 0.15 });
            coreGroup.add(new THREE.Mesh(pcbGeom, pcbMat));

            if (fpLayout) {
                const buildTraceRibbon = (pts, yCenter, width, thickness, material) => {
                    const clean = [];
                    for (let i = 0; i < pts.length; i++) {
                        if (!clean.length || Math.hypot(pts[i][0] - clean[clean.length - 1][0], pts[i][1] - clean[clean.length - 1][1]) > 1e-4) {
                            clean.push(pts[i]);
                        }
                    }
                    if (clean.length < 2) return null;
                    const g = new THREE.Group();
                    const halfW = Math.max(0.08, width / 2);
                    const halfT = Math.max(0.02, thickness / 2);
                    const makeStrip = (arr) => {
                        const pos = [], idxArr = [], left = [], right = [];
                        for (let i = 0; i < arr.length; i++) {
                            const prev = arr[Math.max(0, i - 1)];
                            const next = arr[Math.min(arr.length - 1, i + 1)];
                            let tx = next[0] - prev[0], tz = next[1] - prev[1];
                            const len = Math.hypot(tx, tz) || 1;
                            tx /= len; tz /= len;
                            left.push([arr[i][0] - tz * halfW, arr[i][1] + tx * halfW]);
                            right.push([arr[i][0] + tz * halfW, arr[i][1] - tx * halfW]);
                        }
                        const yTop = yCenter + halfT, yBot = yCenter - halfT;
                        for (let i = 0; i < arr.length; i++) {
                            pos.push(left[i][0], yTop, left[i][1], right[i][0], yTop, right[i][1], left[i][0], yBot, left[i][1], right[i][0], yBot, right[i][1]);
                        }
                        for (let i = 0; i < arr.length - 1; i++) {
                            const a = i * 4, b = (i + 1) * 4;
                            idxArr.push(a, b, a + 1, a + 1, b, b + 1, a + 2, a + 3, b + 2, a + 3, b + 3, b + 2, a, a + 2, b, a + 2, b + 2, b, a + 1, b + 1, a + 3, a + 3, b + 1, b + 3);
                        }
                        const bg = new THREE.BufferGeometry();
                        bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
                        bg.setIndex(idxArr);
                        bg.computeVertexNormals();
                        return new THREE.Mesh(bg, material);
                    };

                    const capGeom = new THREE.CylinderGeometry(halfW, halfW, thickness, 14);
                    const addCap = (pt) => {
                        const c = new THREE.Mesh(capGeom, material);
                        c.position.set(pt[0], yCenter, pt[1]);
                        g.add(c);
                    };

                    if (clean.length <= 12) {
                        for (let i = 1; i < clean.length; i++) g.add(makeStrip([clean[i - 1], clean[i]]));
                        clean.forEach(addCap);
                    } else {
                        g.add(makeStrip(clean));
                        addCap(clean[0]);
                        addCap(clean[clean.length - 1]);
                    }
                    return g;
                };

                const planarSecMat = new THREE.MeshStandardMaterial({ color: 0x2979ff, roughness: 0.3, metalness: 0.78, side: THREE.DoubleSide });
                const padGoldMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.25, metalness: 0.9 });
                const viaPriMat = new THREE.MeshStandardMaterial({ color: 0xffb74d, roughness: 0.28, metalness: 0.85 });
                const viaSecMat = new THREE.MeshStandardMaterial({ color: 0x4fc3f7, roughness: 0.28, metalness: 0.82 });
                const drillMat = new THREE.MeshStandardMaterial({ color: 0x050b12, roughness: 0.95, metalness: 0.0 });
                const totalL = Math.max(1, fpLayout.layers.length);

                fpLayout.layers.forEach((l) => {
                    let yCenter;
                    if (totalL === 1 || l.idx === 0) yCenter = pcbThick / 2 + cuThickVis / 2;
                    else if (l.idx === totalL - 1) yCenter = -pcbThick / 2 - cuThickVis / 2;
                    else yCenter = (pcbThick / 2 - cuThickVis) * (1 - 2 * (l.idx / (totalL - 1)));

                    const mat = l.isSec ? planarSecMat : priMat;
                    l.segments.forEach((seg) => {
                        if (!seg.pts || seg.pts.length < 2) return;
                        const rib = buildTraceRibbon(seg.pts, yCenter, seg.width, cuThickVis, mat);
                        if (rib) coreGroup.add(rib);
                        let segLen = 0;
                        for (let i = 1; i < seg.pts.length; i++) {
                            segLen += Math.hypot(seg.pts[i][0] - seg.pts[i - 1][0], seg.pts[i][1] - seg.pts[i - 1][1]);
                        }
                        totalCopperVolumeMm3 += segLen * seg.width * cuThickReal;
                    });
                });

                const addHole3D = (item, ringMat, isTerm) => {
                    const hOuter = isTerm ? (pcbThick + cuThickVis * 2.8) : (pcbThick + cuThickVis * 1.6);
                    const outerM = new THREE.Mesh(new THREE.CylinderGeometry(item.size / 2, item.size / 2, hOuter, 20), ringMat);
                    outerM.position.set(item.x, 0, item.y);
                    const drillM = new THREE.Mesh(new THREE.CylinderGeometry(item.drill / 2, item.drill / 2, hOuter + 0.04, 16), drillMat);
                    drillM.position.set(item.x, 0, item.y);
                    coreGroup.add(outerM, drillM);
                };
                fpLayout.internalVias.forEach(v => addHole3D(v, v.isSec ? viaSecMat : viaPriMat, false));
                fpLayout.terminalPads.forEach(p => addHole3D(p, padGoldMat, true));
            } else {
                // Fallback (planar.js yüklü değilse): çok katmanlı iz + gerçekçi bakır hacmi
                const usableTrackSpan = Math.max(0.6, windowWidthSingle - 2 * slotTol - 2 * clr_ui);
                const priTurnsVis = Math.min(8, Math.max(2, Math.ceil(n1 / 2)));
                const trackPitch = usableTrackSpan / priTurnsVis;
                const trackW = Math.max(0.18, trackPitch * 0.68);
                const hx = isRoundCenter ? 0 : (centerW / 2 + slotTol);
                const hz = isRoundCenter ? 0 : (centerDepth / 2 + slotTol);
                const baseR = isRoundCenter ? (centerW / 2 + slotTol + clr_ui) : clr_ui;

                for (let t = 0; t < priTurnsVis; t++) {
                    const rOff = baseR + trackW / 2 + t * trackPitch;
                    const trGeom = createRacetrackTubeGeometry(hx, hz, rOff, trackW / 2, 10, 6);
                    trGeom.scale(1, 0.18, 1);
                    const topTrack = new THREE.Mesh(trGeom, priMat);
                    topTrack.position.y = pcbThick / 2 + cuThickVis / 2;
                    const botTrack = new THREE.Mesh(trGeom, isTrafoLike ? secMat : priMat);
                    botTrack.position.y = -pcbThick / 2 - cuThickVis / 2;
                    coreGroup.add(topTrack, botTrack);

                    const turnPerim = isRoundCenter ? (2 * Math.PI * rOff) : (4 * hx + 4 * hz + 2 * Math.PI * rOff);
                    totalCopperVolumeMm3 += turnPerim * trackW * cuThickReal * pcbLayersUI;
                }
            }

            maxSceneDim = Math.max(A, effectiveWinHalfH * 2 + backPlateThick * 2, boardMaxX - boardMinX, boardMaxY - boardMinY);
        } else {
            // STANDART KARKAS (BOBBIN) + TEL & BAKIR FOLYO SARGI MOTORU
            const woundLegX = isUCore ? -(A / 2 - Math.max(outerLegThick * 1.6, (A - winSpanE) / 2) / 2) : 0;
            const legW_bobbin = isUCore ? Math.max(outerLegThick * 1.6, (A - winSpanE) / 2) : centerW;
            const legD_bobbin = isUCore ? (cName.startsWith("UR") ? legW_bobbin : C) : centerDepth;
            const roundBobbin = isUCore ? cName.startsWith("UR") : isRoundCenter;

            const bobbinClear = 0.15;
            const bobbinWall = Math.max(0.25, Math.min(0.65, windowWidthSingle * 0.08));
            const flangeThick = Math.max(0.35, Math.min(0.95, windowHeightTotal * 0.042));
            const coilHeight = Math.max(0.8, windowHeightTotal - 2 * flangeThick - 0.4);
            const availableRadialSpace = Math.max(0.45, windowWidthSingle - bobbinClear - bobbinWall - 0.25);

            const bobbinMat = new THREE.MeshStandardMaterial({ color: 0x181a1d, roughness: 0.72, metalness: 0.15 });
            const tapeMat = new THREE.MeshStandardMaterial({ color: 0xd4a017, roughness: 0.55, metalness: 0.08, transparent: true, opacity: 0.88 });
            const foilMat = new THREE.MeshStandardMaterial({ color: 0xb85d28, roughness: 0.28, metalness: 0.85 });

            const holeHX = legW_bobbin / 2 + bobbinClear;
            const holeHZ = legD_bobbin / 2 + bobbinClear;
            const barrelHX = holeHX + bobbinWall;
            const barrelHZ = holeHZ + bobbinWall;
            const flangeHX = barrelHX + availableRadialSpace + 0.12;
            const flangeHZ = barrelHZ + availableRadialSpace + 0.12;

            const bobbinAssy = new THREE.Group();
            bobbinAssy.position.x = woundLegX;

            if (roundBobbin) {
                bobbinAssy.add(new THREE.Mesh(new THREE.CylinderGeometry(barrelHX, barrelHX, coilHeight, 36), bobbinMat));
                const fShape = new THREE.Shape();
                fShape.absarc(0, 0, flangeHX, 0, Math.PI * 2, false);
                const fHole = new THREE.Path();
                fHole.absarc(0, 0, holeHX, 0, Math.PI * 2, true);
                fShape.holes.push(fHole);
                const fGeom = new THREE.ExtrudeGeometry(fShape, { depth: flangeThick, bevelEnabled: false, curveSegments: 36 });
                fGeom.rotateX(Math.PI / 2);
                fGeom.translate(0, flangeThick / 2, 0);
                const topF = new THREE.Mesh(fGeom, bobbinMat); topF.position.y = coilHeight / 2 + flangeThick / 2;
                const botF = new THREE.Mesh(fGeom, bobbinMat); botF.position.y = -(coilHeight / 2 + flangeThick / 2);
                bobbinAssy.add(topF, botF);
            } else {
                const barrelShape = createRoundedRectShape(barrelHX, barrelHZ, bobbinWall);
                const bHole = new THREE.Path();
                bHole.moveTo(-holeHX, -holeHZ); bHole.lineTo(-holeHX, holeHZ); bHole.lineTo(holeHX, holeHZ); bHole.lineTo(holeHX, -holeHZ); bHole.closePath();
                barrelShape.holes.push(bHole);
                const barrelGeom = new THREE.ExtrudeGeometry(barrelShape, { depth: coilHeight, bevelEnabled: false, curveSegments: 12 });
                barrelGeom.rotateX(Math.PI / 2); barrelGeom.translate(0, coilHeight / 2, 0);
                bobbinAssy.add(new THREE.Mesh(barrelGeom, bobbinMat));

                const flangeShape = createRoundedRectShape(flangeHX, flangeHZ, availableRadialSpace + bobbinWall);
                const fHole = new THREE.Path();
                fHole.moveTo(-holeHX, -holeHZ); fHole.lineTo(-holeHX, holeHZ); fHole.lineTo(holeHX, holeHZ); fHole.lineTo(holeHX, -holeHZ); fHole.closePath();
                flangeShape.holes.push(fHole);
                const flangeGeom = new THREE.ExtrudeGeometry(flangeShape, { depth: flangeThick, bevelEnabled: false, curveSegments: 16 });
                flangeGeom.rotateX(Math.PI / 2); flangeGeom.translate(0, flangeThick / 2, 0);
                const topFlange = new THREE.Mesh(flangeGeom, bobbinMat); topFlange.position.y = coilHeight / 2 + flangeThick / 2;
                const botFlange = new THREE.Mesh(flangeGeom, bobbinMat); botFlange.position.y = -(coilHeight / 2 + flangeThick / 2);
                bobbinAssy.add(topFlange, botFlange);
            }

            function createWinding(rStart, maxSpan, material, turns, useFoilForLowTurns = false) {
                const group = new THREE.Group();
                const drawTurns = Math.min(180, Math.max(1, Math.round(turns)));
                const foilH = coilHeight * 0.90;

                if (useFoilForLowTurns && drawTurns <= 3) {
                    const foilThick = Math.min(maxSpan * 0.35 / drawTurns, Math.max(0.22, coilHeight * 0.028));
                    const gapFoil = foilThick * 0.35;
                    let rEnd = rStart;
                    for (let t = 0; t < drawTurns; t++) {
                        const rIn = barrelHX + rStart + t * (foilThick + gapFoil);
                        const rOut = rIn + foilThick;
                        rEnd = (rOut - barrelHX);
                        if (roundBobbin) {
                            const fSh = new THREE.Shape();
                            fSh.absarc(0, 0, rOut, 0, Math.PI * 2, false);
                            const fHl = new THREE.Path();
                            fHl.absarc(0, 0, rIn, 0, Math.PI * 2, true);
                            fSh.holes.push(fHl);
                            const fGm = new THREE.ExtrudeGeometry(fSh, { depth: foilH, bevelEnabled: false, curveSegments: 40 });
                            fGm.rotateX(Math.PI / 2); fGm.translate(0, foilH / 2, 0);
                            group.add(new THREE.Mesh(fGm, foilMat));
                            totalCopperVolumeMm3 += Math.PI * (rOut * rOut - rIn * rIn) * foilH;
                        } else {
                            const rOff = rStart + t * (foilThick + gapFoil);
                            const fSh = createRoundedRectShape(barrelHX + rOff + foilThick, barrelHZ + rOff + foilThick, rOff + foilThick);
                            const fHl = createRoundedRectShape(barrelHX + rOff, barrelHZ + rOff, Math.max(0.05, rOff));
                            fSh.holes.push(new THREE.Path(fHl.getPoints(24).reverse()));
                            const fGm = new THREE.ExtrudeGeometry(fSh, { depth: foilH, bevelEnabled: false, curveSegments: 16 });
                            fGm.rotateX(Math.PI / 2); fGm.translate(0, foilH / 2, 0);
                            group.add(new THREE.Mesh(fGm, foilMat));
                            totalCopperVolumeMm3 += (4 * barrelHX + 4 * barrelHZ + 2 * Math.PI * rOff) * foilThick * foilH;
                        }
                    }
                    return { group, outerOffset: rEnd };
                }

                const wireD_ideal = Math.min(2.6, Math.min((coilHeight * 0.88) / Math.min(drawTurns, 12), Math.sqrt((maxSpan * coilHeight * 0.58) / drawTurns)));
                const turnsPerLayer = Math.max(1, Math.min(drawTurns, Math.floor((coilHeight * 0.92) / Math.max(0.12, wireD_ideal))));
                const layers = Math.max(1, Math.ceil(drawTurns / turnsPerLayer));
                const wireD = Math.max(0.10, Math.min(wireD_ideal, (coilHeight * 0.92) / turnsPerLayer, (maxSpan * 0.92) / layers));

                const turnPitch = wireD * 1.03;
                const layerPitch = wireD * 0.92;
                const tubeR = wireD / 2.05;

                let remaining = drawTurns;
                let maxOuterOff = rStart;
                for (let l = 0; l < layers && remaining > 0; l++) {
                    const layerTurns = Math.min(turnsPerLayer, remaining);
                    const rOff = rStart + wireD / 2 + l * layerPitch;
                    maxOuterOff = Math.max(maxOuterOff, rOff + wireD / 2);

                    const turnGeom = roundBobbin
                        ? new THREE.TorusGeometry(barrelHX + rOff, tubeR, wireD < 0.3 ? 6 : 8, 40)
                        : createRacetrackTubeGeometry(barrelHX, barrelHZ, rOff, tubeR, 9, wireD < 0.3 ? 6 : 8);
                    if (roundBobbin) turnGeom.rotateX(Math.PI / 2);

                    const startY = -((layerTurns - 1) * turnPitch) / 2;
                    for (let t = 0; t < layerTurns; t++) {
                        const mesh = new THREE.Mesh(turnGeom, material);
                        mesh.position.y = startY + t * turnPitch;
                        group.add(mesh);
                    }
                    const turnLen = roundBobbin
                        ? 2 * Math.PI * (barrelHX + rOff)
                        : (4 * barrelHX + 4 * barrelHZ + 2 * Math.PI * rOff);
                    totalCopperVolumeMm3 += layerTurns * (Math.PI * Math.pow(wireD / 2, 2)) * turnLen;
                    remaining -= layerTurns;
                }
                return { group, outerOffset: maxOuterOff };
            }

            if (isTrafoLike) {
                const parentTitle = (document.title || "").toLowerCase();
                const isLLC_CT = parentTitle.includes("llc") && !parentTitle.includes("full");
                const actualN2 = isLLC_CT ? (n2 * 2) : n2;

                const priBuild = createWinding(0, availableRadialSpace * 0.50, priMat, n1, false);
                bobbinAssy.add(priBuild.group);

                const tapeThick = Math.max(0.08, Math.min(0.25, availableRadialSpace * 0.03));
                const tapeH = coilHeight * 0.94;
                if (roundBobbin) {
                    const rInT = barrelHX + priBuild.outerOffset + 0.02;
                    const tSh = new THREE.Shape(); tSh.absarc(0, 0, rInT + tapeThick, 0, Math.PI * 2, false);
                    const tHl = new THREE.Path(); tHl.absarc(0, 0, rInT, 0, Math.PI * 2, true); tSh.holes.push(tHl);
                    const tGm = new THREE.ExtrudeGeometry(tSh, { depth: tapeH, bevelEnabled: false, curveSegments: 36 });
                    tGm.rotateX(Math.PI / 2); tGm.translate(0, tapeH / 2, 0);
                    bobbinAssy.add(new THREE.Mesh(tGm, tapeMat));
                }

                const secStart = priBuild.outerOffset + tapeThick + 0.04;
                const secMaxSpan = Math.max(0.3, availableRadialSpace - secStart);
                const secBuild = createWinding(secStart, secMaxSpan, secMat, actualN2, true);
                bobbinAssy.add(secBuild.group);
            } else {
                bobbinAssy.add(createWinding(0, availableRadialSpace, priMat, n1, n1 <= 2).group);
            }

            coreGroup.add(bobbinAssy);
            maxSceneDim = Math.max(A, halfB * 2, C + windowWidthSingle * 2);
        }
    }

    scene.add(coreGroup);

    const copperWeightGrams = totalCopperVolumeMm3 * 0.00896;
    const coreWeightGrams = coreMaterialVolMm3 * 0.0048;
    const totalEstWeightGrams = Math.max(1, Math.round(copperWeightGrams + coreWeightGrams));
    const weightDispEl = document.getElementById('estWeightDisp');
    if (weightDispEl) {
        weightDispEl.innerText = totalEstWeightGrams + "g";
        const lblCoreW = _tr('adv_3d_weight_core', 'Core');
        const lblCuW = _tr('adv_3d_weight_copper', 'Copper');
        weightDispEl.title = sanitizeHTML(`${lblCoreW}: ${coreWeightGrams.toFixed(1)}g | ${lblCuW}: ${copperWeightGrams.toFixed(1)}g`);
    }

    camera.position.set(maxSceneDim * 1.45, maxSceneDim * 1.15, maxSceneDim * 1.75);
    camera.lookAt(0, 0, 0);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // ------------------------------------------------------------
    // ÖLÇÜM ARAÇLARI (NOKTADAN NOKTAYA & BOUNDING BOX)
    // ------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let measureMode = 'off';
    let measureUnit = 'mm';
    let clickedPoints = [];
    let isDragging = false;
    let mouseDownPos = { x: 0, y: 0 };

    const btnOff = document.getElementById('btnMeasOff');
    const btnPoint = document.getElementById('btnMeasPoint');
    const btnBox = document.getElementById('btnMeasBox');
    const btnClear = document.getElementById('btnMeasClear');
    const selUnit = document.getElementById('measUnit');
    const divResult = document.getElementById('measResult');
    const distLabel = document.getElementById('measDistLabel');

    function updateBtnStyles() {
        btnOff.style.background = measureMode === 'off' ? '#3f51b5' : '#333';
        btnPoint.style.background = measureMode === 'point' ? '#3f51b5' : '#333';
        btnBox.style.background = measureMode === 'box' ? '#3f51b5' : '#333';
        btnOff.style.border = measureMode === 'off' ? 'none' : '1px solid #555';
        btnPoint.style.border = measureMode === 'point' ? 'none' : '1px solid #555';
        btnBox.style.border = measureMode === 'box' ? 'none' : '1px solid #555';
    }

    function clearMeasurements() {
        while (measurementGroup.children.length > 0) {
            const child = measurementGroup.children[0];
            if (child.geometry) child.geometry.dispose();
            if (child.material) child.material.dispose();
            measurementGroup.remove(child);
        }
        clickedPoints = [];
        divResult.innerHTML = sanitizeHTML(_tr('adv_meas_pending', 'Ölçüm bekleniyor...'));
        if (distLabel) distLabel.style.display = 'none';
    }

    function formatVal(val) {
        return measureUnit === 'cm' ? (val / 10).toFixed(3) : val.toFixed(2);
    }

    function recalculateDistance() {
        if (clickedPoints.length !== 2) return;
        const dist = clickedPoints[0].distanceTo(clickedPoints[1]);
        divResult.innerHTML =
            '<div style="font-size:11px; color:#aaa;">' + sanitizeHTML(_tr('adv_meas_distance', 'Mesafe:')) + '</div>' +
            '<div style="font-size:13px; color:#81c784; font-weight:bold;">' + sanitizeHTML(formatVal(dist)) + ' ' + sanitizeHTML(measureUnit) + '</div>';
        if (distLabel) distLabel.innerHTML = sanitizeHTML(formatVal(dist)) + ' ' + sanitizeHTML(measureUnit);
    }

    function drawBoundingBox() {
        const savedRotY = coreGroup.rotation.y;
        coreGroup.rotation.y = 0;
        coreGroup.updateMatrixWorld(true);

        const gapMarker = coreGroup.getObjectByName("visualGapMarker");
        if (gapMarker) gapMarker.visible = false;

        const box = new THREE.Box3().setFromObject(coreGroup);
        const size = box.getSize(new THREE.Vector3());

        if (gapMarker) gapMarker.visible = true;

        coreGroup.rotation.y = savedRotY;
        coreGroup.updateMatrixWorld(true);

        const boxHelper = new THREE.Box3Helper(box, 0xffeb3b);
        measurementGroup.add(boxHelper);

        const vol = size.x * size.y * size.z;
        const unitStr = sanitizeHTML(measureUnit);
        const volUnitStr = measureUnit === 'cm' ? 'cm³' : 'mm³';
        const dx = sanitizeHTML(formatVal(size.x));
        const dy = sanitizeHTML(formatVal(size.y));
        const dz = sanitizeHTML(formatVal(size.z));
        const dVol = sanitizeHTML(measureUnit === 'cm' ? (vol / 1000).toFixed(3) : vol.toFixed(0));

        divResult.innerHTML =
            '<div style="display:flex; justify-content:space-between; gap:2px; color:#e0e0e0; font-size:11px;">' +
            '<span><b style="color:#aaa;">X:</b>' + dx + '</span>' +
            '<span><b style="color:#aaa;">Y:</b>' + dy + '</span>' +
            '<span><b style="color:#aaa;">Z:</b>' + dz + ' ' + unitStr + '</span>' +
            '</div>' +
            '<div style="margin-top:2px; font-size:11px;">' +
            '<span style="color:#aaa;">' + sanitizeHTML(_tr('adv_meas_volume', 'Hacim:')) + '</span> ' +
            '<span style="color:#81c784; font-weight:bold;">' + dVol + ' ' + volUnitStr + '</span>' +
            '</div>';
    }

    btnOff.onclick = () => { measureMode = 'off'; updateBtnStyles(); clearMeasurements(); divResult.innerHTML = sanitizeHTML(_tr('adv_meas_mode_off', 'Ölçüm Modu Kapalı')); };
    btnPoint.onclick = () => { measureMode = 'point'; updateBtnStyles(); clearMeasurements(); divResult.innerHTML = sanitizeHTML(_tr('adv_meas_click_1', '1. Noktayı tıklayın...')); };
    btnBox.onclick = () => {
        measureMode = 'box';
        updateBtnStyles();
        clearMeasurements();
        coreGroup.rotation.y = 0;
        coreGroup.updateMatrixWorld(true);
        drawBoundingBox();
    };
    btnClear.onclick = () => {
        clearMeasurements();
        if (measureMode === 'box') drawBoundingBox();
        else if (measureMode === 'point') divResult.innerHTML = sanitizeHTML(_tr('adv_meas_click_1', '1. Noktayı tıklayın...'));
    };
    selUnit.onchange = (e) => {
        measureUnit = e.target.value;
        if (measureMode === 'box') { clearMeasurements(); drawBoundingBox(); }
        else if (clickedPoints.length === 2) recalculateDistance();
    };

    renderer.domElement.addEventListener('pointerdown', (e) => {
        isDragging = false;
        mouseDownPos = { x: e.clientX, y: e.clientY };
    });
    renderer.domElement.addEventListener('pointermove', (e) => {
        if (Math.abs(e.clientX - mouseDownPos.x) > 3 || Math.abs(e.clientY - mouseDownPos.y) > 3) isDragging = true;
    });
    renderer.domElement.addEventListener('pointerup', (event) => {
        if (isDragging || measureMode !== 'point') return;

        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(coreGroup.children, true);

        if (intersects.length > 0) {
            if (clickedPoints.length >= 2) clearMeasurements();
            const p = intersects[0].point;
            clickedPoints.push(p);

            const geo = new THREE.SphereGeometry(maxSceneDim * 0.015, 16, 16);
            const mat = new THREE.MeshBasicMaterial({ color: 0xff3d00, depthTest: false });
            const sphere = new THREE.Mesh(geo, mat);
            sphere.position.copy(p);
            measurementGroup.add(sphere);

            if (clickedPoints.length === 2) {
                const origin = clickedPoints[0];
                const dest = clickedPoints[1];
                const distance = origin.distanceTo(dest);
                const direction = new THREE.Vector3().subVectors(dest, origin).normalize();
                const arrowHelper = new THREE.ArrowHelper(direction, origin, distance, 0xffeb3b, distance * 0.1, distance * 0.05);
                if (arrowHelper.line) arrowHelper.line.material.depthTest = false;
                if (arrowHelper.cone) arrowHelper.cone.material.depthTest = false;
                arrowHelper.renderOrder = 999;
                measurementGroup.add(arrowHelper);
                recalculateDistance();
                if (distLabel) distLabel.style.display = 'block';
            } else {
                divResult.innerHTML = sanitizeHTML(_tr('adv_meas_click_2', '2. Noktayı tıklayın...'));
            }
        }
    });

    let angle = 0;
    function animate() {
        currentAnimationId = requestAnimationFrame(animate);
        if (measureMode === 'off') {
            angle += 0.0025;
            coreGroup.rotation.y = Math.PI / 6 + Math.sin(angle) * 0.18;
        }
        if (clickedPoints.length === 2 && distLabel && distLabel.style.display !== 'none') {
            const midPoint = new THREE.Vector3().addVectors(clickedPoints[0], clickedPoints[1]).multiplyScalar(0.5);
            midPoint.project(camera);
            distLabel.style.left = ((midPoint.x * 0.5 + 0.5) * viewerDiv.clientWidth) + 'px';
            distLabel.style.top = ((midPoint.y * -0.5 + 0.5) * viewerDiv.clientHeight) + 'px';
            distLabel.style.display = 'block';
        }
        controls.update();
        renderer.domElement.style.cursor = measureMode === 'point' ? 'crosshair' : 'default';
        renderer.render(scene, camera);
    }
    animate();

    viewerDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ================================================================
// Leakage Inductance and Snubber Estimation Module
// ================================================================
// The ratios live in leakage_model.js (window.LeakageModel), shared with bench_lab.js
// and the Falstad topology files. Do not hardcode a leakage factor here.
function getLeakageFamily(states) {
    const LM = window.LeakageModel;
    const title = (document.title || '').toLowerCase();
    const pType = (window._pageType || '').toLowerCase();
    if (pType === 'planar' || title.includes('planar')) {
        const pTopo = (document.getElementById('planarTopology')?.value || '').toLowerCase();
        if (pTopo === 'flyback' || (states && states.isFlyback)) return 'flyback';
        if (pTopo === 'forward') return 'single';
        if (pTopo === 'llc_fb' || pTopo === 'llc_hb') return 'llc-half';
        if (pTopo === 'dab') return 'dab';
        return 'full';
    }
    if (title.includes('llc') || title.includes('resonance') || title.includes('rezonans')) return 'llc-half';
    if (title.includes('single active') || title.includes('(sab)')) return 'sab';
    if (title.includes('dab') || title.includes('dual active')) return 'dab';
    if (title.includes('weinberg')) return 'weinberg';
    if (states && states.isFlyback) return 'flyback';
    if (!LM || typeof LM.familyFromPath !== 'function') return 'single';
    const fam = LM.familyFromPath(location.pathname);
    // This code only runs on transformer pages, so an unrecognised path is treated as a forward-type transformer.
    return (typeof LM.classOf === 'function' && LM.classOf(fam) === 'none') ? 'single' : fam;
}

function estimateLeakageInductance(L_pri_uH, fam) {
    if (!window.LeakageModel) {
        console.error('LeakageModel (leakage_model.js) is not loaded.');
        return 0;
    }
    return window.LeakageModel.estimateUH(fam, L_pri_uH).LlkUH;
}

// ================================================================
// MAIN OPTIMIZATION FUNCTION
// ================================================================
window.executeAdvancedOptimization = async function () {
    const optMode = document.querySelector('input[name="optMode"]:checked').value;
    const resultsContainer = document.getElementById("advancedResults");
    const T_op = parseFloat(document.getElementById("operatingTemp").value) || 85;
    const f_sw_khz = parseFloat(document.getElementById("advFreq").value) || 100;
    const f_sw = f_sw_khz * 1000;

    const selectedManufacturer = document.getElementById("manufacturerFilter")?.value || "all";

    resultsContainer.innerHTML = `<div id="viewer3D" style="width:100%; height:350px; background: linear-gradient(135deg, #547A95 0%, #a2b0c1 100%); border: 1px solid var(--border-color); border-radius: 10px; margin-top:20px; margin-bottom:20px; display:none; position: relative;"></div>
        <p id="loadingMsgText" style='color:#00AEEF;text-align:center;padding:40px 20px;font-size:16px;'><b>${sanitizeHTML(safeGetT('adv_loading_msg') || 'Sunucuda Yapay Zeka Hesaplanıyor... Lütfen Bekleyin.')}</b></p>`;

    try {
        const pageTitle = (document.title || "").toLowerCase();
        const pType = (window._pageType || "").toLowerCase();
        const isSepic = pageTitle.includes('sepic');
        const isCuk = pageTitle.includes('cuk');
        const isZeta = pageTitle.includes('zeta');
        const isInterleaved = pageTitle.includes('interleaved');
        const isDualCoil = isSepic || isCuk || isZeta || isInterleaved;

        let veOptEl = document.getElementById('VeOpt');
        let nOutputEl = document.getElementById('nOutput');

        const iinEl = document.getElementById('iin');
        const voutEl = document.getElementById('vout') || document.getElementById('vout_nom');
        const vinNomEl = document.getElementById('vin_nom') || document.getElementById('Vs_mag');
        const ioutEl = document.getElementById('ilout') || document.getElementById('iout') || document.getElementById('Iout');
        const I_out = parseFloat(ioutEl?.value) || 0;
        const eff = parseFloat(document.getElementById('verim')?.value || 85) / 100;

        const hasVeOpt = veOptEl && veOptEl.innerText !== "-" && veOptEl.innerText !== "" && !isNaN(parseFloat(veOptEl.innerText));
        const hasNOutput = nOutputEl && nOutputEl.innerText !== "-" && nOutputEl.innerText !== "" && !isNaN(parseFloat(nOutputEl.innerText));

        const isLinear = pType.includes('linear') || pageTitle.includes('lineer');

        const vinNom = parseFloat(vinNomEl?.value) || 24;
        const vinMaxEl = document.getElementById('vin_max') || document.getElementById('Vs_max');
        const vinMax = parseFloat(vinMaxEl?.value) || vinNom;
        const voutVal = Math.abs(parseFloat(voutEl?.value)) || 12;
        const ioutVal = I_out > 0 ? I_out : 10;

        let estD = 0.5;
        let sw_Irms = 1;
        let sw_Vmax = vinMax;
        let topology = "unknown";

        if (isSepic || isCuk || isZeta) topology = "buckboost";
        else if (isInterleaved) topology = "interleaved_boost";

        if (isInterleaved) {
            estD = Math.max(0.05, 1 - (vinNom / Math.max(voutVal, vinNom + 1)));
            const I_in_est = (voutVal * ioutVal) / (vinNom * eff);
            sw_Irms = (I_in_est / 2) * Math.sqrt(estD);
            sw_Vmax = voutVal;
        } else {
            estD = Math.min(0.95, Math.max(0.05, voutVal / (vinNom + voutVal)));
            const I_in_est = (voutVal * ioutVal) / (vinNom * eff);
            sw_Irms = (I_in_est + ioutVal) * Math.sqrt(estD);
            sw_Vmax = vinMax + voutVal;
        }

        const isTopology = true;

        const modeEl = document.getElementById("mode");
        const uiMode = modeEl ? modeEl.value.toLowerCase() : "";
        let smpsMode = "CCM";
        let extraModeParams = {};

        if (uiMode === 'ccm' || uiMode === 'continuous') {
            smpsMode = "CCM";
        } else if (uiMode === 'crm' || uiMode === 'critical') {
            smpsMode = "CRM";
        } else if (uiMode === 'dcm' || uiMode === 'discontinuous') {
            smpsMode = "DCM";
        }

        const J_freq_based = MagneticUtils.getCurrentDensity(f_sw_khz);
        const CMA_base = 1973.525 / Math.max(J_freq_based, 0.1);
        const CMA_scale = optMode === "high_eff" ? 1.25 : (optMode === "compact" ? 0.6 : 1.0);
        let CMA_target = CMA_base * CMA_scale;

        const T_op_actual = T_op || 85;
        const rho_20 = 1.724e-8;
        const alpha_cu = 0.00393;
        const rho_T = rho_20 * (1 + alpha_cu * (T_op_actual - 20));
        const mu_0 = 4 * Math.PI * 1e-7;
        const delta_m = Math.sqrt(rho_T / (Math.PI * mu_0 * f_sw));
        const maxStrandD = delta_m * 1000;

        let safeData = typeof CoreDB !== 'undefined' ? CoreDB.inductorCores : [];
        let safeKerne = typeof CoreDB !== 'undefined' ? CoreDB.flybackCores : [];
        let safeVeriler = typeof CoreDB !== 'undefined' ? CoreDB.smpsTrafoCores : [];
        let safeTrafoData = typeof CoreDB !== 'undefined' ? CoreDB.linearTrafoCores : [];

        if (isDualCoil) {
            let lOutput1 = parseFloat(document.getElementById('lOutput1')?.innerText);
            let lOutput2 = parseFloat(document.getElementById('lOutput2')?.innerText);
            let wmax1 = parseFloat(document.getElementById('wmaxL1')?.innerText);
            let wmax2 = parseFloat(document.getElementById('wmaxL2')?.innerText);
            let deltaIL1 = parseFloat(document.getElementById('deltaIL1Max')?.innerText) || 0;
            let deltaIL2 = parseFloat(document.getElementById('deltaIL2Max')?.innerText) || 0;

            const missing = [];
            if (isNaN(lOutput1) || lOutput1 <= 0) missing.push('L1');
            if (isNaN(lOutput2) || lOutput2 <= 0) missing.push('L2');
            if (missing.length > 0) {
                throw new Error((safeGetT('adv_error_missing_inductance') || 'Geçerli endüktans değeri bulunamadı') + `: ${missing.join(', ')}`);
            }

            const hasWmax1 = !isNaN(wmax1) && wmax1 > 0;
            const hasWmax2 = !isNaN(wmax2) && wmax2 > 0;
            if (!hasWmax1) wmax1 = 0;
            if (!hasWmax2) wmax2 = 0;

            let _l1_rms = window.l1_rms || 1;
            let _l2_rms = window.l2_rms || 1;

            const basePayload = {
                optMode: optMode, f_sw_khz: f_sw_khz, T_op: T_op,
                hasVeOpt: false, veOpt: 0,
                trafoGapReq: "any", coilGapReq: "gapped_only",
                isFlyback: false, isCoilOnly: true, isTransformerWithCoil: false,
                calculateSwitches: isTopology, sw_Irms: sw_Irms, sw_Vmax: sw_Vmax, turnsRatio: 0,
                CMA_target: CMA_target, maxStrandD: maxStrandD,
                selectedManufacturer: selectedManufacturer, hasBias: false, biasWire_Irms: 0, isLinearTrafo: false,
                staticDbsPayload: [safeData, safeKerne, safeVeriler, safeTrafoData],
                vin_nom: vinNom, vout: voutVal, topology: topology, smpsMode: smpsMode, D_switch: estD, extraModeParams: extraModeParams,
                customCore: window.customSelections?.core || null,
                customSwitch: window.customSelections?.switch || null
            };

            const payloadL1 = {
                ...basePayload, hasWmax: hasWmax1, wmax: wmax1, L_H: lOutput1 * 1e-6, deltaIL: deltaIL1, coilWire_Irms: _l1_rms, pri_Irms: 0, sec_Irms: 0,
                customCore: window.customSelections?.coreL1 || window.customSelections?.core || null
            };
            const payloadL2 = {
                ...basePayload, hasWmax: hasWmax2, wmax: wmax2, L_H: lOutput2 * 1e-6, deltaIL: deltaIL2, coilWire_Irms: _l2_rms, pri_Irms: 0, sec_Irms: 0, calculateSwitches: false,
                customCore: window.customSelections?.coreL2 || window.customSelections?.core || null
            };

            const [settledL1, settledL2] = await window.apiService.runSmpsOptimizationDual(payloadL1, payloadL2);

            if (settledL1.status === 'rejected' && settledL2.status === 'rejected') {
                throw settledL1.reason;
            }

            const coilLabel1 = safeGetT('adv_coil_l1_label') || 'L1';
            const coilLabel2 = safeGetT('adv_coil_l2_label') || 'L2';
            let partialWarning = "";
            if (settledL1.status === 'rejected') {
                console.error(`Advanced Mode Error (${coilLabel1}):`, settledL1.reason);
                partialWarning += `${coilLabel1}: ${settledL1.reason?.message || 'INTERNAL'}. `;
            }
            if (settledL2.status === 'rejected') {
                console.error(`Advanced Mode Error (${coilLabel2}):`, settledL2.reason);
                partialWarning += `${coilLabel2}: ${settledL2.reason?.message || 'INTERNAL'}. `;
            }

            lastOptimizationResults = {
                isDualCoil: true,
                coil1Cores: settledL1.status === 'fulfilled' ? settledL1.value.data.coilCores : [],
                coil1Wires: settledL1.status === 'fulfilled' ? settledL1.value.data.coilWires : [],
                coil2Cores: settledL2.status === 'fulfilled' ? settledL2.value.data.coilCores : [],
                coil2Wires: settledL2.status === 'fulfilled' ? settledL2.value.data.coilWires : [],
                switches: settledL1.status === 'fulfilled' ? settledL1.value.data.switches : (settledL2.status === 'fulfilled' ? settledL2.value.data.switches : [])
            };

            window.lastOptimizationCurrents = { isDualCoil: true, l1_rms: _l1_rms, l2_rms: _l2_rms, T_op: T_op };
            window.lastOptimizationWarning = partialWarning || null;

        } else {
            let wmax1El = document.getElementById('wmax1');
            let lOutputEl = document.getElementById('lOutput');
            let deltaILEl = document.getElementById('deltaILMax');

            var J_val = MagneticUtils.getCurrentDensity(f_sw_khz);

            let _il_rms = 0; try { if (window.il_rms > 0) _il_rms = window.il_rms; } catch (e) { }
            let _A_coil_req = 0; try { if (window.A_coil_req > 0) _A_coil_req = window.A_coil_req; } catch (e) { }
            let _A1_req = 0; try { if (window.A1_req > 0) _A1_req = window.A1_req; } catch (e) { }
            let _A2_req = 0; try { if (window.A2_req > 0) _A2_req = window.A2_req; } catch (e) { }

            const hasWmax = wmax1El && wmax1El.innerText !== "-" && wmax1El.innerText !== "" && !isNaN(parseFloat(wmax1El.innerText));
            const isPageFlyback = pageTitle.includes('flyback') || (window._pageType || "").toLowerCase().includes('flyback');

            const isFlyback = isPageFlyback || (hasWmax && hasNOutput && !hasVeOpt);
            const isTransformerWithCoil = hasVeOpt && hasWmax && !isPageFlyback;
            let isCoilOnly = hasWmax && !hasVeOpt && !hasNOutput && !isPageFlyback;

            let L_H_value = hasWmax && lOutputEl ? (parseFloat(lOutputEl.innerText) * 1e-6) : 0;
            let coilWire_Irms = 0, pri_Irms = 0, sec_Irms = 0;

            if (isLinear && window.lastTrafoResults) {
                pri_Irms = window.lastTrafoResults.I1 ? Math.sqrt(window.lastTrafoResults.I1.r ** 2 + window.lastTrafoResults.I1.i ** 2) : 1;
                sec_Irms = window.lastTrafoResults.I2 ? Math.sqrt(window.lastTrafoResults.I2.r ** 2 + window.lastTrafoResults.I2.i ** 2) : 1;
                L_H_value = window.lastTrafoResults.L1 || 0;
            }
            else if (isCoilOnly) {
                if (_il_rms > 0) {
                    coilWire_Irms = _il_rms;
                } else if (_A_coil_req > 0) {
                    coilWire_Irms = _A_coil_req * (J_val || 5);
                } else {
                    const deltaIL = parseFloat(deltaILEl?.innerText) || 0;
                    coilWire_Irms = Math.sqrt(Math.pow(I_out, 2) + Math.pow(deltaIL / 2, 2) / 3);
                    if (coilWire_Irms <= 0 || isNaN(coilWire_Irms)) coilWire_Irms = I_out;
                }
            } else if (isFlyback) {
                const nOut = parseFloat(nOutputEl?.innerText) || 1;
                const estD_flyback = Math.min(0.95, Math.max(0.05, (voutVal * nOut) / (vinNom + voutVal * nOut)));

                if (_A1_req > 0) pri_Irms = _A1_req * (J_val || 5);
                else if (_il_rms > 0) pri_Irms = _il_rms;
                else {
                    let I_in = iinEl ? (parseFloat(iinEl.innerText) || parseFloat(iinEl.value) || 0) : 0;
                    if (I_in <= 0) I_in = (voutVal * I_out) / (vinNom * eff);
                    pri_Irms = I_in * (2 / Math.sqrt(3 * estD_flyback));
                }

                if (_A2_req > 0) sec_Irms = _A2_req * (J_val || 5);
                else {
                    const secD = 1 - estD_flyback;
                    sec_Irms = I_out * (2 / Math.sqrt(3 * secD));
                }
            } else if (isTransformerWithCoil || hasVeOpt) {
                pri_Irms = (_A1_req > 0) ? _A1_req * (J_val || 5) : 0;
                if (pri_Irms <= 0) {
                    let I_in = iinEl ? (parseFloat(iinEl.innerText) || parseFloat(iinEl.value) || 0) : 0;
                    if (I_in <= 0) {
                        I_in = (voutVal * I_out) / (vinNom * eff);
                    }
                    pri_Irms = I_in * 1.5;
                }

                if (_A2_req > 0) {
                    sec_Irms = _A2_req * (J_val || 5);
                } else {
                    const isCenterTapped = pageTitle.includes('llc') && !pageTitle.includes('full');
                    if (isCenterTapped) {
                        sec_Irms = I_out * 0.785;
                    } else if (pageTitle.includes('llc') && pageTitle.includes('full')) {
                        sec_Irms = I_out * 1.11;
                    } else {
                        sec_Irms = I_out * 1.4;
                    }
                }

                if (hasWmax) {
                    if (_A_coil_req > 0) coilWire_Irms = _A_coil_req * (J_val || 5);
                    else if (_il_rms > 0) coilWire_Irms = _il_rms;
                    else {
                        const deltaIL = parseFloat(deltaILEl?.innerText) || 0;
                        coilWire_Irms = Math.sqrt(Math.pow(I_out, 2) + Math.pow(deltaIL / 2, 2) / 3);
                        if (coilWire_Irms <= 0 || isNaN(coilWire_Irms)) coilWire_Irms = I_out;
                    }
                }
            }

            coilWire_Irms = (isNaN(coilWire_Irms) || coilWire_Irms <= 0) ? (I_out > 0 ? I_out : 1) : coilWire_Irms;
            pri_Irms = (isNaN(pri_Irms) || pri_Irms <= 0) ? 1 : pri_Irms;
            sec_Irms = (isNaN(sec_Irms) || sec_Irms <= 0) ? 1 : sec_Irms;

            let biasWire_Irms = 0;
            const hasBias = document.getElementById("advHasBias")?.checked || false;
            const i_bias = parseFloat(document.getElementById("advIbias")?.value) || 0.2;
            if (isFlyback && hasBias && I_out > 0) {
                biasWire_Irms = sec_Irms * (i_bias / I_out);
            }

            const isSAB = pageTitle.includes('single active') || pageTitle.includes('(sab)');
            const isWeinberg = pageTitle.includes('weinberg');
            let volt_sec = 0;
            let trafoGapReq = "any";
            let coilGapReq = "gapped_only";

            if (isWeinberg && window.weinbergLastCalc) {
                volt_sec = window.weinbergLastCalc.Vr * (0.5 / f_sw);
                trafoGapReq = "ungapped_only";
                coilGapReq = "gapped_only";
            } else if (isSAB) {
                volt_sec = (window.sabVeq || vinNom) * (0.5 / f_sw);
                trafoGapReq = "ungapped_only";
            } else if (pageTitle.includes('llc') || pageTitle.includes('resonant')) {
                const isFullBridge = pageTitle.includes('full') || pageTitle.includes('tam');
                volt_sec = isFullBridge ? (vinNom * (0.5 / f_sw)) : ((vinNom / 2) * (0.5 / f_sw));
                trafoGapReq = "ungapped_only";
                coilGapReq = "gapped_only";
            } else if (pageTitle.includes('push-pull') || pageTitle.includes('dab') || pageTitle.includes('bridge')) {
                volt_sec = vinNom * (0.5 / f_sw);
                trafoGapReq = "ungapped_only";
            } else if (pageTitle.includes('forward')) {
                const nOutFwd = parseFloat(nOutputEl?.innerText) || 1;
                const D_forward = Math.min(0.49, Math.max(0.05, (voutVal * nOutFwd) / vinNom));
                volt_sec = vinNom * (D_forward / f_sw);
                trafoGapReq = "ungapped_only";
            } else if (pageTitle.includes('flyback')) {
                const nOutFly = parseFloat(nOutputEl?.innerText) || 1;
                const D_flyback = Math.min(0.95, Math.max(0.05, ((voutVal + 0.7) * nOutFly) / (vinNom + (voutVal + 0.7) * nOutFly)));
                volt_sec = vinNom * (D_flyback / f_sw);
                trafoGapReq = "gapped_only";
            } else if (isLinear) {
                volt_sec = vinNom * (0.45 / f_sw);
                trafoGapReq = "ungapped_only";
            } else {
                volt_sec = vinNom * (0.5 / f_sw);
            }

            const isBuck = pageTitle.includes('buck') && !pageTitle.includes('boost');
            const isBoost = pageTitle.includes('boost') && !pageTitle.includes('buck');
            const isBuckBoost = pageTitle.includes('buck-boost') || pageTitle.includes('buck boost');
            const isForward = pageTitle.includes('forward');
            const isBridge = pageTitle.includes('bridge') || pageTitle.includes('llc') || pageTitle.includes('dab');
            const isPushPull = pageTitle.includes('push-pull') || pageTitle.includes('push pull');
            const isPfc = pageTitle.includes('pfc');
            const isPlanar = pType === 'planar' || pageTitle.includes('planar');
            const isTopologySingle = !isPlanar && (isBuck || isBoost || isBuckBoost || isFlyback || isForward || isBridge || isPushPull || isPfc || isWeinberg);

            if (isBuck && !isBuckBoost) {
                topology = "buck";
            } else if ((isBoost && !isBuckBoost) || isPfc) {
                topology = "boost";
            } else if (isBuckBoost) {
                topology = "buckboost";
            } else if (isFlyback) {
                topology = "flyback";
            } else if (isForward) {
                topology = "forward";
            } else if (isPushPull) {
                topology = "pushpull";
            } else if (isBridge && !pageTitle.includes('llc') && !pageTitle.includes('dab')) {
                topology = "bridge";
            } else if (isInterleaved) {
                topology = "interleaved_boost";
            } else if (isWeinberg) {
                topology = "weinberg";
            }

            if (isBuck && !isBuckBoost) {
                estD = Math.min(0.95, Math.max(0.05, voutVal / vinNom));
                sw_Irms = ioutVal * Math.sqrt(estD);
                sw_Vmax = vinMax;
            } else if ((isBoost && !isBuckBoost) || isPfc) {
                estD = Math.max(0.05, 1 - (vinNom / Math.max(voutVal, vinNom + 1)));
                sw_Irms = (ioutVal / (1 - estD)) * Math.sqrt(estD);
                sw_Vmax = voutVal;
            } else if (isBuckBoost) {
                estD = Math.min(0.95, Math.max(0.05, voutVal / (vinNom + voutVal)));
                const I_in = (voutVal * ioutVal) / (vinNom * eff);
                sw_Irms = (I_in + ioutVal) * Math.sqrt(estD);
                sw_Vmax = vinMax + voutVal;
            } else if (isFlyback) {
                const nOut = parseFloat(nOutputEl?.innerText) || 1;
                estD = Math.min(0.95, Math.max(0.05, ((voutVal + 0.7) * nOut) / (vinNom + (voutVal + 0.7) * nOut)));
                sw_Vmax = vinMax + ((voutVal + 0.7) * nOut);
                sw_Irms = pri_Irms;

                if (smpsMode === "DCM" || smpsMode === "CRM") {
                    let dIL = parseFloat(deltaILEl?.innerText) || 0;
                    let actual_d1 = (L_H_value * dIL * f_sw) / vinNom;
                    let actual_d2 = (L_H_value * dIL * f_sw) / ((voutVal + 0.7) * nOut);

                    if (actual_d1 > 0 && actual_d2 > 0) {
                        extraModeParams.D1 = Math.min(0.95, actual_d1);
                        extraModeParams.D2 = Math.min(0.95, actual_d2);
                    } else {
                        // Fallback
                        extraModeParams.D1 = estD;
                        extraModeParams.D2 = (vinNom / ((voutVal + 0.7) * nOut)) * estD;
                    }
                }
            } else if (isForward || isPushPull) {
                sw_Vmax = vinMax * 2;
                sw_Irms = pri_Irms;
            } else if (isSAB) {
                sw_Vmax = vinMax;
                sw_Irms = window.sabSwitchIrms || (pri_Irms / Math.SQRT2);
            } else if (isWeinberg && window.weinbergLastCalc) {
                sw_Vmax = window.weinbergLastCalc.Vds_max;   // Vin_max + 2Vr
                sw_Irms = window.weinbergLastCalc.Q_Irms;    // FET
                estD = window.weinbergLastCalc.Dfet || 0.5;
                smpsMode = window.weinbergLastCalc.mode === "continuous" ? "CCM" :
                    (window.weinbergLastCalc.mode === "critical" ? "CRM" : "DCM");
            } else if (isBridge) {
                sw_Vmax = vinMax;
                sw_Irms = pri_Irms / Math.SQRT2;
            }

            if (!uiMode && deltaILEl) {
                let dIL = parseFloat(deltaILEl.innerText) || 0;
                if (isFlyback) {
                    let nOut = parseFloat(nOutputEl?.innerText) || 1;
                    let D_flyback = Math.min(0.95, Math.max(0.05, (voutVal * nOut) / (vinNom + voutVal * nOut)));
                    let I_in = (voutVal * ioutVal) / (vinNom * eff);
                    let critical_dIL = (2 * I_in) / D_flyback;

                    if (Math.abs(dIL - critical_dIL) < (0.05 * critical_dIL)) smpsMode = "CRM";
                    else if (dIL > critical_dIL) smpsMode = "DCM";
                    else smpsMode = "CCM";
                } else if (isBuck && !isBuckBoost) {
                    if (dIL > (ioutVal * 2)) smpsMode = "DCM";
                } else if (isBoost || isBuckBoost) {
                    let I_in = (voutVal * ioutVal) / (vinNom * eff);
                    if (dIL > (I_in * 2)) smpsMode = "DCM";
                }
            }
            if (isPfc) {
                extraModeParams.D1 = estD;
                extraModeParams.D2 = 1 - estD;
            }
            // [FIX] Vin corners + reflected voltage for server-side CRM/DCM flux & saturation check
            if (isFlyback) {
                const _nOut = parseFloat(nOutputEl?.innerText) || 1;
                const _vinMinEl = document.getElementById('vin_min') || document.getElementById('Vs_min');
                extraModeParams.vin_nom = vinNom;
                extraModeParams.vin_max = vinMax;
                extraModeParams.vin_min = parseFloat(_vinMinEl?.value) || vinNom;
                extraModeParams.vr = (voutVal + 0.7) * _nOut;
            } else if (smpsMode === "DCM" || smpsMode === "CRM") {
                let dIL = parseFloat(deltaILEl?.innerText) || 0;

                let v_on, v_off;

                if (topology === "buck") {
                    v_on = vinNom - voutVal;
                    v_off = voutVal;
                } else if (topology === "boost" || topology === "interleaved_boost") {
                    v_on = vinNom;
                    v_off = voutVal - vinNom;
                } else if (topology === "buckboost") {
                    v_on = vinNom;
                    v_off = voutVal;
                }

                if (v_on > 0 && v_off > 0) {
                    let actual_d1 = (L_H_value * dIL * f_sw) / v_on;
                    let actual_d2 = (L_H_value * dIL * f_sw) / v_off;

                    extraModeParams.D1 = Math.min(0.95, actual_d1);
                    extraModeParams.D2 = Math.min(0.95, actual_d2);
                }
            }

            if (pageTitle.includes('llc')) {
                topology = "llc";
                const vinNomStr = document.getElementById('vin_nom') ? parseFloat(document.getElementById('vin_nom').value) : vinNom;
                const vinTest = parseFloat(document.getElementById('vin_test')?.value) || vinNomStr;
                extraModeParams.f_sw_over_fr = vinTest / Math.max(vinNomStr, 1);

                if (vinTest < vinNomStr) extraModeParams.llcMode = "below";
                else if (vinTest > vinNomStr) extraModeParams.llcMode = "above";
                else extraModeParams.llcMode = "at";
            } else if (pageTitle.includes('dab')) {
                topology = "dab";
                extraModeParams.dabMode = uiMode || "sps";
                extraModeParams.phaseShift = window.dabPhaseShift || 0;
            } else if (isSAB) {
                topology = "dab";
                extraModeParams.dabMode = "sps";
                extraModeParams.phaseShift = window.dabPhaseShift || 0;   // β = 2π·d
                extraModeParams.sabMode = uiMode;                          // ccm | crm | dcm
                extraModeParams.sabDuty = window.sabDutyNom || 0;
                extraModeParams.sabDutyEff = window.sabDutyEff || 0;       // sunucu: trafo iGSE dalga şekli (DCM'de <0.5)
            }

            let turnsRatio = 0;
            if (hasNOutput) {
                turnsRatio = parseFloat(nOutputEl.innerText) || 0;
            } else if (hasVeOpt && !isLinear) {
                const isHalfBridge = pageTitle.includes('half') || pageTitle.includes('yarım');
                if (isHalfBridge) {
                    turnsRatio = (vinNom / 2) / Math.max(voutVal, 1);
                } else {
                    turnsRatio = vinNom / Math.max(voutVal, 1);
                }
            }

            const payload = {
                optMode: optMode,
                f_sw_khz: f_sw_khz,
                T_op: T_op,
                hasVeOpt: hasVeOpt,
                veOpt: hasVeOpt ? parseFloat(veOptEl.innerText) : 0,
                hasWmax: hasWmax,
                wmax: hasWmax ? parseFloat(wmax1El.innerText) : 0,
                L_H: L_H_value,
                deltaIL: hasWmax ? (parseFloat(deltaILEl?.innerText) || 0) : 0,
                vin_nom: vinNom,
                vout: voutVal,
                volt_sec: volt_sec,
                trafoGapReq: trafoGapReq,
                coilGapReq: coilGapReq,
                isFlyback: isFlyback,
                isCoilOnly: isCoilOnly,
                isTransformerWithCoil: isTransformerWithCoil,

                pri_Irms: pri_Irms,
                sec_Irms: sec_Irms,
                coilWire_Irms: coilWire_Irms,

                calculateSwitches: isTopologySingle,
                sw_Irms: sw_Irms,
                sw_Vmax: sw_Vmax,
                sw_Ipeak: isSAB ? (window.Imax_global || 0) : 0,   // SAB: gerçek tepe akım (sunucu Irms*sqrt2 yerine kullanır)

                CMA_target: CMA_target,
                maxStrandD: maxStrandD,
                selectedManufacturer: selectedManufacturer,
                staticDbsPayload: [safeData, safeKerne, safeVeriler, safeTrafoData],
                hasBias: hasBias,
                biasWire_Irms: biasWire_Irms,
                isLinearTrafo: isLinear,
                turnsRatio: turnsRatio,

                customCore: window.customSelections?.core || null,
                customTrafoCore: window.customSelections?.coreTrafo || null,
                customCoilCore: window.customSelections?.coreCoil || null,

                customSwitch: window.customSelections?.switch || null,

                topology: topology,
                smpsMode: smpsMode,
                D_switch: estD,
                extraModeParams: extraModeParams
            };

            const response = await window.apiService.runSmpsOptimizationSingle(payload);
            lastOptimizationResults = response.data;

            window.lastOptimizationCurrents = {
                pri_Irms: pri_Irms,
                sec_Irms: sec_Irms,
                coilWire_Irms: coilWire_Irms,
                T_op: T_op,
                isDualCoil: false
            };
            window.lastOptimizationWarning = null;
        }

        window.populateManufacturerDropdown();

        const selectEl = document.getElementById("manufacturerFilter");
        if (selectEl && Array.from(selectEl.options).some(opt => opt.value === selectedManufacturer)) {
            selectEl.value = selectedManufacturer;
        }

        window.filterResultsByManufacturer();

    } catch (error) {
        console.error("Advanced Mode Error: ", error);
        resultsContainer.innerHTML = `<p style="color:#ef5350;text-align:center;padding:20px;">
            ${sanitizeHTML(safeGetT('adv_error_msg') || 'Hata:')} ${sanitizeHTML(error.message)}</p>`;
    }
};

window.filterResultsByManufacturer = function () {
    const currents = window.lastOptimizationCurrents || { pri_Irms: 1, sec_Irms: 1, coilWire_Irms: 1, T_op: 85, isDualCoil: false };
    const selectedMfg = document.getElementById("manufacturerFilter")?.value || "all";
    let filteredResults = JSON.parse(JSON.stringify(lastOptimizationResults));

    if (selectedMfg !== "all") {
        const filterFn = (core) => (core.mfgName || "").toLowerCase().includes(selectedMfg);
        if (filteredResults.trafoCores) filteredResults.trafoCores = filteredResults.trafoCores.filter(filterFn);
        if (filteredResults.coilCores) filteredResults.coilCores = filteredResults.coilCores.filter(filterFn);
        if (filteredResults.coil1Cores) filteredResults.coil1Cores = filteredResults.coil1Cores.filter(filterFn);
        if (filteredResults.coil2Cores) filteredResults.coil2Cores = filteredResults.coil2Cores.filter(filterFn);

        const filterSwFn = (sw) => (sw.manufacturer || "").toLowerCase().includes(selectedMfg);
        if (filteredResults.switches) filteredResults.switches = filteredResults.switches.filter(filterSwFn);
    }

    const onlyKnownStock = document.getElementById("advOnlyKnownStock")?.checked || false;
    if (onlyKnownStock) {
        const knownStockFn = (core) => !!core.distributor && core.distributor !== "Unknown Stock";
        if (filteredResults.trafoCores) filteredResults.trafoCores = filteredResults.trafoCores.filter(knownStockFn);
        if (filteredResults.coilCores) filteredResults.coilCores = filteredResults.coilCores.filter(knownStockFn);
        if (filteredResults.coil1Cores) filteredResults.coil1Cores = filteredResults.coil1Cores.filter(knownStockFn);
        if (filteredResults.coil2Cores) filteredResults.coil2Cores = filteredResults.coil2Cores.filter(knownStockFn);
    }

    const getUniqueItems = (arr, keyExtractor) => {
        if (!arr || !Array.isArray(arr)) return [];
        const seen = new Set();
        return arr.filter(item => {
            const val = typeof keyExtractor === 'function' ? keyExtractor(item) : item[keyExtractor];
            const normalizedVal = String(val).trim().toLowerCase();

            if (seen.has(normalizedVal)) return false;
            seen.add(normalizedVal);
            return true;
        });
    };

    const coreSwKey = (item) => item.name;

    if (filteredResults.trafoCores) filteredResults.trafoCores = getUniqueItems(filteredResults.trafoCores, coreSwKey).slice(0, 10);
    if (filteredResults.coilCores) filteredResults.coilCores = getUniqueItems(filteredResults.coilCores, coreSwKey).slice(0, 10);
    if (filteredResults.coil1Cores) filteredResults.coil1Cores = getUniqueItems(filteredResults.coil1Cores, coreSwKey).slice(0, 10);
    if (filteredResults.coil2Cores) filteredResults.coil2Cores = getUniqueItems(filteredResults.coil2Cores, coreSwKey).slice(0, 10);
    if (filteredResults.switches) filteredResults.switches = getUniqueItems(filteredResults.switches, coreSwKey).slice(0, 10);

    const wireKey = (w) => {
        const std = w.standard || '';
        const strands = w.strands || w.parallel || w.parallelStrands || w.parallel_strands || 1;
        const coating = w.coating || '';
        return `${std}_${strands}_${coating}`;
    };

    if (filteredResults.priWires) filteredResults.priWires = getUniqueItems(filteredResults.priWires, wireKey);
    if (filteredResults.secWires) filteredResults.secWires = getUniqueItems(filteredResults.secWires, wireKey);
    if (filteredResults.coilWires) filteredResults.coilWires = getUniqueItems(filteredResults.coilWires, wireKey);
    if (filteredResults.coil1Wires) filteredResults.coil1Wires = getUniqueItems(filteredResults.coil1Wires, wireKey);
    if (filteredResults.coil2Wires) filteredResults.coil2Wires = getUniqueItems(filteredResults.coil2Wires, wireKey);

    const resultsContainer = document.getElementById("advancedResults");

    let viewerHTML = "";
    const viewerDiv = document.getElementById("viewer3D");
    if (viewerDiv) {
        viewerHTML = viewerDiv.outerHTML;
    } else {
        viewerHTML = `<div id="viewer3D" style="width:100%; height:350px; background: linear-gradient(135deg, #547A95 0%, #a2b0c1 100%); border: 1px solid var(--border-color); border-radius: 10px; margin-top:20px; margin-bottom:20px; display:none; position: relative;"><h4 style="position:absolute; top:10px; left:10px; color:#ffb74d; margin:0; z-index:10;">${sanitizeHTML(safeGetT('adv_3d_preview_title') || '3D Nüve Önizlemesi')}</h4></div>`;
    }

    resultsContainer.innerHTML = viewerHTML;

    if (window.lastOptimizationWarning) {
        const warnEl = document.createElement('p');
        warnEl.style.cssText = "color:#ffb74d;text-align:center;padding:10px;";
        warnEl.textContent = (safeGetT('adv_partial_error_msg') || 'Bazı sonuçlar alınamadı') + ': ' + window.lastOptimizationWarning;
        resultsContainer.appendChild(warnEl);
    }

    const f_sw = (parseFloat(document.getElementById("advFreq")?.value) || 100) * 1000;
    const T_op_now = parseFloat(document.getElementById("operatingTemp")?.value) || currents.T_op || 85;
    const rho_T_now = 1.724e-8 * (1 + 0.00393 * (T_op_now - 20));
    const delta_mm_now = Math.sqrt(rho_T_now / (Math.PI * 4 * Math.PI * 1e-7 * f_sw)) * 1000;
    const maxStrandD = 2 * delta_mm_now;

    const pageTitle = (document.title || "").toLowerCase();
    const voutVal = Math.abs(parseFloat((document.getElementById('vout') || document.getElementById('vout_nom'))?.value)) || 12;
    const ioutEl = document.getElementById('ilout') || document.getElementById('iout') || document.getElementById('iout_dab') || document.getElementById('Iout');
    const I_out = parseFloat(ioutEl?.value) || 0;
    const ioutVal = I_out > 0 ? I_out : 10;
    const eff = parseFloat(document.getElementById('verim')?.value || 85) / 100;

    let R_th = parseFloat(document.getElementById("advRthSelect")?.value);
    if (isNaN(R_th) || document.getElementById("advRthSelect")?.value === 'manual') {
        R_th = parseFloat(document.getElementById("advRth")?.value) || 2.0;
    }

    const P_out = voutVal * ioutVal;

    let defaultSwitchQty = 1;
    if (pageTitle.includes('interleaved') || pageTitle.includes('push-pull') || pageTitle.includes('half-bridge') || pageTitle.includes('half bridge') || pageTitle.includes('weinberg') || (pageTitle.includes('llc') && !pageTitle.includes('full'))) {
        defaultSwitchQty = 2;
    } else if (pageTitle.includes('full-bridge') || pageTitle.includes('full bridge') || pageTitle.includes('dab')
        || pageTitle.includes('single active') || pageTitle.includes('(sab)') || (pageTitle.includes('llc') && pageTitle.includes('full'))) {
        defaultSwitchQty = 4;
    }

    let bestSwitchLoss = (filteredResults.switches && filteredResults.switches.length > 0) ? (filteredResults.switches[0].p_tot_W || 0) : 0;
    bestSwitchLoss *= defaultSwitchQty;

    let bestCoreLoss = 0;
    let bestCopperLoss = 0;
    let bestDielLoss = 0;

    if (currents.isDualCoil) {
        const bestCoil1 = (filteredResults.coil1Cores && filteredResults.coil1Cores.length > 0) ? filteredResults.coil1Cores[0] : null;
        const bestCoil2 = (filteredResults.coil2Cores && filteredResults.coil2Cores.length > 0) ? filteredResults.coil2Cores[0] : null;

        bestCoreLoss = (bestCoil1 ? (bestCoil1.coreLossW || 0) : 0) + (bestCoil2 ? (bestCoil2.coreLossW || 0) : 0);
        bestCopperLoss = (bestCoil1 ? (bestCoil1.copperLossW || 0) : 0) + (bestCoil2 ? (bestCoil2.copperLossW || 0) : 0);
        bestDielLoss = (bestCoil1 ? (bestCoil1.planarDielLossW || 0) : 0) + (bestCoil2 ? (bestCoil2.planarDielLossW || 0) : 0);
    } else {
        const bestTrafoCore = (filteredResults.trafoCores && filteredResults.trafoCores.length > 0) ? filteredResults.trafoCores[0] : null;
        const bestCoilCore = (filteredResults.coilCores && filteredResults.coilCores.length > 0) ? filteredResults.coilCores[0] : null;

        bestCoreLoss = (bestTrafoCore ? (bestTrafoCore.coreLossW || 0) : 0) + (bestCoilCore ? (bestCoilCore.coreLossW || 0) : 0);
        bestCopperLoss = (bestTrafoCore ? (bestTrafoCore.copperLossW || 0) : 0) + (bestCoilCore ? (bestCoilCore.copperLossW || 0) : 0);
        bestDielLoss = (bestTrafoCore ? (bestTrafoCore.planarDielLossW || 0) : 0) + (bestCoilCore ? (bestCoilCore.planarDielLossW || 0) : 0);
    }

    if (bestCopperLoss === 0 || isNaN(bestCopperLoss)) {
        let uiCu = 0;
        ['res_pl_dcr', 'res_ptr_dcr', 'res_pl1_dcr', 'res_pl2_dcr'].forEach(id => {
            let el = document.getElementById(id);
            if (el) {
                let val = parseFloat(el.innerText);
                if (!isNaN(val)) uiCu += val;
            }
        });
        if (uiCu > 0) bestCopperLoss = uiCu;
    }

    bestCopperLoss = bestCopperLoss || 0;

    // Primary inductance of the selected transformer (AL * N1^2), used by the bench lab
    // as the base for the leakage inductance estimate on transformer topologies.
    let fitcoreLpriUH = 0;
    const fitcoreTc = (filteredResults.trafoCores && filteredResults.trafoCores.length > 0) ? filteredResults.trafoCores[0] : null;
    if (fitcoreTc && fitcoreTc.al_nH > 0 && fitcoreTc.n1_calc > 0) {
        fitcoreLpriUH = Math.pow(fitcoreTc.n1_calc, 2) * fitcoreTc.al_nH * 1e-3;
    }

    window.fitcoreMagnetics = {
        coreLossW: bestCoreLoss || 0,
        copperLossW: bestCopperLoss || 0,
        switchLossW: bestSwitchLoss || 0,
        LpriUH: fitcoreLpriUH,
        igse: (bestCoreLoss || 0) > 0
    };
    if (typeof window.fitcoreRefreshLab === 'function') window.fitcoreRefreshLab();

    let P_loss;
    let isEstimatedLoss = false;

    const hasRealData = bestSwitchLoss > 0 || bestCoreLoss > 0 || bestCopperLoss > 0 || bestDielLoss > 0;
    if (hasRealData) {
        P_loss = bestSwitchLoss + bestCoreLoss + bestCopperLoss + bestDielLoss;
        isEstimatedLoss = false;
    } else {
        P_loss = P_out * ((1 / eff) - 1);
        isEstimatedLoss = true;
    }

    const Delta_T = P_loss * R_th;

    const isInductorPage = pageTitle.includes('inductor') || pageTitle.includes('indüktör');
    const isPlanarPage = (window._pageType || "").toLowerCase() === 'planar' || pageTitle.includes('planar');
    const isPageFlyback = pageTitle.includes('flyback') || (window._pageType || "").toLowerCase().includes('flyback');

    const hasNumericText = (id) => {
        const el = document.getElementById(id);
        return Boolean(el && el.innerText.trim() !== "-" && !isNaN(parseFloat(el.innerText)));
    };

    const states = {
        isDualCoil: currents.isDualCoil,
        calculateSwitches: !isInductorPage && !isPlanarPage,
        P_out: P_out,
        P_loss: P_loss,
        R_th: R_th,
        Delta_T: Delta_T,
        eff: eff,
        isEstimatedLoss: isEstimatedLoss,
        bestSwitchLoss: bestSwitchLoss,
        bestCoreLoss: bestCoreLoss,
        bestCopperLoss: bestCopperLoss,

        hasWmax: hasNumericText('wmax1'),
        hasVeOpt: hasNumericText('VeOpt'),
        isFlyback: isPageFlyback || (hasNumericText('wmax1') && hasNumericText('nOutput') && !hasNumericText('VeOpt')),
        isLinear: (window._pageType || "").toLowerCase().includes('linear') || pageTitle.includes('lineer'),
        hasBias: document.getElementById("advHasBias")?.checked || false,
        v_bias: parseFloat(document.getElementById("advVbias")?.value) || 12,
        i_bias: parseFloat(document.getElementById("advIbias")?.value) || 0.2
    };

    if (!states.isDualCoil) {
        states.isCoilOnly = states.hasWmax && !states.hasVeOpt && !hasNumericText('nOutput') && !isPageFlyback;
    }

    if (states.isLinear) {
        states.calculateSwitches = false;
    }

    renderAdvancedResults(filteredResults, maxStrandD, states);
};

function renderAdvancedResults(res, skinDepthD, states) {
    const loadingEl = document.getElementById('loadingMsgText');
    if (loadingEl) loadingEl.remove();

    const pageTitle = (document.title || "").toLowerCase();
    const isPlanarPage = (window._pageType || "").toLowerCase() === 'planar' || pageTitle.includes('planar');
    const planarCompMode = isPlanarPage ? (document.getElementById('planarComponentMode')?.value || 'transformer') : '';
    const planarTopoVal = (isPlanarPage && planarCompMode === 'transformer')
        ? (document.getElementById('planarTopology')?.value || '').toLowerCase()
        : '';

    const uiLang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    const planarSkinMsg = uiLang === 'tr'
        ? `Deri derinliği (δ): ${(skinDepthD / 2).toFixed(3)} mm — Planar PCB katman kalınlığı için önerilen üst sınır 2δ ≈ ${skinDepthD.toFixed(3)} mm (${Math.max(1, Math.round(skinDepthD / 0.035))} oz Cu).`
        : (uiLang === 'de'
            ? `Eindringtiefe (δ): ${(skinDepthD / 2).toFixed(3)} mm — Empfohlene Obergrenze der PCB-Kupferdicke 2δ ≈ ${skinDepthD.toFixed(3)} mm (${Math.max(1, Math.round(skinDepthD / 0.035))} oz Cu).`
            : `Skin depth (δ): ${(skinDepthD / 2).toFixed(3)} mm — Recommended PCB copper thickness upper limit 2δ ≈ ${skinDepthD.toFixed(3)} mm (${Math.max(1, Math.round(skinDepthD / 0.035))} oz Cu).`);
    const infoText1 = isPlanarPage
        ? sanitizeHTML(planarSkinMsg)
        : sanitizeHTML((safeGetT('adv_skin_effect_info') || "Recommended maximum single strand (Litz) diameter: {0} mm").replace('{0}', skinDepthD.toFixed(3)));
    const infoText2 = sanitizeHTML(safeGetT('adv_core_loss_info') || "Akıllı Mod Aktif: Frekansa bağlı olarak optimum akım yoğunluğu (J) otomatik olarak ayarlanmıştır.");
    const infoText4 = sanitizeHTML(safeGetT('adv_gap_info') || "Tasarımın topoloji gereksinimlerine göre uygun manyetik hava boşluklu (Gapped) veya boşluksuz (Ungapped) yapılar otomatik olarak filtrelenmiştir.");
    const infoText5 = sanitizeHTML(safeGetT('adv_note_info') || "Not: Yapay zeka önerileri, mevcut veri tabanına ve tahmin modellerine dayanmaktadır. Gerçek dünya sonuçları farklı olabilir, lütfen tasarımlarınızı prototiplemeden önce doğrulayın.");
    const infoText3 = sanitizeHTML(safeGetT('adv_fuzzy_score_info') || "Uygunluk Skoru (0-100): Seçtiğiniz metoda (Maliyet, Verim, Boyut) göre bileşenin kriterlerinizi ne oranda karşıladığını gösterir.");

    let html = `<div style="padding-bottom:20px;border-bottom:1px solid var(--border-color);margin-bottom:20px;">
    <p style="font-size:13px;color:var(--color-yellow);margin:5px 0;"><b>* </b> ${infoText4}</p>
    <p style="font-size:13px;color:var(--text-muted);margin:5px 0;">${infoText1}</p>
    <p style="font-size:13px;color:var(--text-muted);margin:5px 0;">${infoText2}</p>
    <p style="font-size:13px;color:var(--text-muted);margin:5px 0;">${infoText5}</p>
    <p style="font-size:13px;color:#81c784;margin:5px 0;"><b>* </b> ${infoText3}</p>
</div>`;

    const genCoreTable = (title, data) => {
        const bestCoreJson = (data && data.length > 0) ? encodeURIComponent(JSON.stringify(data[0])).replace(/'/g, "%27") : "{}";

        let t = `
            <div class="d-flex justify-content-between align-items-center mb-2 mt-3">
                <h4 class="section-title" style="margin:0;">${sanitizeHTML(title)}</h4>
                ${(data && data.length > 0) ? `<button class="btn btn-sm btn-outline-info fw-bold" onclick="window.runMonteCarloCore('${bestCoreJson}')">${sanitizeHTML((safeGetT('adv_monte_carlo_switch') || 'Monte Carlo Analysis (#1)').replace('(1#)', '(#1)'))}</button>` : ''}
            </div>
            <div class="table-responsive"><table class="adv-table">
        <thead><tr>
            <th>${sanitizeHTML(safeGetT('adv_tbl_rank') || 'Sıra')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_core_name') || 'Nüve')}</th>
            <th>${sanitizeHTML(safeGetT('adv_tbl_material') || 'Malzeme')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_bobbin') || 'Karkas')}</th>
            <th>${sanitizeHTML(safeGetT('adv_tbl_bmax') || 'Bm (AC Genlik mT)')}</th>
            <th>
                ${sanitizeHTML(safeGetT('adv_tbl_core_loss') || 'Nüve Kaybı')}
                <span class="info-icon" onclick="event.stopPropagation(); window.showIgseModal('${bestCoreJson}')" title="${sanitizeHTML(safeGetT('igse_tooltip_how') || 'Nasıl hesaplandı?')}" style="cursor:pointer;color:#00AEEF;font-size:14px;margin-left:4px;">ⓘ</span><br>
                <span style="font-size:10px;color:#aaa;">(Pv = mW/cm³)</span>
            </th>
            <th>${sanitizeHTML(safeGetT('adv_tbl_vendor_cost') || 'Maliyet / Satıcı')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_score') || 'Skor')}</th>
            <th>Link</th>
        </tr></thead><tbody>`;

        if (!data || data.length === 0)
            return t + `<tr><td colspan="9" style="color:#ef5350;padding:15px;">${sanitizeHTML(safeGetT('adv_no_core_found') || 'Uygun nüve bulunamadı.')}</td></tr></tbody></table></div>`;

        if (data[0] && data[0].pv > 600)
            t += `<tr><td colspan="9" style="background-color:#3b0000;color:#ffab91;padding:15px;font-size:14px;border:1px solid #ff5252;">
                <b>${sanitizeHTML(safeGetT('adv_high_core_loss_warning') || 'DİKKAT: Nüve kaybı çok yüksek! Lütfen frekansı düşürün veya daha büyük bir nüve seçin.')}</b></td></tr>`;

        data.forEach((item, index) => {
            let costDisplay = "";

            if (!item.totalCost || item.totalCost === 999 || item.costPerUnit === 999) {
                costDisplay = `<span style='color:#9e9e9e; font-weight:bold;'>no-cost</span>`;
            } else {
                const setLabel = item.isTwoPieceSet ? "(2-piece set)" : "(Single core)";
                costDisplay = `<b>${sanitizeHTML(item.totalCost.toFixed(2))} $</b> <br>` +
                    `<span style="font-size:10px;color:#aaa;">${setLabel} | One: ${sanitizeHTML(item.costPerUnit.toFixed(2))} $</span>`;
            }

            const lossColor = item.pv > 600 ? "#ef5350" : "#81c784";
            const formattedLossW = item.coreLossW < 0.01 ? "< 0.01 W" : `${item.coreLossW.toFixed(2)} W`;
            const formattedPv = item.pv < 1 ? "< 1" : item.pv.toFixed(0);

            const safeName = sanitizeHTML(item.name);
            const safeMaterial = sanitizeHTML(item.material);
            const safeBobbin = sanitizeHTML(item.bobbinName);
            const safeDistributor = sanitizeHTML(item.distributor);
            const safeUrl = sanitizeURL(item.url);

            const n1_val = item.n1_calc || "-";
            const n2_val = item.n2_calc > 0 ? ` / N2: ${item.n2_calc}` : "";
            const turnsDisplay = `<br><span style="font-size:11px; color:#ffb74d; background: rgba(255,183,77,0.1); padding: 2px 4px; border-radius: 3px; display:inline-block; margin-top:3px;">N1: ${n1_val}${n2_val}</span>`;

            let rowStyling = index === 0 ? "class='row-best-opt'" : "";
            if (item.windowExceeded) {
                rowStyling = `style="background-color: rgba(229, 57, 53, 0.15); border-left: 4px solid #e53935;"`;
            }

            const fillPct = item.fillRatio ? ` (%${(item.fillRatio * 100).toFixed(0)})` : "";

            const fitWarningBadge = item.windowExceeded
                ? `<br><span style="font-size:11px; color:#fff; background:#e53935; padding:2px 5px; border-radius:3px; display:inline-block; margin-top:4px;">${safeGetT('too_small')} ${fillPct}</span>`
                : "";

            const planarHfBadge = (item.planarLlkUh !== null && item.planarLlkUh !== undefined)
                ? `<br><span style="font-size:10px; color:#80deea; background:rgba(0,174,239,0.12); padding:2px 5px; border-radius:3px; display:inline-block; margin-top:3px;">L_lk:${item.planarLlkUh}µH · C_ww:${item.planarCwwPf ?? '-'}pF · SRF≈${item.planarSrfKhz ? (item.planarSrfKhz >= 1000 ? (item.planarSrfKhz / 1000).toFixed(1) + 'MHz' : item.planarSrfKhz + 'kHz') : '-'}</span>`
                : "";

            const coreDataJson = encodeURIComponent(JSON.stringify(item)).replace(/'/g, "%27");

            t += `<tr ${rowStyling} 
      style="cursor:pointer;" title="Click for 3D view!"
      onclick="window.render3DCore('${coreDataJson}')">
            <td><strong>#${index + 1}</strong><span style="color:#81c784;font-size:11px;">
                ${index === 0 && !item.windowExceeded ? "<br>" + sanitizeHTML(safeGetT('adv_best') || 'En İyi') : ""}</span></td>
            <td style="text-align:left; color:#00AEEF; font-weight:bold;">
                ${safeName} <br>
                <span style="font-size:10px;color:#888;">(${sanitizeHTML(safeGetT('adv_show_3d') || '3D Göster')})</span>
                ${turnsDisplay}
                ${fitWarningBadge}
                ${planarHfBadge}
            </td>
            <!-- Diğer td elemanları aynı kalacak -->
            <td><strong>${safeMaterial}</strong></td>
            <td>${safeBobbin}</td>
            <td style="color:#00AEEF;">${sanitizeHTML(parseFloat(item.bmax).toFixed(2))}</td>
            <td style="color:${lossColor};"><b>${sanitizeHTML(formattedLossW)}</b><br>
                <span style="font-size:11px;opacity:0.8;">${sanitizeHTML(formattedPv)} mW/cm³</span>
                <span onclick="event.stopPropagation(); window.showIgseModal('${coreDataJson}')" style="cursor:pointer;color:#00AEEF;margin-left:5px;">ⓘ</span>
            </td>
        <td>${safeDistributor}<br>${costDisplay}</td>
        <td><b>${sanitizeHTML(item.fuzzyScore.toFixed(1))}</b>
        <span style="font-size:11px; color:var(--text-muted);">/100</span></td>
        <td>
            <a href="${safeUrl}" target="_blank" onclick="event.stopPropagation();" class="btn btn-sm btn-outline-info" style="padding:2px 5px; font-size:11px;">🔗</a>
        </td>
    </tr>`;
        });
        return t + `</tbody></table></div>`;
    };

    const genWireTable = (title, data) => {
        const isPlanarTracks = isPlanarPage || (Array.isArray(data) && data.some(w => String(w.type || '').toLowerCase() === 'planar'));
        const colDiaLbl = isPlanarTracks
            ? (safeGetT('adv_tbl_planar_track_dim') && safeGetT('adv_tbl_planar_track_dim') !== 'adv_tbl_planar_track_dim' ? safeGetT('adv_tbl_planar_track_dim') : 'İz Gen. × Kal. (mm)')
            : (safeGetT('adv_tbl_wire_dia') || 'Çap (mm)');
        const colParLbl = isPlanarTracks
            ? (safeGetT('adv_tbl_planar_par_layers') && safeGetT('adv_tbl_planar_par_layers') !== 'adv_tbl_planar_par_layers' ? safeGetT('adv_tbl_planar_par_layers') : 'Paralel Katman')
            : (safeGetT('adv_tbl_strands') || 'Paralel Damar');

        let t = `<h4 class="section-title">${sanitizeHTML(title)}</h4><div class="table-responsive"><table class="adv-table">
            <thead><tr>
                <th>${sanitizeHTML(safeGetT('adv_tbl_awg') || 'Standart')}</th><th>${sanitizeHTML(colDiaLbl)}</th>
                <th>${sanitizeHTML(colParLbl)}</th><th>${sanitizeHTML(safeGetT('adv_tbl_total_area') || 'Top. Kesit (mm²)')}</th>
                <th>${sanitizeHTML(safeGetT('adv_tbl_cma') || 'CMA')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_coating') || 'Kaplama')}</th>
            </tr></thead><tbody>`;

        if (!data || data.length === 0)
            return t + `<tr><td colspan="6" style="color:#ef5350;padding:15px;">${sanitizeHTML(safeGetT('adv_no_wire_found') || 'Tel seçimi yapılamadı.')}</td></tr></tbody></table></div>`;

        data.forEach((wire, index) => {
            let cmaColor = wire.cma < 200 ? "#ef5350" : (wire.cma > 500 ? "#ffb74d" : "#81c784");
            const safeStandard = sanitizeHTML(wire.standard);

            let safeCoating = sanitizeHTML(wire.coating);
            if (wire.coating.includes("Foil") || wire.coating.includes("Folyo")) {
                safeCoating = `<span style="color:#ffb74d; font-weight:bold;">${safeCoating}</span>`;
            } else if (wire.coating.includes("Litz")) {
                safeCoating = `<span style="color:#00AEEF; font-weight:bold;">${safeCoating}</span>`;
            } else if (isPlanarTracks) {
                safeCoating = `<span style="color:#81c784; font-weight:bold;">${safeCoating}</span>`;
            }

            const parText = wire.strands > 1
                ? `<span style="color:#00AEEF;font-weight:bold;">${sanitizeHTML(wire.strands)} ${sanitizeHTML(isPlanarTracks ? 'Paralel Katman' : (safeGetT('adv_parallel_strands') || 'Paralel'))}</span>`
                : sanitizeHTML(isPlanarTracks ? 'Tek Katman' : (safeGetT('adv_single_wire') || 'Tek Tel'));

            t += `<tr ${index === 0 ? "class='row-best-opt'" : ""}>
                <td><strong>${safeStandard}</strong></td>
                <td>${sanitizeHTML(wire.d_mm)}</td>
                <td>${parText}</td>
                <td>${sanitizeHTML(wire.totalArea)}</td>
                <td style="color:${cmaColor};font-weight:bold;">${sanitizeHTML(wire.cma)}</td>
                <td>${safeCoating}</td>
            </tr>`;
        });
        return t + `</tbody></table></div>`;
    };

    const genSwitchTable = (title, data) => {
        let t = `
            <div class="d-flex justify-content-between align-items-center mb-2 mt-3">
                <h4 class="section-title" style="color: #00AEEF; border-bottom-color: #00AEEF; margin:0;">${sanitizeHTML(title)}</h4>
                <button class="btn btn-sm btn-outline-info fw-bold" onclick="window.runMonteCarloSwitch(0)">${sanitizeHTML((safeGetT('adv_monte_carlo_switch') || 'Monte Carlo Analysis (#1)').replace('(1#)', '(#1)'))}</button>
            </div>
            <div class="table-responsive"><table class="adv-table">
            <thead><tr style="background-color: #004d40;">
                <th>${sanitizeHTML(safeGetT('adv_tbl_rank') || 'Sıra')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_semi_name') || 'Model')}</th>
                <th>${sanitizeHTML(safeGetT('adv_tbl_semi_type') || 'Teknoloji')}</th><th>${sanitizeHTML(safeGetT('adv_tbl_semi_v_i') || 'V/I Rating')}</th>
                <th>${sanitizeHTML(safeGetT('adv_tbl_semi_pcond') || 'İletim Kaybı (W)')}</th>
                <th>${sanitizeHTML(safeGetT('adv_tbl_semi_psw') || 'Anahtarlama Kaybı (W)')}</th>
                <th>${sanitizeHTML(safeGetT('adv_tbl_semi_ptot') || 'Tahmini Toplam Kayıp (W)')}</th>
                <th>Link</th>
            </tr></thead><tbody>`;

        if (!data || data.length === 0)
            return t + `<tr><td colspan="8" style="color:#ef5350;padding:15px;">A suitable switching element could not be found for this voltage level.</td></tr></tbody></table></div>`;

        data.forEach((item, index) => {
            let techColor = item.type.includes("GaN") ? "#b388ff" : (item.type.includes("SiC") ? "#8c9eff" : "#ffcc80");
            const formattedPCond = item.p_cond_W < 0.01 ? "< 0.01 W" : `${item.p_cond_W.toFixed(2)} W`;
            const formattedPSw = item.p_sw_W < 0.01 ? "< 0.01 W" : `${item.p_sw_W.toFixed(2)} W`;
            const formattedPTot = item.p_tot_W < 0.01 ? "< 0.01 W" : `${item.p_tot_W.toFixed(2)} W`;

            const safeName = sanitizeHTML(item.name);
            const safeMfg = sanitizeHTML(item.manufacturer);
            const safeHousing = sanitizeHTML(item.housing);
            const safeType = sanitizeHTML(item.type);
            const safeLink = sanitizeURL(item.link);

            t += `<tr ${index === 0 ? "class='row-best-opt' style='border-left: 4px solid #00AEEF; background-color: rgba(0, 174, 239, 0.1);'" : ""}>
                <td><strong>#${index + 1}</strong></td>
                <td style="text-align:left; color:#e0e0e0; font-weight:bold;">${safeName} <br><span style="font-size:10px;color:#888;">(${safeMfg} - ${safeHousing})</span></td>
                <td style="color:${techColor}; font-weight:bold;">${safeType}</td>
                <td>${sanitizeHTML(item.v_max)}V / ${sanitizeHTML(item.i_max)}A</td>
                <td style="color:#ffd54f;">${sanitizeHTML(formattedPCond)}</td>
                <td style="color:#4fc3f7;">${sanitizeHTML(formattedPSw)}</td>
                <td style="color:#81c784; font-size:14px;"><b>${sanitizeHTML(formattedPTot)}</b></td>
                <td><a href="${safeLink}" target="_blank" class="btn btn-sm btn-outline-info" style="padding:2px 5px; font-size:11px;">🔗</a></td>
            </tr>`;
        });
        return t + `</tbody></table></div>`;
    };

    const isLLC = pageTitle.includes('llc') || pageTitle.includes('resonance') || pageTitle.includes('rezonans') || planarTopoVal === 'llc_fb' || planarTopoVal === 'llc_hb';
    const isDAB = pageTitle.includes('dab') || pageTitle.includes('dual active') || planarTopoVal === 'dab';
    const isSAB = pageTitle.includes('single active') || pageTitle.includes('(sab)');
    const isWeinberg = pageTitle.includes('weinberg');
    const lkFam = getLeakageFamily(states);

    if (states.isDualCoil) {
        html += genCoreTable(safeGetT('adv_title_l1_cores') || 'L1 (Giriş) Bobini Nüveleri', res.coil1Cores || []);
        html += genWireTable(safeGetT('adv_title_l1_wires') || 'L1 Bobin Telleri', res.coil1Wires || []);
        html += genCoreTable(safeGetT('adv_title_l2_cores') || 'L2 (Çıkış) Bobini Nüveleri', res.coil2Cores || []);
        html += genWireTable(safeGetT('adv_title_l2_wires') || 'L2 Bobin Telleri', res.coil2Wires || []);
    } else {
        if (states.hasVeOpt) {
            let trafoTitle = isWeinberg ? (safeGetT('adv_title_weinberg_trafo_cores') || 'Push-Pull Trafo Nüveleri') : (safeGetT('adv_title_trafo_cores') || 'Trafo Nüveleri');
            html += genCoreTable(trafoTitle, res.trafoCores || []);
            html += genWireTable(safeGetT('adv_title_pri_wires') || 'Primer Telleri', res.priWires || []);
            html += genWireTable(safeGetT('adv_title_sec_wires') || 'Sekonder Telleri', res.secWires || []);
        }

        if (states.hasWmax) {
            if (states.isFlyback) {
                html += genCoreTable(safeGetT('adv_title_flyback_cores') || 'Flyback Trafo Nüveleri', res.coilCores || []);
                html += genWireTable(safeGetT('adv_title_flyback_pri_wires') || 'Primer Telleri', res.priWires || []);
                html += genWireTable(safeGetT('adv_title_flyback_sec_wires') || 'Sekonder Telleri', res.secWires || []);

                if (states.hasBias && res.biasWires && res.biasWires.length > 0) {
                    html += genWireTable(safeGetT('adv_title_flyback_bias_wires') || 'Bias (Aux) Sargı Telleri', res.biasWires);

                    if (res.coilCores && res.coilCores.length > 0) {
                        const bestN1 = res.coilCores[0].n1_calc;
                        const nOutput = parseFloat(document.getElementById('nOutput')?.innerText) || 1;
                        const vout = parseFloat(document.getElementById('vout')?.value) || parseFloat(document.getElementById('vout_nom')?.value) || 12;
                        const N3 = Math.max(1, Math.round(bestN1 * (states.v_bias + 0.7) / ((vout + 0.7) * nOutput)));

                        html += `
                        <div style="background: rgba(63,81,181,0.1); border-left: 4px solid #3f51b5; padding: 12px; margin-bottom: 25px; border-radius: 4px;">
                            <h4 style="margin: 0 0 8px 0; color: #7986cb;">${sanitizeHTML(safeGetT('adv_bias_info_title') || 'Bias (Aux) Sargı Referansı')}</h4>
                            <p style="margin: 0; font-size: 13px; color: var(--text-main);">
                                ${sanitizeHTML(safeGetT('adv_bias_info_desc') || 'En ideal nüve tercihine (#1) göre hesaplanan Bias sarım sayısı')} 
                                (<b>N3</b>) : <b style="color: var(--color-yellow); font-size: 15px;">${sanitizeHTML(N3)} ${sanitizeHTML(safeGetT('adv_bias_info_unit') || 'Tur')}</b>
                            </p>
                            <p style="margin: 4px 0 0 0; font-size: 11px; color: var(--text-muted);">
                                * V_bias = ${sanitizeHTML(states.v_bias)}V | I_bias = ${sanitizeHTML(states.i_bias)}
                            </p>
                        </div>`;
                    }
                }
            } else if (pageTitle.includes('llc') || pageTitle.includes('dab') || pageTitle.includes('single active') || pageTitle.includes('(sab)')) {
                html += `<div style="background: rgba(255, 183, 77, 0.1); border-left: 3px solid #ffb74d; padding: 10px; margin-top: 15px; border-radius: 4px;">
                    <p style="font-size: 12px; color: #ffb74d; margin: 0;"><b>${sanitizeHTML(safeGetT('alt_bobin') || 'Alternatif Harici Bobin:')} </b> <i>${sanitizeHTML(safeGetT('rez_bobin') || 'LLC/DAB topolojilerinde kaçak endüktansı trafoya entegre etmek yerine harici bir rezonans/seri bobin kullanmayı tercih ederseniz aşağıdaki önerileri değerlendirebilirsiniz.')}</i></p>
                </div><br>`;
                html += genCoreTable(safeGetT('adv_title_resonant_inductor_cores') || 'Rezonans Bobini (L_r) İçin Nüve Önerileri', res.coilCores || []);
                html += genWireTable(safeGetT('adv_title_resonant_inductor_wires') || 'Rezonans Bobini Tel Önerileri', res.coilWires || []);
            } else if (states.isCoilOnly) {
                html += genCoreTable(safeGetT('adv_title_inductor_cores') || 'Bobin Nüveleri', res.coilCores || []);
                html += genWireTable(safeGetT('adv_title_inductor_wires') || 'Bobin Telleri', res.coilWires || []);
            } else if (isWeinberg) {
                html += genCoreTable(safeGetT('adv_title_weinberg_coil_cores') || 'Flyback Kuplajlı Bobin Nüveleri', res.coilCores || []);
                html += genWireTable(safeGetT('adv_title_inductor_wires') || 'Bobin Telleri', res.coilWires || []);
            } else {
                html += genCoreTable(safeGetT('adv_title_filter_inductor_cores') || 'Çıkış Filtre Bobini Nüveleri', res.coilCores || []);
                html += genWireTable(safeGetT('adv_title_filter_inductor_wires') || 'Bobin Telleri', res.coilWires || []);
            }
        }
    }

    if (states.calculateSwitches !== false) {
        html += genSwitchTable(safeGetT('adv_title_switches') || "Yarı İletken Anahtarlama Elemanı", res.switches || []);
    }

    if (states.isLinear && window.lastTrafoResults) {
        const trRes = window.lastTrafoResults;
        const La = trRes.La !== undefined ? trRes.La.toFixed(3) : '-';
        const Lb = trRes.Lb !== undefined ? trRes.Lb.toFixed(3) : '-';
        const Lc = trRes.Lc !== undefined ? trRes.Lc.toFixed(3) : '-';
        const zrMag = trRes.Z_R ? Math.sqrt(trRes.Z_R.r ** 2 + trRes.Z_R.i ** 2).toFixed(3) : '-';
        const kVal = trRes.k !== undefined ? trRes.k.toFixed(4) : '-';

        html += `
        <div class="adv-box" style="border: 1px solid #3f51b5; margin-top: 10px; background: rgba(63,81,181,0.07);">
            <h4 style="color:#7986cb;">${sanitizeHTML(safeGetT('adv_label_t_equivalent_summary') || 'T-Eşdeğer Devre Özeti (Trafo)')}</h4>
            <table class="adv-table">
                <tr>
                    <th>L_a = L₁ − M</th>
                    <th>L_b = L₂ − M</th>
                    <th>L_c = M</th>
                </tr>
                <tr>
                    <td>${sanitizeHTML(La)} mH</td>
                    <td>${sanitizeHTML(Lb)} mH</td>
                    <td>${sanitizeHTML(Lc)} mH</td>
                </tr>
            </table>
            <p style="font-size:12px; color:var(--text-muted); margin-top:8px;">
                ${sanitizeHTML(safeGetT('adv_label_coupling_coefficient') || 'Bağlaşım Katsayısı (k)')} = <b>${sanitizeHTML(kVal)}</b> &nbsp;|&nbsp;
                ${sanitizeHTML(safeGetT('adv_label_reflected_impedance') || 'Yansıyan Empedans |Z_R|')} = <b>${sanitizeHTML(zrMag)} Ω</b>
            </p>
        </div>`;
    }

    const currentFreqKhz = parseFloat(document.getElementById('advFreq')?.value) || parseFloat(document.getElementById('f_khz')?.value) || parseFloat(document.getElementById('p_fsw')?.value) || 100;
    const isIsolated = states.hasVeOpt || states.isFlyback;
    const isHardSwitchedIsolated = isIsolated && !isLLC && !isDAB && !isSAB && !states.isLinear;

    if (isHardSwitchedIsolated && !states.isDualCoil) {
        let L_primary_uH = 0;
        // Peak current: the page's published peak (Imax_global) when it exists, same source as bench_lab.
        const lkImaxPage = (typeof window.Imax_global === 'number' && window.Imax_global > 0) ? window.Imax_global : 0;
        let I_peak = lkImaxPage ||
            parseFloat(document.getElementById('ipeak')?.innerText) ||
            parseFloat(document.getElementById('Ipeak')?.innerText) ||
            parseFloat(document.getElementById('deltaILMax')?.innerText) || 0;
        let bestCore = null;
        let isAlreadyPrimaryPeak = false;

        if (isPlanarPage && window.lastPlanarState && window.lastPlanarState.I_pri_pk > 0) {
            I_peak = window.lastPlanarState.I_pri_pk;
            isAlreadyPrimaryPeak = true;
        } else if (I_peak <= 0) {
            const ioutEl = document.getElementById('ilout') || document.getElementById('iout') || document.getElementById('iout_dab') || document.getElementById('Iout');
            const P_out = (parseFloat(document.getElementById('vout')?.value) || 24) * (parseFloat(ioutEl?.value) || 1);
            const V_in = parseFloat(document.getElementById('vin_nom')?.value) || 24;
            I_peak = (P_out / V_in) * 1.5;
            isAlreadyPrimaryPeak = true;
        } else if (!lkImaxPage && lkFam !== 'flyback' && lkFam !== 'weinberg') {
            // forward/bridge pages without a published peak: deltaILMax is the choke ripple, so peak = Iout + dI/2
            const lkIout = parseFloat(document.getElementById('ilout')?.value) || 0;
            if (lkIout > 0) I_peak = lkIout + 0.5 * I_peak;
        }
        // Choke-side current on forward/bridge pages is referred to the primary with the turns ratio.
        if (!isAlreadyPrimaryPeak && window.LeakageModel && typeof window.LeakageModel.primaryPeak === 'function') {
            I_peak = window.LeakageModel.primaryPeak(lkFam, I_peak, parseFloat(document.getElementById('nOutput')?.innerText) || 1);
        }

        if (states.isFlyback) {
            const flyCore = res.coilCores && res.coilCores[0];
            L_primary_uH = (isPlanarPage && flyCore && flyCore.l_actual_H > 0)
                ? (flyCore.l_actual_H * 1e6)
                : (parseFloat(document.getElementById('lOutput')?.innerText) || 0);
        } else if (res.trafoCores && res.trafoCores.length > 0) {
            bestCore = res.trafoCores[0];
            if (bestCore.al_nH && bestCore.Ae_mm2) {
                let n1_est = bestCore.n1_calc || 1;
                L_primary_uH = Math.pow(n1_est, 2) * bestCore.al_nH * 1e-3;
            }
        }

        const LM = window.LeakageModel;
        const lkCls = (LM && typeof LM.classOf === 'function') ? LM.classOf(lkFam) : 'none';
        const bestPlanarCore = states.isFlyback
            ? (res.coilCores && res.coilCores[0])
            : bestCore;
        const hasServerPlanarLlk = isPlanarPage && bestPlanarCore && bestPlanarCore.planarLlkUh > 0;
        const L_leak_est = hasServerPlanarLlk
            ? bestPlanarCore.planarLlkUh
            : estimateLeakageInductance(L_primary_uH, lkFam);
        const leakSourceNote = hasServerPlanarLlk
            ? (uiLang === 'tr' ? '(Planar PCB geometri modeli)' : (uiLang === 'de' ? '(Planar-PCB-Geometriemodell)' : '(Planar PCB geometry model)'))
            : (safeGetT('adv_leakage_base') || "(Primerin %{0}'i baz alınmıştır)").replace('{0}', (LM && typeof LM.percentText === 'function') ? LM.percentText(lkFam, uiLang) : '0.5');

        if (L_primary_uH > 0) {
            const V_in_val = parseFloat(document.getElementById('vin_nom')?.value) || 24;

            const snubNOutputEl = document.getElementById('nOutput');
            const snubNOutput = (snubNOutputEl && !isNaN(parseFloat(snubNOutputEl.innerText))) ? parseFloat(snubNOutputEl.innerText) : 0;
            const snubVout = parseFloat((document.getElementById('vout') || document.getElementById('vout_nom'))?.value) || 0;
            const snubVfRaw = parseFloat(document.getElementById('p_vd')?.value);
            const snubVf = isNaN(snubVfRaw) ? 0.7 : snubVfRaw;
            const wbCalc = window.weinbergLastCalc;
            const V_ref = (LM && typeof LM.clampRefVoltage === 'function')
                ? LM.clampRefVoltage(lkFam, { vin: V_in_val, vout: snubVout, vf: snubVf, n: snubNOutput, Vr: wbCalc && wbCalc.Vr })
                : 0;

            // Same RCD clamp model as bench_lab: Vclamp = ratio x Vref, dissipated energy = E_leak x Vclamp/(Vclamp-Vref)
            const clampDsn = (lkCls === 'clamp' && LM && typeof LM.clampDesign === 'function')
                ? LM.clampDesign({ LlkH: L_leak_est * 1e-6, Ipk: I_peak, fHz: currentFreqKhz * 1000, Vref: V_ref })
                : null;
            const V_clamp = clampDsn ? clampDsn.Vclamp : 0;
            const E_leak = clampDsn ? clampDsn.E_clamp_J : 0.5 * (L_leak_est * 1e-6) * Math.pow(I_peak, 2);
            const R_snub_est = clampDsn ? Math.round(clampDsn.R_ohm) : 0;

            if (lkCls === 'recovered') {
                html += `
            <div class="adv-box" style="border: 1px solid var(--color-orange); margin-top: 10px; background: rgba(255, 165, 0, 0.05);">
                <h4 style="color:var(--color-orange); border-bottom: 1px solid var(--color-orange); padding-bottom: 5px; margin-top: 0;">${sanitizeHTML(safeGetT('adv_leakage_title') || '⚠️ Kaçak Endüktans ve Güvenlik Analizi')}</h4>
                <p style="font-size:13px; margin: 5px 0;">${sanitizeHTML(safeGetT('adv_leakage_est') || 'Tahmini Kaçak Endüktans (L_leak):')} <b style="color:var(--text-main);">${L_leak_est.toFixed(isPlanarPage ? 3 : 2)} µH</b> <span style="opacity:0.7;">${sanitizeHTML(leakSourceNote)}</span></p>
                <p style="font-size:12px; color:var(--text-muted); margin: 5px 0 0;">${sanitizeHTML(safeGetT('adv_leakage_recovered') || 'Llk enerjisi DC baraya döner. Kayıp kalemi değil.')}</p>
            </div>`;
            } else
            html += `
            <div class="adv-box" style="border: 1px solid var(--color-orange); margin-top: 10px; background: rgba(255, 165, 0, 0.05);">
                <h4 style="color:var(--color-orange); border-bottom: 1px solid var(--color-orange); padding-bottom: 5px; margin-top: 0;">${sanitizeHTML(safeGetT('adv_leakage_title') || '⚠️ Kaçak Endüktans ve Güvenlik Analizi')}</h4>
                <p style="font-size:13px; margin: 5px 0;">${sanitizeHTML(safeGetT('adv_leakage_est') || 'Tahmini Kaçak Endüktans (L_leak):')} <b style="color:var(--text-main);">${L_leak_est.toFixed(isPlanarPage ? 3 : 2)} µH</b> <span style="opacity:0.7;">${sanitizeHTML(leakSourceNote)}</span></p>
                <p style="font-size:13px; margin: 5px 0;">${sanitizeHTML(safeGetT('adv_leakage_energy') || 'Her anahtarlamada sönümlenmesi gereken enerji:')} <b style="color:#ef5350;">${(E_leak * 1000).toFixed(3)} mJ</b></p>
                <div class="table-responsive" style="margin-top:10px;">
                    <table class="adv-table" style="margin-bottom:0;">
                        <thead>
                            <tr>
                                <th style="background-color: var(--surface-dark); color: var(--color-yellow); border-color: var(--border-color);">${sanitizeHTML(safeGetT('adv_snubber_suggested') || 'Önerilen Sönümleme Ağı')}</th>
                                <th style="background-color: var(--surface-dark); color: var(--color-yellow); border-color: var(--border-color);">${sanitizeHTML(safeGetT('adv_snubber_critical') || 'Kritik Bileşen Değeri')}</th>
                                <th style="background-color: var(--surface-dark); color: var(--color-yellow); border-color: var(--border-color);">${sanitizeHTML(safeGetT('adv_snubber_winding') || 'Tavsiye Edilen Sarım')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="border-color: var(--border-color);">RCD Snubber / Active Clamp</td>
                                <td style="border-color: var(--border-color); color:var(--color-green); font-weight:bold;">
                                    R_snub ≈ ${R_snub_est > 0 ? R_snub_est + ' Ω' : '—'}<br>
                                    <span style="font-size:10px; color:var(--text-muted); font-weight:normal;">${V_clamp > 0 ? '(V_clamp ≈ ' + Math.round(V_clamp) + 'V)' : ''}</span>
                                </td>
                                <td style="border-color: var(--border-color); color:#00AEEF;">Sandwich (P-S-P)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p style="font-size:11px; color:var(--text-muted); margin-top:5px; margin-bottom:0;">${sanitizeHTML(safeGetT('adv_snubber_note') || '* Sandwich sarım kullanarak kaçak endüktansı %50 azaltabilir ve anahtarlama kayıplarını minimuma indirebilirsiniz.')}</p>
            </div>`;
        }
    } else if (isLLC || isDAB || isSAB) {
        let bestCore = res.trafoCores && res.trafoCores.length > 0 ? res.trafoCores[0] : null;
        let L_primary_uH = 0;
        if (bestCore && bestCore.al_nH && bestCore.n1_calc) {
            L_primary_uH = Math.pow(bestCore.n1_calc, 2) * bestCore.al_nH * 1e-3;
        }
        const L_leak_est = (isPlanarPage && bestCore && bestCore.planarLlkUh > 0)
            ? bestCore.planarLlkUh
            : estimateLeakageInductance(L_primary_uH, lkFam);
        const planarTank = isPlanarPage ? window.lastPlanarState?.opt?.tank : null;
        const planarReqTankUh = planarTank
            ? (planarTank.kind === 'dab'
                ? planarTank.L_ser_uH
                : ((window.lastPlanarState?.L_lk_uH || 0) + (planarTank.L_add_uH || 0)))
            : 0;
        const L_required_uH = isPlanarPage
            ? (planarReqTankUh > 0 ? planarReqTankUh : (parseFloat(document.getElementById('llkOutput')?.innerText) || L_leak_est))
            : (parseFloat(document.getElementById('lOutput')?.innerText) || parseFloat(document.getElementById('Lr')?.innerText) || 0);
        const reqLabel = isPlanarPage
            ? (isDAB ? 'Gereken L_ser:' : (safeGetT('adv_leakage_req_l') || 'Gereken Lr:'))
            : (safeGetT('adv_leakage_req_l') || 'Gereken Lr:');
        const al_val = bestCore?.al_nH?.toFixed(0) || '?';
        const advice_str = sanitizeHTML((safeGetT('adv_leakage_winding_advice') || "").replace('{0}', L_required_uH.toFixed(2)));

        html += `
        <div class="adv-box" style="border: 1px solid var(--color-green); margin-top: 10px; background: rgba(129, 199, 132, 0.05);">
            <h4 style="color:var(--color-green); border-bottom: 1px solid var(--color-green); padding-bottom: 5px; margin-top: 0;">${sanitizeHTML(safeGetT('adv_leakage_util_title') || 'Kaçak Endüktans Kullanımı')}</h4>
            <p style="font-size:13px; margin:5px 0;">${sanitizeHTML(reqLabel)} <b style="color:var(--text-main);">${L_required_uH.toFixed(2)} µH</b></p>
            <p style="font-size:13px; margin:5px 0;">${sanitizeHTML(safeGetT('adv_leakage_est_natural') || 'Tahmini Kaçak (L_leak):')} <b style="color:#00AEEF;">${L_leak_est.toFixed(isPlanarPage ? 3 : 2)} µH</b> <span style="opacity:0.7;">(AL=${sanitizeHTML(al_val)})</span></p>
            <p style="font-size:12px; color:var(--text-muted); margin-top:10px;">${sanitizeHTML(safeGetT('adv_leakage_useful_desc') || 'Rezonans topolojilerinde kaçak endüktans faydalı olarak kullanılabilir.')}</p>
            <p style="font-size:12px; color:var(--color-yellow); margin-top:5px; margin-bottom:0;">${advice_str}</p>
        </div>`;
    }

    if (currentFreqKhz >= 150 && !isPlanarPage) {
        const hfDesc = sanitizeHTML((safeGetT('adv_hf_warning_desc') || "Devreniz {0} kHz frekansında çalışıyor. Cilt etkisi (Skin effect) ve yakınlık etkisi (Proximity effect) kayıplarını azaltmak için Litz teli kullanmanız zorunludur.").replace('{0}', currentFreqKhz));
        html += `
        <div class="adv-box" style="border: 1px dashed var(--color-orange); margin-top: 10px; background: rgba(255, 183, 77, 0.05);">
            <p style="color:var(--color-orange); font-size:12px; margin:0;">
                <b>${sanitizeHTML(safeGetT('adv_hf_warning_title') || 'Yüksek Frekans Uyarısı:')}</b> ${hfDesc}
            </p>
        </div>`;
    }

    window.lastThermalStates = states;

    const isInductorPage = pageTitle.includes('inductor') || pageTitle.includes('indüktör');

    if (!isInductorPage && !states.isLinear && states.P_out && states.P_loss !== undefined) {
        let noteText = "";
        if (states.isEstimatedLoss) {
            noteText = sanitizeHTML((safeGetT('adv_thermal_note_est') || "")
                .replace('{0}', (states.eff * 100).toFixed(1))
                .replace('{1}', states.R_th.toFixed(1)));
        } else {
            noteText = sanitizeHTML((safeGetT('adv_thermal_note_real') || "")
                .replace('{0}', states.bestSwitchLoss.toFixed(2))
                .replace('{1}', states.bestCoreLoss.toFixed(2))
                .replace('{2}', states.bestCopperLoss.toFixed(2))
                .replace('{3}', states.R_th.toFixed(1)));
        }

        html += `
        <div class="adv-box" style="border: 1px solid #e53935; margin-top: 15px; background: rgba(229, 57, 53, 0.05);">
            <h4 style="color:#e53935; margin-bottom: 10px;">${sanitizeHTML(safeGetT('adv_thermal_title') || 'Termal Analiz ve Isı Üretimi Tahmini')}</h4>
            <div style="display:flex; flex-wrap:wrap; gap:15px;">
                <div style="flex:1; min-width:150px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_thermal_pout') || 'Çıkış Gücü (P_out)')}</span><br>
                    <b style="color:var(--text-main); font-size:18px;">${states.P_out.toFixed(2)} W</b>
                </div>
                <div style="flex:1; min-width:150px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_thermal_ploss') || 'Isıl Kayıp (P_loss)')}</span><br>
                    <b style="color:#ffb74d; font-size:18px;">${states.P_loss.toFixed(2)} W</b>
                </div>
                <div style="flex:1; min-width:150px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_thermal_deltat') || 'Sıcaklık Artışı (ΔT)')}</span><br>
                    <b style="color:#ef5350; font-size:18px;">+${states.Delta_T.toFixed(1)} °C</b>
                </div>
            </div>
            <p style="font-size:11px; color:var(--text-muted); margin-top:10px; margin-bottom:0;">
                ${noteText}
            </p>
            
            <div class="mt-3 text-center">
                <button class="btn btn-sm btn-outline-danger fw-bold" onclick="window.openCustomThermalModal()">${sanitizeHTML(safeGetT('adv_btn_custom_thermal') || 'Gerçek Seçime Göre Termal Analiz')}</button>
            </div>

        </div>`;

        const getPhysicalVol = (core) => {
            if (!core) return 0;
            let A = core.dim_A || 42;
            let B = core.dim_B || 21;
            let C = core.dim_C || 15;
            let D = core.dim_D || 11;
            let E = core.dim_E || 29;
            let F = core.dim_F || 0;

            if (A < 1 && A > 0) { A *= 1000; B *= 1000; C *= 1000; D *= 1000; E *= 1000; F *= 1000; }

            let family = (core.family || "E").toUpperCase();
            const cName = (core.name || "").toUpperCase();
            const struct = (core.customStructure || "").toLowerCase();

            if (struct === "toroid" || struct === "powder" || family === "T" || /^T\s*\d/.test(cName) || cName.includes("TOROID")) {
                const tMatch = cName.match(/T\s*([\d.]+)\s*\/\s*([\d.]+)\s*\/\s*([\d.]+)/);
                const od = core.dim_A > 0 ? A : (tMatch ? parseFloat(tMatch[1]) : 30);
                const ht = core.dim_C > 0 ? C : (tMatch ? parseFloat(tMatch[3]) : od * 0.35);
                return (od * od * ht) / 1000;
            }

            if (cName.includes("ELP") || cName.includes("PLT") || cName.includes("E-LP")) family = "ELP";
            else if (cName.includes("EQ")) family = "EQ";
            else if (cName.includes("ER")) family = "ER";
            else if (cName.includes("ETD")) family = "ETD";
            else if (cName.includes("PQ")) family = "PQ";
            else if (cName.includes("RM")) family = "RM";
            else if (cName.includes("PM")) family = "PM";
            else if (cName.includes("EP")) family = "EP";

            const isPlanarCore = isPlanarPage || struct === "planar" ||
                ["ELP", "EQ", "PLANARE", "PLANARER", "LP"].includes(family) || /\b(ILP|\/LP)\b/i.test(cName) || /^ER\s*\d+\/\d/.test(cName);
            const isRoundCenter = ["RM", "PQ", "PM", "EQ", "ER", "PLANARER", "ETD", "EP"].includes(family);
            const isSquareOrPot = ["RM", "PM", "P"].includes(family);

            let centerW = (!core.isCustom && isPlanarCore && F > D) ? F : D;
            if (centerW >= A * 0.8) centerW = A * 0.4;
            if (E <= centerW) E = (A + centerW) / 2;
            if (E >= A) E = A * 0.9;

            let sizeY = B * 2;
            const slashNums = cName.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?/);
            if (core.isCustom && isPlanarCore) {
                sizeY = B;
            } else if (slashNums) {
                const n2 = parseFloat(slashNums[2]);
                if (["PM", "P", "PQ", "EQ", "RM"].includes(family) && n2 > 0 && B > n2 * 0.72) sizeY = B;
                else if (family === "ELP" && n2 > 0 && B > n2 * 1.45) sizeY = B;
            }
            if (isPlanarCore && !core.isCustom && document.getElementById('coreAssemblyType')?.value === 'EPLT') {
                sizeY *= 0.72;
            }

            let sizeX = A;
            let sizeZ = isSquareOrPot ? A : (C > 0 ? C : A);

            if (isPlanarCore) {
                const winOverhang = Math.max(0, E - centerW);
                sizeZ = isRoundCenter ? Math.max(sizeZ, E) : Math.max(sizeZ, C + winOverhang);
            } else {
                const innerRadius = (centerW / 2) + 0.2;
                const maxCoilRadius = (E / 2) - 0.2;
                const availableRadialSpace = Math.max(0.5, maxCoilRadius - innerRadius);
                const coilDiameter = (innerRadius + availableRadialSpace + 0.5) * 2;
                if (coilDiameter > sizeX) sizeX = coilDiameter;
                if (coilDiameter > sizeZ) sizeZ = coilDiameter;
            }

            return (sizeX * sizeY * sizeZ) / 1000;
        };

        let volSelectsHtml = '';
        let initialTotalVol = 0;

        const createVolSelect = (id, label, cores) => {
            if (!cores || cores.length === 0) return '';
            const seen = new Set();
            let opts = '';
            cores.forEach((c) => {
                const coreName = (c.name || '').trim();
                if (!seen.has(coreName)) {
                    seen.add(coreName);
                    const vol = getPhysicalVol(c);
                    opts += `<option value="${vol}">${coreName} (${vol.toFixed(2)} cm³)</option>`;
                }
            });
            initialTotalVol += getPhysicalVol(cores[0]);
            return `
            <div style="margin-bottom: 5px; text-align: left;">
                <label style="font-size:10px; color:var(--text-muted); display:block; margin-bottom:2px;">${label}</label>
                <select class="form-select form-select-sm bg-dark text-light border-secondary pd-vol-select" style="font-size:12px; padding:2px 5px;" onchange="window.updatePowerDensity()">
                    ${opts}
                </select>
            </div>`;
        };

        if (states.isDualCoil) {
            volSelectsHtml += createVolSelect('selVolL1', safeGetT('adv_pd_sel_l1') || 'L1 Nüvesi', res.coil1Cores);
            volSelectsHtml += createVolSelect('selVolL2', safeGetT('adv_pd_sel_l2') || 'L2 Nüvesi', res.coil2Cores);
        } else {
            if (states.hasVeOpt && res.trafoCores && res.trafoCores.length > 0) {
                volSelectsHtml += createVolSelect('selVolTrafo', safeGetT('adv_pd_sel_trafo') || 'Trafo Nüvesi', res.trafoCores);
            }

            if (states.hasWmax && res.coilCores && res.coilCores.length > 0) {
                const pageTitle = (document.title || "").toLowerCase();
                const isLLCorDAB = pageTitle.includes('llc') || pageTitle.includes('dab') || pageTitle.includes('single active') || pageTitle.includes('(sab)');

                const hasExternalCoil = res.coilCores && res.coilCores.length > 0;

                if (!isLLCorDAB || states.isCoilOnly || hasExternalCoil) {
                    volSelectsHtml += createVolSelect(
                        'selVolCoil',
                        states.isFlyback ? (safeGetT('adv_pd_sel_flyback') || 'Flyback Nüvesi')
                            : (safeGetT('adv_pd_sel_coil') || 'Harici Bobin Nüvesi'),
                        res.coilCores
                    );
                }
            }
        }

        window._currentPoutForDensity = states.P_out;

        if (volSelectsHtml !== '' && states.P_out > 0) {
            const corePowerDensity = states.P_out / initialTotalVol; // W/cm³

            // When heatsinks, PCBs, capacitors, etc. are included in SMPS designs,
            // the total system volume is typically between ~3.5 and 5 times the external volume of the magnetic components.
            const estSystemVol_cm3 = initialTotalVol * 3.5;
            const sysPowerDensity = states.P_out / estSystemVol_cm3; // W/cm³

            html += `
        <div class="adv-box" style="border: 1px solid #00AEEF; margin-top: 15px; background: rgba(0, 174, 239, 0.05);">
            <h4 style="color:#00AEEF; margin-bottom: 10px;">${sanitizeHTML(safeGetT('adv_pd_title') || 'Güç Yoğunluğu (Power Density) Analizi')}</h4>
            <div style="display:flex; flex-wrap:wrap; gap:15px;">
                <div style="flex:1; min-width:180px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_pd_total_vol') || 'Toplam Fiziksel Hacim (V_core)')}</span><br>
                    <div style="margin-top: 8px;">
                        ${volSelectsHtml}
                    </div>
                    <div style="margin-top: 10px; border-top: 1px dashed #444; padding-top: 8px;">
                        <span style="font-size:10px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_pd_total') || 'Toplam:')} </span>
                        <b id="pdTotalVolDisp" style="color:var(--text-main); font-size:16px;">${initialTotalVol.toFixed(2)} cm³</b>
                    </div>
                </div>
                <div style="flex:1; min-width:150px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center; display:flex; flex-direction:column; justify-content:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_pd_core_density') || 'Manyetik Bileşen Güç Yoğunluğu')}</span><br>
                    <b id="pdCoreDensityDisp" style="color:#81c784; font-size:18px;">${corePowerDensity.toFixed(1)} W/cm³</b>
                </div>
                <div style="flex:1; min-width:150px; padding:12px; background:#272727; border-radius:6px; border:1px solid var(--border-color); text-align:center; display:flex; flex-direction:column; justify-content:center;">
                    <span style="font-size:11px; color:var(--text-muted);">${sanitizeHTML(safeGetT('adv_pd_sys_density') || 'Tahmini Sistem Güç Yoğunluğu')}</span><br>
                    <b id="pdSysDensityDisp" style="color:#ffb74d; font-size:18px;">${sysPowerDensity.toFixed(1)} W/cm³</b>
                </div>
            </div>
            <p style="font-size:11px; color:var(--text-muted); margin-top:10px; margin-bottom:0;">
                ${safeGetT('adv_pd_note') || '* Tahmini sistem güç yoğunluğu, genel SMPS karakteristikleri baz alınarak manyetik bileşenlerin dış hacminin ~3.5 katı (PCB, soğutucu, vb. dahil) varsayılarak hesaplanmıştır.'}
            </p>
        </div>`;
        }
    }

    document.getElementById("advancedResults").insertAdjacentHTML("beforeend", html);
    document.getElementById("exportBtn").style.display = "inline-block";
}

window.updatePowerDensity = function () {
    const selects = document.querySelectorAll('.pd-vol-select');
    let totalVol = 0;
    selects.forEach(sel => {
        totalVol += parseFloat(sel.value) || 0;
    });

    const pout = window._currentPoutForDensity || 0;
    if (totalVol > 0 && pout > 0) {
        const coreDensity = pout / totalVol;
        const sysDensity = pout / (totalVol * 3.5);

        const volDisp = document.getElementById('pdTotalVolDisp');
        const coreDisp = document.getElementById('pdCoreDensityDisp');
        const sysDisp = document.getElementById('pdSysDensityDisp');

        if (volDisp) volDisp.innerText = totalVol.toFixed(2) + " cm³";
        if (coreDisp) coreDisp.innerText = coreDensity.toFixed(1) + " W/cm³";
        if (sysDisp) sysDisp.innerText = sysDensity.toFixed(1) + " W/cm³";
    }
};

window.exportAdvancedResultsToCSV = function () {
    if ((!lastOptimizationResults.trafoCores || lastOptimizationResults.trafoCores.length === 0) &&
        (!lastOptimizationResults.coilCores || lastOptimizationResults.coilCores.length === 0) &&
        (!lastOptimizationResults.coil1Cores || lastOptimizationResults.coil1Cores.length === 0)) {
        return alert(safeGetT('adv_alert_no_data_export') || 'Dışa aktarılacak veri bulunamadı.');
    }

    const csvEscape = (val) => {
        if (val === null || val === undefined) return '""';
        let str = String(val).replace(/"/g, '""');
        if (str.includes(',') || str.includes('"') || str.includes('\n')) str = `"${str}"`;
        return str;
    };

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";

    const addCoreToCSV = (title, data) => {
        if (!data || data.length === 0) return;
        csvContent += `\n--- ${title} ---\n`;
        csvContent += "ID,Core_Name,Material,Bobbin,Bmax_mT,Pv(mW/cm3),Core_Loss(W),Manufacturer,Single_Piece_Price,Total_Set_Price,Fuzzy_Score\n";
        data.forEach((row, index) => {
            const isNoCost = (!row.totalCost || row.totalCost === 999 || row.costPerUnit === 999);
            const singlePriceStr = isNoCost ? "no-cost" : row.costPerUnit.toFixed(2);
            const totCostStr = isNoCost ? "no-cost" : row.totalCost.toFixed(2);

            csvContent += `${index + 1},${csvEscape(row.name)},${csvEscape(row.material)},` +
                `${csvEscape(row.bobbinName)},${row.bmax},${row.pv.toFixed(0)},${row.coreLossW.toFixed(2)},` +
                `${csvEscape(row.distributor)},${singlePriceStr},${totCostStr},${row.fuzzyScore.toFixed(2)}\n`;
        });
    };

    const addSwitchToCSV = (title, data) => {
        if (!data || data.length === 0) return;
        csvContent += `\n--- ${title} ---\n`;
        csvContent += "ID,Model,Technology,V/I_Rating,Conduction_Loss(W),Switching_Loss(W),Total_Loss(W),Manufacturer\n";
        data.forEach((row, index) => {
            csvContent += `${index + 1},${csvEscape(row.name)},${csvEscape(row.type)},${row.v_max}V/${row.i_max}A,${row.p_cond_W.toFixed(2)},${row.p_sw_W.toFixed(2)},${row.p_tot_W.toFixed(2)},${csvEscape(row.manufacturer)}\n`;
        });
    };

    addCoreToCSV("TRANSFORMER CORE", lastOptimizationResults.trafoCores);
    addCoreToCSV("BOBBIN CORE", lastOptimizationResults.coilCores);
    addCoreToCSV("L1 BOBIN CORE", lastOptimizationResults.coil1Cores);
    addCoreToCSV("L2 BOBIN CORE", lastOptimizationResults.coil2Cores);
    addSwitchToCSV("SWITCHING DEVICES (TRANSISTORS)", lastOptimizationResults.switches);

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "SMPS_BOM_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

window.populateManufacturerDropdown = function () {
    const selectEl = document.getElementById("manufacturerFilter");
    if (!selectEl) return;

    const manufacturers = new Set();
    const addMfg = (cores) => {
        if (!cores) return;
        cores.forEach(c => {
            if (c.mfgName && c.mfgName !== "Bilinmiyor") {
                manufacturers.add(c.mfgName);
            }
        });
    };

    addMfg(lastOptimizationResults.trafoCores);
    addMfg(lastOptimizationResults.coilCores);
    addMfg(lastOptimizationResults.coil1Cores);
    addMfg(lastOptimizationResults.coil2Cores);

    if (lastOptimizationResults.switches) {
        lastOptimizationResults.switches.forEach(sw => {
            if (sw.manufacturer && sw.manufacturer !== "Bilinmiyor") {
                manufacturers.add(sw.manufacturer);
            }
        });
    }

    const currentVal = selectEl.value;
    selectEl.innerHTML = `<option value="all">${sanitizeHTML(safeGetT('adv_manufacturer_all') || 'Tümü')}</option>`;

    Array.from(manufacturers).sort().forEach(mfg => {
        if (mfg.trim() === "") return;
        const option = document.createElement("option");
        option.value = mfg.toLowerCase();
        option.text = mfg;
        selectEl.appendChild(option);
    });

    if (Array.from(selectEl.options).some(opt => opt.value === currentVal)) {
        selectEl.value = currentVal;
    } else {
        selectEl.value = "all";
    }
};

window.openCustomThermalModal = function () {
    const states = window.lastThermalStates;
    const res = lastOptimizationResults;

    if (!states || !res) return alert(safeGetT('adv_thermal_run_ai_first') || "Please run the AI analysis first.");

    let coreHtml = '';

    const createSelect = (id, label, cores) => {
        if (!cores || cores.length === 0) return '';

        const seen = new Set();
        let opts = '';

        cores.forEach((c, i) => {
            const coreName = (c.name || '').trim().toLowerCase();
            if (!seen.has(coreName)) {
                seen.add(coreName);
                opts += `<option value="${i}">${c.name} (${c.material}) - Pv: ${c.pv.toFixed(0)} mW/cm³ - Pcore: ${c.coreLossW.toFixed(2)}W</option>`;
            }
        });

        return `
            <div class="mb-2">
                <label class="form-label fw-bold" style="font-size:12px; color:var(--color-yellow);">${label}</label>
                <select id="${id}" class="form-select form-select-sm bg-dark text-light border-secondary">
                    ${opts}
                </select>
            </div>
        `;
    };

    if (states.isDualCoil) {
        coreHtml += createSelect('selCoreL1', safeGetT('adv_thermal_select_core_l1') || 'L1 Nüvesi', res.coil1Cores);
        coreHtml += createSelect('selCoreL2', safeGetT('adv_thermal_select_core_l2') || 'L2 Nüvesi', res.coil2Cores);
    } else {
        if (states.hasVeOpt) {
            coreHtml += createSelect('selCoreTrafo', safeGetT('adv_thermal_select_core_trafo') || 'Trafo Nüvesi', res.trafoCores);
        }
        if (states.hasWmax) {
            if (states.isFlyback) {
                coreHtml += createSelect('selCoreFlyback', safeGetT('adv_thermal_select_core_flyback') || 'Flyback Nüvesi', res.coilCores);
            } else if (states.isCoilOnly) {
                coreHtml += createSelect('selCoreCoil', safeGetT('adv_thermal_select_core_coil') || 'Bobin Nüvesi', res.coilCores);
            } else {
                coreHtml += createSelect('selCoreCoil', safeGetT('adv_thermal_select_core_coil') || 'Çıkış Bobini Nüvesi', res.coilCores);
            }
        }
    }

    let switchHtml = '';
    if (states.calculateSwitches !== false && res.switches && res.switches.length > 0) {
        let opts = res.switches.map((s, i) => `<option value="${i}">${s.name} (${s.type}) - P_tot: ${s.p_tot_W.toFixed(2)}W</option>`).join('');

        let topoSwitchQty = 1;
        const pt = (document.title || "").toLowerCase();
        if (pt.includes('interleaved') || pt.includes('push-pull') || pt.includes('half-bridge') || pt.includes('half bridge') || pt.includes('weinberg') || (pt.includes('llc') && !pt.includes('full'))) topoSwitchQty = 2;
        else if (pt.includes('full-bridge') || pt.includes('full bridge') || pt.includes('dab') || pt.includes('single active') || pt.includes('(sab)') || (pt.includes('llc') && pt.includes('full'))) topoSwitchQty = 4;

        switchHtml = `
            <div class="mb-2">
                <label class="form-label fw-bold" style="font-size:12px; color:var(--color-yellow);">${safeGetT('adv_thermal_select_switch') || 'Anahtarlama Elemanı (MOSFET/Diyot)'}</label>
                <select id="selSwitch" class="form-select form-select-sm bg-dark text-light border-secondary">
                    ${opts}
                </select>
            </div>
            <div class="mb-3">
                <label class="form-label fw-bold" style="font-size:12px; color:var(--color-yellow);">${safeGetT('adv_thermal_switch_qty') || 'Paralel Adet'} <span class="text-muted fw-normal">(Topoloji: ${topoSwitchQty}× anahtar)</span></label>
                <input type="number" id="selSwitchQty" data-topo-qty="${topoSwitchQty}" class="form-control form-control-sm bg-dark text-light border-secondary" value="1" min="1" max="10">
            </div>
            <div class="mb-3 form-check" title="${sanitizeHTML(safeGetT('adv_thermal_gate_scale_tooltip') || 'İşaretliyse: paralel MOSFET sayısı arttıkça sürücünün de güçlendirildiği varsayılır, anahtarlama kaybı toplamda sabit kalır. İşaretli değilse: sürücü gücü sabit kabul edilir, toplam gate yükü arttığı için anahtarlama kaybı adet ile orantılı büyür (kötümser / güvenli taraf).')}">
                <input type="checkbox" id="selSwitchGateScales" class="form-check-input">
                <label class="form-check-label" for="selSwitchGateScales" style="font-size:12px;">${safeGetT('adv_thermal_gate_scale_label') || 'Sürücü paralel adede göre güçlendirildi (anahtarlama kaybı sabit kalır)'}</label>
            </div>
        `;
    }

    const modalId = 'customThermalModal';
    let existingModal = document.getElementById(modalId);
    if (existingModal) existingModal.remove();

    const html = `
    <div class="modal fade" id="${modalId}" tabindex="-1" aria-hidden="true" style="z-index: 1060;">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="background-color: var(--bg-dark); color: var(--text-main); border: 1px solid #e53935; box-shadow: 0 0 20px rgba(229,57,53,0.3);">
                <div class="modal-header" style="border-bottom: 1px solid #e53935;">
                    <h5 class="modal-title" style="color:#e53935;">${safeGetT('adv_thermal_modal_title') || 'Özel Termal Simülasyon'}</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    ${coreHtml}
                    ${switchHtml}
                    <button class="btn btn-danger w-100 mt-2 fw-bold" onclick="window.runCustomThermalTest()">${safeGetT('adv_thermal_btn_test') || 'Test Et'}</button>
                    
                    <div id="customThermalResult" class="mt-4 p-3 rounded" style="display:none; background-color: rgba(255,255,255,0.05); border: 1px solid #444;">
                        <!-- Results will be injected here -->
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', html);
    const m = new bootstrap.Modal(document.getElementById(modalId));
    m.show();
};

function calculateMTBF(T_op_C, type) {
    const T_ref_K = 25 + 273.15; // 25°C
    const T_op_K = Math.max(T_op_C, 25) + 273.15;
    const k_boltzmann = 8.617333262145e-5; // eV/K

    const Ea = (type === 'semiconductor') ? 0.4 : 0.3;

    // MIL-HDBK-217F
    const lambda_b = (type === 'semiconductor') ? 0.012 : 0.00022;

    const exponent = (Ea / k_boltzmann) * ((1 / T_ref_K) - (1 / T_op_K));
    const pi_T = Math.exp(exponent);

    const lambda_p = lambda_b * pi_T;
    const mtbf_hours = 1e6 / lambda_p;

    return mtbf_hours;
}

window.runCustomThermalTest = function () {
    const states = window.lastThermalStates;
    const res = lastOptimizationResults;

    let totalCoreLoss = 0;
    let totalCopperLoss = 0;
    let totalDielLoss = 0;
    let hasAnyAirGap = false;
    let switchLoss = 0;

    const getCoreDetails = (selId, coresData) => {
        const el = document.getElementById(selId);
        if (!el || !coresData || coresData.length === 0) return { coreLoss: 0, cuLoss: 0, dielLoss: 0, hasGap: false };
        const idx = parseInt(el.value);
        const core = coresData[idx];
        return {
            coreLoss: core.coreLossW || 0,
            cuLoss: core.copperLossW || 0,
            dielLoss: core.planarDielLossW || 0,
            hasGap: (parseFloat(core.gap_mm) || 0) > 0.005
        };
    };

    if (states.isDualCoil) {
        let d1 = getCoreDetails('selCoreL1', res.coil1Cores);
        let d2 = getCoreDetails('selCoreL2', res.coil2Cores);
        totalCoreLoss = d1.coreLoss + d2.coreLoss;
        totalCopperLoss = d1.cuLoss + d2.cuLoss;
        totalDielLoss = d1.dielLoss + d2.dielLoss;
        hasAnyAirGap = d1.hasGap || d2.hasGap;
    } else {
        if (states.hasVeOpt) {
            let d = getCoreDetails('selCoreTrafo', res.trafoCores);
            totalCoreLoss += d.coreLoss;
            totalCopperLoss += d.cuLoss;
            totalDielLoss += d.dielLoss;
            hasAnyAirGap = hasAnyAirGap || d.hasGap;
        }
        if (states.hasWmax) {
            let d = getCoreDetails(states.isFlyback ? 'selCoreFlyback' : 'selCoreCoil', res.coilCores);
            totalCoreLoss += d.coreLoss;
            totalCopperLoss += d.cuLoss;
            totalDielLoss += d.dielLoss;
            hasAnyAirGap = hasAnyAirGap || d.hasGap;
        }
    }

    const swEl = document.getElementById('selSwitch');
    const qtyEl = document.getElementById('selSwitchQty');
    const gateScalesEl = document.getElementById('selSwitchGateScales');
    let selSwitchName = "-";

    if (swEl && res.switches && res.switches.length > 0) {
        const idx = parseInt(swEl.value);
        const parQty = Math.max(1, parseInt(qtyEl.value) || 1);
        const topoQty = Math.max(1, parseInt(qtyEl?.dataset?.topoQty) || 1);
        const sw = res.switches[idx];
        const gateScales = !!gateScalesEl?.checked;
        selSwitchName = `${sw.name} (${topoQty}x${parQty > 1 ? ` · ${parQty}P` : ''})${gateScales || parQty === 1 ? '' : ' - worst-case Psw'}`;

        switchLoss = topoQty * ((sw.p_cond_W / parQty) + (gateScales ? sw.p_sw_W : sw.p_sw_W * parQty));
    } else {
        switchLoss = states.bestSwitchLoss;
    }

    if (totalCopperLoss === 0 || isNaN(totalCopperLoss)) {
        let uiCu = 0;
        ['res_pl_dcr', 'res_ptr_dcr', 'res_pl1_dcr', 'res_pl2_dcr'].forEach(id => {
            let el = document.getElementById(id);
            if (el) { let val = parseFloat(el.innerText); if (!isNaN(val)) uiCu += val; }
        });
        if (uiCu > 0) totalCopperLoss = uiCu;
    }

    let Rth_calibrated = states.R_th;

    // N1, N2, Bobin, Aux - all of the wires analysis
    let validWires = [];
    if (res.priWires && res.priWires.length > 0) validWires.push(res.priWires[0]);
    if (res.secWires && res.secWires.length > 0) validWires.push(res.secWires[0]);
    if (res.coilWires && res.coilWires.length > 0) validWires.push(res.coilWires[0]);
    if (res.coil1Wires && res.coil1Wires.length > 0) validWires.push(res.coil1Wires[0]);
    if (res.coil2Wires && res.coil2Wires.length > 0) validWires.push(res.coil2Wires[0]);
    if (res.biasWires && res.biasWires.length > 0) validWires.push(res.biasWires[0]);

    let wireTempClass = 155; // Default Class F

    if (validWires.length > 0) {
        // worst-case
        wireTempClass = Math.min(...validWires.map(w => w.maxTempClass || 155));

        const totalCond = validWires.reduce((sum, w) => sum + (w.thermalConductivity || 0.2), 0);
        const avgWireCond = totalCond / validWires.length;

        if (avgWireCond > 0.25) Rth_calibrated -= 0.2;
        else if (avgWireCond < 0.15) Rth_calibrated += 0.3;
    }

    if (hasAnyAirGap) {
        const gapMaterial = document.getElementById("custGapMat") ? document.getElementById("custGapMat").value : "kapton";
        if (gapMaterial === "kapton") Rth_calibrated += 0.5;
        else if (gapMaterial === "fr4") Rth_calibrated += 1.2;
        else if (gapMaterial === "mica") Rth_calibrated += 0.2;
    }
    Rth_calibrated = Math.max(0.05, Rth_calibrated);
    const P_loss = switchLoss + totalCoreLoss + totalCopperLoss + totalDielLoss;

    const Delta_T_calibrated = P_loss * Rth_calibrated;

    const T_ambient = parseFloat(document.getElementById("operatingTemp")?.value) || 40;
    const T_hotspot = T_ambient + Delta_T_calibrated;

    const mtbf_core = calculateMTBF(T_hotspot, 'magnetic');
    const mtbf_sw = calculateMTBF(T_hotspot, 'semiconductor');
    const system_mtbf = Math.min(mtbf_core, mtbf_sw);

    const mtbfWarningHtml = system_mtbf < 100000
        ? `<div class="text-danger fw-bold mt-2" style="font-size:12px; background: rgba(229,57,53,0.1); padding: 5px;">
            ${safeGetT('mtbf_warning')} (MTBF: ${(system_mtbf / 1000).toFixed(1)}${safeGetT('mtbf_unit')})
           </div>`
        : `<div class="text-success fw-bold mt-2" style="font-size:12px;">
            ${safeGetT('mtbf_success')} ${(system_mtbf / 1000).toFixed(1)}${safeGetT('mtbf_unit')}
           </div>`;

    const insulationWarningHtml = T_hotspot > wireTempClass
        ? `<div class="text-danger fw-bold mt-1" style="font-size:12px; background: rgba(229,57,53,0.1); padding: 5px;">
            ${safeGetT('insulation_warning')} (T_hotspot: ${T_hotspot.toFixed(1)}°C > Limit: ${wireTempClass}°C)
           </div>`
        : `<div class="text-success fw-bold mt-1" style="font-size:12px;">
            ${safeGetT('insulation_success')} (Limit: ${wireTempClass}°C)
           </div>`;

    const resDiv = document.getElementById('customThermalResult');
    resDiv.style.display = 'block';

    window.lastCustomThermalData = {
        P_out: states.P_out, P_loss: P_loss, Delta_T: Delta_T_calibrated,
        switchLoss: switchLoss, coreLoss: totalCoreLoss, copperLoss: totalCopperLoss,
        switchName: selSwitchName, rTh: Rth_calibrated, 
        dielLoss: totalDielLoss,
    };

    resDiv.innerHTML = `
        <h6 style="color:var(--color-yellow); border-bottom:1px solid #444; padding-bottom:5px; margin-bottom: 15px;">${safeGetT('adv_thermal_result_title') || 'Custom Thermal Simulation Result'}</h6>
        <div class="d-flex justify-content-between mb-1" style="font-size:13px;"><span>${safeGetT('adv_thermal_ploss') || 'Total Thermal Loss'}:</span> <strong class="text-warning">${P_loss.toFixed(2)} W</strong></div>
        <div class="d-flex justify-content-between mb-1" style="font-size:13px;"><span>${safeGetT('adv_thermal_sw_loss') || 'Switching Loss'}:</span> <strong class="text-light">${switchLoss.toFixed(2)} W</strong></div>
        <div class="d-flex justify-content-between mb-1" style="font-size:13px;"><span>${safeGetT('adv_thermal_core_loss') || 'Core Loss'}:</span> <strong class="text-light">${totalCoreLoss.toFixed(2)} W</strong></div>
        <div class="d-flex justify-content-between mb-1" style="font-size:13px;"><span>${safeGetT('adv_thermal_cu_loss') || 'Copper (Conduction) Loss'}:</span> <strong class="text-light">${totalCopperLoss.toFixed(2)} W</strong></div>
        ${totalDielLoss > 0 ? `<div class="d-flex justify-content-between mb-1" style="font-size:13px;"><span>Dielectric Loss:</span> <strong class="text-light">${totalDielLoss.toFixed(3)} W</strong></div>` : ''}
        <hr style="border-color:#555; margin:8px 0;">
        <div class="d-flex justify-content-between align-items-center" style="font-size:15px;">
            <span>${safeGetT('adv_thermal_deltat') || 'Temperature Rise (ΔT)'}:</span> 
            <strong class="text-danger bg-dark px-2 py-1 rounded border border-danger">+${Delta_T_calibrated.toFixed(1)} °C</strong>
        </div>
        ${mtbfWarningHtml}
        ${insulationWarningHtml}
        <button class="btn btn-sm btn-outline-success w-100 mt-3 fw-bold" onclick="window.downloadCustomThermalCSV()">${safeGetT('adv_thermal_btn_csv') || 'Download Thermal Report (CSV)'}</button>
        
        <button class="btn btn-sm btn-outline-warning w-100 mt-2 fw-bold" onclick="window.runMonteCarloThermal()">Monte Carlo Analysis</button>
    `;
};

window.downloadCustomThermalCSV = function () {
    const data = window.lastCustomThermalData;
    if (!data) return;

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Parameter,Value,Unit\n";
    csvContent += `Output Power (P_out),${data.P_out.toFixed(2)},W\n`;
    csvContent += `Total Thermal Loss (P_loss),${data.P_loss.toFixed(2)},W\n`;
    csvContent += `Temperature Rise (Delta_T),${data.Delta_T.toFixed(1)},C\n`;
    csvContent += `Thermal Resistance (R_th),${data.rTh.toFixed(2)},C/W\n`;
    csvContent += `Selected Switch,${data.switchName},-\n`;
    csvContent += `Switching Loss,${data.switchLoss.toFixed(2)},W\n`;
    csvContent += `Core Loss,${data.coreLoss.toFixed(2)},W\n`;
    csvContent += `Copper (Conduction) Loss,${data.copperLoss.toFixed(2)},W\n`;
    if (data.dielLoss > 0) csvContent += `Dielectric Loss,${data.dielLoss.toFixed(4)},W\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Custom_Thermal_Analysis_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

window.mcValue = function (baseValue, tolPercent) {
    const tol = tolPercent / 100;
    const min = baseValue * (1 - tol);
    const max = baseValue * (1 + tol);
    return min + Math.random() * (max - min);
};

window.runMonteCarloThermal = function () {
    const data = window.lastCustomThermalData;
    if (!data) return alert(safeGetT('adv_mc_no_data') || "Lütfen önce standart termal testi çalıştırın.");

    const iterations = 1000;
    const tolerance = 10;

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Iteration,Core_Loss(W),Copper_Loss(W),Switch_Loss(W),Total_Loss(W),R_th(C/W),Delta_T(C)\n";

    for (let i = 1; i <= iterations; i++) {
        let cLoss = window.mcValue(data.coreLoss, tolerance);
        let cuLoss = window.mcValue(data.copperLoss, tolerance);
        let swLoss = window.mcValue(data.switchLoss, tolerance);
        let rth = window.mcValue(data.rTh, tolerance);

        let dLoss = window.mcValue(data.dielLoss || 0, tolerance);
        let pLoss = cLoss + cuLoss + swLoss + dLoss;
        let dT = pLoss * rth;

        csvContent += `${i},${cLoss.toFixed(3)},${cuLoss.toFixed(3)},${swLoss.toFixed(3)},${pLoss.toFixed(3)},${rth.toFixed(3)},${dT.toFixed(2)}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MonteCarlo_Thermal_${iterations}_runs.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

window.runMonteCarloSwitch = function (switchIdx = 0) {
    if (!lastOptimizationResults || !lastOptimizationResults.switches || lastOptimizationResults.switches.length === 0) {
        return alert(safeGetT('adv_mc_no_switch') || "Anahtarlama elemanı verisi bulunamadı.");
    }

    const sw = lastOptimizationResults.switches[switchIdx];
    const iterations = 1000;

    const tolCond = 20; // Rds(on) / Vf tolerance
    const tolSw = 20;   // Capacitance and E_on/E_off tolerances

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += `Iteration,Component,Conduction_Loss_Tolerance(%),Switching_Loss_Tolerance(%),Conduction_Loss(W),Switching_Loss(W),Total_Loss(W)\n`;

    for (let i = 1; i <= iterations; i++) {
        let pCond = window.mcValue(sw.p_cond_W, tolCond);
        let pSw = window.mcValue(sw.p_sw_W, tolSw);
        let pTot = pCond + pSw;

        csvContent += `${i},${sw.name},±${tolCond},±${tolSw},${pCond.toFixed(3)},${pSw.toFixed(3)},${pTot.toFixed(3)}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MonteCarlo_Switch_${sw.name}_${iterations}_runs.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

window.runMonteCarloCore = function (coreDataString) {
    if (!coreDataString || coreDataString === '{}') {
        return alert(safeGetT('adv_mc_no_data') || "Nüve verisi bulunamadı.");
    }

    const core = JSON.parse(decodeURIComponent(coreDataString));
    const iterations = 1000;

    const tolBmax = 15;     // AL ve Ae tolerances (±15%)
    const tolCoreLoss = 20; // Steinmetz (k, alpha, beta) tolerances and material property variations (±20%)
    const tolCuLoss = 10;   // DCR and temperature coefficient tolerances (±10%)

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += `Iteration,Component,Bmax_Tolerance(%),Loss_Tolerance(%),Bmax(mT),Core_Loss(W),Copper_Loss(W),Total_Inductor_Loss(W)\n`;

    for (let i = 1; i <= iterations; i++) {
        let simBmax = window.mcValue(core.bmax, tolBmax);
        let simCoreLoss = window.mcValue(core.coreLossW, tolCoreLoss);
        let simCuLoss = window.mcValue(core.copperLossW, tolCuLoss);
        let pTot = simCoreLoss + simCuLoss;

        csvContent += `${i},${core.name},±${tolBmax},±${tolCoreLoss},${simBmax.toFixed(2)},${simCoreLoss.toFixed(3)},${simCuLoss.toFixed(3)},${pTot.toFixed(3)}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MonteCarlo_Core_${core.name}_${iterations}_runs.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// ================================================================
// SMPSApp Namespace
// The global window.* assignments are kept as-is for backward
// compatibility (onclick handlers and other topology files bind
// directly to names like window.getT / window.openAdvancedTable).
// window.SMPSApp gives the same functions a single, documented
// entry point; developers writing new code are encouraged to use
// window.SMPSApp.xxx() instead. A full ESM migration (import/export)
// is tracked separately on the roadmap as a larger refactor.
// ================================================================
window.SMPSApp = window.SMPSApp || {};
Object.assign(window.SMPSApp, {
    loadThreeJS: window.loadThreeJS,

    openAdvancedPreCheck: window.openAdvancedPreCheck,
    proceedToAdvancedTable: window.proceedToAdvancedTable,
    openAdvancedTable: window.openAdvancedTable,
    showIgseModal: window.showIgseModal,
    render3DCore: window.render3DCore,
    executeAdvancedOptimization: window.executeAdvancedOptimization,
    filterResultsByManufacturer: window.filterResultsByManufacturer,
    exportAdvancedResultsToCSV: window.exportAdvancedResultsToCSV,
    populateManufacturerDropdown: window.populateManufacturerDropdown,
    openCustomThermalModal: window.openCustomThermalModal,
    runCustomThermalTest: window.runCustomThermalTest,
    downloadCustomThermalCSV: window.downloadCustomThermalCSV,
    updatePowerDensity: window.updatePowerDensity,
    mcValue: window.mcValue,
    runMonteCarloThermal: window.runMonteCarloThermal,
    runMonteCarloSwitch: window.runMonteCarloSwitch,
    runMonteCarloCore: window.runMonteCarloCore
});

// Live access to state values that change at runtime:
Object.defineProperties(window.SMPSApp, {
    currentCamera: { get: () => window.currentCamera, enumerable: true },
    lastOptimizationCurrents: { get: () => window.lastOptimizationCurrents, enumerable: true },
    lastOptimizationWarning: { get: () => window.lastOptimizationWarning, enumerable: true },
    lastThermalStates: { get: () => window.lastThermalStates, enumerable: true },
    lastCustomThermalData: { get: () => window.lastCustomThermalData, enumerable: true }
});