import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path matches the GitHub Pages project URL.
export default defineConfig({
  plugins: [react()],
  base: '/claude-code-quick-app-demo-05/',
});
