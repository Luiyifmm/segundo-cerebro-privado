---
tipo: auditoria
trabajo: 7327
cliente: amin
modo: ENTRENAMIENTO (prueba de estilo; nada tocado en Premiere)
fecha: 2026-11-24
---
# 7327 · Auditoría para editarlo «estilo EarnEdits» (PROPUESTA)

**Vídeo:** «Amin nuevo.prproj» › **Secuencia 05** (2160×3840, 61,7 s). Bruto `1 CLIENTES/AMIN/BRUTOS/PENDIENTES/IMG_7327 (1).MOV`, ya cortado en 16 clips en V1; audio en A1–A2. Sin subtítulos ni gráficos.
**Transcripción:** WhisperX verificada (`voz/salida-whisperx/IMG_7327 (1).verificada.json`, 246 palabras, 89 % fiables), llevada a los tiempos de la secuencia por los 16 cortes.
**Hoja:** `fotos/7327/secuencia05-hoja-16.png` (un fotograma por clip; el orden de la hoja es alfabético, no temporal).

## 1. Qué dice y qué debe sentir
- **Mensaje:** «Votar es de pobres»: esperar que un político te cambie la vida es perder el tiempo; mejor trabajar en ti (gimnasio, hábitos, dinero).
- **Formato:** opinión polémica (gancho provocador → argumento → «antes de que me funen…» → argumento → moraleja con tres acciones → cierre pobre/rico).
- **Sentir:** primero choque, después «tiene su lógica» y al final ganas de actuar.

## 2. El plano (mirado en la hoja)
- Un solo encuadre los 61 s: Amin sentado en tres cuartos, mirando a la derecha, micro en la mano, sudadera blanca y gorra, **fondo negro** con luz desde arriba.
- Hueco libre: **pared negra a la derecha y por encima de la cabeza**. Ahí caben gráficos sin tapar cara ni manos.
- El fondo negro ya es la estética de EarnEdits (Rulvas, Elon Musk). Es una ventaja: los recursos tipográficos se integran sin cajas.
- **Falta ritmo de imagen:** sin cambios de encuadre en 61 s. EarnEdits es todo movimiento; aquí harían falta acercamientos (punch-in) en los giros.

## 3. Problemas del corte actual (antes de decorar)
| Dónde (secuencia) | Qué | Estado |
|---|---|---|
| 0,00 (clip 1) | El clip entra a 2,00 s del bruto y «¡Votar» va de 1,15 a 2,44: **puede oírse «…tar es de pobres»**. Es el gancho | NO VERIFICADO de oído. Si se confirma, adelantar la entrada a ~1,15 s |
| 43,32 (clip 11) | Empieza en «vez de esperar…»: el «En» (71,05 s del bruto) queda fuera | Probable; NO VERIFICADO de oído |
| 52,79 (clip 15) | «cambiará por tu propia cuenta» no tiene sujeto, porque Amin lo dijo así (no hay palabra antes). Se entiende por el contexto | Es de la grabación, no del corte |
| 33,90 (clip 10) | «aunque esté a diferentes nombres» suena raro; es como lo dijo | Igual |

## 4. Propuesta escena a escena (recursos EarnEdits adaptados a busto)
Densidad: unas 7 intervenciones en 61 s, con A-roll limpio ~65 %. Subtítulos `Subtitulo Amin v12` en todo el vídeo (regla de la ficha).

