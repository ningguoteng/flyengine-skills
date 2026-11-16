import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const root = dirname(fileURLToPath(import.meta.url))
const dependencyRoot = resolve(process.argv[2] ?? root)
const requireDependency = createRequire(join(dependencyRoot, 'package.json'))
const { build } = requireDependency('esbuild')

await mkdir(join(root, 'scripts'), { recursive: true })
const result = await build({
  entryPoints: [join(root, 'src/cli.mjs')],
  outfile: join(root, 'scripts/audit.mjs'),
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  minify: false,
  metafile: true,
  legalComments: 'eof',
  alias: {
    parse5: requireDependency.resolve('parse5'),
    'fast-xml-parser': requireDependency.resolve('fast-xml-parser'),
  },
})

const packageRoots = new Set()
for (const input of Object.keys(result.metafile.inputs)) {
  if (!input.includes('node_modules')) continue
  let directory = dirname(resolve(input))
  while (directory !== dirname(directory)) {
    try {
      const manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'))
      if (manifest.name) {
        packageRoots.add(directory)
        break
      }
    } catch {}
    directory = dirname(directory)
  }
}
const notices = []
for (const directory of packageRoots) {
  const manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'))
  let license
  for (const filename of ['LICENSE', 'LICENSE.md', 'LICENSE.txt']) {
    try {
      license = await readFile(join(directory, filename), 'utf8')
      break
    } catch {}
  }
  if (!license) throw new Error(`Missing license for ${manifest.name}`)
  notices.push(`${manifest.name} ${manifest.version}\n${license}`)
}
await writeFile(join(root, 'scripts/THIRD_PARTY_LICENSES.txt'), notices.join('\n\n-----\n\n'))
console.log('Built scripts/audit.mjs with bundled parsers and license notices.')
