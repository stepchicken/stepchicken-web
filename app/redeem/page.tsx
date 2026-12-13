"use client";

import { useEffect, useState } from "react";
import { Gift, CheckCircle2, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { isCaliforniaZip } from "@/lib/ca-zip";
import { Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

export default function RedeemPage() {
  const [lang, setLang] = useLang();
  const [code, setCode] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [fulfillmentMode, setFulfillmentMode] = useState<"COLD_CHAIN" | "PICKUP_EGGS" | "DINE_IN_COOKING">("COLD_CHAIN");
  const [chickName, setChickName] = useState("");
  const [startMonth, setStartMonth] = useState("2027-04");
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [justPurchased, setJustPurchased] = useState(false);

  useEffect(() => {
    // Arriving from a completed gift-card checkout: the code is emailed
    // to the buyer after payment confirmation, never shown in the URL.
    if (new URLSearchParams(window.location.search).get("purchased") === "1") {
      setJustPurchased(true);
    }
  }, []);

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (!isCaliforniaZip(zip)) {
      setStatusMsg({
        ok: false,
        text:
          lang === "zh"
            ? "抱歉，生鲜履约目前仅限加州邮编（90001–96162）。"
            : "Fresh poultry fulfillment is currently restricted to California ZIP codes (90001–96162).",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          recipientName,
          recipientEmail,
          address,
          city,
          zip,
          fulfillmentMode,
          chickName,
          startMonth,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Redemption failed");
      setStatusMsg({
        ok: true,
        text:
          lang === "zh"
            ? `激活成功！您的首只一百万步走地鸡 "${chickName}" 已进入牧场排期，将于 ${startMonth} 开始履约。`
            : `Gift card redeemed! Your first bird "${chickName}" is now scheduled starting ${startMonth}.`,
      });
    } catch (err: unknown) {
      setStatusMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Invalid or already redeemed gift code.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />

      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 text-gold-dark">
            <Gift className="h-6 w-6" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {lang === "zh" ? "StepChicken 圣诞礼品卡激活中心" : "StepChicken Gift Card Activation"}
            </span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-bold text-forest">
            {lang === "zh" ? "兑换您的一百万步走地鸡" : "Redeem Your 1,000,000-Step Flock"}
          </h1>
          <p className="mt-2 text-sm text-forest/75">
            {lang === "zh"
              ? "输入贺卡背面的专属兑换码（GIFT-XXXX-XXXX），填写加州收货信息并给您的第一只小鸡起名。"
              : "Enter your GIFT-XXXX-XXXX code, set your California delivery preference, and name your first chick."}
          </p>

          {justPurchased && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              <span>
                {lang === "zh"
                  ? "付款成功！兑换码已发送到您的购买邮箱（请查收 hello@stepchicken.com 的邮件，找不到看看垃圾邮件箱）。把兑换码送给收礼人，在本页输入即可激活。"
                  : "Payment complete! Your gift code has been emailed to the purchaser address (from hello@stepchicken.com — check spam if you don't see it). Give the code to your recipient to activate it here."}
              </span>
            </div>
          )}

          {statusMsg && (
            <div
              className={`mt-5 flex items-start gap-2 rounded-xl border p-4 text-sm ${
                statusMsg.ok
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {statusMsg.ok ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          <form onSubmit={handleRedeem} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-forest">
                {lang === "zh" ? "礼品卡兑换码 (Gift Code) *" : "Gift Redemption Code *"}
              </label>
              <input
                required
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="GIFT-XXXX-XXXX"
                className="mt-1 w-full rounded-xl border border-forest/25 bg-cream/40 px-4 py-3 font-mono text-base uppercase tracking-wider focus:border-forest focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "您的姓名 *" : "Your Name *"}
                </label>
                <input
                  required
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "联系邮箱（接收步数周报）*" : "Email (For Weekly Step Updates) *"}
                </label>
                <input
                  required
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "默认履约方式（每月可随时切换）" : "Preferred Fulfillment Mode"}
              </label>
              <select
                value={fulfillmentMode}
                onChange={(e) => setFulfillmentMode(e.target.value as "COLD_CHAIN" | "PICKUP_EGGS" | "DINE_IN_COOKING")}
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm"
              >
                <option value="COLD_CHAIN">
                  {lang === "zh"
                    ? "加州 48 小时冷链直送到家 (48-Hr Cold-Chain Delivery)"
                    : "48-Hour CA Cold-Chain Home Delivery"}
                </option>
                <option value="PICKUP_EGGS">
                  {lang === "zh"
                    ? "上门自提（每次提货额外免费送 12 颗散养土鸡蛋）"
                    : "Farm / Hub Pickup (+12 Free Pasture Eggs Every Time)"}
                </option>
                <option value="DINE_IN_COOKING">
                  {lang === "zh"
                    ? "旗下餐厅霸王别鸡生态园代加工堂食（大厨现做，仅收 $18-$28 加工费，用餐环境免费）"
                    : "Restaurant Dine-In Chef Cooking (Pay Only $18-$28 Cooking Fee)"}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "加州街道地址 *" : "California Address *"}
                </label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "加州邮编 *" : "CA ZIP *"}
                </label>
                <input
                  required
                  type="text"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="91762"
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "城市 *" : "City *"}
                </label>
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "首次交付月份" : "Start Month"}
                </label>
                <select
                  value={startMonth}
                  onChange={(e) => setStartMonth(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="2027-04">2027-04 (Apr)</option>
                  <option value="2027-05">2027-05 (May)</option>
                  <option value="2027-06">2027-06 (Jun)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "为第一只鸡起名" : "Name Your 1st Chick"}
                </label>
                <input
                  type="text"
                  placeholder={lang === "zh" ? "例如：Lucky" : "e.g. Lucky"}
                  value={chickName}
                  onChange={(e) => setChickName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-forest py-3.5 text-sm font-bold text-cream shadow-md hover:bg-forest-light transition"
            >
              {loading
                ? "Activating..."
                : lang === "zh"
                ? "确认激活礼品卡并排期"
                : "Activate Gift Card & Schedule Flock"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
