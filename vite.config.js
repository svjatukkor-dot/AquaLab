import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  // React components use the modern automatic JSX runtime.
  // This prevents "React is not defined" in files that don't import React explicitly.
  esbuild: {
    jsx: 'automatic',
  },
});
