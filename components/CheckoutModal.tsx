"use client";

import { useState } from "react";
import { X, CheckCircle2, AlertCircle, Truck, Store, UtensilsCrossed } from "lucide-react";
import { isCaliforniaZip } from "@/lib/ca-zip";
import { Lang } from "@/lib/i18n";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  tierId: string;
  tierName: string;
  price: number;
  lang: Lang;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  tierId,
  tierName,
  price,
  lang,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [fulfillment, setFulfillment] = useState<"cold_chain_48h" | "farm_pickup" | "restaurant_dine_in">("farm_pickup");
  const [frequency, setFrequency] = useState<"monthly_single" | "bimonthly_dual">("monthly_single");
  const [referralCode, setReferralCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [saveCard, setSaveCard] = useState(false);
  const totalPrice = price - (referralCode.trim() ? 40 : 0);

  if (!isOpen) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isCaliforniaZip(zip)) {
      setError(
        lang === "zh"
          ? "目前履约服务仅限加州（邮编 90001–96162），外州客户可购买圣诞礼品卡送给加州亲友。"
          : "Membership fulfillment is currently exclusive to California ZIP codes (90001–96162)."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "membership",
          tierId,
          tierName,
          price,
          fullName,
          email,
          zip,
          address,
          city,
          fulfillment,
          frequency,
          referralCode: referralCode.trim() || undefined,
          saveCard,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-cream p-6 shadow-2xl border border-forest/15">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-forest/60 hover:bg-forest/10 hover:text-forest"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="border-b border-forest/10 pb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {lang === "zh" ? "StepChicken 一期创始会员认领" : "StepChicken Phase 1 Founding Share"}
          </span>
          <h3 className="mt-1 font-serif text-2xl font-bold text-forest">
            {tierName} — ${price}/yr
          </h3>
          <p className="mt-1 text-xs text-forest/70">
            {lang === "zh"
              ? "固定配比：6 只吃肉型 (Freedom Ranger) + 6 只炖汤型 (芦花鸡/罗德岛红)"
              : "Includes 6 Roasting Meat Birds + 6 Slow-Simmering Soup Birds"}
          </p>
        </div>

        <form onSubmit={handleCheckout} className="mt-4 space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700 border border-red-200">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "您的姓名 *" : "Full Name *"}
              </label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Haodong Tuo"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "电子邮箱 *" : "Email Address *"}
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
          </div>

          {/* Fulfillment Preference */}
          <div>
            <label className="block text-xs font-semibold text-forest mb-1.5">
              {lang === "zh" ? "首选履约方式（后续每月可随时在后台切换）" : "Default Monthly Fulfillment Preference"}
            </label>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setFulfillment("cold_chain_48h")}
                className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                  fulfillment === "cold_chain_48h"
                    ? "border-forest bg-forest/5"
                    : "border-forest/15 bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 text-forest" />
                  <div>
                    <div className="text-xs font-bold text-forest">
                      {lang === "zh" ? "加州 48 小时冷链直送到家" : "48-Hour CA Cold-Chain Delivery"}
                    </div>
                    <div className="text-[11px] text-forest/65">
                      {lang === "zh" ? "双重蓄冷冰袋保温箱直达 · $18/次，每月预约配送时收取" : "Insulated box + double gel packs · $18 per delivery, charged when you reserve"}
                    </div>
                  </div>
                </div>
                {fulfillment === "cold_chain_48h" && <CheckCircle2 className="h-4 w-4 text-forest" />}
              </button>

              <button
                type="button"
                onClick={() => setFulfillment("farm_pickup")}
                className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                  fulfillment === "farm_pickup"
                    ? "border-forest bg-forest/5"
                    : "border-forest/15 bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Store className="h-4 w-4 text-gold-dark" />
                  <div>
                    <div className="text-xs font-bold text-forest">
                      {lang === "zh" ? "上门自提（每次送 12 颗土鸡蛋）" : "Farm / Hub Pickup (+12 Free Eggs)"}
                    </div>
                    <div className="text-[11px] text-gold-dark font-medium">
                      {lang === "zh" ? "每次提货免费获赠 1 盒 12 颗散养土鸡蛋" : "Free 1 dozen pasture eggs every pickup"}
                    </div>
                  </div>
                </div>
                {fulfillment === "farm_pickup" && <CheckCircle2 className="h-4 w-4 text-forest" />}
              </button>

              <button
                type="button"
                onClick={() => setFulfillment("restaurant_dine_in")}
                className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                  fulfillment === "restaurant_dine_in"
                    ? "border-forest bg-forest/5"
                    : "border-forest/15 bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <UtensilsCrossed className="h-4 w-4 text-forest" />
                  <div>
                    <div className="text-xs font-bold text-forest">
                      {lang === "zh" ? "旗下餐厅代加工堂食（仅收加工费）" : "Dine-In at Our Own Restaurant"}
                    </div>
                    <div className="text-[11px] text-forest/65">
                      {lang === "zh" ? "霸王别鸡生态园主厨现做，仅收 $18–$28 加工费，用餐环境免费" : "Cooked fresh at Bawang Bieji Eco Farm ($18–$28 fee, free dining space)"}
                    </div>
                  </div>
                </div>
                {fulfillment === "restaurant_dine_in" && <CheckCircle2 className="h-4 w-4 text-forest" />}
              </button>
            </div>
          </div>

          {/* Delivery Cadence */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFrequency("monthly_single")}
              className={`rounded-xl border py-2 px-3 text-xs font-semibold ${
                frequency === "monthly_single"
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/20 bg-white text-forest"
              }`}
            >
              {lang === "zh" ? "每月 1 只（12 次）" : "1 Bird / Month (12x)"}
            </button>
            <button
              type="button"
              onClick={() => setFrequency("bimonthly_dual")}
              className={`rounded-xl border py-2 px-3 text-xs font-semibold ${
                frequency === "bimonthly_dual"
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/20 bg-white text-forest"
              }`}
            >
              {lang === "zh" ? "每两月 2 只（6 次合并）" : "2 Birds Every 2 Mos (6x)"}
            </button>
          </div>

          {/* CA Address */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "加州街道地址 *" : "California Street Address *"}
              </label>
              <input
                required
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Orchard Ave"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "加州邮编 (ZIP) *" : "CA ZIP Code *"}
              </label>
              <input
                required
                type="text"
                maxLength={5}
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="91762"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "城市 *" : "City *"}
              </label>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ontario / Irvine / Cupertino"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "推荐码（立减 $40）" : "Referral Code (-$40)"}
              </label>
              <input
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="Optional"
                className="mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 rounded-xl border border-forest/15 bg-white p-3 text-[11px] text-forest/80">
            <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} className="mt-0.5" />
            <span>
              {lang === "zh"
                ? "保存我的银行卡，用于今后每月预约冷链配送时自动扣除 $18/次配送费。我可以随时在会员页取消此授权；每次扣款都会收到邮件收据。"
                : "Save my card for future cold-chain delivery fees ($18 per delivery, charged only when I reserve delivery). I can revoke this anytime on my dashboard; every charge gets an email receipt."}
            </span>
          </label>
          <p className="text-[11px] text-forest/70">
            {lang === "zh"
              ? "提货方式每月在会员看板预约时再选（自提免费送蛋 / 餐厅堂食 / 冷链 $18），现在只需定一个初始偏好。"
              : "You'll choose pickup, dine-in, or cold-chain each month on your dashboard — this is just an initial preference."}
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-forest py-3 text-sm font-bold text-cream shadow-md hover:bg-forest-light disabled:opacity-60 transition"
          >
            {loading
              ? lang === "zh"
                ? "正在跳转 Stripe 安全支付..."
                : "Redirecting to Stripe..."
              : lang === "zh"
              ? `前往安全支付 ($${totalPrice})`
              : `Proceed to Stripe Checkout ($${totalPrice})`}
          </button>
        </form>
      </div>
    </div>
  );
}
