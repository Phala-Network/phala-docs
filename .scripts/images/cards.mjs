// The docs home banner (light, dark) and the share card, in the frame of the site's share cards (og-card.tsx).
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
const b64 = (p) => readFileSync(p).toString('base64')
const helix = `data:image/png;base64,${b64('/docs/.scripts/images/helix.png')}`
const logo = `data:image/svg+xml;base64,${b64('/docs/.scripts/images/logo.svg')}`
const css = `@font-face{font-family:D;src:url(data:font/woff2;base64,${b64('/docs/fonts/exa/ABCDiatype-Regular.woff2')})}@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('/docs/fonts/exa/ABCArizonaFlare-Regular.woff2')})}*{margin:0;box-sizing:border-box}body{font-family:D;color:#292e29}`
const cards = {
  'phala-docs-og': [1200, 630, 1, `<div style="width:1200px;height:630px;background:#f8faf8;padding:32px"><div style="height:100%;background:#fff;border:1px solid #cfd4cd;position:relative;overflow:hidden"><img src="${helix}" style="position:absolute;left:442px;top:17px;width:690px"><img src="${logo}" style="position:absolute;left:48px;top:44px;height:44px"><div style="position:absolute;left:48px;bottom:72px;width:520px"><div style="font:400 88px/1.04 A">Docs</div><div style="font-size:28px;line-height:1.3;color:#5d655e;margin-top:18px">Build, deploy and verify<br>private AI and apps.</div></div></div></div>`],
}
for (const [t, bg, ink, muted, line] of [['light', '#ffffff', '#292e29', '#5d655e', '#cfd4cd'], ['dark', '#151815', '#eef1ee', '#a5aca6', '#3b413c']])
  cards[`docs-home-${t}`] = [1200, 400, 2, `<div style="width:1200px;height:400px;background:${bg};border:1px solid ${line};position:relative;overflow:hidden;color:${ink}"><img src="${helix}" style="position:absolute;width:760px;left:470px;top:-92px;${t === 'dark' ? 'filter:brightness(1.15) drop-shadow(0 0 .6px #cfd4cd) drop-shadow(0 0 .6px #cfd4cd)' : ''}"><div style="position:absolute;left:56px;bottom:56px;width:560px"><div style="font:400 72px/1.04 A">Phala docs</div><div style="font-size:26px;line-height:1.35;color:${muted};margin-top:16px">Build, deploy and verify<br>private AI and apps.</div></div></div>`]
const b = await chromium.launch()
for (const [n, [w, h, dpr, html]] of Object.entries(cards)) {
  const p = await b.newPage({ deviceScaleFactor: dpr, viewport: { width: w, height: h } })
  await p.setContent(`<style>${css}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200)
  await p.screenshot({ path: `out/${n}.png` }); await p.close()
}
await b.close()
