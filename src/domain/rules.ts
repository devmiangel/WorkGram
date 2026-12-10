import type { WorkGramDoc } from './schema';

/**
 * Reglas del dominio que el esquema no expresa por sí solo.
 * Devuelve una lista de problemas; vacía si el diagrama es válido.
 */
export function checkRules(doc: WorkGramDoc): string[] {
  const problems: string[] = [];
  const nodeIds = new Set<string>();
  const usedIds = new Set<string>();

  const claimId = (id: string) => {
    if (usedIds.has(id)) problems.push(`El ID ${id} está repetido.`);
    usedIds.add(id);
  };

  for (const node of doc.nodes) {
    claimId(node.id);
    nodeIds.add(node.id);
    if (node.type === 'image' && !node.assetId) {
      problems.push(`El nodo de imagen ${node.id} no tiene assetId.`);
    }
    if (node.type !== 'image' && node.assetId !== undefined) {
      problems.push(`El nodo ${node.id} tiene assetId y no es de tipo imagen.`);
    }
  }

  for (const edge of doc.edges) {
    claimId(edge.id);
    for (const end of [edge.source, edge.target]) {
      if (!nodeIds.has(end)) {
        problems.push(`La conexión ${edge.id} apunta a un nodo que no existe: ${end}.`);
      }
    }
  }

  return problems;
}
