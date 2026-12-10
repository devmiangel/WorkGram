import { describe, expect, it } from 'vitest';
import { createDoc } from './create-doc';
import { DEFAULT_NAME } from './name';
import { parseDoc } from './parse-doc';
import { NAME_MAX_LENGTH } from './schema';

describe('createDoc', () => {
  it('crea un diagrama vacío y válido', () => {
    const doc = createDoc('Mi flujo', new Date('2026-01-02T03:04:05.000Z'));

    expect(doc).toMatchObject({ name: 'Mi flujo', nodes: [], edges: [] });
    expect(doc.createdAt).toBe('2026-01-02T03:04:05.000Z');
    expect(doc.updatedAt).toBe(doc.createdAt);
    expect(parseDoc(doc)).toEqual({ ok: true, doc });
  });

  it('da un ID distinto a cada diagrama', () => {
    expect(createDoc().id).not.toBe(createDoc().id);
  });

  it('usa el nombre por defecto si no hay nombre', () => {
    expect(createDoc().name).toBe(DEFAULT_NAME);
    expect(createDoc('   ').name).toBe(DEFAULT_NAME);
  });

  it('recorta los nombres demasiado largos', () => {
    expect(createDoc('a'.repeat(500)).name).toHaveLength(NAME_MAX_LENGTH);
  });
});
