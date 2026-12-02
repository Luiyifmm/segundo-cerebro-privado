---
name: neon-cuota-panel-trainer10x
description: 23-11-2026 el panel Trainer10x dio error 500 porque la base Neon superó su cuota; el trabajador consulta cada 60 s
metadata:
  type: project
---

El 23-11-2026 el panel (trainer10x-contenido.vercel.app) dio error 500. Neon respondía: «Your account or project has exceeded the quota».

Causa probable, sin comprobar: el agente `com.luis.alumnos` consulta la cola cada 60 s y no deja dormir la base, lo que gasta las horas de cómputo del plan gratuito.

**Why:** sin base de datos no funcionan ni el panel ni el trabajador.
**How to apply:**
- Si el panel falla, conectar primero con `alumnos.json` (sin imprimir la URL) y leer el error.
- Pagar o subir el plan de Neon lo decide el dueño de la cuenta.
- Propuesto a Luis: consultar la cola cada 10–15 min. Pendiente de su respuesta.

Relacionado: [[subir-videos-panel-trainer10x]], [[estilo-unico-reglas-aprobadas]].
