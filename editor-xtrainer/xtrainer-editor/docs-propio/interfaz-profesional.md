# Interfaz profesional · especificación (XTrainer Editor y XTrainer Effects)

Escrita el 03-12-2026 **mirando capturas** de After Effects 27 y Premiere Pro 27 en el Mac de Luis (ventanas de 1710 × 1073 pt).
- Capturas: `~/Videos-Remotion/editor-propio-pruebas/interfaz/capturas/{ae,premiere,xtrainer-editor,xtrainer-effects}.png` (Retina, 2×).
- Sala limpia: aquí se describen **principios y medidas** (densidad, jerarquía, color, estados), no se copian iconos, gráficos, textos ni el aspecto exacto de Adobe.
- Quien implemente **no** necesita ni debe mirar las capturas de Adobe: le basta este documento y las de nuestras apps.
- Identidad propia: XTrainer Editor = acento morado `#7b2fdf`; XTrainer Effects = acento cian `#1fa3d6` (logo provisional).

## Qué hace que se vea profesional (observado)
1. **El color de acento es escaso.** El acento solo aparece en el cursor de reproducción, el código de tiempo activo, la herramienta activa (un cuadrado pequeño), el subrayado o texto de la pestaña activa y la selección. Nada de botones grandes rellenos de color.
2. **Densidad alta y uniforme.**

   | Elemento | Medida |
   |---|---|
   | Fila de pestañas de panel | ≈ 22–24 pt |
   | Filas de listas (proyecto, capas, efectos) | ≈ 17–19 pt |
   | Texto de la interfaz | ≈ 11–12 pt |
   | Títulos de columna | ≈ 10–11 pt, gris medio |

   Márgenes interiores pequeños (≈ 4–6 pt).
