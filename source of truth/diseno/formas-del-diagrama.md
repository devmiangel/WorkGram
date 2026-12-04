# Formas del diagrama

> **Responsabilidad:** definir el aspecto de los nodos, conectores y la paleta de colores del contenido del diagrama.
> **Relacionado:** [modelo de datos](../arquitectura/modelo-de-datos.md) · [lienzo](../arquitectura/lienzo.md) · [paleta](paleta.md) · [índice](../index.md)

## Tipos de nodo

Corresponden al `NodeType` del [modelo de datos](../arquitectura/modelo-de-datos.md).

| Tipo | Forma | Tamaño inicial | Color predeterminado |
| --- | --- | --- | --- |
| `terminal` (inicio / fin) | Rectángulo con extremos redondeados (píldora) | 160 × 56 px | `blue` |
| `process` (proceso) | Rectángulo, radio 8 px | 160 × 72 px | `neutral` |
| `decision` (decisión) | Rombo | 160 × 100 px | `amber` |
| `io` (entrada / salida) | Paralelogramo | 160 × 72 px | `green` |
| `document` (documento) | Rectángulo con borde inferior ondulado | 160 × 80 px | `violet` |
| `subprocess` (subproceso) | Rectángulo con doble línea vertical a los lados | 160 × 72 px | `indigo` |
| `note` (nota) | Rectángulo con esquina doblada | 160 × 96 px | `orange` |
| `image` (imagen) | La imagen, con radio 8 px y borde opcional | Tamaño de la imagen, máx. 320 px de lado | Sin relleno |

## Paleta de colores de formas

Cada color tiene relleno claro y borde y texto fuertes. El selector del inspector muestra los 8 (ver [componentes](componentes.md)).

| Clave (`ColorKey`) | Nombre | Relleno (claro) | Borde y texto (claro) | Relleno (oscuro) | Borde y texto (oscuro) |
| --- | --- | --- | --- | --- | --- |
| `blue` | Azul | `#E7F5FF` | `#1C7ED6` | `#0B2A44` | `#74C0FC` |
| `neutral` | Neutro | `#FFFFFF` | `#334155` | `#111827` | `#CBD5E1` |
| `amber` | Ámbar | `#FFF9DB` | `#E67700` | `#3B2A05` | `#FFD43B` |
| `green` | Verde | `#E6FCF5` | `#099268` | `#0A2E24` | `#63E6BE` |
| `violet` | Violeta | `#F3F0FF` | `#6741D9` | `#241B47` | `#B197FC` |
| `indigo` | Índigo | `#EDF2FF` | `#3B5BDB` | `#1E2A4F` | `#91A7FF` |
| `orange` | Naranja | `#FFF4E6` | `#D9480F` | `#3D1F0A` | `#FFA94D` |
| `red` | Rojo (alerta) | `#FFF5F5` | `#C92A2A` | `#3D1414` | `#FF8787` |

Los colores de las formas se definen como tokens `--wg-shape-<clave>-fill` y `--wg-shape-<clave>-stroke` en `src/ui/tokens.css`. El exportador SVG lee los mismos tokens, por eso lo exportado coincide con el lienzo (ver [importación y exportación](../arquitectura/importacion-exportacion.md)).

## Estilo de nodos

| Propiedad | Valor |
| --- | --- |
| Borde | 1,5 px, color de borde de su `ColorKey` |
| Texto | Inter 14 px / 400, centrado, interlineado 1,3, color de borde de su `ColorKey` |
| Padding interno | 12 px |
| Puntos de conexión | 4 (arriba, derecha, abajo, izquierda), círculos de 8 px visibles al pasar el puntero |

## Estados de un nodo

| Estado | Apariencia |
| --- | --- |
| Normal | Como arriba |
| Hover | Puntos de conexión visibles |
| Seleccionado | Contorno `--wg-primary` de 2 px + 8 tiradores cuadrados de 8 px |
| Editando texto | Cursor de texto; el resto del diagrama no responde hasta salir con Escape o clic fuera |
| Solo lectura | Sin tiradores ni puntos de conexión |

## Conectores

| Propiedad | Valor |
| --- | --- |
| Trazo | 1,5 px, color `--wg-text-secondary` |
| Enrutado | Ortogonal por defecto; recto y curvo disponibles (`routing` del modelo) |
| Punta | Flecha cerrada al final |
| Etiqueta | Inter 12 px sobre fondo `--wg-bg-canvas`, centrada en el tramo medio |
| Seleccionado | Color `--wg-primary`, 2 px, puntos de control visibles |

## Lienzo

- Fondo `--wg-bg-canvas` con cuadrícula de puntos `--wg-grid-dot` cada 20 px.
- Los nodos se ajustan a esa cuadrícula al moverlos (ver [lienzo](../arquitectura/lienzo.md)).
