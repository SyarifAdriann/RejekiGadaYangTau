import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [
    tailwindcss(),
    preact(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Belajar CPNS Mandiri (Jalur IT)',
        short_name: 'Belajar CPNS IT',
        description: 'Aplikasi belajar mandiri CPNS jalur IT tanpa login dan offline-first',
        theme_color: '#1B4FD8',
        background_color: '#FFFFFF',
        display: 'standalone',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
  },
});
