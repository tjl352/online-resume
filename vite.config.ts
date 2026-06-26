import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For GitHub Pages project sites, set VITE_BASE to /repo-name/ in the workflow.
// For local dev, it defaults to '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
});
