#!/usr/bin/env python
"""resumen.py  — junta las medidas de ../analisis/* por canal → ../analisis/RESUMEN.json y RESUMEN.md
Entorno: herramientas/entornos/ecc-taste (numpy)."""
import os, json, glob, re
import numpy as np

B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fuerte(e):
    return e["tipo"] in ("cambio_plano", "reencuadre", "zoom_golpe_in", "zoom_golpe_out") or e["area"] > 0.2

def planos_de(ts, a, b):
    p = [a] + [t for t in ts if a < t < b] + [b]
    d = np.diff(p); return d[d > 0.15]

def palabras(srt):
    ult = None; n = 0
    for bloque in open(srt, encoding="utf-8").read().split("\n\n"):
        for l in bloque.split("\n")[2:]:
            l = l.strip()
            if l and l != ult and not l.startswith("["):
                n += len(l.split()); ult = l
    return n

def rachas(clases, pred, fps=2.0):
    out = []; n = 0
    for c in clases + [None]:
        if c is not None and pred(c): n += 1
        elif n: out.append(n/fps); n = 0
    return out

def med(x, d=2):
    return round(float(np.median(x)), d) if len(x) else None

res = {}
for mp4 in sorted(glob.glob(B + "/videos/*/*.mp4")):
    canal = mp4.split(os.sep)[-2]; vid = os.path.basename(mp4)[:-4]; a = f"{B}/analisis/{vid}"
    if not os.path.exists(a + "/sonido.json"):
        print("falta", vid); continue
    C = json.load(open(a + "/cortes.json")); P = json.load(open(a + "/planos.json")); S = json.load(open(a + "/sonido.json"))
    info = json.load(open(mp4[:-4] + ".info.json"))
    dur = C["duracion"]; mn = dur/60
    ts = [e["t"] for e in C["eventos"] if fuerte(e)]
    todo = planos_de(ts, 0, dur); intro = planos_de(ts, 0, 60); cuerpo = planos_de(ts, 60, dur)
    cl = P["clases"]; N = len(cl)
    pct = {k: round(100*cl.count(k)/N, 1) for k in ("persona", "grafico_oscuro", "grafico_claro", "grafico_color", "otro_metraje")}
    pct_intro = {k: round(100*cl[:120].count(k)/120, 1) for k in pct}
    rp = rachas(cl, lambda c: c == "persona"); rg = rachas(cl, lambda c: c != "persona")
    por_t = {}
    for t in P["textos"]: por_t.setdefault(t["t"], []).append(t)
    iper = [i/2 for i, c in enumerate(cl) if c == "persona"]
    con_texto = [t for t in iper if any(x["h"] > 0.03 for x in por_t.get(t, []))]
    sub = [x for x in P["textos"] if x["clase"] == "persona" and x["h"] > 0.03]
    # cambios persona <-> gráfico: ¿a corte seco o con transición?
    cambios = [i/2 for i in range(1, N) if (cl[i] == "persona") != (cl[i-1] == "persona")]
    secos = [t for t in cambios if any(-0.6 <= e - t <= 0.15 for e in ts)]
    mov = C["movimiento"]
    pz = [e for e in C["eventos"] if e["tipo"].startswith("zoom_golpe")]
    esc = [s for _, s in P["escalas"] if 0.985 < s < 1.015]
    pau = [d for _, d in S["pausas"]]
    srt = mp4[:-4] + ".es-orig.srt"
    sf = S["sfx"]
    tipos = {}
    for s in sf: tipos[s["tipo"]] = tipos.get(s["tipo"], 0) + 1
    res[vid] = {
        "canal": canal, "titulo": info["title"], "vistas": info.get("view_count"), "min": round(mn, 1),
        "plano_mediana_s": med(todo), "plano_p90_s": round(float(np.percentile(todo, 90)), 1),
        "plano_mediana_intro_s": med(intro), "plano_mediana_cuerpo_s": med(cuerpo),
        "cortes_por_min": round(len(ts)/mn, 1), "cortes_intro_por_min": len([t for t in ts if t < 60]),
        "zoom_golpe_por_min": round(len(pz)/mn, 2), "zoom_golpe_escala": med([max(e["escala"], 1/e["escala"]) for e in pz], 3),
        "zoom_lento_pct_muestras": round(100*np.mean([abs(s-1) > 0.0025 for s in esc]), 1) if esc else None,
        "tiempo_pct": pct, "tiempo_intro_pct": pct_intro,
        "racha_persona_s": med(rp, 1), "racha_grafico_s": med(rg, 1), "idas_a_grafico_por_min": round(len(rg)/mn, 1),
        "cambio_a_corte_seco_pct": round(100*len(secos)/max(1, len(cambios)), 1),
        "animacion_pct_tiempo": round(100*sum(m["dur"] for m in mov)/dur, 1),
        "persona_con_texto_pct": round(100*len(con_texto)/max(1, len(iper)), 1),
        "texto_alto_pct": med([100*x["h"] for x in sub], 1), "texto_cy": med([x["cy"] for x in sub]),
        "texto_mayus_pct": round(100*np.mean([x["mayus"] for x in sub]), 1) if sub else None,
        "texto_palabras": med([len(x["s"].split()) for x in sub], 1),
        "ppm": round(palabras(srt)/mn) if os.path.exists(srt) else None,
        "pausas_por_min": round(len([p for p in pau if p >= 0.25])/mn, 1), "pausa_mediana_s": med(pau),
        "pausas_largas_por_min": round(len([p for p in pau if p >= 0.7])/mn, 2),
        "lufs": S["lufs"], "pico_dbtp": S["pico_dbtp"], "musica_pct": S["musica_pct"], "voz_sobre_musica_db": S["voz_sobre_musica_db"],
        "sin_musica_tramos": len([t for t in S["tramos_musica"] if not t["musica"]]),
        "bpm": [x["bpm"] for x in S["secciones_musica"]][:8],
        "sfx_por_min": round(len(sf)/mn, 1), "sfx_intro": len([s for s in sf if s["t"] < 60]),
        "sfx_tipos_pct": {k: round(100*v/max(1, len(sf))) for k, v in sorted(tipos.items(), key=lambda x: -x[1])},
        "sfx_con_cambio_visual_pct": round(100*np.mean([s["con_cambio_visual"] for s in sf]), 1) if sf else None,
        "cortes_fuertes_con_sfx_pct": S["cortes_fuertes_con_sfx_pct"],
        "paleta_graficos": P["paleta_graficos"], "paleta_persona": P["paleta_persona"],
    }

