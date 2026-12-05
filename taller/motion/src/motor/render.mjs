#!/usr/bin/env node
// Guion → MP4 H.264 + sonidos reales + máster + hoja de fotogramas.
// Uso (desde motion/):  node src/motor/render.mjs src/motor/guiones/x.json [--sin-sfx] [--solo-validar] [--escena id]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { archivosDelGuion, validarGuion } from "./guion/esquema.ts";
import { construirLinea, eventosSfx } from "./guion/tiempo.ts";

const args = process.argv.slice(2);
const opcion = (n) => args.includes(n);
const idEscena = opcion("--escena") ? args[args.indexOf("--escena") + 1] : null;
const ruta = args.find((a) => a.endsWith(".json"));
const fallo = (m) => { console.error(`ERROR: ${m}`); process.exit(1); };
if (!ruta) fallo("uso: node src/motor/render.mjs <guion.json> [--sin-sfx] [--solo-validar] [--escena id]");

const MOTION = resolve(import.meta.dirname, "../..");
const PUBLICO = join(MOTION, "public/motor");
const guion = JSON.parse(readFileSync(ruta, "utf8"));
const errores = validarGuion(guion);
if (errores.length) fallo("guion no válido:\n - " + errores.join("\n - "));
const faltan = archivosDelGuion(guion).filter((a) => !existsSync(join(PUBLICO, a)));
if (faltan.length) fallo("faltan archivos en public/motor: " + faltan.join(", "));
const linea = construirLinea(guion);
const escena = idEscena ? linea.escenas.find((t) => t.escena.id === idEscena) : null;
if (idEscena && !escena) fallo(`no existe la escena ${idEscena}`);
console.log(`Guion válido · ${linea.escenas.length} escenas · ${(linea.duracion / linea.fps).toFixed(2)} s`);
const sinMedir = linea.escenas.filter((t) => t.palabras.length && !t.medidas).length;
if (sinMedir) console.log(`AVISO: ${sinMedir} escenas con tiempos de palabra ESTIMADOS (no hay voz medida).`);
if (opcion("--solo-validar")) process.exit(0);

// recursos propios del motor que no viven en git
mkdirSync(join(PUBLICO, "fuentes"), { recursive: true });
mkdirSync(join(PUBLICO, "texturas"), { recursive: true });
for (const f of ["CormorantGaramond-Medium", "CormorantGaramond-MediumItalic", "Inter-Regular", "Inter-Medium", "Inter-SemiBold"]) {
  const destino = join(PUBLICO, "fuentes", `${f}.ttf`);
  if (!existsSync(destino)) copyFileSync(join(homedir(), "Library/Fonts", `${f}.ttf`), destino);
}
const run = (cmd, a, cwd = MOTION) => execFileSync(cmd, a, { cwd, stdio: "inherit" });
const grano = join(PUBLICO, "texturas/grano.png");
if (!existsSync(grano)) run("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "color=c=gray:s=1280x2200", "-vf", "noise=alls=60:allf=u:all_seed=7,format=gray", "-frames:v", "1", grano]);

const nombre = idEscena ? `${guion.id}--${idEscena}` : guion.id;
const salida = join(MOTION, "out/motor", nombre);
mkdirSync(salida, { recursive: true });
const props = join(salida, "props.json");
writeFileSync(props, JSON.stringify({ guion }));
const bruto = join(salida, "render.mp4");
const final = join(salida, `${nombre}.mp4`);
const rango = escena ? [`--frames=${escena.desde}-${escena.desde + escena.duracion - 1}`] : [];
run("npx", ["remotion", "render", "src/motor/index.ts", "Guion", bruto, `--props=${props}`, "--public-dir=public/motor",
  "--codec=h264", "--crf=18", "--pixel-format=yuv420p", "--color-space=bt709", "--log=warn", ...rango]);

let actual = bruto;
const eventos = eventosSfx(linea);
if (!opcion("--sin-sfx") && !idEscena && eventos.length) {
  const skill = join(homedir(), ".claude/skills/real-sfx");
  const [ev, cues, conSfx] = ["eventos.json", "cues.json", "con-sfx.mp4"].map((f) => join(salida, f));
  writeFileSync(ev, JSON.stringify(eventos, null, 1));
  run("python3", ["scripts/from_cues.py", ev, "--video", bruto, "--out", cues, "--ui", "library"], skill);
  run("python3", ["scripts/mix.py", cues, "--out", conSfx, ...(guion.voz ? ["--voice-safe"] : [])], skill);
  actual = conSfx;
}
// Máster a -14 LUFS solo con voz o música: un vídeo de solo efectos quedaría atronador.
const masterizar = Boolean(guion.voz || guion.musica) && !idEscena;
run("ffmpeg", ["-v", "error", "-y", "-i", actual, "-map", "0:v", "-map", "0:a?", "-c:v", "copy",
  ...(masterizar ? ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000"] : []), "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", final]);
rmSync(bruto, { force: true });

// hoja de control: tres momentos por escena
const marcas = (escena ? [escena] : linea.escenas).flatMap((t) =>
  [0.2, 0.55, 0.92].map((p) => t.desde - (escena ? t.desde : 0) + Math.floor(t.duracion * p)));
const hoja = join(salida, "hoja.png");
run("ffmpeg", ["-v", "error", "-y", "-i", final, "-vf",
  `select='${marcas.map((n) => `eq(n\\,${n})`).join("+")}',scale=270:480,tile=${escena ? "3x1" : `6x${Math.ceil(marcas.length / 6)}`}:padding=6:color=0x777777`,
  "-frames:v", "1", "-fps_mode", "vfr", hoja]);
console.log(`\nLISTO\n  ${final}\n  ${hoja}`);
