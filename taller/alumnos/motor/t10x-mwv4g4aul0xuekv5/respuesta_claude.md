Ya he revisado las cuatro hojas de fotogramas y las dos transcripciones; aquí va la decisión completa.

**Comunicado.** El spec está hecho. Es un sketch de humor sin hablar a cámara hasta el final, así que el montaje sigue las escenas: no abrocha (sin hablar, rótulo POV) → 8:00 abrocha → 18:00 no abrocha y habla → táctica de la cama → se rinde y aparece en chándal → mensaje → CTA. He quitado el logo negro de CapCut del final (82–84 s) y los planos vacíos en los que entra y sale de cuadro.

**No he comprobado (NO VERIFICADO):**
- Las palabras «¿Pero…?» (37,7–42,3), «hija», «hoy» y «no quiere» tienen tiempos poco fiables. Coloqué los cortes por lógica y no los he escuchado. Hay que pasar `cortes.py` antes de renderizar.
- La frase de 42,3 s puede ser «no haces nada más» o «hacerlas más». Las dos transcripciones no coinciden.
- Escribo «barriga» donde la transcripción pone «Barliga». Si el alineador no lo encuentra, se cae el subtítulo.
- Las claves `degradado`, `degradado_desde` y `sombra` las he deducido de las lecciones del 17-11. No sé si el generador las lee con ese nombre.

