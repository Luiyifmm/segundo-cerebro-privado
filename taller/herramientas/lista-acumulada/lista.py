"""Lista acumulada: de un JSON salen los PNG transparentes (un PNG por estado: 1, 1-2, 1-2-3…)
y el JSON listo para la receta de Premiere `imagenes-en-secuencia.jsx`.

Uso:
  ~/Videos-Remotion/herramientas/entornos/whisperx/bin/python lista.py <spec.json> [--maqueta]

  --maqueta  además guarda <nombre>_maqueta.jpg: el último estado sobre gris, para mirarlo rápido.

No sobrescribe: si ya existe algún PNG de salida, para (usa "sobrescribir": true en el spec).
Ver LEEME.md (campos del spec y ejemplo de 7337).
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

DEF = {
    "lienzo": [2160, 3840],
    "tamano": 60,
    "color_numero": [255, 212, 0],
    "color_texto": [255, 255, 255],
    "numero": "{n} ",
    "sombra": {"desplaza": 4, "desenfoque": 8, "opacidad": 230},
    "sobrescribir": False,
}


def rgba(c, a=255):
    return tuple(c[:3]) + (c[3] if len(c) > 3 else a,)


def cargar(ruta):
    with open(ruta, encoding="utf-8") as f:
        s = json.load(f)
    for k, v in DEF.items():
        s.setdefault(k, v)
    faltan = [k for k in ("nombre", "salida", "fuente", "y0", "paso", "columnas", "items", "fin") if k not in s]
    if faltan:
        sys.exit("ERROR: faltan campos en el spec: " + ", ".join(faltan))
    huecos = sum(c["filas"] for c in s["columnas"])
    if len(s["items"]) > huecos:
        sys.exit(f"ERROR: {len(s['items'])} ítems y solo {huecos} huecos en las columnas")
    ts = [it["t"] for it in s["items"]]
    if ts != sorted(ts) or len(set(ts)) != len(ts):
        sys.exit("ERROR: los tiempos de los ítems deben ir en orden creciente y sin repetir")
    if s["fin"] <= ts[-1]:
        sys.exit("ERROR: 'fin' debe ser posterior al último ítem")
    return s


def posicion(s, i):
    """Columna y fila del ítem i (0-based): se llena la primera columna, luego la siguiente."""
    for c in s["columnas"]:
        if i < c["filas"]:
            return c, i
        i -= c["filas"]
    raise IndexError(i)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    s = cargar(sys.argv[1])
    W, H = s["lienzo"]
    out = os.path.expanduser(s["salida"])
    os.makedirs(out, exist_ok=True)
    n_items = len(s["items"])
    nombres = [os.path.join(out, f"{s['nombre']}_lista_{n:02d}.png") for n in range(1, n_items + 1)]
    ya = [p for p in nombres if os.path.exists(p)]
    if ya and not s["sobrescribir"]:
        sys.exit(f"ERROR: ya existen {len(ya)} PNG en {out} (pon \"sobrescribir\": true si quieres rehacerlos)")

    fl = ImageFont.truetype(os.path.expanduser(s["fuente"]), s["tamano"])
    sm = s["sombra"]
    avisos = []
    for i, it in enumerate(s["items"]):
        c, fila = posicion(s, i)
        ancho = fl.getlength(s["numero"].format(n=i + 1) + it["texto"])
        x = c["x"] if c.get("alinear", "izquierda") == "izquierda" else c["x"] - ancho
        if x < 0 or x + ancho > W:
            avisos.append(f"«{it['texto']}» se sale del lienzo (x {x:.0f}–{x + ancho:.0f}, ancho {W})")
        if "limite" in c and x + ancho > c["limite"]:
            avisos.append(f"«{it['texto']}» pasa del límite de su columna ({x + ancho:.0f} > {c['limite']})")

    for n in range(1, n_items + 1):
        capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(capa)
        sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0)) if sm else None
        ds = ImageDraw.Draw(sombra) if sm else None
        for i, it in enumerate(s["items"][:n]):
            c, fila = posicion(s, i)
            num = s["numero"].format(n=i + 1)
            ancho = fl.getlength(num + it["texto"])
            x = c["x"] if c.get("alinear", "izquierda") == "izquierda" else c["x"] - ancho
            y = s["y0"] + fila * s["paso"]
            if sm:
                ds.text((x + sm["desplaza"], y + sm["desplaza"]), num + it["texto"], font=fl,
                        fill=(0, 0, 0, sm["opacidad"]))
            d.text((x, y), num, font=fl, fill=rgba(s["color_numero"]))
            d.text((x + fl.getlength(num), y), it["texto"], font=fl, fill=rgba(s["color_texto"]))
        if sm:
            capa = Image.alpha_composite(sombra.filter(ImageFilter.GaussianBlur(sm["desenfoque"])), capa)
        capa.save(nombres[n - 1])

    # JSON para la receta de Premiere: cada estado dura hasta que entra el siguiente (sin huecos).
    tiempos = [it["t"] for it in s["items"]] + [s["fin"]]
    receta = dict(s.get("premiere", {}))
    receta["imagenes"] = [{"archivo": nombres[i], "inicio": tiempos[i], "fin": tiempos[i + 1]} for i in range(n_items)]
    ruta_receta = os.path.join(out, f"{s['nombre']}_colocar.json")
    with open(ruta_receta, "w", encoding="utf-8") as f:
        json.dump(receta, f, ensure_ascii=False, indent=1)

    if "--maqueta" in sys.argv:
        fondo = Image.new("RGBA", (W, H), (90, 90, 90, 255))
        Image.alpha_composite(fondo, Image.open(nombres[-1])).convert("RGB").resize((W // 4, H // 4)).save(
            os.path.join(out, f"{s['nombre']}_maqueta.jpg"), quality=85)

    print(f"ok: {n_items} PNG en {out}")
    print(f"receta: {ruta_receta}")
    for a in avisos:
        print("AVISO:", a)


if __name__ == "__main__":
    main()
