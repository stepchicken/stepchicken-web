import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";
import { reminderKind } from "@/lib/windows";
import { sendEmail } from "@/lib/email";

// Runs daily via Vercel Cron (see vercel.json). Sends reservation reminders
// on window-open / closing-soon / last-day dates to members who have not
// reserved this month yet.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trigger = reminderKind();
  if (!trigger) return NextResponse.json({ skipped: "no reminder today" });

  const supabase = getServiceSupabase();
  const { data: members } = await supabase.from("members").select("email, full_name").gt("birds_remaining", 0);
  const { data: done } = await supabase.from("monthly_fulfillments").select("member_email").eq("month", trigger.month);
  const doneSet = new Set((done || []).map((r) => r.member_email));

  const closesDay = trigger.window === "A" ? 7 : 21;
  const subject =
    trigger.kind === "open"
      ? `StepChicken: ${trigger.month} reservation window is open`
      : trigger.kind === "closing_soon"
      ? `StepChicken: 2 days left to reserve your ${trigger.month} bird`
      : `StepChicken: last day to reserve your ${trigger.month} bird`;

  let sent = 0;
  for (const m of members || []) {
    if (doneSet.has(m.email)) continue;
    const ok = await sendEmail(
      m.email,
      subject,
      `<p>Hi ${m.full_name || "there"},</p>
       <p>Your StepChicken reservation window ${trigger.window} for ${trigger.month} closes on day ${closesDay}.</p>
       <p>Choose how this month's bird reaches you: <b>farm pickup (free + 12 eggs)</b>, <b>dine-in at Bawang Bieji Eco Farm</b>, or <b>48-hour cold-chain delivery ($18)</b>.</p>
       <p><a href="https://stepchicken.com/dashboard">Reserve on your dashboard</a></p>
       <p>If you don't choose, we'll use last month's method (pickup if no card is saved).</p>`
    );
    if (ok) sent++;
  }

  return NextResponse.json({ trigger, sent });
}
