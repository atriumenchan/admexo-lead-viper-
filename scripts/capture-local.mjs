import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'
import { mkdirSync } from 'fs'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(__dirname, '..', 'public', 'local-snap')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:3000/optin', { waitUntil: 'networkidle', timeout: 30000 })
await page.waitForTimeout(2000)

await page.screenshot({ path: path.join(out, 'mob-full.png'), fullPage: true })
console.log('mob-full saved')

const stops = [0, 800, 1600, 2400, 3200, 4000, 4800, 5600, 6400, 7200, 8000]
for (let i = 0; i < stops.length; i++) {
  await page.evaluate(y => window.scrollTo(0, y), stops[i])
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(out, `s${i+1}.png`) })
  console.log(`s${i+1} saved (y=${stops[i]})`)
}

await browser.close()
console.log('Done')
