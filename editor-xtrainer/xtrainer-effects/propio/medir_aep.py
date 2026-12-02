#!/usr/bin/env python3
"""medir_aep.py — fase 0 de XTrainer Effects: ¿cuánto de los MOGRT de AE abre el importador .aep?

Uso:
  python3 propio/medir_aep.py informe <carpeta con .aep> <salida.json>
      dryRun de file.importAep en cada .aep → informe de pérdidas por archivo + resumen.
  python3 propio/medir_aep.py render <archivo.aep> <carpeta_salida> [--paso 0.25] [--thumb thumb.mp4]
      importa (con pérdidas), renderiza un PNG cada `paso` s de la primera composición
      y monta hoja-xfx.png (y hoja-ae.png desde la miniatura del MOGRT).
Solo lee los .aep (copias); escribe en la carpeta de salida.
"""
import glob
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CLI = os.path.join(HERE, "..", "target", "release", "effectcraft-cli")


def cli(*args, timeout=600):
    r = subprocess.run([CLI, *args, "--json"], capture_output=True, text=True, timeout=timeout)
    return r.returncode, r.stdout, r.stderr


def parse(out):
    try:
        return json.loads(out)
    except Exception:
        # una línea JSON por resultado: quedarse con la última que se lea
        for line in reversed(out.strip().splitlines()):
            try:
                return json.loads(line)
            except Exception:
                pass
    return None


def informe(carpeta, salida):
    res = {}
    for f in sorted(glob.glob(os.path.join(carpeta, "*.aep"))):
        n = os.path.splitext(os.path.basename(f))[0]
        code, out, err = cli("--empty", "exec", "file.importAep", "--params", json.dumps({"path": f, "dryRun": True}))
        d = parse(out)
        res[n] = {"ok": code == 0, "resultado": d, "error": (err.strip()[-800:] if code else "")}
        print(("OK " if code == 0 else "ERR") + " " + n, flush=True)
    json.dump(res, open(salida, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("informe:", salida)


def render(aep, out, paso=0.25, thumb=None):
    os.makedirs(out, exist_ok=True)
    proj = os.path.join(out, "importado.ecproj")
    code, o, e = cli("--empty", "exec", "file.importAep", "--params", json.dumps({"path": aep, "allowLosses": True}), "--save-as", proj)
    if code:
        raise SystemExit("importación fallida: " + e[-1500:])
    d = parse(o) or {}
    json.dump(d, open(os.path.join(out, "importacion.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    code, o, e = cli("--project", proj, "info")
    info = parse(o) or {}
    json.dump(info, open(os.path.join(out, "info.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    d = d.get("result", d) if isinstance(d, dict) else d
    ac = info.get("activeComp") if isinstance(info, dict) else None
    if isinstance(ac, dict) and ac.get("duration"):
        info = {"comps": [{"name": None, "duration": ac["duration"]}]}
    comps = (d.get("comps") if isinstance(d, dict) else None) or []
    comp = comps[0] if comps else None
    comp_name = None  # la importación deja activa su primera composición
    dur = 4.0
    for c in (info.get("comps") or info.get("compositions") or []) if isinstance(info, dict) else []:
        if isinstance(c, dict) and (comp_name is None or c.get("name") == comp_name or c.get("id") == comp_name):
            dur = float(c.get("duration") or c.get("durationSeconds") or dur)
            comp_name = comp_name or c.get("name")
            break
    n = int(dur / paso + 1e-6)
    for k in range(n):
        args = ["--project", proj, "render-frame", "--time", f"{k * paso:.4f}", "--out", os.path.join(out, f"f{k:03d}.png"), "--max-side", "960"]
        if comp_name:
            args[2:2] = ["--comp", str(comp_name)]
        code, o, e = cli(*args)
        if code:
            print("render-frame falló:", e[-600:])
            break
    cols = 6
    rows = (n + cols - 1) // cols
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", os.path.join(out, "f%03d.png"), "-vf", f"scale=320:-1,tile={cols}x{rows}", "-frames:v", "1", os.path.join(out, "hoja-xfx.png")])
    if thumb:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", thumb, "-vf", f"fps={1 / paso},scale=320:-1,tile={cols}x{rows}", "-frames:v", "1", os.path.join(out, "hoja-ae.png")])
    print("comp:", comp_name, "duración:", dur, "fotogramas:", n, "→", out)


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "informe":
        informe(a[1], a[2])
    elif a and a[0] == "render":
        kw = {}
        if "--paso" in a:
            kw["paso"] = float(a[a.index("--paso") + 1])
        if "--thumb" in a:
            kw["thumb"] = a[a.index("--thumb") + 1]
        render(a[1], a[2], **kw)
    else:
        print(__doc__)
