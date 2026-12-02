#!/usr/bin/env python3
"""Coloca cada subtítulo según la persona (prototipo; pasará a comando del motor).

Uso: colocar_subs.py <proyecto.fcproj> <salida.jsonl> [--estilo estilo.json] [--hoja hoja.png]
Para cada subtítulo: fotograma central del PROGRAMA (ya cortado) → Vision (`sujeto`: cara, cuerpo) →
bloque alineado a la izquierda sobre el pecho, nunca encima de la cara, dentro de la zona segura.
Escribe órdenes `captions.setPlacement` (line/position en %), aplicables con `filmcraft-cli run`.
Reglas (FICHA Amin): zona segura x 70–1010, y 250–1620 en 1080×1920; texto «sobre el pecho».
Estabilidad: si el sitio nuevo está a < 4 % del anterior, se mantiene el anterior (que no baile).
"""
import argparse, json, os, subprocess, sys, tempfile

CLI = os.path.expanduser("~/Videos-Remotion/editor-propio/target/release/filmcraft-cli")
SUJETO = os.path.expanduser("~/Videos-Remotion/herramientas/composicion/sujeto")
TPS = 254_016_000_000
SEG = dict(x0=70 / 1080, x1=1010 / 1080, y0=250 / 1920, y1=1620 / 1920)

a = argparse.ArgumentParser()
a.add_argument("proyecto"); a.add_argument("salida")
a.add_argument("--estilo", default=os.path.expanduser("~/Videos-Remotion/editor-propio/propio/estilos/amin-v12.json"))
a.add_argument("--escala", type=float, default=0.4)
a.add_argument("--hoja", default="")
o = a.parse_args()
est = json.load(open(o.estilo))


def cli(*args):
    r = subprocess.run([CLI, "--project", o.proyecto, "--compact", *args], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"filmcraft-cli {' '.join(args[:2])}: {r.stderr.strip()[:300]}")
    return r.stdout


caps = [c for t in json.loads(cli("exec", "captions.list", "{}"))["tracks"] for c in t["captions"]]
tmp = tempfile.mkdtemp(prefix="colocar-")
imgs = []
for c in caps:
    t = (c["start"] + c["end"]) / 2 / TPS
    ruta = os.path.join(tmp, f"{c['id']}.png")
    cli("render", "--seconds", f"{t:.3f}", "--out", ruta, "--scale", str(o.escala))
    imgs.append(ruta)
det = {}
r = subprocess.run([SUJETO, *imgs], capture_output=True, text=True)
for line in r.stdout.splitlines():
    if line.strip():
        d = json.loads(line)
        det[os.path.basename(d["img"]).split(".")[0]] = d

# Alto aproximado del bloque (fracción de la altura): línea normal + línea clave si la hay.
size_frac = est.get("size", 54) / 1080  # el tamaño va referido a 1080 líneas
def alto_bloque(texto):
    h = size_frac * est.get("lineSpacing", 1.25) * (1080 / 1920)
    if "<b>" in texto:
        h += size_frac * est.get("emphasis", {}).get("scale", 2.4) * (1080 / 1920)
    return h

def sitio(d, texto):
    """(left_x, top_y) en fracción, y el motivo. None si no hay persona fiable."""
    W, H = d["w"], d["h"]
    b = d.get("cuerpo") or {}
    j = lambda k: b.get(k) if b.get(k) and b[k][2] >= 0.3 else None
    cuello, hd, hi, raiz = j("neck_1_joint"), j("right_shoulder_1_joint"), j("left_shoulder_1_joint"), j("root")
    cara = max(d.get("caras", []), key=lambda c: (c["caja"][2] - c["caja"][0]) * (c["caja"][3] - c["caja"][1]), default=None)
    if not cuello or not (hd or hi):
        return None, "sin cuerpo fiable"
    hombros = [p[0] for p in (hd, hi) if p]
    torso = ((raiz[1] if raiz else cuello[1] + 0.25 * H) - cuello[1]) / H
    top = cuello[1] / H + 0.12 * torso  # algo por debajo del cuello: el pecho
    if cara:
        top = max(top, cara["caja"][3] / H + 0.02)  # nunca sobre la cara
    left = min(hombros) / W  # el bloque arranca en el hombro (lado izquierdo de la imagen)
    hb = alto_bloque(texto)
    top = min(max(top, SEG["y0"]), SEG["y1"] - hb)
    left = min(max(left, SEG["x0"]), 0.5)
    return (left, top), "pecho"

out, hoja = [], []
prev = None
for c in caps:
    d = det.get(str(c["id"]))
    s, motivo = sitio(d, c["text"]) if d else (None, "sin detección")
    if s is None:
        s = prev or (est.get("x", 0.26), est.get("y", 0.4375))
        motivo += " → se mantiene el anterior" if prev else " → estilo por defecto"
    elif prev and abs(s[0] - prev[0]) < 0.04 and abs(s[1] - prev[1]) < 0.04:
        s, motivo = prev, "pecho (se mantiene: < 4 %)"
    prev = s
    out.append({"id": "captions.setPlacement", "params": {"caption": c["id"], "position": round(s[0] * 100, 2), "line": round(s[1] * 100, 2), "align": "start"}})
    hoja.append((c["id"], c["text"].replace("\n", " / "), s, motivo))

with open(o.salida, "w") as f:
    for x in out:
        f.write(json.dumps(x, ensure_ascii=False) + "\n")
for cid, txt, s, m in hoja:
    print(f"{cid:>4}  x {s[0]*100:5.1f}%  y {s[1]*100:5.1f}%  {m:<32} {txt[:40]}")
print(f"{len(out)} subtítulos → {o.salida}")
