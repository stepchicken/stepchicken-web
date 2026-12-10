// Transactional email via Resend REST API. Requires RESEND_API_KEY env var.
// Without the key, sending is skipped (logged) so the site keeps working.

export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[email skipped: no RESEND_API_KEY] to=${to} subject=${subject}`);
    return false;
  }
  const from = process.env.EMAIL_FROM || "StepChicken <hello@stepchicken.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!res.ok) {
    console.error("[email failed]", res.status, await res.text());
    return false;
  }
  return true;
}
