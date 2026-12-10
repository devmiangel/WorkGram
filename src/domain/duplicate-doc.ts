import { normalizeName } from './name';
import type { WorkGramDoc } from './schema';

/**
 * Copia un diagrama regenerando todos los IDs, de modo que no comparta ninguno
 * con el original. Los assetId se conservan: identifican el contenido de la imagen.
 */
export function duplicateDoc(doc: WorkGramDoc, name = doc.name, now = new Date()): WorkGramDoc {
  const ids = new Map<string, string>();
  const newId = (oldId: string) => {
    const id = ids.get(oldId) ?? crypto.randomUUID();
    ids.set(oldId, id);
    return id;
  };
  const timestamp = now.toISOString();
  const copy = structuredClone(doc);

  return {
    ...copy,
    id: crypto.randomUUID(),
    name: normalizeName(name),
    nodes: copy.nodes.map((node) => ({
      ...node,
      id: newId(node.id),
      ...(node.groupId && { groupId: newId(node.groupId) }),
    })),
    edges: copy.edges.map((edge) => ({
      ...edge,
      id: crypto.randomUUID(),
      source: newId(edge.source),
      target: newId(edge.target),
    })),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}
