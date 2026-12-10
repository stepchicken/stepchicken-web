import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { isCaliforniaZip } from "@/lib/ca-zip";
import { getServiceSupabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-10-28.acacia" as Stripe.LatestApiVersion,
});

function generateGiftCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let part1 = "";
  let part2 = "";
  for (let i = 0; i < 4; i++) {
    part1 += chars[Math.floor(Math.random() * chars.length)];
    part2 += chars[Math.floor(Math.random() * chars.length)];
  }
  return `GIFT-${part1}-${part2}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const supabase = getServiceSupabase();

    if (body.type === "gift_card") {
      const code = generateGiftCode();
      const amountCents = Math.round(Number(body.price) * 100);

      // Pre-create ISSUED gift card record (or finalize in webhook)
      await supabase.from("gift_cards").insert({
        code,
        card_tier: body.cardTier,
        delivery_type: body.deliveryType,
        initial_birds_count: body.birdsCount,
        remaining_birds_count: body.birdsCount,
        purchaser_email: body.purchaserEmail,
        purchaser_name: body.purchaserName,
        price_paid: body.price,
        recipient_name: body.recipientName,
        recipient_email: body.recipientEmail || null,
        gift_box_shipping_address: body.boxShippingAddress || null,
        gift_message: body.giftMessage || null,
        status: "ISSUED",
      });

      if (!process.env.STRIPE_SECRET_KEY) {
        return NextResponse.json({
          url: `${siteUrl}/redeem?demo_gift_code=${code}`,
        });
      }

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: body.purchaserEmail,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `StepChicken Holiday Gift Card — ${body.tierName}`,
                description: `Gift Code: ${code} (${body.birdsCount} Step-Verified Pasture Birds)`,
              },
              unit_amount: amountCents,
            },
            quantity: 1,
          },
        ],
        metadata: {
          order_type: "gift_card",
          gift_code: code,
        },
        success_url: `${siteUrl}/redeem?purchased=1&code=${code}`,
        cancel_url: `${siteUrl}/gift`,
      });

      return NextResponse.json({ url: session.url });
    }

    // Membership checkout
    if (!isCaliforniaZip(body.zip || "")) {
      return NextResponse.json(
        { error: "Membership fulfillment is currently exclusive to California ZIP codes." },
        { status: 400 }
      );
    }

    const discount = body.referralCode ? 40 : 0;
    const finalPrice = Math.max(0, Number(body.price) - discount);
    const coldChainFee = body.fulfillment === "cold_chain_48h" ? 18 * 12 : 0;

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({
        url: `${siteUrl}/dashboard?welcome=1`,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `StepChicken Annual Flock Membership (${body.tierName})`,
              description: "12 Step-Verified Heritage Chickens (6 Roasting Meat + 6 Slow-Simmering Soup)",
            },
            unit_amount: Math.round(finalPrice * 100),
          },
          quantity: 1,
        },
        ...(coldChainFee > 0
          ? [
              {
                price_data: {
                  currency: "usd",
                  product_data: {
                    name: "48-Hour CA Cold-Chain Delivery",
                    description: "12 deliveries × $18 (insulated box + double gel packs)",
                  },
                  unit_amount: coldChainFee * 100,
                },
                quantity: 1,
              },
            ]
          : []),
      ],
      metadata: {
        order_type: "membership",
        tier_id: body.tierId,
        full_name: body.fullName,
        zip: body.zip,
        address: body.address,
        city: body.city,
        fulfillment: body.fulfillment,
        frequency: body.frequency,
      },
      success_url: `${siteUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/#pricing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
