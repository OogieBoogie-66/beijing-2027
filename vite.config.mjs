import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const publicFolder = fileURLToPath(new URL('./public', import.meta.url))
const workerSource = fileURLToPath(new URL('./service-worker.js', import.meta.url))

export default defineConfig(({ mode }) => {
  const local = mode === 'private' || mode === 'development'
  const railFile = '.private/rail.json'
  const railDetails = local && existsSync(railFile) ? JSON.parse(readFileSync(railFile, 'utf8')) : {}
  return {
    define: { __RAIL_DETAILS__: JSON.stringify(railDetails) },
    server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/.private/**', '**/dist/**', '**/screenshots/**'] } },
    base: './',
    build: {
      outDir: local ? 'dist' : 'dist-edgeone',
      modulePreload: false,
      cssCodeSplit: false,
      rollupOptions: { output: { format: 'iife' } },
      assetsInlineLimit: filename => filename.endsWith('.woff2') ? true : undefined,
    },
    plugins: [{
      name: 'finder-compatible-html',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          return html
            .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, '<script defer src="$1"></script>')
            .replace('<link rel="stylesheet" crossorigin ', '<link rel="stylesheet" ')
        },
      },
    }, {
      name: 'beijing-offline-cache',
      apply: (_, { command }) => local && command === 'build',
      generateBundle: {
        order: 'post',
        handler(_, bundle) {
          const indexPage = bundle['index.html']
          if (indexPage?.type !== 'asset') throw new Error('构建产物缺少 index.html，无法生成离线缓存清单。')
          const publicFiles = readdirSync(publicFolder, { recursive: true, withFileTypes: true })
            .filter(entry => entry.isFile() && !entry.name.startsWith('.'))
            .map(entry => relative(publicFolder, `${entry.parentPath}/${entry.name}`))
            .sort()
          const filenames = ['./', ...Object.keys(bundle).sort(), ...publicFiles]
          const worker = readFileSync(workerSource, 'utf8')
          const version = createHash('sha256').update(worker).update(JSON.stringify(filenames)).update(indexPage.source)
          for (const file of publicFiles) version.update(readFileSync(`${publicFolder}/${file}`))
          this.emitFile({
            type: 'asset',
            fileName: 'sw.js',
            source: worker.replace('__CACHE_VERSION__', version.digest('hex').slice(0, 12))
              .replace('__PRECACHE_URLS__', JSON.stringify(filenames)),
          })
        },
      },
    }],
  }
})
