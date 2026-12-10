"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Lang } from "@/lib/i18n";
import { currentWindow, nextWindow } from "@/lib/windows";
import { CalendarCheck, Truck, Store, UtensilsCrossed, MailCheck } from "lucide-react";

type Method = "cold_chain_48h" | "farm_pickup" | "restaurant_dine_in";

export default function ReservationPanel({ lang }: { lang: Lang }) {
  const [email, setEmail] = useState("");
  const [sentLink, setSentLink] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [member, setMember] = useState<{ email: string; birds_remaining: number; card_saved: boolean } | null>(null);
  const [reservations, setReservations] = useState<any[]>([]);
  const [method, setMethod] = useState<Method>("farm_pickup");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const win = currentWindow();
  const upcoming = nextWindow();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setToken(data.session?.access_token || null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setToken(session?.access_token || null));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch("/api/fulfillment", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        if (d.member) {
          setMember(d.member);
          setReservations(d.reservations || []);
        }
      })
      .catch(() => {});
  }, [token]);

  const sendMagicLink = async () => {
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    setBusy(false);
    if (!error) setSentLink(true);
    else setMsg(error.message);
  };

  const reserve = async () => {
    if (!token) return;
    setBusy(true);
    setMsg("");
    const res = await fetch("/api/fulfillment", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ method }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) {
      setMsg(lang === "zh" ? "预约成功！确认邮件已发送。" : "Reserved! A confirmation email is on its way.");
      const r = await fetch("/api/fulfillment", { headers: { Authorization: `Bearer ${token}` } });
      const d = await r.json();
      setReservations(d.reservations || []);
    } else {
      setMsg(data.error || "Something went wrong");
    }
  };

  const thisMonth = reservations.find((r) => r.month === (win?.month || upcoming.month));

  const option = (m: Method, icon: React.ReactNode, title: string, sub: string) => (
    <button
      type="button"
      onClick={() => setMethod(m)}
      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
        method === m ? "border-forest bg-forest/5" : "border-forest/15 bg-white"
      }`}
    >
      {icon}
      <span>
        <span className="block text-sm font-bold text-forest">{title}</span>
        <span className="block text-xs text-forest/65">{sub}</span>
      </span>
    </button>
  );

  return (
    <section className="rounded-2xl border-2 border-forest/25 bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-forest">
        <CalendarCheck className="h-5 w-5" />
        {lang === "zh" ? "每月预约提货" : "Monthly Bird Reservation"}
      </h2>
      <p className="mt-1 text-xs text-forest/70">
        {lang === "zh"
          ? "每月两个预约窗口（1–7 日、15–21 日），每次可选自提、冷链或餐厅堂食。冷链 $18/次，预约时从保存的银行卡扣除。"
          : "Two reservation windows each month (days 1–7 and 15–21). Pick pickup, cold-chain, or dine-in each time. Cold-chain is $18, charged to your saved card when you reserve."}
      </p>

      {!token ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-forest/80">
            {lang === "zh" ? "用入会邮箱登录后预约（我们会发一封登录链接邮件）：" : "Sign in with your membership email (we'll email you a sign-in link):"}
          </p>
          {sentLink ? (
            <p className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
              <MailCheck className="h-4 w-4" />
              {lang === "zh" ? "登录链接已发送，请查收邮箱并点击链接。" : "Sign-in link sent — check your inbox."}
            </p>
          ) : (
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-forest/20 px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
              <button onClick={sendMagicLink} disabled={busy || !email} className="shrink-0 rounded-xl bg-forest px-4 py-2 text-sm font-bold text-cream disabled:opacity-60">
                {lang === "zh" ? "发送登录链接" : "Email me a link"}
              </button>
            </div>
          )}
        </div>
      ) : !member ? (
        <p className="mt-4 rounded-xl bg-gold/10 p-3 text-sm text-forest">
          {lang === "zh" ? "这个邮箱还没有会员记录。完成入会结账后，这里就能预约了。" : "No membership found for this email yet. Complete checkout first, then reserve here."}
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-forest/80">
            {lang === "zh"
              ? `${member.email} · 剩余配额 ${member.birds_remaining} 只 · ${member.card_saved ? "已保存银行卡（冷链自动扣款）" : "未保存银行卡（冷链不可用，可选自提/堂食）"}`
              : `${member.email} · ${member.birds_remaining} birds left · ${member.card_saved ? "card saved for cold-chain charges" : "no saved card (pickup / dine-in only)"}`}
          </p>

          {thisMonth ? (
            <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
              {lang === "zh"
                ? `本月已预约：${thisMonth.method === "cold_chain_48h" ? "冷链配送" : thisMonth.method === "farm_pickup" ? "上门自提" : "餐厅堂食"}（窗口 ${thisMonth.window_id}）`
                : `Reserved this month: ${thisMonth.method} (window ${thisMonth.window_id})`}
            </p>
          ) : win ? (
            <>
              <p className="text-sm font-semibold text-forest">
                {lang === "zh" ? `预约窗口 ${win.window} 开放中，${win.closesDay} 日截止：` : `Window ${win.window} is open, closes day ${win.closesDay}:`}
              </p>
              <div className="space-y-2">
                {option("farm_pickup", <Store className="h-4 w-4 text-gold-dark" />, lang === "zh" ? "上门自提（免费）" : "Farm Pickup (Free)", lang === "zh" ? "每次提货送 12 颗散养土鸡蛋" : "+12 free pasture eggs every pickup")}
                {option("restaurant_dine_in", <UtensilsCrossed className="h-4 w-4 text-forest" />, lang === "zh" ? "旗下餐厅堂食" : "Dine-In at Our Restaurant", lang === "zh" ? "霸王别鸡生态园现做，仅收 $18–$28 加工费" : "Cooked fresh at Bawang Bieji Eco Farm ($18–$28 fee)")}
                {option("cold_chain_48h", <Truck className="h-4 w-4 text-forest" />, lang === "zh" ? "加州 48 小时冷链（$18）" : "48-Hour CA Cold-Chain ($18)", lang === "zh" ? "预约时从保存的银行卡扣除，周三发货" : "Charged to your saved card now, ships Wednesday")}
              </div>
              <button onClick={reserve} disabled={busy} className="w-full rounded-xl bg-forest py-3 text-sm font-bold text-cream disabled:opacity-60">
                {busy ? (lang === "zh" ? "处理中…" : "Working…") : lang === "zh" ? "确认预约" : "Confirm Reservation"}
              </button>
            </>
          ) : (
            <p className="rounded-xl bg-cream p-3 text-sm text-forest/80">
              {lang === "zh"
                ? `当前不在预约窗口内。下一个窗口 ${upcoming.window}：${upcoming.month} 的 ${upcoming.opensDay}–${upcoming.closesDay} 日，我们会发邮件提醒你。`
                : `No window is open right now. Next: window ${upcoming.window}, ${upcoming.month} days ${upcoming.opensDay}–${upcoming.closesDay}. We'll email you a reminder.`}
            </p>
          )}
        </div>
      )}

      {msg && <p className="mt-3 rounded-xl bg-cream p-3 text-sm text-forest">{msg}</p>}
    </section>
  );
}
