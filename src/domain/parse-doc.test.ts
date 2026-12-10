import { describe, expect, it } from 'vitest';
import { migrate, parseDoc } from './parse-doc';
import { WorkGramFile } from './schema';
import { testDoc } from './test-doc';

const errorOf = (input: unknown) => {
  const result = parseDoc(input);
  return result.ok ? undefined : result.error;
};

describe('parseDoc', () => {
  it('acepta un diagrama válido', () => {
    const doc = testDoc();

    expect(parseDoc(doc)).toEqual({ ok: true, doc });
  });

  it.each([null, 'texto', 42, {}])('rechaza %j porque no es un diagrama', (input) => {
    expect(errorOf(input)).toBe('No es un diagrama de WorkGram.');
  });

  it.each(['1', 0, 1.5])('rechaza la versión %j', (schemaVersion) => {
    expect(errorOf({ ...testDoc(), schemaVersion })).toBe('La versión del diagrama no es válida.');
  });

  it('avisa si el diagrama es de una versión más reciente', () => {
    expect(errorOf({ ...testDoc(), schemaVersion: 2 })).toContain('versión más reciente');
  });

  it('indica qué campos no son válidos', () => {
    expect(errorOf({ ...testDoc(), name: '' })).toContain('name');
  });

  it('aplica las reglas del dominio', () => {
    const doc = testDoc();
    doc.nodes.pop();

    expect(errorOf(doc)).toContain('nodo que no existe');
  });
});

describe('migrate', () => {
  it('encadena las migraciones hasta la versión pedida', () => {
    const result = migrate(
      { schemaVersion: 1 },
      { 1: (doc) => ({ ...doc, a: true }), 2: (doc) => ({ ...doc, b: true }) },
      3,
    );

    expect(result).toEqual({ ok: true, value: { schemaVersion: 3, a: true, b: true } });
  });

  it('falla si falta un paso', () => {
    expect(migrate({ schemaVersion: 1 }, {}, 2)).toMatchObject({ ok: false });
  });
});

describe('WorkGramFile', () => {
  it('acepta un archivo con el diagrama y sus imágenes', () => {
    const file = {
      format: 'workgram',
      doc: testDoc(),
      assets: { abc123: { mime: 'image/webp', data: 'AAAA' } },
    };

    expect(WorkGramFile.safeParse(file).success).toBe(true);
  });
});
