# Auto-organizar

> **Responsabilidad:** describir el acomodo automático de diagramas con ELK.
> **Relacionado:** [importación y exportación](importacion-exportacion.md) · [estado](estado.md) · [rendimiento](rendimiento.md) · [índice](../index.md)

## Qué hace

Calcula posiciones para los nodos de modo que el diagrama quede ordenado: niveles claros, pocos cruces de flechas y espaciado uniforme. Usa **elkjs** (Eclipse Layout Kernel) con el algoritmo `layered`, adecuado para diagramas de flujo.

## Cuándo se usa

| Caso | Disparador |
| --- | --- |
| El usuario pide ordenar | Comando `autoLayout` (Ctrl+Shift+L) o botón "Auto-organizar" |
| Importación sin posiciones | Mermaid, cuando `needsLayout` es `true` (ver [importación y exportación](importacion-exportacion.md)) |

## Opciones para el usuario

| Opción | Valores | Predeterminado |
| --- | --- | --- |
| Dirección | Arriba → abajo, izquierda → derecha | Arriba → abajo |
| Espacio entre nodos | Compacto (40 px), normal (60 px), amplio (80 px) | Normal |
| Alcance | Todo el diagrama o solo la selección | Todo el diagrama |

## Cómo funciona

1. Se construye el grafo ELK desde el modelo (IDs, tamaños y conexiones).
2. Se envía a un **Web Worker** dedicado (`src/workers/layout.worker.ts`) para no congelar la interfaz.
3. El worker devuelve las posiciones nuevas.
4. Se aplican como **un solo comando**, por lo que se deshace con un solo Ctrl+Z (ver [estado](estado.md)).
5. Las posiciones se alinean a la cuadrícula de 20 px.

ELK se carga solo la primera vez que se usa, para no aumentar el peso inicial (ver [rendimiento](rendimiento.md)).
