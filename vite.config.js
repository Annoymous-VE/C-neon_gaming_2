import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration for NEXUS gaming discovery platform
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Prevent Windows EBUSY file-lock crashes when images are added/updated in public/images
      ignored: ['**/public/images/**'],
      awaitWriteFinish: {
        stabilityThreshold: 250,
        pollInterval: 50,
      },
    },
  },
});
