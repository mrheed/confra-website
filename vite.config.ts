import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// SINGLE=1 builds one self-contained HTML file (for sharing a preview); the normal build is a static site.
export default defineConfig({
  plugins: [react(), tailwindcss(), ...(process.env.SINGLE === '1' ? [viteSingleFile()] : [])],
  build: process.env.SINGLE === '1' ? { assetsInlineLimit: 100_000_000 } : {},
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
});
