"""Fondo REAL del bruto: solo desenfoque y viñeta; la persona sin tocar."""
import sys, numpy as np, cv2, subprocess
from base import lector, encuadres, W, H, FPS, FF
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
r = np.sqrt(((x - W * 0.52) / (W * 0.62)) ** 2 + ((y - H * 0.48) / (H * 0.72)) ** 2)
VIN = (1 - 0.62 * np.clip((r - 0.35) / 0.8, 0, 1) ** 1.3)[..., None].astype(np.float32)
def cuadro(o, m, s):
    o = o.astype(np.float32) / 255; a = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 0.8)
    # desenfoque sin arrastrar a la persona (evita el halo)
    w = 1 - np.clip(cv2.dilate(a, np.ones((9, 9), np.uint8)), 0, 1)
    num = cv2.GaussianBlur(o * w[..., None], (0, 0), 7); den = cv2.GaussianBlur(w, (0, 0), 7)[..., None]
    f = np.where(den > 0.02, num / np.maximum(den, 0.02), cv2.GaussianBlur(o, (0, 0), 14))
    c = (o * a[..., None] + f * (1 - a[..., None]))
    if s != 1: c = cv2.warpAffine(c, np.float32([[s, 0, W / 2 * (1 - s)], [0, s, H * (1 - s)]]), (W, H))
    return (np.clip(c * VIN, 0, 1) * 255).astype(np.uint8)
if sys.argv[1] == "foto":
    f = int(sys.argv[2]); o = next(lector("corte.mp4", "bgr24", 3, f, 1)); m = next(lector("mate.mp4", "gray", 1, f, 1))
    cv2.imwrite(sys.argv[3], np.hstack([o, cuadro(o, m, 1.0)]))

import json, os
D = json.load(open("tramos.json")); PL = json.load(open("plan.json")); EV = PL["eventos"]; esc = encuadres()
def zoom(img, s, bajar=0): return cv2.warpAffine(img, np.float32([[s, 0, W / 2 * (1 - s)], [0, s, H * (1 - s) + bajar]]), (W, H))
Y, X = y / H, x / W
def rampa(v, a, b): return np.clip((v - a) / (b - a), 0, 1)
# velos oscuros para que el texto blanco se lea sobre la pared clara
VELO = {"frase": 0.78 * rampa(Y, 0.6, 0.97), "cta": 0.75 * rampa(Y, 0.6, 0.97), "cifra": 0.8 * rampa(X, 0.55, 0.9),
        "rotulo": 0.8 * rampa(Y, 0.5, 0.9) * rampa(1 - X, 0.45, 0.85)}
def placa():
    """fondo limpio (sin la persona): media ponderada de muchos fotogramas"""
    num = np.zeros((H, W, 3), np.float32); den = np.zeros((H, W, 1), np.float32)
    for i, (o, m) in enumerate(zip(lector("corte.mp4", "bgr24", 3), lector("mate.mp4", "gray", 1))):
        if i % 60: continue
        w = (cv2.dilate(m, np.ones((15, 15), np.uint8)) < 8)[..., None].astype(np.float32)
        num += o * w / 255; den += w
    p = num / np.maximum(den, 1e-3); ok = (den > 2).astype(np.float32)
    rel = cv2.GaussianBlur(p * ok, (0, 0), 40) / np.maximum(cv2.GaussianBlur(ok[..., 0], (0, 0), 40)[..., None], 1e-3)
    p = np.where(den > 2, p, rel)
    p = cv2.GaussianBlur(p.astype(np.float32), (0, 0), 7) * VIN * (1 - 0.72 * (1 - rampa(Y, 0.12, 0.6)))[..., None]
    return (np.clip(p, 0, 1) * 255).astype(np.uint8)
def todo():
    os.makedirs("pubR/capas", exist_ok=True); cv2.imwrite("pubR/fondo.jpg", cv2.resize(placa(), (1920, 1080)))
    quiero = [e for e in EV if e["pieza"] == "panel"]; caja = {}
    tit = {f: (e, f - round(e["ini"] * FPS)) for e in EV if e["pieza"] == "titular" for f in range(round(e["ini"] * FPS), round(e["fin"] * FPS))}
    for e in EV:
        if e["pieza"] == "titular": os.makedirs("pubR/" + e["capa"], exist_ok=True)
    pan = {f for e in quiero for f in range(round(e["ini"] * FPS), round(e["fin"] * FPS))}
    out = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "h264_videotoolbox", "-b:v", "8M", "-g", "15", "-pix_fmt", "yuv420p", "base-real.mp4"], stdin=subprocess.PIPE)
    for i, (o, m) in enumerate(zip(lector("corte.mp4", "bgr24", 3), lector("mate.mp4", "gray", 1))):
        s = esc[min(i, len(esc) - 1)]; c = cuadro(o, m, s); t = i / FPS
        for e in EV:
            if e["pieza"] in VELO and e["ini"] <= t < e["fin"]:
                k = min(1, (t - e["ini"]) / 0.25, (e["fin"] - t) / 0.25)
                c = (c * (1 - VELO[e["pieza"]] * max(k, 0))[..., None]).astype(np.uint8)
        out.stdin.write(c.tobytes())
        if i in tit:
            e, k = tit[i]; a = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), np.uint8)).astype(np.float32) / 255, (0, 0), 0.7)
            cv2.imwrite(f"pubR/{e['capa']}/{k:05d}.png", zoom(np.dstack([o, (a * 255).astype(np.uint8)]), 1.0, 70), [cv2.IMWRITE_PNG_COMPRESSION, 1])
        if i in pan:
            ys, xs = np.nonzero(m > 128)
            if len(ys):
                top = np.percentile(ys, 0.5); sel = xs[(ys >= top) & (ys < top + 170)]
                caja[i] = (s * (np.percentile(sel, 3) + np.percentile(sel, 97)) / 2 + W / 2 * (1 - s)) * 1.5
    out.stdin.close(); out.wait()
    for e in quiero:
        f0, f1 = round(e["ini"] * FPS), round(e["fin"] * FPS)
        cortes = [f0] + [round(t["sal"] * FPS) for t in D["tramos"] if f0 < round(t["sal"] * FPS) < f1] + [f1]
        e["cx"] = [[round((a - f0) / FPS, 3), round(float(np.median([caja[f] for f in range(a, b) if f in caja] or [960])))] for a, b in zip(cortes, cortes[1:])]
    json.dump({"plan": PL}, open("props-real.json", "w"), ensure_ascii=False); print("base-real", i + 1)
if sys.argv[1] == "todo": todo()
