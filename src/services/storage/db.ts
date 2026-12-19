// Tablas de IndexedDB: "source of truth/arquitectura/persistencia.md".
import Dexie, { type Table } from 'dexie';

/** Lo que muestra la galería, sin cargar el diagrama completo. */
export interface DiagramMeta {
  id: string;
  name: string;
  updatedAt: string;
  thumbnail?: Blob;
}

/**
 * El diagrama completo. `doc` se lee como `unknown` a propósito: todo lo que sale de
 * IndexedDB se valida con el esquema antes de usarse.
 */
export interface DiagramContent {
  id: string;
  doc: unknown;
  revision: number;
}

/** Imagen de los nodos; su `id` es el hash SHA-256 del archivo. */
export interface Asset {
  id: string;
  mime: string;
  blob: Blob;
}

export class WorkGramDB extends Dexie {
  diagrams!: Table<DiagramMeta, string>;
  contents!: Table<DiagramContent, string>;
  assets!: Table<Asset, string>;

  constructor(name = 'workgram') {
    super(name);
    this.version(1).stores({
      diagrams: 'id, updatedAt',
      contents: 'id',
      assets: 'id',
    });
  }
}
