#!/usr/bin/env python3
"""Genera guia.html: auditoría con puntuación y guía escena por escena del borrador v1."""
import json, os, subprocess, html
AQUI = os.path.dirname(os.path.abspath(__file__)); J = os.path.dirname(AQUI)
VID = "../export/AMIN_1203_01_borrador-v1.mp4"
FF = os.path.expanduser("~/.local/bin/ffmpeg")
D = json.load(open(J + "/borrador/tramos.json"))
e = html.escape
def seg(s): m, x = s.split(":"); return int(m) * 60 + float(x)

# (inicio, fin, título, estado, fotogramas, ahora, problema, [sugerencias], material)
B = [
("0:00","0:15","Gancho","mejorar",["0:01","0:15"],"Titulares detrás de la cabeza y una frase abajo.","Funciona, pero va sin música ni golpes y es donde más se juega la retención.",["Un golpe grave en cada titular y un acercamiento rápido en «NADA».","Entrada de la música justo en «GANCHOS».","Escuchar 0:14: el transcriptor entiende «cachos»."],""),
("0:15","0:34","Quién eres y qué vas a ver","arreglar",["0:18","0:30"],"Rótulo, «Cientos de millones» y panel con las 4 piezas.","Queda un arranque en falso: «para mis clientes en cualquier… en redes sociales».",["Quitar «en cualquier».","Detrás de «cientos de millones», 2 o 3 capturas reales de visitas.","Marcar con un «tic» sonoro cada línea del panel."],"Capturas reales de métricas de Amin o de clientes."),
("0:34","0:56","Pieza 1 · Delay","mejorar",["0:37","0:52"],"Tarjeta de sección, frase, panel y línea de tiempo de 0,3 s.","Se explica la teoría pero no se ve ningún gancho.",["Tarjeta vertical con un gancho lento y otro directo, usando ejemplos reales aprobados por Amin.","Color propio para esta sección, como en la referencia.","Sonido de cuenta atrás corto en la línea de 0,3 s."],"2 reels reales: uno que tarde en entenderse y uno inmediato."),
("0:56","1:14","Pieza 2 · Estética","mejorar",["1:02","1:06"],"Sección, dos frases y «4.500 decoraciones».","«4.500» en grande parece un dato, y es una exageración al hablar.",["Cambiar la cifra por iconos de decoración que se van tachando.","En «un zulo, una chabola», dos tarjetas ilustradas rápidas.","En «millones de personas», una captura real de un vídeo grabado en un sitio sencillo."],"Un reel real grabado en un sitio sencillo, con sus visitas."),
("1:14","1:31","Promesa para el final","mejorar",["1:18","1:29"],"Casi todo cara a cámara.","«Lo más importante lo diré al final» es un gancho interno y no se ve.",["Etiqueta pequeña «lo más importante: al final» con un sonido suave.","Acercamiento lento durante «lo único que necesitas»."],""),
("1:31","1:51","Lo que no tiene sentido","arreglar",["1:35","1:44"],"Dos tarjetas: caballos con flores, gimnasio en panadería.","Empieza con un resto de frase: «y que tengan que ver nada».",["Quitar el resto de frase.","Añadir dibujo o foto propia en cada tarjeta.","Golpe seco con cada cruz roja."],"Imágenes con licencia clara, o iconos dibujados."),
("1:51","2:13","Graba donde toca","mejorar",["1:53","2:08"],"Panel con 4 ejemplos durante 21 s.","Mucho rato con la misma pantalla.",["Cambiar la lista por 4 tarjetas con imagen que entran con la voz.","Volver a pantalla completa entre el segundo y el tercer ejemplo."],"4 imágenes: gimnasio, cocina, electricista, playa."),
("2:13","2:32","Coherencia","mejorar",["2:13","2:22"],"Palabra «COHERENCIA» y luego cara.","«Formato largo frente a formato corto» se entiende mejor visto.",["Marco horizontal y marco vertical lado a lado con el propio Amin.","Destacar «cómo te ves tú» con un acercamiento."],""),
("2:32","2:54","Primera impresión y móvil","mejorar",["2:45","2:50"],"Dos frases, «+50 %» y «90 %».","Las dos cifras no tienen fuente y en grande parecen promesas medidas.",["Quitar las cifras gigantes y dejar «ponte el móvil y graba».","Icono de móvil grabando en «ponte el móvil»."],"Confirmación de Amin si quiere mantener las cifras."),
("2:54","3:15","Pieza 3 · Comunicación","mejorar",["2:56","3:12"],"Tarjeta de sección y luego cara.","Entrada larga: «sobre todo, y con esto voy a enlazar al punto…».",["Recortar el enlace y entrar en «tener una comunicación clara».","Color propio de la sección y cambio de música."],""),
("3:15","3:33","Las 2 razones","arreglar",["3:16","3:26"],"Panel que abre vacío unos 3 s.","La mitad derecha queda en negro al empezar.",["Mostrar las 2 líneas atenuadas desde el inicio y encenderlas con la voz."],""),
("3:33","3:49","Tu experiencia con el miedo","respirar",["3:36","3:46"],"Solo cara a cámara.","Es el momento más honesto: no conviene taparlo.",["Sin gráficos. Acercamiento muy lento y música baja o fuera.","Como mucho, una etiqueta pequeña «caso 1: miedo»."],""),
("3:49","4:12","Miedo → emocionado","mejorar",["3:57","4:05"],"Tachado de «tengo miedo» y las dos frases.","Es la mejor idea para sacar un corto.",["Sonido de tachón y subida al aparecer «emocionado».","Sacar este bloque como reel aparte."],""),
("4:12","4:37","Trabarse y no ser experto","arreglar",["4:18","4:28"],"Frase y panel de honestidad.","El panel abre con la derecha vacía 5,6 s.",["Retrasar el panel hasta «hace falta que hables con honestidad».","En «pausas y vuelves a repetir», un efecto de rebobinado muy corto."],""),
("4:37","5:07","Sé como eres","respirar",["4:45","5:02"],"26 s sin gráficos y «háblale a un amigo».","Largo, pero es contenido personal. Si algo se acorta, que sea aquí.",["Valorar quitar la parte de «comunidad y momentos positivos».","Mantener sin gráficos; solo dos cambios de encuadre suaves."],""),
("5:07","5:34","Pieza 4 · Idea ganadora","mejorar",["5:12","5:24"],"Sección y comparación referencia frente a idea ganadora.","Se traba en «idea ganador».",["Ejemplo real de una idea validada: 2 o 3 vídeos con la misma idea y sus visitas.","Color propio de la sección."],"Capturas reales de vídeos con la misma idea."),
("5:34","5:55","Academia y llamada intermedia","arreglar",["5:35","5:50"],"«+150 alumnos» y aviso de enlace.","Arranque repetido («ayudamos a ellos a que puedan») y venta larga a mitad del vídeo.",["Quitar el arranque repetido.","Dejar la venta en unos 8 s.","Si hay testimonios o resultados reales, 3 capturas rápidas."],"Confirmar «+150» y casos de éxito con permiso."),
("5:55","6:11","Cómo sacar tu idea","arreglar",["5:57","6:06"],"Panel con 5 pasos.","Salto de cabeza a la vista en 5:54 y 5:56.",["Cambiar el encuadre en esas uniones o taparlas entrando antes al panel."],""),
("6:11","6:34","Buscar referentes","mejorar",["6:15","6:28"],"23 s solo cara.","Está explicando una búsqueda y no se ve.",["Grabación de pantalla buscando en el nicho y filtrando por visitas.","Mosaico de 3 vídeos con la misma temática."],"Grabación de pantalla de Amin (2 o 3 min)."),
("6:34","7:04","Ejemplo de salud y otros nichos","mejorar",["6:40","6:56"],"Dos tarjetas de salud y panel de nichos.","Funciona. Las tarjetas son solo texto.",["Miniaturas verticales dentro de las tarjetas.","Un icono por nicho en el panel."],"Miniaturas reales o diseñadas."),
("7:04","7:35","Recapitulación","arreglar",["7:06","7:29"],"Panel y «SIN APLICACIÓN».","El panel abre vacío 5 s.",["Mostrar las 4 piezas atenuadas desde el principio y encender una por número.","Recortar «si por lo que sea no te acuerdas…»."],""),
("7:35","7:54","2027 y tres años","mejorar",["7:36","7:47"],"«2027» y dos frases.","Es el tramo emocional y falta música que lo suba.",["La música crece desde aquí.","Dos columnas: «empiezas ahora» y «no das el paso»."],""),
("7:54","8:10","Cierre: todo o nada","arreglar",["7:59","8:08"],"«TU MARCA» y «TODO O NADA».","Se traba justo en «en este de un mil veintisiete».",["Quitar ese trozo y dejar «el activo más valioso que puedes construir».","Golpe final de música en «todo o nada»."],""),
("8:10","8:38","Llamada final","arreglar",["8:20","8:37"],"Tarjeta «Agenda una llamada».","Divaga y acaba con la palmada a la cámara.",["Dejarlo en unos 15 s: para quién es, qué pasa en la llamada y dónde está el enlace.","Cortar antes de la palmada.","Dejar los últimos 10 a 20 s con hueco para la pantalla final de YouTube."],""),
]
# (criterio, estado, detalle)
R = [("Gancho entendible en los primeros segundos","OK","Titular desde el segundo 0"),("Titular gigante detrás de la cabeza","OK","Tapado máximo 8 %"),("Plató oscuro con un color de acento","OK","Azul"),("Color distinto por sección","FALLA","Todo azul"),("Tarjeta de sección con progreso","OK","4 de 4"),("Pantalla partida con lista numerada","OK","Con el fallo de entrar vacía"),("Palabras que entran una a una","OK",""),("Ejemplos reales en tarjetas verticales","FALLA","Ninguno"),("Música casi continua bajo la voz","FALLA","Sin música"),("Efectos de sonido, densos en la intro","FALLA","Sin efectos"),("Volumen cerca de −14 LUFS","OK","−14,5"),("Ningún tramo de más de 15 s sin cambio gráfico, salvo respiros","FALLA","26, 25 y 23 s"),("Nada tapa la cara","OK","Muestreado 2 veces por segundo"),("Cortes que no se noten","FALLA","85 uniones con el mismo encuadre"),("Piel natural","FALLA","Saturación 51 % frente a 35 %"),("Voz clara y sin ruido añadido","FALLA","Apagada"),("Texto hablado sin tropiezos","FALLA","Al menos 4"),("Cierre limpio","FALLA","Palmada a cámara")]
nota = sum(x[1] == "OK" for x in R)

