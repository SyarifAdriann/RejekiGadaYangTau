import { defineConfig } from 'vitest/config';
import preact from '@preact/preset-vite';
import path from 'node:path';

export default defineConfig({
  plugins: [preact()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: [
      'tests/unit/**/*.{test.ts,test.tsx}',
      'tests/component/**/*.{test.ts,test.tsx}',
      'scripts/**/*.test.ts',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/engine/**'],
      exclude: ['src/engine/index.ts'],
      thresholds: {
        lines: 90,
        branches: 85,
      },
    },
    alias: {
      '@': path.resolve(__dirname, './src'),
      'virtual:pwa-register': path.resolve(__dirname, './tests/mocks/pwa-register.ts'),
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'virtual:pwa-register': path.resolve(__dirname, './tests/mocks/pwa-register.ts'),
    },
  },
});
