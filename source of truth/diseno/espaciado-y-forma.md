# Espaciado, forma y movimiento

> **Responsabilidad:** definir espaciado, radios, bordes, elevación, iconos y movimiento.
> **Relacionado:** [principios](principios.md) · [componentes](componentes.md) · [disposición del editor](disposicion-del-editor.md) · [índice](../index.md)

## Espaciado

Retícula base de **4 px**. Valores permitidos:

| Token | Valor | Uso típico |
| --- | --- | --- |
| `--wg-space-1` | 4 px | Separación entre icono y texto |
| `--wg-space-2` | 8 px | Padding de botones de icono, separación entre controles |
| `--wg-space-3` | 12 px | Padding interno de nodos y campos |
| `--wg-space-4` | 16 px | Padding de paneles |
| `--wg-space-6` | 24 px | Padding de diálogos, separación entre secciones |
| `--wg-space-8` | 32 px | Márgenes de la galería |

## Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `--wg-radius-sm` | 6 px | Botones, campos, chips |
| `--wg-radius-md` | 8 px | Tarjetas, nodos, menús |
| `--wg-radius-lg` | 12 px | Paneles flotantes y diálogos |

## Bordes

- Interfaz: 1 px, color `--wg-border`.
- Nodos y conectores: 1,5 px (ver [formas del diagrama](formas-del-diagrama.md)).
- Foco: anillo de 2 px en `--wg-primary` con 2 px de separación.

## Elevación

| Nivel | Sombra | Uso |
| --- | --- | --- |
| 0 | Ninguna | Paneles anclados (barra superior, inspector) |
| 1 | `0 1px 3px rgb(15 23 42 / 0.08)` | Paleta de formas flotante, controles de zoom, minimapa |
| 2 | `0 8px 24px rgb(15 23 42 / 0.12)` | Menús, desplegables, diálogos, notificaciones |

En tema oscuro la elevación se refuerza con un borde `--wg-border` además de la sombra.

## Iconos

- Librería: **Lucide**.
- 16 px en menús e inspector; 20 px en la paleta de formas y la barra superior.
- Trazo de 1,75 px.
- Color heredado del texto (`currentColor`).
- Todo botón que solo tiene icono lleva tooltip y etiqueta accesible.

## Movimiento

- Duración: 120 ms para hover y foco; 200 ms para abrir menús, paneles y diálogos.
- Curva: `ease-out`.
- Solo se animan `transform` y `opacity` (ver [rendimiento](../arquitectura/rendimiento.md)).
- Con `prefers-reduced-motion: reduce`, todas las transiciones se desactivan.
