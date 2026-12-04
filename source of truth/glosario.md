# Glosario

> **Responsabilidad:** explicar cada término técnico usado en esta documentación.
> **Relacionado:** [stack](arquitectura/stack.md) · [índice](index.md)

| Término | Qué es | Papel en WorkGram | Más información |
| --- | --- | --- | --- |
| ADR | Registro de decisión de arquitectura | Documenta por qué se eligió cada tecnología | [decisiones](decisiones.md) |
| AES-GCM | Algoritmo de cifrado estándar | Cifrar diagramas compartidos (fase 2) | [aislamiento de diagramas](arquitectura/aislamiento-de-diagramas.md) |
| Adaptador | Pieza que traduce entre dos formatos | Importación, exportación y lienzo | [importación y exportación](arquitectura/importacion-exportacion.md) |
| API | Conjunto de funciones que un sistema ofrece a otros programas | Web Locks, IndexedDB, BroadcastChannel | — |
| BroadcastChannel | Canal de mensajes entre pestañas del mismo sitio | Refresca las pestañas de solo lectura | [aislamiento de diagramas](arquitectura/aislamiento-de-diagramas.md) |
| CDN | Red de servidores repartidos por el mundo que entregan archivos desde el más cercano | Cloudflare entrega la app | [despliegue](operacion/despliegue.md) |
| CI | Integración continua: comprobaciones automáticas en cada cambio | Protege la rama `main` | [integración continua](desarrollo/integracion-continua.md) |
| CRDT | Estructura de datos que fusiona ediciones simultáneas | No se usa en el MVP; opción futura | [decisiones](decisiones.md) |
| CSP | Content-Security-Policy: lista de orígenes permitidos | Solo se ejecuta código propio | [cabeceras y caché](operacion/cabeceras-y-cache.md) |
| Dexie | Librería que simplifica IndexedDB | Guardar y leer diagramas | [persistencia](arquitectura/persistencia.md) |
| DOM | Estructura de elementos HTML de una página | React Flow dibuja con el DOM | [lienzo](arquitectura/lienzo.md) |
| ELK (`elkjs`) | Algoritmos de acomodo automático de grafos | Botón "Auto-organizar" e importación de Mermaid | [auto-organizar](arquitectura/auto-organizar.md) |
| IndexedDB | Base de datos integrada en el navegador | Donde viven diagramas e imágenes | [persistencia](arquitectura/persistencia.md) |
| Local-first | Los datos viven primero en el dispositivo del usuario | Principio central del MVP | [ADR-001](decisiones.md#adr-001--spa-local-first-sin-backend) |
| MVP | Producto mínimo viable | Primera versión publicable en 12 semanas | [alcance](producto/alcance.md) |
| PixiJS | Motor de dibujo 2D por GPU (WebGL/WebGPU) | Lienzo futuro para diagramas grandes | [migración a PixiJS](arquitectura/migracion-pixijs.md) |
| PWA | Aplicación web instalable que funciona sin conexión | Evaluación en el sprint 5 | [stack](arquitectura/stack.md) |
| Radix UI | Componentes accesibles sin estilo | Base de shadcn/ui | [componentes](diseno/componentes.md) |
| React Flow (`@xyflow/react`) | Librería para editores de nodos y conexiones | Lienzo del MVP | [lienzo](arquitectura/lienzo.md) |
| shadcn/ui | Componentes con estilo, copiados dentro del proyecto | Botones, menús, diálogos | [componentes](diseno/componentes.md) |
| SPA | Aplicación que carga una vez y cambia de pantalla sin recargar | Toda la app funciona así | [visión general](arquitectura/vision-general.md) |
| Sitio estático | Sitio formado solo por archivos ya generados, sin código en servidor | Forma en que se publica WorkGram | [despliegue](operacion/despliegue.md) |
| SVG | Formato de imagen vectorial | Formato de exportación base | [importación y exportación](arquitectura/importacion-exportacion.md) |
| Tailwind CSS | Estilos mediante clases utilitarias | Aplica los tokens de diseño | [paleta](diseno/paleta.md) |
| Token de diseño | Variable con un valor de estilo (color, tamaño) | Único origen de colores y medidas | [paleta](diseno/paleta.md#tokens) |
| TypeScript | JavaScript con tipos | Lenguaje del proyecto | [stack](arquitectura/stack.md) |
| UUID | Identificador único universal | ID de diagramas, nodos y conexiones | [modelo de datos](arquitectura/modelo-de-datos.md) |
| Vite | Herramienta de desarrollo y compilación | Genera `dist/` | [stack](arquitectura/stack.md) |
| Web Locks API | Candados entre pestañas del mismo sitio | Un solo editor por diagrama | [aislamiento de diagramas](arquitectura/aislamiento-de-diagramas.md) |
| Web Worker | Hilo de trabajo en segundo plano | Tareas pesadas sin congelar la interfaz | [rendimiento](arquitectura/rendimiento.md) |
| Workers Static Assets | Servicio de Cloudflare para publicar archivos estáticos | Hosting de WorkGram | [despliegue](operacion/despliegue.md) |
| Wrangler | Herramienta de línea de comandos de Cloudflare | Publicar, previsualizar y revertir | [despliegue](operacion/despliegue.md) |
| Zod | Librería para definir y validar la forma de los datos | Valida todo `.workgram` | [modelo de datos](arquitectura/modelo-de-datos.md) |
| Zustand / zundo | Almacén de estado ligero / historial de cambios | Memoria del diagrama abierto y deshacer/rehacer | [estado](arquitectura/estado.md) |
