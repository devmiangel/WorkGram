import { checkRules } from './rules';
import { CURRENT_SCHEMA_VERSION, WorkGramDoc } from './schema';

/** Lleva un documento de la versión `n` (la clave) a la versión `n + 1`. */
export type Migrations = Record<number, (doc: Record<string, unknown>) => Record<string, unknown>>;

/** Todavía no hay ninguna: la versión 1 es la primera. */
const MIGRATIONS: Migrations = {};

export type ParseResult = { ok: true; doc: WorkGramDoc } | { ok: false; error: string };

/** Aplica en cadena las migraciones necesarias hasta llegar a la versión `target`. */
export function migrate(
  input: unknown,
  migrations: Migrations = MIGRATIONS,
  target: number = CURRENT_SCHEMA_VERSION,
): { ok: true; value: unknown } | { ok: false; error: string } {
  if (typeof input !== 'object' || input === null || !('schemaVersion' in input)) {
    return { ok: false, error: 'No es un diagrama de WorkGram.' };
  }

  let value = input as Record<string, unknown>;
  let version = value.schemaVersion;

  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    return { ok: false, error: 'La versión del diagrama no es válida.' };
  }
  if (version > target) {
    return { ok: false, error: 'El diagrama se creó con una versión más reciente de WorkGram.' };
  }

  while (version < target) {
    const step: Migrations[number] | undefined = migrations[version];
    if (!step) {
      return {
        ok: false,
        error: `No se puede actualizar el diagrama desde la versión ${version}.`,
      };
    }
    value = { ...step(value), schemaVersion: ++version };
  }

  return { ok: true, value };
}

/** Todo dato que entra (IndexedDB o archivo importado) pasa por aquí antes de usarse. */
export function parseDoc(input: unknown): ParseResult {
  const migrated = migrate(input);
  if (!migrated.ok) return migrated;

  const parsed = WorkGramDoc.safeParse(migrated.value);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join('.')).join(', ');
    return { ok: false, error: `El diagrama tiene campos no válidos: ${fields}.` };
  }

  const problems = checkRules(parsed.data);
  if (problems.length > 0) return { ok: false, error: problems.join(' ') };

  return { ok: true, doc: parsed.data };
}
