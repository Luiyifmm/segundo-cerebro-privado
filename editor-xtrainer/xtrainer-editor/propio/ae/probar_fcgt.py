#!/usr/bin/env python3
"""probar_fcgt.py — aplica un .fcgt en una secuencia del motor (CLI sin interfaz), exporta
fotogramas cada `paso` segundos y monta una hoja; si hay thumb.mp4 del MOGRT, hace la misma hoja
de la miniatura y las une (arriba AE, abajo el motor) recortadas a la caja de la tinta.

Uso: python3 probar_fcgt.py <plantilla.fcgt> <carpeta_salida> [--thumb thumb.mp4] [--paso 0.25] [--fps 30]
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CLI = os.path.join(HERE, "..", "..", "target", "release", "filmcraft-cli")
TPS = 254016000000


def main(argv):
    fcgt, out = argv[0], argv[1]
    thumb, paso, fps = None, 0.25, 30
    i = 2
    while i < len(argv):
        if argv[i] == "--thumb":
            thumb = argv[i + 1]
        elif argv[i] == "--paso":
            paso = float(argv[i + 1])
        elif argv[i] == "--fps":
            fps = int(argv[i + 1])
        i += 2
    os.makedirs(out, exist_ok=True)
    t = json.load(open(fcgt, encoding="utf-8"))
    w, h = t["canvas"]
    dur = t["duration"] / TPS
    n = int(dur / paso + 1e-6)
    lines = [
        {"id": "file.newProject", "params": {}},
        {"id": "file.newSequence", "params": {"name": "Prueba", "width": w, "height": h, "fps": fps}},
        {"id": "graphics.template.apply", "params": {"template": os.path.abspath(fcgt), "time": 0}},
    ]
    for k in range(n):
        lines.append({"id": "file.exportFrame", "params": {"path": os.path.abspath(os.path.join(out, f"f{k:03d}.png")), "format": "png", "time": int(round(k * paso * TPS))}})
    jl = os.path.join(out, "prueba.jsonl")
    with open(jl, "w", encoding="utf-8") as fh:
        fh.write("\n".join(json.dumps(x, ensure_ascii=False) for x in lines) + "\n")
    r = subprocess.run([CLI, "run", jl], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout[-2000:], r.stderr[-2000:])
        raise SystemExit("falló el CLI")
    cols = 6
    rows = (n + cols - 1) // cols
    motor = os.path.join(out, "hoja-motor.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=black:s={w}x{h}:r=1", "-framerate", "1", "-i", os.path.join(out, "f%03d.png"),
                    "-filter_complex", f"[0][1]overlay=shortest=1,scale=320:-1,tile={cols}x{rows}", "-frames:v", "1", motor], check=True)
    print("hoja motor:", motor)
    if thumb:
        ae = os.path.join(out, "hoja-ae.png")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", thumb, "-vf", f"fps={1 / paso},scale=320:-1,tile={cols}x{rows}", "-frames:v", "1", ae], check=True)
        print("hoja AE:", ae)


if __name__ == "__main__":
    main(sys.argv[1:])
