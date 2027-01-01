// Planar core magnetics used when the shape record has dimensions but no Ae/le/AL.
// Sources: TDK planar cores brief 2019, TDK ER 25/6/15 datasheet 2022,
// Ferroxcube RM10/ILP and RM12/ILP datasheets.

const MU0 = 4 * Math.PI * 1e-7;

const PLANAR_MAGNETICS = {
    ELP14355: { Ae: 14.3, le: 20.7, Ve: 296, Amin: 13.9, AL: { N97: 1150, N87: 1100, N49: 800 } },
    ELP18410: { Ae: 39.3, le: 24.3, Ve: 955, Amin: 38.9, AL: { N97: 2670, N87: 2600, N49: 1900, PC200: 1300 } },
    ELP22616: { Ae: 78.3, le: 32.5, Ve: 2540, Amin: 77.9, AL: { N97: 4600, N87: 4500, N49: 3100, PC200: 2100 } },
    ELP32620: { Ae: 130.0, le: 41.4, Ve: 5390, Amin: 128.0, AL: { N97: 5700, N87: 5700, N49: 3900, PC200: 2700 } },
    ELP38825: { Ae: 194.0, le: 52.4, Ve: 10200, Amin: 192.0, AL: { N97: 7400, N87: 7200, N49: 4850, PC200: 2900 } },
    ELP431028: { Ae: 225.0, le: 61.6, Ve: 13748, Amin: 217.0, AL: { N97: 7500, N87: 7300, N49: 5000, PC200: 3000 } },
    ELP581138: { Ae: 310.0, le: 80.7, Ve: 25000, Amin: 308.0, AL: { N97: 7400, N87: 7400, N49: 5600, PC200: 3000 } },
    ELP641050: { Ae: 519.0, le: 79.9, Ve: 41500, Amin: 518.0, AL: { N97: 12500, N87: 12500, N49: 8000, PC200: 5600 } },
    ER18310: { Ae: 30.2, le: 22.1, Ve: 667, Amin: 30.1, AL: { N97: 2300, N87: 2300, N49: 1800, PC200: 1200 } },
    ER23513: { Ae: 50.3, le: 32.6, Ve: 1640, Amin: 50.0, AL: { N97: 3000, N87: 3000, N49: 2200, PC200: 1400 } },
    ER25615: { Ae: 68.9, le: 34.0, Ve: 2343, Amin: 67.2, AL: { N97: 4100, N87: 4100, N49: 3000, PC200: 1800 } },
    ER32521: { Ae: 100.5, le: 38.3, Ve: 3847, Amin: 98.5, AL: { N97: 5000, N87: 4900, N49: 3800, PC200: 2300 } },
    EQ206: { Ae: 59.0, le: 33.2, Ve: 1960, Amin: 55.0, AL: { N97: 3200, N87: 3100, N49: 2400, PC200: 1400 } },
    EQ206314: { Ae: 59.0, le: 33.2, Ve: 1960, Amin: 55.0, AL: { N97: 3200, N87: 3100, N49: 2400, PC200: 1400 } },
    EQ255618: { Ae: 93.5, le: 32.95, Ve: 3082, Amin: 86.4, AL: { N97: 4800, N87: 4700, N49: 3600, PC200: 2400 } },
    EQ25LP: { Ae: 93.5, le: 32.95, Ve: 3082, Amin: 86.4, AL: { N97: 4800, N87: 4700, N49: 3600, PC200: 2400 } },
    EQ308: { Ae: 108.0, le: 46.0, Ve: 4970, Amin: 95.0, AL: { N97: 4500, N87: 4300, N49: 3330, PC200: 2000 } },
    EQ30820: { Ae: 108.0, le: 46.0, Ve: 4970, Amin: 95.0, AL: { N97: 4500, N87: 4300, N49: 3330, PC200: 2000 } },
    RM10ILP: { Ae: 99.1, le: 33.9, Ve: 3360, Amin: 90.0, AL: { N87: 5200, N97: 7580, "3C95": 7580, "3C96": 5200 } },
    RM12ILP: { Ae: 148.0, le: 42.0, Ve: 6200, Amin: 125.0, AL: { N97: 6700, "3C95": 8470, "3C96": 6700, N87: 7100 } }
};

function normalizeShapeKey(name) {
    return String(name || "").toUpperCase().replace(/[\s\-_\/]+/g, "");
}

function planarLookupKeys(shapeName, shapeInfo) {
    const keys = [normalizeShapeKey(shapeName)];
    if (shapeInfo) {
        keys.push(normalizeShapeKey(shapeInfo.name));
        (shapeInfo.aliases || []).forEach((alias) => keys.push(normalizeShapeKey(alias)));
    }
    const expanded = [];
    keys.forEach((key) => {
        if (!key) return;
        const base = key.replace(/R$/, "");
        [key, base].forEach((k) => {
            if (!k) return;
            expanded.push(k);
            if (k.startsWith("ELP")) expanded.push("E" + k.slice(3));
            if (/^E\d/.test(k)) expanded.push("ELP" + k.slice(1));
            expanded.push(k.replace("ER183210", "ER18310"));
        });
    });
    return [...new Set(expanded)];
}

