# Alcance del MVP

> **Responsabilidad:** definir con precisión qué incluye el MVP, qué queda fuera y qué limitaciones se aceptan.
> **Relacionado:** [visión](vision.md) · [hoja de ruta](../desarrollo/hoja-de-ruta.md) · [índice](../index.md)

El MVP es una aplicación 100 % en el navegador, sin cuentas ni servidor propio. Todo lo que no aparece en la columna "Incluye" queda fuera hasta una fase posterior.

## Incluye y no incluye

| Área | Incluye (MVP) | No incluye (fases futuras) |
| --- | --- | --- |
| Usuarios | Uso anónimo, sin registro | Cuentas, inicio de sesión, perfiles |
| Diagramas | Crear, renombrar, duplicar, eliminar; galería local | Carpetas, etiquetas, búsqueda avanzada |
| Formas | Inicio/fin, proceso, decisión, entrada/salida, documento, subproceso, nota, imagen y conectores | Notación BPMN completa, UML, swimlanes |
| Edición | Arrastrar, conectar, texto, estilos, alinear, distribuir, agrupar, deshacer/rehacer, atajos, auto-organizar | Plantillas de la comunidad, comentarios |
| Imágenes | PNG, JPG, SVG y WebP en nodos de imagen (máx. 5 MB por archivo de origen) | Banco de imágenes o iconos en línea |
| Importar | `.workgram`, `.drawio` (diagramas simples), Mermaid `flowchart` y copia `.zip` de la galería | `.vsdx` (Visio), Lucidchart, BPMN XML |
| Exportar | PNG, SVG, PDF, `.workgram`, Mermaid y copia `.zip` de todos los diagramas | `.drawio`, `.vsdx`, PPTX |
| Almacenamiento | IndexedDB en el navegador del usuario | Sincronización entre equipos o en la nube |
| Colaboración | Un editor por diagrama; otras pestañas en solo lectura | Edición simultánea; enlaces cifrados para compartir (fase 2) |
| Dispositivos | Escritorio y portátil (Chrome, Edge, Firefox y Safari recientes) | Edición optimizada para móvil; app de escritorio |
| Idioma | Español | Otros idiomas |

Detalle de cada área:
- Formas y su estilo: [formas del diagrama](../diseno/formas-del-diagrama.md).
- Formatos: [importación y exportación](../arquitectura/importacion-exportacion.md).
- Pestañas y solo lectura: [aislamiento de diagramas](../arquitectura/aislamiento-de-diagramas.md).

## Limitaciones conocidas y aceptadas

- **Datos en un solo navegador.** Si el usuario borra los datos del sitio, pierde sus diagramas. Se mitiga con almacenamiento persistente, avisos en la galería y copia `.zip`. Ver [persistencia](../arquitectura/persistencia.md).
- **Tamaño de diagrama.** El rendimiento objetivo se garantiza hasta 1.000 nodos; el límite práctico ronda los 2.000. Más allá se activa la [migración a PixiJS](../arquitectura/migracion-pixijs.md).
- **Importación de draw.io parcial.** Solo formas básicas, conexiones y textos. Los estilos complejos se aproximan o se descartan con un aviso.
- **Sin respaldo en servidor.** Un diagrama que no se exportó no se puede recuperar si se pierde el navegador.

## Fase 2 (fuera del MVP, ya prevista)

- Enlaces para compartir cifrados de extremo a extremo: el destinatario recibe una copia propia y el original no cambia. Encaja con el [despliegue](../operacion/despliegue.md) en Cloudflare Workers, que admite agregar ese servicio en el mismo proyecto.
