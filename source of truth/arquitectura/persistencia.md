# Persistencia

> **Responsabilidad:** definir cómo y dónde se guardan los diagramas e imágenes en el navegador.
> **Relacionado:** [modelo de datos](modelo-de-datos.md) · [aislamiento de diagramas](aislamiento-de-diagramas.md) · [alcance](../producto/alcance.md) · [índice](../index.md)

Los diagramas se guardan en **IndexedDB**, la base de datos del navegador, usando la librería **Dexie**. No hay servidor: los datos nunca salen del equipo del usuario.

## Tablas

```ts
export class WorkGramDB extends Dexie {
  diagrams!: Table<DiagramMeta, string>;
  contents!: Table<DiagramContent, string>;
  assets!: Table<Asset, string>;

  constructor() {
    super('workgram');
    this.version(1).stores({
      diagrams: 'id, updatedAt',
      contents: 'id',
      assets: 'id',
    });
  }
}
```

| Tabla | Clave | Contenido | Uso |
| --- | --- | --- | --- |
| `diagrams` | `id` (UUID) | Nombre, `updatedAt`, miniatura (WebP) | Listar la galería sin cargar diagramas completos |
| `contents` | `id` (UUID) | Modelo `WorkGramDoc` completo + número de revisión | Abrir y guardar el diagrama |
| `assets` | Hash SHA-256 del archivo | Imagen como `Blob` y su tipo MIME | Imágenes de los nodos, sin duplicados |

## Autoguardado

1. Cada cambio del `doc` en el [store](estado.md) reinicia un temporizador de **500 ms**.
2. Al vencer, se escriben `contents` y `diagrams` en una sola transacción, incrementando `revision`.
3. Solo se guarda el diagrama abierto, y solo si la pestaña tiene el candado de edición (ver [aislamiento de diagramas](aislamiento-de-diagramas.md)).
4. Al cerrar o cambiar de pestaña (`visibilitychange` / `pagehide`) se fuerza el guardado pendiente.
5. La miniatura de la galería se regenera como máximo una vez cada 10 s mientras se edita.

## Imágenes

1. Al insertar una imagen (máx. 5 MB de origen), se comprime en el navegador a **WebP** con un lado máximo de 2.048 px. Los SVG se guardan tal cual.
2. Se calcula su hash SHA-256; si ya existe en `assets`, se reutiliza.
3. El nodo guarda solo el `assetId` (ver [modelo de datos](modelo-de-datos.md)).
4. Al eliminar un diagrama, se borran los `assets` que ningún otro diagrama usa.

## Validación al leer

Todo registro leído de `contents` se valida con el esquema Zod. Si un registro está dañado, se muestra un aviso y se ofrece exportar el contenido crudo, sin borrarlo.

## Protección contra pérdida de datos

| Medida | Cuándo |
| --- | --- |
| `navigator.storage.persist()` | En el primer uso, para que el navegador no borre los datos por su cuenta |
| Aviso en la galería: "Tus diagramas se guardan en este navegador" | Siempre visible, discreto |
| Recordatorio de copia de seguridad | Si hay diagramas y no se ha exportado nada en 14 días |
| Exportar todo como `.zip` | Desde la galería, en cualquier momento (ver [importación y exportación](importacion-exportacion.md)) |
