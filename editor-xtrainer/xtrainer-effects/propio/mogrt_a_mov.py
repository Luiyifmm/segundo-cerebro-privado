#!/usr/bin/env python3
"""mogrt_a_mov.py — fase 1 de XTrainer Effects: un MOGRT de After Effects (su .aep) → .mov con
transparencia (ProRes 4444) para XTrainer Editor, con los textos cambiados.

Uso:
  python3 propio/mogrt_a_mov.py "<nombre o ruta .aep>" --texto "Línea 1" [--texto "Línea 2"]
                                [--out salida.mov] [--hasta SEG]
  --texto   en el orden de las capas de texto de la composición (de arriba abajo); las que no
            se den quedan como en el MOGRT.
  Sin --out: ~/Videos-Remotion/editor-propio-pruebas/xfx/mov/<nombre>.mov
Busca el .aep por nombre en la carpeta de volcados (copias). Nunca toca el original.
Escribe junto al .mov un .informe.json con lo que el importador no pudo traer.
"""
import json
import os
import subprocess
import sys
import tempfile
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
CLI = os.path.join(HERE, "..", "target", "release", "effectcraft-cli")
COPIAS = os.path.expanduser("~/Videos-Remotion/editor-propio-pruebas/mogrt-ae/fav")
SALIDA = os.path.expanduser("~/Videos-Remotion/editor-propio-pruebas/xfx/mov")


def buscar_aep(nombre):
    if os.path.isfile(nombre):
        return nombre
    want = unicodedata.normalize("NFC", nombre).lower().removesuffix(".mogrt").removesuffix(".aep")
    for f in os.listdir(COPIAS):
        if f.lower().endswith(".aep") and unicodedata.normalize("NFC", f[:-4]).lower() == want:
            return os.path.join(COPIAS, f)
    raise SystemExit(f"no encuentro el .aep de «{nombre}» en {COPIAS}")


def run(*args):
    r = subprocess.run([CLI, *args], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f"effectcraft-cli {' '.join(args[:3])}… falló:\n{r.stderr[-1500:]}")
    return r.stdout


def js(s):
    return json.dumps(s, ensure_ascii=False)


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return
    aep = buscar_aep(argv[0])
    textos, out, hasta = [], None, None
    i = 1
    while i < len(argv):
        if argv[i] == "--texto":
            textos.append(argv[i + 1])
        elif argv[i] == "--out":
            out = argv[i + 1]
        elif argv[i] == "--hasta":
            hasta = float(argv[i + 1])
        i += 2
    nombre = unicodedata.normalize("NFC", os.path.splitext(os.path.basename(aep))[0])
    out = out or os.path.join(SALIDA, nombre + ".mov")
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        proj = os.path.join(tmp, "x.ecproj")
        res = json.loads(run("--empty", "exec", "file.importAep", "--params", js({"path": aep, "allowLosses": True}), "--save-as", proj, "--json"))
        report = res.get("result", res).get("report", {})
        if textos:
            code = (
                "var c=app.project.activeItem, t=" + js(textos) + ", k=0, hechos=[];"
                "for (var i=1;i<=c.numLayers && k<t.length;i++){var l=c.layer(i); var p=l.property('Source Text');"
                " if(!p || !l.enabled) continue; var d=p.value; d.text=t[k++]; p.setValue(d); hechos.push(l.name);}"
                "hechos.join(' | ')"
            )
            print("textos en:", run("--project", proj, "--save", "script", "--eval", code).strip().splitlines()[0])
        args = ["--project", proj, "render", "--out", out, "--format", "prores", "--prores", "4444", "--channels", "rgba", "--audio", "off"]
        if hasta:
            args += ["--start", "0", "--end", str(hasta)]
        run(*args)
    perdidas = [d for l in report.get("losses", []) if l.get("category") != "markers" for d in l.get("details", [])]
    with open(os.path.splitext(out)[0] + ".informe.json", "w", encoding="utf-8") as fh:
        json.dump({"mogrt": nombre, "aep": aep, "textos": textos, "perdidas": perdidas, "fuentesQueFaltan": report.get("missingFonts", [])}, fh, ensure_ascii=False, indent=1)
    print(f"{out}  ({len(perdidas)} pérdidas" + (f", faltan fuentes: {', '.join(report['missingFonts'])}" if report.get("missingFonts") else "") + ")")


if __name__ == "__main__":
    main(sys.argv[1:])
