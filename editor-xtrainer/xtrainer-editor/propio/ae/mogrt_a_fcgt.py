#!/usr/bin/env python3
"""mogrt_a_fcgt.py — convierte el volcado JSON de un MOGRT de After Effects (volcar_mogrt.jsx)
en una plantilla de gráficos propia (.fcgt).

Uso:
  python3 mogrt_a_fcgt.py <volcado.json>... [--out DIR] [--nombre NOMBRE]

Traduce: capas de texto (fuente, tamaño, color, tracking, alineación), transformar con keys y
ease (lo que el motor no puede representar se hornea a keys por fotograma), padres estáticos,
animadores de texto (selector de rango y selector de expresión «rebote inercial»), Relleno,
Gradación de degradado (→ degradado del texto), Sombra paralela (→ sombra de la capa), y como
efectos de clip: Resplandor, Desenfoque gaussiano, Desplazamiento turbulento, Tiempo de
posterización, Tinte. Expresiones `time*N` → keys lineales.
Escribe <NOMBRE>.fcgt y <NOMBRE>.informe.json (qué se tradujo y qué no) en DIR.
"""
import json
import math
import os
import re
import subprocess
import sys

TPS = 254016000000  # ticks por segundo del motor
HERE = os.path.dirname(os.path.abspath(__file__))
CLI = os.path.join(HERE, "..", "..", "target", "release", "filmcraft-cli")
BASE_FCGT = os.path.expanduser("~/Videos-Remotion/editor-propio-pruebas/mogrt/Subtitulo Amin v12.fcgt")


def ticks(s):
    return int(round(s * TPS))


# ------------------------------------------------------------------------------------------------
# Árbol del volcado

def kids(node):
    return node.get("c", [])


def find(nodes, m):
    for n in nodes:
        if n.get("m") == m:
            return n
    return None


def find_all(nodes, m):
    return [n for n in nodes if n.get("m") == m]


def deep(nodes, *path):
    n = None
    cur = nodes
    for m in path:
        n = find(cur, m)
        if n is None:
            return None
        cur = kids(n)
    return n


# ------------------------------------------------------------------------------------------------
# Valores del motor

def V(kind, v):
    if kind == "f":
        return {"Float": float(v)}
    if kind == "v2":
        return {"Vec2": {"x": float(v[0]), "y": float(v[1])}}
    if kind == "c":
        c = list(v) + [1.0] * (4 - len(v))
        return {"Color": [float(x) for x in c[:4]]}
    if kind == "b":
        return {"Bool": bool(v)}
    if kind == "ch":
        return {"Choice": int(v)}
    if kind == "t":
        return {"Text": str(v)}
    raise ValueError(kind)


def static(kind, v):
    return {"value": V(kind, v)}


# ------------------------------------------------------------------------------------------------
# Keys de AE → keys del motor (con comprobación; lo que no encaja se hornea)

def as_vec(v):
    return list(v) if isinstance(v, list) else [v]


def mag(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(as_vec(a), as_vec(b))))


def bez_y_for_x(x1, y1, x2, y2, x):
    """y de una cúbica (0,0),(x1,y1),(x2,y2),(1,1) en x (bisección)."""
    lo, hi = 0.0, 1.0
    s = x
    for _ in range(60):
        s = (lo + hi) / 2
        bx = 3 * (1 - s) ** 2 * s * x1 + 3 * (1 - s) * s * s * x2 + s ** 3
        if bx < x:
            lo = s
        else:
            hi = s
    return 3 * (1 - s) ** 2 * s * y1 + 3 * (1 - s) * s * s * y2 + s ** 3


def ae_progress(a, b, u):
    """Progreso 0..1 del tramo a→b de AE (ease temporal), u = fracción de tiempo."""
    if a.get("oi") == "6614":
        return 0.0
    dt = b["t"] - a["t"]
    d = mag(a["v"], b["v"])
    oe = a.get("oe") or [[0, 16.6667]]
    ie = b.get("ie") or [[0, 16.6667]]
    lin_out = a.get("oi") == "6612"
    lin_in = b.get("ii") == "6612"
    if d < 1e-9:
        return u
    so, io = (d / dt, 1 / 3) if lin_out else (abs(oe[0][0]), oe[0][1] / 100.0)
    si, ii = (d / dt, 1 / 3) if lin_in else (abs(ie[0][0]), ie[0][1] / 100.0)
    io = min(max(io, 0.001), 1.0)
    ii = min(max(ii, 0.001), 1.0)
    x1, y1 = io, so * io * dt / d
    x2, y2 = 1 - ii, 1 - si * ii * dt / d
    return bez_y_for_x(x1, y1, x2, y2, u)


