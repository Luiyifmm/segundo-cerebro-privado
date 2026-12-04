#!/usr/bin/env python3
"""Posición de la cabeza (px a 1920) por corte -> añade a cada panel la lista cx=[[seg_relativo, x]] y avisa si una cifra roza la cara."""
import json, numpy as np, base
D = base.D; esc = base.encuadres(); P = json.load(open("plan.json")); fps = D["fps"]
quiero = [e for e in P["eventos"] if e["pieza"] in ("panel", "cifra")]
marcos = sorted({f for e in quiero for f in range(round(e["ini"]*fps), round(e["fin"]*fps))})
need = set(marcos); caja = {}
for i, m in enumerate(base.lector("mate.mp4", "gray", 1)):
    if i not in need: continue
    ys, xs = np.nonzero(m > 128)
    if len(ys) == 0: continue
    top = np.percentile(ys, 0.5); sel = xs[(ys >= top) & (ys < top + 170)]
    s = esc[i]; tr = lambda x: (s*x + 711 - s*711 - 70) * 1.5
    caja[i] = (tr(np.percentile(sel, 3)), tr(np.percentile(sel, 97)))
for e in quiero:
    f0, f1 = round(e["ini"]*fps), round(e["fin"]*fps)
    if e["pieza"] == "cifra":
        d = max(caja[f][1] for f in range(f0, f1) if f in caja)
        print("cifra", e["grande"], "borde dcho cabeza máx", round(d), "(texto desde ~1300)")
        continue
    cortes = [f0] + [round(t["sal"]*fps) for t in D["tramos"] if f0 < round(t["sal"]*fps) < f1] + [f1]
    e["cx"] = []
    for a, b in zip(cortes, cortes[1:]):
        c = [(caja[f][0] + caja[f][1]) / 2 for f in range(a, b) if f in caja]
        e["cx"].append([round((a - f0)/fps, 3), round(float(np.median(c)))])
    print("panel", e["titulo"], "dur", round(e["fin"]-e["ini"], 1), "x", [c[1] for c in e["cx"]][:8], "últ. ítem", e["items"][-1]["en"])
json.dump(P, open("plan.json", "w"), ensure_ascii=False, indent=1)
json.dump({"plan": P}, open("props.json", "w"), ensure_ascii=False)
