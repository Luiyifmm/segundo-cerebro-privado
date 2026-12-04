"""amin.mp4: Amin recortado (cuadrado centrado en la cara) sobre el naranja oscuro, para el círculo estilo Loom. Uso: amin-circulo.py f0 f1"""
import os, sys, subprocess, json, numpy as np, cv2
exec(open(os.path.expanduser("~/Videos-Remotion/clientes/amin/AMIN_1203_01/historia/look.py")).read().split('for nombre, t in')[0])
f0, f1 = int(sys.argv[1]), int(sys.argv[2]); L = 420
fondo = cv2.resize(cv2.imread(OUT + "/fondo.jpg"), (W, H)).astype(np.float32) / 255
out = subprocess.Popen([base.FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "480x480", "-r", "30", "-i", "-", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", OUT + "/amin.mp4"], stdin=subprocess.PIPE)
c = None
for o, m in zip(base.lector("corte.mp4", "bgr24", 3, f0, f1 - f0), base.lector("mate.mp4", "gray", 1, f0, f1 - f0)):
    p = persona(o, m); a = p[..., 3:]; comp = p[..., :3] * a + fondo * (1 - a)
    ys, xs = np.nonzero(a[..., 0] > 0.5); top = np.percentile(ys, 0.5); cx = np.median(xs[ys < top + 170])
    obj = np.array([cx, top + 175], np.float32); c = obj if c is None else c * 0.9 + obj * 0.1
    x0 = int(np.clip(c[0] - L / 2, 0, W - L)); y0 = int(np.clip(c[1] - L / 2, 0, H - L))
    out.stdin.write(cv2.resize((np.clip(comp[y0:y0 + L, x0:x0 + L], 0, 1) * 255).astype(np.uint8), (480, 480), interpolation=cv2.INTER_CUBIC).tobytes())
out.stdin.close(); out.wait()
