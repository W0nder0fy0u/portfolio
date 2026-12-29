import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      input: ['index.html', 'projects/index.html', 'skills/index.html', 'education/index.html', 'experience/index.html', 'about/index.html', 'contact/index.html'],
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom'],
          'vendor-icons':  ['lucide-react'],
        },
      },
    },
  },
});
