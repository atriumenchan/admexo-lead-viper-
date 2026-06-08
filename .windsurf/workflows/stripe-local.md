---
description: Test Stripe webhooks locally using Stripe CLI
---

## Prerequisites

Install Stripe CLI: https://stripe.com/docs/stripe-cli#install

```powershell
# Windows (scoop)
scoop install stripe

# OR download directly from:
# https://github.com/stripe/stripe-cli/releases/latest
```

## Step 1 — Login to Stripe CLI

```powershell
stripe login
```

Follow the browser prompt to authenticate with your Stripe account.

## Step 2 — Forward webhooks to local dev server

Run this in a **separate terminal** while `npx next dev` is running:

```powershell
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Stripe CLI will print a **webhook signing secret** like:
```
> Ready! Your webhook signing secret is whsec_abc123...
```

## Step 3 — Update .env.local with the real signing secret

Replace the placeholder in `.env.local`:

```
STRIPE_WEBHOOK_SECRET=whsec_abc123...  # ← paste the value from Step 2
```

Then **restart the dev server** so the new value loads:

```powershell
# Stop current dev server (Ctrl+C), then:
npx next dev --port 3000
```

## Step 4 — Trigger a test payment

1. Go to http://localhost:3000/optin
2. Click any **BUY NOW** button
3. Fill the form → Continue to Checkout
4. On the checkout page click **Pay with Stripe**
5. On Stripe's test page use card: **4242 4242 4242 4242** · Any future date · Any CVC
6. Complete payment → you should be redirected to `/thank-you`

## Step 5 — Verify in Supabase

Check these tables updated correctly:
- `leads` → `converted = true`
- `orders` → `status = 'completed'`
- `webhook_events` → new row with `processed = true`

## Production (Vercel Deployment)

After deploying to Vercel:

1. Go to https://dashboard.stripe.com/test/webhooks
2. Click **Add endpoint**
3. URL: `https://your-vercel-domain.vercel.app/api/webhooks/stripe`
4. Events to select:
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
   - `charge.refunded`
5. Copy the **Signing secret** (whsec_...)
6. Add to Vercel environment variables as `STRIPE_WEBHOOK_SECRET`

## Test Cards (Stripe test mode)

| Card | Result |
|------|--------|
| 4242 4242 4242 4242 | ✅ Success |
| 4000 0000 0000 0002 | ❌ Declined |
| 4000 0025 0000 3155 | 🔐 3D Secure required |
