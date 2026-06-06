import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { checkoutSchema } from '@/lib/validations'

const TIER_PRICES: Record<string, { cents: number; name: string; priceId: () => string }> = {
  basic: {
    cents: 300,
    name: 'Admexo Viper Lead Engine — Basic (One Time Fee)',
    priceId: () => process.env.STRIPE_PRICE_BASIC || '',
  },
  silver: {
    cents: 900,
    name: 'Admexo Viper Lead Engine — Silver (One Time Fee)',
    priceId: () => process.env.STRIPE_PRICE_SILVER || '',
  },
  gold: {
    cents: 1500,
    name: 'Admexo Viper Lead Engine — Gold (One Time Fee)',
    priceId: () => process.env.STRIPE_PRICE_GOLD || '',
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = checkoutSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { tier, lead_id, bump_funnel_copy, bump_ai_prompts } = parsed.data
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    const supabase = await createServiceClient()

    // Fetch the lead to get email
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('email, first_name, last_name')
      .eq('id', lead_id)
      .single()

    if (leadError || !lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
    }

    // Build line items
    const tierConfig = TIER_PRICES[tier]
    const lineItems: { price_data: { currency: string; product_data: { name: string }; unit_amount: number }; quantity: number }[] = [
      {
        price_data: {
          currency: 'usd',
          product_data: { name: tierConfig.name },
          unit_amount: tierConfig.cents,
        },
        quantity: 1,
      },
    ]

    let totalCents = tierConfig.cents

    if (bump_funnel_copy) {
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: { name: 'AI Funnel Copy Creation Agent (Order Bump)' },
          unit_amount: 1200,
        },
        quantity: 1,
      })
      totalCents += 1200
    }

    if (bump_ai_prompts) {
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: { name: 'AI Prompts That Build Your Offer For Me (Order Bump)' },
          unit_amount: 1700,
        },
        quantity: 1,
      })
      totalCents += 1700
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${siteUrl}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout?tier=${tier}`,
      customer_email: lead.email,
      allow_promotion_codes: true,
      metadata: {
        lead_id,
        tier,
        bump_funnel_copy: bump_funnel_copy ? 'true' : 'false',
        bump_ai_prompts: bump_ai_prompts ? 'true' : 'false',
      },
    })

    // Insert pending order
    await supabase.from('orders').insert({
      lead_id,
      stripe_session_id: session.id,
      tier,
      amount_cents: totalCents,
      status: 'pending',
      bump_funnel_copy: bump_funnel_copy || false,
      bump_ai_prompts: bump_ai_prompts || false,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('Checkout error:', err)
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
