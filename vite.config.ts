import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const COVERAGE_MINIMUM = { statements: 90, branches: 90, functions: 90, lines: 90 };

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/app/main.tsx'],
      thresholds: {
        'src/domain/**': COVERAGE_MINIMUM,
        'src/services/io/**': COVERAGE_MINIMUM,
      },
    },
  },
});