def eng_progress(interp_a, interp_b, oi, ii, u):
    """Réplica de keyframe::ease del motor."""
    bez = ("Bezier", "AutoBezier", "ContinuousBezier")
    out_e = interp_a in bez + ("EaseOut",)
    in_e = interp_b in bez + ("EaseIn",) or interp_a in ("Bezier", "ContinuousBezier")
    if interp_a == "Hold":
        return 0.0
    if not out_e and not in_e:
        return u
    x1 = min(max(oi, 0.01), 1.0) if out_e else 1 / 3
    y1 = 0.0 if out_e else 1 / 3
    x2 = 1 - min(max(ii, 0.01), 1.0) if in_e else 2 / 3
    y2 = 1.0 if in_e else 2 / 3
    return bez_y_for_x(x1, y1, x2, y2, u)


def lerp(a, b, k):
    if isinstance(a, list):
        return [x + (y - x) * k for x, y in zip(a, b)]
    return a + (b - a) * k


def convert_keys(keys, fps, conv):
    """keys de AE → [(t_seg, valor_AE, interp, out_infl, in_infl)] con horneado por tramo.
    `conv` pasa el valor de AE al valor final (lista de (kind, valor) no hace falta aquí)."""
    n = len(keys)
    if n == 0:
        return []
    # 1) propuesta por key
    flat_out = []
    flat_in = []
    for i, k in enumerate(keys):
        oe = (k.get("oe") or [[0, 33]])[0]
        ie = (k.get("ie") or [[0, 33]])[0]
        flat_out.append(k.get("oi") == "6613" and abs(oe[0]) < 1e-6)
        flat_in.append(k.get("ii") == "6613" and abs(ie[0]) < 1e-6)
    out = []
    for i in range(n):
        k = keys[i]
        if k.get("oi") == "6614":
            interp = "Hold"
        elif i + 1 < n and flat_out[i] and flat_in[i + 1]:
            interp = "Bezier"
        elif flat_out[i]:
            interp = "EaseOut"
        else:
            interp = "Linear"
        oi = (k.get("oe") or [[0, 33.33]])[0][1] / 100.0
        ii = (k.get("ie") or [[0, 33.33]])[0][1] / 100.0
        out.append([k["t"], k["v"], interp, oi, ii])
    # EaseIn: el siguiente tramo lo marca la key; solo si la key no tiene otro uso
    for i in range(1, n):
        if flat_in[i] and out[i - 1][2] not in ("Bezier", "Hold") and out[i][2] == "Linear":
            out[i][2] = "EaseIn"
    # 2) comprobar cada tramo; hornear los que no encajan
    res = []
    for i in range(n - 1):
        a, b = keys[i], keys[i + 1]
        ea, eb = out[i], out[i + 1]
        ok = True
        if ea[2] != "Hold":
            for s in range(1, 20):
                u = s / 20
                if abs(ae_progress(a, b, u) - eng_progress(ea[2], eb[2], ea[3], eb[4], u)) > 0.02:
                    ok = False
                    break
        if ok:
            res.append(ea)
        else:
            dt = b["t"] - a["t"]
            steps = max(2, int(round(dt * fps)))
            for s in range(steps):
                u = s / steps
                res.append([a["t"] + dt * u, lerp(a["v"], b["v"], ae_progress(a, b, u)), "Linear", 1 / 3, 1 / 3])
    res.append(out[-1])
    return res


def param_from(prop, kind, fps, conv=lambda v: v):
    """Propiedad del volcado → Param del motor (valor estático + keys)."""
    p = {"value": V(kind, conv(prop.get("v")))}
    if prop.get("keys"):
        ks = []
        for t, v, interp, oi, ii in convert_keys(prop["keys"], fps, conv):
            ks.append({"time": ticks(t), "value": V(kind, conv(v)), "interp": interp, "out_influence": oi, "in_influence": ii})
        p["keyframes"] = ks
        p["value"] = ks[0]["value"]
    return p


# ------------------------------------------------------------------------------------------------
# Fuentes: nombre PostScript de AE → familia + estilo instalados

_FONTS = None


