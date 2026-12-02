/*
  Warm Vercel's cache near the visitors after a deploy.

    npm run build && git push      (Vercel deploys the pushed build)
    npm run warm                   (from a computer in India, while or after Vercel deploys)

  Vercel keeps copies of the site in data centres near its visitors, but after every deploy those
  copies start empty: the first visitor near Mumbai to ask for each photo waits for it to come from
  further away (measured on kiranadate.com, 2026-12-02: about 1 s before a photo starts). This
  script asks for every page, photo, clip and code file once, so the nearest data centre has them
  before real visitors do. Run it from India: it warms the data centre nearest to where it runs.

  It first waits until the live site serves this build (the same main script name as dist/index.html,
  up to 20 minutes), so it never warms the old one. `npm run warm -- --now` skips the wait.
  Photos are warmed in AVIF (what phones and current browsers load); WebP copies, used only by old
  browsers, are left out. About 45 MB in all. It only reads; nothing on the site changes.
*/
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const SITE = (process.env.SITE || 'https://kiranadate.com').replace(/\/$/, '')
const PARALLEL = 6
const now = process.argv.includes('--now')

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('No dist/ build. Run `npm run build` first.')
  process.exit(1)
}

const mainScript = (html) => (html.match(/assets\/index-[A-Za-z0-9_-]+\.js/) || [])[0]
const local = mainScript(fs.readFileSync(path.join(dist, 'index.html'), 'utf8'))

// Wait for Vercel to serve this build.
if (!now) {
  const until = Date.now() + 20 * 60 * 1000
  for (;;) {
    let live = null
    try {
      live = mainScript(await (await fetch(`${SITE}/?warm=${Date.now()}`, { cache: 'no-store' })).text())
    } catch {}
    if (live === local) break
    if (Date.now() > until) {
      console.error(`The live site still serves ${live || 'nothing readable'}, not this build (${local}). Deploy first, or run with --now.`)
      process.exit(1)
    }
    process.stdout.write(`Waiting for ${SITE} to serve this build (live: ${live || '?'})…\r`)
    await new Promise((r) => setTimeout(r, 15000))
  }
  console.log(`${SITE} serves this build (${local}).`)
}

// Everything to warm, as site paths.
const files = (dir, keep = () => true) => {
  const out = []
  const walk = (d) => {
    if (!fs.existsSync(d)) return
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name)
      if (e.isDirectory()) walk(p)
      else if (keep(e.name)) out.push('/' + path.relative(dist, p).split(path.sep).join('/'))
    }
  }
  walk(path.join(dist, dir))
  return out
}
const pages = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const list = [
  ...new Set([
    ...pages,
    ...files('assets'),
    ...files('img', (n) => n.endsWith('.avif')),
    ...files('ambient'),
    ...files('film'),
  ]),
]

// Fetch each once, a few at a time, reading the whole file so the data centre stores it.
const tally = { HIT: 0, MISS: 0, STALE: 0, other: 0, failed: 0 }
const failed = []
let bytes = 0
let done = 0
const started = Date.now()
const queue = [...list]
async function worker() {
  for (let url; (url = queue.shift()); ) {
    try {
      const res = await fetch(SITE + encodeURI(url))
      const body = await res.arrayBuffer()
      bytes += body.byteLength
      const state = res.headers.get('x-vercel-cache') || 'other'
      if (!res.ok) {
        tally.failed++
        failed.push(`${res.status} ${url}`)
      } else tally[state in tally ? state : 'other']++
    } catch (err) {
      tally.failed++
      failed.push(`error ${url}`)
    }
    done++
    if (done % 25 === 0 || done === list.length) process.stdout.write(`Warmed ${done} of ${list.length}…\r`)
  }
}
await Promise.all(Array.from({ length: PARALLEL }, worker))
console.log(`\nWarmed ${list.length} files (${(bytes / 1048576).toFixed(1)} MB) in ${Math.round((Date.now() - started) / 1000)} s.`)
console.log(`Were already cached: ${tally.HIT + tally.STALE}; now cached: ${tally.MISS}; not cacheable (pages): ${tally.other}; failed: ${tally.failed}.`)
if (failed.length) {
  console.log(`Failed (a file of this build the live site does not have: deploy, then run again):\n  ${failed.slice(0, 30).join('\n  ')}`)
  process.exitCode = 1
}
