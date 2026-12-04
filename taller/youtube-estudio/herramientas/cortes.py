#!/usr/bin/env python
"""cortes.py <video> <salida.json>
Recorre TODOS los fotogramas (a 320x180) y anota:
  - eventos bruscos: cambio de plano / zoom de golpe (punch in/out) / salto en el mismo plano o elemento que aparece
  - transiciones suaves y tramos en movimiento (animaciones)
  - zoom lento dentro de cada plano
  - negros y destellos
Entorno: herramientas/entornos/ecc-taste (cv2 + numpy).
"""
import sys, json, subprocess, os
import numpy as np, cv2

W, H = 320, 180
FF = os.path.expanduser("~/.local/bin/ffmpeg")
FP = os.path.expanduser("~/.local/bin/ffprobe")
video, out = sys.argv[1], sys.argv[2]

meta = json.loads(subprocess.check_output([FP, "-v", "error", "-select_streams", "v:0", "-show_entries",
        "stream=r_frame_rate,width,height:format=duration", "-of", "json", video]))
n, d = meta["streams"][0]["r_frame_rate"].split("/")
fps = float(n) / float(d)

p = subprocess.Popen([FF, "-v", "error", "-hwaccel", "videotoolbox", "-i", video, "-vf", f"scale={W}:{H}",
        "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE, bufsize=10**8)

orb = cv2.ORB_create(600)
bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)

def afin(a, b):
    """escala, dx, dy, proporción de coincidencias que explican el cambio a->b"""
    ka, da = orb.detectAndCompute(a, None)
    kb, db = orb.detectAndCompute(b, None)
    if da is None or db is None or len(ka) < 12 or len(kb) < 12:
        return None
    m = bf.match(da, db)
    if len(m) < 12:
        return None
    pa = np.float32([ka[x.queryIdx].pt for x in m]); pb = np.float32([kb[x.trainIdx].pt for x in m])
    M, inl = cv2.estimateAffinePartial2D(pa, pb, ransacReprojThreshold=2.5)
    if M is None:
        return None
    s = float(np.hypot(M[0, 0], M[1, 0]))
    cx = M[0, 0]*W/2 + M[0, 1]*H/2 + M[0, 2] - W/2
    cy = M[1, 0]*W/2 + M[1, 1]*H/2 + M[1, 2] - H/2
    return s, float(cx)/W, float(cy)/H, float(inl.sum())/len(m), int(inl.sum())

diffs, lumas, areas = [], [], []
prev = None
anillo = {}            # fotogramas grises recientes para analizar eventos
candidatos = []        # (i, antes, despues)
i = 0
while True:
    buf = p.stdout.read(W*H*3)
    if len(buf) < W*H*3:
        break
    f = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    lumas.append(float(g.mean()))
    if prev is None:
        diffs.append(0.0); areas.append(0.0)
    else:
        ad = cv2.absdiff(g, prev)
        diffs.append(float(ad.mean())); areas.append(float((ad > 22).mean()))
        if diffs[-1] > 2.2 or areas[-1] > 0.03:
            candidatos.append((i, prev.copy(), g.copy()))
    prev = g
    i += 1
p.wait()
N = i
D = np.array(diffs); A = np.array(areas); L = np.array(lumas)

# ---- eventos bruscos: pico aislado respecto a su vecindad ----
eventos = []
ult = -10
for i, a, b in candidatos:
    lo, hi = max(1, i-8), min(N, i+9)
    vec = np.concatenate([D[lo:i-1] if i-1 > lo else D[0:0], D[i+2:hi]])
    base = float(np.median(vec)) if len(vec) else 0.0
    if not (D[i] > max(2.2, 3.5*base + 1.0)) and not (A[i] > max(0.04, 4*float(np.median(A[lo:hi])) + 0.02)):
        continue
    if i - ult < 3:
        continue
    ult = i
    r = afin(a, b)
    area = float(A[i])
    if r and r[3] > 0.35 and r[4] >= 14:
        s = r[0]
        if s > 1.035 or s < 0.965:
            tipo = "zoom_golpe_in" if s > 1 else "zoom_golpe_out"
        else:
            tipo = "salto_o_elemento" if area < 0.45 else "reencuadre"
    else:
        tipo = "cambio_plano" if area > 0.45 else "elemento"
    e = {"f": i, "t": round(i/fps, 3), "tipo": tipo, "diff": round(float(D[i]), 2), "area": round(area, 3)}
    if r:
        e.update(escala=round(r[0], 3), dx=round(r[1], 3), dy=round(r[2], 3), inliers=round(r[3], 2))
    eventos.append(e)

# ---- tramos en movimiento (animación / transición): varios fotogramas seguidos cambiando ----
picos = {e["f"] for e in eventos}
mov = (A > 0.04) | (D > 3.0)
for f in picos:
    mov[f] = False
tramos = []
j = 0
while j < N:
    if mov[j]:
        k = j
        while k < N and (mov[k] or (k+1 < N and mov[k+1])):
            k += 1
        if k - j >= max(4, int(fps*0.1)):
            tramos.append({"t": round(j/fps, 3), "dur": round((k-j)/fps, 3),
                           "diff": round(float(D[j:k].mean()), 2), "area": round(float(A[j:k].mean()), 3)})
        j = k + 1
    else:
        j += 1

negros = []
j = 0
while j < N:
    if L[j] < 6:
        k = j
        while k < N and L[k] < 6: k += 1
        negros.append({"t": round(j/fps, 3), "dur": round((k-j)/fps, 3)})
        j = k
    j += 1

json.dump({"video": os.path.basename(video), "fps": fps, "fotogramas": N, "duracion": N/fps,
           "ancho": meta["streams"][0]["width"], "alto": meta["streams"][0]["height"],
           "eventos": eventos, "movimiento": tramos, "negros": negros,
           "luma_s": [round(float(L[int(s*fps):int((s+1)*fps)].mean()), 1) for s in range(int(N/fps))]},
          open(out, "w"))
print(os.path.basename(video), N, "fotogramas", len(eventos), "eventos", len(tramos), "tramos en movimiento")
