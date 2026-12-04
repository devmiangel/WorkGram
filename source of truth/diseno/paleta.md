# Paleta de colores

> **Responsabilidad:** definir los colores de la interfaz (marca, estados y neutros) para los temas claro y oscuro.
> **Relacionado:** [principios](principios.md) · [formas del diagrama](formas-del-diagrama.md) · [componentes](componentes.md) · [índice](../index.md)

Los colores del contenido del diagrama (formas) están en [formas del diagrama](formas-del-diagrama.md). Este archivo cubre solo la interfaz.

## Marca y estados

| Token | Uso | Claro | Oscuro |
| --- | --- | --- | --- |
| `--wg-primary` | Botón principal, selección, enlaces, foco | `#3B5BDB` | `#748FFC` |
| `--wg-primary-hover` | Hover del primario | `#364FC7` | `#91A7FF` |
| `--wg-primary-subtle` | Fondos de selección, chips activos, banda de solo lectura | `#EDF2FF` | `#1E2A4F` |
| `--wg-on-primary` | Texto sobre `--wg-primary` | `#FFFFFF` | `#0B1220` |
| `--wg-success` | Guardado, importación correcta | `#0CA678` | `#38D9A9` |
| `--wg-warning` | Avisos (importación parcial) | `#F08C00` | `#FFC078` |
| `--wg-danger` | Eliminar, errores | `#E03131` | `#FF8787` |

## Neutros

| Token | Uso | Claro | Oscuro |
| --- | --- | --- | --- |
| `--wg-bg-canvas` | Fondo del lienzo | `#F8FAFC` | `#0B1220` |
| `--wg-bg-surface` | Paneles, barras, tarjetas, diálogos | `#FFFFFF` | `#111827` |
| `--wg-bg-muted` | Hover de filas, campos | `#F1F5F9` | `#1F2937` |
| `--wg-border` | Bordes y divisores | `#E2E8F0` | `#273244` |
| `--wg-grid-dot` | Puntos de la cuadrícula del lienzo | `#CBD5E1` | `#273244` |
| `--wg-text-primary` | Texto principal | `#0F172A` | `#E5E7EB` |
| `--wg-text-secondary` | Texto de apoyo, etiquetas, conectores | `#64748B` | `#94A3B8` |

## Tokens

Todos los valores viven en `src/ui/tokens.css`:

```css
:root {
  --wg-primary: #3B5BDB;
  --wg-bg-canvas: #F8FAFC;
  /* … resto de tokens del tema claro */
}

[data-theme='dark'] {
  --wg-primary: #748FFC;
  --wg-bg-canvas: #0B1220;
  /* … resto de tokens del tema oscuro */
}
```

Tailwind lee estos tokens (`bg-(--wg-bg-surface)` o alias en el bloque `@theme` de `src/ui/styles.css`). Ningún componente usa colores escritos a mano.

## Tema

- El tema inicial sigue la preferencia del sistema (`prefers-color-scheme`).
- El usuario puede fijar claro, oscuro o sistema desde el menú; la elección se guarda en `localStorage`.

## Reglas de uso

1. Un solo botón primario por vista.
2. Rojo (`--wg-danger`) solo para acciones destructivas y errores.
3. Todo texto cumple contraste AA sobre su fondo en ambos temas.
4. Nunca transmitir información solo con color: acompañar con icono o texto.
