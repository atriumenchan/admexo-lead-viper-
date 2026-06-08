import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'final-test')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()

// Checkout - gold page
const p1 = await browser.newPage()
await p1.setViewportSize({ width: 1280, height: 900 })
await p1.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' })
await p1.evaluate(() => {
  sessionStorage.setItem('lead_first_name', 'Alex')
  sessionStorage.setItem('lead_email', 'alex@example.com')
  sessionStorage.setItem('lead_mobile', '+1 202 555 0101')
  sessionStorage.setItem('lead_id', '0ba94af8-553b-4f57-867c-b8272960aa2a')
})
await p1.goto('http://localhost:3000/checkout?tier=gold&lead_id=0ba94af8-553b-4f57-867c-b8272960aa2a', { waitUntil: 'load', timeout: 30000 })
await p1.waitForTimeout(1500)
await p1.screenshot({ path: path.join(out, 'checkout-gold.png') })
console.log('checkout-gold saved')

// Check both bumps
await p1.getByRole('checkbox').first().click()
await p1.getByRole('checkbox').nth(1).click()
await p1.waitForTimeout(400)
await p1.screenshot({ path: path.join(out, 'checkout-gold-both-bumps.png') })
console.log('checkout-gold-both-bumps saved')
await p1.close()

// Thank you page
const p2 = await browser.newPage()
await p2.setViewportSize({ width: 1280, height: 900 })
await p2.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' })
await p2.evaluate(() => sessionStorage.setItem('lead_first_name', 'Alex'))
await p2.goto('http://localhost:3000/thank-you?session_id=cs_test_demo12345678', { waitUntil: 'load', timeout: 30000 })
await p2.waitForTimeout(1500)
await p2.screenshot({ path: path.join(out, 'thank-you.png'), fullPage: true })
console.log('thank-you saved')
await p2.close()

await browser.close()
console.log('Done')
