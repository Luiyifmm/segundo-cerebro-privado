**Comunicado.** Spec terminado. Miré las 4 hojas: es una sola toma fija, con pared blanca detrás, la cara en el centro y luz uniforme. Los cambios principales:
- **Corto el vídeo de 85 a unos 61 s.** Quito tres partes repetidas: «Que alguien te anime…», el segundo «por eso creé Chiqui Workouts» y la toma falsa «vaya pelos que tengo».
- **Lista de beneficios:** paso de tres a dos («más fuerte, más tonificada»), como pide la regla de listas.
- **Las cinco frases de la alumna** van destacadas en los subtítulos: en rojo las negativas y en caja de marca «dejes de hacerlo sola» y «sígueme». Dice «dejes», no «dejas»: escribo lo que dice.
- **Gráficos:** pongo motion graphics y el calendario solo donde explican algo. Los textos van arriba, por encima de la cabeza, y los subtítulos a la altura del pecho, para no tapar la cara.

```json
{
 "direccion": {
  "formato": "Hablado a cámara para ganar seguidoras: problema, causa real, historia de clientas, solución y CTA de seguir",
  "mensaje": "No te falta fuerza de voluntad: te falta estructura y alguien que te acompañe.",
  "emocion": "Primero alivio y sentirse identificada («no soy vaga, me pasa a mí»), luego esperanza y confianza en Laura.",
  "gancho": "«No eres constante porque seas una vaga», con zoom out y sonido en el primer fotograma y la frase destacada en rojo en el subtítulo. Ataca directamente la culpa que siente la seguidora. Sin título fijo arriba: el gancho es la frase.",
  "quitar": "Pausas largas entre frases; «vas a tener más energía» (la lista se queda en 2); «Que alguien te anime… una barbaridad» (repite la idea de acompañar); el segundo «por eso creé Chiqui Workouts» (repetido); «Y vaya pelos que tengo» (toma falsa del final).",
  "reforzar": "Las excusas que se desmontan (píldoras ✕), la causa real «sin estructura» (motion graphic), las clientas (motion graphic de identificación), «qué toca cada día» (calendario), alguien que te dice qué hacer (DM) y el CTA de seguir.",
  "respirar": "«Y al principio es peor…» (17-21 s) y «Tu disciplina es la misma… resultados» (61-67 s): solo la persona, con un zoom suave, sin gráficos."
 },
 "decisiones": [
  {"t": 0.95, "recurso": "zoom out de entrada con sonido; subtítulo con la clave en rojo", "funcion": "Gancho: recupera la atención y ataca la culpa", "regla": "15-11-L4, 18-11-L10, 6124-P3"},
  {"t": 3.5, "recurso": "píldoras UI ✕ (Vaga, Sin ganas, Historias en tu cabeza) arriba, por encima de la cabeza", "funcion": "Contrastar: desmonta las excusas una a una", "regla": "18-11-L6, 15-11-L3"},
  {"t": 5.98, "recurso": "reencuadre 1.08 en el salto de toma", "funcion": "Disimular el corte", "regla": "6887-P1"},
  {"t": 12.12, "recurso": "motion graphic suelto claro con objetos en órbita y esquinas (mancuerna/kettlebell)", "funcion": "Explicar la causa real: falta de estructura", "regla": "18-11-M3, 18-11-M4, 18-11-M5"},
  {"t": 13.51, "recurso": "zoom lento 1.1 en «sola y perdida»", "funcion": "Emocionar e identificarse", "regla": "6124-P5 (opción)"},
  {"t": 24.74, "recurso": "zoom de golpe 1.15 + golpe sonoro en «la tripa sigue ahí»", "funcion": "Reforzar el punto de dolor que pidió la alumna", "regla": "18-11-M16, 15-11-L3"},
  {"t": 31.1, "recurso": "motion graphic: clientas al centro y «Hacían ejercicio / Comían sano» en órbita", "funcion": "Identificación: le pasa a mujeres como ella", "regla": "18-11-L8, 18-11-M4"},
  {"t": 35.77, "recurso": "zoom de golpe en «lo dejaban» + golpe sonoro", "funcion": "Remate emocional antes del giro", "regla": "18-11-M16"},
  {"t": 38.12, "recurso": "parada de música + riser + título «Para eso creé / CHIQUI WORKOUTS»", "funcion": "Silencio antes del momento fuerte: presenta la marca", "regla": "18-11-M16"},
  {"t": 46.9, "recurso": "zoom de golpe + golpe sonoro en «dejes de hacerlo sola» (clave en caja de marca)", "funcion": "Reforzar la tesis que pidió la alumna", "regla": "18-11-M6, 6124-P3"},
  {"t": 50.38, "recurso": "calendario claro con un entreno por día", "funcion": "Explicar visualmente la estructura (frente a improvisar)", "regla": "15-11-L5"},
  {"t": 53.9, "recurso": "burbujas de DM con «escribiendo…»", "funcion": "Mostrar que alguien te acompaña y te dice qué hacer", "regla": "18-11-M7"},
  {"t": 60.34, "recurso": "zoom de golpe en «constante»", "funcion": "Cerrar el círculo con la primera frase", "regla": "18-11-M16"},
  {"t": 78.1, "recurso": "CTA @chiquiworkouts arriba, el botón Seguir cambia en «sígueme» (ella señala hacia arriba)", "funcion": "Conversión clara y limpia, como pidió la alumna", "regla": "18-11-L4 (sin foto: no hay)"}
 ],
 "faltan_imagenes": [
  "Foto de perfil real de @chiquiworkouts para el CTA (va sin foto)",
  "Foto real (Flow) de una mujer de 45-50 años entrenando con pesas, para un b-roll en la historia de las clientas",
  "Foto real (Flow) de una cinta métrica o tripa, para «la tripa sigue ahí» (ahora se resuelve con zoom y subtítulo)"
 ],
 "spec": {
  "alumno": "Laura Gimeno Barnes",
  "titulo_salida": "Laura - no eres constante porque seas una vaga",
  "bruto": "bruto.mp4",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.95, 5.6],
   [5.98, 8.3],
   [9.45, 16.25],
   [17.15, 21.4],
   [21.68, 23.8],
   [24.15, 27.8],
   [29.45, 37.25],
   [38.12, 41.65],
   [43.0, 44.75],
   [45.05, 48.15],
   [50.38, 57.05],
   [58.5, 67.0],
   [78.02, 83.55]
  ],
  "marca": {
   "nombre": "Laura Gimeno",
   "inicial": "L",
   "usuario": "@chiquiworkouts",
   "rol": "Fuerza para mujeres en perimenopausia",
   "bueno": "#9B5CFF",
   "malo": "#FF453A",
   "clave_font": "montserrat"
  },
  "cara_y": 0.5,
  "sub_y": 1420,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "degradado": 235,
  "degradado_desde": 0.52,
  "sombra": 255,
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [5.98, 8.3, 1.08],
   [13.51, 16.2, 1.1],
   [21.68, 23.8, 1.06],
   [24.74, 25.6, 1.15],
   [35.77, 37.2, 1.12],
   [43.0, 44.75, 1.06],
   [46.9, 48.1, 1.12],
   [60.34, 61.1, 1.1],
   [61.34, 62.95, 1.06]
  ],
  "transiciones": [17.15, 29.45, 50.38, 78.02],
  "frases": [
   "@1.02|*!No eres constante* entrenando",
   "porque seas *!una vaga.*",
   "@3.48|o porque no tengas *!ganas* de entrenar",
   "o por cualquier otra *!historia*",
   "que te hayas metido en la cabeza.",
   "@9.55|No eres constante",
   "porque sigues *!improvisando*",
   "*!entrenos.*",
   "@12.15|No tienes una *estructura*",
   "@13.09|y te sientes *!sola*",
   "y *!perdida*",
   "cada día que lo intentas.",
   "@17.25|Y al principio *!es peor*",
   "porque es cuando más te cuesta",
   "y cuando *!menos cambios ves.*",
   "@21.77|Te matas a entrenar,",
   "haces un montón de cosas y",
   "@24.24|cuando ves que",
   "*!la tripa sigue ahí,*",
   "es normal que te *!frustres*",
   "y lo acabes *!dejando.*",
   "@29.54|Eso mismo les pasaba",
   "a mis *clientas*",
   "María, Marta y Jenny.",
   "Hacían ejercicio,",
   "comían sano",
   "@34.58|y *!no les funcionaba.*",
   "Se frustraban y *!lo dejaban.*",
   "@38.23|Y te digo la verdad,",
   "para eso creé *Chiqui Workouts.*",
   "@41.19|Y sí,",
   "@43.09|vas a estar *más fuerte,*",
   "*más tonificada,*",
   "@45.15|pero lo que hace que sigas",
   "es que *^dejes*",
   "*^de hacerlo sola.*",
   "@50.47|Vas a saber",
   "*qué toca cada día*",
   "@52.65|y que tienes *alguien acompañándote*",
   "que te dice cuándo *subir el peso*",
   "o cuándo bajar las *revoluciones.*",
   "@58.60|Y eso se traduce en que",
   "acaba siendo *constante.*",
   "@61.34|Tu disciplina *es la misma.*",
   "Lo que cambia es saber",
   "*dónde enfocarla*",
   "para empezar a ver *resultados.*",
   "@78.13|Si quieres dejar de *!improvisar,*",
   "*^sígueme.*",
   "Aquí te enseño cada semana",
   "cómo entrenar en *perimenopausia*",
   "con *$estructura.*"
  ],
  "elementos": [
   {
    "tipo": "pildoras",
    "ui": true,
    "t0": 3.48,
    "t1": 8.25,
    "y": 290,
    "tam": 44,
    "items": [
     {"t": 3.5, "texto": "Vaga", "marca": "no"},
     {"t": 4.62, "texto": "Sin ganas", "marca": "no"},
     {"t": 6.62, "texto": "Historias en tu cabeza", "marca": "no"}
    ]
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "circulo": true,
    "t0": 12.12,
    "t1": 13.48,
    "x": 540,
    "y": 800,
    "lado": 380,
    "emoji": "🧩",
    "texto_arriba": "No tienes una",
    "texto": "Estructura",
    "tam": 58,
    "marca": "no",
    "orbita": [
     {"img": "../_flow/v3/mancuerna.cut.png", "x": 250, "y": 1270, "lado": 210, "t": 12.3},
     {"img": "../_flow/v3/kettlebell.cut.png", "x": 830, "y": 1270, "lado": 210, "t": 12.55}
    ]
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 31.1,
    "t1": 34.55,
    "x": 540,
    "y": 780,
    "lado": 380,
    "emoji": "👩",
    "texto_arriba": "Mis clientas",
    "texto": "María, Marta y Jenny",
    "tam": 56,
    "orbita": [
     {"img": "../_flow/v3/mancuerna.cut.png", "texto": "Hacían ejercicio", "x": 260, "y": 1270, "lado": 210, "t": 32.56},
     {"img": "../_flow/nuevas/plato-dieta.cut.png", "texto": "Comían sano", "x": 820, "y": 1270, "lado": 210, "t": 33.36}
    ]
   },
   {
    "tipo": "titulo",
    "t0": 39.41,
    "t1": 41.6,
    "y": 300,
    "linea1": "Para eso creé",
    "linea2": "CHIQUI WORKOUTS",
    "col": "bueno"
   },
   {
    "tipo": "calendario",
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 50.38,
    "t1": 52.6,
    "y": 800,
    "ancho": 860,
    "dias": 7,
    "emoji": "🏋️‍♀️",
    "titulo": "Qué toca cada día",
    "t_llenar": [50.75, 51.45],
    "por_dia": {
     "1": {"img": "../_flow/v3/mancuerna.cut.png", "t": 51.53},
     "3": {"img": "../_flow/v3/kettlebell.cut.png", "t": 51.75},
     "5": {"emoji": "🧘‍♀️", "t": 51.97}
    }
   },
   {
    "tipo": "dm",
    "t0": 53.9,
    "t1": 57.05,
    "y": 1480,
    "emoji": "👩",
    "items": [
     {"t": 54.3, "texto": "Hoy toca subir el peso"},
     {"t": 55.75, "texto": "Hoy bajamos revoluciones"}
    ],
    "escribiendo": 0.45
   },
   {
    "tipo": "cta",
    "t0": 78.1,
    "t_clic": 79.5,
    "y": 260,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   }
  ],
  "sin_subs": [
   [12.12, 13.48],
   [31.1, 34.55],
   [39.41, 41.08],
   [50.38, 52.6],
   [53.9, 57.05]
  ],
  "mg_esquinas": [
   {"img": "../_flow/v3/mancuerna.cut.png", "pos": "si"},
   {"img": "../_flow/v3/kettlebell.cut.png", "pos": "id"}
  ],
  "mg_deco": "objetos",
  "musica": "plage-coquillage-kiss-song-instrumental-hope-core-.mp3",
  "musica_desde": 0,
  "stopdowns": [38.12],
  "eventos_extra": [
   {"t": 17.2, "type": "riser", "len": 0.5},
   {"t": 24.74, "type": "hit", "g": 0.8},
   {"t": 29.5, "type": "riser", "len": 0.6},
   {"t": 36.7, "type": "hit", "g": 0.8},
   {"t": 38.3, "type": "riser", "len": 1.0},
   {"t": 40.19, "type": "hit"},
   {"t": 46.93, "type": "hit", "g": 0.9},
   {"t": 50.45, "type": "magic"},
   {"t": 60.62, "type": "hit", "g": 0.8},
   {"t": 78.05, "type": "riser", "len": 0.8}
  ]
 }
}
```

