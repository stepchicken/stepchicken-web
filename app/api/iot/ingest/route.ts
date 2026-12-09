import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";

/**
 * IoT Gateway Telemetry Endpoint (BLE 5.0 / LoRa Gateway -> Supabase)
 * POST /api/iot/ingest
 * Headers: x-gateway-secret: <IOT_INGEST_SECRET>
 * Body: { gateway_id: string, readings: Array<{ band_id: string, step_delta: number, battery_level?: number }> }
 */
export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-gateway-secret");
  const expected = process.env.IOT_INGEST_SECRET || "stepchicken-gateway-secret-key-2026";

  if (secret !== expected) {
    return NextResponse.json({ error: "Unauthorized gateway" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { gateway_id, readings } = body;

    if (!gateway_id || !Array.isArray(readings)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const supabase = getServiceSupabase();
    let processed = 0;

    for (const item of readings) {
      const { data: chick } = await supabase
        .from("chickens")
        .select("id, total_steps, status")
        .eq("iot_band_id", item.band_id)
        .single();

      if (!chick) continue;

      const newTotal = (chick.total_steps || 0) + Number(item.step_delta || 0);
      const nextStatus =
        newTotal >= 1000000 && chick.status === "active" ? "ready_for_harvest" : chick.status;

      await supabase.from("iot_step_logs").insert({
        chick_id: chick.id,
        step_delta: item.step_delta,
        battery_level: item.battery_level ?? null,
        gateway_id,
      });

      await supabase
        .from("chickens")
        .update({ total_steps: newTotal, status: nextStatus })
        .eq("id", chick.id);

      processed++;
    }

    return NextResponse.json({ ok: true, processed });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Ingest error" },
      { status: 500 }
    );
  }
}
