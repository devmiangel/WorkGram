# WorkGram — Fuente de verdad

WorkGram es un editor web de diagramas de flujo con acabado profesional. Funciona sin registro, guarda todo en el navegador del usuario y permite importar y exportar en formatos estándar.

Esta carpeta es la **única fuente de verdad** del proyecto. Cada archivo describe una sola parte de la aplicación. Si algo no está aquí, no está decidido.

## Mapa de la documentación

### 1. Producto — qué construimos y por qué

| Archivo | Responsabilidad |
| --- | --- |
| [producto/vision.md](producto/vision.md) | Problema, propósito, público y propuesta de valor |
| [producto/alcance.md](producto/alcance.md) | Qué incluye y qué no incluye el MVP, y sus limitaciones aceptadas |
| [producto/objetivos-y-metricas.md](producto/objetivos-y-metricas.md) | Metas medibles de rendimiento, calidad y fiabilidad |

### 2. Arquitectura — cómo está construido

| Archivo | Responsabilidad |
| --- | --- |
| [arquitectura/vision-general.md](arquitectura/vision-general.md) | Capas, responsabilidades y reglas de dependencia |
| [arquitectura/stack.md](arquitectura/stack.md) | Tecnologías elegidas y el motivo de cada una |
| [arquitectura/modelo-de-datos.md](arquitectura/modelo-de-datos.md) | Esquema `.workgram` validado con Zod |
| [arquitectura/estado.md](arquitectura/estado.md) | Store por diagrama, historial y comandos |
| [arquitectura/lienzo.md](arquitectura/lienzo.md) | React Flow y la interfaz de renderizado intercambiable |
| [arquitectura/persistencia.md](arquitectura/persistencia.md) | IndexedDB con Dexie y autoguardado |
| [arquitectura/aislamiento-de-diagramas.md](arquitectura/aislamiento-de-diagramas.md) | Un editor por diagrama: Web Locks y BroadcastChannel |
| [arquitectura/importacion-exportacion.md](arquitectura/importacion-exportacion.md) | Adaptadores de formatos de entrada y salida |
| [arquitectura/auto-organizar.md](arquitectura/auto-organizar.md) | Acomodo automático con ELK en un Web Worker |
| [arquitectura/rendimiento.md](arquitectura/rendimiento.md) | Técnicas para cumplir las metas de rendimiento |
| [arquitectura/estructura-de-carpetas.md](arquitectura/estructura-de-carpetas.md) | Organización del código fuente |
| [arquitectura/migracion-pixijs.md](arquitectura/migracion-pixijs.md) | Cuándo y cómo pasar el lienzo a PixiJS |

### 3. Diseño — cómo se ve y se siente

| Archivo | Responsabilidad |
| --- | --- |
| [diseno/principios.md](diseno/principios.md) | Principios visuales que guían cada decisión |
| [diseno/paleta.md](diseno/paleta.md) | Colores de marca, estados y neutros (claro y oscuro) |
| [diseno/tipografia.md](diseno/tipografia.md) | Fuentes, escala y pesos |
| [diseno/espaciado-y-forma.md](diseno/espaciado-y-forma.md) | Espaciado, radios, bordes, elevación, iconos y movimiento |
| [diseno/disposicion-del-editor.md](diseno/disposicion-del-editor.md) | Zonas de la pantalla del editor y de la galería |
| [diseno/componentes.md](diseno/componentes.md) | Especificación de los componentes de interfaz |
| [diseno/formas-del-diagrama.md](diseno/formas-del-diagrama.md) | Estilo de nodos, conectores y paleta de formas |

### 4. Desarrollo — cómo trabajamos

