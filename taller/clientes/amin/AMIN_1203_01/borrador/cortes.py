#!/usr/bin/env python3
"""Selección de tomas de IMG_7719 (índices de palabra, ambos incluidos) -> tramos a 30 fps.
Uso: cortes.py  (en la carpeta borrador/). Sale tramos.json (con los tiempos de cada palabra ya cortada)."""
import json, wave, numpy as np

FPS = 30
# (bloque, primera palabra, última palabra)
SEL = """
gancho 353 359|360 377|378 394
quien 226 233|243 261|262 275|285 298|323 333
p1 414 426|427 435|440 454|455 466|476 489
p2 586 594|595 601|602 616|627 634|638 662|683 700|701 720|733 745|750 761|762 803|804 829|834 841|842 849|850 867|882 909|920 938|939 979|992 1022|1023 1035|1041 1062|1077 1099
p3 1101 1142|1143 1207|1216 1234|1247 1303|1304 1331|1337 1351|1358 1434|1435 1444|1445 1469|1476 1533|1534 1573|1578 1594
p4 1599 1639|1640 1742|1747 1789|1831 1842|1846 1931|1932 2050
recap 2051 2070|2082 2116|2117 2149|2150 2172|2243 2290
cierre 2349 2360|2365 2373|2380 2392|2394 2419
cta 2420 2428|2435 2486|2490 2523|2524 2532
"""

d = json.load(open("../preparado/IMG_7719.verificada.json"))
d = d if isinstance(d, list) else d["palabras"]
w = wave.open("voz.wav"); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
H = sr // 100
db = 20 * np.log10(np.sqrt((x[: len(x) // H * H].reshape(-1, H) ** 2).mean(1)) + 1e-9)
UMBRAL = -46.0
voz = db > UMBRAL

def borde_ini(a):
    t = d[a]["inicio"]; tope = max(d[a - 1]["fin"] if a else 0, t - 0.30)
    i = int(t * 100)
    while i > int(tope * 100) and voz[i - 1]: i -= 1
    return max(tope, i / 100 - 0.05)

def borde_fin(b):
    t = d[b]["fin"]; sig = d[b + 1]["inicio"] if b + 1 < len(d) else len(x) / sr
    tope = min(max(sig, t), t + 0.45)
    i = int(t * 100)
    while i < int(tope * 100) and voz[i]: i += 1
    return min(tope, i / 100 + 0.08)

def sin_silencios(ini, fin, minimo=0.42, aire=0.11):
    i0, i1 = int(ini * 100), int(fin * 100); trozos = []; a = i0; i = i0
    while i < i1:
        if not voz[i]:
            j = i
            while j < i1 and not voz[j]: j += 1
            if (j - i) / 100 >= minimo:
                trozos.append((a / 100, i / 100 + aire)); a = int((j / 100 - aire) * 100)
            i = j
        else: i += 1
    trozos.append((a / 100, fin))
    return [(p, q) for p, q in trozos if q - p > 0.18]

# restos de arranques en falso que la 1.ª transcripción fundió (segundos del bruto, hallados retranscribiendo el corte)
QUITAR = [(481.163, 482.713), (502.68, 504.837), (560.1, 561.493), (946.9, 948.317)]

def quitar(trozos):
    for u, v in QUITAR:
        nuevos = []
        for p, q in trozos:
            if v <= p or u >= q: nuevos.append((p, q)); continue
            if u - p > 0.18: nuevos.append((p, u))
            if q - v > 0.18: nuevos.append((v, q))
        trozos = nuevos
    return trozos

tramos = []; t_sal = 0
for linea in SEL.split("\n"):
    if not linea.strip(): continue
    bloque, resto = linea.split(" ", 1)
    for par in resto.split("|"):
        a, b = map(int, par.split())
        ini, fin = borde_ini(a), borde_fin(b)
        if tramos and ini - tramos[-1]["fin"] < 0.05 and ini >= tramos[-1]["ini"]:
            ini = tramos[-1]["fin"]
        for p, q in quitar(sin_silencios(ini, fin)):
            f0, f1 = round(p * FPS), round(q * FPS)
            if f1 - f0 < 6: continue
            tramos.append({"bloque": bloque, "a": a, "b": b, "ini": f0 / FPS, "fin": f1 / FPS, "f0": f0, "n": f1 - f0, "sal": t_sal / FPS})
            t_sal += f1 - f0

pal = []
for bloque_ab in {(t["a"], t["b"]) for t in tramos}:
    a, b = bloque_ab
    ts = [t for t in tramos if (t["a"], t["b"]) == bloque_ab]
    for k in range(a, b + 1):
        m = (d[k]["inicio"] + d[k]["fin"]) / 2
        t = min(ts, key=lambda t: 0 if t["ini"] <= m <= t["fin"] else min(abs(m - t["ini"]), abs(m - t["fin"])))
        s = t["sal"] + min(max(d[k]["inicio"] - t["ini"], 0), t["fin"] - t["ini"])
        e = t["sal"] + min(max(d[k]["fin"] - t["ini"], 0), t["fin"] - t["ini"])
        pal.append({"i": k, "t": d[k]["texto"], "ini": round(s, 3), "fin": round(e, 3), "bloque": t["bloque"]})
pal.sort(key=lambda p: p["i"])
json.dump({"fps": FPS, "frames": t_sal, "tramos": tramos, "palabras": pal}, open("tramos.json", "w"), ensure_ascii=False)
print(f"{len(tramos)} tramos · {t_sal / FPS / 60:.2f} min ({t_sal} fotogramas)")
ult = None
for t in tramos:
    if t["bloque"] != ult:
        ult = t["bloque"]; print(f"  {ult}: {int(t['sal'] // 60)}:{t['sal'] % 60:04.1f}")

# audio cortado, con fundidos de 8 ms en cada unión
y = []; r = int(0.008 * sr)
for t in tramos:
    s = x[int(t["f0"] * sr / FPS): int((t["f0"] + t["n"]) * sr / FPS)].copy()
    s[:r] *= np.linspace(0, 1, r); s[-r:] *= np.linspace(1, 0, r); y.append(s)
y = np.concatenate(y)
o = wave.open("voz-cortada.wav", "w"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