3. **Las pestañas no llevan «×» siempre.** La pestaña activa va en texto blanco (o subrayada) y el menú del panel (≡) está junto a su nombre. La «×» de cerrar aparece solo en la pestaña activa o al pasar el ratón. Las inactivas, en gris medio.
4. **Paneles separados por ranuras finas** (≈ 2 pt, más oscuras que el panel), con esquinas apenas redondeadas. El fondo del panel es un gris oscuro neutro (≈ #232323) y la ranura casi negra (≈ #121212). Sin bordes de color.
5. **Ningún panel se ve vacío.**
   - La línea de tiempo vacía ya enseña su encabezado de columnas (ojo, audio, bloqueo, etiqueta, #, nombre, modo…) y la regla de tiempo.
   - El panel de efectos enseña su árbol de categorías.
   - El de proyecto, sus columnas.
   - Los textos de estado vacío son cortos, en gris y en el idioma de la interfaz.
6. **Los botones de acción son planos:** rectángulos grises con texto, sin forma de píldora ni sombra. El botón principal, como mucho, con un borde o texto de acento.
7. **Iconos monocromos de 16 pt** en gris claro, a una sola tinta y con el mismo grosor de línea. La herramienta activa se marca con un fondo cuadrado de acento.
8. **Todo en un solo idioma.** No hay textos en inglés sueltos en una interfaz en español.
9. **Nada de marketing en la interfaz de trabajo:** ni botones de comunidad, ni banners, ni «llegará en una versión posterior».
10. **Barra inferior de estado discreta** (≈ 18 pt): texto de 10–11 pt en gris, a la izquierda.
11. **Indicadores de pista** (V1/A1) en bloques pequeños de color apagado. El acento intenso solo en la pista de destino activa.

## Diferencias medidas en nuestras apps (capturas del 03-12)
### XTrainer Effects
- Botón **«Discord»** morado en la barra superior → quitarlo (o pasarlo al menú Ayuda).
- Textos en inglés con la interfaz en español:
  - «Select an item to see its details»;
  - «Search project»;
  - «All»;
  - «New Composition From Footage»;
  - «(no composition)».
- **«×» en todas las pestañas** (Proyecto, Controles de efectos, Composición, Capa, Previsualización, Propiedades, Alinear, Cronología, Cola de procesamiento) → solo en la activa o al pasar el ratón.
- Los **botones en píldora azul** («Nueva composición») → planos y compactos.
- **Acento azul de fábrica** (`#2f6bdf` aprox.) → cian de la marca `#1fa3d6`. Mismo papel, con un brillo y una saturación equivalentes para que el contraste no cambie.
- **Disposición por defecto:**
  - falta un panel de **Efectos y ajustes preestablecidos** visible desde el principio, a la derecha, con el árbol de categorías;
  - la Cronología vacía enseña «(no composition)» en lugar del encabezado de columnas.
- La fila de pestañas mide ≈ 27 pt → ≈ 23 pt.

### XTrainer Editor
- El proyecto de demostración se llama «**FilmCraft – Demo Project**» y sale en la barra de título → «XTrainer – Proyecto de demostración». El nombre está en el motor y en una prueba.
- Paneles de relleno («Bibliotecas: llegará en una versión posterior») → quitarlos de la disposición por defecto o esconderlos.
- Pestañas recortadas («Proyec», «Naveg», «Inform», «Histori», «Me») → paneles más anchos en la disposición por defecto, o pestañas que se desplazan.
- **Morado de acento demasiado presente:**
  - código de tiempo grande;
  - bloques V1/V2/A1/A2 rellenos de morado intenso;
  - borde morado del panel de Gráficos esenciales.

  → El morado intenso, solo en la pista de destino activa y en el cursor de reproducción. Los indicadores de pista, en un tono apagado.
- La vista Proyecto en iconos debería enseñar **miniaturas** con duración (sin comprobar si ya existe).

## Prioridades (de más a menos efecto visual)
1. Un solo idioma en toda la interfaz (traducciones de los textos sueltos).
2. Quitar marketing y relleno: Discord, «llegará en una versión posterior», nombre «FilmCraft» del proyecto de demostración.
3. Pestañas sin «×» fija y filas de pestañas de ≈ 23 pt.
4. Acento escaso:
   - botones planos;
   - el cian en Effects;
   - el morado del editor solo en lo activo.
5. Estados vacíos con estructura (encabezados de columnas y regla) y panel de efectos visible por defecto en Effects.
6. Densidad: filas de 18 pt y texto de 11–12 pt en listas.

## Cómo comprobarlo
Captura de cada app en la misma vista (`screencapture -l <id de ventana>`, ids con `propio/ventanas`) y comparación con las capturas de antes, punto por punto de esta lista.

## Segunda ronda (03-12, pedida por Luis)
Medidas sobre capturas; quien implemente sigue sin mirar capturas de Adobe.

### A. Color oscuro y uniforme (medido)
- Referencia: un solo gris base `#1d1d1d` en cabecera, pestañas, paneles y línea de tiempo; **no hay franjas ni marcos de gris medio**.
- Nuestro editor: el mismo `#1d1d1d` de base, pero ≈ 11 % de los píxeles son `#424242` (franjas de pestañas) y `#535353` (marco alrededor de cada panel). Ya pasaba antes de la primera ronda. No salen de `theme.rs` (`tab_bg` ya es `#1d1d1d`): probablemente del tema del acoplador de craft-ui.
- Objetivo: franja de pestañas y cuerpo del panel en `#1d1d1d`; separación entre paneles con ranura negra fina (≈ 2 pt); marco del panel activo, una línea fina apagada. `#424242`/`#535353` < 1 % de la captura.
- Lo mismo en XTrainer Effects (comprobar sus franjas de pestañas).

### B. Iconos de herramientas
- Principios: **glifos macizos y grandes** (caja visible ≈ 18–20 pt en filas de ≈ 32 pt), gris claro, una tinta, formas con peso; marca de «hay más herramientas» pequeña en la esquina; herramienta activa en cuadrado de acento.
- Nuestros glifos: más pequeños (≈ 13–15 pt), de línea fina, y la marca de la esquina pesa casi tanto como el icono. Faltan la herramienta de forma (rectángulo) y la de máscara de objeto en la barra.
- Dibujo propio en `icons.rs` con las metáforas habituales de cualquier editor (flecha, selección de pista, cuchilla, deslizar, pluma, rectángulo, mano, texto). No calcar ningún glifo ajeno.

### C. Menús contextuales
- En macOS, los menús de clic derecho deben ser **menús nativos del sistema** (NSMenu; ya se usa `muda` para la barra de menús): así toman el material translúcido de macOS 26. En otras plataformas, los de siempre.
- Mismos comandos, atajos, estados desactivados, marcas y submenús que hoy. Empezar por la línea de tiempo (clip y pista) y el panel Proyecto.

### D. Máscara de objeto (función nueva)
- Comportamiento: herramienta «Máscara de objeto»; en el monitor Programa se hace clic sobre un sujeto y se crea una máscara en el efecto Opacidad del clip que sigue su contorno; opción de seguirlo fotograma a fotograma (claves de `path`), cancelable y con progreso; editable como cualquier máscara.
- Motor propuesto: Vision de macOS (`VNGenerateForegroundInstanceMaskRequest`) en un ayudante Swift propio llamado como proceso (sin dependencias nuevas ni descargas; punto de partida: `~/Videos-Remotion/herramientas/recorte-objetos/recortar.swift`, que es nuestro).
- Límite conocido: Vision separa sujetos destacados del primer plano, no cualquier objeto señalado. Si en el clic no hay sujeto, decirlo; no inventar una máscara.
- Prueba: sobre una **copia** de un clip con persona, máscara creada y 2 s de seguimiento, con fotogramas de control.

### E. Aspecto de los clips y del menú de clic derecho (captura de Luis, 03-12)
**Clips en la línea de tiempo** (principios observados):
- Bloque de color plano y apagado, azul medio-oscuro; vídeo y audio vinculados con el mismo tono. Sin degradados.
- Fila de nombre arriba: texto claro, recortado con «…», marca «fx» pequeña a la derecha. Una línea fina clara separa esa fila del cuerpo (línea de opacidad).
- Vídeo: una sola miniatura pequeña al principio; el resto del cuerpo, color plano.
- Audio: onda maciza en un tono claro del mismo azul, desde abajo, con la línea de volumen fina y clara.
- Transiciones o fundidos en los extremos: tiradores cuadrados pequeños (≈ 10 pt) en las esquinas, no cajas rayadas grandes.
- Clip seleccionado: contorno claro de ≈ 1,5–2 pt alrededor de todo el clip (vídeo y audio).
- Pistas: líneas separadoras finas en gris oscuro; la división vídeo/audio, algo más ancha.
- Objetivo: la misma jerarquía y sobriedad con nuestro dibujo. Las etiquetas de color del usuario siguen funcionando.

**Menú de clic derecho:** es el menú nativo de macOS 26 (translúcido, esquinas muy redondeadas, texto ≈ 13 pt, filas ≈ 24 pt, separadores con margen, desactivados en gris, flecha de submenú, flecha de desplazamiento si no cabe). Confirma la sección C: usar NSMenu, no imitarlo dibujando.
