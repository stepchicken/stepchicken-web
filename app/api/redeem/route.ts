import { NextRequest, NextResponse } from "next/server";
import { isCaliforniaZip } from "@/lib/ca-zip";
import { getServiceSupabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = (body.code || "").trim().toUpperCase();

    if (!code.startsWith("GIFT-")) {
      return NextResponse.json({ error: "Invalid gift card format." }, { status: 400 });
    }

    if (!isCaliforniaZip(body.zip || "")) {
      return NextResponse.json(
        { error: "California ZIP code (90001–96162) is required for poultry fulfillment." },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();

    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const { data: card, error } = await supabase
        .from("gift_cards")
        .select("*")
        .eq("code", code)
        .single();

      if (error || !card) {
        return NextResponse.json({ error: "Gift card code not found." }, { status: 404 });
      }
      if (card.status !== "ISSUED") {
        return NextResponse.json(
          { error: `Gift card has already been ${card.status.toLowerCase()}.` },
          { status: 400 }
        );
      }

      await supabase
        .from("gift_cards")
        .update({
          status: "REDEEMED",
          activated_at: new Date().toISOString(),
          recipient_name: body.recipientName,
          recipient_email: body.recipientEmail,
          delivery_address_line1: body.address,
          delivery_city: body.city,
          delivery_zip_code: body.zip,
          fulfillment_mode: body.fulfillmentMode,
          first_chicken_custom_name: body.chickName,
          delivery_start_month: body.startMonth,
        })
        .eq("id", card.id);
    }

    return NextResponse.json({ ok: true, code });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Redemption error" },
      { status: 500 }
    );
  }
}
