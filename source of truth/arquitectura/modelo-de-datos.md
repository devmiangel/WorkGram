# Modelo de datos `.workgram`

> **Responsabilidad:** definir el esquema del diagrama, que es la única fuente de verdad de la aplicación.
> **Relacionado:** [estado](estado.md) · [persistencia](persistencia.md) · [importación y exportación](importacion-exportacion.md) · [formas del diagrama](../diseno/formas-del-diagrama.md) · [índice](../index.md)

## Principios

- El modelo vive en `src/domain/` y **no depende de React, React Flow ni del navegador**.
- Todo dato que entra (archivo importado, registro leído de IndexedDB) se valida con Zod antes de usarse.
- Cada versión del formato tiene un número (`schemaVersion`) y una función de migración desde la anterior.

## Esquema (versión 1)

```ts
import { z } from 'zod';

export const NodeType = z.enum([
  'terminal',   // inicio / fin
  'process',    // proceso
  'decision',   // decisión
  'io',         // entrada / salida
  'document',   // documento
  'subprocess', // subproceso
  'note',       // nota
  'image',      // imagen
]);

export const ColorKey = z.enum([
  'blue', 'neutral', 'amber', 'green', 'violet', 'indigo', 'orange', 'red',
]);

export const Style = z.object({
  color: ColorKey,                                  // ver diseno/formas-del-diagrama.md
  fontSize: z.number().min(10).max(48).default(14),
  bold: z.boolean().default(false),
  align: z.enum(['left', 'center', 'right']).default('center'),
});

export const Node = z.object({
  id: z.string().uuid(),
  type: NodeType,
  position: z.object({ x: z.number(), y: z.number() }),
  size: z.object({ w: z.number().positive(), h: z.number().positive() }),
  text: z.string().max(500),
  style: Style,
  assetId: z.string().optional(),   // obligatorio cuando type === 'image'
  groupId: z.string().uuid().optional(),
});

export const Edge = z.object({
  id: z.string().uuid(),
  source: z.string().uuid(),
  target: z.string().uuid(),
  sourceHandle: z.enum(['top', 'right', 'bottom', 'left']).optional(),
  targetHandle: z.enum(['top', 'right', 'bottom', 'left']).optional(),
  label: z.string().max(120).optional(),
  routing: z.enum(['orthogonal', 'straight', 'curved']).default('orthogonal'),
});

export const WorkGramDoc = z.object({
  schemaVersion: z.literal(1),
  id: z.string().uuid(),
  name: z.string().min(1).max(120),
  nodes: z.array(Node),
  edges: z.array(Edge),
  viewport: z.object({ x: z.number(), y: z.number(), zoom: z.number().positive() }),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type WorkGramDoc = z.infer<typeof WorkGramDoc>;
```

## Reglas del dominio

1. Toda conexión apunta a nodos que existen en el mismo diagrama.
2. Un nodo de tipo `image` tiene `assetId`; los demás tipos no.
3. Los IDs se generan con `crypto.randomUUID()` y nunca se reutilizan.
4. Al importar, todos los IDs se regeneran: un diagrama importado nunca comparte IDs con otro existente.
5. `updatedAt` cambia en cada guardado; `createdAt` nunca cambia.

## Imágenes

Dentro de la aplicación, las imágenes no viven en el modelo: el nodo guarda un `assetId` que apunta a la tabla `assets` de IndexedDB (ver [persistencia](persistencia.md)). Así el modelo es liviano y una imagen repetida se guarda una sola vez.

## Archivo `.workgram` (exportado)

Al exportar, el diagrama y sus imágenes viajan juntos en un solo JSON:

```ts
export const WorkGramFile = z.object({
  format: z.literal('workgram'),
  doc: WorkGramDoc,
  assets: z.record(
    z.string(),                                  // assetId
    z.object({ mime: z.string(), data: z.string() }) // data en base64
  ),
});
```

## Evolución del formato

Cuando el esquema cambie, se crea `schemaVersion: 2` y una función `migrateV1toV2`. La importación aplica las migraciones en cadena hasta la versión actual. Cada cambio de formato se registra en [decisiones](../decisiones.md).
