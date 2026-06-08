import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'checkout-test')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()

for (const tier of ['basic', 'silver', 'gold']) {
  const p = await browser.newPage()
  await p.setViewportSize({ width: 1280, height: 900 })
  // Seed sessionStorage before navigating
  await p.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' })
  await p.evaluate(() => {
    sessionStorage.setItem('lead_first_name', 'Test User')
    sessionStorage.setItem('lead_email', 'test@example.com')
    sessionStorage.setItem('lead_mobile', '+1 202 555 1234')
  })
  await p.goto(`http://localhost:3000/checkout?tier=${tier}&lead_id=test`, { waitUntil: 'load', timeout: 30000 })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: path.join(out, `${tier}-clean.png`), fullPage: false })
  console.log(`${tier} clean saved`)

  // Check bump1
  await p.getByRole('checkbox').first().click()
  await p.waitForTimeout(300)
  await p.screenshot({ path: path.join(out, `${tier}-bump1.png`), fullPage: false })
  console.log(`${tier} bump1 saved`)

  // Check bump2 also
  await p.getByRole('checkbox').nth(1).click()
  await p.waitForTimeout(300)
  await p.screenshot({ path: path.join(out, `${tier}-both.png`), fullPage: false })
  console.log(`${tier} both saved`)
  await p.close()
}

await browser.close()
console.log('Done')
