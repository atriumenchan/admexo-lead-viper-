import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pub = path.join(__dirname, '..', 'public', 'ref2')
const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('https://aileadbundle.com/optin', { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(3000)
const stops = [10600, 11200, 11800, 12400, 13000, 13600]
for (let i = 0; i < stops.length; i++) {
  await page.evaluate(y => window.scrollTo(0, y), stops[i])
  await page.waitForTimeout(800)
  await page.screenshot({ path: path.join(pub, `mob-s${i + 19}.png`) })
  console.log(`mob-s${i+19} saved (y=${stops[i]})`)
}
await browser.close()
