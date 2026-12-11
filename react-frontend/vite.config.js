import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration for the Digital E-Bus Pass React frontend.
// Includes Tailwind CSS v4 plugin for responsive utility classes & micro-interactions.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173
  }
});
