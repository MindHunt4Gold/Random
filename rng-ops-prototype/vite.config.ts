import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Two build targets:
 *
 *   vite build                 → dist/               normal static bundle
 *   STANDALONE=1 vite build    → dist-standalone/    one self-contained .html
 *
 * The standalone target exists because this is a demo artefact: a single file
 * that opens by double-click, with no server and no network, is the difference
 * between "let me set something up" and "here, open this" in a plant office.
 * It needs an IIFE bundle with everything inlined — browsers refuse to load ES
 * modules over file:// no matter how the paths are written.
 */
const standalone = process.env.STANDALONE === '1'

/** Folds the emitted JS and CSS into index.html and drops the module tags. */
function inlineEverything(): Plugin {
  return {
    name: 'inline-everything',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = Object.values(bundle).find(
        (c) => c.type === 'asset' && c.fileName.endsWith('.html'),
      )
      if (!html || html.type !== 'asset') return

      let source = String(html.source)

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.html')) continue

        if (chunk.type === 'chunk') {
          // Drop the module tag from <head> and re-emit the code as a classic
          // script at the end of <body>: an inline script cannot be deferred,
          // so it has to run after #root exists.
          const tag = new RegExp(`<script[^>]*src="[^"]*${escapeRe(fileName)}"[^>]*></script>`)
          source = source.replace(tag, '')
          // A replacer *function* is required: minified bundles contain `$&`
          // and `$\`` sequences that String.replace would otherwise expand.
          source = source.replace(
            '</body>',
            () => `  <script>\n${closeTagSafe(chunk.code)}\n  </script>\n  </body>`,
          )
          delete bundle[fileName]
        } else if (fileName.endsWith('.css')) {
          const tag = new RegExp(`<link[^>]*href="[^"]*${escapeRe(fileName)}"[^>]*>`)
          source = source.replace(tag, () => `<style>\n${closeTagSafe(String(chunk.source))}\n</style>`)
          delete bundle[fileName]
        }
      }

      // modulepreload hints point at chunks that no longer exist
      source = source.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '')
      html.source = source
    },
  }
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** A literal `</script>` or `</style>` inside the payload would close the tag early. */
const closeTagSafe = (s: string) => s.replace(/<\/(script|style)/gi, '<\\/$1')

export default defineConfig({
  // Relative asset paths so the built folder can be served from any subpath.
  base: './',
  plugins: [react(), tailwindcss(), ...(standalone ? [inlineEverything()] : [])],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  server: { host: true, port: 5173 },
  build: standalone
    ? {
        outDir: 'dist-standalone',
        assetsInlineLimit: Infinity,
        cssCodeSplit: false,
        rollupOptions: {
          output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'app.js' },
        },
      }
    : {},
})
