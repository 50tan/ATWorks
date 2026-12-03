import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // setting input replaces the default, so the app's index.html has to be listed too
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy/index.html', 'terms/index.html', '404.html'].map(p => resolve(import.meta.dirname, p)),
    },
  },
});
