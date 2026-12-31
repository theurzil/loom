import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages lives under /loom/, loomicons.com sets VITE_BASE_PATH=/
  base: process.env.VITE_BASE_PATH || '/loom/',
  plugins: [
    vue(),
    {
      name: 'pages-not-found',
      enforce: 'post',
      generateBundle(_, bundle) {
        const page = bundle['index.html']
        if (page?.type === 'asset') {
          this.emitFile({ type: 'asset', fileName: '404.html', source: page.source })
        }
      },
    },
  ],
})
