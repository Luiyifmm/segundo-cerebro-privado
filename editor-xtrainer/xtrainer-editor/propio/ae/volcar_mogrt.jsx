// volcar_mogrt.jsx — describe el .aep de un MOGRT (copia) como JSON para convertirlo a .fcgt.
// Uso (ae_run_script): $.evalFile(new File(".../volcar_mogrt.jsx")); return volcarLote(ARGS);
// ARGS = [{aep, comp, out}]  → abre cada copia, vuelca la comp principal (y sus precomps) a `out`.
// Solo lee: no guarda ningún proyecto. ES3 (sin JSON nativo garantizado: serializador propio).

var VM = {};

VM.str = function (v) {
    var t = typeof v, i, out, k;
    if (v === null || v === undefined) return "null";
    if (t === "number") return isFinite(v) ? String(Math.round(v * 10000) / 10000) : "null";
    if (t === "boolean") return v ? "true" : "false";
    if (t === "string") {
        out = '"';
        for (i = 0; i < v.length; i++) {
            var c = v.charAt(i), n = v.charCodeAt(i);
            if (c === '"' || c === "\\") out += "\\" + c;
            else if (n < 32) out += "\\u" + ("0000" + n.toString(16)).slice(-4);
            else out += c;
        }
        return out + '"';
    }
    if (v instanceof Array) {
        out = [];
        for (i = 0; i < v.length; i++) out.push(VM.str(v[i]));
        return "[" + out.join(",") + "]";
    }
    out = [];
    for (k in v) if (v.hasOwnProperty(k)) out.push(VM.str(k) + ":" + VM.str(v[k]));
    return "{" + out.join(",") + "}";
};

VM.val = function (p, v) {
    if (v === null || v === undefined) return null;
    if (p.propertyValueType === PropertyValueType.TEXT_DOCUMENT) {
        var d = {};
        try { d.text = v.text; } catch (e) {}
        try { d.font = v.font; } catch (e) {}
        try { d.fontSize = v.fontSize; } catch (e) {}
        try { d.applyFill = v.applyFill; if (v.applyFill) d.fillColor = v.fillColor; } catch (e) {}
        try { d.applyStroke = v.applyStroke; if (v.applyStroke) { d.strokeColor = v.strokeColor; d.strokeWidth = v.strokeWidth; } } catch (e) {}
        try { d.tracking = v.tracking; } catch (e) {}
        try { d.leading = v.leading; } catch (e) {}
        try { d.justification = String(v.justification); } catch (e) {}
        try { d.allCaps = v.allCaps; } catch (e) {}
        try { d.fauxBold = v.fauxBold; } catch (e) {}
        try { d.boxText = v.boxText; if (v.boxText) d.boxTextSize = v.boxTextSize; } catch (e) {}
        return d;
    }
    if (p.propertyValueType === PropertyValueType.SHAPE) return "path";
    if (p.propertyValueType === PropertyValueType.CUSTOM_VALUE || p.propertyValueType === PropertyValueType.NO_VALUE) return null;
    if (p.propertyValueType === PropertyValueType.LAYER_INDEX || p.propertyValueType === PropertyValueType.MASK_INDEX) return v;
    return v;
};

VM.ease = function (arr) {
    var o = [], i;
    for (i = 0; i < arr.length; i++) o.push([arr[i].speed, arr[i].influence]);
    return o;
};

// Una propiedad: valor, keys y expresión.
VM.prop = function (p) {
    var r = { m: p.matchName, n: p.name }, i;
    try { r.v = VM.val(p, p.value); } catch (e) {}
    if (p.numKeys > 0) {
        r.keys = [];
        for (i = 1; i <= p.numKeys; i++) {
            var k = { t: p.keyTime(i) };
            try { k.v = VM.val(p, p.keyValue(i)); } catch (e) {}
            try { k.ii = String(p.keyInInterpolationType(i)); k.oi = String(p.keyOutInterpolationType(i)); } catch (e) {}
            try { k.ie = VM.ease(p.keyInTemporalEase(i)); k.oe = VM.ease(p.keyOutTemporalEase(i)); } catch (e) {}
            r.keys.push(k);
        }
    }
    try { if (p.expressionEnabled && p.expression) r.expr = p.expression; } catch (e) {}
    return r;
};

// Grupo: solo lo útil (propiedades cambiadas, animadas o con expresión; dentro de efectos y animadores, todo).
VM.group = function (g, todo, depth) {
    var r = { m: g.matchName, n: g.name, c: [] }, i;
    if (depth > 12) return r;
    try { if (g.enabled === false) r.off = true; } catch (e) {}
    for (i = 1; i <= g.numProperties; i++) {
        var p = g.property(i);
        if (!p) continue;
        if (p.propertyType === PropertyType.PROPERTY) {
            var keep = todo || p.matchName === "ADBE Text Document";
            try { keep = keep || p.numKeys > 0 || (p.expressionEnabled && p.expression) || p.isModified; } catch (e) {}
            if (keep) r.c.push(VM.prop(p));
        } else {
            var sub = VM.todoDentro(p.matchName) || todo;
            var gg = VM.group(p, sub, depth + 1);
            if (gg.c.length) r.c.push(gg);
        }
    }
    return r;
};

