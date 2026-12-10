import { describe, expect, it } from 'vitest';
import { checkRules } from './rules';
import { testDoc, testNode } from './test-doc';

describe('checkRules', () => {
  it('acepta un diagrama correcto', () => {
    expect(checkRules(testDoc())).toEqual([]);
  });

  it('rechaza una conexión a un nodo que no existe', () => {
    const doc = testDoc();
    doc.edges[0]!.target = crypto.randomUUID();

    expect(checkRules(doc)).toEqual([expect.stringContaining('nodo que no existe')]);
  });

  it('exige assetId en los nodos de imagen', () => {
    const doc = { ...testDoc(), nodes: [testNode({ type: 'image' })], edges: [] };

    expect(checkRules(doc)).toEqual([expect.stringContaining('no tiene assetId')]);
  });

  it('prohíbe assetId en los demás nodos', () => {
    const doc = { ...testDoc(), nodes: [testNode({ assetId: 'abc' })], edges: [] };

    expect(checkRules(doc)).toEqual([expect.stringContaining('no es de tipo imagen')]);
  });

  it('rechaza IDs repetidos', () => {
    const node = testNode();
    const doc = { ...testDoc(), nodes: [node, node], edges: [] };

    expect(checkRules(doc)).toEqual([expect.stringContaining('repetido')]);
  });
});
