import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  build: {
    outDir: path.resolve(__dirname, 'intranet/dist'),
    emptyOutDir: true,
    target: 'es2022',
    lib: {
      entry: path.resolve(__dirname, 'src/webmail/main.ts'),
      name: 'SouthSeaWebmail',
      formats: ['es'],
      fileName: () => 'webmail.js',
    },
    rollupOptions: {
      external: (id) =>
        id.startsWith('https://') ||
        id === '../firebase-config.js' ||
        id === '../common-ui.js',
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'webmail.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