tarj = []; i_f = 0
for k, (a, b, tit, est, fotos, ahora, prob, sug, mat) in enumerate(B):
    ims = ""
    for f in fotos:
        n = f"f/{k:02d}_{f.replace(':','')}.jpg"
        subprocess.run([FF, "-v", "error", "-y", "-ss", str(seg(f)), "-i", os.path.join(AQUI, VID), "-frames:v", "1", "-vf", "scale=480:270", "-q:v", "4", os.path.join(AQUI, n)], check=True)
        ims += f'<figure><img src="{n}" data-t="{seg(f)}" alt="fotograma {f}"><figcaption>{f}</figcaption></figure>'
    dicho = " ".join(p["t"] for p in D["palabras"] if seg(a) <= p["ini"] < seg(b))
    filas = "".join(f'<li data-id="{k}-{i}"><span class="s">{e(s)}</span><span class="v"><label><input type="radio" name="r{k}-{i}" value="si">Hazlo</label><label><input type="radio" name="r{k}-{i}" value="no">No</label><input type="text" placeholder="tu nota"></span></li>' for i, s in enumerate(sug))
    tarj.append(f'''<section class="b" data-est="{est}" data-z="{a}-{b} {e(tit)}"><h3><button class="t" data-t="{seg(a)}">{a} – {b}</button> {e(tit)} <span class="tag {est}">{ {"arreglar":"Arreglar","mejorar":"Mejorar","respirar":"Dejar respirar"}[est]}</span></h3>
<div class="fotos">{ims}</div><p><b>Ahora:</b> {e(ahora)}</p><p><b>Diagnóstico:</b> {e(prob)}</p>
<details><summary>Lo que se dice (transcripción automática)</summary><p class="d">{e(dicho)}</p></details><ul class="sug">{filas}</ul>{f'<p class="mat"><b>Material necesario:</b> {e(mat)}</p>' if mat else ''}</section>''')

