# Estado de la aplicación

> **Responsabilidad:** describir cómo se mantiene en memoria el diagrama abierto, su historial y los comandos.
> **Relacionado:** [modelo de datos](modelo-de-datos.md) · [lienzo](lienzo.md) · [persistencia](persistencia.md) · [índice](../index.md)

## Un store por diagrama

Cada diagrama abierto tiene **su propia instancia** del store, creada con un patrón fábrica. No existe un store global con "el diagrama actual". Así, nodos, selección e historial nunca se mezclan entre diagramas.

```ts
export const createDiagramStore = (initial: WorkGramDoc) =>
  createStore<DiagramState>()(
    temporal(
      (set, get) => ({
        doc: initial,
        selection: [] as string[],
        mode: 'edit' as 'edit' | 'readonly',
        apply: (command: Command) => set((s) => ({ doc: command.run(s.doc) })),
      }),
      { limit: 200, partialize: (s) => ({ doc: s.doc }) }
    )
  );
```

- El store se crea al entrar a `/d/:id` y se descarta al salir.
- `mode` lo controla el [aislamiento de diagramas](aislamiento-de-diagramas.md): en `readonly` todos los comandos de edición se desactivan.

## Qué guarda el store

| Dato | Va al historial | Se guarda en IndexedDB |
| --- | --- | --- |
| `doc` (el modelo `.workgram`) | Sí | Sí |
| `selection` | No | No |
| `mode` | No | No |
| Zoom y posición de la vista | No | Sí, dentro de `doc.viewport`, sin crear paso de historial |

## Historial (deshacer y rehacer)

- Se usa **zundo** sobre la parte `doc` del store.
- Límite de **200 pasos** por diagrama abierto.
- Un arrastre continuo cuenta como **un solo paso**: el historial se pausa al empezar a arrastrar y se reanuda al soltar.
- El historial vive solo en memoria; al recargar empieza vacío.

## Comandos

Toda modificación pasa por un comando con nombre. Los atajos, los menús y la barra de herramientas llaman al mismo comando, así una acción se comporta igual venga de donde venga.

| Comando | Atajo |
| --- | --- |
| `undo` / `redo` | Ctrl+Z / Ctrl+Y (Cmd en macOS) |
| `deleteSelection` | Supr / Retroceso |
| `duplicateSelection` | Ctrl+D |
| `copy` / `paste` | Ctrl+C / Ctrl+V |
| `selectAll` | Ctrl+A |
| `groupSelection` / `ungroup` | Ctrl+G / Ctrl+Shift+G |
| `alignSelection` (izq., centro, der., arriba, medio, abajo) | Menú y barra |
| `distributeSelection` (horizontal, vertical) | Menú y barra |
| `autoLayout` | Ctrl+Shift+L |
| `zoomToFit` | Shift+1 |
| `exportDialog` | Ctrl+E |

## Rendimiento del estado

Los componentes se suscriben con **selectores finos** (por ejemplo, solo el nodo con su ID). Mover un nodo solo vuelve a dibujar ese nodo. Ver [rendimiento](rendimiento.md).
