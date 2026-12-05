# Sistema de entrenamiento del editor — Para Luis

Puedes entrenar al editor de YouTube sin que Amin esté presente. Tienes dos archivos:

---

## 1. Para añadir canales de referencia → `referencias.md`

Cuando veas un canal de YouTube con buena edición que quieras que el IA imite:

1. Abre `referencias.md` (está en esta misma carpeta)
2. Copia el bloque de ejemplo que ya hay
3. Rellena: URL del canal, qué hay que aprender, cuándo aplica
4. Guarda

**El editor lo leerá automáticamente en el próximo encargo.** No hace falta avisar a nadie.

---

## 2. Para corregir errores del editor → `correcciones.md`

Cuando el IA edite un video y algo esté mal:

1. Abre `correcciones.md`
2. Añade una entrada con este formato:

```
### 2026-12-05 — Nombre del video
**Qué estaba mal:** Los cortes en la apertura eran demasiado rápidos, no daban tiempo a leer los subtítulos
**Qué hay que hacer:** En la apertura, mínimo 4 segundos por corte aunque el ritmo sea alto
**¿Vale para todos?** Sí
```

3. Guarda

**El editor lo leerá en el próximo encargo y no repetirá ese error.**

---

## Reglas importantes

- No toques ningún archivo de Trainer10x ni de alumnos
- No publiques nada, solo edita y corrige
- Si una corrección es solo para ese video, escribe "Solo para este tipo" en el último campo
- Si tienes dudas sobre si añadir algo, añádelo — es mejor tener más instrucciones que menos

---

## ¿Cómo sé que funciona?

La próxima vez que el editor reciba un encargo, antes de editar verá tus correcciones y referencias. Si algo que pusiste aquí no se aplicó bien, añade una corrección más específica con el ejemplo concreto.
