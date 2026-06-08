import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'
import { mkdirSync } from 'fs'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(__dirname, '..', 'public', 'new-sections')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()

// Desktop view of new sections
const desk = await browser.newPage()
await desk.setViewportSize({ width: 1280, height: 900 })
await desk.goto('http://localhost:3000/optin', { waitUntil: 'networkidle', timeout: 30000 })
await desk.waitForTimeout(2000)
await desk.screenshot({ path: path.join(out, 'full-desk.png'), fullPage: true })
const stops = [9000, 9900, 10800, 11700, 12600]
for (let i = 0; i < stops.length; i++) {
  await desk.evaluate(y => window.scrollTo(0, y), stops[i])
  await desk.waitForTimeout(400)
  await desk.screenshot({ path: path.join(out, `desk-s${i+1}.png`) })
  console.log(`desk-s${i+1} saved (y=${stops[i]})`)
}

// Mobile view of new sections
const mob = await browser.newPage()
await mob.setViewportSize({ width: 390, height: 844 })
await mob.goto('http://localhost:3000/optin', { waitUntil: 'networkidle', timeout: 30000 })
await mob.waitForTimeout(2000)
const mobStops = [9000, 10000, 11000, 12000, 13000, 14000]
for (let i = 0; i < mobStops.length; i++) {
  await mob.evaluate(y => window.scrollTo(0, y), mobStops[i])
  await mob.waitForTimeout(400)
  await mob.screenshot({ path: path.join(out, `mob-s${i+1}.png`) })
  console.log(`mob-s${i+1} saved (y=${mobStops[i]})`)
}

await browser.close()
console.log('Done')
