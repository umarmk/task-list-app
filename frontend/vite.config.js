import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite dev/build config for the React frontend.
// This controls local dev server behavior and plugins.
export default defineConfig({
  // Enables fast React transforms and HMR (hot reload).
  plugins: [react()],
  server: {
    // Frontend runs on http://localhost:5173
    port: 5173,
  },
});
