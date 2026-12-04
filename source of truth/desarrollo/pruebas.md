# Estrategia de pruebas

> **Responsabilidad:** definir qué se prueba, con qué herramienta y con qué exigencia.
> **Relacionado:** [integración continua](integracion-continua.md) · [objetivos y métricas](../producto/objetivos-y-metricas.md) · [definición de terminado](definicion-de-terminado.md) · [índice](../index.md)

## Niveles

| Nivel | Herramienta | Qué cubre | Exigencia |
| --- | --- | --- | --- |
| Unitarias | Vitest | Esquemas Zod, reglas del dominio, migraciones de formato, adaptadores de importación y exportación, comandos | 90 % de cobertura en `domain/` y `services/io/` |
| Componentes | Testing Library | Inspector, galería, diálogos, atajos, banda de solo lectura | Cada componente propio tiene al menos una prueba de comportamiento |
| Extremo a extremo | Playwright | Flujos completos (ver abajo) | Todos en verde antes de integrar |
| Visuales | Capturas de Playwright | Componentes clave y archivos exportados | Ningún cambio de imagen sin aprobación |
| Rendimiento | Script con el diagrama de 1.000 nodos + Chrome DevTools | fps al mover y hacer zoom, tiempo de carga | Metas de [objetivos y métricas](../producto/objetivos-y-metricas.md) |
| Accesibilidad | axe (`@axe-core/playwright`) + revisión manual con teclado | Galería, editor y diálogos | Sin infracciones de nivel AA |

## Flujos de extremo a extremo obligatorios

1. Crear un diagrama, agregar nodos y conexiones, recargar y comprobar que todo sigue ahí.
2. Deshacer y rehacer una secuencia de 10 acciones.
3. Insertar una imagen, recargar y comprobar que se muestra.
4. Abrir el mismo diagrama en dos pestañas: la segunda queda en solo lectura; "Editar aquí" transfiere el control.
5. Importar un `.workgram`, un `.drawio` simple y un Mermaid; verificar contenido y avisos.
6. Exportar PNG, SVG, PDF y `.workgram`; reimportar el `.workgram` y comparar con el original.
7. Exportar todo como `.zip` y restaurarlo en un navegador limpio.
8. Navegar directamente a `/d/<id>` y recargar: la ruta funciona (ver [despliegue](../operacion/despliegue.md)).

## Datos de prueba

`tests/fixtures/` contiene:
- Un diagrama pequeño con todos los tipos de nodo.
- Un diagrama de 1.000 nodos para rendimiento.
- Archivos `.drawio` y Mermaid de ejemplo, incluidos casos no soportados.
- Un `.workgram` de versión antigua cuando exista, para probar migraciones.

## Navegadores

Playwright ejecuta los flujos en Chromium, Firefox y WebKit, que cubren Chrome, Edge, Firefox y Safari (ver [alcance](../producto/alcance.md)).