```json
{
 "direccion": {
  "formato": "Sketch de humor POV (situación cotidiana actuada, sin hablar a cámara hasta el cierre) + mensaje final de identificación + CTA de etiquetar",
  "mensaje": "La tripa de las 18:00 no es la de las 8:00, es normal y no eres la única.",
  "emocion": "Risa de reconocimiento («me pasa a mí») que acaba en alivio y ganas de etiquetar a una amiga.",
  "gancho": "Primer plano del forcejeo con el vaquero que no cierra, con el rótulo POV que pide la alumna («18:00 y tu tripa ha decidido que estás de 5 meses»), zoom out de entrada y su sonido. Lo hace ella misma y es la situación que el público reconoce al momento: ver la lucha + leer el POV = se entiende el chiste en 1 s.",
  "quitar": "Entradas y salidas de cuadro con la habitación vacía (0–2, 10,4–16,5, 25,2–34, 61–65), parte del forcejeo silencioso repetido (6–8,2, 38–42), lucha en la cama sin texto (51,4–53,3), pausa antes de «hoy» y el logo de CapCut (82–84).",
  "reforzar": "Las tres horas que pidió la alumna (POV 18:00 · 8:00 · 18:00) como píldoras arriba, sin tocar la cara; zoom en cada remate («Tan plana, hija», «¿En serio?», «tú ganas», «no eres la única»); 8:00 frente a 18:00 en el mensaje final; etiqueta «Táctica de la cama».",
  "respirar": "Silencio (stopdown) justo antes de «tú ganas»; el forcejeo del gancho va sin subtítulos; cambio de música a piano suave en el mensaje final (71,85)."
 },
 "decisiones": [
  {"t": 2.0, "recurso": "gancho: zoom out + sonido de entrada", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 2.0, "recurso": "titulo POV (texto de la alumna, literal) arriba, en rojo", "funcion": "explicar el chiste mientras se ve la lucha sin voz; nota de la alumna (manda sobre 18-11-L10)", "regla": "nota del alumno + 6124-P3"},
  {"t": 6.0, "recurso": "salto de corte en el forcejeo (6,0 → 8,2)", "funcion": "ritmo: quitar la repetición sin perder el gesto de rendirse", "regla": "6887-P1"},
  {"t": 16.5, "recurso": "píldora ☀️ 8:00 (verde/amarillo) + transición", "funcion": "situar la escena por la mañana (petición de la alumna)", "regla": "nota del alumno + 6124-P3"},
  {"t": 23.68, "recurso": "zoom de golpe 1,12 en «Tan plana, hija»", "funcion": "remate del chiste", "regla": "15-11-L8"},
  {"t": 34.0, "recurso": "píldora 🌇 18:00 (rojo) + transición", "funcion": "contrastar con la escena de las 8:00 (petición de la alumna)", "regla": "nota del alumno + 6118-P2"},
  {"t": 37.1, "recurso": "zoom 1,12 + golpe en «¿En serio?»", "funcion": "remate", "regla": "15-11-L8 + 18-11-L12"},
  {"t": 47.74, "recurso": "píldora 🛏️ «Táctica de la cama» con riser corto antes (sin subtítulo duplicado)", "funcion": "nombrar el truco que todas conocen: identificación", "regla": "18-11-L12"},
  {"t": 56.95, "recurso": "salto «pues hoy» → (chándal) «no quiere» con transición y sonido mágico", "funcion": "el cambio de ropa es el remate visual: se rinde", "regla": "18-11-L5 (sin cortar palabras, NO VERIFICADO)"},
  {"t": 67.79, "recurso": "stopdown + zoom 1,12 + golpe en «tú ganas»", "funcion": "silencio antes del momento fuerte y remate", "regla": "18-11-M16 + 15-11-L8"},
  {"t": 71.85, "recurso": "cambio de música (funk → piano, cruce 1 s) + riser corto", "funcion": "cambia la emoción: del chiste al mensaje de empatía", "regla": "18-11-L13 + 15-11-L3"},
  {"t": 72.74, "recurso": "dos píldoras ☀️ 8:00 (verde) / 🌇 18:00 (rojo)", "funcion": "contraste A/B literal a lo que dice", "regla": "6118-P2 + 6124-P3"},
  {"t": 76.16, "recurso": "zoom suave 1,08 en «no eres la única»", "funcion": "conectar, cercanía", "regla": "15-11-L8"},
  {"t": 77.94, "recurso": "CTA con @ y botón «Etiquetar» (sin foto: no hay)", "funcion": "acción: etiquetar a una amiga", "regla": "18-11-L4 (sin foto disponible)"},
  {"t": 0, "recurso": "subtítulos sobre el vaquero negro (sub_y 1250), no sobre el pecho", "funcion": "legibilidad: camiseta blanca y sudadera gris claras; prima 18-11-M15 sobre la altura del pecho", "regla": "18-11-M15 + 18-11-L11"}
 ],
 "faltan_imagenes": [
  "Ninguna imprescindible. Si Luis quiere más: foto de un vaquero desabrochado / reloj de pared marcando las 18:00 (Flow) para la píldora del gancho."
 ],
 "spec": {
  "alumno": "Alba Galisteo del Pino",
  "video_id": "mwv4g4aul0xuekv5",
  "titulo_salida": "Alba - barriga de las seis",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [2.0, 6.0],
   [8.2, 10.4],
   [16.5, 25.2],
   [34.0, 37.85],
   [41.95, 51.4],
   [53.3, 55.05],
   [56.3, 56.95],
   [65.35, 68.6],
   [71.85, 80.1]
  ],
  "marca": {
   "nombre": "Alba Galisteo",
   "inicial": "A",
   "usuario": "@albii_23",
   "rol": "Entrenadora",
   "bueno": "#7ED957",
   "malo": "#FF5A5F",
   "clave_font": "poppins"
  },
  "cara_y": 0.38,
  "sub_y": 1250,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "degradado": 235,
  "degradado_desde": 0.52,
  "sombra": 255,
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [23.68, 24.3, 1.12],
   [37.1, 37.75, 1.12],
   [67.79, 68.3, 1.12],
   [76.16, 77.0, 1.08]
  ],
  "transiciones": [16.5, 34.0, 65.35],
  "frases": [
   "@21.6|Podría estar así *siempre.*",
   "@23.68|Tan *plana,* hija.",
   "@37.13|¿En *!serio?*",
   "@42.1|¿Pero si esta mañana",
   "no haces nada *!más?*",
   "@46.17|La *táctica de la cama.*",
   "@50.24|Esto lo hemos hecho *todas.*",
   "@53.44|Vale, *!no cierra.*",
   "Bueno, pues hoy",
   "@65.47|no quiere.",
   "*!Barriga de las seis,*",
   "@67.79|tú *ganas.*",
   "@71.96|Y que la tripa de las *ocho de la mañana*",
   "no esté igual que la de las *!seis de la tarde*",
   "es *normal,*",
   "no eres la *única.*",
   "@77.94|*Etiqueta a tu amiga*",
   "de la barriga de las seis."
  ],
  "sin_subs": [
   [46.0, 49.0]
  ],
  "elementos": [
   {
    "tipo": "titulo",
    "t0": 2.0,
    "t1": 10.4,
    "y": 280,
    "linea1": "POV: 18:00 y tu tripa ha decidido",
    "linea2": "QUE ESTÁS DE 5 MESES",
    "col": "malo"
   },
   {
    "tipo": "pill",
    "t0": 16.5,
    "t1": 25.2,
    "y": 420,
    "emoji": "☀️",
    "texto": "8:00",
    "col": "bueno"
   },
   {
    "tipo": "pill",
    "t0": 34.0,
    "t1": 46.0,
    "y": 420,
    "emoji": "🌇",
    "texto": "18:00",
    "col": "malo"
   },
   {
    "tipo": "pill",
    "t0": 47.74,
    "t1": 51.4,
    "y": 420,
    "emoji": "🛏️",
    "texto": "Táctica de la cama",
    "col": "bueno"
   },
   {
    "tipo": "pill",
    "t0": 72.74,
    "t1": 77.0,
    "y": 290,
    "emoji": "☀️",
    "texto": "8:00",
    "col": "bueno"
   },
   {
    "tipo": "pill",
    "t0": 74.28,
    "t1": 77.0,
    "y": 395,
    "emoji": "🌇",
    "texto": "18:00",
    "col": "malo"
   },
   {
    "tipo": "cta",
    "t0": 77.94,
    "t_clic": 79.12,
    "y": 250,
    "boton": "Etiquetar",
    "boton_hecho": "Etiquetada ✓"
   }
  ],
  "musicas": [
   {"archivo": "hal-walker-low-key-gliding-k08beatz-remix.mp3", "desde": 0, "t0": 0, "cruce": 1.0},
   {"archivo": "golden-hour-piano-version.mp3", "desde": 0, "t0": 71.85}
  ],
  "stopdowns": [67.79],
  "eventos_extra": [
   {"t": 16.5, "type": "magic"},
   {"t": 33.7, "type": "riser", "len": 0.5},
   {"t": 37.1, "type": "hit", "g": 0.8},
   {"t": 47.2, "type": "riser", "len": 0.5},
   {"t": 47.74, "type": "hit", "g": 0.7},
   {"t": 65.35, "type": "magic"},
   {"t": 67.79, "type": "hit"},
   {"t": 71.3, "type": "riser", "len": 0.6}
  ]
 }
}
```

**Qué necesito de ti:** nada para lanzarlo. Antes de dar el vídeo por bueno, escucha 37–43 s y 53–66 s: son los cortes que no he podido oír.

**Pendiente:**
- `cortes.py --arreglar`, `margenes.py` y `render_v2.sh`. El paso de caras tiene que dar 0 avisos. Hay que mirar sobre todo las píldoras a y≈420 cuando la cabeza sube (42–46 s, lo más cerca de la cámara).
- Comprobar en la hoja que los subtítulos se leen sobre la sudadera gris (72–80 s).
- `earshot critique` con el perfil de las favoritas de Luis.