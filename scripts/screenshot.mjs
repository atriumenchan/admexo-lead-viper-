import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const URL = 'https://aileadbundle.com/optin'
const pub = path.join(__dirname, '..', 'public')

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1280, height: 900 })
await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })
await page.waitForTimeout(3000)

// Full page at 1280
await page.screenshot({ path: path.join(pub, 'ref-full.png'), fullPage: true })
console.log('Full desktop saved')

// Section crops — scroll to each offset and capture a viewport-height window
const sections = [
  { name: 's1-hero',        y: 0    },
  { name: 's2-stats',       y: 900  },
  { name: 's3-checklist',   y: 1800 },
  { name: 's4-whatyouget',  y: 2700 },
  { name: 's5-bonuses',     y: 3600 },
  { name: 's6-testimonials',y: 4500 },
  { name: 's7-pricing',     y: 5400 },
  { name: 's8-faq-footer',  y: 6300 },
]

for (const s of sections) {
  await page.evaluate(y => window.scrollTo(0, y), s.y)
  await page.waitForTimeout(400)
  await page.screenshot({ path: path.join(pub, `ref-${s.name}.png`) })
  console.log(`Saved ref-${s.name}.png`)
}

await browser.close()
console.log('Done.')
