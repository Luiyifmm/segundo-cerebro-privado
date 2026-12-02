#!/usr/bin/env python3
# Motor de alumnos con el estilo aprobado (Luis, 23-11-2026: prueba «Sí, prueba con uno» → «Conéctalo ya»). Lo llama luis/trabajador.py.
# El motor deja de usar su montador propio: un Claude sin pantalla escribe el spec.json del sistema de lotes (v3)
# leyendo «Estilo de edición · reglas aprobadas.md», y los scripts sin tokens montan, comprueban y mezclan.
# No toca el panel ni la base de datos: deja el vídeo en salida/<alumno>/ y el resumen en <carpeta>/resultado.json (el trabajador sube).
# Uso: python3 motor_estilo.py <carpeta con bruto.mp4, ficha.json y prep/> [--ficha-marca ruta.json] [--solo-spec]
import os, sys, json, re, glob, subprocess, time, shutil
AQUI = os.path.dirname(os.path.abspath(__file__))
PY = os.path.expanduser('~/Videos-Remotion/herramientas/entornos/whisperx/bin/python')
ESTILO = os.path.expanduser('~/EDICION/0 CLAUDE EDITOR/4 ENTRENAMIENTO/Estilo de edición · reglas aprobadas.md')
SKILL = os.path.expanduser('~/.claude/skills/lote-alumnos/SKILL.md')
MUS = os.path.expanduser('~/Proyectos/amin/sala-edicion/public/lib/musica/')
EJ_CAND = ('alvaro4', 'carlos10', 'lorena3')   # specs v3 de otros vídeos como ejemplo de formato (nunca el del vídeo que se monta)   # formato de spec v3 (otros vídeos)

_TOKEN = os.path.expanduser('~/.config/claude-editor/claude-token')   # el mismo token sin pantalla del motor (Luis 14-11)
if not os.environ.get('CLAUDE_CODE_OAUTH_TOKEN') and os.path.exists(_TOKEN):
    os.environ['CLAUDE_CODE_OAUTH_TOKEN'] = ''.join(open(_TOKEN).read().split())

def BRUTO(c): return sorted(glob.glob(os.path.join(c, 'bruto.*')))[0]

def ejemplos(carpeta):
    b = os.path.basename(carpeta).split('-motor')[0]
    return [os.path.join(os.path.expanduser('~/EDICION/3 PROYECTOS/Alumnos Trainer10x/PLANES/lote-1711'), d, 'spec.json') for d in EJ_CAND if d != b][:2]

COSTE = [0.0]
CLAUDE = os.environ.get('CLAUDE_BIN') or shutil.which('claude') or os.path.expanduser('~/.local/bin/claude')

def log(*a): print(time.strftime('%H:%M:%S'), *a, flush=True)

def claude(prompt, cwd, timeout=1800):
    try: return _claude(prompt, cwd, timeout)
    except RuntimeError as e:
        if 'sin JSON' not in str(e): raise
        log('respuesta sin JSON válido, repito una vez'); return _claude(prompt + '\n\nDevuelve SOLO el bloque ```json, sin texto después.', cwd, timeout)

def _claude(prompt, cwd, timeout=1800):
    cmd = [CLAUDE, '-p', '--output-format', 'json', '--model', 'opus', '--allowedTools', 'Read']
    r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, cwd=cwd, timeout=timeout)
    out = json.loads(r.stdout or '{}'); txt = out.get('result') or ''
    if out.get('is_error') or not txt: raise RuntimeError('Claude sin respuesta: ' + (txt or r.stderr or '')[-300:])
    COSTE[0] += float(out.get('total_cost_usd') or 0)
    log('Claude: %.2f USD, %s s' % (float(out.get('total_cost_usd') or 0), round((out.get('duration_ms') or 0) / 1000)))
    return leer_json(txt), txt

