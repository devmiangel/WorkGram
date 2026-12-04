# Hoja de ruta del MVP

> **Responsabilidad:** definir los sprints, sus entregables y los criterios para darlos por cerrados.
> **Relacionado:** [metodología](metodologia.md) · [alcance](../producto/alcance.md) · [despliegue](../operacion/despliegue.md) · [índice](../index.md)

Duración total: **12 semanas**. Los sprints 1 a 5 duran 2 semanas; el sprint 0 (fundación) y el sprint 6 (lanzamiento) duran 1 semana cada uno.

```mermaid
gantt
  title Hoja de ruta del MVP (semanas)
  dateFormat X
  axisFormat %s
  section Sprints
  0 Fundación              :s0, 0, 1
  1 Datos                  :s1, 1, 3
  2 Editor base            :s2, 3, 5
  3 Editor profesional     :s3, 5, 7
  4 Importar y exportar    :s4, 7, 9
  5 Calidad                :s5, 9, 11
  6 Lanzamiento            :s6, 11, 12
```

## Sprints

| Sprint | Semanas | Entregable | Criterio de salida |
| --- | --- | --- | --- |
| 0 · Fundación | 1 | Repositorio, Vite + TypeScript, tokens de diseño, ESLint, CI, `wrangler.jsonc`, vista previa por PR y despliegue a producción | La app vacía se publica sola en cada cambio |
| 1 · Datos | 2–3 | Modelo `.workgram` con Zod, Dexie, galería (crear, renombrar, duplicar, eliminar), autoguardado | Un diagrama creado sobrevive a recargar |
| 2 · Editor base | 4–5 | Lienzo React Flow, 8 tipos de nodo, conectores, texto, inspector, deshacer/rehacer | Se dibuja un flujo completo de punta a punta |
| 3 · Editor profesional | 6–7 | Imágenes, colores, alinear y distribuir, agrupar, atajos, menú contextual, Web Locks y solo lectura | Dos pestañas nunca se pisan los cambios |
| 4 · Importar y exportar | 8–9 | PNG, SVG, PDF, `.workgram`, Mermaid, `.zip`, importación `.drawio`, auto-organizar con ELK | Lo exportado coincide con lo que se ve en el lienzo |
| 5 · Calidad | 10–11 | Tema oscuro, accesibilidad, ajustes de rendimiento, pruebas de extremo a extremo completas, evaluación de PWA | Se cumplen todas las metas de [objetivos y métricas](../producto/objetivos-y-metricas.md) |
| 6 · Lanzamiento | 12 | Estabilización, avisos de respaldo, dominio propio, Web Analytics, publicación | MVP en producción |

## Relación con otros documentos

| Sprint | Documentos que implementa |
| --- | --- |
| 0 | [estructura de carpetas](../arquitectura/estructura-de-carpetas.md), [integración continua](integracion-continua.md), [despliegue](../operacion/despliegue.md), [cabeceras y caché](../operacion/cabeceras-y-cache.md), [paleta](../diseno/paleta.md) |
| 1 | [modelo de datos](../arquitectura/modelo-de-datos.md), [persistencia](../arquitectura/persistencia.md) |
| 2 | [lienzo](../arquitectura/lienzo.md), [estado](../arquitectura/estado.md), [formas del diagrama](../diseno/formas-del-diagrama.md) |
| 3 | [aislamiento de diagramas](../arquitectura/aislamiento-de-diagramas.md), [componentes](../diseno/componentes.md) |
| 4 | [importación y exportación](../arquitectura/importacion-exportacion.md), [auto-organizar](../arquitectura/auto-organizar.md) |
| 5 | [rendimiento](../arquitectura/rendimiento.md), [pruebas](pruebas.md) |
| 6 | [monitoreo y recuperación](../operacion/monitoreo-y-recuperacion.md) |

## Después del MVP

- Fase 2: enlaces para compartir cifrados (ver [alcance](../producto/alcance.md#fase-2-fuera-del-mvp-ya-prevista)).
- Migración a PixiJS, solo si se cumplen sus condiciones (ver [migración a PixiJS](../arquitectura/migracion-pixijs.md)).
