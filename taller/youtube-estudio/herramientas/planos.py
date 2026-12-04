#!/usr/bin/env python
"""planos.py <carpeta de fotogramas (2 por segundo)> <ocr.jsonl> <salida planos.json> <carpeta de hojas>
Clasifica cada medio segundo (persona a cámara / gráfico oscuro / gráfico claro / otro metraje),
mide la deriva de zoom dentro del A-roll, saca la paleta de los gráficos y monta las hojas de contacto.
Entorno: herramientas/entornos/ecc-taste (cv2 + numpy).
"""
import sys, os, json
import numpy as np, cv2

FPS = 2.0
carp, ocrf, salida, hojas = sys.argv[1:5]
os.makedirs(hojas, exist_ok=True)
ocr = {}
for l in open(ocrf):
    d = json.loads(l); ocr[d["f"]] = d
fs = sorted(f for f in os.listdir(carp) if f.endswith(".jpg"))
imgs = [cv2.imread(os.path.join(carp, f)) for f in fs]
mini = np.array([cv2.resize(i, (64, 36)).astype(np.float32) for i in imgs])
gris = mini.mean(axis=3)

# bordes del encuadre: donde se ve el decorado cuando alguien habla a cámara
borde = np.zeros((36, 64), bool); borde[:, :11] = True; borde[:, -11:] = True
B = mini[:, borde].reshape(len(fs), -1)
cara = np.array([bool(ocr.get(f, {}).get("caras")) for f in fs])
lum = gris.mean(axis=(1, 2))
plano_liso = np.array([np.median(np.abs(g - np.median(g))) for g in gris])

# decorados recurrentes: agrupa los bordes de los fotogramas con cara grande
grande = np.array([any(c[3] > 0.12 for c in ocr.get(f, {}).get("caras", [])) for f in fs]) & (plano_liso > 8)
refs = []
resto = np.where(grande)[0]
for _ in range(6):
    if len(resto) < max(20, 0.03*len(fs)):
        break
    muestra = resto[::max(1, len(resto)//250)]
    d = np.array([np.abs(B[muestra] - B[i]).mean(axis=1) for i in muestra])
    mejor = int((d < 22).sum(axis=1).argmax())
    ref = np.median(B[muestra][d[mejor] < 22], axis=0)
    cerca = np.abs(B[resto] - ref).mean(axis=1) < 26
    if cerca.sum() < max(15, 0.02*len(fs)):
        break
    refs.append(ref); resto = resto[~cerca]

clases = []
for i, f in enumerate(fs):
    if refs and min(np.abs(B[i] - r).mean() for r in refs) < 28:
        c = "persona"
    elif plano_liso[i] < 7 and lum[i] < 75:
        c = "grafico_oscuro"
    elif plano_liso[i] < 7 and lum[i] > 180:
        c = "grafico_claro"
    elif plano_liso[i] < 7:
        c = "grafico_color"
    else:
        c = "otro_metraje"
    clases.append(c)

# deriva de zoom entre fotogramas consecutivos de A-roll
orb = cv2.ORB_create(500); bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
escalas = []
prev = None
for i, f in enumerate(fs):
    if clases[i] != "persona":
        prev = None; continue
    g = cv2.cvtColor(cv2.resize(imgs[i], (480, 270)), cv2.COLOR_BGR2GRAY)
    k, d = orb.detectAndCompute(g, None)
    if prev and d is not None and prev[1] is not None:
        m = bf.match(prev[1], d)
        if len(m) > 25:
            pa = np.float32([prev[0][x.queryIdx].pt for x in m]); pb = np.float32([k[x.trainIdx].pt for x in m])
            M, inl = cv2.estimateAffinePartial2D(pa, pb, ransacReprojThreshold=1.5)
            if M is not None and inl.sum() > 20:
                escalas.append((i/FPS, float(np.hypot(M[0, 0], M[1, 0]))))
    prev = (k, d)

def paleta(idx, n=6):
    if not len(idx):
        return []
    px = np.concatenate([cv2.resize(imgs[i], (96, 54)).reshape(-1, 3) for i in idx[::max(1, len(idx)//150)]]).astype(np.float32)
    _, lab, cen = cv2.kmeans(px, n, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 25, 0.5), 3, cv2.KMEANS_PP_CENTERS)
    cnt = np.bincount(lab.ravel(), minlength=n)
    return [{"hex": "#%02x%02x%02x" % tuple(int(v) for v in cen[j][::-1]), "pct": round(float(cnt[j]/cnt.sum())*100, 1)} for j in np.argsort(-cnt)]

# textos en pantalla: tamaño relativo, posición, mayúsculas
textos = []
for i, f in enumerate(fs):
    for t in ocr.get(f, {}).get("textos", []):
        s = t["s"].strip()
        if len(s) < 2:
            continue
        x, y, w, h = t["c"]
        letras = [ch for ch in s if ch.isalpha()]
        textos.append({"t": i/FPS, "s": s, "h": h, "cx": round(x + w/2, 3), "cy": round(y + h/2, 3), "w": w,
                       "mayus": bool(letras) and sum(ch.isupper() for ch in letras)/len(letras) > 0.8,
                       "clase": clases[i]})

# hojas de contacto con el tiempo escrito
def hoja(indices, nombre, cols=5, filas=6, w=384):
    h = int(w*9/16)
    for p in range(0, len(indices), cols*filas):
        lienzo = np.zeros((filas*(h+4), cols*(w+4), 3), np.uint8); lienzo[:] = (0, 0, 160)
        for n, i in enumerate(indices[p:p+cols*filas]):
            im = cv2.resize(imgs[i], (w, h))
            t = i/FPS; et = "%d:%04.1f" % (t//60, t % 60)
            cv2.rectangle(im, (0, h-20), (74, h), (0, 0, 0), -1)
            cv2.putText(im, et, (4, h-5), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255), 1, cv2.LINE_AA)
            r, c = divmod(n, cols)
            lienzo[r*(h+4):r*(h+4)+h, c*(w+4):c*(w+4)+w] = im
        cv2.imwrite(os.path.join(hojas, "%s_%02d.jpg" % (nombre, p//(cols*filas)+1)), lienzo, [cv2.IMWRITE_JPEG_QUALITY, 82])

hoja(list(range(0, min(len(fs), 120), 2)), "intro")            # primer minuto, 1 por segundo
hoja(list(range(0, len(fs), 16)), "entero")                    # todo el vídeo, 1 cada 8 s
graf = np.array([i for i, c in enumerate(clases) if c.startswith("grafico")])
pers = np.array([i for i, c in enumerate(clases) if c == "persona"])
json.dump({"fps_muestra": FPS, "clases": clases, "decorados": len(refs), "escalas": escalas,
           "paleta_graficos": paleta(graf), "paleta_persona": paleta(pers), "textos": textos},
          open(salida, "w"))
from collections import Counter
print(os.path.basename(salida), Counter(clases), "decorados", len(refs))
