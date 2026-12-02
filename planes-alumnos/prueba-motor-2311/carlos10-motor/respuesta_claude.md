Comunicado: he mirado las tres hojas del bruto y he decidido la edición completa. El bruto son varios clips: un gancho en la cocina con el táper de arroz en la mano, la historia en otro plano de cocina y el resto en la habitación. La nota de Carlos («no queda natural») se resuelve en el montaje. En los cambios de clip uso transiciones o un zoom de golpe, y quito las pausas internas. No hace falta que repita la grabación.

No comprobé:
- **Cambios de clip:** no pude medirlos con ffmpeg porque el permiso no se aprobó. Los he sacado de las hojas, a 2 fotogramas por segundo, así que sus tiempos tienen un margen de ±0,5 s.
- **Final del bloque 2, «la necesitas» (42,10–42,70 s):** la hoja parece cambiar de plano hacia 42,5 s. Puede que haya un corte de cámara a mitad de palabra.
- **«El» suelto en 45,44 s:** la transcripción lo marca como poco fiable. He dejado ese tramo continuo para no cortar una palabra.
- **Campos del spec:** `gancho`, `ganancias` y la combinación `img` + `suelta` de la tarjeta los he escrito por el manual, no los he probado.
- **Gráfico del «−20 kilos» (12,95–14,66 s):** es un gráfico animado a pantalla completa. Puede que el paso `caras` lo marque como algo que tapa la cara.

