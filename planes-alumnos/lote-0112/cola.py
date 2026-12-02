# Cola del lote 01-12: monta con el motor de estilo (~/Videos-Remotion/alumnos/motor) cada vídeo de _panel.json, uno tras otro.
# Uso: python3 cola.py [video_id …]   (sin argumentos: todos los de EDITAR). Log: cola.log. Salta los que ya tienen resultado.json.
import json, os, subprocess, sys, shutil, datetime
AQUI = os.path.dirname(os.path.abspath(__file__)); M = os.path.expanduser('~/Videos-Remotion/alumnos/motor')
FM = os.path.expanduser('~/Proyectos/amin/edicion-motor/luis/fichas/alumnos/')
# Fuera: Biel ×2 y Verónica (ya hechos 30-11) · Lorena mwv1dnw7 (mismo bruto que mx0auaj3) · Alba mwuyltm6 (2.ª subida con nota = mwv4g4aa)
# · Jonatan mx3cb5xp (mismo bruto que mx3c5rg5; sus tomas se juntan en mx3c5rg5)
FUERA = {'mwtpfvw2cvxuydjd', 'mwtsowhy2tuasof5', 'mwttxh64avouy19x', 'mwv1dnw7inhrcbo0', 'mwuyltm6ndxbuzlj', 'mx3cb5xpdjjqof3x', 'mwurs177umuk557v'}  # + Alejandro: solo 1 clip de 7 s, faltan vídeos y audio
P = json.load(open(os.path.join(AQUI, '_panel.json')))
ids = sys.argv[1:] or [x['video_id'] for x in P if x['video_id'] not in FUERA]
def log(*a):
    with open(os.path.join(AQUI, 'cola.log'), 'a') as f: print(datetime.datetime.now().strftime('%d-%m %H:%M'), *a, file=f, flush=True)
for vid in ids:
    x = next(p for p in P if p['video_id'] == vid); job = 't10x-' + vid; jd = os.path.join(M, job)
    if os.path.exists(os.path.join(jd, 'resultado.json')): log('ya hecho', job); continue
    os.makedirs(jd, exist_ok=True)
    src = os.path.join(AQUI, vid); b = next(f for f in os.listdir(src) if f.startswith('bruto.'))
    if not os.path.exists(os.path.join(jd, b)): os.link(os.path.join(src, b), os.path.join(jd, b))
    shutil.copy2(os.path.join(src, 'ficha.json'), os.path.join(jd, 'ficha.json'))
    log('preparar', job, x['alumno'], '|', x['titulo'][:60])
    r = subprocess.run([os.path.join(M, 'preparar_motor.sh'), jd], capture_output=True, text=True)
    open(os.path.join(jd, 'preparar.log'), 'w').write(r.stdout + r.stderr)
    if r.returncode: log('ERROR preparar', job, (r.stdout + r.stderr)[-200:]); continue
    fm = FM + x['cliente'] + '.json'
    r = subprocess.run(['python3', 'motor_estilo.py', job] + (['--ficha-marca', fm] if os.path.exists(fm) else []), cwd=M,
                       capture_output=True, text=True, timeout=4 * 3600)
    open(os.path.join(jd, 'motor.log'), 'w').write(r.stdout + r.stderr)
    if r.returncode or not os.path.exists(os.path.join(jd, 'resultado.json')): log('ERROR motor', job, (r.stdout + r.stderr)[-300:].replace('\n', ' ')); continue
    res = json.load(open(os.path.join(jd, 'resultado.json')))
    log('LISTO', job, res['final'], f"{res.get('coste_ia_usd')} USD", '| avisos:', len(res.get('avisos', [])))
log('FIN de la cola')
