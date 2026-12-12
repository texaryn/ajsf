import { cp, rm, stat } from 'node:fs/promises'
import { API_MOUNT, PLAYGROUND_MOUNT } from '../site.config.mjs'

const out = 'dist/site'
const sources = { docs: 'website/dist', demo: 'dist/demo', api: 'dist/demo/api' }

for (const [name, path] of Object.entries(sources)) {
  try {
    await stat(path)
  } catch {
    const hint = name === 'docs' ? 'npm --prefix website run build' : 'npm run build:demo'
    throw new Error(`${path} is missing: run ${hint} first`)
  }
}

await rm(out, { recursive: true, force: true })
await cp(sources.docs, out, { recursive: true })
await cp(sources.demo, `${out}/${PLAYGROUND_MOUNT}`, {
  recursive: true,
  filter: (source) => !source.startsWith(sources.api) && !source.endsWith('/llms.txt'),
})
await cp(sources.api, `${out}/${API_MOUNT}`, { recursive: true })
console.log(`Composed ${out}: docs at the root, playground at ${PLAYGROUND_MOUNT}/, API reference at ${API_MOUNT}/`)
