// glow_pruebas.jsx — pruebas controladas del efecto Resplandor (ADBE Glo2) en AE, para escribir su
// especificación de comportamiento (sala limpia: aquí solo se observa la salida; el código va en otra tarea).
// Uso (ae_run_script): $.evalFile(new File(".../glow_pruebas.jsx")); return glowPruebas(ARGS);
// ARGS = {out: "<carpeta>", sujeto: "cuadro"|"linea"|"texto", casos: [{nombre, params: {"ADBE Glo2-0002": 50, ...}}]}
// Trabaja en un proyecto NUEVO sin guardar (el llamador decide qué hacer con el abierto). ES3.

function glowParams() {
    var c = app.project.items.addComp("_lista", 100, 100, 1, 1, 30);
    var s = c.layers.addSolid([1, 1, 1], "x", 10, 10, 1);
    var e = s.property("ADBE Effect Parade").addProperty("ADBE Glo2");
    var out = [], i;
    for (i = 1; i <= e.numProperties; i++) {
        var p = e.property(i), v = "";
        try { v = String(p.value); } catch (x) {}
        out.push(i + " | " + p.matchName + " | " + p.name + " | " + v);
    }
    c.remove();
    return out;
}

function glowPruebas(a) {
    var d = new Folder(a.out);
    if (!d.exists) d.create();
    var c = app.project.items.addComp("GLOW", 1920, 1080, 1, 1, 30);
    c.resolutionFactor = [1, 1];
    var capa;
    if (a.sujeto === "texto") {
        capa = c.layers.addText("GLOW");
        var td = capa.property("ADBE Text Properties").property("ADBE Text Document");
        var doc = td.value;
        doc.font = "Helvetica-Bold"; doc.fontSize = 240; doc.fillColor = [1, 1, 1];
        doc.applyFill = true; doc.applyStroke = false; doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        td.setValue(doc);
        capa.property("ADBE Transform Group").property("ADBE Position").setValue([960, 620]);
    } else if (a.sujeto === "rampa") {
        // franja 1600x200 que va de negro (izq.) a blanco (der.): sirve para ver el umbral
        capa = c.layers.addSolid([1, 1, 1], "rampa", 1600, 200, 1);
        var r = capa.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        r.property("ADBE Ramp-0001").setValue([160, 100]);
        r.property("ADBE Ramp-0002").setValue([0, 0, 0, 1]);
        r.property("ADBE Ramp-0003").setValue([1760, 100]);
        r.property("ADBE Ramp-0004").setValue([1, 1, 1, 1]);
    } else if (a.sujeto === "gris") {
        capa = c.layers.addSolid([a.nivel, a.nivel, a.nivel], "gris", 300, 300, 1);
    } else if (a.sujeto === "rojo") {
        capa = c.layers.addSolid([1, 0.2, 0.1], "rojo", 300, 300, 1);
    } else if (a.sujeto === "linea") {
        capa = c.layers.addSolid([1, 1, 1], "linea", 1200, 4, 1);
    } else {
        capa = c.layers.addSolid([1, 1, 1], "cuadro", 300, 300, 1);
    }
    if (a.fondo) {
        // fondo liso debajo (otra capa), para que se distingan operaciones y modos de composición
        var fo = c.layers.addSolid(a.fondo, "fondo", 1920, 1080, 1);
        fo.moveToEnd();
    }
    var e = capa.property("ADBE Effect Parade").addProperty("ADBE Glo2");
    var hechos = [], i, k;
    for (i = 0; i < a.casos.length; i++) {
        var caso = a.casos[i];
        // volver a buscar el efecto (las referencias caducan tras cambios)
        e = capa.property("ADBE Effect Parade").property("ADBE Glo2");
        for (k in caso.params) {
            if (caso.params.hasOwnProperty(k)) e.property(k).setValue(caso.params[k]);
        }
        var f = new File(a.out + "/" + caso.nombre + ".png");
        if (f.exists) f.remove();
        c.saveFrameToPng(0, f);
        var tope = 0;
        while (!f.exists && tope < 400) { $.sleep(50); tope++; }
        hechos.push(caso.nombre + (f.exists ? " ok" : " SIN PNG"));
        // restaurar valores por defecto para el siguiente caso
        capa.property("ADBE Effect Parade").property("ADBE Glo2").remove();
        e = capa.property("ADBE Effect Parade").addProperty("ADBE Glo2");
    }
    return hechos;
}
