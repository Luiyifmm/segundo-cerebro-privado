#!/usr/bin/env python3
"""Subtitulador propio: frases cortas + palabra clave elegida sola (prototipo; pasará al motor).

Uso: subtitular.py <proyecto.fcproj> <salida.jsonl> [--max-car 18] [--gap-clave 2.5]
Lee las palabras de la secuencia YA CORTADA (`transcript.inspect`), las agrupa en subtítulos de una
línea y elige como mucho UNA palabra clave por frase. La clave va en su propia línea (`<b>…</b>`), que
el estilo pinta grande y en color. Escribe órdenes para `filmcraft-cli run`: borrar los subtítulos de
C1 y crear los nuevos.

Puntuación de la clave (heurística, sin IA externa):
  palabra de contenido (no vacía, ≥ 4 letras)                      base 1
  se repite en el vídeo (el tema: «pobre», «rico»)                 +0,5 por vez (máx. +3)
  cierra la frase o la cláusula (antes de , . ? !)                 +0,8
  número o cifra                                                    +1
  confianza baja de la transcripción                               ×0,6
Se elige si puntúa ≥ 2 y han pasado ≥ --gap-clave s desde la anterior.
"""
import argparse, json, os, re, subprocess, sys, unicodedata
from collections import Counter

CLI = os.path.expanduser("~/Videos-Remotion/editor-propio/target/release/filmcraft-cli")
TPS = 254_016_000_000
VACIAS = set("""a al algo algún alguna alguno algunos ante antes aquí así aun aún bajo bien cada casi como con contra cual cuales
cuando de del desde donde dos e el él ella ellas ellos en entre era eran es esa esas ese eso esos esta está estaba estado están
estar este esto estos estás fue fueron ha había han has hasta hay he la las le les lo los más me mi mis mismo mucho muy nada ni
no nos nosotros o os otra otro para pero poco por porque puede pueden puedes que qué quien se sea ser si sí sido sin sino sobre
son su sus también tan tanto te tener tengo tenía ti tiene tienen tienes todo todos tu tú tus un una uno unos usted va vamos
van vas y ya yo hacer hace hacen eres soy estoy quieres quiere quiero""".split())

a = argparse.ArgumentParser()
a.add_argument("proyecto"); a.add_argument("salida")
a.add_argument("--max-car", type=int, default=18)
a.add_argument("--gap-clave", type=float, default=1.5)
a.add_argument("--pista", default="C1")
a.add_argument("--fps", type=float, default=30.0)
o = a.parse_args()


def cli(*args):
    r = subprocess.run([CLI, "--project", o.proyecto, "--compact", *args], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"filmcraft-cli: {r.stderr.strip()[:300]}")
    return json.loads(r.stdout)


def norm(t):
    t = unicodedata.normalize("NFC", t.lower())
    return re.sub(r"^[^\w]+|[^\w]+$", "", t)


words = cli("exec", "transcript.inspect", "{}")["words"]
if not words:
    sys.exit("la secuencia no tiene transcripción")
for w in words:
    w["s"], w["e"], w["n"] = w["start"] / TPS, w["end"] / TPS, norm(w["text"])
cuenta = Counter(w["n"] for w in words if w["n"] not in VACIAS)

# 1) Frases (cortan . ? !) y puntuación de cada palabra.
frases, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[.?!]$", w["text"]):
        frases.append(cur); cur = []
if cur:
    frases.append(cur)

claves_t = []
for fr in frases:
    cands = []
    for i, w in enumerate(fr):
        n = w["n"]
        if n in VACIAS or (len(n) < 4 and not n.isdigit()):
            continue
        sc = 1.0
        if cuenta[n] >= 2:
            sc += min(3.0, 0.5 * cuenta[n])  # cuanto más se repite, más es el tema
        if re.search(r"[,.?!]$", w["text"]) or i == len(fr) - 1:
            sc += 0.8
        if n.isdigit():
            sc += 1.0
        if w.get("confidence", 1) < 0.5:
            sc *= 0.6
        if sc >= 2:
            cands.append((sc, w))
    # hasta 2 por frase (contrastes «del pobre … del rico»), separadas ≥ gap y nunca la misma palabra
    elegidas = []
    for sc, w in sorted(cands, key=lambda x: -x[0]):
        if len(elegidas) == 2:
            break
        if any(abs(w["s"] - t) < o.gap_clave for t in claves_t) or any(w["n"] == e["n"] for e in elegidas):
            continue
        elegidas.append(w); claves_t.append(w["s"])
    for w in elegidas:
        w["clave"] = True

# 2) Subtítulos: una línea ≤ max-car; la clave cierra su subtítulo en su propia línea.
subs, linea = [], []
def cerrar(clave=None):
    global linea
    if not linea and not clave:
        return
    blanco = " ".join(w["text"] for w in linea)
    partes = ([blanco] if blanco else []) + ([f"<b>{re.sub(r'[,.;:]+$', '', clave['text'])}</b>"] if clave else [])
    todos = linea + ([clave] if clave else [])
    subs.append({"text": "\n".join(partes), "s": todos[0]["s"], "e": todos[-1]["e"], "clave": bool(clave)})
    linea = []

for w in words:
    if w.get("clave"):
        cerrar(w)
        continue
    cand = " ".join(x["text"] for x in linea + [w])
    hueco = linea and w["s"] - linea[-1]["e"] > 0.4
    if linea and (len(cand) > o.max_car or hueco):
        cerrar()
    linea.append(w)
    if re.search(r"[,.?!]$", w["text"]):
        cerrar()
cerrar()

# 3) Rejilla de fotogramas y continuidad: cada subtítulo dura hasta el siguiente si el hueco es corto
#    (sin parpadeos), sin solaparse nunca.
import math
fps = o.fps
for s in subs:
    s["f0"] = math.floor(s["s"] * fps + 1e-6)
for i, s in enumerate(subs):
    f_fin = math.ceil(s["e"] * fps - 1e-6)
    sig = subs[i + 1]["f0"] if i + 1 < len(subs) else None
    if sig is not None:
        f_fin = sig if sig - f_fin < round(0.5 * fps) else f_fin + round(0.15 * fps)
        f_fin = min(f_fin, sig)
    s["f1"] = max(f_fin, s["f0"] + 1)
for s in subs:
    s["s"], s["e"] = s["f0"] / fps, s["f1"] / fps

existentes = [c["id"] for t in cli("exec", "captions.list", "{}")["tracks"] for c in t["captions"]]
L = []
if existentes:
    L.append({"id": "captions.delete", "params": {"captions": existentes, "ripple": False}})
for s in subs:
    L.append({"id": "captions.add", "params": {"track": o.pista, "text": s["text"], "seconds": s["s"], "durationSeconds": s["e"] - s["s"]}})
with open(o.salida, "w") as f:
    for x in L:
        f.write(json.dumps(x, ensure_ascii=False) + "\n")
claves = [s["text"].split("<b>")[1][:-4] for s in subs if s["clave"]]
print(f"{len(subs)} subtítulos, {len(claves)} con clave: {', '.join(claves)}")
