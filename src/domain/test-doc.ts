// Datos de prueba compartidos por las pruebas del dominio.
import { createDoc } from './create-doc';
import type { Node, WorkGramDoc } from './schema';

export function testNode(overrides: Partial<Node> = {}): Node {
  return {
    id: crypto.randomUUID(),
    type: 'process',
    position: { x: 0, y: 0 },
    size: { w: 160, h: 60 },
    text: 'Paso',
    style: { color: 'blue', fontSize: 14, bold: false, align: 'center' },
    ...overrides,
  };
}

/** Dos nodos agrupados y una conexión entre ellos. */
export function testDoc(): WorkGramDoc {
  const groupId = crypto.randomUUID();
  const source = testNode({ groupId });
  const target = testNode({ groupId, type: 'image', assetId: 'abc123' });
  return {
    ...createDoc('Prueba'),
    nodes: [source, target],
    edges: [
      { id: crypto.randomUUID(), source: source.id, target: target.id, routing: 'orthogonal' },
    ],
  };
}
