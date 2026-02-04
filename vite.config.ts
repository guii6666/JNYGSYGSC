import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        VitePWA({
          registerType: 'autoUpdate',
          injectRegister: 'auto',
          includeAssets: ['favicon.ico'],
          manifest: {
            name: '国家电投几内亚公司员工出境工作指南',
            short_name: '入职指南',
            start_url: '/',
            display: 'standalone',
            background_color: '#ffffff',
            theme_color: '#0f172a',
            icons: [
              { src: '/pwa-icons/icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: '/pwa-icons/icon-512.png', sizes: '512x512', type: 'image/png' }
            ]
          }
        })
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
