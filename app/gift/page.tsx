"use client";

import { useState } from "react";
import { Gift, Package, Mail, Check, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

const GIFT_TIERS = [
  {
    id: "HOLIDAY_TASTER",
    nameEn: "Holiday Taster (3 Birds)",
    nameZh: "圣诞体验卡（3只季度卡）",
    price: 169,
    birds: 3,
    splitEn: "2 Roasting Meat + 1 Soup Bird (3 Monthly Deliveries)",
    splitZh: "默认 2 只吃肉型 + 1 只炖汤型（连续 3 个月每月 1 只）",
  },
  {
    id: "HALF_YEAR",
    nameEn: "Half-Year Gift (6 Birds)",
    nameZh: "半年滋补卡（6只半年卡）",
    price: 319,
    birds: 6,
    splitEn: "3 Roasting Meat + 3 Soup Birds (6 Monthly Deliveries)",
    splitZh: "默认 3 只吃肉型 + 3 只炖汤型（连续 6 个月每月 1 只）",
  },
  {
    id: "ANNUAL_VIP",
    nameEn: "Annual VIP Rancher (12 Birds)",
    nameZh: "年度尊享农场主卡（12只全年卡）",
    price: 549,
    original: 599,
    birds: 12,
    splitEn: "6 Roasting Meat + 6 Soup Birds + Custom Naming & VIP Farm Tour",
    splitZh: "6 只吃肉型 + 6 只炖汤型（可自调比例）+ 鸡苗命名权 + VIP农场参观",
  },
];

export default function GiftCardPage() {
  const [lang, setLang] = useLang();
  const [selectedTier, setSelectedTier] = useState(GIFT_TIERS[1]);
  const [deliveryType, setDeliveryType] = useState<"PHYSICAL_BOX" | "DIGITAL_EMAIL">("PHYSICAL_BOX");
  const [purchaserName, setPurchaserName] = useState("");
  const [purchaserEmail, setPurchaserEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [boxShippingAddress, setBoxShippingAddress] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBuyGift = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "gift_card",
          cardTier: selectedTier.id,
          tierName: lang === "zh" ? selectedTier.nameZh : selectedTier.nameEn,
          price: selectedTier.price,
          birdsCount: selectedTier.birds,
          deliveryType,
          purchaserName,
          purchaserEmail,
          recipientName,
          recipientEmail,
          boxShippingAddress,
          giftMessage,
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-dark">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "zh" ? "无需填写收礼人冷链地址 • 收礼人扫码自选" : "No Recipient Cold-Chain Address Needed at Checkout"}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
            {lang === "zh" ? "StepChicken 圣诞限定礼品卡" : "StepChicken Holiday Gift Cards"}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-forest/75 sm:text-base">
            {lang === "zh"
              ? "避开年底冷链爆仓。现在下单锁定礼品卡，收礼人圣诞节扫码激活后，2027 年春季起按月享受（确切月份邮件通知）加州 48h 冷链直送、自提送 12 颗土鸡蛋或到旗下餐厅霸王别鸡生态园现做堂食。"
              : "Avoid holiday shipping delays. Gift a luxury box with a sample smart leg-band today; your recipient activates online for monthly CA deliveries starting spring 2027."}
          </p>
        </div>

        {/* Luxury Gift Box Showcase */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-sm">
          <div className="grid grid-cols-1 items-center md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src="/images/gift-box.webp"
                alt="StepChicken Luxury Gold-Foiled Holiday Gift Box with Sample Leg-Band"
                className="h-60 w-full object-cover md:h-full"
              />
            </div>
            <div className="p-6 sm:p-8 md:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                {lang === "zh" ? "拆盒仪式感 • 附赠真实脚环标本" : "UNBOXING EXPERIENCE • SAMPLE PEDOMETER INCLUDED"}
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-forest text-balance">
                {lang === "zh"
                  ? "墨绿烫金磁吸礼盒 + 退役纪念计步脚环"
                  : "Gold-Foiled Magnetic Box + Sample Pedometer Leg-Band"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-forest/75">
                {lang === "zh"
                  ? "每一份实体圣诞礼盒内，均附带一枚干净的纪念版可调节硅胶计步脚环标本与烫金专属兑换卡。收礼人在圣诞树下拆开礼盒时即可亲手触摸“一百万步溯源硬件”，扫码输入加州地址即可开启全年鲜鸡配送。"
                  : "Every physical holiday box includes a clean commemorative silicone pedometer leg-band specimen and a gold-embossed redemption card so your recipient can feel the technology right under the Christmas tree."}
              </p>
            </div>
          </div>
        </div>

        {/* Tier Selector */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {GIFT_TIERS.map((tier) => {
            const active = selectedTier.id === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`rounded-2xl border p-6 text-left transition ${
                  active
                    ? "border-2 border-forest bg-white shadow-lg"
                    : "border-forest/15 bg-white/80 hover:border-forest/35"
                }`}
              >
                <div className="flex items-center justify-between">
                  <Gift className={`h-5 w-5 ${active ? "text-gold-dark" : "text-forest/50"}`} />
                  {active && (
                    <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-bold text-cream">
                      Selected
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold text-forest">
                  {lang === "zh" ? tier.nameZh : tier.nameEn}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-bold text-forest">${tier.price}</span>
                  {tier.original && (
                    <span className="text-xs text-forest/40 line-through">${tier.original}</span>
                  )}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-forest/75">
                  {lang === "zh" ? tier.splitZh : tier.splitEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Form */}
        <form
          onSubmit={handleBuyGift}
          className="mt-10 rounded-2xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8 space-y-6"
        >
          <div>
            <h2 className="font-serif text-xl font-bold text-forest text-balance">
              {lang === "zh" ? "1. 选择礼品卡交付形式" : "1. Choose Gift Delivery Format"}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryType("PHYSICAL_BOX")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left ${
                  deliveryType === "PHYSICAL_BOX"
                    ? "border-2 border-forest bg-cream/60"
                    : "border-forest/15"
                }`}
              >
                <Package className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-forest">
                    {lang === "zh" ? "实体圣诞精装礼盒（USPS 2-3日免费寄达）" : "Luxury Physical Holiday Gift Box"}
                  </div>
                  <div className="mt-1 text-xs text-forest/70">
                    {lang === "zh"
                      ? "含墨绿烫金磁吸盒 + 退役纪念硅胶计步脚环标本 + 烫金兑换卡（12月18日前下单圣诞前必达）"
                      : "Includes gold-foiled box, sample smart leg-band & redemption card (Order by Dec 18)."}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType("DIGITAL_EMAIL")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left ${
                  deliveryType === "DIGITAL_EMAIL"
                    ? "border-2 border-forest bg-cream/60"
                    : "border-forest/15"
                }`}
              >
                <Mail className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-forest">
                    {lang === "zh" ? "电子即时礼品卡（支持打印折叠贺卡）" : "Instant Digital Gift Card + Printable PDF"}
                  </div>
                  <div className="mt-1 text-xs text-forest/70">
                    {lang === "zh"
                      ? "付款后秒发专属兑换码至邮箱，同时生成可家用打印的三折圣诞贺卡 PDF。"
                      : "Instant email delivery with redemption code + printable tri-fold holiday card."}
                  </div>
                </div>
              </button>
            </div>
          </div>

          <h2 className="font-serif text-xl font-bold text-forest text-balance">
            {lang === "zh" ? "2. 填写送礼与收礼信息" : "2. Your Details & Recipient"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "送礼人姓名 *" : "Your Name *"}
              </label>
              <input
                required
                type="text"
                value={purchaserName}
                onChange={(e) => setPurchaserName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "送礼人邮箱（接收收据与兑换码备份）*" : "Your Email *"}
              </label>
              <input
                required
                type="email"
                value={purchaserEmail}
                onChange={(e) => setPurchaserEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "收礼人称呼 *" : "Recipient Name *"}
              </label>
              <input
                required
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Mom & Dad / Alex Chen"
                className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "收礼人邮箱（电子卡发送用）" : "Recipient Email (For Digital Card)"}
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          {deliveryType === "PHYSICAL_BOX" && (
            <div>
              <label className="block text-xs font-semibold text-forest">
                {lang === "zh" ? "实体礼盒邮寄地址（全美均可寄送，冷链兑换限加州）*" : "Gift Box Mailing Address (US Nationwide) *"}
              </label>
              <input
                required
                type="text"
                value={boxShippingAddress}
                onChange={(e) => setBoxShippingAddress(e.target.value)}
                placeholder="Street, City, State, ZIP"
                className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-forest">
              {lang === "zh" ? "圣诞祝福赠言（将印制在贺卡内页）" : "Holiday Gift Message"}
            </label>
            <textarea
              rows={3}
              value={giftMessage}
              onChange={(e) => setGiftMessage(e.target.value)}
              placeholder={
                lang === "zh"
                  ? "祝爸妈圣诞快乐、身体健康！每月都有一只跑满一百万步的走地鸡送到家，记得炖汤喝！"
                  : "Wishing you a joyful, healthy 2027 filled with farm-fresh meals!"
              }
              className="mt-1 w-full rounded-xl border border-forest/20 px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3.5 text-sm font-bold text-cream shadow-md hover:bg-forest-light transition"
          >
            <Check className="h-4 w-4" />
            {loading
              ? "Redirecting..."
              : lang === "zh"
              ? `立即购买圣诞礼品卡 — $${selectedTier.price}`
              : `Purchase Holiday Gift Card — $${selectedTier.price}`}
          </button>
        </form>
      </main>
    </div>
  );
}
