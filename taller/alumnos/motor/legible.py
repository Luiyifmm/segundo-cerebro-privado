# Legibilidad (prueba 23-11, sin tokens). Dos fallos que vi en la 1.ª prueba del motor:
#  1) Texto demasiado pequeño: tarjetas normales de lado 240-260 dejan la etiqueta en ~30 px (no se lee en el móvil).
#  2) Elementos «detras» que quedan tapados por la cabeza o el cuerpo: se pierde el texto («…erte» en vez de «3, con suerte»).
# Uso: PY legible.py <carpeta> [estatico]   (estatico: solo tamaños, antes de renderizar; sin él mira también el recorte de la persona)
import json, os, sys
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); d = sys.argv[1]; SOLO = 'estatico' in sys.argv
S = json.load(open(os.path.join(AQUI, d, 'spec.json'))); FPS = 30
ns = {'__file__': os.path.join(AQUI, 'margenes.py')}; exec(open(os.path.join(AQUI, 'margenes.py')).read().split('\ndirs =')[0], ns); cajas = ns['cajas']
MIN = 40   # px de alto de letra en 1080x1920: por debajo no se lee en el móvil (subtítulos de relleno = 44)
TR = [tuple(x) for x in S['tramos']]
def mont(t):
    if S.get('tiempos') != 'bruto': return t
    off = 0.0
    for s, e in TR:
        if t < s - .06: return off
        if t <= e + .06: return off + max(0, min(t, e) - s)
        off += e - s
    return off
avisos = []
for i, e in enumerate(S.get('elementos', [])):
    tp = e['tipo']; nom = '%s «%s» (%.2f s)' % (tp, str(e.get('texto', e.get('linea1', '')))[:28], e.get('t0', (e.get('items') or [{}])[0].get('t', 0)))
    if tp == 'tarjeta' and not e.get('suelta') and e.get('texto'):
        px = e.get('lado', 300) * .12
        if px < MIN: avisos.append('%s: texto de %.0f px (mínimo %d → lado ≥ %d, o usa una tarjeta «suelta»/píldora)' % (nom, px, MIN, MIN / .12))
    if tp in ('pill', 'pildoras') and e.get('tam', 46 if tp == 'pill' else 42) < MIN - 4: avisos.append('%s: tam %s < %d' % (nom, e.get('tam'), MIN - 4))
import re as _re
EMO = _re.compile('[\U0001F300-\U0001FAFF☀-➿⭐✅❌‍️]')
def textos(x, ruta=''):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ('emoji', 'emoji2', 'img'): continue
            yield from textos(v, ruta + '.' + k)
    elif isinstance(x, list):
        for k, v in enumerate(x): yield from textos(v, ruta + '[%d]' % k)
    elif isinstance(x, str): yield ruta, x
for ruta, tx in textos(S.get('elementos', [])):
    if EMO.search(tx.replace('✓', '').replace('✕', '').replace('✗', '')):   # ✓ ✕ ✗ sí salen (los dibuja la fuente)
        avisos.append('emoji dentro de un texto (sale como ████): elementos%s = «%s» → ponlo en el campo "emoji" o quítalo' % (ruta, tx[:40]))
if not SOLO:
    W = S.get('trabajo') or ''
    sub = os.path.join(W, 'sujeto')
    lista = [(n, b) for n, b in cajas(S)]
    for i, e in enumerate(S.get('elementos', [])):
        if not e.get('detras'): continue
        t0 = e.get('t0', min((it['t'] for it in e.get('items', [])), default=0)); t1 = e.get('t1', t0 + 2)
        nom_ = e['tipo'] + ' ' + str(e.get('texto', e.get('linea1', e.get('titulo', ''))))[:28]
        b = next((bb for n, bb in lista if n == nom_), None)
        if not b: continue
        # cada ítem de una lista de píldoras por separado (cada una tiene su texto)
        cajas_el = [(it.get('texto', ''), (b[0], e.get('y', 250) + k * (122 if e.get('ui') else 124), b[2], e.get('y', 250) + k * (122 if e.get('ui') else 124) + 100), it['t']) for k, it in enumerate(e['items'])] if e['tipo'] == 'pildoras' else [(e.get('texto', ''), b, t0)]
        for txt, (x0, y0, x1, y1), ti in cajas_el:
            peor = 0
            for tt in [ti + (t1 - ti) * k / 4 for k in range(5)]:
                f = int(round(mont(tt) * FPS)); p = os.path.join(sub, 's_%04d.png' % f)
                if not os.path.exists(p): continue
                a = Image.open(p).split()[-1].crop((int(max(0, x0)), int(max(0, y0)), int(min(1080, x1)), int(min(1920, y1))))
                h = a.histogram(); peor = max(peor, sum(h[128:]) / max(1, sum(h)))
            if peor > .12: avisos.append('%s «%s»: la persona tapa el %.0f %% (detras=true): bájalo/súbelo o quita «detras»' % (e['tipo'], txt, peor * 100))
print('%-15s %s' % (d, 'OK' if not avisos else '%d ilegibles' % len(avisos)))
for a in avisos: print('    ', a)
