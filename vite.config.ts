import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { imagetools } from 'vite-imagetools';

/** Dominios de túneles públicos para probar en el móvil (cloudflared, ngrok). */
const TUNNEL_HOSTS = ['.trycloudflare.com', '.ngrok-free.app'];

/**
 * URL pública por defecto. `.env` no se sube al repo, así que en un hosting sin
 * la variable VITE_SITE_URL (p. ej. Vercel sin configurar) se usa esta en vez
 * de romper el build. Si la variable existe (.env o panel del hosting), manda ella.
 */
const DEFAULT_SITE_URL = 'https://www.pinacotecadvinci.com';

export default defineConfig(({ mode }) => {
  if (!loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL) {
    console.warn(`⚠ VITE_SITE_URL no está definida: se usa ${DEFAULT_SITE_URL}`);
    process.env.VITE_SITE_URL = DEFAULT_SITE_URL;
  }

  return {
    plugins: [react(), imagetools({ defaultDirectives: new URLSearchParams({ quality: '72' }) })],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: { allowedHosts: TUNNEL_HOSTS },
    preview: { allowedHosts: TUNNEL_HOSTS },
    build: {
      target: 'es2022',
      assetsInlineLimit: 2048,
    },
  };
});