def leer_json(txt):
    """El JSON de la respuesta: prueba cada bloque ```json y, si no, el primer objeto completo (ignora el texto de después)."""
    cands = re.findall(r'```json\s*(.*?)```', txt, re.S) + [txt[i:] for i in [m.start() for m in re.finditer(r'\{', txt)][:3]]
    for c in cands:
        try:
            o, _ = json.JSONDecoder().raw_decode(c.strip())
            if isinstance(o, dict) and 'spec' in o: return o
        except ValueError: pass
    raise RuntimeError('sin JSON válido: ' + txt[-300:])

def palabras_txt(ws):
    return '\n'.join('%.2f-%.2f %s%s' % (w['inicio'], w['fin'], w['texto'], '' if w.get('fiable', True) else ' (?)') for w in ws)

def prompt_spec(carpeta, ficha, marca):
    ws = json.load(open(os.path.join(carpeta, 'prep', 'palabras.json'))); ws = ws['palabras'] if isinstance(ws, dict) else ws
    skill = open(SKILL).read(); skill = skill[skill.index('## spec.json'):]   # formato del spec + elementos v2/v3
    ej = '\n\n'.join('### ejemplo %d (otro vídeo; sus rutas de imágenes NO existen aquí)\n```json\n%s\n```' % (i + 1, open(p).read()) for i, p in enumerate(ejemplos(carpeta)) if os.path.exists(p))
    hojas = sorted(glob.glob(os.path.join(carpeta, 'prep', 'hojas', '*.jpg')))
    imgs = sorted(os.path.relpath(p, carpeta) for p in glob.glob(os.path.join(carpeta, '**', '*.png'), recursive=True) if '/prep/' not in p)
    flow = sorted('../_flow/' + os.path.relpath(p, os.path.join(AQUI, '_flow')) for p in glob.glob(os.path.join(AQUI, '_flow', '**', '*.cut.png'), recursive=True))
    perfil = [p for p in glob.glob(os.path.join(AQUI, '_perfiles', '*.jpg')) if os.path.basename(p)[:-4] in (ficha.get('instagram') or '').lstrip('@')]
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', BRUTO(carpeta)], capture_output=True, text=True).stdout)
    return f"""Eres el editor de vídeo de Luis. Vas a decidir la edición completa de un reel de un alumno de Trainer10x escribiendo el spec.json que montan unos scripts.
Trabajas solo: nadie te va a contestar. No preguntes; decide y explica.

# 1. El estilo de Luis (MANDA). Regla = siempre. Recurso = solo si el vídeo lo pide.
{open(ESTILO).read()}

Orden de mando: notas del alumno > este estilo > ejemplos. Si la nota del alumno pide algo concreto (un color, música, transiciones), se hace.
Cada recurso necesita una función (explicar, contrastar, emocionar, reforzar, recuperar la atención, conectar). Sin función, no entra.

# 2. El vídeo
- Alumno: {ficha.get('alumno')} · {ficha.get('instagram')}
- Título: {ficha.get('titulo')}
- Nota del alumno: {ficha.get('nota') or '—'}
- Correcciones: {ficha.get('correcciones') or '—'}
- Guion: {ficha.get('guion') or '—'}
- Bruto: {os.path.basename(BRUTO(carpeta))}, {dur:.2f} s, iPhone HLG (hdr: true), 1080x1920 en la salida.
- Marca propuesta del alumno (pendiente de revisar; la nota del alumno manda sobre ella): {json.dumps(marca, ensure_ascii=False)}
- Foto de perfil para el CTA: {('../_perfiles/' + os.path.basename(perfil[0])) if perfil else 'no hay: CTA sin foto'}

Dónde está la persona (Vision, coordenadas de 1080x1920):
{persona(carpeta, dur)}
Legibilidad (control automático): ningún texto por debajo de 40 px; nada de emojis dentro de los textos (la letra no los tiene: salen como cuadrados; usa el campo "emoji"); una tarjeta normal (no «suelta») necesita lado ≥ 340; con «detras»: true, el texto no puede quedar detrás de la cabeza ni del cuerpo (ponlo por encima de la cabeza o a un lado).

Hojas de fotogramas del bruto (2 por segundo, tiempos en cada miniatura): MÍRALAS con Read antes de decidir: {', '.join(os.path.relpath(h, carpeta) for h in hojas)}

Transcripción verificada (s del bruto; «(?)» = palabra poco fiable, revisar con la hoja):
{palabras_txt(ws)}

# 3. Imágenes que EXISTEN (no inventes rutas; si no hay imagen, usa emoji)
- Del alumno (en la carpeta): {', '.join(imgs) or 'ninguna'}
- Biblioteca de recortes (objetos sobre transparente, sirven para mg_esquinas o tarjetas): {', '.join(flow) or 'ninguna'}
No puedes generar imágenes nuevas (Google Flow no está disponible sin pantalla). Si una idea pide una imagen que no existe, usa emoji o otro recurso y anótalo en «faltan_imagenes».

# 4. Música disponible (nombre exacto del archivo para "musica")
{', '.join(sorted(os.listdir(MUS)))}

# 5. Formato del spec.json (manual del sistema de lotes)
{skill}

{ej}

# 6. Qué devuelves
Un único bloque ```json con:
{{"direccion": {{"formato": "...", "mensaje": "una frase", "emocion": "...", "gancho": "qué y por qué", "quitar": "...", "reforzar": "...", "respirar": "dónde"}},
  "decisiones": [{{"t": 3.3, "recurso": "tarjeta suelta con órbita", "funcion": "...", "regla": "id del estilo, p. ej. 18-11-M4"}}],
  "faltan_imagenes": ["..."],
  "spec": {{ ... spec.json completo con "tiempos": "bruto", "bruto": "<archivo del bruto>", "palabras": "prep/palabras.json" ... }} }}
Comprueba antes de devolver: tramos que no corten palabras, nada en y < 240 ni y > 1580 ni x > 975 (salvo pantallas completas), nada sobre la cara, "frases" literales de lo que dice (sin parafrasear), subtítulos [44, 84] / 840.
"""

