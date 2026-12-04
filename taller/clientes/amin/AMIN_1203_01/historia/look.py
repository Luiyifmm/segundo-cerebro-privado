#!/usr/bin/env python3
"""Look «historia» 60-30-10: fondo naranja oscuro con viñeta y persona re-etalonada. Saca fondo.jpg y capas fijas para los fotogramas de diseño."""
import os, sys, numpy as np, cv2
B = os.path.expanduser("~/Videos-Remotion/clientes/amin/AMIN_1203_01/borrador"); os.chdir(B); sys.path.insert(0, B)
import base
OUT = os.path.expanduser("~/Videos-Remotion/motion/public/k7719n"); W, H = base.W, base.H
def bgr(h): return np.array([int(h[i:i+2], 16) for i in (5, 3, 1)], np.float32) / 255
f = cv2.resize(cv2.imread(base.FONDO), (1920, 1080)).astype(np.float32) / 255
l = f @ base.lum_pesos; l = (l - l.min()) / (np.percentile(l, 99.7) - l.min()); l = np.clip(l, 0, 1)
pts = [0.0, 0.18, 0.45, 0.75, 1.0]; col = [bgr(c) for c in ("#06141A", "#1C1210", "#7A2E08", "#E8600F", "#FFC27A")]
g = np.dstack([np.interp(l, pts, [c[k] for c in col]) for k in range(3)]).astype(np.float32)
y, x = np.mgrid[0:1080, 0:1920].astype(np.float32)
r = np.sqrt(((x - 1000) / 1150) ** 2 + ((y - 470) / 760) ** 2)
vin = np.clip(1 - np.clip(r - 0.34, 0, 1) * 1.15, 0.10, 1)[..., None]
petr = bgr("#06141A")
g = g * 0.82 * vin + petr * (1 - vin) * 0.55
g += np.random.default_rng(7).normal(0, 0.006, g.shape[:2])[..., None]
cv2.imwrite(OUT + "/fondo.jpg", (np.clip(g, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
# piel: menos contraste y saturación que el borrador v1; contraluz naranja
niv = base.niveles; curva = np.clip((niv ** 1.16 - 0.4) * 1.06 + 0.37, 0, 1)
LUT = np.dstack([np.clip(curva * k, 0, 1) for k in (0.99, 0.99, 1.01)]).astype(np.float32)
def persona(o, mate):
    a = mate.astype(np.float32) / 255; a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), 0.7)
    p = cv2.LUT(o, LUT) * (0.74 + 0.28 * np.exp(-((base.x - 0.55) / 0.19) ** 2))
    lum = (p @ base.lum_pesos)[..., None]; p = lum + (p - lum) * 0.82
    p = p + (1 - lum) ** 2 * np.array([0.020, 0.004, -0.012], np.float32)  # sombras hacia petróleo
    peq = cv2.resize(a, (W // 2, H // 2)); b = cv2.GaussianBlur(np.clip(peq - cv2.erode(peq, np.ones((7, 7), np.uint8)), 0, 1), (0, 0), 2)
    p = np.clip(p + (cv2.resize(b, (W, H)) * a)[..., None] * bgr("#FF7A1A") * 0.55, 0, 1)
    M = np.float32([[1, 0, -70], [0, 1, 14 + 70]])
    return cv2.warpAffine(np.dstack([p, a]).astype(np.float32), M, (W, H))
for nombre, t in [("a", 0.6), ("b", 14.6), ("c", 18.6), ("d", 29.5)]:
    o = next(base.lector("corte.mp4", "bgr24", 3, round(t * 30), 1)); m = next(base.lector("mate.mp4", "gray", 1, round(t * 30), 1))
    cv2.imwrite(f"{OUT}/{nombre}.png", (persona(o, m) * 255).astype(np.uint8))
