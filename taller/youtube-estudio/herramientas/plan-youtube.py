#!/usr/bin/env python3
"""plan-youtube.py <x.verificada.json> --estilo alex|guillermo [--desde s] [--hasta s] [--claves "frase;otra"] [--salida plan.json]
De la transcripción verificada saca un plan de capa para Remotion (composición YT-Capa).
La transcripción tiene que ser la del audio YA CORTADO. Tiempos del plan = relativos a --desde.
  alex      : subtítulo en escalera por frases cortas, alternando izquierda / derecha.
  guillermo : subtítulo centrado SOLO en las frases de --claves; las cifras salen como cifra grande.
Es un primer borrador: revisar texto, posición respecto a la cara y qué merece subtítulo.
"""
import argparse, json, re, sys, unicodedata

ap = argparse.ArgumentParser()
ap.add_argument("transcripcion")
ap.add_argument("--estilo", required=True, choices=["alex", "guillermo"])
ap.add_argument("--desde", type=float, default=0.0)
ap.add_argument("--hasta", type=float, default=60.0)
ap.add_argument("--claves", default="")
ap.add_argument("--fps", type=float, default=25)
ap.add_argument("--salida", default="plan.json")
a = ap.parse_args()

W = [w for w in json.load(open(a.transcripcion, encoding="utf-8")) if w.get("voz") == "principal" and a.desde <= w["inicio"] < a.hasta]
if not W:
    sys.exit("No hay palabras de la voz principal en ese tramo.")
dudosas = sum(not w.get("fiable") for w in W)

def n(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9ñ ]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))

def t(x):
    return round(x - a.desde, 3)

eventos = []
if a.estilo == "alex":
    frases, act = [], []
    for i, w in enumerate(W):
        act.append(w)
        sig = W[i + 1] if i + 1 < len(W) else None
        corta = sig is None or sig["inicio"] - w["fin"] > 0.35 or re.search(r"[.?!…]$", w["texto"]) or len(act) >= 7 \
            or (len(act) >= 4 and w["texto"].endswith(",")) or sum(len(x["texto"]) for x in act) > 30
        if corta:
            frases.append(act); act = []
    for k, f in enumerate(frases):
        ini = f[0]["inicio"]
        sig = frases[k + 1][0]["inicio"] if k + 1 < len(frases) else f[-1]["fin"] + 0.8
        dur = max(0.6, min(sig - ini, f[-1]["fin"] - ini + 0.9))
        pal = [[x["texto"].strip(".,;:").lower(), round(x["inicio"] - ini, 3)] for x in f]
        medio = max(1, len(pal) // 2)
        lineas = [pal[:medio], pal[medio:]] if len(pal) > 2 else [pal]
        izq = k % 2 == 0
        eventos.append({"pieza": "alex.subEscalera", "ini": t(ini), "dur": round(dur, 3),
                        "datos": {"x": 300 if izq else 1210, "y": 340 if izq else 440, "lineas": lineas, "sale": round(dur - 0.16, 3)}})
else:
    textos = [n(w["texto"]) for w in W]
    usadas = set()
    for clave in [c.strip() for c in a.claves.split(";") if c.strip()]:
        c = n(clave).split()
        for i in range(len(W) - len(c) + 1):
            if textos[i:i + len(c)] == c and i not in usadas:
                f = W[i:i + len(c)]; usadas.update(range(i, i + len(c)))
                ini = f[0]["inicio"]; sale = f[-1]["fin"] - ini + 0.6
                eventos.append({"pieza": "g.subCentro", "ini": t(ini), "dur": round(sale + 0.5, 3),
                                "datos": {"palabras": [[x["texto"].strip(".,;:"), round(x["inicio"] - ini, 3)] for x in f], "sale": round(sale, 3)}})
                break
        else:
            print("clave no encontrada:", clave, file=sys.stderr)
    for i, w in enumerate(W):
        if i not in usadas and re.search(r"\d[\d.,]{3,}|\$\s?\d|\d\s?[€%]", w["texto"]):
            eventos.append({"pieza": "g.cifraGrande", "ini": t(w["inicio"]), "dur": 2.2, "datos": {"texto": w["texto"].strip(".,;:"), "sale": 1.9}})
eventos.sort(key=lambda e: e["ini"])
dur = max([e["ini"] + e["dur"] for e in eventos] + [1.0])
json.dump({"fps": a.fps, "duracion": round(dur, 3), "eventos": eventos}, open(a.salida, "w"), ensure_ascii=False, indent=1)
print(f"{a.salida}: {len(eventos)} eventos, {dur:.1f} s. Palabras con tiempo NO fiable en el tramo: {dudosas} de {len(W)} (revisar su sincronía).")
