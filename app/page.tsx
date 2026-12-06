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
import { copy, Lang } from "@/lib/i18n";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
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
              {t.hero.title}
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
                <div className="font-serif text-xl font-bold text-forest">100,000+</div>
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
                src="/images/hero-pasture.svg"
                alt="StepChicken pasture-raised chickens with smart pedometer leg-bands"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-forest/90 px-4 py-2.5 text-xs text-cream backdrop-blur">
                <span>
                  {lang === "zh"
                    ? "南加州阳光散养牧场 • 每只佩戴可调节计步脚环"
                    : "SoCal Open Pasture • Smart Pedometer Leg-Band"}
                </span>
                <span className="font-bold text-gold-light">100K GOAL</span>
              </div>
            </div>
            <LiveStepCounter lang={lang} />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-forest/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.howItWorks.subtitle}</p>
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

      {/* Dual Breeds: 6 Meat + 6 Soup */}
      <section id="breeds" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            {t.breeds.title}
          </h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.breeds.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Meat Bird Card */}
          <div className="overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-sm">
            <img
              src="/images/breed-meat.svg"
              alt="Freedom Ranger Roasting and White-Cut Heritage Chicken"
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
              src="/images/breed-soup.svg"
              alt="Slow-Simmered Golden Heritage Chicken Broth Soup"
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
            <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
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

      {/* Pricing: Phase 1 500 Founding Members */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.pricing.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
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
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                {lang === "zh"
                  ? "送一份会跑一整年的健康好礼：圣诞精装礼品卡"
                  : "Give a Gift That Keeps Running All Year Long"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
                {lang === "zh"
                  ? "3只体验卡 $169 起，附赠一枚真实退役纪念计步脚环标本与烫金礼盒。收礼人扫码自填加州地址，节后按月享受 48h 冷链直达、自提送 12 颗土鸡蛋或合作餐厅现做堂食！"
                  : "Starting at $169 for 3 step-verified birds. Includes a gold-foiled gift box with a sample pedometer leg-band. Recipients enter their CA address and enjoy monthly deliveries starting Jan 2027."}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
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

      {/* Footer */}
      <footer className="border-t border-forest/10 bg-white py-10 text-xs text-forest/65">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            © {new Date().getFullYear()} StepChicken (stepchicken.com). All rights reserved. California Pasture-Raised Heritage Poultry.
          </div>
          <div className="flex gap-5">
            <Link href="/gift" className="hover:text-forest">Gift Cards</Link>
            <Link href="/redeem" className="hover:text-forest">Redeem</Link>
            <Link href="/dashboard" className="hover:text-forest">Member Portal</Link>
          </div>
        </div>
      </footer>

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
