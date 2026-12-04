# Rendimiento

> **Responsabilidad:** listar las técnicas que garantizan las metas de rendimiento.
> **Relacionado:** [objetivos y métricas](../producto/objetivos-y-metricas.md) · [lienzo](lienzo.md) · [migración a PixiJS](migracion-pixijs.md) · [índice](../index.md)

Metas (definidas en [objetivos y métricas](../producto/objetivos-y-metricas.md)): ≥ 55 fps con 1.000 nodos, interacción en < 2 s y < 350 KB de JavaScript inicial comprimido.

## Dibujo

- Componentes de nodo memorizados con `React.memo`.
- `onlyRenderVisibleElements` en React Flow: lo que está fuera de pantalla no se dibuja.
- Durante el arrastre solo se actualiza la posición; los cálculos de guías de alineación se limitan a los nodos visibles.
- Animaciones solo con `transform` y `opacity`.

## Estado

- Selectores finos de Zustand: cada nodo se suscribe solo a sus propios datos (ver [estado](estado.md)).
- El historial pausa durante el arrastre para no generar cientos de pasos.

## Trabajo fuera del hilo principal

| Tarea | Dónde corre |
| --- | --- |
| Auto-organizar (ELK) | Web Worker (ver [auto-organizar](auto-organizar.md)) |
| Importar archivos | Web Worker |
| Exportar SVG, PNG y PDF | Web Worker con `OffscreenCanvas` |
| Compresión de imágenes | Web Worker |

## Carga

- División de código por ruta: la galería no carga el editor.
- Carga diferida de ELK, exportadores, importadores y jsPDF: solo cuando se usan.
- Fuentes propias en WOFF2, solo pesos 400, 500 y 600 (ver [tipografía](../diseno/tipografia.md)).
- Archivos con hash en el nombre y caché de un año (ver [cabeceras y caché](../operacion/cabeceras-y-cache.md)).

## Imágenes

- Compresión a WebP con lado máximo de 2.048 px antes de guardar (ver [persistencia](persistencia.md)).
- Las imágenes se decodifican de forma asíncrona y se muestran con tamaño reservado para no mover el diseño.

## Vigilancia

- La [integración continua](../desarrollo/integracion-continua.md) bloquea cualquier cambio que supere 350 KB de JavaScript inicial.
- Las [pruebas](../desarrollo/pruebas.md) de rendimiento miden fps con un diagrama de 1.000 nodos antes de cada lanzamiento.
- Si en uso real se cae por debajo de 45 fps, se activa la [migración a PixiJS](migracion-pixijs.md).
