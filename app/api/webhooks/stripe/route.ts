import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServiceSupabase } from "@/lib/supabase";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-10-28.acacia" as Stripe.LatestApiVersion,
});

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

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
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
