// Monthly reservation windows (America/Los_Angeles business logic, dates are local calendar days)
// Window A: reserve days 1-7  -> harvest batch: first Tuesday on/after day 8, cold-chain ships Wed
// Window B: reserve days 15-21 -> harvest batch: first Tuesday on/after day 22, cold-chain ships Wed

export type WindowId = "A" | "B";

export function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function currentWindow(now = new Date()): { window: WindowId; month: string; closesDay: number } | null {
  const day = now.getDate();
  if (day >= 1 && day <= 7) return { window: "A", month: monthKey(now), closesDay: 7 };
  if (day >= 15 && day <= 21) return { window: "B", month: monthKey(now), closesDay: 21 };
  return null;
}

export function nextWindow(now = new Date()): { window: WindowId; month: string; opensDay: number; closesDay: number } {
  const day = now.getDate();
  if (day < 15) return { window: "B", month: monthKey(now), opensDay: 15, closesDay: 21 };
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return { window: "A", month: monthKey(next), opensDay: 1, closesDay: 7 };
}

// Reminder triggers (run daily): window opens, 2 days before close, close day
export function reminderKind(now = new Date()): { kind: "open" | "closing_soon" | "last_day"; window: WindowId; month: string } | null {
  const day = now.getDate();
  const month = monthKey(now);
  if (day === 1) return { kind: "open", window: "A", month };
  if (day === 5) return { kind: "closing_soon", window: "A", month };
  if (day === 7) return { kind: "last_day", window: "A", month };
  if (day === 15) return { kind: "open", window: "B", month };
  if (day === 19) return { kind: "closing_soon", window: "B", month };
  if (day === 21) return { kind: "last_day", window: "B", month };
  return null;
}
