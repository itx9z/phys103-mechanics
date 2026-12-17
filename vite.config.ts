import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Supports GitHub Pages repository subpath via VITE_BASE_PATH while defaulting to './'
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
});
