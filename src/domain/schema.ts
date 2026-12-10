// Esquema .workgram versión 1: "source of truth/arquitectura/modelo-de-datos.md".
import { z } from 'zod';

export const CURRENT_SCHEMA_VERSION = 1;
export const NAME_MAX_LENGTH = 120;

export const NodeType = z.enum([
  'terminal', // inicio / fin
  'process', // proceso
  'decision', // decisión
  'io', // entrada / salida
  'document', // documento
  'subprocess', // subproceso
  'note', // nota
  'image', // imagen
]);

export const ColorKey = z.enum([
  'blue',
  'neutral',
  'amber',
  'green',
  'violet',
  'indigo',
  'orange',
  'red',
]);

export const Style = z.object({
  color: ColorKey, // ver diseno/formas-del-diagrama.md
  fontSize: z.number().min(10).max(48).default(14),
  bold: z.boolean().default(false),
  align: z.enum(['left', 'center', 'right']).default('center'),
});

const Handle = z.enum(['top', 'right', 'bottom', 'left']);

export const Node = z.object({
  id: z.string().uuid(),
  type: NodeType,
  position: z.object({ x: z.number(), y: z.number() }),
  size: z.object({ w: z.number().positive(), h: z.number().positive() }),
  text: z.string().max(500),
  style: Style,
  assetId: z.string().optional(), // obligatorio cuando type === 'image'
  groupId: z.string().uuid().optional(),
});

export const Edge = z.object({
  id: z.string().uuid(),
  source: z.string().uuid(),
  target: z.string().uuid(),
  sourceHandle: Handle.optional(),
  targetHandle: Handle.optional(),
  label: z.string().max(120).optional(),
  routing: z.enum(['orthogonal', 'straight', 'curved']).default('orthogonal'),
});

export const WorkGramDoc = z.object({
  schemaVersion: z.literal(CURRENT_SCHEMA_VERSION),
  id: z.string().uuid(),
  name: z.string().min(1).max(NAME_MAX_LENGTH),
  nodes: z.array(Node),
  edges: z.array(Edge),
  viewport: z.object({ x: z.number(), y: z.number(), zoom: z.number().positive() }),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

/** Archivo exportado: el diagrama y sus imágenes en un solo JSON. */
export const WorkGramFile = z.object({
  format: z.literal('workgram'),
  doc: WorkGramDoc,
  assets: z.record(
    z.string(), // assetId
    z.object({ mime: z.string(), data: z.string() }), // data en base64
  ),
});

export type NodeType = z.infer<typeof NodeType>;
export type ColorKey = z.infer<typeof ColorKey>;
export type Style = z.infer<typeof Style>;
export type Node = z.infer<typeof Node>;
export type Edge = z.infer<typeof Edge>;
export type WorkGramDoc = z.infer<typeof WorkGramDoc>;
export type WorkGramFile = z.infer<typeof WorkGramFile>;
