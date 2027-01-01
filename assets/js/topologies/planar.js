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
        planar_hf_srf_ok: 'Endüktif bölge ✓',
        planar_hf_srf_near: 'SRF yakınında/üstünde ⚠',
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
        planar_coreless_no_core_alert: 'Çekirdeksiz PCB Trafo modu ferrit nüve kullanmaz. Dış çap, sarım sayısı, dielektrik ve katman sayısını doğrudan ayarlayın.',
        planar_toroid_buried_via_note: 'VHF Toroid KiCad Notu: KiCad .kicad_mod footprint formatı gömülü via (buried via) desteklemez. Kısa devreyi önlemek için iç primer viaları (L2–L{n}) deliksiz iç-katman SMD yakalama pedi + User.Eco1 işaretçisi olarak dışa aktarılır; PCB Editor’da "Allow blind/buried vias" açılıp bu koordinatlara gömülü via eklenmelidir.',
        planar_toroid_drc_err: 'VHF Toroid yerleşim/boşluk uyarısı: Seçilen dış çap ({d} mm) ve sarım sayısı ({n1}:{n2}) ile primer–sekonder via/iz izolasyonu sağlanamıyor (min. boşluk: {minc} mm, çakışma: {cnt}). Dış çapı büyütün veya sarım sayısını azaltın.',
        planar_mode_coreless_xfmr: 'Çekirdeksiz PCB Trafo (MHz / VHF, hava nüve)',
        planar_dielectric: 'PCB Dielektrik (εr / tanδ)',
        planar_coreless_geom: 'Çekirdeksiz Yapı',
        planar_coreless_spiral: 'Çok Katmanlı Spiral (Kotte / Kwon)',
        planar_coreless_toroid: 'VHF PCB Toroid (Pejtersen)',
        planar_alert_coreless_ok_title: 'Çekirdeksiz PCB Trafo doğrulandı ({style}):',
        planar_alert_coreless_ok: 'Kuplaj k = {k}% | Lp = {lp} µH, Ls = {ls} µH, L_lk = {llk} µH | Oyuk oranı Rin/Rout = {hf} | P_diel = {pdiel}W | P_rad ≈ {prad}.',
        planar_alert_toroid_layers: 'VHF PCB Toroid (iç+dış koaksiyel toroid) en az 4 PCB katmanı gerektirir (L1/L4 dış, L2/L3 gömülü iç toroid).',
        planar_alert_freq_mat_warn: 'Frekans-malzeme uyarısı: {mat} ({type}) için önerilen üst sınır ≈ {fmax} MHz, çalışma frekansı {f} MHz. 4 MHz üstünde NiZn (4F1 / 61 / 67) veya 10 MHz üstünde Çekirdeksiz PCB Trafo önerilir.',
        planar_hf_title: 'HF Parazitik Ağı & 2-Port Karakterizasyon (SRF / MIF / MEEF)',
        planar_hf_title_1port: 'HF Parazitik Ağı & 1-Port Empedans / Q(f) Analizi',
        planar_hf_srf: 'Öz-Rezonans (f_SRF)',
        planar_hf_caps: 'Kapasitans (Cpp/Css/Cps)',
        planar_hf_caps_1port: 'Öz-Kapasitans (C_self)',
        planar_hf_fot: 'L_lk · C_ps & f_lk',
        planar_hf_q_op: 'Kalite Faktörü Q(f_op)',
        planar_hf_mif: 'MIF & |Z_in(f_sw)|',
        planar_hf_zin_1port: '|Z_in(f_op)| & Faz φ',
        planar_hf_meef: 'MEEF & η_trafo(f_sw)',
        planar_hf_srf_margin: 'f_SRF Güvenlik Marjı',
        planar_hf_detune: 'Parazitik Sapma (Δf_r)',
        planar_hf_chart_z: 'Giriş Empedansı |Z_in(f)| (Ω) & Faz Açısı φ(f) (°)',
        planar_hf_chart_h: 'Transfer Fonksiyonu |H(f)| & Trafo Verimi η(f) (%)',
        planar_hf_chart_q: 'Kalite Faktörü Q(f) & Efektif Seri Direnç R_eff(f) (Ω)',
        planar_alert_srf_crit: 'Öz-Rezonans (SRF) kritik uyarısı: Çalışma frekansı ({fsw}) açık devre f_SRF ({fsrf}) değerine eşit veya üstünde (f_sw/f_SRF = {ratio}×). Bileşen bu frekansta kapasitif davranır; sarım sayısını azaltın veya yalıtım kalınlığını (h_ins) artırın.',
        planar_alert_srf_warn: 'Öz-Rezonans (SRF) yaklaşma uyarısı: f_sw = {fsw}, f_SRF = {fsrf} değerinin %{pct} seviyesinde. Parazitik kapasitans rezonans sapmasına (Δf_r = {dfr}%) ve yüksek dv/dt akımına yol açabilir.',
        planar_zvs_toggle: 'ZVS doğrulaması için MOSFET / GaN anahtar parametrelerini gir (C_oss, t_dead)',
        planar_zvs_coss: 'Anahtar Çıkış Kap. C_oss [pF] (FET başı)',
        planar_zvs_tdead: 'Ölü Zaman t_dead [ns]',
        planar_opt_title: 'Rezonans / ZVS Tank Analizi, iGSE Kayıp Dengesi & İz Genişliği Optimizasyonu',
        planar_opt_title_1port: 'iGSE Kayıp Dengesi, Güç Yoğunluğu & İz Genişliği (W) Optimizasyonu',
        planar_opt_balance: 'iGSE Kayıp Dengesi',
        planar_opt_pdens: 'Kutu Güç Yoğunluğu',
        planar_opt_wopt: 'Optimum İz Genişliği (W_opt)',
        planar_opt_tank: 'Tank Parametreleri',
        planar_opt_zvs: 'ZVS Marjı / C_oss,max',
        planar_opt_stress: 'Kazanç / Tepe Stresi',
        planar_opt_chart_tank: 'Topoloji Tank / ZVS Çalışma Eğrisi',
        planar_opt_chart_w: 'İz Genişliği W Optimizasyonu (P_cu / P_fe / P_tot)',
        planar_opt_bal_ok: 'Dengeli ✓',
        planar_opt_bal_core: 'Nüve kaybı baskın',
        planar_opt_bal_cu: 'Bakır kaybı baskın',
        planar_zvs_pass: 'ZVS GEÇTİ ✓',
        planar_zvs_fail: 'ZVS RİSKLİ ⚠',
        planar_alert_zvs_fail: 'ZVS uyarısı ({topo}): Girilen C_oss = {coss} pF ve t_dead = {td} ns ile mevcut L_m = {lm} µH sınırı aşıyor (gereken L_m ≤ {lmax} µH veya C_oss ≤ {cmax} pF). Hava boşluğu ekleyin veya ölü zamanı artırın.',
    },
    en: {
        planar_hf_srf_ok: 'Inductive OK ✓',
        planar_hf_srf_near: 'Near/Above SRF ⚠',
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
        planar_coreless_no_core_alert: 'Coreless PCB Transformer mode does not use a ferrite core. Adjust outer diameter, turns, dielectric, and layer count directly.',
        planar_toroid_buried_via_note: 'VHF Toroid KiCad Note: KiCad .kicad_mod footprints do not support buried vias. To prevent shorts, inner primary vias (L2–L{n}) are exported as non-drilled inner-layer SMD capture pads plus User.Eco1 markers; enable "Allow blind/buried vias" in PCB Editor and place buried vias at those coordinates.',
        planar_toroid_drc_err: 'VHF Toroid clearance warning: With outer diameter {d} mm and turns {n1}:{n2}, primary–secondary via/trace clearance cannot be met (min clearance: {minc} mm, contacts: {cnt}). Increase outer diameter or reduce turns.',
        planar_mode_coreless_xfmr: 'Coreless PCB Transformer (MHz / VHF, air-core)',
        planar_dielectric: 'PCB Dielectric (εr / tanδ)',
        planar_coreless_geom: 'Coreless Structure',
        planar_coreless_spiral: 'Multilayer Spiral (Kotte / Kwon)',
        planar_coreless_toroid: 'VHF PCB Toroid (Pejtersen)',
        planar_alert_coreless_ok_title: 'Coreless PCB Transformer verified ({style}):',
        planar_alert_coreless_ok: 'Coupling k = {k}% | Lp = {lp} µH, Ls = {ls} µH, L_lk = {llk} µH | Hollow ratio Rin/Rout = {hf} | P_diel = {pdiel}W | P_rad ≈ {prad}.',
        planar_alert_toroid_layers: 'VHF PCB Toroid (nested inner/outer toroid) requires at least 4 PCB layers (L1/L4 outer, L2/L3 buried inner toroid).',
        planar_alert_freq_mat_warn: 'Frequency-material warning: {mat} ({type}) recommended upper limit is ≈ {fmax} MHz vs {f} MHz operating frequency. Above 4 MHz use NiZn (4F1 / 61 / 67), or above 10 MHz use Coreless PCB Transformer.',
        planar_hf_title: 'HF Parasitic Network & 2-Port Characterization (SRF / MIF / MEEF)',
        planar_hf_title_1port: 'HF Parasitic Network & 1-Port Impedance / Q(f) Analysis',
        planar_hf_srf: 'Self-Resonance (f_SRF)',
        planar_hf_caps: 'Capacitance (Cpp/Css/Cps)',
        planar_hf_caps_1port: 'Self-Capacitance (C_self)',
        planar_hf_fot: 'L_lk · C_ps & f_lk',
        planar_hf_q_op: 'Quality Factor Q(f_op)',
        planar_hf_mif: 'MIF & |Z_in(f_sw)|',
        planar_hf_zin_1port: '|Z_in(f_op)| & Phase φ',
        planar_hf_meef: 'MEEF & η_xfmr(f_sw)',
        planar_hf_srf_margin: 'f_SRF Safety Margin',
        planar_hf_detune: 'Parasitic Detuning (Δf_r)',
        planar_hf_chart_z: 'Input Impedance |Z_in(f)| (Ω) & Phase Angle φ(f) (°)',
        planar_hf_chart_h: 'Transfer Function |H(f)| & Transformer Efficiency η(f) (%)',
        planar_hf_chart_q: 'Quality Factor Q(f) & Effective Series Resistance R_eff(f) (Ω)',
        planar_alert_srf_crit: 'Self-Resonance (SRF) critical warning: Operating frequency ({fsw}) meets or exceeds open-circuit f_SRF ({fsrf}) (f_sw/f_SRF = {ratio}×). The component behaves capacitively; reduce turns or increase dielectric spacing (h_ins).',
        planar_alert_srf_warn: 'Self-Resonance (SRF) proximity warning: f_sw = {fsw} is at {pct}% of f_SRF = {fsrf}. Parasitic capacitance may cause resonant detuning (Δf_r = {dfr}%) and elevated dv/dt current.',
        planar_zvs_toggle: 'Include MOSFET / GaN switch parameters for ZVS check (C_oss, t_dead)',
        planar_zvs_coss: 'Switch Output Cap. C_oss [pF] (per FET)',
        planar_zvs_tdead: 'Dead Time t_dead [ns]',
        planar_opt_title: 'Resonant / ZVS Tank Analysis, iGSE Loss Balance & Trace Width Optimization',
        planar_opt_title_1port: 'iGSE Loss Balance, Power Density & Trace Width (W) Optimization',
        planar_opt_balance: 'iGSE Loss Balance',
        planar_opt_pdens: 'Box Power Density',
        planar_opt_wopt: 'Optimal Width (W_opt)',
        planar_opt_tank: 'Tank Parameters',
        planar_opt_zvs: 'ZVS Margin / C_oss,max',
        planar_opt_stress: 'Gain / Peak Stress',
        planar_opt_chart_tank: 'Topology Tank / ZVS Operating Curve',
        planar_opt_chart_w: 'Trace Width W Optimization (P_cu / P_fe / P_tot vs W)',
        planar_opt_bal_ok: 'Balanced ✓',
        planar_opt_bal_core: 'Core-loss dominated',
        planar_opt_bal_cu: 'Copper-loss dominated',
        planar_zvs_pass: 'ZVS PASS ✓',
        planar_zvs_fail: 'ZVS MARGINAL ⚠',
        planar_alert_zvs_fail: 'ZVS warning ({topo}): With C_oss = {coss} pF and t_dead = {td} ns, current L_m = {lm} µH exceeds the ZVS limit (require L_m ≤ {lmax} µH or C_oss ≤ {cmax} pF). Add air gap or increase dead time.',
    },
    de: {
        planar_hf_srf_ok: 'Induktiv OK ✓',
        planar_hf_srf_near: 'Nahe/über SRF ⚠',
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
        planar_coreless_no_core_alert: 'Der kernlose PCB-Transformator verwendet keinen Ferritkern. Außendurchmesser, Windungszahl, Dielektrikum und Lagenzahl direkt anpassen.',
        planar_toroid_buried_via_note: 'VHF-Toroid KiCad-Hinweis: Das KiCad-.kicad_mod-Format unterstützt keine vergrabenen Vias (Buried Vias). Um Kurzschlüsse zu vermeiden, werden die inneren Primär-Vias (L2–L{n}) als ungebohrte Innenlagen-SMD-Pads plus User.Eco1-Marker exportiert; im PCB-Editor „Allow blind/buried vias“ aktivieren und Buried Vias an diesen Koordinaten setzen.',
        planar_toroid_drc_err: 'VHF-Toroid Abstandswarnung: Bei Außendurchmesser {d} mm und Windungen {n1}:{n2} reicht der Primär-Sekundär-Abstand nicht aus (Min.-Abstand: {minc} mm, Kontakte: {cnt}). Außendurchmesser vergrößern oder Windungszahl reduzieren.',
        planar_mode_coreless_xfmr: 'Kernloser PCB-Transformator (MHz / VHF, Luftkern)',
        planar_dielectric: 'PCB-Dielektrikum (εr / tanδ)',
        planar_coreless_geom: 'Kernlose Struktur',
        planar_coreless_spiral: 'Mehrlagige Spirale (Kotte / Kwon)',
        planar_coreless_toroid: 'VHF-PCB-Ringkern (Pejtersen)',
        planar_alert_coreless_ok_title: 'Kernloser PCB-Transformator geprüft ({style}):',
        planar_alert_coreless_ok: 'Kopplung k = {k}% | Lp = {lp} µH, Ls = {ls} µH, L_lk = {llk} µH | Hohlfaktor Rin/Rout = {hf} | P_diel = {pdiel}W | P_rad ≈ {prad}.',
        planar_alert_toroid_layers: 'VHF-PCB-Ringkern (Innen-/Außen-Toroid) benötigt mindestens 4 PCB-Lagen (L1/L4 außen, L2/L3 vergraben innen).',
        planar_alert_freq_mat_warn: 'Frequenz-Material-Hinweis: {mat} ({type}) empfohlen bis ≈ {fmax} MHz (Betrieb: {f} MHz). Über 4 MHz NiZn (4F1 / 61 / 67) oder über 10 MHz kernlosen PCB-Trafo wählen.',
        planar_hf_title: 'HF-Parasitärnetzwerk & 2-Tor-Charakterisierung (SRF / MIF / MEEF)',
        planar_hf_title_1port: 'HF-Parasitärnetzwerk & 1-Tor-Impedanz / Q(f)-Analyse',
        planar_hf_srf: 'Eigenresonanz (f_SRF)',
        planar_hf_caps: 'Kapazität (Cpp/Css/Cps)',
        planar_hf_caps_1port: 'Eigenkapazität (C_self)',
        planar_hf_fot: 'L_lk · C_ps & f_lk',
        planar_hf_q_op: 'Gütefaktor Q(f_op)',
        planar_hf_mif: 'MIF & |Z_in(f_sw)|',
        planar_hf_zin_1port: '|Z_in(f_op)| & Phase φ',
        planar_hf_meef: 'MEEF & η_Trafo(f_sw)',
        planar_hf_srf_margin: 'f_SRF-Sicherheitsabstand',
        planar_hf_detune: 'Parasitäre Verstimmung (Δf_r)',
        planar_hf_chart_z: 'Eingangsimpedanz |Z_in(f)| (Ω) & Phasenwinkel φ(f) (°)',
        planar_hf_chart_h: 'Übertragungsfunktion |H(f)| & Trafo-Wirkungsgrad η(f) (%)',
        planar_hf_chart_q: 'Gütefaktor Q(f) & Effektiver Serienwiderstand R_eff(f) (Ω)',
        planar_alert_srf_crit: 'Eigenresonanz-Warnung (SRF): Betriebsfrequenz ({fsw}) erreicht oder überschreitet Leerlauf-f_SRF ({fsrf}) (f_sw/f_SRF = {ratio}×). Komponente wirkt kapazitiv; Windungszahl verringern oder Isolationsabstand (h_ins) erhöhen.',
        planar_alert_srf_warn: 'Eigenresonanz-Hinweis: f_sw = {fsw} liegt bei {pct}% von f_SRF = {fsrf}. Parasitäre Kapazität kann Resonanzverstimmung (Δf_r = {dfr}%) verursachen.',
        planar_zvs_toggle: 'MOSFET / GaN-Schalterparameter für ZVS-Prüfung einbeziehen (C_oss, t_dead)',
        planar_zvs_coss: 'Ausgangskapazität C_oss [pF] (pro FET)',
        planar_zvs_tdead: 'Totzeit t_dead [ns]',
        planar_opt_title: 'Resonanz- / ZVS-Tankanalyse, iGSE-Verlustbilanz & Leiterbahnbreiten-Optimierung',
        planar_opt_title_1port: 'iGSE-Verlustbilanz, Leistungsdichte & Leiterbahnbreiten-Optimierung',
        planar_opt_balance: 'iGSE-Verlustbilanz',
        planar_opt_pdens: 'Box-Leistungsdichte',
        planar_opt_wopt: 'Optimale Breite (W_opt)',
        planar_opt_tank: 'Tankparameter',
        planar_opt_zvs: 'ZVS-Reserve / C_oss,max',
        planar_opt_stress: 'Verstärkung / Spitzenbelastung',
        planar_opt_chart_tank: 'Topologie-Tank- / ZVS-Kennlinie',
        planar_opt_chart_w: 'Leiterbahnbreite W-Optimierung (P_cu / P_fe / P_tot)',
        planar_opt_bal_ok: 'Ausgewogen ✓',
        planar_opt_bal_core: 'Kernverlust-dominiert',
        planar_opt_bal_cu: 'Kupferverlust-dominiert',
        planar_zvs_pass: 'ZVS OK ✓',
        planar_zvs_fail: 'ZVS KRITISCH ⚠',
        planar_alert_zvs_fail: 'ZVS-Warnung ({topo}): Mit C_oss = {coss} pF und t_dead = {td} ns überschreitet L_m = {lm} µH das ZVS-Limit (erforderlich L_m ≤ {lmax} µH oder C_oss ≤ {cmax} pF). Luftspalt hinzufügen oder Totzeit erhöhen.',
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
    N87: { name: "N87 / 3C90", type: "MnZn", k: 0.169, alpha: 1.65, beta: 2.50, Bsat: 0.39, mu_r: 2200, fMin_kHz: 25, fMax_kHz: 500 },
    N97: { name: "N97 / PC95 / 3C95", type: "MnZn", k: 0.115, alpha: 1.66, beta: 2.52, Bsat: 0.41, mu_r: 2400, fMin_kHz: 25, fMax_kHz: 700 },
    N49: { name: "N49 / 3F36", type: "MnZn", k: 0.045, alpha: 1.78, beta: 2.65, Bsat: 0.38, mu_r: 1500, fMin_kHz: 200, fMax_kHz: 2000 },
    PC200: { name: "PC200 / 3F46", type: "MnZn", k: 0.0028, alpha: 1.92, beta: 2.70, Bsat: 0.34, mu_r: 800, fMin_kHz: 500, fMax_kHz: 4000 },
    "4F1": { name: "4F1 (NiZn)", type: "NiZn", k: 0.015, alpha: 1.85, beta: 2.60, Bsat: 0.32, mu_r: 80, fMin_kHz: 3000, fMax_kHz: 12000 },
    "61": { name: "Fair-Rite 61", type: "NiZn", k: 0.022, alpha: 1.82, beta: 2.55, Bsat: 0.24, mu_r: 125, fMin_kHz: 1000, fMax_kHz: 15000 },
    "67": { name: "Fair-Rite 67", type: "NiZn", k: 0.0012, alpha: 1.95, beta: 2.65, Bsat: 0.23, mu_r: 40, fMin_kHz: 10000, fMax_kHz: 50000 }
};

const PLANAR_DIELECTRICS = {
    FR4: { name: "FR-4 (Standard)", er: 4.40, tanD: 0.0200, breakdown_kV_mm: 50 },
    FR408HR: { name: "Isola FR408HR", er: 3.68, tanD: 0.0092, breakdown_kV_mm: 45 },
    RO4350B: { name: "Rogers RO4350B", er: 3.48, tanD: 0.0037, breakdown_kV_mm: 31 },
    RO4003C: { name: "Rogers RO4003C", er: 3.38, tanD: 0.0027, breakdown_kV_mm: 31 },
    MEGTRON6: { name: "Megtron 6", er: 3.40, tanD: 0.0020, breakdown_kV_mm: 40 },
    POLYIMIDE: { name: "Polyimide (Flex)", er: 3.50, tanD: 0.0080, breakdown_kV_mm: 70 }
};

function getSelectedDielectric() {
    const key = document.getElementById('pcbDielectric')?.value || 'FR4';
    return PLANAR_DIELECTRICS[key] || PLANAR_DIELECTRICS.FR4;
}

const MOHAN_COEFFS = {
    square: { K1: 2.34, K2: 2.75, c1: 1.27, c2: 2.07, c3: 0.18, c4: 0.13, kp: 4.00 },
    stadium: { K1: 2.30, K2: 2.95, c1: 1.18, c2: 2.20, c3: 0.12, c4: 0.15, kp: 3.70 },
    hexagonal: { K1: 2.33, K2: 3.82, c1: 1.09, c2: 2.23, c3: 0.00, c4: 0.17, kp: 3.46 },
    octagonal: { K1: 2.25, K2: 3.55, c1: 1.07, c2: 2.29, c3: 0.00, c4: 0.19, kp: 3.31 },
    circular: { K1: null, K2: null, c1: 1.00, c2: 2.46, c3: 0.00, c4: 0.20, kp: Math.PI }
};

let lastPlanarState = null;
let chartTurns = null, chartFreq = null, chartInterleave = null;
let chartHfZ = null, chartHfH = null;
let chartOptTank = null, chartOptWidth = null;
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

    const isCoreless = (compMode === 'air_spiral' || compMode === 'coreless_transformer');
    const isInd = (compMode === 'inductor_core');
    const isFlybackTrafo = (compMode === 'transformer' && topo === 'flyback');
    const isLlcTrafo = (compMode === 'transformer' && (topo === 'llc_fb' || topo === 'llc_hb'));
    const showGap = !isCoreless && (isInd || isFlybackTrafo || isLlcTrafo);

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

window.onCorelessStyleChange = function () {
    const style = document.getElementById('corelessGeomStyle')?.value || 'spiral';
    const isToroid = (style === 'toroid');
    const shapeSel = document.getElementById('spiralShape');
    const interleaveEl = document.getElementById('interleavingMode');
    if (shapeSel) shapeSel.disabled = isToroid;
    if (interleaveEl) interleaveEl.disabled = isToroid;
    const secConnEl = document.getElementById('secConnectionMode');
    if (secConnEl) secConnEl.disabled = isToroid;

    if (isToroid) {
        if ((parseInt(document.getElementById('pcbLayers')?.value, 10) || 4) < 4) {
            document.getElementById('pcbLayers').value = '4';
        }
        document.getElementById('airDout').value = '18.0';
        document.getElementById('manual_N1').value = '10';
        document.getElementById('manual_N2').value = '10';
        if ((parseFloat(document.getElementById('f_khz')?.value) || 0) < 10000) {
            document.getElementById('f_khz').value = '27120';
        }
    } else {
        document.getElementById('airDout').value = '20.0';
        document.getElementById('manual_N1').value = '24';
        document.getElementById('manual_N2').value = '6';
        document.getElementById('manual_W').value = '0.34';
        document.getElementById('traceSpacing').value = '0.17';
        document.getElementById('prepregThickness').value = '0.40';
        document.getElementById('spiralShape').value = 'circular';
        if ((parseFloat(document.getElementById('f_khz')?.value) || 0) > 15000) {
            document.getElementById('f_khz').value = '2600';
        }
    }
    hesapla(false);
};

