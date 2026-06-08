import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pub = path.join(__dirname, '..', 'public', 'ref2')

const { mkdirSync } = await import('fs')
mkdirSync(pub, { recursive: true })

const browser = await chromium.launch()

// ── MOBILE full-page detailed crop ──────────────────────────────────────────
const mobile = await browser.newPage()
await mobile.setViewportSize({ width: 390, height: 844 })
await mobile.goto('https://aileadbundle.com/optin', { waitUntil: 'networkidle', timeout: 60000 })
await mobile.waitForTimeout(3000)

// Full page
await mobile.screenshot({ path: path.join(pub, 'mob-full.png'), fullPage: true })
console.log('mob-full saved')

// Section crops — scroll 600px at a time
const scrollStops = [0, 600, 1200, 1800, 2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600]
for (let i = 0; i < scrollStops.length; i++) {
  await mobile.evaluate(y => window.scrollTo(0, y), scrollStops[i])
  await mobile.waitForTimeout(800)
  await mobile.screenshot({ path: path.join(pub, `mob-s${i + 1}.png`) })
  console.log(`mob-s${i + 1} saved (y=${scrollStops[i]})`)
}

// ── DESKTOP full-page ────────────────────────────────────────────────────────
const desk = await browser.newPage()
await desk.setViewportSize({ width: 1280, height: 900 })
await desk.goto('https://aileadbundle.com/optin', { waitUntil: 'networkidle', timeout: 60000 })
await desk.waitForTimeout(3000)
await desk.screenshot({ path: path.join(pub, 'desk-full.png'), fullPage: true })
console.log('desk-full saved')

const deskStops = [0, 900, 1800, 2700, 3600, 4500, 5400]
for (let i = 0; i < deskStops.length; i++) {
  await desk.evaluate(y => window.scrollTo(0, y), deskStops[i])
  await desk.waitForTimeout(800)
  await desk.screenshot({ path: path.join(pub, `desk-s${i + 1}.png`) })
  console.log(`desk-s${i + 1} saved (y=${deskStops[i]})`)
}

await browser.close()
console.log('Done — all reference screenshots in public/ref2/')
