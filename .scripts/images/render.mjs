import { chromium } from 'playwright-core'
import { diagrams } from './diagrams.mjs'
import { themes } from './kit.mjs'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
const f = (n) => readFileSync(`/docs/${/Regular/.test(n) ? 'fonts/exa' : '.scripts/images/fonts'}/${n}`).toString('base64')
const css = [['D', 400, 'ABCDiatype-Regular'], ['D', 500, 'ABCDiatype-Medium'], ['D', 700, 'ABCDiatype-Bold'], ['A', 400, 'ABCArizonaFlare-Regular']].map(([n, w, x]) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${f(x + '.woff2')})}`).join('')
mkdirSync('out', { recursive: true })
const b = await chromium.launch()
const only = process.argv[2]
const jobs = []
for (const [name, d] of Object.entries(diagrams)) for (const t of ['light', 'dark']) if (!only || only.split(',').includes(name)) jobs.push([name, d, t])
await Promise.all([0, 1, 2, 3].map(async (k) => {
  const p = await b.newPage({ deviceScaleFactor: 2.5, viewport: { width: 800, height: 600 } })
  for (const [name, d, t] of jobs.filter((_, i) => i % 4 === k)) {
    const vars = Object.entries(themes[t]).map(([a, c]) => `--${a}:${c}`).join(';')
    await p.setContent(`<style>${css}*{margin:0}body{background:transparent;font-family:D;${vars}}svg{display:block}</style>${d.svg()}`)
    await p.evaluate(() => document.fonts.ready)
    // Text that leaves the canvas or runs out of its box is a layout error.
    const bad = await p.evaluate(({ w, h }) => [...document.querySelectorAll('text')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -0.5 || r.right > w + 0.5 || r.top < -2 || r.bottom > h + 3) }).map((e) => e.textContent), d)
    if (bad.length && t === 'light') console.log(name, 'out of canvas:', bad)
    await p.locator('svg').screenshot({ path: `out/${name}-${t}.png`, omitBackground: true })
  }
}))
await b.close()