| Archivo | Responsabilidad |
| --- | --- |
| [desarrollo/metodologia.md](desarrollo/metodologia.md) | Scrum ligero, roles y ceremonias |
| [desarrollo/hoja-de-ruta.md](desarrollo/hoja-de-ruta.md) | Sprints, entregables y criterios de salida |
| [desarrollo/flujo-git.md](desarrollo/flujo-git.md) | Ramas, commits y pull requests |
| [desarrollo/integracion-continua.md](desarrollo/integracion-continua.md) | Pasos automáticos que valida cada cambio |
| [desarrollo/pruebas.md](desarrollo/pruebas.md) | Estrategia y niveles de pruebas |
| [desarrollo/definicion-de-terminado.md](desarrollo/definicion-de-terminado.md) | Cuándo una historia está terminada |

### 5. Operación — cómo llega a los usuarios

| Archivo | Responsabilidad |
| --- | --- |
| [operacion/despliegue.md](operacion/despliegue.md) | Publicación en Cloudflare Workers (Static Assets), vistas previas y producción |
| [operacion/cabeceras-y-cache.md](operacion/cabeceras-y-cache.md) | Políticas de caché y cabeceras de seguridad |
| [operacion/monitoreo-y-recuperacion.md](operacion/monitoreo-y-recuperacion.md) | Analítica, rollback y respuesta a incidentes |

### 6. Referencia

| Archivo | Responsabilidad |
| --- | --- |
| [decisiones.md](decisiones.md) | Registro de decisiones de arquitectura (ADR) |
| [glosario.md](glosario.md) | Significado de cada término técnico |

## Orden de lectura recomendado

1. Para entender el producto: `producto/` completo.
2. Para empezar a programar: [arquitectura/vision-general.md](arquitectura/vision-general.md) → [arquitectura/modelo-de-datos.md](arquitectura/modelo-de-datos.md) → [arquitectura/estructura-de-carpetas.md](arquitectura/estructura-de-carpetas.md) → [desarrollo/flujo-git.md](desarrollo/flujo-git.md).
3. Para diseñar pantallas: `diseno/` completo.
4. Para publicar: [operacion/despliegue.md](operacion/despliegue.md).

## Datos clave (resumen)

Estas cifras se repiten en varios archivos. Si cambian, se cambian aquí y en cada archivo que las cita.

| Dato | Valor | Definido en |
| --- | --- | --- |
| Usuarios | Anónimos, sin registro | [producto/alcance.md](producto/alcance.md) |
| Almacenamiento | IndexedDB en el navegador | [arquitectura/persistencia.md](arquitectura/persistencia.md) |
| Rendimiento objetivo | ≥ 55 fps con 1.000 nodos | [producto/objetivos-y-metricas.md](producto/objetivos-y-metricas.md) |
| Peso inicial | < 350 KB de JavaScript comprimido | [producto/objetivos-y-metricas.md](producto/objetivos-y-metricas.md) |
| Umbral de migración a PixiJS | > 2.000 nodos reales o < 45 fps | [arquitectura/migracion-pixijs.md](arquitectura/migracion-pixijs.md) |
| Autoguardado | 500 ms tras la última edición | [arquitectura/persistencia.md](arquitectura/persistencia.md) |
| Hosting | Cloudflare Workers (Static Assets) | [operacion/despliegue.md](operacion/despliegue.md) |
| Duración del MVP | 12 semanas, sprints de 2 semanas | [desarrollo/hoja-de-ruta.md](desarrollo/hoja-de-ruta.md) |
| Color de marca | Índigo `#3B5BDB` | [diseno/paleta.md](diseno/paleta.md) |
| Fuentes | Inter y JetBrains Mono | [diseno/tipografia.md](diseno/tipografia.md) |

## Reglas para mantener esta documentación

1. **Una responsabilidad por archivo.** Si un tema no encaja en ningún archivo, se crea uno nuevo y se enlaza desde este índice.
2. **Sin duplicar definiciones.** Un dato se define en un solo archivo; los demás enlazan a él.
3. **Toda decisión importante se registra** en [decisiones.md](decisiones.md) antes de aplicarse.
4. **Cada cambio de código que contradiga un documento** actualiza ese documento en el mismo pull request.
5. **Enlaces relativos** entre archivos, para que funcionen en GitHub, VS Code y Obsidian.