VM.todoDentro = function (m) {
    return m === "ADBE Effect Parade";
};

VM.layer = function (l, comps) {
    var r = { i: l.index, name: l.name, tin: l.inPoint, tout: l.outPoint, start: l.startTime, on: l.enabled };
    r.kind = "av";
    if (l.property("ADBE Text Properties")) r.kind = "text";
    else if (l.property("ADBE Root Vectors Group")) r.kind = "shape";
    else if (l.property("ADBE Camera Options Group")) r.kind = "camera";
    else if (l.property("ADBE Light Options Group")) r.kind = "light";
    try { if (l.nullLayer) r.kind = "null"; } catch (e) {}
    try { if (l.adjustmentLayer) r.adjustment = true; } catch (e) {}
    try { if (l.threeDLayer) r.threeD = true; } catch (e) {}
    try { if (l.parent) r.parent = l.parent.index; } catch (e) {}
    try { r.blend = String(l.blendingMode); } catch (e) {}
    try { if (l.hasTrackMatte) r.matte = String(l.trackMatteType); } catch (e) {}
    try { if (l.isTrackMatte) r.isMatte = true; } catch (e) {}
    try { if (l.timeRemapEnabled) r.timeRemap = true; } catch (e) {}
    try { if (l.motionBlur) r.motionBlur = true; } catch (e) {}
    try {
        if (l.source) {
            if (l.source instanceof CompItem) { r.precomp = l.source.name; comps.push(l.source); }
            else if (l.source.mainSource instanceof SolidSource) { r.solid = l.source.mainSource.color; r.size = [l.source.width, l.source.height]; }
            else if (l.source.file) { r.file = l.source.file.fsName; }
        }
    } catch (e) {}
    r.props = VM.group(l, false, 0).c;
    return r;
};

VM.comp = function (c) {
    var r = { name: c.name, w: c.width, h: c.height, fps: c.frameRate, dur: c.duration, layers: [], precomps: {} }, i, cola = [], hechas = {};
    try { r.renderer = c.renderer; } catch (e) {}
    try {
        r.essential = [];
        for (i = 0; i < c.motionGraphicsTemplateControllerCount; i++) r.essential.push(c.getMotionGraphicsTemplateControllerName(i + 1));
    } catch (e) {}
    for (i = 1; i <= c.numLayers; i++) r.layers.push(VM.layer(c.layer(i), cola));
    var tope = 0;
    while (cola.length && tope < 200) {
        tope++;
        var pc = cola.shift();
        if (hechas[pc.id]) continue;
        hechas[pc.id] = true;
        var d = { w: pc.width, h: pc.height, dur: pc.duration, layers: [] };
        for (i = 1; i <= pc.numLayers; i++) d.layers.push(VM.layer(pc.layer(i), cola));
        r.precomps[pc.name] = d;
    }
    return r;
};

VM.buscarComp = function (nombre) {
    var i, mejor = null;
    for (i = 1; i <= app.project.numItems; i++) {
        var it = app.project.item(i);
        if (it instanceof CompItem) {
            if (it.name === nombre) return it;
            if (!mejor || it.numLayers > mejor.numLayers) mejor = it;
        }
    }
    return mejor;
};

function volcarLote(lista) {
    var hechos = [], i;
    // guardia: nunca cerrar un proyecto ajeno con cambios sin guardar
    if (app.project && app.project.dirty && !(app.project.file && app.project.file.fsName.indexOf("editor-propio-pruebas") >= 0)) {
        return ["PARADO: hay un proyecto con cambios sin guardar abierto (" + (app.project.file ? app.project.file.name : "sin título") + ")"];
    }
    app.beginSuppressDialogs();
    try {
        for (i = 0; i < lista.length; i++) {
            var x = lista[i], res;
            try {
                // cerrar SIN guardar lo abierto (las copias salen «convertidas» y AE pediría guardar)
                if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
                var fa = new File(x.aep);
                var pr = app.open(fa);
                // un .aep de otra versión se abre «(convertido)», sin archivo: vale lo que devuelve open
                if (!pr || pr.numItems === 0 || (pr.file && pr.file.fsName !== fa.fsName)) {
                    res = { error: "no se abrió " + x.aep };
                } else {
                    var c = VM.buscarComp(x.comp);
                    res = c ? VM.comp(c) : { error: "sin comp" };
                }
            } catch (e) {
                res = { error: String(e) };
            }
            var f = new File(x.out);
            f.encoding = "UTF-8";
            f.open("w");
            f.write(VM.str(res));
            f.close();
            hechos.push(x.out + (res.error ? " ERROR " + res.error : ""));
        }
    } finally {
        try { if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e) {}
        app.endSuppressDialogs(false);
    }
    return hechos;
}
