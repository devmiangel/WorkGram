import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Reglas de "source of truth/arquitectura/estructura-de-carpetas.md".
const elements = [
  { type: 'app', pattern: 'src/app' },
  { type: 'features', pattern: 'src/features' },
  { type: 'domain', pattern: 'src/domain' },
  { type: 'state', pattern: 'src/state' },
  { type: 'reactflow', pattern: 'src/render/reactflow' },
  { type: 'render', pattern: 'src/render' },
  { type: 'services', pattern: 'src/services' },
  { type: 'workers', pattern: 'src/workers' },
  { type: 'ui', pattern: 'src/ui' },
];

const allowed = {
  app: ['features', 'domain', 'state', 'render', 'reactflow', 'services', 'ui'],
  features: ['domain', 'state', 'render', 'reactflow', 'services', 'workers', 'ui'],
  domain: [],
  state: ['domain'],
  reactflow: ['render', 'domain', 'state', 'ui'],
  render: ['domain', 'state'],
  services: ['domain'],
  workers: ['domain', 'services'],
  ui: [],
};

const restrict = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

const noReactFlow = {
  group: ['@xyflow/*'],
  message: 'React Flow solo se importa dentro de src/render/reactflow/.',
};

export default defineConfig(
  globalIgnores(['dist', 'coverage', 'playwright-report', 'test-results', '.wrangler']),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    plugins: { boundaries },
    settings: {
      'boundaries/elements': elements,
      'import/resolver': { typescript: true },
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: Object.entries(allowed)
            .filter(([, targets]) => targets.length > 0)
            .map(([from, targets]) => ({
              from: { element: { type: from } },
              allow: { to: { element: { types: targets } } },
            })),
        },
      ],
      ...restrict(noReactFlow),
    },
  },
  {
    files: ['src/render/reactflow/**/*.{ts,tsx}'],
    rules: { 'no-restricted-imports': 'off' },
  },
  {
    files: ['src/domain/**/*.ts'],
    ignores: ['**/*.test.ts'],
    rules: {
      ...restrict({
        regex: '^(?!\\.|zod($|/))',
        message: 'El dominio solo depende de zod.',
      }),
      'no-restricted-globals': [
        'error',
        'window',
        'document',
        'navigator',
        'localStorage',
        'indexedDB',
      ],
    },
  },
  {
    files: ['src/ui/**/*.{ts,tsx}'],
    rules: restrict(noReactFlow, {
      group: ['zustand', 'zustand/*', 'zundo', 'dexie'],
      message: 'ui/ no conoce el estado ni la persistencia.',
    }),
  },
  {
    files: ['src/app/routes.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  prettier,
);
