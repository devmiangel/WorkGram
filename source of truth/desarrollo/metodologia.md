# Metodología

> **Responsabilidad:** definir cómo se organiza el trabajo: marco, roles, artefactos y ceremonias.
> **Relacionado:** [hoja de ruta](hoja-de-ruta.md) · [flujo Git](flujo-git.md) · [definición de terminado](definicion-de-terminado.md) · [índice](../index.md)

WorkGram se construye con **Scrum ligero**: sprints de 2 semanas, una demo funcional al final de cada uno y un MVP publicable en 12 semanas. Cada sprint entrega algo que se usa en el navegador, no piezas sueltas.

## Roles

| Rol | Responsabilidad |
| --- | --- |
| Dueño del producto | Prioriza el backlog, define criterios de aceptación, acepta o rechaza en la demo |
| Equipo de desarrollo | Diseña, programa, prueba y publica |
| Facilitador | Cuida las ceremonias y elimina bloqueos (puede ser un miembro del equipo) |

En un equipo pequeño una persona puede tener más de un rol.

## Artefactos

| Artefacto | Dónde vive |
| --- | --- |
| Backlog del producto | Issues de GitHub con etiquetas `historia`, `bug`, `tarea`, `deuda` |
| Tablero del sprint | GitHub Projects: Por hacer → En progreso → En revisión → Terminado |
| Historias de usuario | Formato: "Como [usuario], quiero [acción] para [beneficio]" + criterios de aceptación |
| Incremento | Versión publicada en producción al cerrar cada sprint (ver [despliegue](../operacion/despliegue.md)) |
| Fuente de verdad | Esta carpeta de documentación |

## Ceremonias

| Ceremonia | Cuándo | Duración | Resultado |
| --- | --- | --- | --- |
| Planificación | Inicio de sprint | 1 h | Historias elegidas con criterios de aceptación claros |
| Seguimiento diario | Cada día | 15 min o asíncrono | Qué hice, qué haré, qué me bloquea |
| Refinamiento | Mitad de sprint | 45 min | Historias del siguiente sprint listas para planificar |
| Demo | Fin de sprint | 30 min | Funcionalidad mostrada sobre la vista previa publicada |
| Retrospectiva | Fin de sprint | 30 min | Una mejora concreta para el siguiente sprint |

## Reglas de trabajo

1. Una historia entra al sprint solo si tiene criterios de aceptación.
2. Una historia termina solo si cumple la [definición de terminado](definicion-de-terminado.md).
3. Si una decisión de arquitectura cambia, se registra en [decisiones](../decisiones.md) antes de programarla.
4. Si el código contradice esta documentación, se actualiza el documento en el mismo pull request.
