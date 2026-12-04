# Entrega del lote 01-12 + re-entrega de lo del 30-11 en la base NUEVA (orden de Luis 02-12: «entrega los vídeos»).
# Uso: uv run -q --with "psycopg[binary]" python entrega.py [--si]   (sin --si: en seco)
import json, os, glob, sys, subprocess, datetime
exec(open('panel.py').read().split("if __name__")[0])
SI = '--si' in sys.argv; M = os.path.expanduser('~/Videos-Remotion/alumnos/motor'); MED = os.path.expanduser('~/EDICION/3 PROYECTOS/Alumnos Trainer10x/MEDIA/')
P = {x['video_id']: x for x in json.load(open('_panel.json'))}
NO = {'mx24ehh4jg1it12x', 'mx3cghao0oqzpxd0', 'mwv1dnw7inhrcbo0', 'mwuyltm6ndxbuzlj', 'mx3cb5xpdjjqof3x', 'mwurs177umuk557v',  # Pedro sin vídeo · duplicados · Alejandro
      'mwtpfvw2cvxuydjd', 'mwtsowhy2tuasof5', 'mwttxh64avouy19x'}                                                   # (los del 30-11 van abajo con su archivo)
L = []
for vid, x in P.items():
    if vid in NO: continue
    f = (glob.glob(f"{M}/salida/{x['alumno']}/t10x-{vid} - motor v2 lote (música).mp4") or glob.glob(f"{M}/salida/{x['alumno']}/t10x-{vid} - motor lote (música).mp4"))[0]
    L.append((vid, x['alumno'], f))
L += [('mwtpfvw2cvxuydjd', 'Biel', MED + 'Biel Medina Hernandez/Biel - Juanma record en banca (biel1) - v2 lote (música).mp4'),
      ('mwtsowhy2tuasof5', 'Biel', MED + 'Biel Medina Hernandez/Biel - Juanma record en banca (biel2) - v2 lote (música).mp4'),
      ('mwttxh64avouy19x', 'Verónica', MED + 'Verónica Masedo Lameiras/Veronica - 20 cosas que te roban la energia +40 - v1 lote (música).mp4'),
      ('mw9rv9j8n7492uff', 'Paula', MED + 'Paula Font Arrayas/Paula - El gimnasio segun TikTok 2026 - v1 lote (música).mp4')]
TMP = '/private/tmp/claude-501/-Users-luiyi/1faa370a-c262-40ed-8c8e-793fb9e38e21/scratchpad/portadas'; os.makedirs(TMP, exist_ok=True)
for vid, al, f in L:
    with db() as c: r = c.execute("select estado, version, cliente_id from t10x.videos where id=%s", (vid,)).fetchone()
    print(f"{al[:22]:22} {vid} {r['estado']:9} v{r['version']} <- {os.path.basename(f)[:60]} ({os.path.getsize(f)/1e6:.0f} MB)")
    if not SI: continue
    if r['estado'] == 'entregado': print('   ya entregado, salto'); continue
    subir(vid, f, True, 'Versión subida por Luis')
    with db() as c: r = c.execute("select version, cliente_id from t10x.videos where id=%s", (vid,)).fetchone()
    jpg = f"{TMP}/{vid}.jpg"; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.0', '-i', f, '-frames:v', '1', '-q:v', '3', jpg], check=True)
    clave = f"alumnos/{r['cliente_id']}/{vid}/portada-v{r['version']}.jpg"
    subprocess.run(['curl', '-sSf', '-X', 'PUT', '-H', 'Content-Type: image/jpeg', '-T', jpg, firmar('PUT', clave)], check=True)
    ap = json.dumps([{'quien': 'claude-luis', 'que': f"portada v{r['version']}", 'fecha': datetime.datetime.now(datetime.timezone.utc).isoformat()},
                     {'quien': 'claude-luis', 'que': 'entregado (orden de Luis 02-12)', 'fecha': datetime.datetime.now(datetime.timezone.utc).isoformat()}])
    with db() as c: x = c.execute("""UPDATE t10x.videos SET portada=%s, estado='entregado', entregado_at=now(), updated_at=now(),
            historial = coalesce(historial,'[]'::jsonb) || %s::jsonb WHERE id=%s RETURNING estado, version""", (clave, ap, vid)).fetchone()
    print('   ENTREGADO', x)
