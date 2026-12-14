"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Gift,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Truck,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import LiveStepCounter from "@/components/LiveStepCounter";
import CheckoutModal from "@/components/CheckoutModal";
import FloatingGiftBanner from "@/components/FloatingGiftBanner";
import { copy, Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

export default function HomePage() {
  const [lang, setLang] = useLang();
  const [selectedTier, setSelectedTier] = useState<{
    id: string;
    name: string;
    price: number;
  } | null>(null);

  const t = copy[lang];

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />

      {/* Holiday Gift Card Top Ribbon */}
      <div className="bg-forest px-4 py-2 text-center text-xs font-medium text-cream">
        <span>
          {lang === "zh"
            ? "🎄 2026 圣诞礼品卡现已发售：附赠纪念版计步脚环礼盒 + 12颗自提土鸡蛋权益，支持全加州兑换！"
            : "🎄 2026 Holiday Gift Cards Are Live: Luxury Gift Box with Sample Pedometer Leg-Band — Redeemable Across California!"}
        </span>{" "}
        <Link href="/gift" className="ml-2 underline font-bold text-gold-light hover:text-white">
          {lang === "zh" ? "立即选购礼品卡 →" : "Shop Gift Cards →"}
        </Link>
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3.5 py-1 text-xs font-semibold text-forest shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              {t.hero.badge}
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight text-forest sm:text-5xl lg:text-6xl">
              {t.hero.title.split("，").map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <>
                      ，
                      <br className="sm:hidden" />
                    </>
                  )}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest/80 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-cream shadow-md hover:bg-forest-light transition"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/gift"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-white px-6 py-3 text-sm font-bold text-forest hover:bg-gold/10 transition"
              >
                <Gift className="h-4 w-4 text-gold-dark" />
                {t.hero.ctaGift}
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-forest/10 pt-6 text-xs">
              <div>
                <div className="font-serif text-xl font-bold text-forest">1,000,000+</div>
                <div className="text-forest/65">
                  {lang === "zh" ? "出栏最低计步硬指标" : "Minimum Steps Before Harvest"}
                </div>
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-forest">6 + 6</div>
                <div className="text-forest/65">
                  {lang === "zh" ? "6只吃肉型 + 6只炖汤型" : "6 Meat Birds + 6 Soup Birds"}
                </div>
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-forest">48 Hrs</div>
                <div className="text-forest/65">
                  {lang === "zh" ? "全加州冷链冰鲜直达" : "CA Cold-Chain Delivery"}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-lg">
              <img
                src="/images/hero-pasture.webp"
                alt="Two pasture-raised hens wearing StepChicken pedometer leg-bands"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-forest/90 px-4 py-2.5 text-xs text-cream backdrop-blur">
                <span>
                  {lang === "zh"
                    ? "南加州阳光散养牧场 • 每只佩戴可调节计步脚环"
                    : "SoCal Open Pasture • Smart Pedometer Leg-Band"}
                </span>
                <span className="font-bold text-gold-light">1M GOAL</span>
              </div>
            </div>
            <LiveStepCounter lang={lang} />
          </div>
        </div>
      </section>

      {/* Holiday Gift Card Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest p-8 text-cream sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-gold-light">
                <Gift className="h-3.5 w-3.5" />
                {lang === "zh" ? "2026 圣诞限定礼品卡" : "2026 Holiday Gift Edition"}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl text-balance">
                {lang === "zh"
                  ? "送一份会跑一整年的健康好礼：圣诞精装礼品卡"
                  : "Give a Gift That Keeps Running All Year Long"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
                {lang === "zh"
                  ? "3只体验卡 $169 起，附赠一枚真实退役纪念计步脚环标本与烫金礼盒。收礼人扫码自填加州地址，节后按月享受 48h 冷链直达、自提送 12 颗土鸡蛋或到旗下餐厅霸王别鸡生态园现做堂食！"
                  : "Starting at $169 for 3 step-verified birds. Includes a gold-foiled gift box with a sample pedometer leg-band. Recipients enter their CA address and enjoy monthly deliveries starting spring 2027 — we email the start month once the first birds are placed."}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <img
                src="/images/gift-box.webp"
                alt={lang === "zh" ? "圣诞礼盒：纪念计步脚环与烫金兑换卡" : "Holiday gift box with sample pedometer leg-band and gold redemption card"}
                className="mb-2 w-full max-w-sm rounded-2xl object-cover shadow-lg"
              />
              <Link
                href="/gift"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-forest-dark shadow-lg hover:bg-gold-light transition sm:w-auto"
              >
                {lang === "zh" ? "选购圣诞礼品卡 ($169 起)" : "Shop Holiday Gift Cards ($169+)"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/redeem"
                className="text-xs text-cream/75 underline hover:text-white"
              >
                {lang === "zh" ? "已收到礼品卡？点击这里激活兑换 →" : "Received a gift card? Redeem here →"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-24 border-y border-forest/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl text-balance">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.howItWorks.subtitle}</p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-forest/10 bg-cream px-4 py-3">
            <img
              src="/images/journey-steps.png"
              alt={lang === "zh" ? "从鸡苗、散养计步、牧场出栏到冷链直达的旅程" : "The journey from chick, to step-tracked pasture life, to harvest, to cold-chain delivery"}
              className="w-full object-contain"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.howItWorks.steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-forest/10 bg-cream/60 p-6 transition hover:border-forest/25"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-sm font-bold text-cream">
                  0{idx + 1}
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-forest">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Every Step Recorded */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-sm">
            <img
              src="/images/legband-closeup.webp"
              alt={lang === "zh" ? "散养鸡脚踝上的计步脚环特写" : "Close-up of a pedometer leg-band on a pasture-raised hen"}
              className="h-72 w-full object-cover sm:h-80"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl text-balance">
              {lang === "zh" ? "每一步，都被记录" : "Every Step, Recorded"}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-forest/80 sm:text-base">
              {lang === "zh"
                ? "每只鸡 3 周龄起佩戴轻量防水计步脚环，在草地上自由觅食、奔跑。我们给每只鸡定的出栏标准是日均约 10,000 步、累计走满 1,000,000 步，整个散养周期约 150–160 天。步数进度你在会员看板里实时看得到，出栏时随箱附带可扫码回放的步数证书。"
                : "From three weeks old, every bird wears a lightweight waterproof pedometer band and roams the pasture freely. Our harvest standard is about 10,000 steps a day until the bird reaches 1,000,000 steps — a pasture cycle of roughly 150–160 days. You watch the count climb in your dashboard, and every harvested bird ships with a scannable step certificate."}
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl border border-forest/10 bg-white p-4">
                <div className="font-serif text-xl font-bold text-forest">1,000,000</div>
                <div className="mt-1 text-xs text-forest/65">{lang === "zh" ? "出栏步数门槛" : "Steps Before Harvest"}</div>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-white p-4">
                <div className="font-serif text-xl font-bold text-forest">~10,000</div>
                <div className="mt-1 text-xs text-forest/65">{lang === "zh" ? "日均步数目标" : "Daily Step Target"}</div>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-white p-4">
                <div className="font-serif text-xl font-bold text-forest">≈150–160</div>
                <div className="mt-1 text-xs text-forest/65">{lang === "zh" ? "天散养周期" : "Days on Pasture"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Breeds: 6 Meat + 6 Soup */}
      <section id="breeds" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl text-balance">
            {t.breeds.title}
          </h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.breeds.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Meat Bird Card */}
          <div className="overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-sm">
            <img
              src="/images/breed-meat.webp"
              alt="White-cut heritage chicken with ginger-scallion dip"
              className="h-52 w-full object-cover border-b border-forest/10"
            />
            <div className="p-8">
            <span className="inline-block rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">
              {t.breeds.meat.badge}
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-forest">
              {t.breeds.meat.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-gold-dark">{t.breeds.meat.cycle}</p>
            <p className="mt-4 text-sm leading-relaxed text-forest/80">{t.breeds.meat.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.breeds.meat.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-cream px-3 py-1 text-xs font-medium text-forest"
                >
                  {tag}
                </span>
              ))}
            </div>
            </div>
          </div>

          {/* Soup Bird Card */}
          <div className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-sm">
            <img
              src="/images/breed-soup.webp"
              alt="Slow-simmered heritage chicken soup in a clay pot"
              className="h-52 w-full object-cover border-b border-forest/10"
            />
            <div className="p-8">
            <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">
              {t.breeds.soup.badge}
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-forest">
              {t.breeds.soup.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-gold-dark">{t.breeds.soup.cycle}</p>
            <p className="mt-4 text-sm leading-relaxed text-forest/80">{t.breeds.soup.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.breeds.soup.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-cream px-3 py-1 text-xs font-medium text-forest"
                >
                  {tag}
                </span>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Fulfillment Options */}
      <section className="border-y border-forest/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl text-balance">
              {t.fulfillment.title}
            </h2>
            <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.fulfillment.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.fulfillment.options.map((opt, idx) => {
              const Icon = idx === 0 ? Truck : idx === 1 ? Store : UtensilsCrossed;
              return (
                <div
                  key={opt.title}
                  className="flex flex-col justify-between rounded-2xl border border-forest/15 bg-cream/50 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                        {opt.badge}
                      </span>
                      <Icon className="h-5 w-5 text-forest" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-forest">{opt.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-forest/75">{opt.desc}</p>
                  </div>
                  <div className="mt-6 border-t border-forest/10 pt-3 text-xs font-bold text-gold-dark">
                    ✓ {opt.perk}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing: Phase 1 Founding Pilot (30 spots) */}
      <section id="pricing" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl text-balance">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.pricing.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 pt-4 lg:grid-cols-3">
          {t.pricing.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl p-8 transition ${
                tier.featured
                  ? "border-2 border-forest bg-white shadow-xl"
                  : "border border-forest/15 bg-white shadow-sm"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-white shadow">
                  {lang === "zh" ? "最受欢迎 • 限量早鸟" : "MOST POPULAR"}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-forest">{tier.name}</h3>
                  <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-gold-dark">
                    {tier.spots}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-forest">${tier.price}</span>
                  <span className="text-sm text-forest/60">/ year</span>
                  {tier.original > tier.price && (
                    <span className="text-sm text-forest/40 line-through">${tier.original}</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3 text-sm text-forest/80">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() =>
                  setSelectedTier({ id: tier.id, name: tier.name, price: tier.price })
                }
                className={`mt-8 w-full rounded-xl py-3 text-sm font-bold transition ${
                  tier.featured
                    ? "bg-forest text-cream hover:bg-forest-light"
                    : "border border-forest bg-cream text-forest hover:bg-forest hover:text-cream"
                }`}
              >
                {t.pricing.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs font-medium text-forest/75">
          <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
          <span>{t.pricing.guarantee}</span>
        </div>

        {/* Pilot Terms & Refunds */}
        <div id="terms" className="scroll-mt-24 mx-auto mt-12 max-w-3xl rounded-2xl border border-forest/15 bg-white p-6 text-left sm:p-8">
          <h3 className="font-serif text-xl font-bold text-forest">
            {lang === "zh" ? "试点条款与退款说明" : "Pilot Terms & Refunds"}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-forest/80">
            {(lang === "zh"
              ? [
                  "试点会员费预付全年 12 只鸡（6 只吃肉型 + 6 只炖汤型），每月交付 1 只；每只鸡走满 1,000,000 步后才出栏。",
                  "首批鸡预计 2027 年春季开始交付；确切起始月份在鸡苗入场后邮件通知——鸡的生长进度决定时间，我们不会为了赶日期提前出栏。",
                  "农场自提免费；加州冷链配送 $18/次（每月预约配送时从保存的银行卡扣除，未保存银行卡的会员可选自提或堂食）；旗下餐厅霸王别鸡生态园堂食仅收加工费，用餐环境及附属设施免费。",
                  "首只鸡出栏前可随时取消并全额退款；交付开始后，未交付的鸡按 $49.92/只比例退款。",
                  "如果试点无法按计划进行，未交付部分全额退款。鸡只在加州持牌设施加工。",
                  "有任何问题，联系 tuostepchicken@gmail.com。",
                ]
              : [
                  "Pilot membership prepays 12 chickens (6 meat birds + 6 soup birds), delivered one per month. Every bird is harvested only after walking 1,000,000 steps.",
                  "First deliveries are expected in spring 2027. We email your start month once chicks are placed — the birds set the schedule, and we never harvest early to hit a date.",
                  "Farm pickup is free. California cold-chain delivery is $18 per delivery, charged to your saved card when you reserve delivery each month. Dine-in at our own restaurant, Bawang Bieji Eco Farm, charges only the cooking fee; dining space and amenities are free.",
                  "Cancel anytime before your first bird is harvested for a full refund. After deliveries begin, undelivered birds are refunded pro-rata at $49.92 per bird.",
                  "If the pilot cannot proceed as planned, all undelivered birds are refunded in full. Chickens are processed at a California-licensed facility.",
                  "Questions? Contact tuostepchicken@gmail.com.",
                ]
            ).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>


      <FloatingGiftBanner lang={lang} />

      {selectedTier && (
        <CheckoutModal
          isOpen={!!selectedTier}
          onClose={() => setSelectedTier(null)}
          tierId={selectedTier.id}
          tierName={selectedTier.name}
          price={selectedTier.price}
          lang={lang}
        />
      )}
    </div>
  );
}
