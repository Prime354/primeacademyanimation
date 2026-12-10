import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Injects a high-priority <link rel="preload" as="audio"> for the hashed
 * background music MP3 directly into dist/index.html <head> so the browser
 * begins downloading audio immediately with HTML rather than after React mounts.
 */
function preloadBackgroundAudio() {
  return {
    name: 'preload-background-audio',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx?.bundle) return html;
      const audioAsset = Object.keys(ctx.bundle).find((fileName) =>
        /^assets\/prime-motivation-loop-.*\.mp3$/.test(fileName)
      );
      if (!audioAsset) return html;
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'audio',
            href: `/${audioAsset}`,
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadBackgroundAudio()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['react-icons'],
        },
      },
    },
  },
});