reglas = "".join(f'<tr><td>{i+1}</td><td>{e(c)}</td><td class="{"ok" if s=="OK" else "mal"}">{s}</td><td>{e(d)}</td></tr>' for i, (c, s, d) in enumerate(R))
mats = "".join(f"<li><b>{b[0]}</b> · {e(b[8])}</li>" for b in B if b[8])
caps = [("0:00","Por qué no te funciona"),("0:15","Las 4 piezas"),("0:34","Pieza 1: el delay"),("0:56","Pieza 2: estética y coherencia"),("2:54","Pieza 3: comunicación clara"),("5:07","Pieza 4: la idea ganadora"),("7:04","Recapitulación"),("8:10","Trabaja conmigo")]
pag = f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Auditoría y guía · AMIN_1203_01</title><style>
:root{{--bg:#f5f6f8;--ca:#fff;--tx:#16181d;--mu:#646a76;--li:#e0e3e9;--ac:#1e6fe0;--ok:#1c8a4c;--mal:#c93440;--av:#a8690a}}
@media(prefers-color-scheme:dark){{:root{{--bg:#0f1116;--ca:#181b22;--tx:#eceef2;--mu:#9aa1ae;--li:#2a2f3a;--ac:#5aa6ff;--ok:#4cc785;--mal:#ff6b75;--av:#e5a845}}}}
body{{margin:0;background:var(--bg);color:var(--tx);font:15px/1.5 -apple-system,system-ui,sans-serif}}
header{{position:sticky;top:0;z-index:3;background:var(--bg);border-bottom:1px solid var(--li);padding:10px 18px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}}
h1{{font-size:17px;margin:0;flex:1}} h2{{font-size:19px;margin:30px 0 8px}} h3{{font-size:16px;margin:0 0 10px}}
button{{font:inherit;border:1px solid var(--li);background:var(--ca);color:var(--tx);border-radius:8px;padding:5px 11px;cursor:pointer}} button.p,button.on{{background:var(--ac);border-color:var(--ac);color:#fff}} button.t{{color:var(--ac);font-variant-numeric:tabular-nums}}
main{{max-width:980px;margin:0 auto;padding:0 16px 120px}} .c,section.b{{background:var(--ca);border:1px solid var(--li);border-radius:14px;padding:16px;margin:14px 0}}
video{{width:100%;border-radius:10px;background:#000;aspect-ratio:16/9}} .nota{{font-size:44px;font-weight:700;margin-right:14px}}
table{{width:100%;border-collapse:collapse;font-size:14px}} td{{padding:6px 8px;border-top:1px solid var(--li);vertical-align:top}} td.ok{{color:var(--ok);font-weight:600}} td.mal{{color:var(--mal);font-weight:600}}
.fotos{{display:grid;grid-template-columns:1fr 1fr;gap:10px}} figure{{margin:0}} figure img{{width:100%;border-radius:8px;cursor:pointer;display:block}} figcaption,.d,.mat,summary{{font-size:13px;color:var(--mu)}} p{{margin:8px 0}}
.tag{{font-size:12px;border:1px solid currentColor;border-radius:20px;padding:2px 9px;margin-left:6px}} .arreglar{{color:var(--mal)}} .mejorar{{color:var(--av)}} .respirar{{color:var(--ok)}}
ul.sug{{list-style:none;padding:0;margin:8px 0}} ul.sug li{{border-top:1px solid var(--li);padding:8px 0;display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between}} .s{{flex:1 1 340px}} .v label{{margin-right:10px;white-space:nowrap}}
input[type=text]{{font:inherit;font-size:13px;background:var(--bg);color:var(--tx);border:1px solid var(--li);border-radius:6px;padding:3px 7px;width:170px}}
@media(max-width:620px){{.fotos{{grid-template-columns:1fr}}}}
</style></head><body><header><h1>Auditoría y guía · «Las 4 piezas» · borrador v1</h1><span id="n"></span><button class="p" id="copiar">Copiar mis decisiones</button></header><main>
<div class="c"><span class="nota">{nota}/{len(R)}</span><b>Base sólida, todavía no publicable.</b><p>La estructura y los gráficos se entienden. Faltan sonido, ejemplos reales y una pasada de corte, color y voz.</p></div>
<div class="c"><video id="vid" controls preload="metadata" src="{VID}"></video><p class="d">Pulsa un tiempo o un fotograma para saltar a ese punto.</p></div>
<h2>En qué orden hacerlo</h2><div class="c"><p><b>Ronda 1 · Arreglos (sin material nuevo):</b> final, tropiezos, saltos, paneles vacíos, piel y voz.</p><p><b>Ronda 2 · Ritmo y sonido:</b> música (la eliges tú entre muestras), efectos, color por sección y apoyos en los tramos largos.</p><p><b>Ronda 3 · Pruebas y montaje final:</b> material real de Amin, montaje al máximo en Premiere, QC y entrega.</p></div>
<h2>Puntuación</h2><div class="c"><p class="d">Criterios propuestos por mí a partir de la referencia (Kallaway) y de las reglas de la casa. No son reglas aprobadas.</p><table>{reglas}</table></div>
<h2>Escena por escena</h2><p><button class="f on" data-f="">Todo</button> <button class="f" data-f="arreglar">Arreglar</button> <button class="f" data-f="mejorar">Mejorar</button> <button class="f" data-f="respirar">Dejar respirar</button></p>{''.join(tarj)}
<h2>Material que hay que pedir a Amin</h2><div class="c"><ul>{mats}</ul></div>
<h2>Publicación (propuesta)</h2><div class="c"><p><b>Títulos:</b></p><ul><li>Por qué tus vídeos fallan: las 4 piezas</li><li>Llevas meses publicando y no funciona. Revisa esto</li><li>Las 4 piezas de un vídeo que retiene</li></ul><p><b>Miniatura:</b> Amin recortado sobre el azul, gesto claro, y «4 PIEZAS» detrás de la cabeza.</p><p><b>Capítulos</b> (tiempos del borrador v1; cambiarán al recortar):</p><p class="d">{"<br>".join(f"{t} {e(x)}" for t, x in caps)}</p><p><b>Cortos que salen de aquí:</b> «tengo miedo / estoy emocionado» (3:49), «graba donde toca» (1:31) y «qué es una idea ganadora» (5:20).</p></div>
<h2>No comprobado</h2><div class="c"><p>Escucha real, sincronía de labios mirando, recorte fotograma a fotograma y Premiere. La transcripción es automática y puede tener errores. No hay datos de retención: el vídeo no se ha publicado.</p></div>
<div class="c"><label>Nota general<br><input type="text" id="gen" style="width:100%"></label></div></main><script>
const v=document.getElementById('vid');document.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{{v.currentTime=+x.dataset.t;v.play();v.scrollIntoView({{behavior:'smooth',block:'center'}})}});
const K='guia-amin-1203';let st={{}};try{{st=JSON.parse(localStorage.getItem(K)||'{{}}')}}catch(e){{}}
const g=()=>{{try{{localStorage.setItem(K,JSON.stringify(st))}}catch(e){{}};n()}};const n=()=>{{document.getElementById('n').textContent=Object.values(st).filter(x=>x&&x.d).length+' decididas'}};
document.querySelectorAll('li[data-id]').forEach(li=>{{const id=li.dataset.id,s=st[id]||{{}},t=li.querySelector('input[type=text]');
li.querySelectorAll('input[type=radio]').forEach(r=>{{r.checked=s.d===r.value;r.onchange=()=>{{st[id]={{...st[id],d:r.value}};g()}}}});t.value=s.n||'';t.oninput=()=>{{st[id]={{...st[id],n:t.value}};g()}}}});
const gen=document.getElementById('gen');gen.value=st.gen||'';gen.oninput=()=>{{st.gen=gen.value;g()}};n();
document.querySelectorAll('button.f').forEach(b=>b.onclick=()=>{{document.querySelectorAll('button.f').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('section.b').forEach(s=>s.hidden=b.dataset.f&&s.dataset.est!==b.dataset.f)}});
document.getElementById('copiar').onclick=ev=>{{let md='# Decisiones AMIN_1203_01 borrador v1\\n';document.querySelectorAll('section.b').forEach(sec=>{{let b='';sec.querySelectorAll('li[data-id]').forEach(li=>{{const s=st[li.dataset.id]||{{}};if(s.d||s.n)b+='- '+(s.d==='si'?'HAZLO':s.d==='no'?'NO':'NOTA')+': '+li.querySelector('.s').textContent+(s.n?' ('+s.n+')':'')+'\\n'}});if(b)md+='\\n## '+sec.dataset.z+'\\n'+b}});if(st.gen)md+='\\nGeneral: '+st.gen+'\\n';
const fin=()=>{{ev.target.textContent='Copiado ✓';setTimeout(()=>ev.target.textContent='Copiar mis decisiones',1500)}};navigator.clipboard.writeText(md).then(fin).catch(()=>prompt('Copia este texto',md))}};
</script></body></html>'''
open(os.path.join(AQUI, "guia.html"), "w").write(pag)
print("nota", nota, len(R), "bloques", len(B), {k: sum(b[3] == k for b in B) for k in ("arreglar", "mejorar", "respirar")}, "sugerencias", sum(len(b[7]) for b in B))