canales = {}
for c in sorted({v["canal"] for v in res.values()}):
    vs = [v for v in res.values() if v["canal"] == c]
    m = {"videos": len(vs)}
    for k, v in vs[0].items():
        if isinstance(v, (int, float)) or v is None:
            x = [y[k] for y in vs if y[k] is not None]
            if x: m[k] = {"mediana": med(x), "min": round(float(min(x)), 2), "max": round(float(max(x)), 2)}
        elif k in ("tiempo_pct", "tiempo_intro_pct", "sfx_tipos_pct"):
            claves = {q for y in vs for q in y[k]}
            m[k] = {q: med([y[k].get(q, 0) for y in vs], 1) for q in claves}
    canales[c] = m
json.dump({"canales": canales, "videos": res}, open(B + "/analisis/RESUMEN.json", "w"), indent=1, ensure_ascii=False)

nom = list(canales)
md = ["# Medidas por canal (mediana · mín–máx entre vídeos)", "", "| Medida | " + " | ".join(nom) + " |", "|---|" + "---|"*len(nom)]
for k in canales[nom[0]]:
    fila = []
    for c in nom:
        v = canales[c].get(k)
        if isinstance(v, dict) and "mediana" in v: fila.append(f'{v["mediana"]} · {v["min"]}–{v["max"]}')
        elif isinstance(v, dict): fila.append(", ".join(f"{a} {b}" for a, b in sorted(v.items(), key=lambda x: -x[1])))
        else: fila.append(str(v))
    md.append(f"| {k} | " + " | ".join(fila) + " |")
md += ["", "## Vídeos analizados", "", "| id | canal | vistas | min | título |", "|---|---|---|---|---|"]
for i, v in sorted(res.items(), key=lambda x: (x[1]["canal"], -(x[1]["vistas"] or 0))):
    md.append(f'| {i} | {v["canal"]} | {v["vistas"]} | {v["min"]} | {v["titulo"]} |')
open(B + "/analisis/RESUMEN.md", "w").write("\n".join(md) + "\n")
print("\n".join(md))