window.onPlanarModeChange = function () {
    const mode = document.getElementById('planarComponentMode').value;
    const isAir = (mode === 'air_spiral');
    const isCorelessTrafo = (mode === 'coreless_transformer');
    const isCoreless = (isAir || isCorelessTrafo);
    const isInd = (mode === 'inductor_core');
    const isTrafo = (mode === 'transformer' || isCorelessTrafo);
    const isToroid = isCorelessTrafo && ((document.getElementById('corelessGeomStyle')?.value || 'spiral') === 'toroid');

    document.getElementById('planarTopology').disabled = (isAir || isInd);
    const interleaveEl = document.getElementById('interleavingMode');
    if (interleaveEl) interleaveEl.disabled = (!isTrafo || isToroid);
    const clrEl = document.getElementById('coreClearance');
    if (clrEl) clrEl.disabled = isCoreless;
    const shapeSel = document.getElementById('spiralShape');
    if (shapeSel) shapeSel.disabled = isToroid;
    const secConnEl = document.getElementById('secConnectionMode');
    if (secConnEl) secConnEl.disabled = isToroid;

    document.getElementById('corePresetGroup').style.display = isCoreless ? 'none' : 'block';
    document.getElementById('airOuterBox').style.display = isCoreless ? 'block' : 'none';
    const corelessGeomBox = document.getElementById('corelessGeomBox');
    if (corelessGeomBox) corelessGeomBox.style.display = isCorelessTrafo ? 'block' : 'none';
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
    } else if (isCorelessTrafo) {
        window._airForcedManual = true;
        document.getElementById('testOwnDesignCheck').checked = true;
        document.getElementById('manualWindingBox').style.display = 'flex';
        document.getElementById('pcbLayers').value = '4';
        document.getElementById('copperOz').value = '2';
        document.getElementById('interleavingMode').value = 'sandwich';
        if (connSel) connSel.value = 'parallel';
        if (isToroid) {
            document.getElementById('airDout').value = '18.0';
            document.getElementById('manual_N1').value = '10';
            document.getElementById('manual_N2').value = '10';
            document.getElementById('f_khz').value = '27120';
        } else {
            document.getElementById('spiralShape').value = 'circular';
            document.getElementById('airDout').value = '20.0';
            document.getElementById('manual_N1').value = '24';
            document.getElementById('manual_N2').value = '6';
            document.getElementById('manual_W').value = '0.34';
            document.getElementById('traceSpacing').value = '0.17';
            document.getElementById('prepregThickness').value = '0.40';
            if ((parseFloat(document.getElementById('f_khz').value) || 0) < 1000) {
                document.getElementById('f_khz').value = '2600';
            }
        }
    } else {
        if (window._airForcedManual) {
            window._airForcedManual = false;
            document.getElementById('testOwnDesignCheck').checked = false;
            document.getElementById('manualWindingBox').style.display = 'none';
            document.getElementById('pcbLayers').value = '4';
            document.getElementById('copperOz').value = '2';
            document.getElementById('traceSpacing').value = '0.25';
            document.getElementById('prepregThickness').value = '0.20';
            document.getElementById('interleavingMode').value = 'interleaved';
            if ((parseFloat(document.getElementById('f_khz').value) || 0) >= 2000) {
                document.getElementById('f_khz').value = '250';
            }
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

window.toggleZvsSwitchInputs = function () {
    const checked = document.getElementById('enableZvsSwitchCheck')?.checked || false;
    const box = document.getElementById('zvsSwitchBox');
    if (box) box.style.display = checked ? 'flex' : 'none';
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
        if (base.id !== 'CUSTOM') core.AL = Math.round(base.AL / 0.84);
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
        let M = 0, mmfCuSum = 0, mmfInsSum = 0;
        const totP = Math.max(1, N1 * priPlan.parallelBranches);
        for (let i = 0; i < roles.length; i++) {
            const dM = (priPlan.turnsList[i] || 1) / totP;
            const M_next = M + dM;
            mmfCuSum += (M * M + M * M_next + M_next * M_next);
            if (i < roles.length - 1) mmfInsSum += M_next * M_next;
            M = M_next;
        }
        return { m_eff_pri: Math.max(1.0, roles.length), m_eff_sec: 1.0, p_int: 1, mmfCuSum, mmfInsSum };
    }

    let pIdx = 0, sIdx = 0, M = 0;
    let priProxSum = 0, priCount = 0, secProxSum = 0, secCount = 0;
    let interfacesPS = 0, mmfCuSum = 0, mmfInsSum = 0;

    for (let i = 0; i < roles.length; i++) {
        if (i > 0 && roles[i] !== roles[i - 1]) interfacesPS++;
        if (roles[i] === 'P') {
            const t = priPlan.turnsList[pIdx++] || 1;
            const dM = t / Math.max(1, N1 * priPlan.parallelBranches);
            const M_next = M + dM;
            const prox = Math.abs(dM) > 1e-9 ? Math.max(-1 / 3, (M * M_next) / (dM * dM)) : 0;
            priProxSum += prox; priCount++;
            mmfCuSum += (M * M + M * M_next + M_next * M_next);
            if (i < roles.length - 1) mmfInsSum += M_next * M_next;
            M = M_next;
        } else {
            const t = secPlan.turnsList[sIdx++] || 1;
            const dM = -t / Math.max(1, N2 * secPlan.parallelBranches);
            const M_next = M + dM;
            const prox = Math.abs(dM) > 1e-9 ? Math.max(-1 / 3, (M * M_next) / (dM * dM)) : 0;
            secProxSum += prox; secCount++;
            mmfCuSum += (M * M + M * M_next + M_next * M_next);
            if (i < roles.length - 1) mmfInsSum += M_next * M_next;
            M = M_next;
        }
    }

    const m_eff_pri = Math.sqrt(Math.max(0.25, 1.0 + 3.0 * (priProxSum / Math.max(1, priCount))));
    const m_eff_sec = Math.sqrt(Math.max(0.25, 1.0 + 3.0 * (secProxSum / Math.max(1, secCount))));
    return { m_eff_pri, m_eff_sec, p_int: Math.max(1, interfacesPS), mmfCuSum, mmfInsSum };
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

const GL2_NODES = [-1 / Math.sqrt(3), 1 / Math.sqrt(3)];

function maxwellCoaxialLoopM_H(r1_m, r2_m, z_m) {
    if (r1_m <= 1e-7 || r2_m <= 1e-7) return 0;
    const sumR = r1_m + r2_m;
    const denom = Math.sqrt(sumR * sumR + z_m * z_m);
    const k = (2 * Math.sqrt(r1_m * r2_m)) / Math.max(1e-12, denom);
    if (k <= 1e-7 || k >= 1 - 1e-11) return 0;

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
    return Math.max(0, MU0 * Math.sqrt(r1_m * r2_m) * (((2 / k) - k) * K - (2 / k) * E));
}

function groverParallelSegM_H(a_m, b_m, d_m) {
    const d = Math.max(1e-9, d_m);
    const u = 0.5 * (a_m + b_m);
    const v = 0.5 * Math.abs(a_m - b_m);
    const termU = u * Math.asinh(u / d) - Math.sqrt(u * u + d * d);
    const termV = v > 1e-12 ? (v * Math.asinh(v / d) - Math.sqrt(v * v + d * d)) : -d;
    return (MU0 / (2 * Math.PI)) * (termU - termV);
}

function calcSquareTurnMutual_H(s1_m, s2_m, z_m, gmd_m, isSelf) {
    if (isSelf) {
        return Math.max(0, 4 * (groverParallelSegM_H(s1_m, s1_m, gmd_m) - groverParallelSegM_H(s1_m, s1_m, s1_m)));
    }
    const dPlus = Math.hypot(0.5 * (s1_m - s2_m), z_m);
    const dMinus = Math.hypot(0.5 * (s1_m + s2_m), z_m);
    return 4 * (groverParallelSegM_H(s1_m, s2_m, Math.max(gmd_m, dPlus)) - groverParallelSegM_H(s1_m, s2_m, Math.max(gmd_m, dMinus)));
}

function calcCircularTurnMutualGL_H(r1_m, W1_m, r2_m, W2_m, z_m, t_m, isSelf, fastMode) {
    const gmd = Math.max(1e-7, 0.2235 * (0.5 * (W1_m + W2_m) + t_m));
    if (isSelf) {
        return Math.max(0, MU0 * r1_m * Math.max(0.2, Math.log((8 * r1_m) / gmd) - 2.0));
    }
    const dist = Math.hypot(r1_m - r2_m, z_m);
    if (fastMode || dist > 3.5 * Math.max(W1_m, W2_m)) {
        const zSafe = (z_m === 0 && Math.abs(r1_m - r2_m) < gmd) ? gmd : z_m;
        return maxwellCoaxialLoopM_H(r1_m, r2_m, zSafe);
    }
    let acc = 0;
    for (let i = 0; i < 2; i++) {
        const ra = Math.max(1e-5, r1_m + 0.5 * W1_m * GL2_NODES[i]);
        for (let j = 0; j < 2; j++) {
            const rb = Math.max(1e-5, r2_m + 0.5 * W2_m * GL2_NODES[j]);
            const zEff = (z_m === 0 && Math.abs(ra - rb) < gmd * 0.5) ? gmd * 0.5 : z_m;
            acc += maxwellCoaxialLoopM_H(ra, rb, zEff);
        }
    }
    return 0.25 * acc;
}

function calcMultilayerCorelessTrafo(
    N1, N2, pcbLayers, interleaving, secConnMode,
    d_out_mm, W_pri_in, isManualW, S_mm, shapeKey, h_ins_mm, t_cu_um, diel, fastMode = false
) {
    const plan = planPlanarWindings('transformer', pcbLayers, N1, N2, secConnMode);
    const { priLayers, secLayers, priPlan, secPlan } = plan;
    const roles = buildRoleSequence(priLayers, secLayers, interleaving, 'transformer');
    const maxTPri = Math.max(...priPlan.turnsList);
    const maxTSec = Math.max(...secPlan.turnsList);

    let W_pri_mm, W_sec_mm, radialSpan;
    if (isManualW) {
        W_pri_mm = Math.max(0.10, W_pri_in);
        radialSpan = maxTPri * W_pri_mm + Math.max(0, maxTPri - 1) * S_mm;
        W_sec_mm = Math.max(0.12, (radialSpan - Math.max(0, maxTSec - 1) * S_mm) / Math.max(1, maxTSec));
    } else {
        radialSpan = d_out_mm * 0.29;
        W_pri_mm = Math.max(0.12, (radialSpan - Math.max(0, maxTPri - 1) * S_mm) / Math.max(1, maxTPri));
        W_sec_mm = Math.max(0.15, (radialSpan - Math.max(0, maxTSec - 1) * S_mm) / Math.max(1, maxTSec));
    }

    const d_in_mm = d_out_mm - 2 * radialSpan;
    if (d_in_mm <= 0.6) {
        return {
            valid: false, roles, plan, d_in_mm, W_pri_mm, W_sec_mm,
            Lp_uH: 0, Ls_uH: 0, M_uH: 0, k: 0, n_eff: N1 / Math.max(1, N2),
            Lm_uH: 0, L_lkp_uH: 0, L_lks_uH: 0, L_lk_uH: 0,
            C_ww_pF: 0, hollowFactor: 0, rho: 1, L_mohan_pri_uH: 0,
            inductanceModel: 'Neumann+GL',
            traceLenPri_mm: 0, traceLenSec_mm: 0, layerItems: [], p_int: 1,
            m_eff_pri: 1, m_eff_sec: 1
        };
    }

    const t_cu_mm = t_cu_um / 1000;
    const t_cu_m = t_cu_um * 1e-6;
    const zPitch_m = (h_ins_mm + t_cu_mm) * 1e-3;
    const coeffs = MOHAN_COEFFS[shapeKey] || MOHAN_COEFFS.circular;
    const useSquareNeumann = (shapeKey === 'square' || shapeKey === 'stadium');
    const polyScale = (shapeKey === 'circular') ? 1.0 : (coeffs.kp / Math.PI);

    let pSeq = 0, sSeq = 0;
    const layerItems = roles.map((r, idx) => {
        const isPri = (r === 'P');
        const t = Math.max(1, Math.round(isPri ? (priPlan.turnsList[pSeq++] || 1) : (secPlan.turnsList[sSeq++] || 1)));
        const W = isPri ? W_pri_mm : W_sec_mm;
        const spanL = t * W + Math.max(0, t - 1) * S_mm;
        const d_out_l = d_in_mm + 2 * spanL;
        const sp = calcMohanSpiral(t, d_out_l, W, S_mm, shapeKey);
        const wp = isPri ? (1 / Math.max(1, priPlan.parallelBranches)) : 0;
        const ws = !isPri ? (1 / Math.max(1, secPlan.parallelBranches)) : 0;

        const turnsGeom = [];
        for (let p = 0; p < t; p++) {
            const dTurn_mm = d_in_mm + W + 2 * p * (W + S_mm);
            turnsGeom.push({
                d_m: dTurn_mm * 1e-3,
                r_m: 0.5 * dTurn_mm * polyScale * 1e-3,
                W_m: W * 1e-3
            });
        }
        return { idx, isPri, t, W, sp, wp, ws, z_m: idx * zPitch_m, turnsGeom };
    });

    const layerPairM_H = (li, lj) => {
        const sameLayer = (li.idx === lj.idx);
        const z_m = Math.abs(li.z_m - lj.z_m);
        let sumH = 0;
        for (let a = 0; a < li.turnsGeom.length; a++) {
            const ta = li.turnsGeom[a];
            const bStart = sameLayer ? a : 0;
            for (let b = bStart; b < lj.turnsGeom.length; b++) {
                const tb = lj.turnsGeom[b];
                const isSelf = sameLayer && (a === b);
                const gmd = Math.max(1e-7, 0.2235 * (0.5 * (ta.W_m + tb.W_m) + t_cu_m));
                const mVal = useSquareNeumann
                    ? calcSquareTurnMutual_H(ta.d_m, tb.d_m, z_m, gmd, isSelf)
                    : calcCircularTurnMutualGL_H(ta.r_m, ta.W_m, tb.r_m, tb.W_m, z_m, t_cu_m, isSelf, fastMode);
                sumH += (sameLayer && !isSelf) ? (2 * mVal) : mVal;
            }
        }
        return sumH;
    };

    let Lp_H = 0, Ls_H = 0, M_H = 0, Lp_mohan_uH = 0;
    const L_cnt = layerItems.length;
    for (let i = 0; i < L_cnt; i++) {
        const li = layerItems[i];
        const L_ii = layerPairM_H(li, li);
        Lp_H += li.wp * li.wp * L_ii;
        Ls_H += li.ws * li.ws * L_ii;
        if (li.sp.valid) Lp_mohan_uH += li.wp * li.wp * li.sp.L_uH;

        for (let j = i + 1; j < L_cnt; j++) {
            const lj = layerItems[j];
            const M_ij = layerPairM_H(li, lj);
            Lp_H += 2 * li.wp * lj.wp * M_ij;
            Ls_H += 2 * li.ws * lj.ws * M_ij;
            M_H += (li.wp * lj.ws + li.ws * lj.wp) * M_ij;
            if (li.sp.valid && lj.sp.valid && li.wp > 0 && lj.wp > 0) {
                const z_mm = (j - i) * (h_ins_mm + t_cu_mm);
                const dAvgP = 0.5 * (li.sp.d_avg_mm + lj.sp.d_avg_mm);
                const wCoilP = 0.5 * ((li.sp.d_avg_mm * li.sp.rho) + (lj.sp.d_avg_mm * lj.sp.rho));
                const kc = calcAirSpiralCouplingK(dAvgP, wCoilP, t_cu_mm, z_mm);
                Lp_mohan_uH += 2 * li.wp * lj.wp * kc * Math.sqrt(Math.max(0, li.sp.L_uH * lj.sp.L_uH));
            }
        }
    }

    const Lp_uH = Lp_H * 1e6;
    const Ls_uH = Ls_H * 1e6;
    const M_uH = M_H * 1e6;
    const k = (Lp_uH > 0 && Ls_uH > 0) ? Math.min(0.995, Math.abs(M_uH) / Math.sqrt(Lp_uH * Ls_uH)) : 0;
    const n_eff = (Lp_uH > 0 && Ls_uH > 0) ? Math.sqrt(Lp_uH / Ls_uH) : (N1 / Math.max(1, N2));
    const Lm_uH = k * Lp_uH;
    const L_lkp_uH = (1 - k) * Lp_uH;
    const L_lks_uH = (1 - k) * Ls_uH;
    const L_lk_uH = (1 - k * k) * Lp_uH;

    const priLayersSp = layerItems.filter(x => x.isPri);
    const secLayersSp = layerItems.filter(x => !x.isPri);
    let traceLenPri_mm = 0;
    for (let i = 0; i < priPlan.seriesPerBranch; i++) traceLenPri_mm += (priLayersSp[i]?.sp.length_mm || 0);
    let traceLenSec_mm = 0;
    for (let i = 0; i < secPlan.seriesPerBranch; i++) traceLenSec_mm += (secLayersSp[i]?.sp.length_mm || 0);

    const { m_eff_pri, m_eff_sec, p_int } = computeStackupDowellMeff(roles, priPlan, N1, secPlan, N2, 'transformer');
    const areaPri_m2 = (W_pri_mm * 1e-3) * ((priLayersSp[0]?.sp.length_mm || 0) * 1e-3);
    const areaSec_m2 = (W_sec_mm * 1e-3) * ((secLayersSp[0]?.sp.length_mm || 0) * 1e-3);
    const overlapArea_m2 = Math.min(areaPri_m2, areaSec_m2);
    const C_ww_pF = (EPS0 * (diel?.er || 4.4) * (overlapArea_m2 / (h_ins_mm * 1e-3)) * p_int) * 1e12;

    return {
        valid: true, roles, plan, d_in_mm, W_pri_mm, W_sec_mm,
        Lp_uH, Ls_uH, M_uH, k, n_eff,
        Lm_uH, L_lkp_uH, L_lks_uH, L_lk_uH,
        C_ww_pF, hollowFactor: d_in_mm / Math.max(d_out_mm, 0.1),
        rho: (d_out_mm - d_in_mm) / (d_out_mm + d_in_mm),
        L_mohan_pri_uH: Lp_mohan_uH,
        inductanceModel: useSquareNeumann ? 'Grover-Neumann' : 'Neumann+GL',
        traceLenPri_mm, traceLenSec_mm, layerItems, p_int,
        m_eff_pri, m_eff_sec
    };
}

function computeToroidRadialLayout(N1, N2, d_out_mm, S_mm) {
    const n1 = Math.max(1, Math.round(N1));
    const n2 = Math.max(1, Math.round(N2));
    const d_os = Math.max(6.0, d_out_mm);
    const d_is = d_os / 3.0;
    const rOs = d_os / 2;
    const rIs = d_is / 2;

    const isoClear = Math.max(S_mm, 0.25) + 0.18;

    // 1) Sekonder (dis) thru-hole via olculeri
    const chordIn_s = (n2 > 1) ? (2 * rIs * Math.sin(Math.PI / n2)) : (2 * rIs);
    const viaD_s = Math.max(0.32, Math.min(0.60, (chordIn_s - S_mm) * 0.50, (rOs - rIs) * 0.12));
    const viaDrill_s = Math.max(0.18, Math.min(viaD_s - 0.16, viaD_s * 0.48));
    const rInV_s = rIs + viaD_s / 2;
    const rOutV_s = rOs - viaD_s / 2;

    const dr_s = Math.max(0.2, rOutV_s - rInV_s);
    const dTh_s = (2 * Math.PI) / n2;
    const cosPsi_s = dr_s / Math.hypot(dr_s, rInV_s * dTh_s);
    const chordInV_s = (n2 > 1) ? (2 * rInV_s * Math.sin(Math.PI / n2)) : (2 * rInV_s);
    const wTrace_s = Math.max(0.15, Math.min(viaD_s, chordInV_s * cosPsi_s - S_mm));

    // 2) Primer radyal sinirlari: sekonder via kenarindan en az isoClear iceride
    const secInOuterEdge = rInV_s + Math.max(viaD_s, wTrace_s) / 2;
    const secOutInnerEdge = rOutV_s - Math.max(viaD_s, wTrace_s) / 2;
    const rIp = secInOuterEdge + isoClear;
    const rOp = secOutInnerEdge - isoClear;
    const d_ip = 2 * rIp;
    const d_op = 2 * rOp;
    const radialOk = (rOp - rIp) >= 1.20;

    // 3) Primer (ic) gomulu via yakalama pedi ve iz genisligi (wTrace_p <= viaD_p)
    const chordIn_p = (n1 > 1) ? (2 * Math.max(0.5, rIp) * Math.sin(Math.PI / n1)) : (2 * Math.max(0.5, rIp));
    const viaD_p = Math.max(0.30, Math.min(0.55, (chordIn_p - S_mm) * 0.50, Math.max(0.30, (rOp - rIp) * 0.16)));
    const viaDrill_p = Math.max(0.16, Math.min(viaD_p - 0.14, viaD_p * 0.48));
    const rInV_p = rIp + viaD_p / 2;
    const rOutV_p = rOp - viaD_p / 2;

    const dr_p = Math.max(0.2, rOutV_p - rInV_p);
    const dTh_p = (2 * Math.PI) / n1;
    const cosPsi_p = dr_p / Math.hypot(dr_p, Math.max(0.5, rInV_p) * dTh_p);
    const chordInV_p = (n1 > 1) ? (2 * Math.max(0.5, rInV_p) * Math.sin(Math.PI / n1)) : (2 * Math.max(0.5, rInV_p));
    const wTrace_p = Math.max(0.15, Math.min(viaD_p, chordInV_p * cosPsi_p - S_mm));

    // 4) P1/P2 cikisinin sekonder dis vialari arasindaki gecit boslugu kontrolu
    const gateClear_mm = (n2 >= 2)
        ? (rOutV_s * Math.sin(Math.PI / n2) - viaD_s / 2 - wTrace_p / 2)
        : 9.9;
    const gateOk = gateClear_mm >= S_mm;

    return {
        d_os, d_is, d_op, d_ip,
        rOs, rIs, rOp, rIp,
        isoClear, radialOk, gateOk, gateClear_mm,
        viaD_s, viaDrill_s, rInV_s, rOutV_s, wTrace_s,
        viaD_p, viaDrill_p, rInV_p, rOutV_p, wTrace_p
    };
}

function calcVhfToroidCorelessTrafo(N1, N2, pcbLayers, d_out_mm, S_mm, h_ins_mm, t_cu_um, diel) {
    // Pejtersen & Knott (2012) coaxial nested PCB air-core toroid (inner Pri L2..L(n-1), outer Sec L1..Ln)
    const t_cu_mm = t_cu_um / 1000;
    const totalH_mm = Math.max(1.60, pcbLayers * t_cu_mm + (pcbLayers - 1) * h_ins_mm + 0.10);
    const validLayers = pcbLayers >= 4;

    const rad = computeToroidRadialLayout(N1, N2, d_out_mm, S_mm);
    const { d_os, d_is, d_op, d_ip, wTrace_p, wTrace_s } = rad;

    const h_s = totalH_mm;
    const h_p = Math.max(0.15, totalH_mm - 2 * (h_ins_mm + t_cu_mm));

    const toroidL = (N, d_o_mm, d_i_mm, h_mm) => {
        const do_m = Math.max(d_i_mm + 0.1, d_o_mm) * 1e-3;
        const di_m = Math.max(0.2, d_i_mm) * 1e-3;
        const h_m = h_mm * 1e-3;
        const Ln = (N * N * h_m * MU0 / (2 * Math.PI)) * Math.log(do_m / di_m);
        const L0 = ((di_m + do_m) / 4) * MU0 * Math.max(0.1, Math.log((8 * (do_m + di_m)) / Math.max(do_m - di_m, 1e-5)) - 2);
        return { Ln_uH: Ln * 1e6, L0_uH: L0 * 1e6, L_uH: (Ln + L0) * 1e6 };
    };

    const pL = toroidL(N1, d_op, d_ip, h_p);
    const sL = toroidL(N2, d_os, d_is, h_s);

    const Mn_uH = ((N1 * N2 * (h_p * 1e-3) * MU0) / (2 * Math.PI)) * Math.log(Math.max(d_ip + 0.1, d_op) / Math.max(d_ip, 0.2)) * 1e6;
    const M0_uH = 0.70 * Math.sqrt(Math.max(0, pL.L0_uH * sL.L0_uH));
    const M_uH = Math.min(0.96 * Math.sqrt(Math.max(0, pL.L_uH * sL.L_uH)), Mn_uH + M0_uH);

    const k = (pL.L_uH > 0 && sL.L_uH > 0) ? (M_uH / Math.sqrt(pL.L_uH * sL.L_uH)) : 0;
    const n_eff = (pL.L_uH > 0 && sL.L_uH > 0) ? Math.sqrt(pL.L_uH / sL.L_uH) : (N1 / Math.max(1, N2));
    const Lm_uH = k * pL.L_uH;
    const L_lkp_uH = (1 - k) * pL.L_uH;
    const L_lks_uH = (1 - k) * sL.L_uH;
    const L_lk_uH = (1 - k * k) * pL.L_uH;

    const W_pri_mm = wTrace_p;
    const W_sec_mm = wTrace_s;
    const viaPlating_mm = 0.025;
    const viaScaleP = (wTrace_p * t_cu_mm) / Math.max(1e-4, Math.PI * rad.viaDrill_p * viaPlating_mm);
    const viaScaleS = (wTrace_s * t_cu_mm) / Math.max(1e-4, Math.PI * rad.viaDrill_s * viaPlating_mm);
    const traceLenPri_mm = N1 * (Math.max(0.5, d_op - d_ip) + 2 * h_p * Math.max(1.0, viaScaleP));
    const traceLenSec_mm = N2 * ((d_os - d_is) + 2 * h_s * Math.max(1.0, viaScaleS));

    const overlapArea_m2 = 0.80 * (Math.PI / 4) * Math.max(0, Math.pow(d_op * 1e-3, 2) - Math.pow(d_ip * 1e-3, 2));
    const C_ww_pF = (2 * EPS0 * (diel?.er || 4.4) * (overlapArea_m2 / (h_ins_mm * 1e-3))) * 1e12;

    return {
        valid: validLayers && rad.radialOk && rad.gateOk,
        validLayers,
        radial: rad,
        d_os, d_is, d_op, d_ip, h_s, h_p,
        W_pri_mm, W_sec_mm, traceLenPri_mm, traceLenSec_mm,
        Lp_uH: pL.L_uH, Ls_uH: sL.L_uH, M_uH, k, n_eff,
        Lm_uH, L_lkp_uH, L_lks_uH, L_lk_uH,
        C_ww_pF, hollowFactor: d_is / d_os, rho: (d_os - d_is) / (d_os + d_is)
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

// ----------------------------------------------------------------
// 4B. HF PARASITIC CAPACITANCE NETWORK & 2-PORT FREQUENCY ANALYSIS
//     - Coplanar trace capacitance: Wen (1969) / Gupta elliptic integral K(k')/K(k) via AGM
//     - Intrawinding C_pp / C_ss: Massarini & Kazimierczuk (1997) / Dalessandro et al. (2007)
//     - 2-Port Y/Z network, H(f), Z_in(f), eta(f), MIF, MEEF: Tang/Hui/Chung (2000), Kotte et al. (2010, 2013)
//     - Open-circuit f_SRF from Z11 / Z22: Pejtersen & Knott (2012)
//     - L_lk * C_ps ("Figure of Trouble"): van der Linde (1991) / Arshak & AlMukhtar (1999)
// ----------------------------------------------------------------
const CMath = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    scale: (a, s) => [a[0] * s, a[1] * s],
    div: (a, b) => {
        const d = b[0] * b[0] + b[1] * b[1];
        if (d <= 1e-30) return [0, 0];
        return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    },
    inv: (a) => {
        const d = a[0] * a[0] + a[1] * a[1];
        if (d <= 1e-30) return [0, 0];
        return [a[0] / d, -a[1] / d];
    },
    abs: (a) => Math.hypot(a[0], a[1]),
    argDeg: (a) => Math.atan2(a[1], a[0]) * (180 / Math.PI)
};

function calcAGM(a, b) {
    let x = Math.max(1e-12, a), y = Math.max(1e-12, b);
    for (let i = 0; i < 14; i++) {
        const xn = 0.5 * (x + y);
        const yn = Math.sqrt(x * y);
        if (Math.abs(xn - yn) <= 1e-13 * xn) return xn;
        x = xn; y = yn;
    }
    return 0.5 * (x + y);
}

function coplanarEllipticRatio(W_mm, S_mm) {
    // k = S / (S + 2W), K(k')/K(k) = AGM(1, k') / AGM(1, k)
    const k = Math.max(1e-6, Math.min(1 - 1e-6, S_mm / Math.max(1e-6, S_mm + 2 * W_mm)));
    const kp = Math.sqrt(Math.max(1e-12, 1 - k * k));
    return calcAGM(1.0, kp) / calcAGM(1.0, k);
}

function calcIntrawindingCapPf(s, isPriTarget) {
    const er = s.diel?.er || 4.4;
    const t_cu_mm = (s.t_cu_um || 70) / 1000;
    const h_ins_m = Math.max(0.02, s.h_ins_mm || 0.2) * 1e-3;

    // A) VHF PCB toroid
    if (s.mode === 'coreless_transformer' && s.corelessStyle === 'toroid' && s.toroidGeom) {
        const tg = s.toroidGeom;
        const N = Math.max(1, Math.round(isPriTarget ? s.N1 : s.N2));
        const d_o = isPriTarget ? tg.d_op : tg.d_os;
        const d_i = isPriTarget ? tg.d_ip : tg.d_is;
        const W = isPriTarget ? tg.W_pri_mm : tg.W_sec_mm;
        const lSpoke_m = Math.max(0.2, (d_o - d_i) / 2) * 1e-3;
        const sAvg = Math.max(s.S_mm || 0.2, (Math.PI * 0.5 * (d_o + d_i) / N) - W);
        const erEff = isPriTarget ? er : (er + 1) / 2;
        const cPerM = EPS0 * erEff * ((t_cu_mm / Math.max(0.05, sAvg)) + coplanarEllipticRatio(W, sAvg));
        const cTurn = 2 * cPerM * lSpoke_m;

        let cTotal_F = 0;
        if (N > 1) cTotal_F += ((N - 1) / (N * N)) * cTurn + Math.pow((N - 1) / N, 2) * cTurn;
        if (isPriTarget) {
            const areaPri_m2 = 0.80 * (Math.PI / 4) * Math.max(0, Math.pow(d_o * 1e-3, 2) - Math.pow(d_i * 1e-3, 2));
            const cPlate = EPS0 * er * (areaPri_m2 / Math.max(0.1e-3, tg.h_p * 1e-3));
            cTotal_F += cPlate / Math.max(1, N * N) * N;
        }
        return cTotal_F * 1e12;
    }

    // B) Spiral windings
    const layers = Array.isArray(s.layersList) ? s.layersList : [];
    const plan = isPriTarget ? s.priPlan : s.secPlan;
    if (!layers.length || !plan || !plan.turnsList || !plan.turnsList.length) return 0;

    const totalL = Math.max(1, s.pcbLayers || layers.length);
    const M_s = Math.max(1, plan.seriesPerBranch || 1);
    const M_p = Math.max(1, plan.parallelBranches || 1);

    const sideLayers = [];
    layers.forEach((l, idx) => {
        if ((l.isPri !== false) === isPriTarget) {
            sideLayers.push({ ...l, physIdx: (typeof l.physIdx === 'number') ? l.physIdx : idx });
        }
    });
    if (!sideLayers.length) return 0;

    // 1) Coplanar turn-to-turn capacitance per layer (Massarini & Kazimierczuk 1997)
    const perLayerCtt = sideLayers.map((l) => {
        const N_L = Math.max(1, Math.round(l.turns));
        if (N_L <= 1) return 0;
        const isOuter = (l.physIdx === 0 || l.physIdx === totalL - 1);
        const erEff = isOuter ? ((er + 1) / 2) : er;
        const cPerM = EPS0 * erEff * ((t_cu_mm / Math.max(0.05, l.S)) + coplanarEllipticRatio(l.W, l.S));
        const lTurn_m = (Math.max(1, l.len) / N_L) * 1e-3;
        return ((N_L - 1) / (N_L * N_L)) * cPerM * lTurn_m;
    });
    const avgLayerCtt = perLayerCtt.reduce((a, b) => a + b, 0) / perLayerCtt.length;
    let cTotal_F = M_p * (M_s * avgLayerCtt) / (M_s * M_s);

    // 2) Adjacent same-winding layers (Dalessandro et al. 2007)
    if (M_s > 1) {
        for (let i = 0; i < layers.length - 1; i++) {
            const aPri = (layers[i].isPri !== false);
            const bPri = (layers[i + 1].isPri !== false);
            if (aPri === isPriTarget && bPri === isPriTarget) {
                const aW = layers[i].W * 1e-3;
                const aLen = Math.min(layers[i].len, layers[i + 1].len) * 1e-3;
                const C_ll = EPS0 * er * ((aW * aLen) / h_ins_m);
                cTotal_F += (4 / (3 * M_s * M_s)) * C_ll;
            }
        }
    }
    return cTotal_F * 1e12;
}

function calcInterwindingCapMatrix(roles, priPlan, N1, secPlan, N2, C_if_F, isFlyback, n_eff) {
    if (!(C_if_F > 0) || !Array.isArray(roles) || roles.length < 2 || !priPlan?.branchTurns?.length || !secPlan?.branchTurns?.length) {
        return { C11: 0, C22: 0, C12: 0, C_par_pri: 0 };
    }
    const layerSpan = (plan, totalN, seqIdx) => {
        const ser = Math.max(1, plan.seriesPerBranch || 1);
        const step = seqIdx % ser;
        let c0 = 0;
        for (let k = 0; k < step; k++) c0 += (plan.branchTurns[k] || 1);
        const c1 = c0 + (plan.branchTurns[step] || 1);
        const uStart = c0 / Math.max(1, totalN);
        const uEnd = c1 / Math.max(1, totalN);
        return (step % 2 === 0) ? [uEnd, uStart] : [uStart, uEnd];
    };

    let pIdx = 0, sIdx = 0;
    const profiles = roles.map((r) => (r === 'P')
        ? { isP: true, u: layerSpan(priPlan, N1, pIdx++) }
        : { isP: false, u: layerSpan(secPlan, N2, sIdx++) });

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
    const nSafe = Math.max(0.1, n_eff || 1);
    const C_par_pri = Math.max(0, C11 - (2 / nSafe) * C12 + C22 / (nSafe * nSafe));
    return { C11, C22, C12, C_par_pri };
}

function formatFreqShort(f_Hz) {
    if (!Number.isFinite(f_Hz) || f_Hz <= 0) return '-';
    if (f_Hz >= 1e9) return `${(f_Hz / 1e9).toFixed(2)} GHz`;
    if (f_Hz >= 1e6) return `${(f_Hz / 1e6).toFixed(f_Hz >= 1e7 ? 1 : 2)} MHz`;
    if (f_Hz >= 1e3) return `${(f_Hz / 1e3).toFixed(f_Hz >= 1e5 ? 0 : 1)} kHz`;
    return `${f_Hz.toFixed(0)} Hz`;
}

// iGSE çekirdek kaybı (Muhlethaler 2012 + sınırlı i2GSE gevşemesi)
function planarGamma(z) {
    const p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
        -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * planarGamma(1 - z));
    z -= 1;
    let x = p[0];
    for (let i = 1; i < 9; i++) x += p[i] / (z + i);
    const t = z + 7.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}

function calcPlanarIGSE(mat, f_Hz, deltaB_T, D1_in, D2_in, Dz_in, T_c, Ve_mm3) {
    if (!mat || !(deltaB_T > 0) || !(Ve_mm3 > 0) || !(f_Hz > 0)) return { P_fe_W: 0, Pv_mW_cm3: 0 };
    const { alpha, beta } = mat;
    const I_a = (Math.pow(2, alpha + 1) * Math.pow(planarGamma((alpha + 1) / 2), 2)) / planarGamma(alpha + 1);
    const k_i = mat.k / (Math.pow(2, beta - alpha) * Math.pow(2 * Math.PI, alpha - 1) * I_a);
    let D1 = Math.max(0.01, Math.min(0.99, D1_in || 0.5));
    let D2 = Math.max(0.01, Math.min(0.99, D2_in || 0.5));
    let Dz = Math.max(0, Dz_in ?? (1 - D1 - D2));
    if (D1 + D2 > 1.0) {
        const sum = D1 + D2;
        D1 /= sum; D2 /= sum; Dz = 0;
    }
    let wf = Math.pow(D1, 1 - alpha) + Math.pow(D2, 1 - alpha);
    if (Dz > 0) {
        const isMnZn = mat.type !== 'NiZn';
        wf += (isMnZn ? 0.10 : 0.05) * (1 - Math.exp(-(Dz / f_Hz) / (isMnZn ? 6e-6 : 4.5e-6))) * wf;
    }
    const K_t = (mat.type === 'MnZn') ? Math.min(2.2, Math.max(0.1, 1 + Math.pow(((T_c || 85) - 90) / 65, 2))) : 1.0;
    const fOverMult = (mat.fMax_kHz && f_Hz > mat.fMax_kHz * 1000) ? Math.pow(f_Hz / (mat.fMax_kHz * 1000), 1.5) : 1.0;
    const Pv_W_m3 = k_i * Math.pow(deltaB_T, beta) * Math.pow(f_Hz, alpha) * wf * K_t * fOverMult;
    return { P_fe_W: Pv_W_m3 * (Ve_mm3 * 1e-9), Pv_mW_cm3: Pv_W_m3 / 1000 };
}

function calcPlanarTankAndOpt(s) {
    if (!s || !(s.L_uH > 0) || s.windowExceeded || s.toroidLayerError || s.gapMissing) return null;

    const isTwoPort = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
    const isCorelessAny = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
    const f_sw = Math.max(1e3, s.f_Hz || 250e3);
    const T_s = 1 / f_sw;
    const rho_cu = s.rho_cu || RHO_CU_20;
    const t_cu_m = (s.t_cu_um || 70) * 1e-6;
    const tanD = s.diel?.tanD || 0.02;
    const er = s.diel?.er || 4.4;

    // 1) iGSE Loss Balance & Box Power Density
    const P_fe = s.P_fe_W || 0;
    const P_cu = s.P_cu_W || 0;
    const P_diel = s.P_diel_W || 0;
    const P_tot = P_fe + P_cu + P_diel;
    const beta = s.mat?.beta || 2.52;
    const snellingOptRatio = 2 / beta;
    const lossRatio = (!isCorelessAny && P_cu > 1e-6) ? (P_fe / P_cu) : 0;

    const body = isCorelessAny ? { w: s.d_out_mm, h: s.d_out_mm } : coreBodySize(s.core);
    const boxH_mm = isCorelessAny ? (s.totalPcbThick_mm || 1.6) : (s.core.B_set || 10);
    const boxVol_cm3 = Math.max(0.05, (body.w * body.h * boxH_mm) / 1000);
    const Pout_W = s.Pout || ((s.vout || 12) * (s.iout || 15));
    const powerDensity_W_cm3 = (isTwoPort || s.mode === 'inductor_core') ? (Pout_W / boxVol_cm3) : 0;
    const powerDensity_W_in3 = powerDensity_W_cm3 * 16.387064;

    // 2) Exact geometry-aware Trace Width W Optimization (Hariya 2016 Fig. 13)
    const wSweep = [];
    let W_opt_mm = s.W_pri_mm;
    let P_tot_min_W = P_tot;
    let Q_opt_1port = s.Q_est || 0;

    const maxTPri = Math.max(1, s.turnsPerPriLayer || 1);
    const isToroid = (s.mode === 'coreless_transformer' && s.corelessStyle === 'toroid');
    let W_max_fit = s.W_pri_mm;
    if (!isToroid) {
        W_max_fit = isCorelessAny
            ? Math.max(0.18, ((s.d_out_mm - 1.2) / 2 - Math.max(0, maxTPri - 1) * s.S_mm) / maxTPri)
            : Math.max(0.18, ((s.usableWindowWidth_mm || 5) - Math.max(0, maxTPri - 1) * s.S_mm) / maxTPri);
    }
    const W_min_fit = Math.max(0.14, Math.min(s.W_pri_mm * 0.35, W_max_fit * 0.25));
    if (W_max_fit <= W_min_fit + 0.02) W_max_fit = Math.max(W_min_fit + 0.05, s.W_pri_mm);

    const nW = 18;
    const delta_m = Math.sqrt(rho_cu / (Math.PI * f_sw * MU0));
    const m_p = s.m_eff_pri || 1.0;
    const priPar = Math.max(1, s.priParallelFactor || 1);
    const P_cu_sec_fixed = isTwoPort ? (s.P_cu_sec_W || 0) : 0;
    const vinNom = s.vinNom || parseFloat(document.getElementById('vin_nom')?.value) || 48;
    for (let i = 0; i < nW; i++) {
        const W_cand = W_min_fit + (W_max_fit - W_min_fit) * (i / Math.max(1, nW - 1));
        let lenPri_mm = s.traceLenPri_mm || 50;
        let L_cand_uH = s.L_uH;

        if (s.mode === 'air_spiral') {
            const sp = calcMultilayerAirSpiral(s.N1, s.pcbLayers, s.secConnMode || 'series', s.d_out_mm, W_cand, s.S_mm, s.spiralShape, s.h_ins_mm, s.t_cu_um);
            if (!sp.valid) continue;
            lenPri_mm = sp.branchLength_mm;
            L_cand_uH = sp.L_uH;
        } else if (s.mode === 'coreless_transformer' && !isToroid) {
            const rSpan = maxTPri * W_cand + Math.max(0, maxTPri - 1) * s.S_mm;
            const dIn = s.d_out_mm - 2 * rSpan;
            if (dIn <= 0.8) continue;
            const kp = (MOHAN_COEFFS[s.spiralShape] || MOHAN_COEFFS.circular).kp;
            lenPri_mm = kp * (0.5 * (s.d_out_mm + dIn)) * s.N1;
        } else if (!isCorelessAny && s.priPlan?.branchTurns?.length) {
            lenPri_mm = s.priPlan.branchTurns.reduce((acc, t) =>
                acc + generateContinuousSpiralPath(0, 0, s.Dx_cut, s.Dy_cut, t, W_cand, s.S_mm, s.clearance_mm, s.spiralShape, s.core, false).turnLen, 0);
        }

        const R_dc_c = ((rho_cu * (lenPri_mm * 1e-3)) / ((W_cand * 1e-3) * t_cu_m)) / priPar;
        const Fr_c = calcPlanarDowellFr(t_cu_m, delta_m, W_cand / (W_cand + s.S_mm), m_p);
        let R_ac_c = R_dc_c * Fr_c;
        if (isCorelessAny) {
            const rSkin = ((rho_cu * (lenPri_mm * 1e-3)) / ((W_cand * 1e-3) * delta_m * (1 - Math.exp(-t_cu_m / delta_m)))) / priPar;
            R_ac_c = Math.max(rSkin, R_ac_c);
        }
        const P_cu_c = (s.I_pri_rms || 1) * (s.I_pri_rms || 1) * R_ac_c + P_cu_sec_fixed;
        let P_diel_c = P_diel;
        if (isTwoPort && !isToroid && P_diel > 0 && s.W_pri_mm > 0) {
            const priSerBase = Math.max(1, s.priPlan?.seriesPerBranch || 1);
            const secSerBase = Math.max(1, s.secPlan?.seriesPerBranch || 1);
            const areaPriBase = Math.max(1e-6, s.W_pri_mm * ((s.traceLenPri_mm || 50) / priSerBase));
            const areaSecBase = Math.max(1e-6, (s.W_sec_mm || s.W_pri_mm) * ((s.traceLenSec_mm || s.traceLenPri_mm || 50) / secSerBase));
            const areaPriCand = W_cand * (lenPri_mm / priSerBase);
            const overlapRatio = Math.min(areaPriCand, areaSecBase) / Math.min(areaPriBase, areaSecBase);
            P_diel_c = P_diel * overlapRatio;
        }
        const P_tot_c = P_fe + P_cu_c + P_diel_c;
        const Q_c = R_ac_c > 1e-9 ? (2 * Math.PI * f_sw * (L_cand_uH * 1e-6)) / R_ac_c : 0;

        wSweep.push({ W_mm: W_cand, P_cu_W: P_cu_c, P_fe_W: P_fe, P_diel_W: P_diel_c, P_tot_W: P_tot_c, Q: Q_c });
        if (s.mode === 'air_spiral') {
            if (Q_c > Q_opt_1port) { Q_opt_1port = Q_c; W_opt_mm = W_cand; P_tot_min_W = P_tot_c; }
        } else if (P_tot_c < P_tot_min_W) {
            P_tot_min_W = P_tot_c;
            W_opt_mm = W_cand;
        }
    }

    // 3) Optional ZVS switch parameters (checkbox controlled)
    const zvsEnabled = isTwoPort && Boolean(document.getElementById('enableZvsSwitchCheck')?.checked);
    const rawCoss = parseFloat(document.getElementById('zvsCossPf')?.value);
    const rawTdead = parseFloat(document.getElementById('zvsTdeadNs')?.value);
    const hasUserCoss = zvsEnabled && Number.isFinite(rawCoss) && rawCoss > 0;
    const hasUserTdead = zvsEnabled && Number.isFinite(rawTdead) && rawTdead > 0;
    const t_dead_s = hasUserTdead ? (rawTdead * 1e-9) : Math.min(0.03 * T_s, 150e-9);

    // 4) Topology-specific Resonant / ZVS Tank Analysis
    const topo = s.topo || 'full_bridge';
    const n = Math.max(0.05, s.n_eff || s.turnsRatio || 1);
    const vout = s.vout || parseFloat(document.getElementById('vout')?.value) || 12;
    const iout = s.iout || parseFloat(document.getElementById('ilout')?.value) || 15;
    const vinMin = s.vinMin || parseFloat(document.getElementById('vin_min')?.value) || 36;
    const vinMax = s.vinMax || parseFloat(document.getElementById('vin_max')?.value) || 60;
    const D_max = s.D_max || parseFloat(document.getElementById('duty_max')?.value) || 0.48;
    const R_L = Math.max(0.05, vout / Math.max(0.05, iout));
    const L_m_H = s.L_uH * 1e-6;
    const L_lk_H = Math.max(1e-11, (s.L_lk_uH || 0) * 1e-6);
    const C_par_pri_F = (s.hf?.C_par_pri_pF || 0) * 1e-12;

    let tank = { kind: 'one_port', zvsPass: null, zvsAlert: null, chart: null };

    if (!isTwoPort) {
        if (s.mode === 'inductor_core' && s.core && s.mat) {
            const Ae_m2 = s.core.Ae * 1e-6;
            const AL0 = (s.mat.type === 'NiZn')
                ? Math.min(s.core.AL, ((MU0 * s.mat.mu_r * Ae_m2) / Math.max(s.core.le * 1e-3, 1e-5)) * 1e9)
                : s.core.AL;
            const D_ind = Math.min(0.92, Math.max(0.05, vout / Math.max(vinNom, vout + 0.5)));
            const gMax = Math.max(0.8, (s.gap_mm || 0.35) * 2.4);
            const gapPts = [];
            for (let i = 0; i < 20; i++) {
                const lg = 0.05 + (gMax - 0.05) * (i / 19);
                const al_g = 1 / ((1 / (AL0 * 1e-9)) + (lg * 1e-3) / (MU0 * Ae_m2));
                const L_g = s.N1 * s.N1 * al_g;
                const dI = (vout * (1 - D_ind)) / Math.max(L_g * f_sw, 1e-9);
                const B_pk_mT = ((L_g * (iout + dI / 2)) / (s.N1 * Ae_m2)) * 1000;
                const dB_T = (L_g * dI) / (s.N1 * Ae_m2);
                const pfe_g = calcPlanarIGSE(s.mat, f_sw, dB_T, D_ind, 1 - D_ind, 0, s.T_c, s.core.Ve).P_fe_W;
                const I_rms_g = Math.sqrt(iout * iout + (dI * dI) / 12);
                const pcu_g = I_rms_g * I_rms_g * ((s.R_ac_mOhm || 1) * 1e-3);
                gapPts.push({ x: lg, bpk_mT: B_pk_mT, ptot_W: pfe_g + pcu_g });
            }
            tank = {
                kind: 'inductor_gap',
                chart: {
                    title: 'Air Gap l_g Sweep: B_pk (mT) & Total Loss P_tot (W)',
                    xLabel: 'Air Gap l_g (mm)',
                    ds1: { label: 'B_pk (mT)', data: gapPts.map(p => ({ x: Number(p.x.toFixed(3)), y: Number(p.bpk_mT.toFixed(1)) })), color: '#ffb74d', yLabel: 'B_pk (mT)' },
                    ds2: { label: 'P_tot (W)', data: gapPts.map(p => ({ x: Number(p.x.toFixed(3)), y: Number(p.ptot_W.toFixed(3)) })), color: '#4fc3f7', yLabel: 'P_tot (W)' }
                }
            };
        } else {
            tank = {
                kind: 'air_q',
                chart: {
                    title: 'Air-Core Spiral: Quality Factor Q(W) vs Trace Width W (mm)',
                    xLabel: 'Trace Width W (mm)',
                    ds1: { label: 'Q(W)', data: wSweep.map(p => ({ x: Number(p.W_mm.toFixed(3)), y: Number(p.Q.toFixed(1)) })), color: '#81c784', yLabel: 'Q' },
                    ds2: { label: 'P_cu (W @ 1A)', data: wSweep.map(p => ({ x: Number(p.W_mm.toFixed(3)), y: Number(p.P_cu_W.toFixed(3)) })), color: '#ffb74d', yLabel: 'P_cu (W)' }
                }
            };
        }
    } else if (topo === 'llc_fb' || topo === 'llc_hb') {
        const isHB = (topo === 'llc_hb');
        const kLeg = isHB ? 16 : 8;
        const vPriMin = isHB ? vinMin / 2 : vinMin;
        const Mg_req_max = (n * (vout + 0.4)) / Math.max(0.1, vPriMin);
        const R_e = (8 * n * n / (Math.PI * Math.PI)) * R_L;

        const Ln_nat = L_m_H / Math.max(1e-11, L_lk_H);
        const Ln_target = Mg_req_max > 1.35 ? 4.0 : 6.0;
        const L_r_eff_H = (Ln_nat > 20) ? (L_m_H / Ln_target) : L_lk_H;
        const L_add_uH = Math.max(0, (L_r_eff_H - L_lk_H) * 1e6);
        const Ln_used = L_m_H / Math.max(1e-11, L_r_eff_H);
        const C_r_F = 1 / (Math.pow(2 * Math.PI * f_sw, 2) * L_r_eff_H);
        const Q_e = Math.sqrt(L_r_eff_H / C_r_F) / R_e;
        const f_p_Hz = f_sw / Math.sqrt(1 + Ln_used);

        const llcGain = (fn, Qval) => 1 / Math.hypot(1 + (1 / Ln_used) * (1 - 1 / (fn * fn)), Qval * (fn - 1 / fn));
        let Mg_peak = 0;
        const fullPts = [], lightPts = [];
        for (let i = 0; i <= 70; i++) {
            const fn = 0.35 + (1.65 - 0.35) * (i / 70);
            const gFull = llcGain(fn, Q_e);
            const gLight = llcGain(fn, Q_e * 0.20);
            if (gFull > Mg_peak) Mg_peak = gFull;
            fullPts.push({ x: Number(fn.toFixed(3)), y: Number(Math.min(3.5, gFull).toFixed(3)) });
            lightPts.push({ x: Number(fn.toFixed(3)), y: Number(Math.min(3.5, gLight).toFixed(3)) });
        }

        let lgRecLlc_mm = null;
        if (Mg_peak < Mg_req_max && !isCorelessAny && s.core && s.mat) {
            const L_r_opt = (0.42 * R_e) / (2 * Math.PI * f_sw);
            const L_m_opt = Ln_target * L_r_opt;
            const Ae_m2 = s.core.Ae * 1e-6;
            const AL0 = (s.mat.type === 'NiZn')
                ? Math.min(s.core.AL, ((MU0 * s.mat.mu_r * Ae_m2) / Math.max(s.core.le * 1e-3, 1e-5)) * 1e9)
                : s.core.AL;
            const R_req = (s.N1 * s.N1) / Math.max(1e-9, L_m_opt);
            lgRecLlc_mm = Math.max(0.05, MU0 * Ae_m2 * Math.max(0, R_req - 1 / (AL0 * 1e-9)) * 1e3);
        }

        const cParW = isHB ? 0.5 : 1.0;
        const C_oss_max_pF = Math.max(0, (((T_s * t_dead_s) / (kLeg * L_m_H)) - cParW * C_par_pri_F) * 1e12);
        const C_tot_eff_F = hasUserCoss ? ((rawCoss * 1e-12) + cParW * C_par_pri_F) : null;
        const L_m_max_uH = hasUserCoss ? (((T_s * t_dead_s) / (kLeg * C_tot_eff_F)) * 1e6) : null;
        const zvsPass = hasUserCoss ? (L_m_H <= (L_m_max_uH * 1e-6)) : null;

        tank = {
            kind: 'llc', R_e, Ln_used, Q_e, f_p_Hz,
            L_add_uH, C_r_nF: C_r_F * 1e9, Mg_req_max, Mg_peak, lgRecLlc_mm,
            C_oss_max_pF, L_m_max_uH, t_dead_ns: t_dead_s * 1e9,
            userCoss_pF: hasUserCoss ? rawCoss : null, zvsPass,
            zvsAlert: (zvsPass === false) ? { topo: isHB ? 'LLC-HB' : 'LLC-FB', coss: rawCoss, td: t_dead_s * 1e9, lm: s.L_uH, lmax: L_m_max_uH, cmax: C_oss_max_pF } : null,
            chart: {
                title: `LLC FHA Gain |M_g(f/f_r)| (Ln=${Ln_used.toFixed(1)}, Qe=${Q_e.toFixed(2)}${L_add_uH > 0.05 ? `, +L_add=${L_add_uH.toFixed(2)}µH` : ''})`,
                xLabel: 'Normalized Frequency f / f_r',
                ds1: { label: `100% Load (Qe=${Q_e.toFixed(2)})`, data: fullPts, color: '#4fc3f7', yLabel: '|M_g|' },
                ds2: { label: `20% Load (Qe=${(Q_e * 0.2).toFixed(2)})`, data: lightPts, color: '#ce93d8', yLabel: '|M_g|' },
                refLineY: Mg_req_max
            }
        };
    } else if (topo === 'flyback') {
        const V_r = n * (vout + 0.5);
        const C_tot_F = Math.max(2e-12, (s.hf?.C_par_pri_pF || 0) * 1e-12 + (hasUserCoss ? rawCoss * 1e-12 : 0));
        const Z_n = Math.sqrt(L_m_H / C_tot_F);
        const f_valley_Hz = 1 / (2 * Math.PI * Math.sqrt(L_m_H * C_tot_F));
        const V_ds_valley = Math.max(0, vinNom - V_r);
        const V_spike = (s.I_pri_pk || (s.I_pri_rms || 1) * 1.65) * Math.sqrt(L_lk_H / C_tot_F);
        const V_ds_pk = vinMax + V_r + V_spike;
        const zvsPass = V_r >= vinNom;

        const ringPts = [], vinPts = [];
        const T_val_us = (1 / Math.max(1e3, f_valley_Hz)) * 1e6;
        for (let i = 0; i <= 60; i++) {
            const t_us = (1.5 * T_val_us) * (i / 60);
            const vds = Math.max(0, vinNom + V_r * Math.cos(2 * Math.PI * f_valley_Hz * (t_us * 1e-6)) * Math.exp(-0.12 * (t_us / Math.max(1e-4, T_val_us))));
            ringPts.push({ x: Number(t_us.toFixed(3)), y: Number(vds.toFixed(1)) });
            vinPts.push({ x: Number(t_us.toFixed(3)), y: Number(vinNom.toFixed(1)) });
        }

        tank = {
            kind: 'flyback_qr', V_r, Z_n, f_valley_Hz, C_tot_pF: C_tot_F * 1e12,
            V_ds_valley, V_ds_pk, V_spike, zvsPass, zvsAlert: null,
            chart: {
                title: `Flyback QR Valley Ringing V_ds(t) (f_val=${formatFreqShort(f_valley_Hz)}, Z_n=${Z_n.toFixed(0)} Ω)`,
                xLabel: 'Resonant Time t (µs)',
                ds1: { label: 'V_ds(t) Valley Ring (V)', data: ringPts, color: '#ffb74d', yLabel: 'Voltage (V)' },
                ds2: { label: 'V_in,nom (V)', data: vinPts, color: '#4fc3f7', yLabel: 'Voltage (V)' }
            }
        };
    } else if (topo === 'dab') {
        const L_dab_max_uH = ((n * vinMin * vout) / (8 * f_sw * Math.max(1, Pout_W))) * 1e6;
        const L_ser_H = Math.max(L_lk_H, (L_dab_max_uH * 0.68) * 1e-6);
        const L_add_uH = Math.max(0, (L_ser_H - L_lk_H) * 1e6);
        const dabPower = (vinVal, phiDeg) => {
            const d = phiDeg / 180;
            return (n * vinVal * vout) / (2 * f_sw * L_ser_H) * d * (1 - d);
        };
        const P_max_nom = dabPower(vinNom, 90);
        const P_max_min = dabPower(vinMin, 90);
        const phi_nom_deg = 90 * (1 - Math.sqrt(Math.max(0, 1 - Pout_W / Math.max(1e-6, P_max_nom))));

        const pNomPts = [], pMinPts = [];
        for (let deg = 0; deg <= 90; deg += 3) {
            pNomPts.push({ x: deg, y: Number(dabPower(vinNom, deg).toFixed(1)) });
            pMinPts.push({ x: deg, y: Number(dabPower(vinMin, deg).toFixed(1)) });
        }

        const dDab = phi_nom_deg / 180;
        const I_sw1_dab = (vinNom + n * vout * (2 * dDab - 1)) / (4 * f_sw * L_ser_H);
        const I_mag_dab = vinNom / (4 * f_sw * L_m_H);
        const I_zvs_dab = I_sw1_dab + I_mag_dab;
        const C_oss_max_pF = Math.max(0, (((Math.max(0, I_zvs_dab) * t_dead_s) / (2 * vinNom)) - C_par_pri_F) * 1e12);
        const L_m_max_uH = hasUserCoss ? (((T_s * t_dead_s) / (8 * (rawCoss * 1e-12 + C_par_pri_F))) * 1e6) : null;
        const zvsPass = hasUserCoss ? (I_zvs_dab > 0 && (I_zvs_dab * t_dead_s >= 2 * (rawCoss * 1e-12 + C_par_pri_F) * vinNom)) : null;

        tank = {
            kind: 'dab', L_ser_uH: L_ser_H * 1e6, L_add_uH, phi_nom_deg, P_max_nom, P_max_min,
            C_oss_max_pF, L_m_max_uH, t_dead_ns: t_dead_s * 1e9,
            userCoss_pF: hasUserCoss ? rawCoss : null, zvsPass,
            zvsAlert: (zvsPass === false) ? { topo: 'DAB', coss: rawCoss, td: t_dead_s * 1e9, lm: s.L_uH, lmax: L_m_max_uH, cmax: C_oss_max_pF } : null,
            chart: {
                title: `DAB Power Transfer P(φ) (L_ser=${(L_ser_H * 1e6).toFixed(2)} µH, φ_nom=${phi_nom_deg.toFixed(1)}°)`,
                xLabel: 'Phase Shift φ (°)',
                ds1: { label: `P @ V_in,nom (${vinNom}V)`, data: pNomPts, color: '#4fc3f7', yLabel: 'Power (W)' },
                ds2: { label: `P @ V_in,min (${vinMin}V)`, data: pMinPts, color: '#ffb74d', yLabel: 'Power (W)' },
                refLineY: Pout_W
            }
        };
    } else if (topo === 'forward') {
        const D_fwd_nom = Math.min(D_max, (n * (vout + 0.4)) / Math.max(1, vinNom));
        const V_ds_pk = D_max <= 0.50 ? (2 * vinMax) : (vinMax / Math.max(0.10, 1 - D_max));
        const iMagPk = (vinNom * D_fwd_nom) / Math.max(1e-9, f_sw * L_m_H);
        const P_coss_W = hasUserCoss ? (0.5 * (rawCoss * 1e-12) * V_ds_pk * V_ds_pk * f_sw) : 0;

        const elkPts = [], plkPts = [];
        for (let pct = 10; pct <= 100; pct += 5) {
            const iPriPk = (iout * (pct / 100)) / n + iMagPk;
            const eLk_uJ = 0.5 * L_lk_H * iPriPk * iPriPk * 1e6;
            const pLk_W = eLk_uJ * 1e-6 * f_sw;
            elkPts.push({ x: pct, y: Number(eLk_uJ.toFixed(3)) });
            plkPts.push({ x: pct, y: Number(pLk_W.toFixed(3)) });
        }
        const E_lk_full_uJ = elkPts[elkPts.length - 1].y;
        const P_lk_full_W = plkPts[plkPts.length - 1].y;

        tank = {
            kind: 'forward_clamp', D_fwd_nom, V_ds_pk, E_lk_full_uJ, P_lk_full_W,
            P_coss_W, userCoss_pF: hasUserCoss ? rawCoss : null, zvsPass: null, zvsAlert: null,
            chart: {
                title: `Forward Clamp / Leakage Energy vs Load (V_ds,pk≈${V_ds_pk.toFixed(0)} V)`,
                xLabel: 'Load (%)',
                ds1: { label: 'E_lk (µJ)', data: elkPts, color: '#ffb74d', yLabel: 'E_lk (µJ)' },
                ds2: { label: 'P_clamp,lk (W)', data: plkPts, color: '#ef5350', yLabel: 'P_lk (W)' }
            }
        };
    } else {
        // PWM Full-Bridge / Half-Bridge
        const isHB = (topo === 'half_bridge');
        const vPriNom = isHB ? vinNom / 2 : vinNom;
        const kLeg = isHB ? 16 : 8;
        const C_r_eq = 1 / (Math.pow(2 * Math.PI * f_sw, 2) * L_lk_H);
        const Z_ch = Math.sqrt(L_lk_H / C_r_eq);
        const Q_src = Z_ch / ((8 * n * n / (Math.PI * Math.PI)) * R_L);
        const cParW = isHB ? 0.5 : 1.0;
        const C_oss_max_pF = Math.max(0, (((T_s * t_dead_s) / (kLeg * L_m_H)) - cParW * C_par_pri_F) * 1e12);
        const L_m_max_uH = hasUserCoss ? (((T_s * t_dead_s) / (kLeg * (rawCoss * 1e-12 + cParW * C_par_pri_F))) * 1e6) : null;
        const E_par_uJ = 0.5 * C_par_pri_F * Math.pow(isHB ? vinNom : 2 * vinNom, 2) * 1e6;
        const E_coss_uJ = (hasUserCoss ? (rawCoss * 1e-12 * vinNom * vinNom * 1e6) : (C_oss_max_pF * 1e-12 * vinNom * vinNom * 1e6)) + E_par_uJ;

        const loadPts = [], reqPts = [];
        for (let pct = 10; pct <= 100; pct += 5) {
            const iPriLoad = (iout * (pct / 100)) / n;
            const iMagPk = (vPriNom * 0.25) / (f_sw * L_m_H);
            const E_ind_uJ = (0.5 * L_lk_H * iPriLoad * iPriLoad + 0.5 * L_m_H * iMagPk * iMagPk) * 1e6;
            loadPts.push({ x: pct, y: Number(E_ind_uJ.toFixed(3)) });
            reqPts.push({ x: pct, y: Number(E_coss_uJ.toFixed(3)) });
        }
        const E_ind_full_uJ = loadPts[loadPts.length - 1].y;
        const zvsPass = hasUserCoss ? (E_ind_full_uJ >= E_coss_uJ) : null;

        tank = {
            kind: 'pwm_zvs', Z_ch, Q_src, E_ind_full_uJ, E_coss_uJ,
            C_oss_max_pF, L_m_max_uH, t_dead_ns: t_dead_s * 1e9,
            userCoss_pF: hasUserCoss ? rawCoss : null, zvsPass,
            zvsAlert: (zvsPass === false) ? { topo: topo.toUpperCase(), coss: rawCoss, td: t_dead_s * 1e9, lm: s.L_uH, lmax: L_m_max_uH, cmax: C_oss_max_pF } : null,
            chart: {
                title: `ZVS Inductive Energy vs Load (Z_ch=${Z_ch.toFixed(1)} Ω, Q_src=${Q_src.toFixed(3)})`,
                xLabel: 'Load (%)',
                ds1: { label: 'E_ind(Load) (µJ)', data: loadPts, color: '#81c784', yLabel: 'Energy (µJ)' },
                ds2: { label: hasUserCoss ? `E_coss (${rawCoss} pF) (µJ)` : 'E_coss(ref) (µJ)', data: reqPts, color: '#ef5350', yLabel: 'Energy (µJ)' }
            }
        };
    }

    return {
        isTwoPort, isCorelessAny,
        P_fe, P_cu, P_diel, P_tot,
        lossRatio, snellingOptRatio,
        boxVol_cm3, powerDensity_W_cm3, powerDensity_W_in3,
        W_opt_mm, P_tot_min_W, Q_opt_1port,
        savings_W: Math.max(0, P_tot - P_tot_min_W),
        wSweep, tank
    };
}

function calcPlanarHfNetwork(s) {
    if (!s || !(s.L_uH > 0) || s.windowExceeded || s.toroidLayerError) return null;

    const isTwoPort = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
    const isCorelessAny = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
    const f_sw = Math.max(1e3, s.f_Hz || 250e3);
    const rho_cu = s.rho_cu || RHO_CU_20;
    const t_cu_m = (s.t_cu_um || 70) * 1e-6;
    const tanD = s.diel?.tanD || 0.02;

    const vout = s.vout || parseFloat(document.getElementById('vout')?.value) || 12;
    const iout = s.iout || parseFloat(document.getElementById('ilout')?.value) || 15;
    const R_L = Math.max(0.05, vout / Math.max(0.05, iout));

    // 1) Lumped parasitic capacitances (intrawinding + exact interwinding energy matrix)
    const C_pp_pF = calcIntrawindingCapPf(s, true);
    const C_ss_pF = isTwoPort ? calcIntrawindingCapPf(s, false) : 0;
    const C_ww_static_F = isTwoPort ? Math.max(0, (s.C_ww_pF || 0) * 1e-12) : 0;
    const polSign = (s.topo === 'flyback') ? -1 : 1;
    const cInter = (isTwoPort && s.cInter)
        ? s.cInter
        : {
            C11: C_ww_static_F / 3,
            C22: C_ww_static_F / 3,
            C12: polSign * (C_ww_static_F / 3)
        };
    const C_ps_pF = isTwoPort ? Math.abs(cInter.C12) * 1e12 : 0;
    const C_pp = C_pp_pF * 1e-12;
    const C_ss = C_ss_pF * 1e-12;
    const C_ps = C_ps_pF * 1e-12;

    // 2) Inductances & effective turns ratio
    const n = isTwoPort ? Math.max(0.05, s.n_eff || s.turnsRatio || 1) : 1;
    const L_m_H = s.L_uH * 1e-6;
    let L_lkp_H = 0, L_lks_H = 0, L_lk_tot_H = 0;

    if (isTwoPort) {
        if (s.mode === 'coreless_transformer' && s.L_lkp_uH > 0) {
            L_lkp_H = s.L_lkp_uH * 1e-6;
            L_lks_H = (s.L_lks_uH || 0) * 1e-6;
            L_lk_tot_H = Math.max(1e-11, (s.L_lk_uH || 0) * 1e-6);
        } else {
            L_lk_tot_H = Math.max(1e-11, (s.L_lk_uH || 0) * 1e-6);
            L_lkp_H = 0.5 * L_lk_tot_H;
            L_lks_H = (0.5 * L_lk_tot_H) / (n * n);
        }
    }

    const R_dc_p = Math.max(1e-5, (s.R_dc_pri_mOhm || 1) * 1e-3);
    const R_dc_s = isTwoPort ? Math.max(1e-5, (s.R_dc_sec_mOhm || 1) * 1e-3) : 0;
    const eta_p = s.W_pri_mm / Math.max(0.05, s.W_pri_mm + s.S_mm);
    const eta_s = isTwoPort ? (s.W_sec_mm / Math.max(0.05, s.W_sec_mm + s.S_mm)) : eta_p;
    const m_p = s.m_eff_pri || 1.0;
    const m_s = s.m_eff_sec || 1.0;

    const calcRacAt = (f, R_dc, len_mm, W_mm, parF, etaW, mEff) => {
        const delta = Math.sqrt(rho_cu / (Math.PI * f * MU0));
        const Fr_d = calcPlanarDowellFr(t_cu_m, delta, etaW, mEff);
        if (isCorelessAny) {
            const l_m = Math.max(1e-3, (len_mm || 10) * 1e-3);
            const W_m = Math.max(1e-4, (W_mm || 0.3) * 1e-3);
            const rSkin = ((rho_cu * l_m) / (W_m * delta * (1 - Math.exp(-t_cu_m / delta)))) / Math.max(1, parF || 1);
            return Math.max(rSkin, R_dc * Fr_d);
        }
        return R_dc * Fr_d;
    };

    // Ferrite core loss from Steinmetz
    const hasFerrite = (!isCorelessAny && s.mat && s.core && s.core.Ve > 0);
    const B_ac_op_T = Math.max(0.001, (s.deltaB_mT || 80) * 0.5e-3);
    const V_ref_pri = Math.max(1.0, n * vout);
    const I_ac_ind_rms = Math.max(0.05, (s.deltaI_L || s.I_pri_rms || 1) / (2 * Math.SQRT2));

    const evalPoint = (f) => {
        const w = 2 * Math.PI * f;
        const R_p = calcRacAt(f, R_dc_p, s.traceLenPri_mm, s.W_pri_mm, s.priParallelFactor, eta_p, m_p);

        if (!isTwoPort) {
            let R_core_ser = 0;
            if (hasFerrite) {
                const P_fe_f = calcPlanarIGSE(s.mat, f, 2 * B_ac_op_T, s.igseD1 || 0.5, s.igseD2 || 0.5, s.igseDz || 0, s.T_c, s.core.Ve).P_fe_W;
                R_core_ser = P_fe_f / (I_ac_ind_rms * I_ac_ind_rms);
            }
            const Y_branch = CMath.inv([R_p + R_core_ser, w * L_m_H]);
            const Y_in = CMath.add(Y_branch, [w * C_pp * tanD, w * C_pp]);
            const Z_in = CMath.inv(Y_in);
            const Q_val = Z_in[0] > 1e-12 ? (Z_in[1] / Z_in[0]) : 0;
            return {
                f, Z_in, Z_in_mag: CMath.abs(Z_in), phi_deg: CMath.argDeg(Z_in),
                Z11: Z_in, Z22: null, H_mag: 0, eta_pct: 0, Q: Q_val, R_eff: Z_in[0]
            };
        }

        // 2-Port transformer
        const R_s = calcRacAt(f, R_dc_s, s.traceLenSec_mm, s.W_sec_mm, s.secParallelFactor, eta_s, m_s);
        const Y_p = CMath.inv([R_p, w * L_lkp_H]);
        const Y_s = CMath.inv([R_s, w * L_lks_H]);

        let G_c = 0;
        if (hasFerrite) {
            const B_ac_f = Math.min(s.mat.Bsat || 0.4, B_ac_op_T * (f_sw / f));
            const P_fe_f = calcPlanarIGSE(s.mat, f, 2 * B_ac_f, s.igseD1 || 0.5, s.igseD2 || 0.5, s.igseDz || 0, s.T_c, s.core.Ve).P_fe_W;
            G_c = P_fe_f / (V_ref_pri * V_ref_pri);
        }
        const Y_m = [G_c, -1 / Math.max(1e-12, w * L_m_H)];

        const D = CMath.add(CMath.add(Y_p, Y_m), CMath.scale(Y_s, 1 / (n * n)));
        const Y11_m = CMath.sub(Y_p, CMath.div(CMath.mul(Y_p, Y_p), D));
        const Y12_m = CMath.scale(CMath.div(CMath.mul(Y_p, Y_s), D), -1 / n);
        const Y22_m = CMath.sub(Y_s, CMath.scale(CMath.div(CMath.mul(Y_s, Y_s), D), 1 / (n * n)));

        const Y11 = CMath.add(Y11_m, [w * (C_pp + cInter.C11) * tanD, w * (C_pp + cInter.C11)]);
        const Y12 = CMath.sub(Y12_m, [w * cInter.C12 * tanD, w * cInter.C12]);
        const Y22 = CMath.add(Y22_m, [w * (C_ss + cInter.C22) * tanD, w * (C_ss + cInter.C22)]);

        // Open-circuit Z-parameters (Pejtersen & Knott 2012)
        const detY = CMath.sub(CMath.mul(Y11, Y22), CMath.mul(Y12, Y12));
        const Z11 = CMath.div(Y22, detY);
        const Z22 = CMath.div(Y11, detY);

        // Loaded response with R_L (Kotte 2010 Eq. 3-5)
        const H = CMath.scale(CMath.div(Y12, CMath.add(Y22, [1 / R_L, 0])), -1);
        const H_mag = CMath.abs(H);
        const Y_in = CMath.add(Y11, CMath.mul(Y12, H));
        const Z_in = CMath.inv(Y_in);
        const P_in_norm = Y_in[0];
        const P_out_norm = (H_mag * H_mag) / R_L;
        const eta_pct = (P_in_norm > 1e-12) ? Math.max(0, Math.min(100, (P_out_norm / P_in_norm) * 100)) : 0;

        return {
            f, Z_in, Z_in_mag: CMath.abs(Z_in), phi_deg: CMath.argDeg(Z_in),
            Z11, Z22, H_mag, eta_pct, Q: 0, R_eff: Z_in[0]
        };
    };

    // 3) Analytical SRF anchor for the logarithmic sweep
    const C_par_pri_F = isTwoPort
        ? Math.max(0, (C_pp + cInter.C11) - (2 / n) * cInter.C12 + (C_ss + cInter.C22) / (n * n))
        : C_pp;
    const L_p_eff = L_m_H + L_lkp_H;
    const C_srf_est = Math.max(0.05e-12, C_par_pri_F > 0.05e-12 ? C_par_pri_F : (C_pp + C_ss + 0.1 * C_ps));
    const f_srf_est = 1 / (2 * Math.PI * Math.sqrt(Math.max(1e-12, L_p_eff) * C_srf_est));

    const f_min = Math.max(1e3, Math.min(0.1 * f_sw, 0.02 * f_srf_est));
    const f_max = Math.min(3e9, Math.max(5.0 * f_sw, 2.6 * f_srf_est));
    const nPts = 130;
    const logMin = Math.log10(f_min);
    const logMax = Math.log10(Math.max(f_min * 10, f_max));

    const sweep = [];
    for (let i = 0; i < nPts; i++) {
        sweep.push(evalPoint(Math.pow(10, logMin + (logMax - logMin) * (i / (nPts - 1)))));
    }
    const op = evalPoint(f_sw);

    // 4) Open-circuit f_SRF: first inductive -> capacitive zero crossing
    const findFirstSrf = (imGetter) => {
        for (let i = 1; i < sweep.length; i++) {
            const y0 = imGetter(sweep[i - 1]);
            const y1 = imGetter(sweep[i]);
            if (y0 > 0 && y1 <= 0) {
                const frac = y0 / Math.max(1e-30, y0 - y1);
                return sweep[i - 1].f * Math.pow(sweep[i].f / sweep[i - 1].f, frac);
            }
        }
        return f_srf_est;
    };

    const f_SRF_pri_Hz = findFirstSrf((pt) => pt.Z11[1]);
    const f_SRF_sec_Hz = isTwoPort ? findFirstSrf((pt) => pt.Z22[1]) : 0;
    const f_SRF_Hz = (isTwoPort && f_SRF_sec_Hz > 0) ? Math.min(f_SRF_pri_Hz, f_SRF_sec_Hz) : f_SRF_pri_Hz;

    // 5) MIF, MEEF, f_Hmax (2-port) or Q_max (1-port)
    let MIF_Hz = 0, Z_mif_ohm = 0, MEEF_Hz = 0, eta_meef_pct = 0;
    let f_Hmax_Hz = 0, H_max = 0, Q_max = 0, f_Qmax_Hz = 0;

    sweep.forEach((pt) => {
        if (isTwoPort) {
            if (pt.f <= f_SRF_pri_Hz * 1.15 && pt.Z_in_mag > Z_mif_ohm) { Z_mif_ohm = pt.Z_in_mag; MIF_Hz = pt.f; }
            if (pt.f <= f_SRF_pri_Hz && pt.eta_pct > eta_meef_pct) { eta_meef_pct = pt.eta_pct; MEEF_Hz = pt.f; }
            if (pt.f <= f_SRF_pri_Hz * 1.5 && pt.H_mag > H_max) { H_max = pt.H_mag; f_Hmax_Hz = pt.f; }
        } else if (pt.f < f_SRF_pri_Hz && pt.Q > Q_max) {
            Q_max = pt.Q; f_Qmax_Hz = pt.f;
        }
    });

    // 6) "Figure of Trouble" L_lk * C_ps (ns^2) & leakage resonance
    const LlkCps_ns2 = isTwoPort ? (L_lk_tot_H * C_ps * 1e18) : 0;
    const f_lk_Hz = (isTwoPort && LlkCps_ns2 > 0) ? (1 / (2 * Math.PI * Math.sqrt(L_lk_tot_H * C_ps))) : 0;

    // 7) Resonant parasitic detuning (Kotte 2013 Eq. 4-7 / Hariya 2016 Eq. 4)
    const L_tank_H = isTwoPort ? Math.max(1e-11, L_lk_tot_H) : L_m_H;
    const C_r0_F = 1 / (Math.pow(2 * Math.PI * f_sw, 2) * L_tank_H);
    const C_par_eff_F = isTwoPort ? C_par_pri_F : C_pp;
    const f_r_shifted_Hz = f_sw / Math.sqrt(1 + C_par_eff_F / Math.max(1e-18, C_r0_F));
    const delta_fr_pct = ((f_r_shifted_Hz - f_sw) / f_sw) * 100;
    const delta_t_ns = (0.5 / f_r_shifted_Hz - 0.5 / f_sw) * 1e9;

    return {
        isTwoPort, R_L,
        C_pp_pF, C_ss_pF, C_ps_pF,
        C_par_pri_pF: C_par_eff_F * 1e12,
        C_r0_pF: C_r0_F * 1e12,
        f_SRF_pri_Hz, f_SRF_sec_Hz, f_SRF_Hz,
        f_ratio_srf: f_sw / Math.max(1, f_SRF_Hz),
        LlkCps_ns2, f_lk_Hz,
        MIF_Hz, Z_mif_ohm, MEEF_Hz, eta_meef_pct,
        f_Hmax_Hz, H_max, Q_max, f_Qmax_Hz,
        delta_fr_pct, delta_t_ns,
        op, sweep
    };
}

function solveAutoTrafoTurns({ topo, vinMin, vinNom, vout, D_max, f_Hz, B_target_T, Ae_m2, pcbLayers }) {
    const isHalfBridgeLike = (topo === 'half_bridge' || topo === 'llc_hb');
    const isResonantLLC = (topo === 'llc_fb' || topo === 'llc_hb');
    const isDAB = (topo === 'dab');
    const isPwmBridge = (topo === 'full_bridge' || topo === 'half_bridge');
    const isBipolar = (isPwmBridge || isResonantLLC || isDAB);

    const Vd_drop = (topo === 'flyback') ? 0.5 : (isDAB ? 0.0 : 0.4);
    const v_pri_nom = isHalfBridgeLike ? (vinNom / 2) : vinNom;
    const v_pri_min = isHalfBridgeLike ? (vinMin / 2) : vinMin;
    const D_bridge_eff = Math.min(0.98, D_max <= 0.50 ? (2 * D_max) : D_max);

    let n_max_reg = null;
    let n_target = 1.0;
    if (topo === 'flyback') {
        n_max_reg = (vinMin * D_max) / ((vout + Vd_drop) * Math.max(0.05, 1 - D_max));
        n_target = n_max_reg;
    } else if (topo === 'forward') {
        n_max_reg = (vinMin * D_max) / (vout + Vd_drop);
        n_target = n_max_reg;
    } else if (isPwmBridge) {
        n_max_reg = (v_pri_min * D_bridge_eff) / (vout + Vd_drop);
        n_target = n_max_reg;
    } else if (isResonantLLC) {
        n_target = v_pri_nom / (vout + Vd_drop);
    } else if (isDAB) {
        n_target = v_pri_nom / Math.max(vout, 0.1);
    }
    n_target = Math.max(0.15, n_target);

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

    let N1, N2;
    if (n_max_reg !== null) {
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
        N2 = Math.max(1, Math.round(N1_raw / n_target));
        N1 = Math.max(N1_raw, Math.round(N2 * n_target));
    }

    return { N1, N2, turnsRatio: N1 / N2, n_max_reg };
}

window.hesapla = function (scrollToAlert = false) {
    const diel = getSelectedDielectric();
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
            diel, P_diel_W: 0,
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
        window.lastPlanarState = lastPlanarState;

        updatePlanarUI(scrollToAlert);
        return;
    }

    // ============================================================
    // A2) CORELESS PCB TRANSFORMER MODE (Spiral & VHF Toroid)
    // ============================================================
    if (compMode === 'coreless_transformer') {
        const corelessStyle = document.getElementById('corelessGeomStyle')?.value || 'spiral';
        const d_out_mm = parseFloat(document.getElementById('airDout').value) || (corelessStyle === 'toroid' ? 18.0 : 20.0);
        const f_Hz = f_khz * 1000;
        const delta_m = Math.sqrt(rho_cu / (Math.PI * f_Hz * MU0));
        let totalPcbThick_mm = pcbLayers * (t_cu_um / 1000) + (pcbLayers - 1) * h_ins_mm + 0.10;

        const isHalfBridgeLike = (topo === 'half_bridge' || topo === 'llc_hb');
        const isResonantLLC = (topo === 'llc_fb' || topo === 'llc_hb');
        const isDAB = (topo === 'dab');
        const isPwmBridge = (topo === 'full_bridge' || topo === 'half_bridge');
        const Vd_drop = (topo === 'flyback') ? 0.5 : (isDAB ? 0.0 : 0.4);
        const v_pri_nom = isHalfBridgeLike ? (vinNom / 2) : vinNom;
        const v_pri_min = isHalfBridgeLike ? (vinMin / 2) : vinMin;

        let N1 = Math.max(1, parseInt(document.getElementById('manual_N1').value) || 24);
        let N2 = Math.max(1, parseInt(document.getElementById('manual_N2').value) || 6);
        if (!isManual) {
            const nTarget = Math.max(0.25, v_pri_nom / Math.max(vout + Vd_drop, 0.5));
            N2 = corelessStyle === 'toroid' ? 10 : Math.max(2, Math.min(12, Math.round(12 / Math.max(1, nTarget / 2))));
            N1 = Math.max(2, Math.round(N2 * nTarget));
        }

        const W_in = parseFloat(document.getElementById('manual_W').value) || 0.34;
        let corelessRes, priPlan, secPlan, layersList, W_pri_mm, W_sec_mm, traceLenPri_mm, traceLenSec_mm;
        let m_eff_pri = 1.0, m_eff_sec = 1.0, d_in_safe = 4.0, interleavingCompare;

        if (corelessStyle === 'toroid') {
            corelessRes = calcVhfToroidCorelessTrafo(N1, N2, pcbLayers, d_out_mm, S_mm, h_ins_mm, t_cu_um, diel);
            totalPcbThick_mm = corelessRes.h_s;
            priPlan = { turnsList: [N1], branchTurns: [N1], connType: 'series', parallelBranches: 1, seriesPerBranch: 1 };
            secPlan = { turnsList: [N2], branchTurns: [N2], connType: 'series', parallelBranches: 1, seriesPerBranch: 1 };
            W_pri_mm = corelessRes.W_pri_mm;
            W_sec_mm = corelessRes.W_sec_mm;
            traceLenPri_mm = corelessRes.traceLenPri_mm;
            traceLenSec_mm = corelessRes.traceLenSec_mm;
            d_in_safe = Math.max(1.5, corelessRes.d_is);
            const rdcP_mO = ((rho_cu * (traceLenPri_mm * 1e-3)) / ((W_pri_mm * 1e-3) * t_cu_m)) * 1000;
            const rdcS_mO = ((rho_cu * (traceLenSec_mm * 1e-3)) / ((W_sec_mm * 1e-3) * t_cu_m)) * 1000;
            const priBotLayerNum = Math.max(3, pcbLayers - 1);
            layersList = [
                { layer: 'L1 (Top Cu)', physIdx: 0, role: planarT('planar_role_sec', 'Secondary (Sec)'), isPri: false, isParallelLayer: false, turns: N2, W: W_sec_mm, S: S_mm, len: traceLenSec_mm / 2, rdc: rdcS_mO / 2, via: 'Outer Toroid (Thru Vias)' },
                { layer: 'L2 (Inner)', physIdx: 1, role: planarT('planar_role_pri', 'Primary (Pri)'), isPri: true, isParallelLayer: false, turns: N1, W: W_pri_mm, S: S_mm, len: traceLenPri_mm / 2, rdc: rdcP_mO / 2, via: 'Inner Toroid (Buried Vias)' },
                { layer: `L${priBotLayerNum} (Inner)`, physIdx: priBotLayerNum - 1, role: planarT('planar_role_pri', 'Primary (Pri)'), isPri: true, isParallelLayer: false, turns: N1, W: W_pri_mm, S: S_mm, len: traceLenPri_mm / 2, rdc: rdcP_mO / 2, via: 'Inner Toroid Return (Buried)' },
                { layer: `L${pcbLayers} (Bot Cu)`, physIdx: pcbLayers - 1, role: planarT('planar_role_sec', 'Secondary (Sec)'), isPri: false, isParallelLayer: false, turns: N2, W: W_sec_mm, S: S_mm, len: traceLenSec_mm / 2, rdc: rdcS_mO / 2, via: 'Outer Toroid Return (Thru)' }
            ];
        } else {
            corelessRes = calcMultilayerCorelessTrafo(
                N1, N2, pcbLayers, interleaving, secConnMode,
                d_out_mm, W_in, isManual, S_mm, spiralShape, h_ins_mm, t_cu_um, diel
            );
            priPlan = corelessRes.plan.priPlan;
            secPlan = corelessRes.plan.secPlan;
            W_pri_mm = corelessRes.W_pri_mm;
            W_sec_mm = corelessRes.W_sec_mm;
            traceLenPri_mm = corelessRes.traceLenPri_mm;
            traceLenSec_mm = corelessRes.traceLenSec_mm;
            m_eff_pri = corelessRes.m_eff_pri;
            m_eff_sec = corelessRes.m_eff_sec;
            d_in_safe = Math.max(1.5, corelessRes.valid ? corelessRes.d_in_mm : 3.0);

            let pIdx = 0, sIdx = 0;
            layersList = corelessRes.roles.map((r, idx) => {
                const isPri = (r === 'P');
                const seqIdx = isPri ? pIdx++ : sIdx++;
                const planRef = isPri ? priPlan : secPlan;
                const item = corelessRes.layerItems?.[idx];
                const turns = planRef.turnsList[seqIdx] || 1;
                const W = isPri ? W_pri_mm : W_sec_mm;
                const len = item?.sp?.length_mm || 0;
                const rdc = ((rho_cu * (len * 1e-3)) / ((W * 1e-3) * t_cu_m)) * 1000;
                const lName = idx === 0 ? 'L1 (Top Cu)' : (idx === pcbLayers - 1 ? `L${idx + 1} (Bot Cu)` : `L${idx + 1} (Inner)`);
                return {
                    layer: lName,
                    role: isPri ? planarT('planar_role_pri', 'Primary (Pri)') : planarT('planar_role_sec', 'Secondary (Sec)'),
                    isPri,
                    isParallelLayer: planRef.parallelBranches > 1,
                    turns, W, S: S_mm, len, rdc,
                    via: formatWindingConnectionVia(isPri, planRef, seqIdx)
                };
            });
        }

        const priParallelFactor = priPlan.parallelBranches;
        const secParallelFactor = secPlan.parallelBranches;
        const R_dc_pri = corelessRes.valid ? ((rho_cu * (traceLenPri_mm * 1e-3)) / ((W_pri_mm * 1e-3) * t_cu_m)) / priParallelFactor : 0;
        const R_dc_sec = corelessRes.valid ? ((rho_cu * (traceLenSec_mm * 1e-3)) / ((W_sec_mm * 1e-3) * t_cu_m)) / secParallelFactor : 0;

        const calcHFRes = (R_dc, len_mm, W_mm, parF, mEff) => {
            if (!corelessRes.valid || R_dc <= 0) return { R_ac: 0, Fr: 1 };
            const R_skin = ((rho_cu * (len_mm * 1e-3)) / ((W_mm * 1e-3) * delta_m * (1 - Math.exp(-t_cu_m / delta_m)))) / parF;
            const Fr_d = calcPlanarDowellFr(t_cu_m, delta_m, W_mm / (W_mm + S_mm), mEff);
            const R_ac = Math.max(R_skin, R_dc * Fr_d);
            return { R_ac, Fr: R_ac / R_dc };
        };

        const { R_ac: R_ac_pri, Fr: Fr_pri } = calcHFRes(R_dc_pri, traceLenPri_mm, W_pri_mm, priParallelFactor, m_eff_pri);
        const { R_ac: R_ac_sec, Fr: Fr_sec } = calcHFRes(R_dc_sec, traceLenSec_mm, W_sec_mm, secParallelFactor, m_eff_sec);

        const turnsRatio = N1 / Math.max(1, N2);
        const n_eff = corelessRes.n_eff || turnsRatio;
        const Lm_H_now = Math.max(1e-10, corelessRes.Lm_uH * 1e-6);

        let I_pri_rms, I_sec_rms;
        if (topo === 'flyback') {
            const I_in_max = Pin / Math.max(vinMin, 0.5);
            const I_avg_on = I_in_max / Math.max(D_max, 0.05);
            const dI_ccm = (vinMin * D_max) / (f_Hz * Lm_H_now);
            if (dI_ccm <= 2 * I_avg_on) {
                I_pri_rms = Math.sqrt(D_max * (I_avg_on * I_avg_on + (dI_ccm * dI_ccm) / 12));
                const I_sec_on = iout / Math.max(0.05, 1 - D_max);
                const dI_sec = n_eff * dI_ccm;
                I_sec_rms = Math.sqrt(Math.max(0.05, 1 - D_max) * (I_sec_on * I_sec_on + (dI_sec * dI_sec) / 12));
            } else {
                const I_pk = Math.sqrt((2 * Pin) / (f_Hz * Lm_H_now));
                const d1 = Math.min(0.95, (Lm_H_now * I_pk * f_Hz) / Math.max(vinMin, 0.5));
                const d2 = Math.min(Math.max(0.02, 1 - d1), (Lm_H_now * I_pk * f_Hz) / Math.max(0.5, n_eff * (vout + Vd_drop)));
                I_pri_rms = I_pk * Math.sqrt(d1 / 3);
                I_sec_rms = (n_eff * I_pk) * Math.sqrt(d2 / 3);
            }
        } else if (isResonantLLC) {
            const kSin = Math.PI / (2 * Math.SQRT2);
            const Imag_pk = (v_pri_nom * 0.5) / (2 * f_Hz * Lm_H_now);
            I_sec_rms = iout * kSin;
            const I_pri_load = (iout / Math.max(n_eff, 0.15)) * kSin;
            I_pri_rms = Math.sqrt(I_pri_load * I_pri_load + (Imag_pk * Imag_pk) / 3);
        } else {
            const D_bridge_eff = Math.min(0.98, D_max <= 0.50 ? (2 * D_max) : D_max);
            I_sec_rms = iout * Math.sqrt(D_bridge_eff);
            const Imag_rms = ((v_pri_nom * 0.25) / (f_Hz * Lm_H_now)) / Math.sqrt(3);
            const I_pri_ref = I_sec_rms / Math.max(n_eff, 0.15);
            I_pri_rms = Math.sqrt(I_pri_ref * I_pri_ref + Imag_rms * Imag_rms);
        }

        const P_cu_pri_W = I_pri_rms * I_pri_rms * R_ac_pri;
        const P_cu_sec_W = I_sec_rms * I_sec_rms * R_ac_sec;
        const P_cu_W = P_cu_pri_W + P_cu_sec_W;

        const C_ww_coreless_F = corelessRes.C_ww_pF * 1e-12;
        const cInter = (corelessStyle === 'toroid')
            ? (() => {
                const c3 = C_ww_coreless_F / 3;
                const c12 = (topo === 'flyback' ? -1 : 1) * c3;
                return { C11: c3, C22: c3, C12: c12, C_par_pri: Math.max(0, c3 - (2 / n_eff) * c12 + c3 / (n_eff * n_eff)) };
            })()
            : calcInterwindingCapMatrix(
                corelessRes.roles, priPlan, N1, secPlan, N2,
                C_ww_coreless_F / Math.max(1, corelessRes.p_int || 1),
                topo === 'flyback', n_eff
            );
        const P_diel_W = 2 * Math.PI * f_Hz * cInter.C_par_pri * v_pri_nom * v_pri_nom * diel.tanD;

        // Kotte 2010 Eq. (18): magnetic loop radiated power (nW)
        const a_m = (d_out_mm / 2) * 1e-3;
        const I_rad = Math.max(I_pri_rms, I_sec_rms);
        const P_rad_nW = 320 * Math.pow(Math.PI, 6) * I_rad * I_rad * Math.pow((a_m * f_Hz) / 3e8, 4) * 1e9;

        const A_cu_pri_mm2 = Math.max(1e-4, W_pri_mm * (t_cu_um / 1000) * priParallelFactor);
        const A_cu_sec_mm2 = Math.max(1e-4, W_sec_mm * (t_cu_um / 1000) * secParallelFactor);
        const J_pri_A_mm2 = I_pri_rms / A_cu_pri_mm2;
        const J_sec_A_mm2 = I_sec_rms / A_cu_sec_mm2;

        const A_surf_cm2 = Math.max(2.0, 2.0 * Math.pow(d_out_mm / 10, 2));
        const Rth_est_C_W = 1 / (0.0014 * A_surf_cm2);
        const deltaT_est_C = (P_cu_W + P_diel_W) * Rth_est_C_W;

        if (corelessStyle === 'spiral') {
            const evalStack = (modeKey) => {
                const rM = calcMultilayerCorelessTrafo(
                    N1, N2, pcbLayers, modeKey, secConnMode,
                    d_out_mm, W_in, isManual, S_mm, spiralShape, h_ins_mm, t_cu_um, diel
                );
                if (!rM.valid) return { llk_nH: 0, pcu_W: 0, cww_pF: 0 };
                const rdp = ((rho_cu * (rM.traceLenPri_mm * 1e-3)) / ((rM.W_pri_mm * 1e-3) * t_cu_m)) / rM.plan.priPlan.parallelBranches;
                const rds = ((rho_cu * (rM.traceLenSec_mm * 1e-3)) / ((rM.W_sec_mm * 1e-3) * t_cu_m)) / rM.plan.secPlan.parallelBranches;
                const racP = calcHFRes(rdp, rM.traceLenPri_mm, rM.W_pri_mm, rM.plan.priPlan.parallelBranches, rM.m_eff_pri).R_ac;
                const racS = calcHFRes(rds, rM.traceLenSec_mm, rM.W_sec_mm, rM.plan.secPlan.parallelBranches, rM.m_eff_sec).R_ac;
                return {
                    llk_nH: rM.L_lk_uH * 1000,
                    pcu_W: I_pri_rms * I_pri_rms * racP + I_sec_rms * I_sec_rms * racS,
                    cww_pF: rM.C_ww_pF
                };
            };
            interleavingCompare = {
                non_interleaved: evalStack('non_interleaved'),
                sandwich: evalStack('sandwich'),
                interleaved: evalStack('interleaved')
            };
        } else {
            const mObj = { llk_nH: corelessRes.L_lk_uH * 1000, pcu_W: P_cu_W, cww_pF: corelessRes.C_ww_pF };
            interleavingCompare = { non_interleaved: mObj, sandwich: mObj, interleaved: mObj };
        }

        const maxTurnsPerLayerFit = Math.max(1, Math.floor((d_out_mm / 2 - 0.8) / (W_pri_mm + S_mm)));
        const maxTurnsFit = maxTurnsPerLayerFit * priPlan.seriesPerBranch;

        lastPlanarState = {
            mode: 'coreless_transformer',
            corelessStyle,
            topo,
            diel,
            vinMin, vinMax, D_max, vinNom, vout, iout, Pout,
            spiralShape: corelessStyle === 'toroid' ? 'circular' : spiralShape,
            interleaving,
            secConnMode,
            T_c, rho_cu, m_eff_pri, m_eff_sec,
            totalPcbThick_mm,
            d_out_mm,
            d_in_mm: corelessStyle === 'toroid' ? corelessRes.d_is : corelessRes.d_in_mm,
            Dx_cut: d_in_safe,
            Dy_cut: d_in_safe,
            N1, N2, turnsRatio, n_eff,
            pcbLayers, priLayers: priPlan.turnsList.length, secLayers: secPlan.turnsList.length,
            turnsPerPriLayer: Math.max(...priPlan.turnsList),
            turnsPerSecLayer: Math.max(...secPlan.turnsList),
            priPlan, secPlan,
            priParallelFactor, secParallelFactor,
            priConnType: priPlan.connType, secConnType: secPlan.connType,
            W_pri_mm, W_sec_mm, S_mm, clearance_mm: 0.0, t_cu_um, h_ins_mm,
            L_uH: corelessRes.Lm_uH,
            Lp_uH: corelessRes.Lp_uH,
            Ls_uH: corelessRes.Ls_uH,
            M_uH: corelessRes.M_uH,
            k_coupling: corelessRes.k,
            L_lkp_uH: corelessRes.L_lkp_uH,
            L_lks_uH: corelessRes.L_lks_uH,
            L_lk_uH: corelessRes.L_lk_uH,
            C_ww_pF: corelessRes.C_ww_pF,
            cInter,
            hollowFactor: corelessRes.hollowFactor,
            rho_fill: corelessRes.rho,
            traceLenPri_mm, traceLenSec_mm,
            R_dc_mOhm: (R_dc_pri + R_dc_sec * n_eff * n_eff) * 1000,
            R_dc_pri_mOhm: R_dc_pri * 1000, R_dc_sec_mOhm: R_dc_sec * 1000,
            R_ac_mOhm: R_ac_pri * 1000, R_ac_sec_mOhm: R_ac_sec * 1000,
            Fr: Fr_pri, Fr_sec, f_Hz, delta_um: delta_m * 1e6,
            B_pk_mT: 0, deltaB_mT: 0,
            P_fe_W: 0, P_cu_W, P_cu_pri_W, P_cu_sec_W, P_diel_W, P_rad_nW,
            I_pri_rms, I_sec_rms, Iin_avg,
            J_pri_A_mm2, J_sec_A_mm2, Rth_est_C_W, deltaT_est_C,
            VeOpt_mm3: 0, VeCore_mm3: 0,
            Wmax_uWs: Math.max(1, Math.round(0.5 * corelessRes.Lp_uH * Math.pow(I_pri_rms * 1.4, 2))),
            maxTurnsFit,
            windowExceeded: !corelessRes.valid,
            toroidLayerError: corelessStyle === 'toroid' && !corelessRes.validLayers,
            toroidGeom: corelessStyle === 'toroid' ? corelessRes : null,
            interleavingCompare,
            core: {
                name: corelessStyle === 'toroid' ? "VHF PCB Toroid" : "Coreless PCB Trafo",
                family: "CustomAir",
                A: d_out_mm, C: d_out_mm,
                Dx: d_in_safe, Dy: d_in_safe, E: d_out_mm,
                B_set: totalPcbThick_mm, F_win: Math.max(totalPcbThick_mm * 1.5, 4.0), Ve: 0,
                centerShape: (corelessStyle === 'toroid' || spiralShape === 'circular') ? 'round' : 'rect'
            },
            layersList
        };
        window.lastPlanarState = lastPlanarState;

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
    const AL_ungapped_nH = (mat.type === 'NiZn')
        ? Math.min(core.AL, ((MU0 * mat.mu_r * Ae_m2) / Math.max(core.le * 1e-3, 1e-5)) * 1e9)
        : core.AL;
    const alFromGap = (lgMm) => {
        if (!(lgMm > 0)) return AL_ungapped_nH;
        const R_core = 1 / (AL_ungapped_nH * 1e-9);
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
            const solved = solveAutoTrafoTurns({
                topo, vinMin, vinNom, vout, D_max, f_Hz, B_target_T, Ae_m2, pcbLayers
            });
            N1 = solved.N1;
            N2 = solved.N2;
            turnsRatio = solved.turnsRatio;
            n_max_reg = solved.n_max_reg;
        }

        if (topo === 'flyback') {
            const L_fly_H = Math.pow(vinMin * D_max, 2) / (2 * Math.max(Pin, 0.1) * f_Hz);
            L_fly_req_uH = L_fly_H * 1e6;
            const R_core = 1 / (AL_ungapped_nH * 1e-9);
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
            const R_core = 1 / (AL_ungapped_nH * 1e-9);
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
    const { m_eff_pri, m_eff_sec, p_int, mmfCuSum, mmfInsSum } = computeStackupDowellMeff(roles, priPlan, N1, secPlan, N2, compMode);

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
        ? MU0 * N1 * N1 * (MLT_m / bw_m) * ((t_cu_m / 3) * mmfCuSum + (h_ins_mm * 1e-3) * mmfInsSum)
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
    const C_if_F = compMode === 'transformer'
        ? (EPS0 * diel.er * (overlapArea_m2 / (h_ins_mm * 1e-3)))
        : 0;
    const C_ww_pF = (C_if_F * p_int) * 1e12;
    const cInter = compMode === 'transformer'
        ? calcInterwindingCapMatrix(roles, priPlan, N1, secPlan, N2, C_if_F, topo === 'flyback', turnsRatio)
        : null;
    const P_diel_W = (compMode === 'transformer' && cInter)
        ? (2 * Math.PI * f_Hz * cInter.C_par_pri * v_pri_nom * v_pri_nom * diel.tanD)
        : 0;

    const Lm_H_now = (N1 * N1 * AL_eff_nH) * 1e-9;
    let I_pri_rms = 0, I_sec_rms = 0, I_pri_pk = 0, deltaI_L = 0;
    let flyD1 = D_max, flyD2 = 1 - D_max, flyDz = 0, flyDeltaI = 0;

    if (compMode !== 'transformer') {
        const D_ind = Math.min(0.92, Math.max(0.05, vout / Math.max(vinNom, vout + 0.5)));
        deltaI_L = (vout * (1 - D_ind)) / Math.max(Lm_H_now * f_Hz, 1e-9);
        I_pri_pk = iout + deltaI_L / 2;
        I_pri_rms = Math.sqrt(iout * iout + (deltaI_L * deltaI_L) / 12);
    } else if (topo === 'flyback') {
        const L_fly_eff = (gapMissing && L_fly_req_uH > 0) ? (L_fly_req_uH * 1e-6) : Math.max(Lm_H_now, 1e-9);
        const I_in_max = Pin / Math.max(vinMin, 0.5);
        const I_avg_on = I_in_max / Math.max(D_max, 0.05);
        const dI_ccm = (vinMin * D_max) / (f_Hz * L_fly_eff);
        if (dI_ccm <= 2 * I_avg_on) {
            // CCM / BCM
            flyDeltaI = dI_ccm;
            I_pri_pk = I_avg_on + dI_ccm / 2;
            I_pri_rms = Math.sqrt(D_max * (I_avg_on * I_avg_on + (dI_ccm * dI_ccm) / 12));
            const I_sec_on = iout / Math.max(0.05, 1 - D_max);
            const dI_sec = turnsRatio * dI_ccm;
            I_sec_rms = Math.sqrt(Math.max(0.05, 1 - D_max) * (I_sec_on * I_sec_on + (dI_sec * dI_sec) / 12));
        } else {
            // DCM
            I_pri_pk = Math.sqrt((2 * Pin) / (f_Hz * L_fly_eff));
            flyDeltaI = I_pri_pk;
            flyD1 = Math.min(0.95, (L_fly_eff * I_pri_pk * f_Hz) / Math.max(vinMin, 0.5));
            flyD2 = Math.min(Math.max(0.02, 1 - flyD1), (L_fly_eff * I_pri_pk * f_Hz) / Math.max(0.5, turnsRatio * (vout + Vd_drop)));
            flyDz = Math.max(0, 1 - flyD1 - flyD2);
            I_pri_rms = I_pri_pk * Math.sqrt(flyD1 / 3);
            I_sec_rms = (turnsRatio * I_pri_pk) * Math.sqrt(flyD2 / 3);
        }
        deltaI_L = flyDeltaI;
    } else if (topo === 'forward') {
        const D_fwd_nom = Math.min(D_max, (turnsRatio * (vout + Vd_drop)) / Math.max(vinNom, 1));
        I_sec_rms = iout * Math.sqrt(Math.max(D_fwd_nom, 0.05));
        const Imag = (vinNom * D_fwd_nom) / (f_Hz * Math.max(Lm_H_now, 1e-9));
        I_pri_pk = (iout / Math.max(turnsRatio, 0.15)) + Imag;
        I_pri_rms = Math.sqrt(Math.pow(iout / Math.max(turnsRatio, 0.15), 2) * Math.max(D_fwd_nom, 0.05) + (Imag * Imag) / 3);
    } else if (isResonantLLC) {
        const kSin = Math.PI / (2 * Math.SQRT2);
        const Imag_pk = (v_pri_nom * 0.5) / (2 * f_Hz * Math.max(Lm_H_now, 1e-9));
        I_sec_rms = iout * kSin;
        const I_pri_load = (iout / Math.max(turnsRatio, 0.15)) * kSin;
        I_pri_rms = Math.sqrt(I_pri_load * I_pri_load + (Imag_pk * Imag_pk) / 3);
        I_pri_pk = I_pri_rms * Math.SQRT2;
    } else if (isDAB) {
        const L_dab_max_H = ((turnsRatio * v_pri_min * vout) / (8 * f_Hz * Math.max(Pout, 1)));
        const L_ser_dab = Math.max(L_lk_H, L_dab_max_H * 0.68, 1e-9);
        const Pmax_nom = (turnsRatio * v_pri_nom * vout) / (8 * f_Hz * L_ser_dab);
        const d_dab = 0.5 * (1 - Math.sqrt(Math.max(0, 1 - Pout / Math.max(1e-6, Pmax_nom))));
        const I1_dab = (v_pri_nom + turnsRatio * vout * (2 * d_dab - 1)) / (4 * f_Hz * L_ser_dab);
        const I2_dab = (turnsRatio * vout + v_pri_nom * (2 * d_dab - 1)) / (4 * f_Hz * L_ser_dab);
        I_pri_rms = Math.sqrt(Math.max(1e-4, (I1_dab * I1_dab + I2_dab * I2_dab + (1 - 2 * d_dab) * I1_dab * I2_dab) / 3));
        I_sec_rms = I_pri_rms * turnsRatio;
        I_pri_pk = Math.max(Math.abs(I1_dab), Math.abs(I2_dab));
    } else {
        const D_nom_eff = Math.min(D_bridge_eff, Math.max(0.10, (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_nom, 1)));
        I_sec_rms = iout * Math.sqrt(D_nom_eff);
        const Imag_pk = (v_pri_nom * (D_nom_eff / 2)) / (2 * f_Hz * Math.max(Lm_H_now, 1e-9));
        const I_pri_reflected = I_sec_rms / Math.max(turnsRatio, 0.15);
        I_pri_rms = Math.sqrt(I_pri_reflected * I_pri_reflected + (Imag_pk * Imag_pk) / 3);
        I_pri_pk = (iout / Math.max(turnsRatio, 0.15)) + Imag_pk;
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
            const L_fly_eff = (gapMissing && L_fly_req_uH > 0) ? (L_fly_req_uH * 1e-6) : Math.max(Lm_H_now, 1e-9);
            volt_sec = vinMin * (flyD1 / f_Hz);
            deltaB_T = (L_fly_eff * flyDeltaI) / (N1 * Ae_m2);
            B_pk_T = (L_fly_eff * I_pri_pk) / (N1 * Ae_m2);
        }
    } else {
        const I_pk = iout + deltaI_L / 2;
        B_pk_T = (Lm_H_now * I_pk) / (N1 * Ae_m2);
        deltaB_T = (Lm_H_now * deltaI_L) / (N1 * Ae_m2);
    }

    let igseD1 = 0.5, igseD2 = 0.5, igseDz = 0;
    if (compMode !== 'transformer') {
        const D_i = Math.min(0.92, Math.max(0.05, vout / Math.max(vinNom, vout + 0.5)));
        igseD1 = D_i; igseD2 = 1 - D_i;
    } else if (topo === 'flyback') {
        igseD1 = flyD1; igseD2 = flyD2; igseDz = flyDz;
    } else if (topo === 'forward') {
        const D_i = Math.min(D_max, (turnsRatio * (vout + Vd_drop)) / Math.max(vinNom, 1));
        igseD1 = D_i;
        igseD2 = D_i <= 0.5 ? D_i : (1 - D_i);
        igseDz = Math.max(0, 1 - igseD1 - igseD2);
    } else if (isPwmBridge) {
        const D_i = Math.min(D_bridge_eff, Math.max(0.10, (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_nom, 1)));
        igseD1 = D_i / 2; igseD2 = D_i / 2; igseDz = Math.max(0, 1 - D_i);
    }
    const P_fe_W = calcPlanarIGSE(mat, f_Hz, Math.max(0.002, deltaB_T), igseD1, igseD2, igseDz, T_c, core.Ve).P_fe_W;
    const P_cu_W = (I_pri_rms * I_pri_rms * R_ac_pri) + (I_sec_rms * I_sec_rms * R_ac_sec);

    // (planar Ku ≈ 0.25, J_ref = 5 A/mm²)
    const Ku_planar = 0.25;
    const J_ref_A_m2 = 5.0e6;
    const Kf_topo = (topo === 'forward' || topo === 'flyback') ? 2.22 : 4.0;
    const P_apparent_W = Pout * (1 + 1 / eff);
    const Ap_req_mm4 = (P_apparent_W / (Kf_topo * Ku_planar * Math.max(B_target_T, 0.03) * J_ref_A_m2 * f_Hz)) * 1e12;
    const VeOpt_mm3 = Math.max(150, Math.round(4.8 * Math.pow(Math.max(Ap_req_mm4, 10), 0.78)));
    const L_energy_uH = (compMode === 'transformer' && topo === 'flyback' && gapMissing && L_fly_req_uH > 0) ? L_fly_req_uH : Lm_uH;
    const I_pk_energy = I_pri_pk > 0 ? I_pri_pk : (I_pri_rms * 1.4);
    const Wmax_uWs = Math.max(5, Math.round(0.5 * L_energy_uH * I_pk_energy * I_pk_energy));

    // RMS J (A/mm²) and ΔT (°C)
    const A_cu_pri_mm2 = Math.max(1e-4, W_pri_mm * (t_cu_um / 1000) * priParallelFactor);
    const A_cu_sec_mm2 = compMode === 'transformer' ? Math.max(1e-4, W_sec_mm * (t_cu_um / 1000) * secParallelFactor) : 0;
    const J_pri_A_mm2 = I_pri_rms / A_cu_pri_mm2;
    const J_sec_A_mm2 = compMode === 'transformer' ? (I_sec_rms / A_cu_sec_mm2) : 0;

    const Ve_cm3 = Math.max(0.3, (core.Ve || 1000) / 1000);
    const Rth_est_C_W = 48.0 * Math.pow(Ve_cm3, -0.54);
    const deltaT_est_C = (P_fe_W + P_cu_W + P_diel_W) * Rth_est_C_W;

    // Interleaving graphics and metrics
    const calcModeMetrics = (modeKey) => {
        const rSeq = buildRoleSequence(priLayers, secLayers, modeKey, compMode);
        const { m_eff_pri: mp, m_eff_sec: ms, p_int: pint, mmfCuSum: cuS, mmfInsSum: insS } = computeStackupDowellMeff(rSeq, priPlan, N1, secPlan, N2, compMode);
        const frP = calcPlanarDowellFr(t_cu_m, delta_m, eta_pri, mp);
        const frS = compMode === 'transformer' ? calcPlanarDowellFr(t_cu_m, delta_m, eta_sec, ms) : 1;
        const pcuM = (I_pri_rms * I_pri_rms * R_dc_pri * frP) + (I_sec_rms * I_sec_rms * R_dc_sec * frS);
        const llkM_nH = compMode === 'transformer'
            ? (MU0 * N1 * N1 * (MLT_m / bw_m) * ((t_cu_m / 3) * cuS + (h_ins_mm * 1e-3) * insS)) * 1e9
            : 0;
        const cwwM_pF = compMode === 'transformer'
            ? (EPS0 * diel.er * (overlapArea_m2 / (h_ins_mm * 1e-3)) * pint) * 1e12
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
        L_uH: Lm_uH, L_lk_uH, C_ww_pF, cInter, deltaI_L, AL_eff_nH, volt_sec, D_max, vinMin, vinNom, vinMax, vout, iout, Pout,
        traceLenPri_mm, traceLenSec_mm, rho_fill,
        R_dc_mOhm: (R_dc_pri + R_dc_sec * turnsRatio * turnsRatio) * 1000,
        R_dc_pri_mOhm: R_dc_pri * 1000, R_dc_sec_mOhm: R_dc_sec * 1000,
        R_ac_mOhm: R_ac_pri * 1000, R_ac_sec_mOhm: R_ac_sec * 1000,
        Fr: Fr_pri, Fr_sec, delta_um: delta_m * 1e6, f_Hz,
        B_pk_mT: B_pk_T * 1000, deltaB_mT: deltaB_T * 1000,
        P_fe_W, P_cu_W, I_pri_rms, I_sec_rms, I_pri_pk, Iin_avg,
        igseD1, igseD2, igseDz, D_nom_eff: isPwmBridge ? Math.min(D_bridge_eff, Math.max(0.10, (turnsRatio * (vout + Vd_drop)) / Math.max(v_pri_nom, 1))) : D_max,
        J_pri_A_mm2, J_sec_A_mm2, Rth_est_C_W, deltaT_est_C,
        VeOpt_mm3, VeCore_mm3: Math.round(core.Ve || 0), Wmax_uWs, maxTurnsFit,
        topoCheck, interleavingCompare,
        windowExceeded, widthExceeded, heightExceeded,
        saturated: B_pk_T > mat.Bsat * 0.92,
        layersList,
        diel, P_diel_W, P_cu_pri_W: I_pri_rms * I_pri_rms * R_ac_pri, P_cu_sec_W: I_sec_rms * I_sec_rms * R_ac_sec,
        freqMatWarning: (mat.fMax_kHz && f_khz > mat.fMax_kHz * 1.15)
    };
    window.lastPlanarState = lastPlanarState;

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

    const isTrafo = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
    const isIsoTrafo = (isTrafo && s.topo !== 'flyback');
    const isFlyback = (isTrafo && s.topo === 'flyback');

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
        if (dIlEl) dIlEl.innerText = (s.deltaI_L > 0 ? s.deltaI_L : (s.I_pri_rms || 1) * 0.4).toFixed(2);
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
    if (!s || s.corelessStyle === 'toroid') {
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
        const isCoreless = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
        const underCore = Boolean(!isCoreless && s.core && s.core.centerShape === 'round' && yApprox < (body.h / 2));

        return { padName, isSec, underCore };
    };

    const list = [];
    const pTrap = checkSide(false);
    if (pTrap) list.push(pTrap);
    if (s.mode === 'transformer' || s.mode === 'coreless_transformer') {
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

const fmtPdielSpan = (w) => (w > 0 && w < 0.001) ? `${(w * 1000).toFixed(2)} m` : (w || 0).toFixed(3);

function updatePlanarUI(scrollToAlert = false) {
    const s = lastPlanarState;
    const pdielEl = document.getElementById('pdielOut');
    if (!s) return;
    s.hf = calcPlanarHfNetwork(s);
    s.opt = calcPlanarTankAndOpt(s);

    if (!cachedVeOptEl) cachedVeOptEl = document.getElementById('VeOpt') || document.getElementById('VeOpt_planar');
    if (!cachedNOutEl) cachedNOutEl = document.getElementById('nOutput') || document.getElementById('nOutput_planar');
    const veEl = cachedVeOptEl;
    const veCoreEl = document.getElementById('VeCoreOut');
    const nEl = cachedNOutEl;
    const topoGainEl = document.getElementById('topoGainCheckOut');
    const jOutEl = document.getElementById('currentDensityOut');
    const dtOutEl = document.getElementById('tempRiseOut');

    if (pdielEl) pdielEl.innerText = fmtPdielSpan(s.P_diel_W);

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
        const subExtraEl = document.getElementById('sub_extra_metric');
        if (subExtraEl) subExtraEl.innerHTML = `δ (Skin): <span id="skinDepthOut">${s.delta_um.toFixed(1)}</span> µm`;
    } else if (s.mode === 'coreless_transformer') {
        const llkNhText = ` (${(s.L_lk_uH * 1000).toFixed(1)} nH)`;
        document.getElementById('lbl_kpi_L').innerText = planarT('planar_kpi_Lm', 'Magnetizing Ind. (Lm)');
        document.getElementById('lOutput').innerText = s.L_uH < 1 ? s.L_uH.toFixed(3) : s.L_uH.toFixed(2);
        document.getElementById('sub_L_models').innerHTML =
            `Lp:${s.Lp_uH.toFixed(2)} / Ls:${s.Ls_uH.toFixed(2)} µH · k:${(s.k_coupling * 100).toFixed(0)}% · L_lk:<span id="llkOutput">${s.L_lk_uH.toFixed(3)}</span> µH${llkNhText}`;
        const secParBadge = s.secParallelFactor > 1 ? ` · ${s.secParallelFactor}P` : '';
        document.getElementById('turnsSummary').innerText = `N1:${s.N1} / N2:${s.N2} (${s.pcbLayers}L${secParBadge})`;
        if (nEl) nEl.innerText = (s.n_eff || s.turnsRatio).toFixed(2);
        if (topoGainEl) {
            topoGainEl.style.color = '#4fc3f7';
            topoGainEl.innerText = `N1/N2: ${s.turnsRatio.toFixed(2)} · Rin/Rout: ${(s.hollowFactor || 0).toFixed(2)}`;
        }
        document.getElementById('traceWidthOut').innerText = `P:${s.W_pri_mm.toFixed(2)} / S:${s.W_sec_mm.toFixed(2)}`;
        document.getElementById('traceLenOut').innerText = `P:${s.traceLenPri_mm.toFixed(0)} / S:${s.traceLenSec_mm.toFixed(0)}`;
        document.getElementById('fillRatioOut').innerText = (s.rho_fill * 100).toFixed(1);
        if (jOutEl) jOutEl.innerText = `${planarT('planar_j_lbl', 'J (RMS)')}: P ${s.J_pri_A_mm2.toFixed(1)} / S ${s.J_sec_A_mm2.toFixed(1)} A/mm²`;
        document.getElementById('racOutput').innerText = s.R_ac_mOhm.toFixed(1);
        document.getElementById('rdcOutput').innerText = `${s.R_dc_pri_mOhm.toFixed(1)} / ${s.R_dc_sec_mOhm.toFixed(1)}`;
        document.getElementById('frOutput').innerText = s.Fr.toFixed(2);
        document.getElementById('bmaxOutput').innerText = `Air (k=${(s.k_coupling * 100).toFixed(0)}%)`;
        if (veCoreEl) veCoreEl.innerText = "0";
        if (veEl) veEl.innerText = "0";
        document.getElementById('ptotLossOut').innerText = (s.P_cu_W + s.P_diel_W).toFixed(2);
        document.getElementById('pfeOut').innerText = "0";
        document.getElementById('pcuOut').innerText = s.P_cu_W.toFixed(2);
        if (pdielEl) pdielEl.innerText = fmtPdielSpan(s.P_diel_W);
        if (dtOutEl) {
            const dtVal = s.deltaT_est_C || 0;
            dtOutEl.style.color = dtVal > 45 ? '#ef5350' : (dtVal > 30 ? '#ffb74d' : '#81c784');
            dtOutEl.innerText = `${planarT('planar_dt_lbl', 'ΔT (est.)')}: +${dtVal.toFixed(1)} °C (${s.diel?.name || 'FR-4'})`;
        }
        document.getElementById('footprintAreaOut').innerText = `${s.d_out_mm.toFixed(1)}×${s.d_out_mm.toFixed(1)}`;
        document.getElementById('totalHeightOut').innerText = (s.totalPcbThick_mm || 1.6).toFixed(2);
        document.getElementById('lbl_kpi_extra').innerText = planarT('planar_kpi_cww', 'Winding Capacitance (C_ww)');
        document.getElementById('extraMetricOut').innerText = `${s.C_ww_pF.toFixed(1)} pF`;
        const subExtra = document.getElementById('sub_extra_metric');
        const pRadStr = s.P_rad_nW < 1000 ? `${s.P_rad_nW.toFixed(2)} nW` : `${(s.P_rad_nW / 1000).toFixed(2)} µW`;
        if (subExtra) subExtra.innerHTML = `δ: <span id="skinDepthOut">${s.delta_um.toFixed(1)}</span> µm | P_rad: ${pRadStr}`;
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

        document.getElementById('ptotLossOut').innerText = (s.P_fe_W + s.P_cu_W + (s.P_diel_W || 0)).toFixed(2);
        if (pdielEl) pdielEl.innerText = fmtPdielSpan(s.P_diel_W);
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
        const subExtraEl = document.getElementById('sub_extra_metric');
        if (subExtraEl) subExtraEl.innerHTML = `δ (Skin): <span id="skinDepthOut">${s.delta_um.toFixed(1)}</span> µm`;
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
        const isCorelessMode = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
        if (!isCorelessMode && s.gapMissing) {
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
        const isTrafoLike = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
        racTitleEl.innerText = isTrafoLike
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
    } else if (s.mode === 'coreless_transformer') {
        if (s.toroidLayerError) {
            alertDiv.innerHTML = `<div class="planar-badge-err"><b>⚠</b> ${planarT('planar_alert_toroid_layers', 'VHF PCB Toroid requires at least 4 PCB layers.')}</div>`;
        } else if (s.windowExceeded) {
            if (s.corelessStyle === 'toroid' && s.toroidGeom?.radial) {
                const r = s.toroidGeom.radial;
                const minClr = Math.min(r.rOp - r.rIp, r.gateClear_mm);
                alertDiv.innerHTML = `<div class="planar-badge-err"><b>⚠</b> ${planarT('planar_toroid_drc_err', '')
                    .replace('{d}', s.d_out_mm.toFixed(1))
                    .replace('{n1}', s.N1)
                    .replace('{n2}', s.N2)
                    .replace('{minc}', minClr.toFixed(2))
                    .replace('{cnt}', !r.radialOk ? 'radial < 1.2mm' : 'gate < S')}</div>`;
            } else {
                alertDiv.innerHTML = `<div class="planar-badge-err"><b>${planarT('planar_alert_geom_title', 'Geometry error:')}</b> ${planarT('planar_alert_geom', 'The selected turns ({n}) and trace width ({w} mm) do not fit the outer diameter ({d} mm). Reduce the trace width or enlarge the outer size.').replace('{n}', s.N1).replace('{w}', s.W_pri_mm.toFixed(2)).replace('{d}', s.d_out_mm)}</div>`;
            }
        } else {
            const pRadStr = s.P_rad_nW < 1000 ? `${s.P_rad_nW.toFixed(2)} nW` : `${(s.P_rad_nW / 1000).toFixed(2)} µW`;
            const styleTxt = s.corelessStyle === 'toroid' ? 'VHF PCB Toroid' : `Multilayer Spiral (${s.interleaving})`;
            alertDiv.innerHTML = `<div class="planar-badge-ok"><b>${planarT('planar_alert_coreless_ok_title', 'Coreless PCB Transformer verified ({style}):').replace('{style}', styleTxt)}</b> ${planarT('planar_alert_coreless_ok', '')
                .replace('{k}', (s.k_coupling * 100).toFixed(1))
                .replace('{lp}', s.Lp_uH.toFixed(2))
                .replace('{ls}', s.Ls_uH.toFixed(2))
                .replace('{llk}', s.L_lk_uH.toFixed(3))
                .replace('{hf}', (s.hollowFactor || 0).toFixed(2))
                .replace('{pdiel}', fmtPdielSpan(s.P_diel_W))
                .replace('{prad}', pRadStr)}</div>`;
            if (s.corelessStyle === 'toroid') {
                const priBotL = Math.max(3, (s.pcbLayers || 4) - 1);
                alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-warn mt-2"><b>⚠</b> ${planarT('planar_toroid_buried_via_note', '').replace('{n}', priBotL)}</div>`);
                const tLayout = buildToroidFootprintLayout(s);
                if (tLayout.drc && (tLayout.drc.shortCount > 0 || tLayout.drc.violationCount > 0)) {
                    alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-err mt-2"><b>⚠</b> ${planarT('planar_toroid_drc_err', '')
                        .replace('{d}', s.d_out_mm.toFixed(1))
                        .replace('{n1}', s.N1)
                        .replace('{n2}', s.N2)
                        .replace('{minc}', tLayout.drc.minClearance_mm.toFixed(2))
                        .replace('{cnt}', tLayout.drc.shortCount + tLayout.drc.violationCount)}</div>`);
                }
            }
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

    if (s.freqMatWarning && alertDiv) {
        alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-warn mt-2"><b>⚠</b> ${planarT('planar_alert_freq_mat_warn', '')
            .replace('{mat}', s.mat.name)
            .replace('{type}', s.mat.type)
            .replace('{fmax}', (s.mat.fMax_kHz / 1000).toFixed(1))
            .replace('{f}', (s.f_Hz / 1e6).toFixed(2))}</div>`);
    }

    if (s.hf && alertDiv && s.hf.f_ratio_srf >= 0.35) {
        const crit = s.hf.f_ratio_srf >= 0.95;
        const msg = planarT(crit ? 'planar_alert_srf_crit' : 'planar_alert_srf_warn', '')
            .replace('{fsw}', formatFreqShort(s.f_Hz))
            .replace('{fsrf}', formatFreqShort(s.hf.f_SRF_Hz))
            .replace('{ratio}', s.hf.f_ratio_srf.toFixed(2))
            .replace('{pct}', (s.hf.f_ratio_srf * 100).toFixed(0))
            .replace('{dfr}', s.hf.delta_fr_pct.toFixed(2));
        alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-${crit ? 'err' : 'warn'} mt-2"><b>⚠</b> ${msg}</div>`);
    }

    if (s.opt?.tank?.zvsAlert && alertDiv) {
        const z = s.opt.tank.zvsAlert;
        const zMsg = planarT('planar_alert_zvs_fail', '')
            .replace('{topo}', z.topo)
            .replace('{coss}', z.coss.toFixed(0))
            .replace('{td}', z.td.toFixed(0))
            .replace('{lm}', z.lm.toFixed(1))
            .replace('{lmax}', z.lmax.toFixed(1))
            .replace('{cmax}', z.cmax.toFixed(0));
        alertDiv.insertAdjacentHTML('beforeend', `<div class="planar-badge-warn mt-2"><b>⚠</b> ${zMsg}</div>`);
    }

    const isTrafoTbl = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
    const trapInfo = detectInnerTerminalTrap(s);
    if (alertDiv && trapInfo.trappedPads.length > 0) {
        const padsTxt = trapInfo.trappedPads.join(', ');
        const hintTxt = isTrafoTbl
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
        const effTurnsCol = isTrafoTbl ? `N1:${s.N1} / N2:${s.N2}` : `N:${s.N1}`;
        const effWCol = isTrafoTbl ? `${s.W_pri_mm.toFixed(2)} / ${s.W_sec_mm.toFixed(2)}` : s.W_pri_mm.toFixed(2);
        const effLenCol = isTrafoTbl
            ? `${s.traceLenPri_mm.toFixed(0)} / ${s.traceLenSec_mm.toFixed(0)}`
            : s.traceLenPri_mm.toFixed(0);
        const effRdcCol = isTrafoTbl
            ? `${s.R_dc_pri_mOhm.toFixed(2)} / ${s.R_dc_sec_mOhm.toFixed(2)}`
            : s.R_dc_pri_mOhm.toFixed(2);
        const priSummary = formatPlanSummaryTag(s.mode === 'air_spiral' ? 'Coil' : 'Pri', s.N1, s.priPlan);
        const secSummary = isTrafoTbl ? ` | ${formatPlanSummaryTag('Sec', s.N2, s.secPlan)}` : '';

        tableRowsHtml += `
        <tr style="background: rgba(0, 174, 239, 0.10); border-top: 2px solid #00AEEF; font-weight: 700;">
            <td class="text-info">${planarT('planar_tbl_eff_total', 'Effective Total')}</td>
            <td class="text-light">${isTrafoTbl ? planarT('planar_tbl_eff_roles', 'Effective Pri / Sec') : (s.mode === 'air_spiral' ? planarT('planar_air_role_coil', 'PCB Spiral Coil') : planarT('planar_role_pri', 'Primary (Pri)'))}</td>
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
    renderHfPanelUI(s);
    renderOptTankPanelUI(s);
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
            const lNum = (typeof l.physIdx === 'number' ? l.physIdx : idx) + 1;
            return `<option value="layer_${idx}">L${lNum}: ${shortRole} (${l.turns}T${parTag})</option>`;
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


function distPointToSeg2D(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const l2 = dx * dx + dy * dy;
    if (l2 <= 1e-12) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function validateToroidLayoutDRC(layout, minReqClear_mm) {
    let shortCount = 0;
    let violationCount = 0;
    let minClearance_mm = Infinity;

    const checkClr = (clr) => {
        if (clr < minClearance_mm) minClearance_mm = clr;
        if (clr <= 0.001) shortCount++;
        else if (clr < minReqClear_mm - 0.01) violationCount++;
    };

    // 1) Tum thru-hole delikler (terminal pedler + sekonder thru vialari) vs karsi sargi izleri ve pedleri
    const thruHoles = [
        ...layout.terminalPads,
        ...layout.internalVias.filter(v => v.kind !== 'toroid_buried')
    ];

    thruHoles.forEach(h => {
        const rH = h.size / 2;
        layout.layers.forEach(l => {
            if (l.isSec === h.isSec) return; // karsi sargiya bak
            l.segments.forEach(seg => {
                const hw = seg.width / 2;
                for (let i = 1; i < seg.pts.length; i++) {
                    const d = distPointToSeg2D(h.x, h.y, seg.pts[i - 1][0], seg.pts[i - 1][1], seg.pts[i][0], seg.pts[i][1]);
                    checkClr(d - rH - hw);
                }
            });
        });

        // Thru-hole vs kendi sargisinin karsi katmandaki farkli uc izi (orn. P1 pedi vs L3'teki P2 izi)
        if (h.mask) {
            layout.layers.forEach(l => {
                if (l.isSec !== h.isSec) return;
                (l.kicadPads || []).forEach(kp => {
                    if (kp.padName === h.name) return;
                    kp.segments.forEach(seg => {
                        const hw = seg.width / 2;
                        for (let i = 1; i < seg.pts.length; i++) {
                            const d = distPointToSeg2D(h.x, h.y, seg.pts[i - 1][0], seg.pts[i - 1][1], seg.pts[i][0], seg.pts[i][1]);
                            checkClr(d - rH - hw);
                        }
                    });
                });
            });
        }

        // Thru-hole vs karsi sargi ped/vialari
        [...layout.terminalPads, ...layout.internalVias].forEach(other => {
            if (other.isSec === h.isSec) return;
            const d = Math.hypot(h.x - other.x, h.y - other.y);
            checkClr(d - rH - other.size / 2);
        });
    });

    // 2) Gomulu primer vialari vs ayni ic katmanlardaki (varsa) karsi sargi via/pedleri
    const buriedVias = layout.internalVias.filter(v => v.kind === 'toroid_buried');
    buriedVias.forEach(bv => {
        thruHoles.forEach(h => {
            if (h.isSec === bv.isSec) return;
            const d = Math.hypot(bv.x - h.x, bv.y - h.y);
            checkClr(d - bv.size / 2 - h.size / 2);
        });
    });

    return {
        shortCount,
        violationCount,
        minClearance_mm: Number.isFinite(minClearance_mm) ? minClearance_mm : 0
    };
}

function buildToroidFootprintLayout(s) {
    const tg = s.toroidGeom;
    const rad = tg.radial || computeToroidRadialLayout(s.N1, s.N2, s.d_out_mm, s.S_mm);
    const totalPcbLayers = Math.max(4, s.pcbLayers || 4);
    const priBotPhys = totalPcbLayers - 2;
    const secBotPhys = totalPcbLayers - 1;
    const kiLayerOf = (physIdx) => physIdx === 0 ? 'F.Cu' : (physIdx === secBotPhys ? 'B.Cu' : `In${physIdx}.Cu`);

    const ptAt = (r, ang) => [r * Math.cos(ang), r * Math.sin(ang)];
    const archimedeanArm = (r1, a1, r2, a2, segs = 10) => {
        const pts = [];
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            pts.push(ptAt(r1 + (r2 - r1) * t, a1 + (a2 - a1) * t));
        }
        return pts;
    };

    const aBaseSec = -Math.PI / 2;
    const n2Count = Math.max(1, Math.round(s.N2));
    const stepSec = (2 * Math.PI) / n2Count;

    // Primer cikisi icin +pi/2 (+Y) yonune en yakin sekonder dis via boslugunun tam orta acisi
    let aBasePri = Math.PI / 2;
    if (n2Count >= 2) {
        let bestDiff = Infinity;
        for (let k = 0; k < n2Count; k++) {
            const cand = aBaseSec + (k + 0.5) * stepSec;
            const diff = Math.abs(Math.atan2(Math.sin(cand - Math.PI / 2), Math.cos(cand - Math.PI / 2)));
            if (diff < bestDiff) {
                bestDiff = diff;
                aBasePri = cand;
            }
        }
    }

    const terminalPads = [];
    const internalVias = [];
    const layers = [];

    const buildRingWinding = ({
        isSec, N, aBase, rInV, rOutV, viaD, viaDrill, wTrace,
        topListIdx, botListIdx, topPhys, botPhys, viaKind, viaKiLayers
    }) => {
        const count = Math.max(1, Math.round(N));
        const step = (2 * Math.PI) / count;
        const pPrefix = isSec ? 'S' : 'P';
        const nameA = `${pPrefix}1`;
        const nameB = `${pPrefix}2`;
        const midTurn = Math.max(1, Math.floor(count / 2));

        const termD = Math.max(1.4, Math.min(2.0, wTrace * 2.2));
        const termDrill = Math.max(0.65, termD * 0.46);
        const rExit = rad.rOs + termD / 2 + rad.isoClear + 0.45;
        const pGate = ptAt(rExit, aBase);
        const tVec = [-Math.sin(aBase), Math.cos(aBase)];
        const padHalfSpan = Math.max(1.85, termD / 2 + wTrace / 2 + rad.isoClear + 0.45);

        const padA = {
            name: nameA, label: nameA, isSec,
            x: pGate[0] + padHalfSpan * tVec[0], y: pGate[1] + padHalfSpan * tVec[1],
            tailY: pGate[1] + padHalfSpan * tVec[1],
            size: termD, drill: termDrill, mask: true
        };
        const padB = {
            name: nameB, label: nameB, isSec,
            x: pGate[0] - padHalfSpan * tVec[0], y: pGate[1] - padHalfSpan * tVec[1],
            tailY: pGate[1] - padHalfSpan * tVec[1],
            size: termD, drill: termDrill, mask: true
        };
        terminalPads.push(padA, padB);

        const topSegs = [];
        const topKicadPads = [];
        const botSegs = [];
        const botKicadPads = [];
        const inVias = [];
        const outVias = [];

        for (let i = 0; i < count; i++) {
            const ang = aBase + i * step;
            const netName = (i < midTurn) ? nameA : nameB;
            const pIn = ptAt(rInV, ang);
            const pOut = ptAt(rOutV, ang);

            const iv = {
                name: netName, label: '', isSec,
                x: pIn[0], y: pIn[1], size: viaD, drill: viaDrill,
                mask: false, kind: viaKind, kiLayers: viaKiLayers
            };
            inVias.push(iv);
            internalVias.push(iv);

            if (i > 0) {
                const ov = {
                    name: netName, label: '', isSec,
                    x: pOut[0], y: pOut[1], size: viaD, drill: viaDrill,
                    mask: false, kind: viaKind, kiLayers: viaKiLayers
                };
                outVias.push(ov);
                internalVias.push(ov);
            } else {
                outVias.push(null);
            }

            // Ust katman radyal kol: i=0 ise padA -> pGate -> pOut -> pIn
            const spokePts = (i === 0)
                ? [[padA.x, padA.y], pGate, pOut, pIn]
                : [pOut, pIn];
            const seg = { pts: spokePts, width: wTrace };
            topSegs.push(seg);
            topKicadPads.push({ padName: netName, anchorPad: iv, segments: [seg] });
        }

        // Alt katman monotonik Arsimet donus kollari: I[i] -> O[i+1], son I[N-1] -> (rOutV, aBase) -> pGate -> padB
        for (let i = 0; i < count; i++) {
            const iv = inVias[i];
            const angStart = aBase + i * step;
            const angEnd = aBase + (i + 1) * step;
            const armPts = archimedeanArm(rInV, angStart, rOutV, angEnd, 10);
            const isLast = (i === count - 1);
            const isBridge = (!isLast && i === midTurn - 1);

            if (isLast) {
                const fullPts = [...armPts, pGate, [padB.x, padB.y]];
                if (count === 1) {
                    const splitAt = Math.floor(armPts.length / 2);
                    const seg1 = { pts: armPts.slice(0, splitAt + 1), width: wTrace };
                    const seg2 = { pts: [...armPts.slice(splitAt), pGate, [padB.x, padB.y]], width: wTrace };
                    botSegs.push(seg1, seg2);
                    botKicadPads.push({ padName: nameA, anchorPad: iv, segments: [seg1] });
                    botKicadPads.push({ padName: nameB, anchorPad: padB, segments: [seg2] });
                } else {
                    const seg = { pts: fullPts, width: wTrace };
                    botSegs.push(seg);
                    botKicadPads.push({ padName: nameB, anchorPad: padB, segments: [seg] });
                }
            } else {
                const ovNext = outVias[i + 1];
                if (isBridge) {
                    const splitAt = Math.floor(armPts.length / 2);
                    const seg1 = { pts: armPts.slice(0, splitAt + 1), width: wTrace };
                    const seg2 = { pts: armPts.slice(splitAt), width: wTrace };
                    botSegs.push(seg1, seg2);
                    botKicadPads.push({ padName: nameA, anchorPad: iv, segments: [seg1] });
                    botKicadPads.push({ padName: nameB, anchorPad: ovNext, segments: [seg2] });
                } else {
                    const netName = (i < midTurn) ? nameA : nameB;
                    const seg = { pts: armPts, width: wTrace };
                    botSegs.push(seg);
                    botKicadPads.push({ padName: netName, anchorPad: iv, segments: [seg] });
                }
            }
        }

        layers.push({
            idx: topListIdx, physIdx: topPhys, kiLayer: kiLayerOf(topPhys),
            isSec, turns: count, W: wTrace,
            padName: nameA, anchorPad: padA,
            segments: topSegs, kicadPads: topKicadPads
        });
        layers.push({
            idx: botListIdx, physIdx: botPhys, kiLayer: kiLayerOf(botPhys),
            isSec, turns: count, W: wTrace,
            padName: nameB, anchorPad: padB,
            segments: botSegs, kicadPads: botKicadPads
        });
    };

    // Dis Sekonder (L1 / Ln - thru-hole vias)
    buildRingWinding({
        isSec: true, N: s.N2, aBase: aBaseSec,
        rInV: rad.rInV_s, rOutV: rad.rOutV_s,
        viaD: rad.viaD_s, viaDrill: rad.viaDrill_s, wTrace: rad.wTrace_s,
        topListIdx: 0, botListIdx: 3, topPhys: 0, botPhys: secBotPhys,
        viaKind: 'toroid_thru', viaKiLayers: ['*.Cu']
    });

    // Ic Primer (L2 / L(n-1) - buried vias; KiCad'de deliksiz ic-katman SMD ped + Eco1 isaretci)
    buildRingWinding({
        isSec: false, N: s.N1, aBase: aBasePri,
        rInV: rad.rInV_p, rOutV: rad.rOutV_p,
        viaD: rad.viaD_p, viaDrill: rad.viaDrill_p, wTrace: rad.wTrace_p,
        topListIdx: 1, botListIdx: 2, topPhys: 1, botPhys: priBotPhys,
        viaKind: 'toroid_buried', viaKiLayers: [kiLayerOf(1), kiLayerOf(priBotPhys)]
    });

    layers.sort((a, b) => a.idx - b.idx);

    let minX = -rad.rOs - 1.2, maxX = rad.rOs + 1.2;
    let minY = -rad.rOs - 1.2, maxY = rad.rOs + 1.2;
    [...terminalPads, ...internalVias].forEach(p => {
        const r = p.size / 2 + 1.4;
        if (p.x - r < minX) minX = p.x - r;
        if (p.x + r > maxX) maxX = p.x + r;
        if (p.y - r < minY) minY = p.y - r;
        if (p.y + r > maxY) maxY = p.y + r;
    });

    const layoutOut = {
        isToroid: true,
        toroidGeom: tg,
        hasSec: true,
        layers,
        terminalPads,
        internalVias,
        bounds: { minX: minX - 1.2, maxX: maxX + 1.2, minY: minY - 1.6, maxY: maxY + 1.6 },
        textTopY: minY - 1.0,
        textBotY: maxY + 1.0
    };
    layoutOut.drc = validateToroidLayoutDRC(layoutOut, s.S_mm);
    return layoutOut;
}

function buildPlanarFootprintLayout(s) {
    if (s.mode === 'coreless_transformer' && s.corelessStyle === 'toroid' && s.toroidGeom) {
        return buildToroidFootprintLayout(s);
    }
    const isAir = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
    const isTrafo = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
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
    const viaSecD = isTrafo
        ? (isAir
            ? Math.max(1.6, Math.min(2.4, calcSafeViaRadius(s.W_sec_mm, s.S_mm, 0.55) * 2))
            : Math.max(2.0, calcSafeViaRadius(s.W_sec_mm, s.S_mm, s.clearance_mm) * 2))
        : viaPriD;
    const drillSecD = isAir ? Math.max(0.75, viaSecD * 0.46) : Math.max(0.8, viaSecD * 0.46);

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

    const hasSec = (isTrafo && s.layersList.some(l => l.isPri === false));

    const analyzeWinding = (isSec) => {
        const plan = isSec ? s.secPlan : s.priPlan;
        const ser = Math.max(1, plan?.seriesPerBranch || 1);
        const W = isSec ? s.W_sec_mm : s.W_pri_mm;
        const termD = isSec ? viaSecD : viaPriD;
        const termDrill = isSec ? drillSecD : drillPriD;
        let seq = 0;
        const items = [];
        s.layersList.forEach((l, idx) => {
            const layerIsSec = (l.isPri === false && isTrafo);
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
    } else if (viewLayer === 'sec' && (s.mode === 'transformer' || s.mode === 'coreless_transformer')) {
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

    const activeLayerObj = (!isAllView && activeIdx >= 0) ? layout.layers.find(l => l.idx === activeIdx) : null;
    let viasSvg = '';
    layout.internalVias.forEach(v => {
        const r = v.size / 2;
        const dr = v.drill / 2;
        const ringCol = v.isSec ? '#4fc3f7' : '#ffb74d';
        let viaOp = 1.0;
        if (!isAllView && activeLayerObj && v.kind === 'toroid_buried') {
            viaOp = (Array.isArray(v.kiLayers) && v.kiLayers.includes(activeLayerObj.kiLayer)) ? 1.0 : 0.16;
        }
        viasSvg += `
            <g opacity="${viaOp}">
                <circle cx="${v.x.toFixed(3)}" cy="${v.y.toFixed(3)}" r="${r.toFixed(3)}" fill="${ringCol}" stroke="#102030" stroke-width="${(strokeSilk * 0.6).toFixed(3)}"/>
                <circle cx="${v.x.toFixed(3)}" cy="${v.y.toFixed(3)}" r="${dr.toFixed(3)}" fill="#02101e"/>
                ${v.label ? `<text x="${v.x.toFixed(3)}" y="${(v.y - r - 0.55).toFixed(3)}" fill="${ringCol}" font-family="Consolas, monospace" font-size="${Math.max(0.85, r * 0.95).toFixed(2)}" text-anchor="middle">${v.label}</text>` : ''}
            </g>`;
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

    const isCorelessMode = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
    let cutoutsSvg = '';
    if (!isCorelessMode) {
        cutoutsSvg += planarCutoutSvg(s.core, '#dcdca0', strokeSilk);
    } else if (layout.isToroid && layout.toroidGeom) {
        const tg = layout.toroidGeom;
        const dash = `${(strokeSilk * 3).toFixed(2)}`;
        cutoutsSvg += `<circle cx="0" cy="0" r="${(tg.d_is / 2).toFixed(2)}" fill="none" stroke="#dcdca0" stroke-dasharray="${dash}" stroke-width="${strokeSilk}"/>`;
        cutoutsSvg += `<circle cx="0" cy="0" r="${(tg.d_os / 2).toFixed(2)}" fill="none" stroke="#7f93ad" stroke-dasharray="${dash}" stroke-width="${(strokeSilk * 0.85).toFixed(3)}" opacity="0.6"/>`;
    } else if (s.spiralShape === 'circular') {
        cutoutsSvg += `<circle cx="0" cy="0" r="${(innerW / 2).toFixed(2)}" fill="none" stroke="#dcdca0" stroke-dasharray="${(strokeSilk * 3).toFixed(2)}" stroke-width="${strokeSilk}"/>`;
    } else {
        cutoutsSvg += `<rect x="${(-innerW / 2).toFixed(2)}" y="${(-innerH / 2).toFixed(2)}" width="${innerW.toFixed(2)}" height="${innerH.toFixed(2)}" fill="none" stroke="#dcdca0" stroke-dasharray="${(strokeSilk * 3).toFixed(2)}" stroke-width="${strokeSilk}"/>`;
    }

    let dimsSvg = '';
    if (showDims) {
        const aw = Math.min(innerW, innerH) * 0.14;
        const isCircleCut = (!isCorelessMode && s.core.centerShape === 'round') || (isCorelessMode && s.spiralShape === 'circular');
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

    const isCorelessMode = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
    let coreSvg = '';
    if (!isCorelessMode) {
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

    const secConnSuffix = ((s.mode === 'transformer' || s.mode === 'coreless_transformer') && s.secParallelFactor > 1) ? ` (${s.secParallelFactor}P Sec)` : '';
    const stackLabel = s.mode === 'air_spiral'
        ? `AIR-CORE (${s.pcbLayers}L · ${(s.priConnType || 'series').toUpperCase()})`
        : (s.mode === 'coreless_transformer'
            ? `CORELESS ${(s.corelessStyle === 'toroid' ? 'VHF TOROID' : (s.interleaving || 'sandwich').toUpperCase())}${secConnSuffix}`
            : ((s.interleaving || 'interleaved').toUpperCase() + secConnSuffix));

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
    const isCorelessMode = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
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
    const pcbThick = isCorelessMode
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

    if (!isCorelessMode) {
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

    const totalPcbLayers = Math.max(1, s.pcbLayers || s.layersList.length);
    const layerYCenter = (physIdx) => {
        if (totalPcbLayers <= 1 || physIdx <= 0) return pcbThick / 2 + cuThick / 2;
        if (physIdx >= totalPcbLayers - 1) return -pcbThick / 2 - cuThick / 2;
        const frac = physIdx / (totalPcbLayers - 1);
        return (pcbThick / 2 - cuThick) * (1 - 2 * frac);
    };

    let pMatIdx = 0, sMatIdx = 0;
    layout.layers.forEach((l) => {
        const physIdx = (typeof l.physIdx === 'number') ? l.physIdx : l.idx;
        const yCenter = layerYCenter(physIdx);
        const mat = l.isSec
            ? copperMatsSec[(sMatIdx++) % copperMatsSec.length]
            : copperMatsPri[(pMatIdx++) % copperMatsPri.length];

        l.segments.forEach((seg) => {
            if (!seg.pts || seg.pts.length < 2) return;
            pcbGroup.add(buildCopperTraceGroup(seg.pts, yCenter, seg.width, cuThick, mat));
        });
    });

    const yBuriedTop = layerYCenter(1);
    const yBuriedBot = layerYCenter(Math.max(1, totalPcbLayers - 2));
    const hBuried = Math.max(cuThick * 2, Math.abs(yBuriedTop - yBuriedBot) + cuThick);
    const yBuriedMid = 0.5 * (yBuriedTop + yBuriedBot);

    const addPlatedHole = (item, ringMat, isTerminal) => {
        const isBuried = (item.kind === 'toroid_buried');
        const hOuter = isBuried
            ? hBuried
            : (isTerminal ? (pcbThick + cuThick * 2.8) : (pcbThick + cuThick * 1.6));
        const yPos = isBuried ? yBuriedMid : 0;

        const outerMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(item.size / 2, item.size / 2, hOuter, 24),
            ringMat
        );
        outerMesh.position.set(item.x, yPos, item.y);
        pcbGroup.add(outerMesh);

        const drillMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(item.drill / 2, item.drill / 2, hOuter + 0.04, 18),
            drillMat
        );
        drillMesh.position.set(item.x, yPos, item.y);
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
    if (!isCorelessMode) {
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

        const isEPLT = (s.core.assembly === 'EPLT');
        const buildCoreHalf = (isTop, isFlatPlate) => {
            const g = new THREE.Group();
            const dir = isTop ? 1 : -1;
            const winHalf = F_win / 2;

            g.add(makeExtrudedY(backOutline, backThick, dir * (winHalf + backThick / 2)));

            if (!isFlatPlate && F_win > 0) {
                const fullLegH = isEPLT ? F_win : winHalf;
                const centerLegH = isEPLT
                    ? Math.max(0.2, fullLegH - (s.gap_mm || 0))
                    : Math.max(0.2, fullLegH - (s.gap_mm || 0) / 2);
                const centerGeom = s.core.centerShape === 'round'
                    ? new THREE.CylinderGeometry(Dx / 2, Dx / 2, centerLegH, 36)
                    : new THREE.BoxGeometry(Dx, centerLegH, Dy);
                const cMesh = new THREE.Mesh(centerGeom, ferriteMat);
                cMesh.position.y = isEPLT ? (winHalf - centerLegH / 2) : (dir * (winHalf - centerLegH / 2));
                g.add(cMesh);

                const outerLegY = isEPLT ? 0 : (dir * (winHalf / 2));
                legPolysZeroTol.forEach(poly => {
                    g.add(makeExtrudedY(poly, fullLegH, outerLegY));
                });
            }
            return g;
        };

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
        } else if (s.mode === 'coreless_transformer') {
            const sp = s.corelessStyle === 'toroid'
                ? calcVhfToroidCorelessTrafo(n, s.N2, s.pcbLayers, s.d_out_mm, s.S_mm, s.h_ins_mm, s.t_cu_um, s.diel)
                : calcMultilayerCorelessTrafo(n, s.N2, s.pcbLayers, s.interleaving, s.secConnMode, s.d_out_mm, s.W_pri_mm, true, s.S_mm, s.spiralShape, s.h_ins_mm, s.t_cu_um, s.diel, true);
            if (!sp.valid) break;
            labelsN.push(n);
            dataL.push(Number(sp.Lp_uH.toFixed(3)));
            const parP = sp.plan ? sp.plan.priPlan.parallelBranches : 1;
            const rdc = ((rhoUsed * (sp.traceLenPri_mm * 1e-3)) / ((sp.W_pri_mm * 1e-3) * (s.t_cu_um * 1e-6))) / parP;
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

    const fOpKhz = (s.f_Hz || 250000) / 1000;
    const freqs = fOpKhz > 5000
        ? [1000, 2500, 5000, 10000, 20000, 30000, 50000, 100000]
        : (fOpKhz > 500
            ? [100, 250, 500, 1000, 2000, 5000, 10000, 20000]
            : [25, 50, 100, 250, 500, 1000, 2000, 5000]);

    const mEffPri = s.m_eff_pri || (s.interleaving === 'interleaved' ? 1 : 2);
    const mEffSec = s.m_eff_sec || 1;
    const isCorelessAny = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');

    const calcRacPoint = (fk, rdc_mO, len_mm, W_mm, parF, mEff) => {
        const f = fk * 1000;
        const delta = Math.sqrt(rhoUsed / (Math.PI * f * MU0));
        const frD = calcPlanarDowellFr(s.t_cu_um * 1e-6, delta, W_mm / (W_mm + s.S_mm), mEff);
        if (isCorelessAny) {
            const l_m = (len_mm || 10) * 1e-3;
            const W_m = (W_mm || 0.3) * 1e-3;
            const rSkin_mO = (((rhoUsed * l_m) / (W_m * delta * (1 - Math.exp(-(s.t_cu_um * 1e-6) / delta)))) / (parF || 1)) * 1000;
            return Number(Math.max(rSkin_mO, rdc_mO * frD).toFixed(2));
        }
        return Number((rdc_mO * frD).toFixed(2));
    };

    const racPriCurve = freqs.map(fk => calcRacPoint(fk, s.R_dc_pri_mOhm, s.traceLenPri_mm, s.W_pri_mm, s.priParallelFactor, mEffPri));
    const racDatasets = [{
        label: `R_AC Pri @ ${s.T_c || 85}°C (mΩ)`,
        data: racPriCurve,
        borderColor: '#ffb74d',
        backgroundColor: 'rgba(255,183,77,0.15)',
        fill: true,
        tension: 0.3
    }];

    if ((s.mode === 'transformer' || s.mode === 'coreless_transformer') && s.R_dc_sec_mOhm > 0) {
        const racSecCurve = freqs.map(fk => calcRacPoint(fk, s.R_dc_sec_mOhm, s.traceLenSec_mm, s.W_sec_mm, s.secParallelFactor, mEffSec));
        racDatasets.push({
            label: `R_AC Sec @ ${s.T_c || 85}°C (mΩ)`,
            data: racSecCurve,
            borderColor: '#4fc3f7',
            borderDash: [4, 3],
            fill: false,
            tension: 0.3
        });
    }

    if (chartFreq) chartFreq.destroy();
    chartFreq = new Chart(document.getElementById('freqRacChart'), {
        type: 'line',
        data: {
            labels: freqs.map(f => f >= 1000 ? `${f % 1000 === 0 ? f / 1000 : (f / 1000).toFixed(1)}M` : `${f}k`),
            datasets: racDatasets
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

    const showCww = (s.mode === 'transformer' || s.mode === 'coreless_transformer') || cwwDataPf.some(v => v > 0);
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

    renderHfCharts(s);
    renderOptTankCharts(s);
}

function renderHfPanelUI(s) {
    if (!document.getElementById('planarHfPanel')) return;
    const hf = s?.hf;
    const setTxt = (id, txt, color) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.innerText = txt;
        if (color !== undefined) el.style.color = color;
    };

    setTxt('lbl_hf_srf', planarT('planar_hf_srf', 'Self-Resonance (f_SRF)'));
    setTxt('lbl_hf_detune', planarT('planar_hf_detune', 'Parasitic Detuning (Δf_r)'));
    setTxt('hfZChartTitle', planarT('planar_hf_chart_z', 'Input Impedance |Z_in(f)| (Ω) & Phase Angle φ(f) (°)'));

    if (!hf) {
        ['hfSrfOut', 'hfSrfSub', 'hfCapsOut', 'hfCapsSub', 'hfFotOut', 'hfFotSub',
            'hfMifOut', 'hfMifSub', 'hfMeefOut', 'hfMeefSub', 'hfDetuneOut', 'hfDetuneSub']
            .forEach(id => setTxt(id, '-', ''));
        return;
    }

    const srfCol = hf.f_ratio_srf >= 0.95 ? '#ef5350' : (hf.f_ratio_srf >= 0.35 ? '#ffb74d' : '#4fc3f7');
    const fmtC = (pF) => pF >= 1000 ? `${(pF / 1000).toFixed(2)} nF` : `${pF.toFixed(1)} pF`;
    const sign = (v) => v >= 0 ? '+' : '';

    if (hf.isTwoPort) {
        setTxt('hfPanelTitle', planarT('planar_hf_title', 'HF Parasitic Network & 2-Port Characterization (SRF / MIF / MEEF)'));
        setTxt('hfPanelSub', `R_L = ${hf.R_L.toFixed(2)} Ω · n_eff = ${(s.n_eff || s.turnsRatio || 1).toFixed(2)} · f_sw = ${formatFreqShort(s.f_Hz)}`);
        setTxt('lbl_hf_caps', planarT('planar_hf_caps', 'Capacitance (Cpp/Css/Cps)'));
        setTxt('lbl_hf_fot', planarT('planar_hf_fot', 'L_lk · C_ps & f_lk'));
        setTxt('lbl_hf_mif', planarT('planar_hf_mif', 'MIF & |Z_in(f_sw)|'));
        setTxt('lbl_hf_meef', planarT('planar_hf_meef', 'MEEF & η_xfmr(f_sw)'));
        setTxt('hfHChartTitle', planarT('planar_hf_chart_h', 'Transfer Function |H(f)| & Transformer Efficiency η(f) (%)'));

        setTxt('hfSrfOut', formatFreqShort(hf.f_SRF_Hz), srfCol);
        setTxt('hfSrfSub', `P:${formatFreqShort(hf.f_SRF_pri_Hz)} / S:${formatFreqShort(hf.f_SRF_sec_Hz)} (${(hf.f_ratio_srf * 100).toFixed(1)}%)`);
        setTxt('hfCapsOut', `${hf.C_pp_pF.toFixed(2)} / ${hf.C_ss_pF.toFixed(2)} / ${hf.C_ps_pF.toFixed(1)} pF`);
        setTxt('hfCapsSub', `C_par,pri = ${hf.C_par_pri_pF.toFixed(2)} pF`);
        setTxt('hfFotOut', `${hf.LlkCps_ns2.toFixed(2)} ns²`);
        setTxt('hfFotSub', `f_lk = ${formatFreqShort(hf.f_lk_Hz)}`);
        setTxt('hfMifOut', formatFreqShort(hf.MIF_Hz));
        setTxt('hfMifSub', `|Z_in|@f_sw: ${hf.op.Z_in_mag.toFixed(1)} Ω (${sign(hf.op.phi_deg)}${hf.op.phi_deg.toFixed(0)}°)`);
        setTxt('hfMeefOut', `${formatFreqShort(hf.MEEF_Hz)} (${hf.eta_meef_pct.toFixed(1)}%)`, '');
        setTxt('hfMeefSub', `η@f_sw: ${hf.op.eta_pct.toFixed(1)}% · |H|: ${hf.op.H_mag.toFixed(3)}`);
        setTxt('hfDetuneSub', `Δt_half: +${hf.delta_t_ns.toFixed(2)} ns (C_r0=${fmtC(hf.C_r0_pF)})`);
    } else {
        setTxt('hfPanelTitle', planarT('planar_hf_title_1port', 'HF Parasitic Network & 1-Port Impedance / Q(f) Analysis'));
        setTxt('hfPanelSub', `1-Port · L = ${s.L_uH.toFixed(3)} µH · f_op = ${formatFreqShort(s.f_Hz)}`);
        setTxt('lbl_hf_caps', planarT('planar_hf_caps_1port', 'Self-Capacitance (C_self)'));
        setTxt('lbl_hf_fot', planarT('planar_hf_q_op', 'Quality Factor Q(f_op)'));
        setTxt('lbl_hf_mif', planarT('planar_hf_zin_1port', '|Z_in(f_op)| & Phase φ'));
        setTxt('lbl_hf_meef', planarT('planar_hf_srf_margin', 'f_SRF Safety Margin'));
        setTxt('hfHChartTitle', planarT('planar_hf_chart_q', 'Quality Factor Q(f) & Effective Series Resistance R_eff(f) (Ω)'));

        setTxt('hfSrfOut', formatFreqShort(hf.f_SRF_Hz), srfCol);
        setTxt('hfSrfSub', `f_op / f_SRF = ${(hf.f_ratio_srf * 100).toFixed(1)}%`);
        setTxt('hfCapsOut', `${hf.C_pp_pF.toFixed(2)} pF`);
        setTxt('hfCapsSub', `ε_r = ${(s.diel?.er || 4.4).toFixed(2)} · tanδ = ${(s.diel?.tanD || 0.02).toFixed(4)}`);
        setTxt('hfFotOut', `Q = ${Math.max(0, hf.op.Q).toFixed(1)}`);
        setTxt('hfFotSub', `Q_max = ${hf.Q_max.toFixed(1)} @ ${formatFreqShort(hf.f_Qmax_Hz)}`);
        setTxt('hfMifOut', `${hf.op.Z_in_mag.toFixed(1)} Ω`);
        setTxt('hfMifSub', `φ = ${sign(hf.op.phi_deg)}${hf.op.phi_deg.toFixed(1)}°`);
        setTxt('hfMeefOut', `${(1 / Math.max(1e-4, hf.f_ratio_srf)).toFixed(1)}×`, srfCol);
        setTxt('hfMeefSub', hf.f_ratio_srf < 0.35
            ? planarT('planar_hf_srf_ok', 'Inductive OK ✓')
            : planarT('planar_hf_srf_near', 'Near/Above SRF ⚠'));
        setTxt('hfDetuneSub', `Δt_half: +${hf.delta_t_ns.toFixed(2)} ns (C_tune=${fmtC(hf.C_r0_pF)})`);
    }
    setTxt('hfDetuneOut', `${hf.delta_fr_pct.toFixed(2)}%`);
}

function renderHfCharts(s) {
    if (typeof Chart === 'undefined') return;
    const hf = s?.hf;
    const zCanvas = document.getElementById('hfImpedanceChart');
    const hCanvas = document.getElementById('hfTransferChart');
    if (chartHfZ) { chartHfZ.destroy(); chartHfZ = null; }
    if (chartHfH) { chartHfH.destroy(); chartHfH = null; }
    if (!hf || !zCanvas || !hCanvas) return;

    const xTickFmt = (val) => {
        const exp = Math.log10(val);
        if (Math.abs(exp - Math.round(exp)) > 0.05) return '';
        return formatFreqShort(val).replace(' ', '');
    };
    const pts = (fn) => hf.sweep.map(pt => ({ x: pt.f, y: fn(pt) }));
    const line = (label, data, color, axis, extra) => ({
        label, data, borderColor: color, borderWidth: 2, pointRadius: 0, yAxisID: axis, ...extra
    });
    const axis = (position, color, text, extra) => ({
        type: 'linear', position, ticks: { color },
        title: { display: true, text, color, font: { size: 10 } },
        ...(position === 'right' ? { grid: { drawOnChartArea: false } } : {}),
        ...extra
    });
    const build = (canvas, datasets, y, y1) => new Chart(canvas, {
        type: 'line',
        data: { datasets },
        options: {
            responsive: true,
            parsing: false,
            interaction: { mode: 'nearest', axis: 'x', intersect: false },
            plugins: { legend: { labels: { color: '#e0e0e0', boxWidth: 12, font: { size: 11 } } } },
            scales: {
                x: { type: 'logarithmic', ticks: { color: '#aaa', callback: xTickFmt, maxRotation: 0 } },
                y, y1
            }
        }
    });

    chartHfZ = build(zCanvas, [
        line('|Z_in(f)| (Ω)', pts(p => Math.max(1e-2, p.Z_in_mag)), '#4fc3f7', 'y'),
        line('φ(f) (°)', pts(p => Number(p.phi_deg.toFixed(2))), '#ffb74d', 'y1', { borderDash: [4, 3] })
    ],
        axis('left', '#4fc3f7', '|Z_in| (Ω)', { type: 'logarithmic' }),
        axis('right', '#ffb74d', 'φ (°)', { min: -95, max: 95, ticks: { color: '#ffb74d', stepSize: 45 } }));

    if (hf.isTwoPort) {
        chartHfH = build(hCanvas, [
            line('|H(f)| = |V_s / V_p|', pts(p => Number(p.H_mag.toFixed(4))), '#ce93d8', 'y'),
            line('η(f) (%)', pts(p => Number(p.eta_pct.toFixed(2))), '#81c784', 'y1', { backgroundColor: 'rgba(129,199,132,0.12)', fill: true })
        ],
            axis('left', '#ce93d8', '|H(f)|', { beginAtZero: true }),
            axis('right', '#81c784', 'η (%)', { min: 0, max: 100 }));
    } else {
        chartHfH = build(hCanvas, [
            line('Q(f)', pts(p => Number(Math.max(0, p.Q).toFixed(2))), '#81c784', 'y', { backgroundColor: 'rgba(129,199,132,0.12)', fill: true }),
            line('R_eff(f) (Ω)', pts(p => Math.max(1e-3, p.R_eff)), '#ff7043', 'y1', { borderDash: [4, 3] })
        ],
            axis('left', '#81c784', 'Q(f)', { beginAtZero: true }),
            axis('right', '#ff7043', 'R_eff (Ω)', { type: 'logarithmic' }));
    }
}


// ----------------------------------------------------------------
// 10. STANDARD MODE TABLE & FIREBASE ADVANCED AI INTEGRATION
// ----------------------------------------------------------------
function renderOptTankPanelUI(s) {
    const panel = document.getElementById('planarOptTankPanel');
    if (!panel) return;
    const isTrafo = (s?.mode === 'transformer' || s?.mode === 'coreless_transformer');
    const zvsRow = document.getElementById('zvsSwitchToggleRow');
    const zvsBox = document.getElementById('zvsSwitchBox');
    if (zvsRow) {
        zvsRow.classList.toggle('d-none', !isTrafo);
        zvsRow.classList.toggle('d-flex', isTrafo);
        zvsRow.style.display = '';
    }
    if (zvsBox) zvsBox.style.display = (isTrafo && document.getElementById('enableZvsSwitchCheck')?.checked) ? 'flex' : 'none';

    const opt = s?.opt;
    const setTxt = (id, txt, color) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.innerText = txt;
        if (color !== undefined) el.style.color = color;
    };

    setTxt('lbl_zvs_toggle', planarT('planar_zvs_toggle', 'Include MOSFET / GaN switch parameters for ZVS check (C_oss, t_dead)'));
    setTxt('lbl_zvs_coss', planarT('planar_zvs_coss', 'Switch Output Cap. C_oss [pF] (per FET)'));
    setTxt('lbl_zvs_tdead', planarT('planar_zvs_tdead', 'Dead Time t_dead [ns]'));
    setTxt('lbl_opt_balance', planarT('planar_opt_balance', 'iGSE Loss Balance'));
    setTxt('lbl_opt_pdens', planarT('planar_opt_pdens', 'Box Power Density'));
    setTxt('lbl_opt_wopt', planarT('planar_opt_wopt', 'Optimal Width (W_opt)'));
    setTxt('lbl_opt_tank', planarT('planar_opt_tank', 'Tank Parameters'));
    setTxt('lbl_opt_zvs', planarT('planar_opt_zvs', 'ZVS Margin / C_oss,max'));
    setTxt('lbl_opt_stress', planarT('planar_opt_stress', 'Gain / Peak Stress'));
    setTxt('optWidthChartTitle', planarT('planar_opt_chart_w', 'Trace Width W Optimization (P_cu / P_fe / P_tot vs W)'));

    if (!opt) {
        ['optBalanceOut', 'optBalanceSub', 'optPdensOut', 'optPdensSub', 'optWoptOut', 'optWoptSub',
            'optTankOut', 'optTankSub', 'optZvsOut', 'optZvsSub', 'optStressOut', 'optStressSub']
            .forEach(id => setTxt(id, '-', ''));
        return;
    }

    setTxt('optTankPanelTitle', opt.isTwoPort
        ? planarT('planar_opt_title', 'Resonant / ZVS Tank Analysis, iGSE Loss Balance & Trace Width Optimization')
        : planarT('planar_opt_title_1port', 'iGSE Loss Balance, Power Density & Trace Width (W) Optimization'));

    const modelTag = (s.mode === 'coreless_transformer' && s.corelessStyle !== 'toroid')
        ? 'Neumann+GL Spiral · Air-Core'
        : (opt.isCorelessAny ? 'Air-Core' : 'iGSE Core Loss');
    setTxt('optTankPanelSub', `${modelTag} · V_box = ${opt.boxVol_cm3.toFixed(2)} cm³`);

    if (opt.isCorelessAny) {
        setTxt('optBalanceOut', 'Air-Core', '#4fc3f7');
        setTxt('optBalanceSub', `P_cu:${opt.P_cu.toFixed(2)}W · P_diel:${fmtPdielSpan(opt.P_diel)}W`);
    } else {
        const dev = opt.lossRatio / Math.max(0.05, opt.snellingOptRatio);
        const balOk = dev >= 0.45 && dev <= 1.8;
        const balTxt = balOk
            ? planarT('planar_opt_bal_ok', 'Balanced ✓')
            : (dev > 1.8 ? planarT('planar_opt_bal_core', 'Core-loss dominated') : planarT('planar_opt_bal_cu', 'Copper-loss dominated'));
        setTxt('optBalanceOut', `${opt.lossRatio.toFixed(2)}×`, balOk ? '#81c784' : '#ffb74d');
        setTxt('optBalanceSub', `Opt 2/β=${opt.snellingOptRatio.toFixed(2)} · ${balTxt}`);
    }

    if (s.mode === 'air_spiral') {
        setTxt('optPdensOut', `${opt.boxVol_cm3.toFixed(2)} cm³`, '');
        setTxt('optPdensSub', `d_out: ${s.d_out_mm.toFixed(1)} mm · h: ${(s.totalPcbThick_mm || 1.6).toFixed(2)} mm`);
        setTxt('optWoptOut', `${opt.W_opt_mm.toFixed(2)} mm`, '');
        setTxt('optWoptSub', `Q_max ≈ ${opt.Q_opt_1port.toFixed(0)} (cur W=${s.W_pri_mm.toFixed(2)}mm)`);
    } else {
        setTxt('optPdensOut', `${opt.powerDensity_W_cm3.toFixed(1)} W/cm³`, '');
        setTxt('optPdensSub', `${opt.powerDensity_W_in3.toFixed(0)} W/in³ (${opt.boxVol_cm3.toFixed(1)} cm³)`);
        setTxt('optWoptOut', `${opt.W_opt_mm.toFixed(2)} mm`, '');
        setTxt('optWoptSub', `P_min:${opt.P_tot_min_W.toFixed(2)}W (save ${opt.savings_W.toFixed(2)}W)`);
    }

    const tk = opt.tank;
    if (tk.chart?.title) setTxt('optTankChartTitle', tk.chart.title);

    if (tk.kind === 'llc') {
        setTxt('optTankOut', `Ln:${tk.Ln_used.toFixed(1)} · Qe:${tk.Q_e.toFixed(2)}`, '');
        setTxt('optTankSub', `L_add:${tk.L_add_uH.toFixed(2)}µH · Cr:${tk.C_r_nF.toFixed(1)}nF`);
        if (tk.zvsPass !== null) {
            setTxt('optZvsOut', tk.zvsPass ? planarT('planar_zvs_pass', 'ZVS PASS ✓') : planarT('planar_zvs_fail', 'ZVS MARGINAL ⚠'), tk.zvsPass ? '#81c784' : '#ef5350');
            setTxt('optZvsSub', `L_m,max:${tk.L_m_max_uH.toFixed(1)}µH (C_oss:${tk.userCoss_pF}pF)`);
        } else {
            setTxt('optZvsOut', `≤ ${tk.C_oss_max_pF.toFixed(0)} pF`, '#4fc3f7');
            setTxt('optZvsSub', `t_dead=${tk.t_dead_ns.toFixed(0)} ns · R_e=${tk.R_e.toFixed(1)} Ω`);
        }
        setTxt('optStressOut', `Mg,pk:${tk.Mg_peak.toFixed(2)}×`, tk.Mg_peak >= tk.Mg_req_max ? '#81c784' : '#ef5350');
        setTxt('optStressSub', tk.lgRecLlc_mm
            ? `Req:${tk.Mg_req_max.toFixed(2)}× · Add gap ≈${tk.lgRecLlc_mm.toFixed(2)}mm`
            : `Req:${tk.Mg_req_max.toFixed(2)}× · f_p:${formatFreqShort(tk.f_p_Hz)}`);
    } else if (tk.kind === 'flyback_qr') {
        setTxt('optTankOut', `Zn:${tk.Z_n.toFixed(0)} Ω`, '');
        setTxt('optTankSub', `f_val:${formatFreqShort(tk.f_valley_Hz)} · C:${tk.C_tot_pF.toFixed(0)}pF`);
        setTxt('optZvsOut', tk.zvsPass ? 'QR ZVS ✓' : `Valley ${tk.V_ds_valley.toFixed(0)}V`, tk.zvsPass ? '#81c784' : '#ffb74d');
        setTxt('optZvsSub', `V_r:${tk.V_r.toFixed(1)}V vs V_in:${(s.vinNom || 48).toFixed(0)}V`);
        setTxt('optStressOut', `V_ds,pk:${tk.V_ds_pk.toFixed(0)} V`, '');
        setTxt('optStressSub', `Leak spike: +${tk.V_spike.toFixed(0)} V`);
    } else if (tk.kind === 'dab') {
        setTxt('optTankOut', `φ:${tk.phi_nom_deg.toFixed(1)}°`, '');
        setTxt('optTankSub', `L_ser:${tk.L_ser_uH.toFixed(2)}µH (L_add:${tk.L_add_uH.toFixed(2)}µH)`);
        if (tk.userCoss_pF) {
            setTxt('optZvsOut', tk.zvsPass ? planarT('planar_zvs_pass', 'ZVS PASS ✓') : planarT('planar_zvs_fail', 'ZVS MARGINAL ⚠'), tk.zvsPass ? '#81c784' : '#ef5350');
            setTxt('optZvsSub', `L_m,max:${tk.L_m_max_uH.toFixed(1)}µH · C_oss:${tk.userCoss_pF}pF`);
        } else {
            setTxt('optZvsOut', `≤ ${tk.C_oss_max_pF.toFixed(0)} pF`, '#4fc3f7');
            setTxt('optZvsSub', `t_dead=${tk.t_dead_ns.toFixed(0)} ns`);
        }
        setTxt('optStressOut', `P_max:${tk.P_max_min.toFixed(0)} W`, tk.P_max_min >= (s.Pout || 1) ? '#81c784' : '#ef5350');
        setTxt('optStressSub', `@V_in,min · @V_nom:${tk.P_max_nom.toFixed(0)} W`);
    } else if (tk.kind === 'forward_clamp') {
        setTxt('optTankOut', `D:${(tk.D_fwd_nom * 100).toFixed(1)}%`, '');
        setTxt('optTankSub', `E_lk:${tk.E_lk_full_uJ.toFixed(2)}µJ · P_lk:${tk.P_lk_full_W.toFixed(2)}W`);
        if (tk.userCoss_pF) {
            setTxt('optZvsOut', `P_coss:${tk.P_coss_W.toFixed(2)} W`, '#ffb74d');
            setTxt('optZvsSub', `Hard-Sw (C_oss:${tk.userCoss_pF}pF)`);
        } else {
            setTxt('optZvsOut', 'Hard-Sw / Clamp', '#ffb74d');
            setTxt('optZvsSub', `Reset / Active-Clamp`);
        }
        setTxt('optStressOut', `V_ds,pk:${tk.V_ds_pk.toFixed(0)} V`, '');
        setTxt('optStressSub', `Reset stress @ V_in,max`);
    } else if (tk.kind === 'pwm_zvs') {
        setTxt('optTankOut', `Z_ch:${tk.Z_ch.toFixed(1)} Ω`, '');
        setTxt('optTankSub', `Q_src:${tk.Q_src.toFixed(3)} · L_lk:${(s.L_lk_uH || 0).toFixed(3)}µH`);
        if (tk.zvsPass !== null) {
            setTxt('optZvsOut', tk.zvsPass ? planarT('planar_zvs_pass', 'ZVS PASS ✓') : planarT('planar_zvs_fail', 'ZVS MARGINAL ⚠'), tk.zvsPass ? '#81c784' : '#ef5350');
            setTxt('optZvsSub', `E_ind:${tk.E_ind_full_uJ.toFixed(2)} vs E_coss:${tk.E_coss_uJ.toFixed(2)} µJ`);
        } else {
            setTxt('optZvsOut', `≤ ${tk.C_oss_max_pF.toFixed(0)} pF`, '#4fc3f7');
            setTxt('optZvsSub', `t_dead=${tk.t_dead_ns.toFixed(0)} ns`);
        }
        setTxt('optStressOut', `E_ind:${tk.E_ind_full_uJ.toFixed(2)} µJ`, '');
        setTxt('optStressSub', `Full-load inductive energy`);
    } else {
        setTxt('optTankOut', `L = ${s.L_uH.toFixed(2)} µH`, '');
        setTxt('optTankSub', `1-Port ${s.mode === 'air_spiral' ? 'Air Spiral' : 'Planar Inductor'}`);
        setTxt('optZvsOut', s.mode === 'air_spiral' ? `Q = ${(s.Q_est || 0).toFixed(0)}` : `l_g = ${(s.gap_mm || 0).toFixed(2)} mm`, '#4fc3f7');
        setTxt('optZvsSub', s.mode === 'air_spiral' ? `C_tune = ${(s.C_tune_pF || 0).toFixed(1)} pF` : `W_max = ${s.Wmax_uWs || 0} µWs`);
        setTxt('optStressOut', s.mode === 'air_spiral' ? `ρ = ${(s.rho_fill * 100).toFixed(1)}%` : `B_pk = ${(s.B_pk_mT || 0).toFixed(0)} mT`, '');
        setTxt('optStressSub', s.mode === 'air_spiral' ? `d_in = ${(s.d_in_mm || 0).toFixed(1)} mm` : `ΔB = ${(s.deltaB_mT || 0).toFixed(0)} mT`);
    }
}

function renderOptTankCharts(s) {
    if (typeof Chart === 'undefined') return;
    const opt = s?.opt;
    const tCanvas = document.getElementById('optTankChart');
    const wCanvas = document.getElementById('optWidthChart');
    if (chartOptTank) { chartOptTank.destroy(); chartOptTank = null; }
    if (chartOptWidth) { chartOptWidth.destroy(); chartOptWidth = null; }
    if (!opt || !tCanvas || !wCanvas) return;

    const ch = opt.tank?.chart;
    if (ch) {
        const dualAxis = ['inductor_gap', 'air_q', 'forward_clamp'].includes(opt.tank.kind);
        const datasets = [
            { label: ch.ds1.label, data: ch.ds1.data, borderColor: ch.ds1.color, borderWidth: 2, pointRadius: 0, yAxisID: 'y' },
            { label: ch.ds2.label, data: ch.ds2.data, borderColor: ch.ds2.color, borderDash: [4, 3], borderWidth: 1.8, pointRadius: 0, yAxisID: dualAxis ? 'y1' : 'y' }
        ];
        if (ch.refLineY && ch.ds1.data.length >= 2) {
            const x0 = ch.ds1.data[0].x, x1 = ch.ds1.data[ch.ds1.data.length - 1].x;
            datasets.push({
                label: `Target (${ch.refLineY.toFixed(2)})`,
                data: [{ x: x0, y: ch.refLineY }, { x: x1, y: ch.refLineY }],
                borderColor: '#ef5350', borderDash: [6, 4], borderWidth: 1.4, pointRadius: 0, yAxisID: 'y'
            });
        }
        const scales = {
            x: { type: 'linear', ticks: { color: '#aaa' }, title: { display: true, text: ch.xLabel, color: '#aaa', font: { size: 10 } } },
            y: { position: 'left', beginAtZero: true, ticks: { color: ch.ds1.color }, title: { display: true, text: ch.ds1.yLabel, color: ch.ds1.color, font: { size: 10 } } }
        };
        if (dualAxis) {
            scales.y1 = { position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { color: ch.ds2.color }, title: { display: true, text: ch.ds2.yLabel, color: ch.ds2.color, font: { size: 10 } } };
        }
        chartOptTank = new Chart(tCanvas, {
            type: 'line',
            data: { datasets },
            options: {
                responsive: true, parsing: false,
                interaction: { mode: 'nearest', axis: 'x', intersect: false },
                plugins: { legend: { labels: { color: '#e0e0e0', boxWidth: 12, font: { size: 11 } } } },
                scales
            }
        });
    }

    if (opt.wSweep.length >= 2) {
        const wDs = [
            { label: 'P_tot (W)', data: opt.wSweep.map(p => ({ x: Number(p.W_mm.toFixed(3)), y: Number(p.P_tot_W.toFixed(3)) })), borderColor: '#ffb74d', backgroundColor: 'rgba(255,183,77,0.12)', fill: true, borderWidth: 2.2, pointRadius: 0 },
            { label: 'P_cu (W)', data: opt.wSweep.map(p => ({ x: Number(p.W_mm.toFixed(3)), y: Number(p.P_cu_W.toFixed(3)) })), borderColor: '#4fc3f7', borderDash: [4, 3], borderWidth: 1.7, pointRadius: 0 }
        ];
        if (!opt.isCorelessAny) {
            wDs.push({ label: 'P_fe iGSE (W)', data: opt.wSweep.map(p => ({ x: Number(p.W_mm.toFixed(3)), y: Number(p.P_fe_W.toFixed(3)) })), borderColor: '#ef5350', borderDash: [2, 3], borderWidth: 1.5, pointRadius: 0 });
        }
        chartOptWidth = new Chart(wCanvas, {
            type: 'line',
            data: { datasets: wDs },
            options: {
                responsive: true, parsing: false,
                interaction: { mode: 'nearest', axis: 'x', intersect: false },
                plugins: { legend: { labels: { color: '#e0e0e0', boxWidth: 12, font: { size: 11 } } } },
                scales: {
                    x: { type: 'linear', ticks: { color: '#aaa' }, title: { display: true, text: 'Primary Trace Width W_pri (mm)', color: '#aaa', font: { size: 10 } } },
                    y: { beginAtZero: true, ticks: { color: '#ffb74d' }, title: { display: true, text: 'Loss (W)', color: '#ffb74d', font: { size: 10 } } }
                }
            }
        });
    }
}

function installPlanarApiInterceptor() {
    if (!window.apiService || window.apiService._planarPatched) return;
    const origSingle = window.apiService.runSmpsOptimizationSingle.bind(window.apiService);

    window.apiService.runSmpsOptimizationSingle = async function (payload) {
        let isIsolatedPlanarTrafo = false;

        if (window._pageType === 'planar' && lastPlanarState) {
            const s = lastPlanarState;
            const isTrafoMode = (s.mode === 'transformer' || s.mode === 'coreless_transformer');
            const isCorelessMode = (s.mode === 'air_spiral' || s.mode === 'coreless_transformer');
            const isFly = (isTrafoMode && s.topo === 'flyback');
            const isInd = !isTrafoMode; // yalnızca inductor_core ve air_spiral
            isIsolatedPlanarTrafo = (isTrafoMode && !isFly);

            const f_sw_hz = (payload.f_sw_khz || (s.f_Hz / 1000) || 250) * 1000;
            const D_used = s.D_max || 0.48;
            const vinNom = s.vinNom || payload.vin_nom || 48;
            const vinMin = s.vinMin || vinNom;

            payload.isPlanar = true;
            payload.isCoreless = isCorelessMode;
            payload.calculateSwitches = false;
            payload.pri_Irms = s.I_pri_rms || 1;
            payload.sec_Irms = s.I_sec_rms || 1;
            payload.coilWire_Irms = s.I_pri_rms || 1;

            const freqScale = (s.f_Hz > 0 && f_sw_hz > 0) ? (s.f_Hz / f_sw_hz) : 1.0;

            if (isIsolatedPlanarTrafo) {
                payload.topology = (s.topo === 'forward') ? 'forward'
                    : ((s.topo === 'llc_fb' || s.topo === 'llc_hb') ? 'llc'
                        : (s.topo === 'dab' ? 'dab' : 'bridge'));
                payload.D_switch = (s.topo === 'forward') ? D_used : 0.5;
                if (s.volt_sec > 0) {
                    payload.volt_sec = s.volt_sec * freqScale;
                } else {
                    const vPri = (s.topo === 'half_bridge' || s.topo === 'llc_hb') ? vinNom / 2 : (s.topo === 'forward' ? vinMin : vinNom);
                    const dBridgeHalf = Math.min(0.49, (s.D_nom_eff || D_used) / 2);
                    const dVs = (s.topo === 'forward') ? D_used
                        : (['llc_fb', 'llc_hb', 'dab'].includes(s.topo) ? 0.5 : dBridgeHalf);
                    payload.volt_sec = vPri * (dVs / f_sw_hz);
                }
                if (payload.topology === 'bridge' && s.D_nom_eff > 0 && s.D_nom_eff < 0.99) {
                    payload.extraModeParams = { ...(payload.extraModeParams || {}), D_eff: s.D_nom_eff };
                }
                payload.turnsRatio = s.n_eff || s.turnsRatio || 1;

                payload.hasVeOpt = true;
                const baseVeOpt = s.VeOpt_mm3 || payload.veOpt || 1000;
                const fNewKhz = f_sw_hz / 1000;
                const fOldKhz = (s.f_Hz || f_sw_hz) / 1000;
                const bSatLim = (s.mat?.Bsat || 0.38) * 0.65;
                const bOld = Math.max(0.03, Math.min(bSatLim, 0.22 * Math.pow(100 / Math.max(fOldKhz, 50), 0.35)));
                const bNew = Math.max(0.03, Math.min(bSatLim, 0.22 * Math.pow(100 / Math.max(fNewKhz, 50), 0.35)));
                const veScale = Math.pow((bOld * fOldKhz) / Math.max(1e-6, bNew * fNewKhz), 0.78);
                payload.veOpt = Math.max(150, Math.round(baseVeOpt * veScale));
                payload.trafoGapReq = (s.gap_mm > 0) ? "gapped_only" : "ungapped_only";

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
                payload.turnsRatio = s.n_eff || s.turnsRatio || 1;

                payload.hasVeOpt = false;
                payload.veOpt = 0;
                payload.hasWmax = true;
                payload.wmax = (s.Wmax_uWs || 50) * freqScale;
                payload.L_H = (((s.gapMissing && s.L_fly_req_uH > 0) ? s.L_fly_req_uH : (s.L_uH || 10)) * 1e-6) * freqScale;
                payload.trafoGapReq = "gapped_only";
                payload.deltaIL = s.deltaI_L || 0;
                payload.smpsMode = (s.igseDz > 0.01) ? 'DCM' : 'CCM';
                payload.extraModeParams = { ...(payload.extraModeParams || {}), D1: s.igseD1, D2: s.igseD2 };
                payload.isFlyback = true;
                payload.isCoilOnly = false;
                payload.isTransformerWithCoil = false;
            } else {
                payload.topology = 'buck';
                payload.turnsRatio = 0;
                payload.hasVeOpt = false;
                payload.veOpt = 0;
                payload.hasWmax = true;
                payload.wmax = (s.Wmax_uWs || 50) * freqScale;
                payload.L_H = ((s.L_uH || 10) * 1e-6) * freqScale;
                payload.coilGapReq = "gapped_only";
                payload.isFlyback = false;
                payload.isCoilOnly = true;
                payload.isTransformerWithCoil = false;
            }

            payload.planarConfig = {
                assembly: document.getElementById('coreAssemblyType')?.value || 'EE',
                pcbLayers: s.pcbLayers,
                copperOz: parseFloat(document.getElementById('copperOz')?.value) || 2,
                traceSpacing_mm: s.S_mm,
                coreClearance_mm: s.clearance_mm,
                prepreg_mm: s.h_ins_mm,
                interleaving: s.interleaving,
                secConnectionMode: s.secConnMode,
                er: s.diel?.er || 4.4,
                tanD: s.diel?.tanD || 0.02,
                vPriNom: (s.topo === 'half_bridge' || s.topo === 'llc_hb') ? (vinNom / 2) : vinNom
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
    if (s.mode === 'air_spiral' || s.mode === 'coreless_transformer') {
        const msgKey = s.mode === 'coreless_transformer'
            ? 'planar_coreless_no_core_alert'
            : 'planar_air_no_core_alert';
        alert(planarT(msgKey, 'Air-core PCB mode does not use a ferrite core. Adjust outer diameter, turns, trace width, and layer count directly.'));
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
    const D_used = s.D_max || 0.48;
    const isManual = document.getElementById('testOwnDesignCheck')?.checked || false;
    const assembly = document.getElementById('coreAssemblyType')?.value || 'EE';
    const L_target_ind_H = (s.vout * (1 - Math.min(0.9, s.vout / Math.max(s.vinNom, s.vout + 1)))) / (0.3 * s.iout * s.f_Hz);

    const rowsHtml = PLANAR_CORE_CATALOG.filter(c => c.id !== 'CUSTOM').map((c, i) => {
        const F_win_eff = assembly === 'EPLT' ? c.F_win * 0.55 : c.F_win;
        const B_set_eff = assembly === 'EPLT' ? c.B_set * 0.72 : c.B_set;
        const le_eff = assembly === 'EPLT' ? c.le * 0.84 : c.le;
        const AL_eff = assembly === 'EPLT' ? Math.round(c.AL / 0.84) : c.AL;
        const physBridge = Math.max(0.6, (c.E - c.Dx) / 2 - 2 * PCB_SLOT_TOL);
        const winHalf = Math.max(0.4, physBridge - 2 * s.clearance_mm);
        let turnsCell, rowN1 = s.N1, rowN2 = s.N2;
        if (s.mode === 'inductor_core') {
            if (!isManual) {
                const Ae_c = c.Ae * 1e-6;
                const AL_ungap = (s.mat?.type === 'NiZn')
                    ? Math.min(AL_eff, ((MU0 * s.mat.mu_r * Ae_c) / Math.max(le_eff * 1e-3, 1e-5)) * 1e9)
                    : AL_eff;
                const al_c = (s.gap_mm > 0)
                    ? (1 / ((1 / (AL_ungap * 1e-9)) + ((s.gap_mm * 1e-3) / (MU0 * Ae_c))))
                    : (AL_ungap * 1e-9);
                rowN1 = Math.max(1, Math.ceil(Math.sqrt(Math.max(1e-9, L_target_ind_H) / al_c)));
            }
            rowN2 = 0;
            turnsCell = `N: ${rowN1}`;
        } else if (isManual) {
            turnsCell = `${rowN1} / ${rowN2}`;
        } else {
            const solved = solveAutoTrafoTurns({
                topo: s.topo,
                vinMin: s.vinMin || 36,
                vinNom: s.vinNom || 48,
                vout: s.vout || 12,
                D_max: D_used,
                f_Hz: s.f_Hz || 250000,
                B_target_T,
                Ae_m2: c.Ae * 1e-6,
                pcbLayers: s.pcbLayers || 4
            });
            rowN1 = solved.N1;
            rowN2 = solved.N2;
            turnsCell = `${rowN1} / ${rowN2}`;
        }
        const rowPlan = planPlanarWindings(s.mode, s.pcbLayers || 4, rowN1, rowN2, s.secConnMode);
        const maxTP = Math.max(...rowPlan.priPlan.turnsList);
        const maxTS = s.mode === 'transformer' ? Math.max(...rowPlan.secPlan.turnsList) : 0;
        const wP = isManual ? s.W_pri_mm : Math.max(0.15, Math.floor(((winHalf - Math.max(0, maxTP - 1) * s.S_mm) / maxTP) * 20) / 20);
        const wS = s.mode === 'transformer'
            ? Math.max(0.20, Math.floor(((winHalf - Math.max(0, maxTS - 1) * s.S_mm) / Math.max(1, maxTS)) * 20) / 20)
            : 0;
        const reqWP = maxTP * wP + Math.max(0, maxTP - 1) * s.S_mm + 2 * s.clearance_mm;
        const reqWS = s.mode === 'transformer' ? (maxTS * wS + Math.max(0, maxTS - 1) * s.S_mm + 2 * s.clearance_mm) : 0;
        const fits = Math.max(reqWP, reqWS) <= (physBridge + 0.03) && (s.totalPcbThick_mm || 1.6) <= F_win_eff;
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
                <td>${assembly === 'EPLT' ? Math.round(c.Ae * le_eff) : c.Ve}</td>
                <td>${AL_eff}</td>
                <td>${bSize.w.toFixed(1)} × ${bSize.h.toFixed(1)} × ${B_set_eff.toFixed(1)}</td>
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
    if (s.mode === 'coreless_transformer' && s.corelessStyle === 'toroid' && s.toroidLayerError) {
        alert(planarT('planar_alert_toroid_layers', 'VHF PCB Toroid requires at least 4 PCB layers.'));
        return;
    }
    const fpName = `ATAQ_Planar_${(s.core?.name || 'Spiral').replace(/\W+/g, '_')}`;
    const hw = s.Dx_cut / 2;
    const hh = s.Dy_cut / 2;
    const body = coreBodySize(s.core);
    const layout = buildPlanarFootprintLayout(s);

    let kicad = `(footprint "${fpName}" (version 20221018) (generator "ATAQ_Planar_Tool")\n`;
    kicad += `  (layer "F.Cu")\n`;
    if (layout.isToroid) {
        const priBotL = Math.max(3, (s.pcbLayers || 4) - 1);
        const priViaList = layout.internalVias.filter(v => v.kind === 'toroid_buried');
        kicad += `  (descr "VHF Coaxial PCB Toroid: Outer Sec on F.Cu/B.Cu (thru vias). Inner Pri on In1.Cu/In${priBotL - 1}.Cu (${priViaList.length} buried vias marked on User.Eco1 with non-drilled inner SMD pads; add buried vias in PCB Editor).")\n`;
    }
    kicad += layout.hasSec
        ? `  (net_tie_pad_groups "P1,P2" "S1,S2")\n`
        : `  (net_tie_pad_groups "P1,P2")\n`;
    const refDes = (s.mode === 'transformer' || s.mode === 'coreless_transformer') ? 'TR1' : 'L1';
    kicad += `  (fp_text reference "${refDes}" (at 0 ${layout.textTopY.toFixed(2)}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))\n`;
    kicad += `  (fp_text value "${fpName}" (at 0 ${layout.textBotY.toFixed(2)}) (layer "F.Fab") (effects (font (size 1 1) (thickness 0.15))))\n`;

    if (s.mode !== 'air_spiral' && s.mode !== 'coreless_transformer') {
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
        if (v.kind === 'toroid_buried') {
            const innerLayers = (Array.isArray(v.kiLayers) && v.kiLayers.length) ? v.kiLayers : ['In1.Cu', 'In2.Cu'];
            innerLayers.forEach(ly => {
                kicad += `  (pad "${v.name}" smd circle (at ${v.x.toFixed(3)} ${v.y.toFixed(3)}) (size ${v.size.toFixed(3)} ${v.size.toFixed(3)}) (layers "${ly}"))\n`;
            });
            const rDrill = v.drill / 2;
            kicad += `  (fp_circle (center ${v.x.toFixed(3)} ${v.y.toFixed(3)}) (end ${(v.x + rDrill).toFixed(3)} ${v.y.toFixed(3)}) (stroke (width 0.05) (type solid)) (fill none) (layer "User.Eco1"))\n`;
            return;
        }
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

window.planPlanarWindings = planPlanarWindings;
window.buildRoleSequence = buildRoleSequence;
window.buildPlanarFootprintLayout = buildPlanarFootprintLayout;