# Stack tecnológico

> **Responsabilidad:** listar las tecnologías del proyecto y el motivo de cada elección.
> **Relacionado:** [visión general](vision-general.md) · [decisiones](../decisiones.md) · [glosario](../glosario.md) · [índice](../index.md)

## Aplicación

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| Lenguaje | TypeScript (modo estricto) | Detecta errores antes de ejecutar |
| Compilación | Vite | Arranque y recarga instantáneos, build optimizado |
| Interfaz | React 19 | Ecosistema maduro y base de React Flow |
| Lienzo | React Flow (`@xyflow/react`) | Nodos, conexiones, zoom y minimapa listos |
| Estado | Zustand + zundo | Estado rápido por diagrama y deshacer/rehacer |
| Componentes | shadcn/ui (sobre Radix) + Tailwind CSS | Interfaz accesible con identidad propia |
| Iconos | Lucide | Trazo limpio y consistente |
| Validación | Zod | Garantiza que cada archivo sea un diagrama válido |
| Persistencia | Dexie sobre IndexedDB | Guardado local con buen rendimiento |
| Auto-organizar | elkjs en Web Worker | Orden automático sin congelar la interfaz |
| Rutas | React Router | Galería `/` y editor `/d/:id` |

## Importación y exportación

| Necesidad | Librería |
| --- | --- |
| SVG | Serializador propio desde el modelo `.workgram` |
| PNG | Rasterizado del SVG propio sobre `OffscreenCanvas` en un Web Worker |
| PDF | jsPDF + svg2pdf.js, a partir del SVG propio |
| Copia completa | JSZip |
| Mermaid y draw.io | Analizadores propios, validados con Zod |

La exportación nunca captura la pantalla: siempre parte del modelo. Ver [importación y exportación](importacion-exportacion.md) y la decisión [ADR-007](../decisiones.md#adr-007--exportar-desde-el-modelo-no-desde-la-pantalla).

## Calidad y herramientas

| Necesidad | Herramienta |
| --- | --- |
| Estilo de código | ESLint + Prettier |
| Pruebas unitarias | Vitest |
| Pruebas de componentes | Testing Library |
| Pruebas de extremo a extremo y visuales | Playwright |
| Catálogo de componentes | Ladle |
| Integración continua | GitHub Actions |
| Diseño y prototipos | Figma o Claude Design |

## Plataforma

| Necesidad | Servicio |
| --- | --- |
| Código, issues y tablero | GitHub |
| Hosting | Cloudflare Workers (Static Assets) |
| Herramienta de despliegue | Wrangler |
| Analítica | Cloudflare Web Analytics (sin cookies) |
| Entorno de ejecución en CI | Node.js 22 |

Detalle en [despliegue](../operacion/despliegue.md) y [monitoreo y recuperación](../operacion/monitoreo-y-recuperacion.md).

## Opcional, para la aplicación sin conexión

`vite-plugin-pwa` permite que WorkGram funcione sin internet e instalarse como app. Encaja con el enfoque local-first; se evalúa en el sprint 5 (ver [hoja de ruta](../desarrollo/hoja-de-ruta.md)).
