import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base ensures assets resolve cleanly on both root domains and GitHub Pages project paths.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
