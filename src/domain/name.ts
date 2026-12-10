import { NAME_MAX_LENGTH } from './schema';

export const DEFAULT_NAME = 'Diagrama sin título';

/** Deja un nombre válido: sin espacios sobrantes, no vacío y dentro del límite. */
export function normalizeName(name: string): string {
  return name.trim().slice(0, NAME_MAX_LENGTH).trimEnd() || DEFAULT_NAME;
}
