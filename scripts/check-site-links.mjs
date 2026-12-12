import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { BASE, BASE_PATH, PLAYGROUND_PATH, API_PATH, SITE_ORIGIN } from '../site.config.mjs'

const root = 'dist/site'
const ATTRIBUTE = /\s(?:href|src)="([^"]+)"/g

async function htmlFiles(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) files.push(...(await htmlFiles(path)))
    else if (entry.name.endsWith('.html')) files.push(path)
  }
  return files
}

async function exists(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

async function resolves(sitePath) {
  const relative = decodeURI(sitePath.slice(BASE.length)).replace(/^\//, '')
  if (relative === '' || relative.endsWith('/')) return exists(join(root, relative, 'index.html'))
  return (await exists(join(root, relative))) || exists(join(root, relative, 'index.html'))
}

const broken = []
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, 'utf8')
  for (const [, raw] of html.matchAll(ATTRIBUTE)) {
    let target = raw.startsWith(SITE_ORIGIN + BASE) ? raw.slice(SITE_ORIGIN.length) : raw
    if (target !== BASE && !target.startsWith(BASE_PATH)) continue
    if (target === `${BASE_PATH}404/`) continue
    target = target.split('#')[0].split('?')[0]
    if (!(await resolves(target))) broken.push(`${file}: ${raw}`)
  }
}

for (const entry of [BASE_PATH, PLAYGROUND_PATH, API_PATH]) {
  if (!(await resolves(entry))) broken.push(`entry point missing: ${entry}`)
}

if (broken.length) {
  console.error(`${broken.length} broken site links:\n${broken.join('\n')}`)
  process.exit(1)
}
console.log('Every site link resolves.')
