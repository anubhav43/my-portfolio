import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative paths, so the build works at a domain root and on GitHub Pages (/repo-name/).
  base: './',
});
