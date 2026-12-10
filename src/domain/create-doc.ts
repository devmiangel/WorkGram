import { DEFAULT_NAME, normalizeName } from './name';
import { CURRENT_SCHEMA_VERSION, type WorkGramDoc } from './schema';

/** Crea un diagrama vacío. */
export function createDoc(name = DEFAULT_NAME, now = new Date()): WorkGramDoc {
  const timestamp = now.toISOString();
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    id: crypto.randomUUID(),
    name: normalizeName(name),
    nodes: [],
    edges: [],
    viewport: { x: 0, y: 0, zoom: 1 },
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}
