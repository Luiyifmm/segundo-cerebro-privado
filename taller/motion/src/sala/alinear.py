"""Pone cada palabra DEL GUION sobre los tiempos medidos por WhisperX; lo no hallado se interpola."""
import json, re, difflib, unicodedata
from pathlib import Path
AQUI = Path(__file__).resolve().parent
d = json.loads((AQUI / "linea.json").read_text())
v = json.loads((Path.home() / "Videos-Remotion/voz/salida-whisperx/voz.verificada.json").read_text())
def lista(o):
    if isinstance(o, list) and o and isinstance(o[0], dict) and any(k in o[0] for k in ("palabra", "word", "texto")): return o
    for x in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []):
        r = lista(x)
        if r: return r
W = lista(v); K = lambda w, *ks: next((w[k] for k in ks if k in w), None)
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()))
medidas = [(norm(K(w, "palabra", "word", "texto")), K(w, "inicio", "start"), K(w, "fin", "end")) for w in W]
total = hall = 0
for l in d["lineas"]:
    ws = l["texto"].split(); a, b = l["inicio"], l["fin"]
    cerca = [m for m in medidas if m[1] is not None and a - .15 <= m[1] <= b]
    sm = difflib.SequenceMatcher(a=[norm(w) for w in ws], b=[m[0] for m in cerca], autojunk=False)
    t = [None] * len(ws)
    for i, j, n in sm.get_matching_blocks():
        for k in range(n): t[i + k] = max(a, cerca[j + k][1]); hall += 1
    total += len(ws)
    pos = [0]
    for w in ws: pos.append(pos[-1] + len(w) + 1)
    anclas = [(-1, a)] + [(pos[i], x) for i, x in enumerate(t) if x is not None] + [(pos[-1], b)]
    for i in range(len(ws)):
        if t[i] is None:
            p = pos[i]; (p0, t0), (p1, t1) = next((anclas[k], anclas[k+1]) for k in range(len(anclas)-1) if anclas[k][0] <= p <= anclas[k+1][0])
            t[i] = t0 + (t1 - t0) * (p - max(p0, 0)) / max(p1 - max(p0, 0), 1)
    for i in range(1, len(t)): t[i] = max(t[i], t[i-1])
    l["palabras"] = [{"w": w, "t": round(t[i], 3)} for i, w in enumerate(ws)]
(AQUI / "linea.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))
print(f"palabras con tiempo medido: {hall}/{total}; el resto interpoladas")
