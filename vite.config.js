import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Injects optimized <link rel="preload"> hints into dist/index.html <head>:
 * - High-priority preload for the navbar logo so above-the-fold brand identity paints immediately.
 * - Low-priority preload for the background audio MP3 so it warms early without competing with JS/CSS/fonts.
 */
function preloadCriticalAssets() {
  return {
    name: 'preload-critical-assets',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx?.bundle) return html;
      const tags = [];
      const bundleKeys = Object.keys(ctx.bundle);

      const logoAsset = bundleKeys.find((fileName) =>
        /^assets\/prime-logo-.*\.webp$/.test(fileName)
      );
      if (logoAsset) {
        tags.push({
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/webp',
            href: `/${logoAsset}`,
            fetchpriority: 'high',
          },
          injectTo: 'head',
        });
      }

      const audioAsset = bundleKeys.find((fileName) =>
        /^assets\/prime-motivation-loop-.*\.mp3$/.test(fileName)
      );
      if (audioAsset) {
        tags.push({
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'audio',
            href: `/${audioAsset}`,
            fetchpriority: 'low',
          },
          injectTo: 'head',
        });
      }

      return tags;
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadCriticalAssets()],
  build: {
    cssCodeSplit: true,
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