def correr(*a, **kw):
    r = subprocess.run([str(x) for x in a], capture_output=True, text=True, cwd=AQUI, **kw); return (r.stdout + r.stderr).strip()

FIJOS = ('bruto', 'palabras', 'tiempos', 'version', 'titulo_salida', 'trabajo', 'alumno')
MALO = r'MEDIA PALABRA|fuera de margen|sin transcripci|ilegibles|[1-9]\d* con la cara tapada'

def persona(carpeta, dur):
    """Dónde está la persona (Vision) en 6 instantes del bruto: para que el spec no ponga textos detrás de la cabeza ni encima de la cara."""
    tmp = '/private/tmp/motor-estilo/_persona_' + os.path.basename(carpeta); os.makedirs(tmp, exist_ok=True); fs = []
    for k in range(6):
        t = dur * (k + .5) / 6; f = os.path.join(tmp, 'p%d.jpg' % k); fs.append((t, f))
        subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-ss', '%.2f' % t, '-i', BRUTO(carpeta), '-frames:v', '1', '-vf', 'scale=1080:1920', f])
    out = subprocess.run([os.path.expanduser('~/Videos-Remotion/herramientas/composicion/sujeto')] + [f for t, f in fs], capture_output=True, text=True).stdout
    lin = []
    for (t, f), ln in zip(fs, [l for l in out.splitlines() if l.startswith('{')]):
        cs = sorted(json.loads(ln).get('caras', []), key=lambda c: -(c['caja'][2] - c['caja'][0]))
        if cs: x0, y0, x1, y1 = cs[0]['caja']; h = y1 - y0; lin.append('t=%.1f s: cara x %d–%d, y %d–%d; cabeza (con pelo) desde y≈%d' % (t, x0, x1, y0, y1, y0 - .45 * h))
    return '\n'.join(lin) or 'no detectada'

def controles(nombre, despues=False):
    PYR = PY
    a = [correr('python3', 'cortes.py', nombre), correr('python3', 'margenes.py', nombre), correr(PYR, 'legible.py', nombre, *([] if despues else ['estatico']))]
    if despues: a.append(correr(PYR, 'reel_alumno.py', os.path.join(nombre, 'spec.json'), 'caras'))
    return '\n'.join(a)

