# Aislamiento de diagramas

> **Responsabilidad:** garantizar que los diagramas no choquen entre sí y que un diagrama solo se edite desde una pestaña a la vez.
> **Relacionado:** [estado](estado.md) · [persistencia](persistencia.md) · [componentes](../diseno/componentes.md) · [índice](../index.md)

## Principio

Cada diagrama es un documento independiente con su propio UUID, su propia ruta (`/d/:id`), su propio store y sus propios registros en IndexedDB. El modelo de uso se inspira en Excalidraw: sin cuentas y con cada diagrama aislado.

## Casos

| Situación | Comportamiento |
| --- | --- |
| Diagramas distintos en pestañas distintas | Se editan en paralelo sin conflicto: cada uno escribe en su propio registro |
| El mismo diagrama en dos pestañas | La primera edita; la segunda se abre en **solo lectura** con un aviso y el botón "Editar aquí" |
| La pestaña editora se cierra | El candado se libera y una pestaña de solo lectura puede tomarlo |
| Se pulsa "Editar aquí" | La pestaña editora guarda, pasa a solo lectura y cede el candado |

## Candado de edición: Web Locks API

```ts
export function acquireEditLock(id: string, onMode: (m: 'edit' | 'readonly') => void) {
  return navigator.locks.request(`diagram:${id}`, { ifAvailable: true }, async (lock) => {
    if (!lock) {
      onMode('readonly');           // otra pestaña ya lo está editando
      return;
    }
    onMode('edit');
    await untilReleased(id);        // se mantiene mientras la pestaña viva o hasta ceder el control
  });
}
```

- Nombre del candado: `diagram:<uuid>`.
- Sin candado, el store queda en `mode: 'readonly'` y la [persistencia](persistencia.md) no escribe.
- "Editar aquí" envía un mensaje `release-request` por BroadcastChannel; la pestaña editora guarda, libera el candado y la otra lo adquiere.

## Sincronización: BroadcastChannel

Canal único: `workgram`. Mensajes:

| Mensaje | Lo envía | Efecto |
| --- | --- | --- |
| `{ type: 'saved', id, revision }` | Pestaña editora tras guardar | Las pestañas de solo lectura de ese diagrama recargan el contenido |
| `{ type: 'release-request', id }` | Pestaña de solo lectura al pulsar "Editar aquí" | La editora guarda y cede el candado |
| `{ type: 'gallery-changed' }` | Cualquier pestaña al crear, renombrar o eliminar | Las galerías abiertas se actualizan |

## Interfaz

El aviso de solo lectura es una banda superior con fondo `primary-subtle`, el texto "Este diagrama está abierto en otra pestaña" y el botón "Editar aquí". Ver [componentes](../diseno/componentes.md).

## Fase 2: compartir sin editar el original

Un diagrama compartido se cifra en el navegador (AES-GCM) y la clave viaja en el fragmento del enlace (`#clave`), que nunca llega al servidor. Quien abre el enlace recibe una **copia nueva con IDs nuevos**: puede editarla, pero el original no cambia. Fuera del MVP (ver [alcance](../producto/alcance.md)).
