/* Draws public/og/*.png, the pictures a link to a page is shown with: the page's title
 * beside a shot of the app. Run by hand after a title or a shot changes:
 *
 *   CHROME=/path/to/chrome node scripts/make-cards.mjs
 *
 * The cards are committed. */
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import { transformSync } from 'esbuild'

const read = (file) => import('data:text/javascript,' + encodeURIComponent(transformSync(readFileSync(file, 'utf8'), { loader: 'ts' }).code))
const { FEATURES } = await read('src/data/features.ts')
const { GUIDES } = await read('src/data/site.ts')

const chrome = process.env.CHROME ?? 'google-chrome'
const at = mkdtempSync(join(tmpdir(), 'cards-'))
const here = new URL('../public/', import.meta.url).href
mkdirSync('public/og', { recursive: true })

const cards = [
  { name: 'default', title: 'One conversation runs all your coding agents', shot: 'session' },
  ...FEATURES.map((f) => ({ name: f.slug, title: f.heading, shot: f.shot, phone: f.phone })),
  ...GUIDES.map((g) => ({ name: g.slug, title: g.title })),
]
for (const { name, title, shot, phone } of cards) {
  const page = join(at, `${name}.html`)
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Geist; font-weight: 100 900; src: url("${here}fonts/Geist.woff2"); }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: Geist; color: #17191d;
  background: radial-gradient(60% 80% at 0 0, rgba(142,176,236,.8), transparent 72%), radial-gradient(50% 70% at 0 100%, rgba(244,206,176,.7), transparent 72%), radial-gradient(60% 80% at 100% 100%, rgba(160,212,208,.6), transparent 72%), #e9ebef; }
.brand { position: absolute; left: 64px; top: 56px; display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 620; letter-spacing: -.015em; }
h1 { position: absolute; left: 64px; bottom: 60px; width: ${shot ? 500 : 980}px; margin: 0; font-weight: 620; letter-spacing: -.04em; line-height: 1.04; font-size: ${shot ? 58 : 92}px; text-wrap: balance; }
img.shot { position: absolute; left: 620px; top: ${phone ? 64 : 92}px; ${phone ? 'width: 420px; left: 700px; border-radius: 54px' : 'height: 760px; border-radius: 20px'}; box-shadow: 0 0 0 1px rgba(18,22,30,.12), 0 30px 80px rgba(24,34,56,.3); }
</style><div class="brand"><img src="${here}icon-192.png" width="52">cowork-deck</div><h1>${title}</h1>${shot ? `<img class="shot" src="${here}img/${shot}-light.webp">` : ''}`)
  const png = join(at, `${name}.png`)
  spawnSync(chrome, ['--headless', '--no-sandbox', '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${png}`, `file://${page}`], { stdio: 'ignore' })
  await sharp(png).png({ palette: true, quality: 92 }).toFile(`public/og/${name}.png`)
}
console.log(`${cards.length} cards`)
