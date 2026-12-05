// node --test src/motor/pruebas/motor.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validarGuion } from "../guion/esquema.ts";
import { construirLinea, eventosSfx } from "../guion/tiempo.ts";
import { agrupar } from "../guion/subtitulos.ts";

const lee = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url)));
const muestra = lee("../guiones/mera-exposicion.json");

test("los guiones incluidos son válidos", () => {
  assert.deepEqual(validarGuion(muestra), []);
  assert.deepEqual(validarGuion(lee("./medios.json")), []);
});
test("la duración total es la suma de las escenas y las transiciones no la alargan", () => {
  const l = construirLinea(muestra);
  assert.equal(l.duracion, Math.round(muestra.escenas.reduce((a, s) => a + s.duracion, 0) * 30));
  l.escenas.slice(1).forEach((t, i) => assert.equal(t.desde, l.escenas[i].desde + l.escenas[i].duracion));
});
test("sin duración se estima por la narración; fps configurable", () => {
  const l = construirLinea({ id: "x", fps: 25, escenas: [{ id: "a", tipo: "frase", narracion: "uno dos tres cuatro cinco", texto: { titulo: "x" } }] });
  assert.equal(l.duracion, 75);
});
test("el sonido anclado cae en su palabra y dentro de su escena", () => {
  const l = construirLinea(muestra);
  const t = l.escenas.find((e) => e.escena.id === "asistencia");
  const w = t.palabras.find((p) => p.texto.startsWith("quince"));
  assert.ok(eventosSfx(l).some((e) => e.type === "pop" && Math.abs(e.t - (t.desde + w.desde) / 30) < 0.002));
  assert.ok(w.desde < t.duracion);
});
test("las palabras medidas sustituyen a las estimadas", () => {
  const l = construirLinea(lee("./medios.json"));
  assert.equal(l.escenas[0].medidas, true);
  assert.equal(l.escenas[0].palabras[0].desde, 15);
});
test("subtítulos: ningún fragmento de una sola palabra en medio de una frase", () => {
  for (const t of construirLinea(muestra).escenas)
    for (const g of agrupar(t.palabras)) assert.ok(g.length > 1, g[0]?.texto);
});
test("los errores del guion se explican", () => {
  const e = validarGuion({ id: "x", escenas: [{ id: "a", tipo: "nada" }, { id: "a", tipo: "medio", duracion: 2, recurso: "z" }] }).join(" | ");
  for (const parte of ["no existe", "id repetido", "sin duracion", "sin declarar"]) assert.match(e, new RegExp(parte));
});
