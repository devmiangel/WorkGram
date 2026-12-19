import { createDiagramRepository } from './diagram-repository';
import { WorkGramDB } from './db';

export { StorageError, type DiagramRepository, type LoadResult } from './diagram-repository';
export type { DiagramMeta } from './db';
export { requestPersistentStorage } from './persist';

/** Repositorio de la aplicación. IndexedDB se abre en la primera consulta, no al importar. */
export const diagramRepository = createDiagramRepository(new WorkGramDB());
