import { build } from 'esbuild'
import { copyFile } from 'node:fs/promises'

import { readFile } from 'node:fs/promises'
const notices = await Promise.all(['NOTICE.md', 'LICENSE-SHORT', 'LICENSE'].map(file => readFile(file, 'utf8')))
if (!notices[2].includes('END OF TERMS AND CONDITIONS')) throw Error('Incomplete license')
for (const name of ['main', 'preload', 'journal', 'windowBounds']) {
  await build({ entryPoints: ['desktop/' + name + '.ts'], bundle: true,
    platform: 'node', target: 'node22', external: ['electron'],
    outfile: 'dist/' + name + '.cjs', legalComments: 'eof' })
}
await build({ entryPoints: ['src/app.tsx'], bundle: true, platform: 'browser',
  outfile: 'dist/app.js', define: { LEGAL_TEXT: JSON.stringify(notices.join('\n\n')), 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof', minify: true })
for (const file of ['index.html', 'style.css']) await copyFile('src/' + file, 'dist/' + file)
