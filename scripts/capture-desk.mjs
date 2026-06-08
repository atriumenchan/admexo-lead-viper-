import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'
import { mkdirSync } from 'fs'
const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function snap(url, folder, label) {
  mkdirSync(folder, { recursive: true })
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })
  await page.waitForTimeout(2000)
  await page.screenshot({ path: path.join(folder, `${label}-full.png`), fullPage: true })
  const stops = [0, 900, 1800, 2700, 3600, 4500, 5400, 6300, 7200, 8100]
  for (let i = 0; i < stops.length; i++) {
    await page.evaluate(y => window.scrollTo(0, y), stops[i])
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(folder, `${label}-s${i+1}.png`) })
    console.log(`${label}-s${i+1} saved`)
  }
  await browser.close()
}

const base = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
await snap('http://localhost:3000/optin', path.join(base, 'desk-local'), 'local')
console.log('Done')
