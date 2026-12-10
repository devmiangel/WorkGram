import { describe, expect, it } from 'vitest';
import { duplicateDoc } from './duplicate-doc';
import { parseDoc } from './parse-doc';
import type { WorkGramDoc } from './schema';
import { testDoc } from './test-doc';

const allIds = (doc: WorkGramDoc) => [
  doc.id,
  ...doc.nodes.flatMap((node) => [node.id, node.groupId]),
  ...doc.edges.map((edge) => edge.id),
];

describe('duplicateDoc', () => {
  it('no comparte ningún ID con el original', () => {
    const original = testDoc();
    const originalIds = new Set(allIds(original));

    for (const id of allIds(duplicateDoc(original))) expect(originalIds).not.toContain(id);
  });

  it('mantiene las conexiones, los grupos y las imágenes', () => {
    const copy = duplicateDoc(testDoc());
    const [source, target] = copy.nodes;

    expect(copy.edges[0]).toMatchObject({ source: source?.id, target: target?.id });
    expect(source?.groupId).toBe(target?.groupId);
    expect(target?.assetId).toBe('abc123');
    expect(parseDoc(copy).ok).toBe(true);
  });

  it('aplica el nombre y la fecha nuevos', () => {
    const copy = duplicateDoc(testDoc(), 'Copia', new Date('2026-05-05T00:00:00.000Z'));

    expect(copy.name).toBe('Copia');
    expect(copy.createdAt).toBe('2026-05-05T00:00:00.000Z');
    expect(copy.updatedAt).toBe(copy.createdAt);
  });

  it('no modifica el original', () => {
    const original = testDoc();
    const before = structuredClone(original);

    duplicateDoc(original).nodes[0]!.position.x = 999;

    expect(original).toEqual(before);
  });
});
