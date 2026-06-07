import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pub = path.join(__dirname, '..', 'public')

const browser = await chromium.launch()

async function capture(url, prefix) {
  const page = await browser.newPage()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: path.join(pub, `${prefix}-mobile-full.png`), fullPage: true })
  console.log(`${prefix} mobile full saved`)

  // Sections at mobile
  const offsets = [0, 900, 1800, 2700, 3600, 4500, 5400]
  for (let i = 0; i < offsets.length; i++) {
    await page.evaluate(y => window.scrollTo(0, y), offsets[i])
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(pub, `${prefix}-m${i+1}.png`) })
    console.log(`${prefix}-m${i+1} saved`)
  }
  await page.close()
}

await capture('https://aileadbundle.com/optin', 'live')

await browser.close()
console.log('Done — check public/ref-* vs public/ours-*')