def fonts():
    global _FONTS
    if _FONTS is None:
        try:
            out = subprocess.run([CLI, "exec", "fonts.list"], capture_output=True, text=True, timeout=300).stdout
            _FONTS = json.loads(out)
        except Exception:
            _FONTS = []
    return _FONTS


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def resolve_font(ps):
    fam, _, sty = ps.partition("-")
    sty = sty or "Regular"
    nf, ns = norm(fam), norm(sty)
    best = None
    for f in fonts():
        if f["family"].startswith("."):
            continue
        fn = norm(f["family"])
        styles = {norm(s): s for s in f["styles"]}
        score = None
        if fn == nf and ns in styles:
            score = 0
        elif fn.startswith(nf) and ns in styles:
            score = 1 + len(fn) - len(nf)
        elif fn == nf:
            score = 50
        if score is not None and (best is None or score < best[0]):
            st = styles.get(ns) or (f["styles"][0] if f["styles"] else "Regular")
            best = (score, f["family"], st)
    if best:
        return best[1], best[2], best[0] < 50
    # separar CamelCase como último recurso
    return re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", fam), sty, False


# ------------------------------------------------------------------------------------------------
# Expresiones

NUM = r"(-?(?:\d+\.?\d*|\.\d+))"


def slider_value(layer, name):
    fx = deep(layer["props"], "ADBE Effect Parade")
    for e in kids(fx) if fx else []:
        if e.get("n") == name:
            for c in kids(e):
                if "v" in c and not isinstance(c.get("v"), dict):
                    return c["v"]
    return None


def parse_inertial(expr, layer):
    """Selector de expresión con rebote: delay*textIndex, freq, amplitude, decay."""
    if "textIndex" not in expr:
        return None
    g = lambda k: (re.search(k + r"\s*=\s*" + NUM, expr) or [None, None])[1]
    freq, amp, decay = g("freq"), g("amplitude"), g("decay")
    if not (freq and amp and decay):
        return None
    delay = g("delay")
    if delay is None:
        m = re.search(r"delay\s*=\s*effect\(\"([^\"]+)\"\)", expr)
        if m:
            delay = slider_value(layer, m.group(1))
    if delay is None:
        return None
    # `[s,s]` en un Nivel de 3 dimensiones: la 3.ª (la que lee la opacidad) queda a 0
    two = re.search(r"\[\s*s\s*,\s*s\s*\]", expr) is not None
    return {"delay": float(delay), "freq": float(freq), "amplitude": float(amp), "decay": float(decay), "oscillateOpacity": not two}


def parse_time_mul(expr):
    m = re.fullmatch(r"\s*time\s*\*\s*" + NUM + r"\s*;?\s*", expr) or re.fullmatch(r"\s*" + NUM + r"\s*\*\s*time\s*;?\s*", expr)
    return float(m.group(1)) if m else None


# ------------------------------------------------------------------------------------------------
# Conversión

UNITS = {1: "characters", 2: "charactersExcludingSpaces", 3: "words", 4: "lines"}
SHAPES = {1: "square", 2: "rampUp", 3: "rampDown", 4: "triangle", 5: "round", 6: "smooth"}
MODES = {1: "add", 2: "subtract", 3: "intersect", 4: "min", 5: "max", 6: "difference"}
ALIGN = {"7413": 0, "7415": 1, "7414": 2}


