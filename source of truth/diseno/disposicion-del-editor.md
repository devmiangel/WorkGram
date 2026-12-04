# Disposición de pantallas

> **Responsabilidad:** definir las zonas de la pantalla del editor y de la galería.
> **Relacionado:** [componentes](componentes.md) · [espaciado y forma](espaciado-y-forma.md) · [visión general](../arquitectura/vision-general.md#rutas-de-la-aplicación) · [índice](../index.md)

## Editor (`/d/:id`)

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Logo · Nombre del diagrama  ↶ ↷            Importar  Exportar  Tema  │ 48 px
├────┬────────────────────────────────────────────────────┬────────────┤
│    │                                                    │            │
│ P  │                                                    │ Inspector  │
│ a  │               Lienzo con cuadrícula                │  280 px    │
│ l  │                 de puntos (20 px)                  │ (plegable) │
│ e  │                                                    │            │
│ t  │                                         ┌────────┐ │            │
│ a  │                                         │Minimapa│ │            │
│    │                                         │ + zoom │ │            │
└────┴─────────────────────────────────────────┴────────┴─┴────────────┘
 48 px                                          200 × 140 px
```

| Zona | Ubicación | Tamaño | Contenido |
| --- | --- | --- | --- |
| Barra superior | Arriba, fija | 48 px de alto | Logo, nombre editable, deshacer/rehacer, importar, exportar, selector de tema |
| Paleta de formas | Flotante a la izquierda, vertical | 48 px de ancho | Selección, las 8 formas, conector, texto libre, auto-organizar |
| Lienzo | Centro, ocupa todo | Flexible | Diagrama sobre cuadrícula de puntos de 20 px |
| Panel inspector | Derecha, plegable | 280 px de ancho | Texto, color, tamaño, borde, imagen, alineación de la selección |
| Zoom y minimapa | Abajo a la derecha, flotante | 200 × 140 px | Minimapa, porcentaje de zoom, ajustar a pantalla |
| Banda de solo lectura | Debajo de la barra superior, solo si aplica | 40 px de alto | Aviso y botón "Editar aquí" (ver [aislamiento de diagramas](../arquitectura/aislamiento-de-diagramas.md)) |

Sin selección, el inspector muestra las propiedades del diagrama: nombre, fondo del lienzo y cuadrícula visible u oculta.

## Galería (`/`)

| Zona | Contenido |
| --- | --- |
| Encabezado | Logo, título "Mis diagramas", botones "Nuevo diagrama" (primario) e "Importar" |
| Aviso de almacenamiento | "Tus diagramas se guardan en este navegador" + enlace "Exportar todo (.zip)" |
| Cuadrícula de tarjetas | Tarjetas de diagrama ordenadas por última edición, la más reciente primero |
| Estado vacío | Ilustración simple, texto de bienvenida y botón "Crear mi primer diagrama" |

Columnas de la cuadrícula: 4 en pantallas ≥ 1.280 px, 3 en ≥ 960 px, 2 por debajo.

## Ancho mínimo

El editor está diseñado para pantallas de 1.024 px o más (ver [alcance](../producto/alcance.md)). Por debajo, se muestra un aviso recomendando un equipo de escritorio; la galería sigue siendo usable.
