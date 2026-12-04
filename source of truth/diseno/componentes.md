# Componentes de interfaz

> **Responsabilidad:** especificar el aspecto y comportamiento de cada componente de la interfaz.
> **Relacionado:** [paleta](paleta.md) · [tipografía](tipografia.md) · [espaciado y forma](espaciado-y-forma.md) · [formas del diagrama](formas-del-diagrama.md) · [índice](../index.md)

Base: **shadcn/ui** sobre **Radix UI**, estilizado con Tailwind CSS y los tokens `--wg-*`. Los componentes viven en `src/ui/components/` y se documentan en Ladle.

## Botones

| Variante | Fondo | Texto | Borde | Uso |
| --- | --- | --- | --- | --- |
| Primario | `--wg-primary` | `--wg-on-primary` | — | Una acción principal por vista |
| Secundario | `--wg-bg-surface` | `--wg-text-primary` | `--wg-border` | Acciones habituales |
| Fantasma | Transparente (`--wg-bg-muted` en hover) | `--wg-text-primary` | — | Barras de herramientas |
| De icono | Transparente (`--wg-bg-muted` en hover) | `currentColor` | — | 32 × 32 px, tooltip obligatorio |
| Destructivo | `--wg-danger` | Blanco | — | Confirmar eliminación |

Todos: 32 px de alto, radio 6 px, texto 13 px / 500, foco con anillo `--wg-primary` de 2 px.

## Entradas

| Componente | Especificación |
| --- | --- |
| Campo de texto | 32 px de alto, borde `--wg-border`, radio 6 px, foco con anillo `--wg-primary` |
| Campo numérico | Igual al de texto, con JetBrains Mono; flechas para ±1 y Shift + flecha para ±10 |
| Selector de color | Muestra los 8 colores de [formas del diagrama](formas-del-diagrama.md) como círculos de 20 px |
| Interruptor | 32 × 18 px, `--wg-primary` cuando está activo |

## Superposiciones

| Componente | Especificación |
| --- | --- |
| Menú y desplegable | Elevación 2, radio 8 px, ítems de 32 px con atajo alineado a la derecha en 12 px |
| Menú contextual | Igual al menú; se abre con clic derecho sobre el lienzo, un nodo o un conector |
| Diálogo | Máx. 480 px de ancho, radio 12 px, padding 24 px, título 16 px / 600, acciones abajo a la derecha |
| Tooltip | Fondo `--wg-text-primary`, texto `--wg-bg-surface` en 12 px, aparece a los 500 ms |
| Notificación (toast) | Abajo al centro, 4 s, icono con color semántico (`success`, `warning`, `danger`) |

## Componentes propios de WorkGram

| Componente | Especificación |
| --- | --- |
| Tarjeta de diagrama | Miniatura 16:10, nombre en 14 px / 500, fecha relativa en 12 px, menú de acciones (renombrar, duplicar, exportar, eliminar) |
| Banda de solo lectura | 40 px, fondo `--wg-primary-subtle`, texto "Este diagrama está abierto en otra pestaña" y botón secundario "Editar aquí" |
| Diálogo de exportación | Formato (PNG, SVG, PDF, `.workgram`, Mermaid), escala para PNG, fondo transparente o blanco, tamaño de página para PDF |
| Diálogo de importación | Zona para arrastrar archivos, formatos aceptados y lista de avisos tras importar |
| Guías de alineación | Línea de 1 px en `--wg-primary` al 60 % de opacidad |

## Accesibilidad

1. Todo control es alcanzable con Tab y tiene foco visible.
2. Los diálogos atrapan el foco y se cierran con Escape (lo resuelve Radix).
3. Todo botón de icono tiene `aria-label`.
4. Las notificaciones se anuncian con `role="status"`.
5. Contraste AA en ambos temas (ver [paleta](paleta.md)).
