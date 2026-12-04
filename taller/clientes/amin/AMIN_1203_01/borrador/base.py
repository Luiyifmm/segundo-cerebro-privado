#!/usr/bin/env python3
"""Base del vídeo: corte (según tramos.json) -> recorte -> fondo oscuro + persona etalonada, con dos encuadres alternos.
  base.py corte                      -> corte.mp4 (720p, sin audio)
  base.py componer [ancho alto]      -> base.mp4 a partir de corte.mp4 y mate.mp4
  base.py persona ini_s fin_s carpeta -> PNG con alfa de la persona ya encuadrada (para texto detrás de la cabeza)
"""
import json, os, subprocess, sys
import numpy as np, cv2

D = json.load(open("tramos.json"))
FPS = D["fps"]
FF = os.path.expanduser("~/.local/bin/ffmpeg")
W, H = 1280, 720
FONDO = os.path.expanduser("~/Videos-Remotion/motion/public/k7719n/fondo.jpg")

def corte():
    """corte.mp4 en el ORDEN DEL MONTAJE: `select` respeta el orden del bruto, así que se agrupa en series crecientes y se concatenan."""
    series = [[]]
    for t in D["tramos"]:
        if series[-1] and t["f0"] < series[-1][-1]["f0"]: series.append([])
        series[-1].append(t)
    f = []
    for i, s in enumerate(series):
        expr = "+".join(f"between(n\\,{t['f0']}\\,{t['f0'] + t['n'] - 1})" for t in s)
        f.append(f"[0:v]select='{expr}',setpts=N/{FPS}/TB[s{i}]")
    f.append("".join(f"[s{i}]" for i in range(len(series))) + f"concat=n={len(series)}:v=1:a=0[v]")
    open("filtro.txt", "w").write(";".join(f))
    subprocess.run([FF, "-v", "error", "-y", "-i", "proxy.mp4", "-filter_complex_script", "filtro.txt", "-map", "[v]", "-r", str(FPS),
                    "-c:v", "h264_videotoolbox", "-b:v", "9M", "-g", "15", "corte.mp4"], check=True)

def encuadres():
    """escala por fotograma: alterna plano abierto / cerrado en cada frase para esconder los saltos"""
    esc = []; grupo = None; k = 0
    for t in D["tramos"]:
        g = (t["a"], t["b"])
        if g != grupo:
            grupo = g; k += 1
        esc += [1.0 if k % 2 else 1.13] * t["n"]
    return esc

def lector(f, pix, canales, desde=0, n=None):
    args = [FF, "-v", "error"] + (["-ss", f"{desde / FPS:.4f}"] if desde else []) + ["-i", f] + (["-frames:v", str(n)] if n else [])
    p = subprocess.Popen(args + ["-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", pix, "-"], stdout=subprocess.PIPE)
    tam = W * H * canales
    while True:
        b = p.stdout.read(tam)
        if len(b) < tam: break
        yield np.frombuffer(b, np.uint8).reshape((H, W, canales) if canales > 1 else (H, W))

lum_pesos = np.array([.07, .72, .21], np.float32)
niveles = np.arange(256, dtype=np.float32) / 255
curva = np.clip((niveles ** 1.40 - 0.4) * 1.13 + 0.37, 0, 1)
LUT = np.dstack([np.clip(curva * k, 0, 1) for k in (0.94, 0.99, 1.05)]).astype(np.float32)  # BGR, algo cálido
x = np.linspace(0, 1, W, dtype=np.float32)[None, :, None]
LLAVE = 0.80 + 0.27 * np.exp(-((x - 0.55) / 0.19) ** 2)

def persona(o, mate, s, bajar=0):
    a = mate.astype(np.float32) / 255
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), 0.7)
    g = cv2.LUT(o, LUT) * LLAVE
    lum = (g @ lum_pesos)[..., None]
    g = lum + (g - lum) * 0.80
    peq = cv2.resize(a, (W // 2, H // 2))
    borde = cv2.GaussianBlur(np.clip(peq - cv2.erode(peq, np.ones((7, 7), np.uint8)), 0, 1), (0, 0), 2)
    g = np.clip(g + (cv2.resize(borde, (W, H)) * a)[..., None] * np.array([0.04, 0.24, 0.52], np.float32), 0, 1)  # contraluz naranja (BGR)
    # encuadre: centrar (≈ -70 px a 720p), escalar desde abajo
    cx = 711.0
    M = np.float32([[s, 0, cx - s * cx - 70], [0, s, H - s * H + (14 if s == 1 else 22) + bajar]])
    rgba = np.dstack([g * a[..., None], a]).astype(np.float32)
    rgba = cv2.warpAffine(rgba, M, (W, H), flags=cv2.INTER_LINEAR)
    return rgba[..., :3], rgba[..., 3:]

def componer():
    fondo = cv2.resize(cv2.imread(FONDO), (W, H)).astype(np.float32) / 255
    esc = encuadres()
    out = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "h264_videotoolbox", "-b:v", "7M", "-g", "15", "-pix_fmt", "yuv420p", "base.mp4"], stdin=subprocess.PIPE)
    for i, (o, m) in enumerate(zip(lector("corte.mp4", "bgr24", 3), lector("mate.mp4", "gray", 1))):
        rgb, a = persona(o, m, esc[min(i, len(esc) - 1)])
        out.stdin.write(np.clip((rgb + fondo * (1 - a)) * 255, 0, 255).astype(np.uint8).tobytes())
    out.stdin.close(); out.wait(); print("base.mp4", i + 1, "fotogramas de", len(esc))

def capa_persona(ini, fin, carpeta):
    os.makedirs(carpeta, exist_ok=True)
    f0, n = round(ini * FPS), round((fin - ini) * FPS)
    esc = encuadres()
    for i, (o, m) in enumerate(zip(lector("corte.mp4", "bgr24", 3, f0, n), lector("mate.mp4", "gray", 1, f0, n))):
        rgb, a = persona(o, m, 1.0, 70)  # titular: plano abierto y persona más baja para que se lea el texto
        recto = np.clip(rgb / np.maximum(a, 1e-4), 0, 1)
        cv2.imwrite(f"{carpeta}/{i:05d}.png", (np.dstack([recto, a]) * 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 1])

if __name__ == "__main__":
    o = sys.argv[1]
    if o == "corte": corte()
    elif o == "componer": componer()
    elif o == "persona": capa_persona(float(sys.argv[2]), float(sys.argv[3]), sys.argv[4])
