import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, isSsrBuild }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      assetsInclude: ['**/*.md'],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        copyPublicDir: !isSsrBuild,
        rollupOptions: isSsrBuild ? undefined : {
          output: {
            manualChunks: {
              'react-vendor': ['react', 'react-dom'],
              'router': ['react-router-dom'],
              'icons': ['lucide-react'],
              'supabase': ['@supabase/supabase-js'],
              'analytics': ['@vercel/analytics', '@vercel/speed-insights'],
            }
          }
        },
        minify: 'esbuild',
        target: 'esnext',
        cssCodeSplit: true,
        sourcemap: false,
      }
    };
});
