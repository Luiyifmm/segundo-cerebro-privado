#!/usr/bin/env python3
"""Trae las entregas del repo privado a la bóveda como PROPUESTA. Solo copia datos: no ejecuta nada ni sobrescribe."""
import os, re, sys, stat, hashlib, subprocess, datetime

REPO = os.environ.get('REF_REPO', os.path.expanduser('~/referencias-segundo-cerebro'))
DEST = os.environ.get('REF_DEST', os.path.expanduser('~/EDICION/0 CLAUDE EDITOR/1 REFERENCIAS/De Samuel (PROPUESTA)'))
ARCHIVOS = ('analisis.md', 'entradas.json')
MAXIMO = 1_000_000

def log(t): print(datetime.datetime.now().strftime('%Y-%m-%d %H:%M'), t, flush=True)

def carpeta_real(p): 
    try: return stat.S_ISDIR(os.lstat(p).st_mode)
    except OSError: return False

def leer(p):
    try: s = os.lstat(p)
    except OSError: return None
    if not stat.S_ISREG(s.st_mode) or s.st_size > MAXIMO:
        log('omitido (enlace, no es archivo o supera 1 MB): ' + p); return None
    with open(p, 'rb') as f: return f.read()

def importar():
    base = os.path.join(REPO, 'entregas'); n = 0
    if not carpeta_real(base): return 0
    for nombre in sorted(os.listdir(base)):
        origen = os.path.join(base, nombre)
        if not carpeta_real(origen): continue
        if not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,80}', nombre):
            log('omitida (nombre no válido): ' + repr(nombre)); continue
        for a in ARCHIVOS:
            datos = leer(os.path.join(origen, a))
            if datos is None: continue
            d = os.path.join(DEST, nombre); os.makedirs(d, exist_ok=True)
            final = os.path.join(d, a)
            if os.path.exists(final):
                with open(final, 'rb') as f:
                    if f.read() == datos: continue
                raiz, ext = os.path.splitext(a)   # versión nueva al lado; lo anterior no se toca
                final = os.path.join(d, f'{raiz} (version {hashlib.sha256(datos).hexdigest()[:8]}){ext}')
                if os.path.exists(final): continue
            with open(final, 'xb') as f: f.write(datos)
            log('nuevo: ' + final); n += 1
    return n

if __name__ == '__main__':
    if '--sin-git' not in sys.argv:
        r = subprocess.run(['/usr/bin/git', '-C', REPO, '-c', 'core.symlinks=false', 'pull', '--ff-only', '-q'],
                           capture_output=True, text=True, timeout=120, env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'})
        if r.returncode: log('ERROR al descargar: ' + r.stderr.strip()); sys.exit(1)
    log(f'revisado: {importar()} archivo(s) nuevo(s)')
