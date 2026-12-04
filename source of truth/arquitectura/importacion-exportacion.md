# Importación y exportación

> **Responsabilidad:** definir los formatos de entrada y salida y cómo se convierten desde y hacia el modelo.
> **Relacionado:** [modelo de datos](modelo-de-datos.md) · [auto-organizar](auto-organizar.md) · [alcance](../producto/alcance.md) · [índice](../index.md)

## Patrón adaptador

Cada formato es un adaptador independiente en `src/services/io/`:

```ts
export interface FormatAdapter {
  id: 'workgram' | 'drawio' | 'mermaid' | 'svg' | 'png' | 'pdf';
  extensions: string[];
  parse?(file: File): Promise<ParseResult>;            // importar
  serialize?(doc: WorkGramDoc, opts: ExportOptions): Promise<Blob>; // exportar
}

export type ParseResult = {
  doc: WorkGramDoc;
  assets: Record<string, Blob>;
  warnings: string[];      // ej.: "3 estilos de draw.io no soportados se aproximaron"
  needsLayout: boolean;    // true si el formato no trae posiciones
};
```

Agregar un formato nuevo = agregar un adaptador. Nada más cambia.

## Formatos soportados en el MVP

| Formato | Importar | Exportar | Notas |
| --- | --- | --- | --- |
| `.workgram` | Sí | Sí | Formato propio, sin pérdidas; incluye imágenes (ver [modelo de datos](modelo-de-datos.md#archivo-workgram-exportado)) |
| `.drawio` / `.xml` | Sí (diagramas simples) | No | Formas básicas, conexiones y textos; el resto se aproxima con aviso |
| Mermaid `flowchart` | Sí | Sí | No trae posiciones: al importar se aplica [auto-organizar](auto-organizar.md) |
| SVG | No | Sí | Vectorial, generado desde el modelo |
| PNG | No | Sí | Escala 1x, 2x o 3x; fondo transparente o blanco |
| PDF | No | Sí | Vectorial; tamaño de página ajustado al diagrama, A4 o Carta |
| `.zip` | Sí | Sí | Todos los diagramas como archivos `.workgram`; restaura o respalda la galería |

## Flujo de importación

1. El usuario elige o arrastra un archivo.
2. Se elige el adaptador por extensión y contenido.
3. Un Web Worker ejecuta `parse`.
4. El resultado se valida con Zod.
5. Todos los IDs se regeneran (regla 4 del [modelo de datos](modelo-de-datos.md#reglas-del-dominio)).
6. Si `needsLayout`, se ejecuta [auto-organizar](auto-organizar.md).
7. Se crea un **diagrama nuevo**; nunca se sobrescribe uno existente.
8. Los `warnings` se muestran en una notificación de tipo aviso.

## Flujo de exportación

1. El usuario abre el diálogo de exportación (Ctrl+E) y elige formato y opciones.
2. Un Web Worker genera el archivo **desde el modelo**:
   - **SVG:** serializador propio que aplica los estilos de [formas del diagrama](../diseno/formas-del-diagrama.md) y embebe las fuentes usadas.
   - **PNG:** rasteriza ese mismo SVG sobre `OffscreenCanvas`.
   - **PDF:** convierte ese mismo SVG con jsPDF + svg2pdf.js.
3. Se descarga con el nombre del diagrama y la fecha: `mi-diagrama-2026-12-04.pdf`.

Como SVG, PNG y PDF salen del mismo serializador, los tres se ven idénticos al lienzo. Esto también los hace independientes del motor de dibujo (ver [migración a PixiJS](migracion-pixijs.md) y [ADR-007](../decisiones.md#adr-007--exportar-desde-el-modelo-no-desde-la-pantalla)).

## Límites

| Límite | Valor |
| --- | --- |
| Tamaño máximo de archivo a importar | 25 MB |
| Tamaño máximo de imagen de origen | 5 MB |
| Resolución máxima de PNG | 8.192 px por lado |
