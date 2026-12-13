import { NextRequest, NextResponse } from "next/server";
import { isCaliforniaZip } from "@/lib/ca-zip";
import { getServiceSupabase } from "@/lib/supabase";
import { sendEmail } from "@/lib/email";

function welcomeEmailHtml(name: string): string {
  const greeting = name ? `Hi ${name},` : "Hi there,";
  const greetingZh = name ? `${name}，您好：` : "您好：";
  return `
  <div style="font-family: Georgia, 'Times New Roman', serif; color: #2f3a2e; max-width: 560px; margin: 0 auto; padding: 24px; background: #faf6ee;">
    <h1 style="font-size: 22px; margin: 0 0 16px;">Welcome to Step Chicken 🐔</h1>
    <p>${greeting}</p>
    <p>Your gift card has been redeemed — you're now a Step Chicken member.
    Each of your chickens wears a step-counting leg ring on our pasture and is
    harvested only after walking <strong>1,000,000 steps</strong>. You'll receive
    one chicken a month, 12 in total, with first delivery in <strong>spring 2027</strong>.</p>
    <p><strong>Your member dashboard:</strong>
    <a href="https://stepchicken.com/dashboard">stepchicken.com/dashboard</a><br/>
    Log in with this email address — we'll send you a magic sign-in link, no password needed.
    In the dashboard you can reserve each month's chicken (pickup, dine-in at our
    restaurant, or cold-chain delivery) during the reservation windows
    (the 1st–7th and 15th–21st of each month).</p>
    <hr style="border: none; border-top: 1px solid #d8cfb8; margin: 24px 0;" />
    <p>${greetingZh}</p>
    <p>您的礼品卡已成功兑换，您已成为 Step Chicken 会员。您的每只鸡都戴着计步脚环，
    在农场散养，走满 <strong>1,000,000 步</strong>才出栏。每月一只、共 12 只，
    首批交付在 <strong>2027 年春季</strong>。</p>
    <p><strong>会员看板：</strong>
    <a href="https://stepchicken.com/dashboard">stepchicken.com/dashboard</a><br/>
    用这个邮箱登录即可——系统会发一封魔法链接邮件，无需密码。
    在看板里您可以按月预约（每月 1–7 日和 15–21 日两个窗口），
    选择自提、来店堂食或冷链配送。</p>
    <p style="color: #7a7263; font-size: 13px; margin-top: 24px;">
    Step Chicken · 霸王别鸡生态园 · Rowland Heights, CA<br/>
    Questions? Just reply to this email.</p>
  </div>`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = (body.code || "").trim().toUpperCase();
    const recipientEmail = (body.recipientEmail || "").trim().toLowerCase();

    if (!code.startsWith("GIFT-")) {
      return NextResponse.json({ error: "Invalid gift card format." }, { status: 400 });
    }

    if (!recipientEmail || !recipientEmail.includes("@")) {
      return NextResponse.json(
        { error: "A valid recipient email is required so we can create your member account." },
        { status: 400 }
      );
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
      if (card.status === "PENDING") {
        return NextResponse.json(
          {
            error:
              "This gift card is not activated yet — payment is still pending. The code becomes usable once payment completes and the buyer receives it by email.",
          },
          { status: 400 }
        );
      }
      if (card.status !== "ISSUED") {
        return NextResponse.json(
          { error: `Gift card has already been ${card.status.toLowerCase()}.` },
          { status: 400 }
        );
      }

      const { data: redeemedRows, error: updateError } = await supabase
        .from("gift_cards")
        .update({
          status: "REDEEMED",
          activated_at: new Date().toISOString(),
          recipient_name: body.recipientName,
          recipient_email: recipientEmail,
          delivery_address_line1: body.address,
          delivery_city: body.city,
          delivery_zip_code: body.zip,
          fulfillment_mode: body.fulfillmentMode,
          first_chicken_custom_name: body.chickName,
          delivery_start_month: body.startMonth,
        })
        .eq("id", card.id)
        .eq("status", "ISSUED")
        .select("id");

      if (updateError) {
        console.error("[redeem] gift_cards update failed", updateError);
        return NextResponse.json({ error: "Redemption failed. Please try again." }, { status: 500 });
      }
      if (!redeemedRows || redeemedRows.length === 0) {
        // Lost a race with a concurrent redemption of the same code.
        return NextResponse.json(
          { error: "Gift card has already been redeemed." },
          { status: 400 }
        );
      }

      // Create the member account so the recipient can log in to the
      // dashboard with this email (magic link). Same columns the Stripe
      // membership webhook sets; ignoreDuplicates so an existing member's
      // paid fields are never overwritten.
      const { error: memberError } = await supabase.from("members").upsert(
        {
          email: recipientEmail,
          full_name: body.recipientName || card.recipient_name || null,
          tier_id: card.card_tier || null,
          tier_name: card.card_tier || null,
          zip: body.zip || null,
          address: body.address || null,
          city: body.city || null,
          initial_fulfillment: body.fulfillmentMode || null,
          birds_remaining:
            typeof card.initial_birds_count === "number" ? card.initial_birds_count : 12,
        },
        { onConflict: "email", ignoreDuplicates: true }
      );

      if (memberError) {
        // Card is already redeemed; don't fail the request, but log loudly
        // so the member row can be created manually.
        console.error("[redeem] member creation failed", recipientEmail, memberError);
      }

      // Welcome email — failure must not fail redemption.
      try {
        await sendEmail(
          recipientEmail,
          "Welcome to Step Chicken — your gift is redeemed 🐔 欢迎加入 Step Chicken",
          welcomeEmailHtml(body.recipientName || card.recipient_name || "")
        );
      } catch (emailErr) {
        console.error("[redeem] welcome email failed", recipientEmail, emailErr);
      }
    }

    return NextResponse.json({ ok: true, code });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Redemption error" },
      { status: 500 }
    );
  }
}
