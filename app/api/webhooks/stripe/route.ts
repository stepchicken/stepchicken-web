import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServiceSupabase } from "@/lib/supabase";
import { sendEmail } from "@/lib/email";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-10-28.acacia" as Stripe.LatestApiVersion,
});

function giftCodeEmailHtml(code: string, recipientName: string): string {
  return `
  <div style="font-family: Georgia, 'Times New Roman', serif; color: #2f3a2e; max-width: 560px; margin: 0 auto; padding: 24px; background: #faf6ee;">
    <h1 style="font-size: 22px; margin: 0 0 16px;">Your Step Chicken gift card 🎁</h1>
    <p>Thank you for your purchase! Your gift card is paid and activated.
    ${recipientName ? `It's ready to give to <strong>${recipientName}</strong>.` : ""}</p>
    <p style="font-size: 20px; letter-spacing: 1px; background: #fff; border: 1px dashed #b89b4e; border-radius: 12px; padding: 16px; text-align: center;">
      <strong>${code}</strong>
    </p>
    <p>The recipient redeems it at
    <a href="https://stepchicken.com/redeem">stepchicken.com/redeem</a> —
    each chicken wears a step-counting leg ring and is harvested only after
    walking <strong>1,000,000 steps</strong>, one a month, first delivery
    spring 2027. Keep this code safe: whoever holds it can redeem it.</p>
    <hr style="border: none; border-top: 1px solid #d8cfb8; margin: 24px 0;" />
    <p>感谢您的购买！礼品卡已付款并激活。
    ${recipientName ? `可以送给 <strong>${recipientName}</strong> 了。` : ""}</p>
    <p>收礼人在 <a href="https://stepchicken.com/redeem">stepchicken.com/redeem</a>
    输入上面的兑换码即可激活：每只鸡戴计步脚环、走满
    <strong>1,000,000 步</strong>才出栏，每月一只，2027 年春季首批交付。
    请保管好兑换码——持有它的人就能兑换。</p>
    <p style="color: #7a7263; font-size: 13px; margin-top: 24px;">
    Step Chicken · 霸王别鸡生态园 · Rowland Heights, CA<br/>
    Questions? Just reply to this email.</p>
  </div>`;
}

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const payload = await req.text();
  const sig = req.headers.get("stripe-signature") || "";

  let event: Stripe.Event;
  try {
    if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET not set");
    event = stripe.webhooks.constructEvent(payload, sig, secret);
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object as Stripe.Checkout.Session;

    // Gift card: activate only now that Stripe confirms payment.
    // The PENDING guard makes this idempotent on webhook retries —
    // only the run that actually flips the status sends the code email.
    if (
      session.metadata?.order_type === "gift_card" &&
      session.metadata.gift_code &&
      session.payment_status === "paid"
    ) {
      const supabase = getServiceSupabase();
      const { data: activated, error } = await supabase
        .from("gift_cards")
        .update({
          status: "ISSUED",
          stripe_payment_intent_id: session.payment_intent
            ? String(session.payment_intent)
            : null,
        })
        .eq("code", session.metadata.gift_code)
        .eq("status", "PENDING")
        .select("code, purchaser_email, recipient_name");

      if (error) {
        console.error("[webhook] gift card activation failed", error);
        // Non-200 so Stripe retries — the buyer paid and must get the code.
        return NextResponse.json({ error: "Activation failed" }, { status: 500 });
      }

      if (activated && activated.length > 0) {
        const card = activated[0];
        const to = session.customer_email || card.purchaser_email;
        if (to) {
          try {
            await sendEmail(
              to,
              "Your Step Chicken gift card code 🎁 您的礼品卡兑换码",
              giftCodeEmailHtml(card.code, card.recipient_name || "")
            );
          } catch (emailErr) {
            console.error("[webhook] gift code email failed", to, emailErr);
          }
        }
      }
    }

    if (session.metadata?.order_type === "membership" && session.customer_email) {
      const supabase = getServiceSupabase();
      let paymentMethodId: string | null = null;
      if (session.payment_intent) {
        try {
          const pi = await stripe.paymentIntents.retrieve(String(session.payment_intent));
          paymentMethodId = pi.payment_method ? String(pi.payment_method) : null;
        } catch {}
      }
      await supabase.from("members").upsert(
        {
          email: session.customer_email,
          full_name: session.metadata.full_name || null,
          tier_id: session.metadata.tier_id || null,
          tier_name: session.metadata.tier_name || null,
          zip: session.metadata.zip || null,
          address: session.metadata.address || null,
          city: session.metadata.city || null,
          initial_fulfillment: session.metadata.fulfillment || null,
          frequency: session.metadata.frequency || null,
          stripe_customer_id: session.customer ? String(session.customer) : null,
          stripe_payment_method_id: session.metadata.save_card === "1" ? paymentMethodId : null,
          card_saved_consent: session.metadata.save_card === "1",
        },
        { onConflict: "email" }
      );
    }
  }

  return NextResponse.json({ received: true });
}
