# Registro de decisiones (ADR)

> **Responsabilidad:** registrar cada decisión importante de arquitectura, su contexto, las alternativas y sus consecuencias.
> **Relacionado:** [stack](arquitectura/stack.md) · [visión general](arquitectura/vision-general.md) · [índice](index.md)

Formato de cada entrada: contexto, decisión, alternativas consideradas y consecuencias. Una decisión no se borra: si cambia, se marca como **reemplazada** y se agrega una nueva.

| ADR | Decisión | Estado |
| --- | --- | --- |
| [001](#adr-001--spa-local-first-sin-backend) | SPA local-first sin backend | Aceptada |
| [002](#adr-002--react-flow-para-el-mvp-con-ruta-a-pixijs) | React Flow para el MVP, con ruta a PixiJS | Aceptada |
| [003](#adr-003--el-modelo-workgram-es-la-única-fuente-de-verdad) | El modelo `.workgram` es la única fuente de verdad | Aceptada |
| [004](#adr-004--un-store-de-zustand-por-diagrama) | Un store de Zustand por diagrama | Aceptada |
| [005](#adr-005--indexeddb-con-dexie-para-la-persistencia) | IndexedDB con Dexie para la persistencia | Aceptada |
| [006](#adr-006--web-locks-para-la-edición-exclusiva) | Web Locks para la edición exclusiva | Aceptada |
| [007](#adr-007--exportar-desde-el-modelo-no-desde-la-pantalla) | Exportar desde el modelo, no desde la pantalla | Aceptada |
| [008](#adr-008--cloudflare-workers-static-assets-como-hosting) | Cloudflare Workers (Static Assets) como hosting | Aceptada |
| [009](#adr-009--scrum-ligero-con-sprints-de-2-semanas) | Scrum ligero con sprints de 2 semanas | Aceptada |

---

## ADR-001 · SPA local-first sin backend

- **Contexto:** se quiere uso inmediato sin registro, al estilo de Excalidraw, con prioridad en rendimiento y privacidad.
- **Decisión:** aplicación de una sola página que guarda todo en el navegador. Sin cuentas ni servidor de aplicación en el MVP.
- **Alternativas:** backend con cuentas (Supabase o Node + PostgreSQL); plataforma colaborativa con CRDT.
- **Consecuencias:** costo de operación casi nulo y máxima privacidad. Los datos viven en un solo navegador; se mitiga con copias `.zip` (ver [persistencia](arquitectura/persistencia.md)).

## ADR-002 · React Flow para el MVP, con ruta a PixiJS

- **Contexto:** se evaluaron cuatro arquitecturas: React Flow, motor Canvas/WebGL propio (PixiJS), plataforma colaborativa y núcleo Rust/WASM.
- **Decisión:** React Flow para el MVP; migrar a PixiJS si se superan 2.000 nodos reales o se cae por debajo de 45 fps.
- **Alternativas:** empezar directamente con PixiJS (mejor techo de rendimiento, 2 a 3 veces más tiempo de desarrollo); Rust/WASM (máximo rendimiento, máxima complejidad).
- **Consecuencias:** MVP en 12 semanas. El lienzo queda aislado tras la interfaz `CanvasRenderer` (ver [lienzo](arquitectura/lienzo.md) y [migración a PixiJS](arquitectura/migracion-pixijs.md)).

## ADR-003 · El modelo `.workgram` es la única fuente de verdad

- **Contexto:** para poder cambiar el motor de dibujo y soportar varios formatos, los datos no pueden depender de la librería de dibujo.
- **Decisión:** un esquema propio, versionado y validado con Zod, en `src/domain/`, sin dependencias de React ni del navegador.
- **Alternativas:** guardar directamente los nodos de React Flow.
- **Consecuencias:** se necesitan traductores en el lienzo, pero importación, exportación, persistencia y migración quedan desacopladas (ver [modelo de datos](arquitectura/modelo-de-datos.md)).

## ADR-004 · Un store de Zustand por diagrama

- **Contexto:** varios diagramas pueden estar abiertos en distintas pestañas y no deben mezclarse.
- **Decisión:** fábrica `createDiagramStore`; cada diagrama abierto tiene su propia instancia con historial zundo.
- **Alternativas:** store global único; Redux Toolkit.
- **Consecuencias:** aislamiento total en memoria y menos código que Redux (ver [estado](arquitectura/estado.md)).

## ADR-005 · IndexedDB con Dexie para la persistencia

- **Contexto:** sin backend, los diagramas e imágenes deben guardarse en el navegador.
- **Decisión:** IndexedDB mediante Dexie, con tablas `diagrams`, `contents` y `assets`.
- **Alternativas:** `localStorage` (límite de tamaño bajo, bloquea el hilo principal); OPFS (más complejo para este caso).
- **Consecuencias:** gran capacidad y escrituras asíncronas (ver [persistencia](arquitectura/persistencia.md)).

## ADR-006 · Web Locks para la edición exclusiva

- **Contexto:** abrir el mismo diagrama en dos pestañas podría sobrescribir cambios.
- **Decisión:** candado `diagram:<id>` con la Web Locks API; la segunda pestaña entra en solo lectura. BroadcastChannel sincroniza.
- **Alternativas:** fusionar cambios con CRDT (excesivo para el MVP); "el último en guardar gana" (pérdida de datos).
- **Consecuencias:** cero conflictos sin servidor (ver [aislamiento de diagramas](arquitectura/aislamiento-de-diagramas.md)).

## ADR-007 · Exportar desde el modelo, no desde la pantalla

- **Contexto:** una primera propuesta usaba `html-to-image` para capturar el lienzo. Esa técnica depende del DOM y dejaría de funcionar con PixiJS.
- **Decisión:** un serializador SVG propio desde el modelo; PNG y PDF se derivan de ese SVG. `html-to-image` queda descartado.
- **Alternativas:** captura del DOM con `html-to-image`.
- **Consecuencias:** exportaciones idénticas al lienzo, independientes del motor y ejecutables en un Web Worker (ver [importación y exportación](arquitectura/importacion-exportacion.md)).

## ADR-008 · Cloudflare Workers (Static Assets) como hosting

- **Contexto:** WorkGram es un sitio estático. La primera versión del plan proponía Cloudflare Pages. Cloudflare recomienda hoy Workers con Static Assets para proyectos nuevos y concentra ahí sus funciones nuevas; Pages sigue funcionando.
- **Decisión:** Cloudflare Workers con Static Assets, publicado con Wrangler desde GitHub Actions.
- **Alternativas:**

| Opción | Por qué no |
| --- | --- |
| Cloudflare Pages | Funciona, pero las funciones nuevas llegan a Workers |
| Vercel | Muy buen encaje técnico, pero su plan gratuito es solo para uso no comercial y limita el tráfico; su valor diferencial (Next.js, renderizado en servidor) no se usa |
| Railway | Ejecuta contenedores: añade un servidor innecesario, no tiene CDN global por defecto y su plan gratuito suspende servicios inactivos. Queda como opción para un backend en la fase 2 |

- **Consecuencias:** costo cero con uso comercial, CDN global, vistas previas por PR y vuelta atrás inmediata. La fase 2 puede agregar un Worker en el mismo proyecto (ver [despliegue](operacion/despliegue.md)).

## ADR-009 · Scrum ligero con sprints de 2 semanas

- **Contexto:** equipo pequeño, objetivo de MVP en 12 semanas, necesidad de ver avances frecuentes.
- **Decisión:** Scrum ligero, demo sobre la vista previa al final de cada sprint.
- **Alternativas:** Kanban puro (sin cadencia de entregas); cascada (sin retroalimentación temprana).
- **Consecuencias:** ver [metodología](desarrollo/metodologia.md) y [hoja de ruta](desarrollo/hoja-de-ruta.md).