**Qué necesito de ti.** Nada para lanzarlo. Antes de entregar, mira estas tres cosas:
1. **Los tres textos destacados que son largos** («sigues improvisando entrenos», «dejes de hacerlo sola», «No eres constante»). Los he partido en dos líneas para que quepan en 840.
2. **Las píldoras de 3.5–8 s.** Si se apilan hacia abajo, pueden tocar el pelo (la cara empieza en y≈749).
3. **La música.** Si quieres un cambio de tema en el giro (38 s), lo cambio a dos músicas.

**Pendiente / no comprobado.**
- **No he podido ejecutar nada.** El permiso solo deja trabajar en la carpeta del vídeo y los scripts están en la carpeta del lote. Así que no pasé `cortes.py` ni `margenes.py`, ni hice el render, ni el control de caras. Los tramos los calculé a mano con la transcripción: cada corte cae al menos 0,05 s fuera de una palabra.
- **Corrijo palabras mal transcritas en el texto de las frases:** «la tripa sigue ahí», «creé Chiqui Workouts», «perimenopausia», «cuándo». Si `palabras.json` conserva lo que entendió mal el transcriptor («tripasera», «Perímana y Pausia»), puede que no encajen. He anclado con `@t|` todos los saltos de toma para que no se desalineen.
- **No sé si el generador lee estos campos:** `degradado`, `degradado_desde`, `sombra` y `circulo`. Los puse a partir de la lección «fondo claro» del 17-11, sin confirmar su nombre exacto.
- **El CTA va sin foto de perfil** porque no hay; la regla 18-11-L4 queda incumplida hasta conseguirla.
- **La mezcla no está revisada:** falta pasar `earshot critique`.