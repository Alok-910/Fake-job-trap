import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Isolated static build: this entry point contains no API client or prediction form.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-public',
    emptyOutDir: true,
    rollupOptions: {
      input: 'public-demo.html',
    },
  },
});