function materialAlKey(materialName) {
    const m = String(materialName || "").toUpperCase();
    if (/\b67\b/.test(m)) return "67";
    if (/\b61\b/.test(m)) return "61";
    if (m.includes("4F1")) return "4F1";
    if (/\b52\b/.test(m)) return "52";
    if (/\b43\b/.test(m)) return "43";
    if (m.includes("PC200") || m.includes("3F46") || m.includes("3F4")) return "PC200";
    if (m.includes("N49") || m.includes("3F36") || m.includes("3F3")) return "N49";
    if (m.includes("N87") || m.includes("3C90") || m.includes("3C94") || m.includes("3C96")) return "N87";
    if (m.includes("3C95")) return "3C95";
    if (m.includes("N97") || m.includes("PC95")) return "N97";
    return "N97";
}

function materialMu(materialName) {
    const key = materialAlKey(materialName);
    if (key === "67") return 40;
    if (key === "4F1") return 80;
    if (key === "61") return 125;
    if (key === "52") return 250;
    if (key === "43") return 800;
    if (key === "PC200") return 800;
    if (key === "N49") return 1500;
    if (key === "N87") return 2200;
    return 2300;
}

function dimMm(dim) {
    if (dim == null) return 0;
    if (typeof dim === "number") return dim > 0 && dim < 1 ? dim * 1000 : dim;
    const v = dim.nominal || ((dim.minimum || 0) + (dim.maximum || 0)) / 2 || dim.minimum || dim.maximum || 0;
    return v > 0 && v < 1 ? v * 1000 : v;
}

function isPlanarShapeFamily(shapeInfo, shapeName) {
    const fam = String(shapeInfo?.family || "").toLowerCase();
    if (["planare", "planarel", "planarer", "eq", "lp"].includes(fam)) return true;
    const n = String(shapeName || shapeInfo?.name || "").toUpperCase();
    const erMatch = n.match(/^ER\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
    if (erMatch) return parseFloat(erMatch[2]) < parseFloat(erMatch[3]) * 0.75;
    return /\b(ELP|EQ|ILP)\b/.test(n) ||
        /\/LP\b/.test(n) ||
        /\bE\s*(14\/3\.5\/5|18\/4\/10|22\/6\/16|32\/6\/20|38\/8\/25|43\/10\/28|58\/11\/38|64\/10\/50|102\/20\/38)(?=\/|\b)/.test(n);
}

function estimatePlanarMagnetics(shapeInfo, materialName) {
    if (!shapeInfo || !shapeInfo.dimensions) return null;
    const d = shapeInfo.dimensions;
    const A = dimMm(d.A);
    const B = dimMm(d.B);
    const C = dimMm(d.C);
    const D = dimMm(d.D);
    const E = dimMm(d.E);
    const F = dimMm(d.F);
    const fam = String(shapeInfo.family || "").toLowerCase();
    let Ae = 0;
    if (fam === "planare" || fam === "planarel" || fam === "lp") {
        if (F > 0 && C > 0) Ae = F * C;
    } else if (F > 0) {
        Ae = Math.PI * Math.pow(F / 2, 2);
    }
    if (!(Ae > 0) || !(B > 0)) return null;
    const window = Math.max(0.5, (E > F ? E - F : A - F) / 2);
    const le = 2 * (2 * D + window + B);
    const mu = materialMu(materialName);
    const AL = (MU0 * mu * (Ae * 1e-6) / (le * 1e-3)) * 1e9;
    return { Ae, le, Ve: Ae * le, Amin: Ae * 0.96, al_nH: AL, estimated: true };
}

function resolvePlanarMagnetics(shapeName, shapeInfo, materialName) {
    const keys = planarLookupKeys(shapeName, shapeInfo);
    for (const key of keys) {
        const row = PLANAR_MAGNETICS[key];
        if (!row) continue;
        const alKey = materialAlKey(materialName);
        let al = row.AL[alKey];
        if (!al) {
            const mu = materialMu(materialName);
            al = mu < 600
                ? (MU0 * mu * (row.Ae * 1e-6) / (row.le * 1e-3)) * 1e9
                : (row.AL.N97 || row.AL.N87 || row.AL["3C95"] || 0);
        }
        return { Ae: row.Ae, le: row.le, Ve: row.Ve, Amin: row.Amin, al_nH: al, estimated: false };
    }
    if (isPlanarShapeFamily(shapeInfo, shapeName)) return estimatePlanarMagnetics(shapeInfo, materialName);
    return null;
}

function planarWindowMm(shapeInfo, shapeName) {
    if (!shapeInfo || !shapeInfo.dimensions || !isPlanarShapeFamily(shapeInfo, shapeName)) return null;
    const d = shapeInfo.dimensions;
    const D = dimMm(d.D);
    const E = dimMm(d.E);
    const F = dimMm(d.F);
    const fam = String(shapeInfo.family || "").toLowerCase();
    const name = String(shapeName || shapeInfo.name || "").toUpperCase();
    if ((fam === "rm" || name.includes("ILP")) && E > 0 && F > 0 && F > D) {
        return { width: Math.max(0, (E - F) / 2), height: D > 0 ? D * 2 : 0 };
    }
    if (E > 0 && F > 0 && D > 0 && F > D) {
        return { width: Math.max(0, (E - F) / 2), height: D * 2 };
    }
    return null;
}

module.exports = {
    resolvePlanarMagnetics,
    planarWindowMm,
    isPlanarShapeFamily,
    normalizeShapeKey
};
