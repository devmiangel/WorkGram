import { createDoc, duplicateDoc, normalizeName, parseDoc, type WorkGramDoc } from '../../domain';
import type { DiagramMeta, WorkGramDB } from './db';

export class StorageError extends Error {}

export type LoadResult =
  | { status: 'ok'; doc: WorkGramDoc; revision: number }
  | { status: 'missing' }
  /** El registro no pasa la validación. Se conserva intacto para poder exportarlo. */
  | { status: 'corrupt'; raw: unknown; error: string };

export interface SaveResult {
  updatedAt: string;
  revision: number;
}

/** IDs de imagen que usa un registro, leídos sin asumir que es válido. */
function assetIdsOf(raw: unknown): string[] {
  const nodes = (raw as { nodes?: unknown } | null)?.nodes;
  if (!Array.isArray(nodes)) return [];
  return nodes.flatMap((node: unknown) => {
    const assetId = (node as { assetId?: unknown } | null)?.assetId;
    return typeof assetId === 'string' ? [assetId] : [];
  });
}

export function createDiagramRepository(db: WorkGramDB) {
  /**
   * Lee el diagrama guardado, lo transforma y lo vuelve a guardar en una sola transacción,
   * con `contents` y `diagrams` juntos y la revisión incrementada.
   */
  function update(id: string, change: (stored: WorkGramDoc) => WorkGramDoc): Promise<SaveResult> {
    return db.transaction('rw', db.diagrams, db.contents, async () => {
      const current = await db.contents.get(id);
      if (!current) throw new StorageError('El diagrama ya no existe.');

      const parsed = parseDoc(current.doc);
      if (!parsed.ok) throw new StorageError(`El diagrama guardado está dañado. ${parsed.error}`);

      const updatedAt = new Date().toISOString();
      const doc = { ...change(parsed.doc), id, updatedAt };
      const revision = current.revision + 1;
      const meta = await db.diagrams.get(id);

      await db.contents.put({ id, doc, revision });
      await db.diagrams.put({ ...meta, id, name: doc.name, updatedAt });
      return { updatedAt, revision };
    });
  }

  function insert(doc: WorkGramDoc): Promise<WorkGramDoc> {
    return db.transaction('rw', db.diagrams, db.contents, async () => {
      await db.contents.put({ id: doc.id, doc, revision: 1 });
      await db.diagrams.put({ id: doc.id, name: doc.name, updatedAt: doc.updatedAt });
      return doc;
    });
  }

  return {
    /** Diagramas de la galería, el más reciente primero. */
    list(): Promise<DiagramMeta[]> {
      return db.diagrams.orderBy('updatedAt').reverse().toArray();
    },

    create(name?: string): Promise<WorkGramDoc> {
      return insert(createDoc(name));
    },

    async load(id: string): Promise<LoadResult> {
      const content = await db.contents.get(id);
      if (!content) return { status: 'missing' };

      const parsed = parseDoc(content.doc);
      if (!parsed.ok) return { status: 'corrupt', raw: content.doc, error: parsed.error };
      return { status: 'ok', doc: parsed.doc, revision: content.revision };
    },

    /** Guarda el diagrama. Falla si fue eliminado o si el registro guardado está dañado. */
    save(doc: WorkGramDoc): Promise<SaveResult> {
      return update(doc.id, () => doc);
    },

    rename(id: string, name: string): Promise<SaveResult> {
      return update(id, (doc) => ({ ...doc, name: normalizeName(name) }));
    },

    async duplicate(id: string, name?: string): Promise<WorkGramDoc> {
      const loaded = await this.load(id);
      if (loaded.status === 'missing') throw new StorageError('El diagrama ya no existe.');
      if (loaded.status === 'corrupt') {
        throw new StorageError(`El diagrama guardado está dañado. ${loaded.error}`);
      }
      return insert(duplicateDoc(loaded.doc, name ?? `${loaded.doc.name} (copia)`));
    },

    /** Elimina el diagrama y las imágenes que ningún otro diagrama usa. */
    remove(id: string): Promise<void> {
      return db.transaction('rw', db.diagrams, db.contents, db.assets, async () => {
        const removed = await db.contents.get(id);
        await db.contents.delete(id);
        await db.diagrams.delete(id);
        if (!removed) return;

        const stillUsed = new Set<string>();
        await db.contents.each((other) => assetIdsOf(other.doc).forEach((a) => stillUsed.add(a)));
        const orphans = assetIdsOf(removed.doc).filter((assetId) => !stillUsed.has(assetId));
        await db.assets.bulkDelete(orphans);
      });
    },
  };
}

export type DiagramRepository = ReturnType<typeof createDiagramRepository>;
