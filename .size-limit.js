import { existsSync, readFileSync } from 'node:fs';

// JavaScript inicial: lo que index.html carga o precarga. Lo diferido no cuenta.
const html = existsSync('dist/index.html') ? readFileSync('dist/index.html', 'utf8') : '';
const initial = [...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map(
  (match) => `dist/${match[1]}`,
);

if (initial.length === 0) throw new Error('No hay JavaScript en dist/. Ejecuta "npm run build".');

export default [{ name: 'JavaScript inicial', path: initial, limit: '350 kB', gzip: true }];