class Conv:
    def __init__(self, comp, name):
        self.comp = comp
        self.name = name
        self.fps = comp.get("fps") or 30
        self.ok = []
        self.no = []

    def warn(self, s):
        if s not in self.no:
            self.no.append(s)

    def done(self, s):
        if s not in self.ok:
            self.ok.append(s)

    # -- transformar (con padres estáticos)
    def xform(self, layer):
        tr = deep(layer["props"], "ADBE Transform Group")
        c = kids(tr) if tr else []
        w, h = self.comp["w"], self.comp["h"]
        g = lambda m: find(c, m)
        is_null = layer.get("kind") == "null"
        defaults = {
            "ADBE Position": [w / 2, h / 2, 0],
            "ADBE Anchor Point": [50, 50, 0] if is_null else [0, 0, 0],
            "ADBE Scale": [100, 100, 100],
            "ADBE Rotate Z": 0,
            "ADBE Opacity": 100,
        }
        out = {}
        for m, d in defaults.items():
            p = g(m)
            if p is None:
                out[m] = {"v": d}
            else:
                if p.get("expr"):
                    self.warn(f"expresión en {layer['name']} › {p.get('n')}: sin hornear")
                out[m] = p
        if g("ADBE Position") is None and (g("ADBE Position_0") or {}).get("keys"):
            self.warn(f"{layer['name']}: posición separada con keys (no traducida)")
        return out

    def parent_affine(self, layer, layers):
        """Afín estático de los padres: (a,b,c,d,e,f) aplicado a la posición; escala y giro."""
        A = [1, 0, 0, 1, 0, 0]
        ang, sc = 0.0, [1.0, 1.0]
        pi = layer.get("parent")
        guard = 0
        while pi and guard < 20:
            guard += 1
            par = next((l for l in layers if l["i"] == pi), None)
            if par is None:
                break
            t = self.xform(par)
            for m in ("ADBE Position", "ADBE Anchor Point", "ADBE Scale", "ADBE Rotate Z"):
                if t[m].get("keys"):
                    self.warn(f"padre «{par['name']}» animado: se usa su primer valor")
            P = as_vec(t["ADBE Position"]["v"])
            An = as_vec(t["ADBE Anchor Point"]["v"])
            S = as_vec(t["ADBE Scale"]["v"])
            r = math.radians(as_vec(t["ADBE Rotate Z"]["v"])[0])
            sx, sy = S[0] / 100, S[1] / 100
            cs, sn = math.cos(r), math.sin(r)
            # x' = P + R·S·(x − An)
            M = [cs * sx, sn * sx, -sn * sy, cs * sy, 0, 0]
            M[4] = P[0] - (M[0] * An[0] + M[2] * An[1])
            M[5] = P[1] - (M[1] * An[0] + M[3] * An[1])
            # componer: A = M ∘ A
            A = [
                M[0] * A[0] + M[2] * A[1], M[1] * A[0] + M[3] * A[1],
                M[0] * A[2] + M[2] * A[3], M[1] * A[2] + M[3] * A[3],
                M[0] * A[4] + M[2] * A[5] + M[4], M[1] * A[4] + M[3] * A[5] + M[5],
            ]
            ang += math.degrees(r)
            sc = [sc[0] * sx, sc[1] * sy]
            pi = par.get("parent")
        return A, ang, sc

    # -- animadores de texto
    def animators(self, layer, text_props, params):
        anims = []
        tan = find(kids(text_props), "ADBE Text Animators")
        for an in kids(tan) if tan else []:
            if an.get("m") != "ADBE Text Animator":
                continue
            props = kids(find(kids(an), "ADBE Text Animator Properties") or {})
            sels = kids(find(kids(an), "ADBE Text Selectors") or {})
            a = {"name": an.get("n", "")}
            if an.get("off"):
                continue
            for p in props:
                m = p["m"]
                if p.get("expr"):
                    self.warn(f"expresión en animador «{a['name']}» › {p.get('n')}: sin hornear")
                if m in ("ADBE Text Position 3D", "ADBE Text Position"):
                    a["position"] = param_from(p, "v2", self.fps, lambda v: as_vec(v)[:2])
                elif m in ("ADBE Text Scale 3D", "ADBE Text Scale"):
                    a["scale"] = param_from(p, "v2", self.fps, lambda v: as_vec(v)[:2])
                elif m in ("ADBE Text Rotation",):
                    a["rotation"] = param_from(p, "f", self.fps)
                elif m == "ADBE Text Opacity":
                    a["opacity"] = param_from(p, "f", self.fps)
                elif m == "ADBE Text Blur":
                    a["blur"] = param_from(p, "v2", self.fps, lambda v: as_vec(v)[:2])
                elif m == "ADBE Text Tracking Amount":
                    a["tracking"] = param_from(p, "f", self.fps)
                elif m == "ADBE Text Fill Color" and not sels:
                    params["fill_color"] = static("c", p["v"])
                    self.done(f"animador «{a['name']}»: color de relleno fijo → color de la capa")
                elif m in ("ADBE Text Tracking Type",):
                    pass
                else:
                    self.warn(f"animador «{a['name']}»: propiedad {p.get('n')} ({m}) no soportada")
            selectors = []
            for s in sels:
                sc = kids(s)
                adv = kids(find(sc, "ADBE Text Range Advanced") or {})
                allc = sc + adv
                gv = lambda m, d: (find(allc, m) or {}).get("v", d)
                units = UNITS.get(int(gv("ADBE Text Range Type2", 1)), "characters")
                mode_default = 3 if s["m"] == "ADBE Text Expressible Selector" else 1
                mode = MODES.get(int(gv("ADBE Text Selector Mode", mode_default)), "add")
                if s["m"] == "ADBE Text Selector":
                    if int(gv("ADBE Text Randomize Order", 0)):
                        self.warn(f"selector «{s.get('n')}»: orden aleatorio no soportado")
                    sel = {"kind": "range", "mode": mode, "units": units,
                           "shape": SHAPES.get(int(gv("ADBE Text Range Shape", 1)), "square"),
                           "indexUnits": int(gv("ADBE Text Range Units", 1)) == 2}
                    for key, m, d in (("start", "ADBE Text Percent Start", 0), ("end", "ADBE Text Percent End", 100),
                                      ("offset", "ADBE Text Percent Offset", 0), ("amount", "ADBE Text Selector Max Amount", 100),
                                      ("easeHigh", "ADBE Text Levels Max Ease", 0), ("easeLow", "ADBE Text Levels Min Ease", 0)):
                        p = find(allc, m)
                        if sel["indexUnits"] and key in ("start", "end", "offset"):
                            p = find(allc, {"start": "ADBE Text Index Start", "end": "ADBE Text Index End", "offset": "ADBE Text Index Offset"}[key]) or p
                        if p is not None:
                            if p.get("expr"):
                                self.warn(f"selector «{s.get('n')}» › {p.get('n')}: expresión sin hornear")
                            sel[key] = param_from(p, "f", self.fps)
                        else:
                            sel[key] = static("f", d)
                    selectors.append(sel)
                elif s["m"] == "ADBE Text Expressible Selector":
                    amt = find(sc, "ADBE Text Expressible Amount")
                    ine = parse_inertial((amt or {}).get("expr", ""), layer)
                    if ine is None:
                        self.warn(f"selector de expresión «{s.get('n')}»: patrón no reconocido")
                        continue
                    selectors.append({"kind": "inertial", "mode": mode, "units": units,
                                      "delay": static("f", ine["delay"]), "freq": ine["freq"],
                                      "amplitude": ine["amplitude"], "decay": ine["decay"], "start": layer.get("tin", 0.0),
                                      "oscillateOpacity": ine["oscillateOpacity"]})
                    self.done(f"selector de expresión «{s.get('n')}» → rebote inercial por {units}")
                elif s["m"] == "ADBE Text Wiggly Selector":
                    self.warn(f"selector de ondulación «{s.get('n')}» no soportado")
            a["selectors"] = selectors
            if any(k in a for k in ("position", "scale", "rotation", "opacity", "blur", "tracking")):
                anims.append(a)
                self.done(f"animador «{a['name']}» ({', '.join(k for k in ('position', 'scale', 'rotation', 'opacity', 'blur', 'tracking') if k in a)})")
        return anims

    # -- efectos de la capa
    def effects(self, layer, params, clip_fx, only_layer):
        fx = deep(layer["props"], "ADBE Effect Parade")
        for e in kids(fx) if fx else []:
            m, ec = e["m"], kids(e)
            if e.get("off"):
                continue
            gv = lambda i, d=None: (find(ec, f"{m}-{i:04d}") or {}).get("v", d)
            gp = lambda i: find(ec, f"{m}-{i:04d}")
            if m in ("ADBE Slider Control", "ADBE Color Control", "ADBE Point Control", "ADBE Checkbox Control", "ADBE Angle Control") or m.startswith("Pseudo/"):
                continue
            if m == "ADBE Fill":
                if gv(1, 0) == 0 and (gv(5, 1) or 0) >= 0.99:
                    params["fill_color"] = static("c", gv(2))
                    params["fill_kind"] = static("ch", 0)
                    self.done("Relleno → color de la capa")
                else:
                    self.warn("Relleno con máscara u opacidad parcial")
            elif m == "ADBE Ramp":
                s, en = gv(1), gv(3)
                ang = math.degrees(math.atan2(en[1] - s[1], en[0] - s[0])) - params.get("_rot", 0)
                params["fill_kind"] = static("ch", 1)
                params["gradient_start"] = static("c", gv(2))
                params["gradient_end"] = static("c", gv(4))
                params["gradient_angle"] = static("f", ang)
                if gv(5, 1) != 1:
                    self.warn("Gradación radial → lineal")
                self.done("Gradación de degradado → degradado del texto (abarca la caja del texto, no los puntos exactos)")
            elif m == "ADBE Drop Shadow":
                params["shadow"] = static("b", True)
                params["shadow_color"] = static("c", gv(1))
                params["shadow_opacity"] = static("f", min(100.0, (gv(2) or 0) / 255 * 100))
                params["shadow_angle"] = static("f", gv(3) or 135)
                params["shadow_distance"] = static("f", gv(4) or 0)
                params["shadow_blur"] = static("f", gv(5) or 0)
                if gv(6):
                    self.warn("Sombra paralela «solo sombra» no soportada")
                self.done("Sombra paralela → sombra de la capa")
            else:
                ce = self.clip_effect(m, gv, gp, e)
                if ce is not None and ce["effect"] == "_skip":
                    continue
                if ce is None:
                    self.warn(f"efecto {e.get('n')} ({m}) no soportado")
                elif not only_layer:
                    self.warn(f"efecto {e.get('n')} en «{layer['name']}»: hay varias capas y el efecto de clip las afectaría a todas (omitido)")
                else:
                    clip_fx.append(ce)
                    self.done(f"{e.get('n')} → efecto de clip {ce['effect']}")

    def anim_or_static(self, p, kind, conv=lambda v: v):
        if p is None:
            return None
        if p.get("expr"):
            k = parse_time_mul(p["expr"])
            if k is not None:
                d = self.comp["dur"]
                self.done(f"expresión time*{k:g} → keys lineales")
                return {"value": V(kind, 0), "keyframes": [
                    {"time": 0, "value": V(kind, conv(0)), "interp": "Linear", "out_influence": 1 / 3, "in_influence": 1 / 3},
                    {"time": ticks(d), "value": V(kind, conv(k * d)), "interp": "Linear", "out_influence": 1 / 3, "in_influence": 1 / 3}]}
            self.warn(f"expresión en {p.get('n')}: sin hornear")
        return param_from(p, kind, self.fps, conv)

    def clip_effect(self, m, gv, gp, e):
        P = {}
        if m == "ADBE Glo2" and int(gv(1, 2)) == 1:  # 1 = canal alfa, 2 = canales de color
            # resplandor a partir del canal alfa → halo alrededor de la forma
            P["glow"] = static("f", min(100.0, gv(3, 30)))
            P["brightness"] = static("f", min(255.0, 212.0 * (gv(4, 1) or 0)))
            col = gv(12, [1, 1, 1, 1]) if int(gv(7, 1)) == 2 else [1, 1, 1, 1]
            P["start_color"] = static("c", col[:3])
            P["end_color"] = static("c", col[:3])
            self.warn("Resplandor basado en alfa → Alpha Glow (aproximado: sin modos de composición)")
            return {"effect": "alpha_glow", "enabled": True, "params": P}
        if m == "ADBE Glo2":
            P["threshold"] = static("f", min(100.0, gv(2, 60)))
            P["radius"] = self.anim_or_static(gp(3), "f")
            P["intensity"] = static("f", (gv(4, 1) or 0) * 100)
            return {"effect": "wonder_glow", "enabled": True, "params": P}
        if m == "ADBE Gaussian Blur 2":
            p = gp(1)
            if not p or (not p.get("keys") and not p.get("expr") and (p.get("v") or 0) == 0):
                return {"effect": "_skip"}
            P["blurriness"] = self.anim_or_static(p, "f")
            return {"effect": "gaussian_blur", "enabled": True, "params": P}
        if m == "ADBE Turbulent Displace":
            P["displacement"] = static("ch", max(0, int(gv(1, 1)) - 1))
            P["amount"] = self.anim_or_static(gp(2), "f")
            P["size"] = self.anim_or_static(gp(3), "f")
            P["offset"] = static("v2", as_vec(gv(4, [0, 0]))[:2])
            P["complexity"] = static("f", gv(5, 1))
            P["evolution"] = self.anim_or_static(gp(6), "f")
            P["pinning"] = static("ch", min(3, max(0, int(gv(12, 2)) - 1)))
            return {"effect": "turbulent_displace", "enabled": True, "params": P}
        if m == "ADBE Posterize Time":
            P["rate"] = static("f", gv(1, 12))
            return {"effect": "posterize_time", "enabled": True, "params": P}
        if m == "ADBE Tint":
            P["black"] = static("c", gv(1))
            P["white"] = static("c", gv(2))
            P["amount"] = static("f", gv(3, 100))
            return {"effect": "tint", "enabled": True, "params": P}
        return None

    # -- una capa de texto
    def text_layer(self, layer, layers, base_params, uid, clip_fx, only_layer):
        tp = deep(layer["props"], "ADBE Text Properties")
        doc = (find(kids(tp), "ADBE Text Document") or {}).get("v") or {}
        params = json.loads(json.dumps(base_params))
        fam, sty, exact = resolve_font(doc.get("font", "Arial"))
        if not exact:
            self.warn(f"fuente {doc.get('font')} no instalada exacta → {fam} {sty}")
        params["text"] = static("t", doc.get("text", ""))
        params["name"] = static("t", layer["name"])
        params["font"] = static("t", fam)
        params["font_style"] = static("t", sty)
        params["size"] = static("f", doc.get("fontSize", 100))
        params["tracking"] = static("f", doc.get("tracking", 0))
        params["leading"] = static("f", 0)
        params["align"] = static("ch", ALIGN.get(str(doc.get("justification")), 0))
        params["caps"] = static("ch", 1 if doc.get("allCaps") else 0)
        params["faux_bold"] = static("b", bool(doc.get("fauxBold")))
        params["fill"] = static("b", bool(doc.get("applyFill", True)))
        params["fill_kind"] = static("ch", 0)
        if doc.get("fillColor"):
            params["fill_color"] = static("c", doc["fillColor"])
        params["stroke"] = static("b", bool(doc.get("applyStroke")))
        if doc.get("applyStroke"):
            params["stroke_color"] = static("c", doc.get("strokeColor", [0, 0, 0]))
            params["stroke_width"] = static("f", doc.get("strokeWidth", 1))
        for k in ("shadow", "background", "stroke2", "underline", "strikethrough"):
            params[k] = static("b", False)
        if doc.get("boxText"):
            params["box_width"] = static("f", doc["boxTextSize"][0])
            params["box_height"] = static("f", doc["boxTextSize"][1])
            self.warn("texto de párrafo: posición de la caja sin comprobar")
        # transformar
        t = self.xform(layer)
        A, pang, psc = self.parent_affine(layer, layers)
        apply = lambda v: [A[0] * v[0] + A[2] * v[1] + A[4], A[1] * v[0] + A[3] * v[1] + A[5]]
        params["position"] = param_from(t["ADBE Position"], "v2", self.fps, lambda v: apply(as_vec(v)[:2]))
        params["anchor"] = param_from(t["ADBE Anchor Point"], "v2", self.fps, lambda v: as_vec(v)[:2])
        params["uniform_scale"] = static("b", False)
        params["scale"] = param_from(t["ADBE Scale"], "f", self.fps, lambda v: as_vec(v)[1] * psc[1])
        params["scale_width"] = param_from(t["ADBE Scale"], "f", self.fps, lambda v: as_vec(v)[0] * psc[0])
        params["rotation"] = param_from(t["ADBE Rotate Z"], "f", self.fps, lambda v: as_vec(v)[0] + pang)
        params["_rot"] = as_vec(t["ADBE Rotate Z"]["v"])[0] + pang
        op = param_from(t["ADBE Opacity"], "f", self.fps)
        # entrada / salida de la capa → keys de retención en la opacidad
        tin, tout, dur = layer.get("tin", 0), layer.get("tout", self.comp["dur"]), self.comp["dur"]
        if tin > 1e-3 or tout < dur - 1e-3:
            if op.get("keyframes"):
                self.warn(f"«{layer['name']}»: entra/sale a mitad y su opacidad ya tiene keys (se ignora el recorte)")
            else:
                full = op["value"]["Float"]
                ks = []
                if tin > 1e-3:
                    ks.append({"time": 0, "value": V("f", 0), "interp": "Hold", "out_influence": 1 / 3, "in_influence": 1 / 3})
                ks.append({"time": ticks(tin), "value": V("f", full), "interp": "Hold", "out_influence": 1 / 3, "in_influence": 1 / 3})
                if tout < dur - 1e-3:
                    ks.append({"time": ticks(tout), "value": V("f", 0), "interp": "Hold", "out_influence": 1 / 3, "in_influence": 1 / 3})
                op = {"value": ks[0]["value"], "keyframes": ks}
                self.done(f"«{layer['name']}»: entrada/salida → opacidad con retención")
        params["opacity"] = op
        if layer.get("motionBlur"):
            self.warn(f"«{layer['name']}»: desenfoque de movimiento no soportado")
        more = find(kids(tp), "ADBE Text More Options")
        if more and any(abs(x) > 1e-6 for x in as_vec((find(kids(more), "ADBE Text Anchor Point Align") or {}).get("v", [0]))):
            self.warn(f"«{layer['name']}»: alineación de la agrupación de anclaje no soportada (giro/escala por letra desde la base)")
        anims = self.animators(layer, tp, params)
        self.effects(layer, params, clip_fx, only_layer)
        params.pop("_rot", None)
        extra = {"uid": uid}
        if anims:
            extra["animators"] = anims
        self.done(f"capa de texto «{layer['name']}» ({fam} {sty})")
        return {"effect": "graphic_text", "enabled": True, "layer": extra, "params": params}