def corregir(p, S, avisos, carpeta, n):
    fix = p + '\n\n# 7. Tu versión anterior tuvo estos avisos de los controles automáticos. Corrige SOLO eso (sin cambiar lo demás) y devuelve el mismo formato.\nAvisos:\n' + avisos + '\nSpec anterior:\n```json\n' + json.dumps(S, ensure_ascii=False) + '\n```'
    res, txt = claude(fix, carpeta); open(os.path.join(carpeta, 'respuesta_claude_%d.md' % n), 'w').write(txt)
    S2 = res['spec']; S2.update({k: S[k] for k in FIJOS})
    json.dump(S2, open(os.path.join(carpeta, 'spec.json'), 'w'), ensure_ascii=False, indent=1); return S2

def main():
    carpeta = os.path.abspath(sys.argv[1]); nombre = os.path.basename(carpeta)
    ficha = json.load(open(os.path.join(carpeta, 'ficha.json')))
    fm = sys.argv[sys.argv.index('--ficha-marca') + 1] if '--ficha-marca' in sys.argv else None
    marca = json.load(open(fm)) if fm and os.path.exists(fm) else {}
    p = prompt_spec(carpeta, ficha, marca); open(os.path.join(carpeta, 'prompt.md'), 'w').write(p)
    log('prompt', len(p), 'caracteres → Claude (opus) escribe el spec')
    res, txt = claude(p, carpeta); open(os.path.join(carpeta, 'respuesta_claude.md'), 'w').write(txt)
    S = res['spec']
    S.update({'bruto': os.path.basename(BRUTO(carpeta)), 'palabras': 'prep/palabras.json', 'tiempos': 'bruto', 'version': 'motor',
              'titulo_salida': nombre, 'trabajo': '/private/tmp/motor-estilo/' + nombre,
              'alumno': ficha.get('alumno', S.get('alumno', nombre))})
    json.dump(S, open(os.path.join(carpeta, 'spec.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump({k: v for k, v in res.items() if k != 'spec'}, open(os.path.join(carpeta, 'direccion.json'), 'w'), ensure_ascii=False, indent=1)
    n = 2
    for vuelta in range(2):           # controles sin tokens antes de renderizar; si avisan, Claude corrige (máx. 2)
        av = controles(nombre); log('controles antes del render:\n' + av)
        if not re.search(MALO, av, re.I): break
        S = corregir(p, S, av, carpeta, n); n += 1
    if '--solo-spec' in sys.argv: return
    for vuelta in range(2):           # render + controles que necesitan los fotogramas (cara tapada, texto tapado por la persona)
        log('render (base → sujeto → anim → hoja → sonido → caras)…'); log(correr('./render_v2.sh', nombre, timeout=5400))
        av = controles(nombre, despues=True); log('controles tras el render:\n' + av)
        if not re.search(MALO, av, re.I) or vuelta == 1: break
        S = corregir(p, S, av, carpeta, n); n += 1
    ver = correr('python3', 'verificar.py', AQUI, nombre); log(ver)
    final = os.path.join(AQUI, 'salida', S['alumno'], '%s - motor lote (%s).mp4' % (nombre, 'música' if (S.get('musica') or S.get('musicas')) else 'sin música'))
    if not os.path.exists(final): final = sorted(glob.glob(os.path.join(AQUI, 'salida', S['alumno'], nombre + ' - motor lote*.mp4')))[0]
    pend = [l.strip() for l in av.splitlines() if re.search(MALO, l, re.I) or l.startswith('     ') or l.startswith('    ')]
    json.dump({'final': final, 'coste_ia_usd': round(COSTE[0], 2), 'avisos': pend, 'verificar': ver,
               **json.load(open(os.path.join(carpeta, 'direccion.json'))), 'spec': S}, open(os.path.join(carpeta, 'resultado.json'), 'w'), ensure_ascii=False, indent=1)
    log('resultado', final, '%.2f USD' % COSTE[0])

if __name__ == '__main__': main()
