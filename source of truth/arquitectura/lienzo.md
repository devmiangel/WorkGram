# Lienzo

> **Responsabilidad:** describir cómo se dibuja el diagrama y la interfaz que permite cambiar el motor de dibujo.
> **Relacionado:** [estado](estado.md) · [migración a PixiJS](migracion-pixijs.md) · [formas del diagrama](../diseno/formas-del-diagrama.md) · [índice](../index.md)

## Motor actual: React Flow

El MVP usa **React Flow** (`@xyflow/react`). Cada forma es un componente de React personalizado; React Flow aporta zoom, desplazamiento, selección, conexiones, minimapa y cuadrícula.

Configuración base:

| Opción | Valor | Motivo |
| --- | --- | --- |
| `onlyRenderVisibleElements` | `true` | No dibuja lo que está fuera de pantalla |
| `snapToGrid` / `snapGrid` | `true` / `[20, 20]` | Alinea con la cuadrícula de 20 px del lienzo |
| `minZoom` / `maxZoom` | `0.1` / `4` | Rango útil para diagramas grandes y detalle |
| `defaultEdgeOptions` | conector ortogonal con punta cerrada | Estilo de [formas del diagrama](../diseno/formas-del-diagrama.md) |
| `deleteKeyCode` | `null` | El borrado lo maneja el comando `deleteSelection` (ver [estado](estado.md)) |

## Interfaz de renderizado

El resto de la aplicación no conoce React Flow. Se comunica con el lienzo a través de esta interfaz, ubicada en `src/render/`:

```ts
export interface CanvasRenderer {
  /** Dibuja el modelo; se llama cuando cambia el doc del store. */
  render(doc: WorkGramDoc, selection: string[]): void;

  /** El lienzo informa acciones del usuario como comandos. */
  onCommand(handler: (command: Command) => void): void;

  /** Vista actual, para guardar en doc.viewport. */
  getViewport(): { x: number; y: number; zoom: number };
  setViewport(v: { x: number; y: number; zoom: number }): void;

  /** Modo de solo lectura (ver aislamiento de diagramas). */
  setReadonly(readonly: boolean): void;

  /** Para miniaturas de la galería. */
  captureThumbnail(): Promise<Blob>;
}
```

`src/render/reactflow/` implementa esta interfaz con dos funciones de traducción:

- `toReactFlow(doc)`: convierte el modelo en nodos y aristas de React Flow.
- `fromReactFlowChange(change)`: convierte un cambio de React Flow en un comando del dominio.

## Reglas

1. Ningún archivo fuera de `src/render/reactflow/` importa `@xyflow/react`.
2. Los tipos de React Flow nunca llegan al store, a la persistencia ni a la exportación.
3. La exportación no usa el lienzo: genera sus archivos desde el modelo (ver [importación y exportación](importacion-exportacion.md)).

Cumplir estas reglas es lo que permite la [migración a PixiJS](migracion-pixijs.md) cambiando solo esta carpeta.