MOGRT_DIR = os.path.expanduser("~/Library/Application Support/Adobe/Common/Motion Graphics Templates")


def mogrt_name(stem):
    """Nombre que da el propio MOGRT (definition.json), el mismo con el que la app lo empareja."""
    import unicodedata
    import zipfile
    want = unicodedata.normalize("NFC", stem).lower()
    for root, _, files in os.walk(MOGRT_DIR):
        for f in files:
            if f.lower().endswith(".mogrt") and unicodedata.normalize("NFC", f[:-6]).lower() == want:
                try:
                    with zipfile.ZipFile(os.path.join(root, f)) as z:
                        d = json.loads(z.read("definition.json").decode("utf-8-sig"))
                    loc = (d.get("capsuleNameLocalized") or {}).get("strDB") or []
                    n = (loc[0].get("str") if loc else None) or d.get("capsuleName")
                    if n:
                        return unicodedata.normalize("NFC", n)
                except Exception:
                    pass
    return unicodedata.normalize("NFC", stem)


def convert(path, name=None):
    comp = json.load(open(path, encoding="utf-8"))
    if "error" in comp:
        raise SystemExit(f"{path}: el volcado tiene error: {comp['error']}")
    name = name or mogrt_name(os.path.splitext(os.path.basename(path))[0])
    c = Conv(comp, name)
    base = json.load(open(BASE_FCGT, encoding="utf-8"))["layers"][0]["params"]
    for k in ("opacity", "position"):
        base[k].pop("keyframes", None)
    layers_ae = comp["layers"]
    visible_text = [l for l in layers_ae if l.get("on") and l.get("kind") == "text" and not l.get("isMatte")]
    out_layers, clip_fx = [], []
    for l in layers_ae:
        if not l.get("on"):
            continue
        k = l.get("kind")
        if k == "text":
            if l.get("isMatte") or l.get("matte"):
                c.warn(f"«{l['name']}»: mate de seguimiento no soportado")
            out_layers.append(c.text_layer(l, layers_ae, base, len(out_layers) + 1, clip_fx, len(visible_text) == 1))
        elif k in ("null", "camera", "light"):
            if k != "null":
                c.warn(f"capa {k} «{l['name']}» no soportada")
        else:
            c.warn(f"capa {k} «{l['name']}» no soportada" + (" (precomp)" if l.get("precomp") else ""))
    if comp.get("renderer") == "ADBE Ernst" or any(l.get("threeD") for l in layers_ae):
        c.warn("capas 3D: se tratan como 2D")
    clip_fx = [e for e in clip_fx if e["effect"] != "_skip"]
    # AE pinta la primera capa encima: el motor pinta en orden → invertir
    out_layers.reverse()
    controls = []
    for i, l in enumerate(out_layers):
        nm = l["params"]["name"]["value"]["Text"]
        suf = "" if len(out_layers) == 1 else f" ({nm})"
        controls.append({"id": f"texto{i + 1}", "name": "Texto" + suf, "kind": "text", "layer": l["layer"]["uid"], "param": "text"})
        controls.append({"id": f"color{i + 1}", "name": "Color" + suf, "kind": "color", "layer": l["layer"]["uid"], "param": "fill_color"})
        controls.append({"id": f"fuente{i + 1}", "name": "Fuente" + suf, "kind": "font", "layer": l["layer"]["uid"], "param": "font"})
    tpl = {
        "format": "filmcraft.graphicsTemplate", "version": 1,
        "id": "user:mogrt-" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"),
        "name": name, "category": "Mis MOGRT",
        "description": f"Convertido desde After Effects ({comp.get('name')}).",
        "author": "", "license": "", "tags": ["mogrt"],
        "canvas": [comp["w"], comp["h"]], "duration": ticks(comp["dur"]),
        "layers": out_layers,
        "graphic": {"intro": 0, "outro": 0, "designIn": 0, "designDuration": 0},
        "controls": controls,
    }
    if clip_fx:
        tpl["effects"] = clip_fx
    if not out_layers:
        c.warn("sin capas de texto convertibles")
    return tpl, {"mogrt": name, "convertido": c.ok, "no_convertido": c.no, "completo": not c.no}


def main(argv):
    out_dir, name, files = ".", None, []
    i = 0
    while i < len(argv):
        if argv[i] == "--out":
            out_dir = argv[i + 1]
            i += 2
        elif argv[i] == "--nombre":
            name = argv[i + 1]
            i += 2
        else:
            files.append(argv[i])
            i += 1
    os.makedirs(out_dir, exist_ok=True)
    for f in files:
        tpl, inf = convert(f, name if len(files) == 1 else None)
        base = os.path.join(out_dir, tpl["name"])
        if tpl["layers"]:
            with open(base + ".fcgt", "w", encoding="utf-8") as fh:
                json.dump(tpl, fh, ensure_ascii=False, indent=1)
        with open(base + ".informe.json", "w", encoding="utf-8") as fh:
            json.dump(inf, fh, ensure_ascii=False, indent=1)
        print(f"{tpl['name']}: {len(tpl['layers'])} capas, {len(tpl.get('effects', []))} efectos; pendiente: {len(inf['no_convertido'])}")
        for s in inf["no_convertido"]:
            print("   ·", s)


if __name__ == "__main__":
    main(sys.argv[1:])
