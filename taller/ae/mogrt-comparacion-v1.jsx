// PROPUESTA 24-11 · Plantilla MOGRT "Comparacion Amin v1" (formato COMPARACIONES RÁPIDAS).
// Partes (cada una se enseña u oculta desde Premiere):
//   - dos ETIQUETAS fijas arriba (izquierda / derecha), blancas con sombra;
//   - PREGUNTA en bloque blanco con texto oscuro (se adapta al texto);
//   - VEREDICTO en bloque de color (azul de Amin por defecto), bajo la columna elegida (Izquierda / Centro / Derecha), con entrada "pop".
// Lienzo 2160×3840 (secuencias 4K de Amin), 30 fps, 10 s. Dentro de la zona segura de IG (y 480–3160, x 0–1950 en 4K).
// Uso desde el MCP de AE:  $.evalFile("/Users/luiyi/Videos-Remotion/ae/mogrt-comparacion-v1.jsx"); return construirComparacion(ARGS);
// ARGS: {"dir":"/Users/luiyi/Videos-Remotion/clientes/_plantillas","nombre":"Comparacion Amin v1","exportar":true}
// NO cierra proyectos abiertos: se niega si el proyecto actual tiene cambios sin guardar.
function construirComparacion(A) {
  var out = [];
  var DIR = (A && A.dir) || "/Users/luiyi/Videos-Remotion/clientes/_plantillas";
  var NOM = (A && A.nombre) || "Comparacion Amin v1";
  if (app.project.file !== null || app.project.numItems > 0) return "ERROR: hace falta un proyecto nuevo, sin título y vacío (no toco proyectos con contenido)";
  var W = 2160, H = 3840, XL = 583, XR = 1577, XC = 1080;
  var comp = app.project.items.addComp(NOM, W, H, 1, 10, 30);
  var CT = 'thisComp.layer("CONTROL").effect';

  // ---------- CONTROL ----------
  var ctrl = comp.layers.addNull(10); ctrl.name = "CONTROL"; ctrl.enabled = false; ctrl.label = 1;
  // tras cada addProperty las referencias caducan: se vuelve a pedir el grupo cada vez
  function FX() { return ctrl.property("ADBE Effect Parade"); }
  function slider(n, v) { FX().addProperty("ADBE Slider Control").name = n; FX().property(n).property(1).setValue(v); }
  function check(n, v) { FX().addProperty("ADBE Checkbox Control").name = n; FX().property(n).property(1).setValue(v); }
  function color(n, c) { FX().addProperty("ADBE Color Control").name = n; FX().property(n).property(1).setValue(c); }
  color("Color veredicto", [0.118, 0.545, 1, 1]);
  color("Color texto veredicto", [1, 1, 1, 1]);
  check("Mostrar etiquetas", 1);
  check("Mostrar pregunta", 1);
  check("Mostrar veredicto", 1);
  // el desplegable pierde el nombre al cambiar sus opciones: se busca por posición y se nombra después
  FX().addProperty("ADBE Dropdown Control"); var iDD = FX().numProperties;
  FX().property(iDD).property(1).setPropertyParameters(["Izquierda", "Centro", "Derecha"]);
  FX().property(iDD).name = "Lado veredicto";
  FX().property("Lado veredicto").property(1).setValue(3);
  slider("Altura etiquetas", 50);
  slider("Altura bloques", 50);
  slider("Tamano", 50);
  check("Animacion", 1);
  slider("Duracion entrada", 6);
  slider("Retraso veredicto", 0);

  // ---------- utilidades ----------
  function texto(nombre, contenido, fuente, tam, col) {
    var l = comp.layers.addText(contenido); l.name = nombre; l.label = 2;
    var p = l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value;
    d.resetCharStyle(); d.font = fuente; d.fontSize = tam; d.tracking = -10; d.fillColor = col; d.applyFill = true; d.applyStroke = false;
    d.justification = ParagraphJustification.CENTER_JUSTIFY; p.setValue(d);
    // ancla en el centro de la caja del texto, para que crezca desde el centro
    l.property("ADBE Transform Group").property("ADBE Anchor Point").expression = 'r = sourceRectAtTime(time, false); [r.left + r.width / 2, r.top + r.height / 2]';
    return l;
  }
  function relleno(l, exprColor) {
    var f = l.property("ADBE Effect Parade").addProperty("ADBE Fill");
    l.property("ADBE Effect Parade").property("ADBE Fill").property("ADBE Fill-0002").expression = exprColor;
  }
  function sombra(l, op, dist, blur) {
    l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
    var ds = l.property("ADBE Effect Parade").property("ADBE Drop Shadow");
    ds.property("ADBE Drop Shadow-0002").setValue(op); ds.property("ADBE Drop Shadow-0003").setValue(180);
    ds.property("ADBE Drop Shadow-0004").setValue(dist); ds.property("ADBE Drop Shadow-0005").setValue(blur);
  }
  // bloque redondeado que sigue a una capa de texto (tamaño = texto + margen)
  function bloque(nombre, capaTexto, exprColor, padX, padY, radio) {
    var s = comp.layers.addShape(); s.name = nombre; s.label = 8;
    var g = s.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"); g.name = "Bloque";
    var v = g.property("ADBE Vectors Group");
    var rc = v.addProperty("ADBE Vector Shape - Rect");
    rc.property("ADBE Vector Rect Size").expression = 'r = thisComp.layer("' + capaTexto + '").sourceRectAtTime(time, false); [r.width + ' + (2 * padX) + ', r.height + ' + (2 * padY) + ']';
    rc.property("ADBE Vector Rect Roundness").setValue(radio);
    var fl = v.addProperty("ADBE Vector Graphic - Fill");
    fl.property("ADBE Vector Fill Color").expression = exprColor;
    s.moveAfter(comp.layer(capaTexto));
    return s;
  }
  // expresión de tiempo común: t desde la entrada (más un retraso en fotogramas)
  function t0(retraso) { return 'on = ' + CT + '("Animacion")(1) == 1; fd = thisComp.frameDuration; D = Math.max(1, ' + CT + '("Duracion entrada")(1)) * fd; t = time - inPoint - (' + retraso + ') * fd;'; }
  var K = CT + '("Tamano")(1) / 50';

  // ---------- ETIQUETAS ----------
  var eL = texto("TEXTO · etiqueta izquierda", "Pobre", "SFProDisplay-Bold", 120, [1, 1, 1]);
  var eR = texto("TEXTO · etiqueta derecha", "Rico", "SFProDisplay-Bold", 120, [1, 1, 1]);
  var EY = 640;
  var LIS = [[eL, XL], [eR, XR]];
  for (var i = 0; i < 2; i++) {
    var l = LIS[i][0], tr = l.property("ADBE Transform Group");
    tr.property("ADBE Position").expression = t0(0) + ' e = on ? easeOut(t, 0, D * 1.3, 0, 1) : 1; [' + LIS[i][1] + ', ' + EY + ' + (50 - ' + CT + '("Altura etiquetas")(1)) * 40 + (1 - e) * 24]';
    tr.property("ADBE Scale").expression = 'k = ' + K + ' * 100; [k, k]';
    tr.property("ADBE Opacity").expression = t0(0) + ' ' + CT + '("Mostrar etiquetas")(1) == 1 ? (on ? ease(t, 0, D, 0, 100) : 100) : 0';
    sombra(l, 150, 6, 30);
  }

  // ---------- PREGUNTA ----------
  var PY = 2250;
  var pT = texto("TEXTO · pregunta", "¿Viajar en business?", "SFProDisplay-Bold", 104, [0.08, 0.08, 0.08]);
  var pB = bloque("FORMA · bloque pregunta", pT.name, '[1, 1, 1, 1]', 56, 34, 34);
  var posP = 'e = on ? easeOut(t, 0, D * 1.3, 0, 1) : 1; [' + XC + ', ' + PY + ' + (50 - ' + CT + '("Altura bloques")(1)) * 40 + (1 - e) * 30]';
  var opP = CT + '("Mostrar pregunta")(1) == 1 ? (on ? ease(t, 0, D, 0, 100) : 100) : 0';
  var LP = [pT, pB];
  for (i = 0; i < 2; i++) {
    var tp = LP[i].property("ADBE Transform Group");
    tp.property("ADBE Position").expression = t0(0) + ' ' + posP;
    tp.property("ADBE Scale").expression = 'k = ' + K + ' * 100; [k, k]';
    tp.property("ADBE Opacity").expression = t0(0) + ' ' + opP;
  }
  sombra(pB, 90, 10, 50);

  // ---------- VEREDICTO ----------
  var vT = texto("TEXTO · veredicto", "de rico", "SFProDisplay-Bold", 120, [1, 1, 1]);
  relleno(vT, CT + '("Color texto veredicto")(1)');
  var vB = bloque("FORMA · bloque veredicto", vT.name, CT + '("Color veredicto")(1)', 60, 36, 36);
  var VY = 2470;
  var xV = 'lado = ' + CT + '("Lado veredicto")(1); x = lado == 1 ? ' + XL + ' : (lado == 2 ? ' + XC + ' : ' + XR + ');';
  var R = CT + '("Retraso veredicto")(1)';
  var LV = [vT, vB];
  for (i = 0; i < 2; i++) {
    var tv = LV[i].property("ADBE Transform Group");
    tv.property("ADBE Position").expression = xV + ' ' + t0(R) + ' [x, ' + VY + ' + (50 - ' + CT + '("Altura bloques")(1)) * 40]';
    // pop: de 82 % a 100 % con un pequeño rebase
    tv.property("ADBE Scale").expression = t0(R) + ' k = ' + K + ' * 100; if (on) { u = easeOut(t, 0, D * 1.4, 0, 1); k = k * (0.82 + 0.18 * u + 0.04 * Math.sin(Math.min(1, Math.max(0, t / (D * 1.4))) * Math.PI)); } [k, k]';
    tv.property("ADBE Opacity").expression = t0(R) + ' ' + CT + '("Mostrar veredicto")(1) == 1 ? (on ? ease(t, 0, D * 0.6, 0, 100) : 100) : 0';
  }
  sombra(vB, 110, 10, 50);

  // ---------- Propiedades esenciales (lo que se ve en Premiere) ----------
  var n = 0;
  function egp(prop, nombre) { if (prop.canAddToMotionGraphicsTemplate(comp)) { prop.addToMotionGraphicsTemplateAs(comp, nombre); n++; } else out.push("no se puede añadir: " + nombre); }
  function TD(l) { return l.property("ADBE Text Properties").property("ADBE Text Document"); }
  function C(nm) { return FX().property(nm).property(1); }
  egp(TD(eL), "Etiqueta izquierda");
  egp(TD(eR), "Etiqueta derecha");
  egp(TD(pT), "Pregunta");
  egp(TD(vT), "Veredicto");
  egp(C("Color veredicto"), "Color del veredicto");
  egp(C("Color texto veredicto"), "Color del texto del veredicto");
  egp(C("Lado veredicto"), "Lado del veredicto");
  egp(C("Mostrar etiquetas"), "Mostrar etiquetas");
  egp(C("Mostrar pregunta"), "Mostrar pregunta");
  egp(C("Mostrar veredicto"), "Mostrar veredicto");
  egp(C("Retraso veredicto"), "Retraso del veredicto (fotogramas)");
  egp(C("Altura etiquetas"), "Altura etiquetas (50 = normal, mas = sube)");
  egp(C("Altura bloques"), "Altura bloques (50 = normal, mas = sube)");
  egp(C("Tamano"), "Tamano (50 = normal)");
  egp(C("Animacion"), "Animacion de entrada");
  egp(C("Duracion entrada"), "Duracion de la entrada (fotogramas)");
  comp.motionGraphicsTemplateName = NOM;
  comp.openInViewer();
  comp.time = 1;

  // errores de expresión
  var errs = [];
  for (var li = 1; li <= comp.numLayers; li++) {
    var L = comp.layer(li), tg = L.property("ADBE Transform Group");
    var ps = ["ADBE Anchor Point", "ADBE Position", "ADBE Scale", "ADBE Opacity"];
    for (var k = 0; k < ps.length; k++) { var pp = tg.property(ps[k]); if (pp.expression != "" && pp.expressionError != "") errs.push(L.name + "/" + ps[k] + ": " + pp.expressionError); }
  }
  out.push("controles en Premiere: " + n, "errores de expresión: " + (errs.length ? errs.join(" ; ") : 0));

  new Folder(DIR).create();
  var aep = new File(DIR + "/" + NOM + ".aep");
  if (aep.exists) return "ERROR: ya existe " + aep.fsName + " (no sobrescribo)";
  app.project.save(aep);
  out.push("guardado: " + aep.fsName);
  if (A && A.exportar) {
    var mg = new File(DIR + "/" + NOM + ".mogrt");
    if (mg.exists) { out.push("NO exportado: ya existe " + mg.fsName); }
    else { var ok = comp.exportAsMotionGraphicsTemplate(false, DIR); out.push("exportado: " + ok + " · existe: " + mg.exists); }
  }
  return out.join(" | ");
}
