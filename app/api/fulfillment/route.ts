import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServiceSupabase } from "@/lib/supabase";
import { currentWindow, monthKey } from "@/lib/windows";
import { sendEmail } from "@/lib/email";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-10-28.acacia" as Stripe.LatestApiVersion,
});

const COLD_CHAIN_FEE_CENTS = 1800;

// Identify the member from the Supabase Auth access token sent by the dashboard.
async function memberFromRequest(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const supabase = getServiceSupabase();
  const { data } = await supabase.auth.getUser(token);
  if (!data.user?.email) return null;
  const { data: member } = await supabase.from("members").select("*").eq("email", data.user.email).single();
  return member;
}

export async function GET(req: NextRequest) {
  const member = await memberFromRequest(req);
  if (!member) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from("monthly_fulfillments")
    .select("*")
    .eq("member_email", member.email)
    .order("month", { ascending: false })
    .limit(6);
  return NextResponse.json({
    member: { email: member.email, birds_remaining: member.birds_remaining, card_saved: !!member.stripe_payment_method_id },
    reservations: data || [],
    window: currentWindow(),
  });
}

export async function POST(req: NextRequest) {
  const member = await memberFromRequest(req);
  if (!member) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const body = await req.json();
  const method = body.method as string;
  if (!["cold_chain_48h", "farm_pickup", "restaurant_dine_in"].includes(method)) {
    return NextResponse.json({ error: "Invalid method" }, { status: 400 });
  }

  const win = currentWindow();
  if (!win) return NextResponse.json({ error: "No reservation window is open right now" }, { status: 400 });

  const supabase = getServiceSupabase();
  const month = monthKey(new Date());

  let status = "reserved";
  let feeCents = 0;
  let paymentIntentId: string | null = null;

  if (method === "cold_chain_48h") {
    if (!member.stripe_customer_id || !member.stripe_payment_method_id || !member.card_saved_consent) {
      return NextResponse.json(
        { error: "No saved card on file. Cold-chain delivery needs a saved card, or choose pickup / dine-in." },
        { status: 400 }
      );
    }
    feeCents = COLD_CHAIN_FEE_CENTS;
    try {
      const pi = await stripe.paymentIntents.create({
        amount: feeCents,
        currency: "usd",
        customer: member.stripe_customer_id,
        payment_method: member.stripe_payment_method_id,
        off_session: true,
        confirm: true,
        description: `StepChicken cold-chain delivery fee — ${month} window ${win.window}`,
        metadata: { order_type: "cold_chain_fee", member_email: member.email, month },
      });
      paymentIntentId = pi.id;
      status = pi.status === "succeeded" ? "charged" : "charge_failed";
      if (status !== "charged") {
        return NextResponse.json({ error: "Card charge did not go through. Please update your card or choose pickup." }, { status: 402 });
      }
    } catch {
      return NextResponse.json({ error: "Card charge failed. Please update your card or choose pickup." }, { status: 402 });
    }
  }

  const { error } = await supabase.from("monthly_fulfillments").upsert(
    {
      member_email: member.email,
      month,
      window_id: win.window,
      method,
      status,
      fee_cents: feeCents,
      stripe_payment_intent_id: paymentIntentId,
    },
    { onConflict: "member_email,month" }
  );
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const methodLabel =
    method === "cold_chain_48h"
      ? "48-hour CA cold-chain delivery ($18 charged to your saved card)"
      : method === "farm_pickup"
      ? "farm pickup (free, +12 pasture eggs)"
      : "dine-in at Bawang Bieji Eco Farm (cooking fee $18–$28 at the restaurant)";
  await sendEmail(
    member.email,
    `StepChicken: ${month} bird reserved — ${methodLabel.split(" (")[0]}`,
    `<p>Your StepChicken bird for ${month} (window ${win.window}) is reserved.</p><p>Fulfillment: <b>${methodLabel}</b>.</p><p>Harvest batch: the Tuesday after this window closes; cold-chain ships Wednesday for 48-hour delivery.</p>`
  );

  return NextResponse.json({ ok: true, month, window_id: win.window, method, status });
}
