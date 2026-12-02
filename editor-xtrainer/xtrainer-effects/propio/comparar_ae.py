#!/usr/bin/env python3
"""comparar_ae.py — XTrainer Effects frente a After Effects, fotograma a fotograma.

Uso: uv run --with numpy --with pillow python propio/comparar_ae.py [nombre ...]
Para cada carpeta de referencias de AE (`editor-propio-pruebas/xfx/ae-ref/<MOGRT>/fNNN.png`, un PNG
cada 0,25 s guardado por propio/ae/referencias_mogrt.jsx en el editor), importa el .aep con
XTrainer Effects, renderiza los mismos instantes al mismo tamaño y mide la diferencia sobre negro:
  dif = media del |AE − XFX| en 0..255 de los píxeles donde alguno de los dos tiene algo.
Escribe `xfx/comparacion/<MOGRT>.png` (fila AE arriba, XFX abajo) y `xfx/comparacion/_resumen.json`.
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
CLI = os.path.join(HERE, "..", "target", "release", "effectcraft-cli")
BASE = os.path.expanduser("~/Videos-Remotion/editor-propio-pruebas/xfx")
COPIAS = os.path.expanduser("~/Videos-Remotion/editor-propio-pruebas/mogrt-ae/fav")
PASO = 0.25


def sobre_negro(path, size=None):
    im = Image.open(path).convert("RGBA")
    if size and im.size != size:
        im = im.resize(size, Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    rgb = a[..., :3] * (a[..., 3:4] / 255.0)
    return rgb


def una(nombre, out):
    ref = os.path.join(BASE, "ae-ref", nombre)
    frames = sorted(f for f in os.listdir(ref) if f.endswith(".png"))
    if not frames:
        return None
    aep = os.path.join(COPIAS, nombre + ".aep")
    if not os.path.exists(aep):
        # nombres de archivo en NFD
        import unicodedata
        cand = [f for f in os.listdir(COPIAS) if unicodedata.normalize("NFC", f) == unicodedata.normalize("NFC", nombre + ".aep")]
        aep = os.path.join(COPIAS, cand[0]) if cand else aep
    d = os.path.join(out, "_xfx", nombre)
    os.makedirs(d, exist_ok=True)
    proj = os.path.join(d, "importado.ecproj")
    r = subprocess.run([CLI, "--empty", "exec", "file.importAep", "--params", json.dumps({"path": aep, "allowLosses": True}), "--save-as", proj], capture_output=True, text=True)
    if r.returncode:
        return {"error": r.stderr[-300:]}
    w, h = Image.open(os.path.join(ref, frames[0])).size
    difs, filas_ae, filas_x = [], [], []
    for f in frames:
        k = int(f[1:4])
        px = os.path.join(d, f)
        subprocess.run([CLI, "--project", proj, "render-frame", "--time", f"{k * PASO:.4f}", "--max-side", str(max(w, h)), "--transparent", "--out", px], capture_output=True, text=True)
        if not os.path.exists(px):
            difs.append(255.0)
            continue
        a = sobre_negro(os.path.join(ref, f))
        b = sobre_negro(px, (w, h))
        # con un desenfoque de ~0,3 % del ancho: los desfases de 1 px en los bordes no cuentan
        bl = lambda x: np.asarray(Image.fromarray(x.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(max(1.5, w / 320)))).astype(np.float32)
        ab, bb = bl(a), bl(b)
        algo = (ab.max(-1) > 8) | (bb.max(-1) > 8)
        difs.append(float(np.abs(ab - bb)[algo].mean()) if algo.any() else 0.0)
        filas_ae.append(a)
        filas_x.append(b)
    # hoja: hasta 8 fotogramas repartidos, AE arriba y XFX abajo, a 320 de ancho
    idx = np.linspace(0, len(filas_ae) - 1, min(8, len(filas_ae))).round().astype(int) if filas_ae else []
    th = lambda arr: np.asarray(Image.fromarray(arr.clip(0, 255).astype(np.uint8)).resize((320, max(1, round(320 * h / w)))))
    if len(idx):
        top = np.concatenate([th(filas_ae[i]) for i in idx], axis=1)
        bot = np.concatenate([th(filas_x[i]) for i in idx], axis=1)
        Image.fromarray(np.concatenate([top, bot], axis=0)).save(os.path.join(out, nombre + ".png"))
    return {"dif_media": round(float(np.mean(difs)), 1), "dif_max": round(float(np.max(difs)), 1), "peor_fotograma": int(np.argmax(difs)), "fotogramas": len(difs), "tam": [w, h]}


def main(nombres):
    out = os.path.join(BASE, "comparacion")
    os.makedirs(out, exist_ok=True)
    todos = sorted(os.listdir(os.path.join(BASE, "ae-ref")))
    nombres = nombres or [n for n in todos if not n.startswith(".")]
    res = {}
    rp = os.path.join(out, "_resumen.json")
    if os.path.exists(rp):
        res = json.load(open(rp, encoding="utf-8"))
    for n in nombres:
        res[n] = una(n, out)
        print(n, res[n], flush=True)
        json.dump(res, open(rp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1:])