| Tramo (s) | Frase | Recurso | Por qué | Herramienta (ya existe) |
|---|---|---|---|---|
| 0–1,6 | «¡Votar es de pobres!» | **Palabra gigante «POBRES» detrás de Amin** (c114) + entrada con zoom out y golpe (c112, gusto de Luis) | El gancho queda escrito en la pared aunque no se lea el subtítulo; profundidad sin imagen | Recorte de persona (skill `cambiar-fondo`) para meter la palabra entre la pared y él; o, más barato, la palabra en la pared derecha sin recorte |
| 1,6–8,5 | «¿Por qué una persona querría votar? … tan **inútil**…» | A-roll + subtítulo (clave «inútil») | Respiro tras el gancho | MOGRT v12 |
| 8,5–10,3 | «Pero antes de que me funen, **esperen**.» | **Congelado de 6 f + paso a blanco y negro** y vuelta | Marca el giro: el vídeo «se para» como pide la frase | Premiere nativo (congelar + Lumetri saturación 0) |
| 10,3–15,5 | «¿Cómo puede tener **tiempo** para ir a decir quién va a mandar en un país?» | **Reloj fino que gira deprisa** en la pared derecha (como en Rulvas) | Convierte «tiempo perdido» en algo visible | Remotion o After Effects (gráfico nuevo, sencillo) |
| 15,6–17 | «Literalmente eso es de pobres» | Eco del gancho: «POBRES» gigante otra vez, más tenue | Repetición = idea central | El mismo recurso del gancho |
| 17–26,2 | «Las personas ricas no tienen tiempo… todo pertenece a la **Matrix**, al **sistema**» | **Pasa a blanco y negro con trama y grano** desde «Matrix» (24,7) hasta 26,2 (c116) | El color se va cuando habla del sistema: lo cuenta antes de leerlo | `capa-look.jsx` (preset retro + Lumetri saturación 0) en una capa de ajuste |
| 27–33,9 | «votando a la **misma persona** una y otra vez… diferentes nombres» | **Muro de figuras iguales con nombres distintos** que se va llenando, con contador «×1, ×2…» (c117) | Se VE que todos son el mismo: la frase deja de ser una opinión abstracta | Composición `Rejilla` (Remotion), arriba y a la derecha o a pantalla completa 2–3 s |
| 36,4–39,3 | «la misma persona que lo **controla** todo… la Matrix» | La rejilla **resalta una** figura y apaga las demás | El que «controla» sale del grupo | `Rejilla` con `resaltar` |
| 42,8 | «Así que por eso votar es de pobre.» | **Frase clímax sola sobre negro** 1–1,5 s (c115) | Conclusión del bloque; el fondo ya es negro | Texto en Premiere o MOGRT |
| 47,3–52,8 | «trabajar en ti: **gimnasio**, **hábitos**, situación **financiera**» | **Lista acumulada** 1 Gimnasio (48,4) · 2 Hábitos (49,6) · 3 Finanzas (50,3) en la pared derecha | Tres acciones concretas que se quedan en pantalla = el «qué hago» del vídeo | `lista-acumulada` + `imagenes-en-secuencia.jsx` |
| 56,9–61,7 | «deja de votar como un pobre **escaso** y empieza a operar como un rico **abundante**» | **Comparación pobre/rico**: «Pobre escaso» entra a 58,6 y «Rico abundante» (azul) a 61,0 | Cierra con el contraste del vídeo, a cada lado | MOGRT `Comparacion Amin v1` (sin pregunta, solo etiquetas) |
| Todo | — | Grano muy suave en todo el vídeo | Une la imagen limpia del iPhone con el acabado «película» de EarnEdits | `capa-look.jsx` preset sutil |
| Giros (8,5 · 17 · 27 · 43,3 · 56,9) | — | Acercamiento del 110–115 % en el corte | Da el ritmo que falta en el plano único | Premiere (Movimiento) en una copia |

**Sonido** (al final, paso 7): golpe en el gancho, whoosh suave en el blanco y negro y en la rejilla, pop por ítem de la lista. Música: la elige Luis.

## 5. Coste
- **Ya construido** (puntos 1–4 de EarnEdits): lista, comparación, look y rejilla. Solo hay que rellenarlos.
- **Nuevo:**
  - palabra gigante detrás de Amin: recorte de 1,6 s, ~1 h; sin recorte, ~20 min;
  - reloj: ~45 min;
  - figuras para la rejilla: imágenes a generar (Google Flow, 0 créditos) o a elegir.
- **Total estimado:** 3–4 h de trabajo en una copia, más la revisión de Luis.

## 6. Riesgo a decir
- El mensaje es político y polarizante («votar es de pobres», «la misma persona lo controla todo», «la Matrix»). Amin lo sabe («antes de que me funen»).
- El estilo EarnEdits lo amplifica: la rejilla de «todos son el mismo» hace la afirmación más rotunda.
- Si se usan caras de políticos reales hay riesgo de imagen y de derechos. Recomiendo **figuras genéricas** (siluetas o el mismo traje sin cara).

## 7. Preguntas para Luis
1. ¿**Cuánto EarnEdits**? Opción A, la tabla entera (más oscura y con más gráficos). Opción B, la mitad: gancho, rejilla, lista y cierre, más cerca de «natural y elegante».
2. **Rejilla:** ¿figuras genéricas generadas (recomendado) o fotos reales?
3. **Corte:** ¿arreglo el «¡Votar» del gancho y el «En vez de» en la copia?
4. ¿Trabajo en un **clon de Secuencia 05** («Secuencia 05 · EARNEDITS») y dejo la original sin tocar?

## No comprobado
- **De oído:** los dos posibles cortes de palabra (solo medido con WhisperX).
- **Color/HDR del bruto:** no mirado.
- **Audio:** no medido (niveles, ruido).
- **Rendimiento:** de la capa de look y de la rejilla en un vídeo de 61 s.
