import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createDoc } from '../../domain';
import { testDoc, testNode } from '../../domain/test-doc';
import { WorkGramDB } from './db';
import { createDiagramRepository, StorageError } from './diagram-repository';

let db: WorkGramDB;
let repo: ReturnType<typeof createDiagramRepository>;

beforeEach(() => {
  db = new WorkGramDB(`prueba-${crypto.randomUUID()}`);
  repo = createDiagramRepository(db);
});

afterEach(async () => {
  await db.delete();
});

/** Guarda en bruto, saltándose la validación, para simular registros dañados. */
async function putRaw(id: string, doc: unknown) {
  await db.contents.put({ id, doc, revision: 1 });
  await db.diagrams.put({ id, name: 'Dañado', updatedAt: new Date().toISOString() });
}

describe('create y load', () => {
  it('crea un diagrama que se puede abrir de nuevo', async () => {
    const created = await repo.create('Mi flujo');

    expect(await repo.load(created.id)).toEqual({ status: 'ok', doc: created, revision: 1 });
    expect(await repo.list()).toEqual([
      { id: created.id, name: 'Mi flujo', updatedAt: created.updatedAt },
    ]);
  });

  it('avisa si el diagrama no existe', async () => {
    expect(await repo.load(crypto.randomUUID())).toEqual({ status: 'missing' });
  });

  it('devuelve el contenido crudo, sin tocarlo, si el registro está dañado', async () => {
    const id = crypto.randomUUID();
    await putRaw(id, { schemaVersion: 1, id, name: '' });

    const result = await repo.load(id);

    expect(result).toMatchObject({ status: 'corrupt', raw: { id, name: '' } });
    expect((await db.contents.get(id))?.doc).toEqual({ schemaVersion: 1, id, name: '' });
  });
});

describe('list', () => {
  it('ordena de más reciente a más antiguo', async () => {
    const first = await repo.create('Primero');
    const second = await repo.create('Segundo');
    await repo.rename(first.id, 'Primero editado');

    expect((await repo.list()).map((meta) => meta.id)).toEqual([first.id, second.id]);
  });
});

describe('save', () => {
  it('guarda los cambios, sube la revisión y actualiza la fecha', async () => {
    const doc = await repo.create('Flujo');
    const edited = { ...doc, nodes: [testNode()] };

    const saved = await repo.save(edited);
    const loaded = await repo.load(doc.id);

    expect(saved.revision).toBe(2);
    expect(saved.updatedAt >= doc.updatedAt).toBe(true);
    expect(loaded).toMatchObject({ status: 'ok', revision: 2 });
    expect(loaded.status === 'ok' && loaded.doc.nodes).toHaveLength(1);
    expect(loaded.status === 'ok' && loaded.doc.createdAt).toBe(doc.createdAt);
    expect((await repo.list())[0]?.updatedAt).toBe(saved.updatedAt);
  });

  it('conserva la miniatura de la galería', async () => {
    const doc = await repo.create();
    await db.diagrams.update(doc.id, { thumbnail: new Blob(['x']) });

    await repo.save(doc);

    expect((await db.diagrams.get(doc.id))?.thumbnail).toBeDefined();
  });

  it('no resucita un diagrama eliminado', async () => {
    const doc = await repo.create();
    await repo.remove(doc.id);

    await expect(repo.save(doc)).rejects.toThrow(StorageError);
    expect(await repo.list()).toEqual([]);
  });

  it('no sobrescribe un registro dañado', async () => {
    const doc = createDoc();
    await putRaw(doc.id, { basura: true });

    await expect(repo.save(doc)).rejects.toThrow('dañado');
    expect((await db.contents.get(doc.id))?.doc).toEqual({ basura: true });
  });

  it('refleja el nombre nuevo en la galería', async () => {
    const doc = await repo.create();

    await repo.save({ ...doc, name: 'Nuevo nombre' });

    expect((await repo.list()).map((meta) => meta.name)).toEqual(['Nuevo nombre']);
  });
});

describe('rename', () => {
  it('cambia el nombre en la galería y en el diagrama', async () => {
    const doc = await repo.create('Viejo');

    await repo.rename(doc.id, '  Nuevo  ');

    const loaded = await repo.load(doc.id);
    expect(loaded.status === 'ok' && loaded.doc.name).toBe('Nuevo');
    expect((await repo.list())[0]?.name).toBe('Nuevo');
  });

  it('falla si el diagrama no existe', async () => {
    await expect(repo.rename(crypto.randomUUID(), 'x')).rejects.toThrow('ya no existe');
  });
});

describe('duplicate', () => {
  it('crea una copia independiente con IDs nuevos', async () => {
    const original = testDoc();
    await db.contents.put({ id: original.id, doc: original, revision: 1 });
    await db.diagrams.put({ id: original.id, name: original.name, updatedAt: original.updatedAt });

    const copy = await repo.duplicate(original.id);

    expect(copy.id).not.toBe(original.id);
    expect(copy.name).toBe('Prueba (copia)');
    expect(copy.nodes[0]?.id).not.toBe(original.nodes[0]?.id);
    expect(await repo.list()).toHaveLength(2);
    expect(await repo.load(copy.id)).toMatchObject({ status: 'ok', revision: 1 });
  });

  it('admite un nombre propio', async () => {
    const doc = await repo.create('Base');

    expect((await repo.duplicate(doc.id, 'Otra')).name).toBe('Otra');
  });

  it('falla si el diagrama no existe o está dañado', async () => {
    const id = crypto.randomUUID();
    await expect(repo.duplicate(id)).rejects.toThrow('ya no existe');

    await putRaw(id, { basura: true });
    await expect(repo.duplicate(id)).rejects.toThrow('dañado');
  });
});

describe('remove', () => {
  it('elimina el diagrama de la galería y del contenido', async () => {
    const doc = await repo.create();

    await repo.remove(doc.id);

    expect(await repo.list()).toEqual([]);
    expect(await repo.load(doc.id)).toEqual({ status: 'missing' });
  });

  it('no falla si el diagrama ya no existe', async () => {
    await expect(repo.remove(crypto.randomUUID())).resolves.toBeUndefined();
  });

  it('borra solo las imágenes que ningún otro diagrama usa', async () => {
    const withImages = (...assetIds: string[]) => ({
      ...createDoc(),
      nodes: assetIds.map((assetId) => testNode({ type: 'image', assetId })),
    });
    const removed = withImages('solo-mia', 'compartida');
    const kept = withImages('compartida');
    await putRaw(removed.id, removed);
    await putRaw(kept.id, kept);
    await putRaw('roto', { nodes: 'no es una lista' });
    for (const id of ['solo-mia', 'compartida']) {
      await db.assets.put({ id, mime: 'image/webp', blob: new Blob([id]) });
    }

    await repo.remove(removed.id);

    expect(await db.assets.toCollection().primaryKeys()).toEqual(['compartida']);
  });
});