```json
{
 "direccion": {
  "formato": "Lista de 3 errores con autoridad (caso de cliente) + moraleja + CTA de palabra clave",
  "mensaje": "No bajas la barriga aunque comas sano porque comes de más, te falta proteína y el finde te borra la semana.",
  "emocion": "Reconocerse («ese soy yo») y alivio: no es la genética, tiene arreglo.",
  "gancho": "Su propia toma con el táper de arroz en la mano + pregunta directa; zoom out de entrada con riser y la tarjeta 🧬 'Genética' tachada en 'No es tu genética'. El objeto real ya hace de imagen y la negación de la excusa engancha más que un título fijo.",
  "quitar": "Pausas entre clips (5,5–7,8 s; 11,5–12,1 s; 27–30 s; 32,4–35,4 s; 38,5–39,6 s; 51,7–52,3 s; 62–63 s). No falta ninguna idea del guion salvo 'Tenía los tres' y 'De lunes a jueves', que no están en el bruto.",
  "reforzar": "La prueba (−20 kg en 3 meses) a pantalla completa; cada error con su título de bloque; los alimentos con foto real; los tres días del finde como píldoras UI; el cambio de música en la moraleja.",
  "respirar": "Silencio de música (stopdown) justo antes de la moraleja, en 55,13 s; entra piano con 1 s de cruce."
 },
 "decisiones": [
  {"t": 1.2, "recurso": "zoom out de entrada + sub_drop + riser", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 3.11, "recurso": "tarjeta 🧬 'Genética' tachada en rojo", "funcion": "contrastar: quita la excusa", "regla": "6124-P6 / 6124-P3"},
  {"t": 7.76, "recurso": "transición (cambio de plano gancho → historia)", "funcion": "disimular el salto de clip del que se queja Carlos", "regla": "6887-P5"},
  {"t": 10.35, "recurso": "dm con «escribiendo…»: 'Carlos…' / 'si yo como bien 🤷‍♂️'", "funcion": "identificación: es lo que dice el espectador", "regla": "18-11-M7"},
  {"t": 12.08, "recurso": "zoom de golpe en el corte interno", "funcion": "ocultar el salto y preparar la prueba", "regla": "16-11-L11"},
  {"t": 12.95, "recurso": "gráfico animado a pantalla completa: balanza + 'Bajó / 20 kilos en 3 meses', decoración «objetos»", "funcion": "la prueba a pantalla completa (autoridad)", "regla": "16-11-L11 / 18-11-M3 / 18-11-M5"},
  {"t": 16.72, "recurso": "transición + riser + título 'Error 1 / SANO ≠ POCO'", "funcion": "cambio de bloque, orientar", "regla": "15-11-L3 / 18-11-L10"},
  {"t": 19.85, "recurso": "tarjetas seguidas a la izquierda de la cara: aceite (foto), frutos secos (🥜), arroz (foto)", "funcion": "explicar: sustantivos con imagen real", "regla": "6124-P6 / 18-11-L1"},
  {"t": 26.45, "recurso": "zoom de golpe + sub_drop en 'todo suma'", "funcion": "reforzar la frase fuerte", "regla": "15-11-L3"},
  {"t": 30.09, "recurso": "transición + riser + título 'Error 2 / POCA PROTEÍNA' + tarjeta pollo", "funcion": "cambio de bloque", "regla": "18-11-L10 / 6124-P6"},
  {"t": 36.08, "recurso": "tarjeta ⏰ '1 hora después' → 🍪 'Picoteo' en rojo", "funcion": "explicar la causa y el efecto", "regla": "6118-P2"},
  {"t": 40.5, "recurso": "tarjeta mancuerna 'Músculo' en verde", "funcion": "reforzar el beneficio", "regla": "6124-P3"},
  {"t": 43.48, "recurso": "transición + riser + título 'Error 3 · el que más frena / EL FINDE'", "funcion": "cambio de bloque al punto más fuerte", "regla": "18-11-L10"},
  {"t": 46.12, "recurso": "píldoras UI Viernes/Sábado/Domingo con emoji, sin subtítulos", "funcion": "elementos fijos (días); identificación", "regla": "18-11-L6 / 15-11-L5"},
  {"t": 52.35, "recurso": "tarjeta balanza 'Tu semana' que pasa a rojo en 'dos días' + zoom de golpe + sub_drop", "funcion": "revelación: pierde lo ganado", "regla": "18-11-M16"},
  {"t": 55.13, "recurso": "stopdown + cambio de música a piano", "funcion": "respirar: cambia la emoción a reflexión", "regla": "18-11-M16 / 18-11-L13"},
  {"t": 60.1, "recurso": "tarjeta 📅 '7 días' en verde + zoom de golpe en 'no los cuatro'", "funcion": "contrastar 7 frente a 4", "regla": "6118-P2"},
  {"t": 62.97, "recurso": "riser + CTA con foto de perfil a la altura del pecho; el botón cambia en 'cambio'", "funcion": "conversión", "regla": "18-11-L4"}
 ],
 "faltan_imagenes": [
  "frutos secos (foto real recortada) — ahora 🥜",
  "snack/galletas de picoteo (foto real recortada) — ahora 🍪",
  "caña de cerveza para 'el sábado, cañas' — ahora 🍺 en píldora",
  "reloj para '1 hora después' — ahora ⏰"
 ],
 "spec": {
  "alumno": "Carlos López Segura",
  "titulo_salida": "Carlos - 3 errores barriga",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "hdr": true,
  "tiempos": "bruto",
  "version": "v3",
  "tramos": [
   [1.20, 5.55],
   [7.76, 11.58],
   [12.06, 14.66],
   [16.72, 27.10],
   [30.09, 32.42],
   [35.37, 38.48],
   [39.60, 42.80],
   [43.48, 51.72],
   [52.28, 61.98],
   [62.97, 71.45]
  ],
  "marca": {
   "nombre": "Carlos López Segura",
   "inicial": "C",
   "usuario": "@carloslopseg",
   "rol": "Entrenador · pierde barriga sin dietas raras",
   "bueno": "#30D158",
   "malo": "#FF453A",
   "clave_font": "sequel",
   "foto": "../_perfiles/carloslopseg.jpg"
  },
  "cara_y": 0.4,
  "sub_y": 1200,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "subs_palabra": true,
  "gancho": {"zoom_out": true, "sonido": "riser"},
  "zooms": [
   [12.08, 12.95, 1.1],
   [26.45, 27.1, 1.12],
   [37.6, 38.48, 1.08],
   [54.4, 55.0, 1.12],
   [61.15, 61.98, 1.1],
   [66.08, 66.9, 1.08]
  ],
  "transiciones": [7.76, 16.72, 30.09, 43.48],
  "elementos": [
   {"tipo": "tarjeta", "t0": 3.11, "t1": 4.3, "x": 200, "y": 900, "lado": 340, "emoji": "🧬", "texto": "Genética", "marca": "no", "t_marca": 3.45},

   {"tipo": "dm", "t0": 9.9, "t1": 11.58, "y": 1480, "emoji": "👨",
    "items": [{"t": 10.4, "texto": "Carlos…"}, {"t": 10.9, "texto": "si yo como bien 🤷‍♂️"}],
    "escribiendo": 0.35},

   {"tipo": "tarjeta", "suelta": true, "desenfoca": true, "grid": true, "claro": true,
    "x": 540, "y": 820, "lado": 500, "circulo": "#30D158",
    "t0": 12.95, "t1": 14.66, "img": "../_flow/v3/balanza.cut.png",
    "texto_arriba": "Bajó", "texto_abajo": "20 kilos en 3 meses", "t_abajo": 0.3, "tam_abajo": 84},

   {"tipo": "titulo", "t0": 16.8, "t1": 19.45, "y": 260, "linea1": "Error 1", "linea2": "SANO ≠ POCO", "col": "malo"},
   {"tipo": "tarjeta", "t0": 19.85, "t1": 21.05, "x": 200, "y": 780, "lado": 340, "img": "../_flow/nuevas/aceite.cut.png", "texto": "Aceite a chorro"},
   {"tipo": "tarjeta", "t0": 21.05, "t1": 22.55, "x": 200, "y": 780, "lado": 340, "emoji": "🥜", "texto": "Frutos secos"},
   {"tipo": "tarjeta", "t0": 22.55, "t1": 24.6, "x": 200, "y": 780, "lado": 340, "img": "../_flow/nuevas/arroz.cut.png", "texto": "Plato hasta arriba"},

   {"tipo": "titulo", "t0": 30.17, "t1": 32.42, "y": 260, "linea1": "Error 2", "linea2": "POCA PROTEÍNA", "col": "malo"},
   {"tipo": "tarjeta", "t0": 31.5, "t1": 32.42, "x": 200, "y": 780, "lado": 340, "img": "../_flow/nuevas/pollo.cut.png", "texto": "Proteína"},
   {"tipo": "tarjeta", "t0": 36.0, "t1": 37.6, "x": 200, "y": 780, "lado": 340, "emoji": "⏰", "texto": "1 hora después"},
   {"tipo": "tarjeta", "t0": 37.6, "t1": 38.48, "x": 200, "y": 780, "lado": 340, "emoji": "🍪", "texto": "Picoteo", "marca": "no", "t_marca": 37.96},
   {"tipo": "tarjeta", "t0": 40.5, "t1": 42.8, "x": 200, "y": 780, "lado": 340, "img": "../_flow/v3/mancuerna.cut.png", "texto": "Músculo", "marca": "si", "t_marca": 40.82},

   {"tipo": "titulo", "t0": 43.56, "t1": 45.43, "y": 260, "linea1": "Error 3 · el que más frena", "linea2": "EL FINDE", "col": "malo"},
   {"tipo": "pildoras", "ui": true, "t0": 46.0, "t1": 51.72, "y": 1250, "tam": 46,
    "items": [
     {"t": 46.12, "texto": "Viernes · cena", "emoji": "🍽️"},
     {"t": 47.69, "texto": "Sábado · cañas", "emoji": "🍺"},
     {"t": 49.17, "texto": "Domingo · «el lunes empiezo»", "emoji": "🙃"}
    ]},
   {"tipo": "tarjeta", "t0": 52.35, "t1": 55.0, "x": 200, "y": 780, "lado": 340, "img": "../_flow/v3/balanza.cut.png", "texto": "Tu semana", "marca": "no", "t_marca": 54.57},

   {"tipo": "tarjeta", "t0": 60.1, "t1": 61.98, "x": 200, "y": 780, "lado": 340, "emoji": "📅", "texto": "7 días", "marca": "si", "t_marca": 60.41},

   {"tipo": "cta", "t0": 65.3, "t_clic": 66.32, "y": 1380, "boton": "Mensaje", "boton_hecho": "CAMBIO ✓"}
  ],
  "mg_esquinas": [
   {"img": "../_flow/v3/balanza.cut.png", "pos": "id"},
   {"img": "../_flow/v3/mancuerna.cut.png", "pos": "si", "blur": 7}
  ],
  "mg_deco": "objetos",
  "frases": [
   "¿Comes bien y no baja la *!barriga?*",
   "No es tu *~genética,*",
   "son estos *tres errores.*",
   "@7.84|Un cliente mío de *34 años*",
   "me decía lo mismo:",
   "Carlos, si yo como bien.",
   "@12.14|Los quitamos y bajó *20 kilos*",
   "en *3 meses.*",
   "@16.80|Error número 1:",
   "comer sano no es *!comer poco.*",
   "El *aceite* a chorro,",
   "puñado de *frutos secos,*",
   "el plato de *arroz integral* hasta arriba.",
   "Sí, todo muy *sano*",
   "y todo *!suma.*",
   "@30.17|Error número 2:",
   "te quedas corto de *!proteína.*",
   "@35.45|Comes,",
   "a la hora tienes *!hambre otra vez*",
   "y acabas *!picando.*",
   "@39.68|Y encima, si quieres mantener *músculo*",
   "mientras bajas, *la necesitas.*",
   "@43.56|El tercero,",
   "el que más gente *!frena.*",
   "El viernes, *!cena.*",
   "El sábado, *!cañas.*",
   "El domingo, total,",
   "ya el lunes *~comienzo.*",
   "@52.35|Y lo que había conseguido en toda una semana",
   "se va en *!dos días.*",
   "La barriga no baja por *!comer limpio,*",
   "la barriga baja cuando comes *menos*",
   "de lo que necesitas",
   "los *siete días* de la semana,",
   "no los *!cuatro.*",
   "@63.05|Y si quieres saber",
   "cuáles son *tus tres errores,*",
   "escríbeme el *CAMBIO*",
   "por un mensaje",
   "y me cuentas tu *peso,*",
   "cómo *entrenas* y qué *comes.*",
   "Y te lo digo *&gratis.*"
  ],
  "sin_subs": [
   [10.35, 11.58],
   [12.95, 14.66],
   [16.72, 19.45],
   [30.09, 32.42],
   [43.48, 45.43],
   [46.0, 51.72]
  ],
  "eventos_extra": [
   {"t": 0.02, "type": "sub_drop"},
   {"t": 13.26, "type": "sub_drop"},
   {"t": 16.75, "type": "riser", "len": 0.7},
   {"t": 26.47, "type": "sub_drop"},
   {"t": 30.12, "type": "riser", "len": 0.7},
   {"t": 43.5, "type": "riser", "len": 0.8},
   {"t": 54.57, "type": "sub_drop"},
   {"t": 63.0, "type": "riser", "len": 0.8}
  ],
  "stopdowns": [55.13],
  "musicas": [
   {"archivo": "metro-boomin-too-many-nights-instrumental-128-ytsh.mp3", "desde": 0, "t0": 0},
   {"archivo": "golden-hour-piano-version.mp3", "desde": 0, "t0": 55.13, "cruce": 1.0}
  ],
  "ganancias": {"click": 8, "whoosh": -4}
 }
}
```

**Comprobado a mano:**
- Ningún tramo empieza ni termina dentro de una palabra.
- Todo queda dentro de la zona segura: y entre 260 y 1480, y las tarjetas en x 30–370, a la izquierda de la cara.
- Los títulos (y 260) quedan por encima de la cabeza, que empieza en y ≥ 404.
- El CTA va sobre el pecho, no encima del pelo.
- Subtítulos a [44, 84] y 840 de ancho.

**Frases cambiadas respecto a la transcripción:** son errores evidentes del reconocimiento. «merece a» → «me decía», «acita» → «aceite a», «cera» → «cena» e «integralas» → «integral hasta». Las demás son literales, incluidas «comienzo» y «escríbeme el cambio por un mensaje».

Qué necesito de ti: nada para seguir. Si no quieres que el «−20 kilos» vaya a pantalla completa, cámbialo por una tarjeta lateral.

Pendiente:
- Correr `cortes.py`, `margenes.py` y `render_v2.sh`, y que el paso `caras` dé 0 avisos.
- Comprobar en los fotogramas el posible corte de cámara hacia 42,5 s.
- Generar en Flow las 4 imágenes que faltan: frutos secos, snack de picoteo, caña de cerveza y reloj.
- `earshot critique` antes de entregar.