# Objetivos y métricas

> **Responsabilidad:** fijar las metas medibles que el MVP debe cumplir antes de publicarse.
> **Relacionado:** [rendimiento](../arquitectura/rendimiento.md) · [pruebas](../desarrollo/pruebas.md) · [definición de terminado](../desarrollo/definicion-de-terminado.md) · [índice](../index.md)

| Objetivo | Indicador | Meta | Cómo se mide |
| --- | --- | --- | --- |
| Fluidez al editar | Cuadros por segundo al mover nodos y hacer zoom | ≥ 55 fps con 1.000 nodos | Script de 1.000 nodos + Chrome DevTools |
| Carga inicial rápida | Tiempo hasta poder interactuar | < 2 s en equipo de gama media | Playwright + métricas de rendimiento del navegador |
| Peso de la aplicación | JavaScript inicial comprimido | < 350 KB | Control de presupuesto en la [integración continua](../desarrollo/integracion-continua.md) |
| Fidelidad de exportación | Diferencias visuales entre lienzo y archivo exportado | Ninguna visible en PNG, SVG y PDF | Pruebas visuales de Playwright |
| Cero pérdida de datos | Ediciones perdidas al cerrar o recargar | 0 (autoguardado 500 ms tras la última edición; escritura completa en ≤ 1 s) | Prueba de extremo a extremo de recarga |
| Accesibilidad | Contraste de texto y uso con teclado | Nivel AA; todas las acciones con teclado | Revisión con axe + prueba manual |

## Umbrales de alerta

- **Menos de 45 fps en uso normal** o **diagramas reales de más de 2.000 nodos**: se activa la [migración a PixiJS](../arquitectura/migracion-pixijs.md).
- **Peso inicial por encima de 350 KB**: la integración continua bloquea el cambio.
