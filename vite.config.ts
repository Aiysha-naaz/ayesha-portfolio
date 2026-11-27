import netlify from '@netlify/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({command, mode}) => {
  if (command === 'serve') {
    // Load local .env / .env.local server variables into Node process.env
    // so @netlify/vite-plugin function workers can read GEMINI_API_KEY
    // without prefixing it with VITE_ or bundling it into the client.
    const localEnv = loadEnv(mode, __dirname, '');
    if (!process.env.GEMINI_API_KEY?.trim() && localEnv.GEMINI_API_KEY?.trim()) {
      process.env.GEMINI_API_KEY = localEnv.GEMINI_API_KEY.trim();
    }
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      netlify({
        aiGateway: { enabled: false },
        edgeFunctions: { enabled: false },
        blobs: { enabled: false },
        database: { enabled: false },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'motion/react', 'lucide-react'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
