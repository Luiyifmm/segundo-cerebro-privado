// referencias_mogrt.jsx — fotogramas de referencia de AE para comparar con XTrainer Effects.
// Uso (ae_run_script): $.evalFile(new File(".../referencias_mogrt.jsx")); return referencias(ARGS);
// ARGS = {paso: 0.25, maxFrames: 24, lista: [{aep, comp, out}]}
// Abre cada copia, guarda PNG cada `paso` s de su comp en `out/fNNN.png` y la cierra SIN guardar.
// Solo copias: nunca guarda nada. ES3.

function referencias(a) {
    var hechos = [], i, k;
    if (app.project && app.project.dirty && !(app.project.file && app.project.file.fsName.indexOf("editor-propio-pruebas") >= 0)) {
        return ["PARADO: el proyecto abierto tiene cambios sin guardar"];
    }
    app.beginSuppressDialogs();
    try {
        for (i = 0; i < a.lista.length; i++) {
            var x = a.lista[i], res = x.out;
            try {
                if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
                var pr = app.open(new File(x.aep));
                var c = null, j, mejor = null;
                for (j = 1; j <= pr.numItems; j++) {
                    var it = pr.item(j);
                    if (it instanceof CompItem) {
                        if (it.name === x.comp) { c = it; break; }
                        if (!mejor || it.numLayers > mejor.numLayers) mejor = it;
                    }
                }
                c = c || mejor;
                if (!c) { hechos.push(res + " ERROR sin comp"); continue; }
                var d = new Folder(x.out);
                if (!d.exists) d.create();
                var n = Math.min(a.maxFrames, Math.floor(c.duration / a.paso + 1e-6));
                for (k = 0; k < n; k++) {
                    var f = new File(x.out + "/f" + ("000" + k).slice(-3) + ".png");
                    if (f.exists) f.remove();
                    c.saveFrameToPng(k * a.paso, f);
                    var tope = 0;
                    while (!f.exists && tope < 400) { $.sleep(50); tope++; }
                }
                hechos.push(res + " " + n + " fotogramas " + c.width + "x" + c.height);
            } catch (e) {
                hechos.push(res + " ERROR " + e);
            }
        }
    } finally {
        try { if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e2) {}
        app.endSuppressDialogs(false);
    }
    return hechos;
}
