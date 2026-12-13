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

      // Pre-create the gift card as PENDING. It only becomes redeemable
      // (ISSUED) when the Stripe webhook confirms payment — a code seen
      // at checkout but never paid for must not be usable.
      const { error: insertError } = await supabase.from("gift_cards").insert({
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
        status: "PENDING",
      });

      if (insertError) {
        console.error("[checkout] gift_cards insert failed", insertError);
        return NextResponse.json(
          { error: "Could not create the gift card. Please try again." },
          { status: 500 }
        );
      }

      if (!process.env.STRIPE_SECRET_KEY) {
        // Local demo only: activate immediately so the flow can be tested.
        // Never do this in production — a missing key must not mint free cards.
        if (process.env.NODE_ENV !== "production") {
          await supabase
            .from("gift_cards")
            .update({ status: "ISSUED" })
            .eq("code", code)
            .eq("status", "PENDING");
          return NextResponse.json({
            url: `${siteUrl}/redeem?demo_gift_code=${code}`,
          });
        }
        return NextResponse.json(
          { error: "Payments are not configured. Please contact us." },
          { status: 500 }
        );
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
                // Never put the code here: the buyer gets it by email
                // only after payment is confirmed by the webhook.
                description: `${body.birdsCount} Step-Verified Pasture Birds — gift code emailed after payment`,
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
        payment_intent_data: {
          metadata: {
            order_type: "gift_card",
            gift_code: code,
          },
        },
        success_url: `${siteUrl}/redeem?purchased=1`,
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

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({
        url: `${siteUrl}/dashboard?welcome=1`,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email,
      customer_creation: "always",
      ...(body.saveCard
        ? { payment_intent_data: { setup_future_usage: "off_session" as const } }
        : {}),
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
      ],
      metadata: {
        order_type: "membership",
        tier_id: body.tierId,
        full_name: body.fullName,
        zip: body.zip,
        address: body.address,
        city: body.city,
        fulfillment: body.fulfillment,
        tier_name: body.tierName,
        save_card: body.saveCard ? "1" : "0",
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
