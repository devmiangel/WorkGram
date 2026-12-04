# Tipografía

> **Responsabilidad:** definir fuentes, escala de tamaños, pesos e interlineado.
> **Relacionado:** [principios](principios.md) · [componentes](componentes.md) · [formas del diagrama](formas-del-diagrama.md) · [índice](../index.md)

## Fuentes

| Fuente | Uso | Pesos incluidos |
| --- | --- | --- |
| **Inter** | Toda la interfaz y el texto de los nodos | 400, 500, 600 |
| **JetBrains Mono** | Valores técnicos: coordenadas, tamaños, IDs, código Mermaid | 400 |

Ambas se sirven desde el propio sitio (`public/fonts/`, formato WOFF2) para no depender de terceros y cumplir la política de seguridad (ver [cabeceras y caché](../operacion/cabeceras-y-cache.md)). Se cargan con `font-display: swap`.

Pila de respaldo: `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`.

## Escala

| Token | Tamaño | Uso |
| --- | --- | --- |
| `--wg-text-xs` | 12 px | Etiquetas pequeñas, ayudas, atajos en menús |
| `--wg-text-sm` | 13 px | Controles, menús, inspector |
| `--wg-text-md` | 14 px | Texto por defecto y texto de los nodos |
| `--wg-text-lg` | 16 px | Títulos de paneles y diálogos |
| `--wg-text-xl` | 20 px | Título de la galería |
| `--wg-text-2xl` | 24 px | Pantallas vacías y bienvenida |

## Usos concretos

| Elemento | Tamaño / peso |
| --- | --- |
| Interfaz y texto de nodos | 13–14 px / 400 |
| Nombre del diagrama en la barra superior | 15 px / 500 |
| Títulos de paneles y diálogos | 16–20 px / 600 |
| Etiquetas y ayudas | 12 px / 400 |
| Valores técnicos | JetBrains Mono, 12–13 px / 400 |

## Interlineado

- Interfaz: 1,4.
- Texto dentro de los nodos: 1,3.

## Reglas

1. Solo tres pesos: 400, 500 y 600.
2. Mayúscula solo al inicio de frase; nunca texto completo en mayúsculas.
3. El texto de los nodos admite de 10 a 48 px (ver [modelo de datos](../arquitectura/modelo-de-datos.md)); 14 px es el predeterminado.
