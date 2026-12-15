"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Gift,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Footprints,
  Drumstick,
  CalendarCheck,
  Sprout,
  Crown,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import LiveStepCounter from "@/components/LiveStepCounter";
import CheckoutModal from "@/components/CheckoutModal";
import FloatingGiftBanner from "@/components/FloatingGiftBanner";
import { copy } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

export default function HomePage() {
  const [lang, setLang] = useLang();
  const [selectedTier, setSelectedTier] = useState<{
    id: string;
    name: string;
    price: number;
  } | null>(null);
  const t = copy[lang];
  const zh = lang === "zh";

  const whyUs = [
    {
      icon: Footprints,
      title: zh ? "一百万步，步步可查" : "1,000,000 Steps, Every One Tracked",
      desc: zh
        ? "每只鸡 3 周龄戴计步脚环，手机实时看步数，出栏附步数证书。超市鸡 6 周出栏，我们的鸡走约 150 天。"
        : "Every bird wears a pedometer leg-band from 3 weeks old. Watch the count in your dashboard; harvest ships with a step certificate. Supermarket chickens live 6 weeks — ours walk for ~150 days.",
    },
    {
      icon: Drumstick,
      title: zh ? "专鸡专用" : "The Right Bird for Every Dish",
      desc: zh
        ? "精心挑选全美最适合走地养殖的品种：红游侠专为吃肉而选，肉质紧实弹牙，白切、烤鸡、铁锅炖都出彩；罗德岛红专为中式炖汤而选，鸡油金黄、胶原丰富，老火鸡汤醇厚滋补。吃肉型与炖汤型各 6 只，专鸡专用，充分体现中餐的风味与营养需求。"
        : "Hand-picked from America's best free-range breeds: Freedom Ranger for meat — firm, springy, made for white-cut chicken, roasting and iron-pot stew; Rhode Island Red for Chinese slow-simmered soup — golden fat, rich collagen, deep nourishing broth. 6 meat birds + 6 soup birds a year, the right bird for every dish, honoring Chinese flavor and nutrition.",
    },
    {
      icon: CalendarCheck,
      title: zh ? "每月一只，三种提货方式" : "One Bird a Month, Three Ways to Receive It",
      desc: zh
        ? "1、农场自提，加送 12 枚散养鸡蛋\n2、冷链 48 小时送达加州\n3、堂食加工：可到我们自有的霸王别鸡生态园，由专业大厨为您现场烹制，只收 $18–28 加工费，包间与园区设施免费享用\n三种方式每月自由切换，方便随时更改。"
        : "1. Farm pickup, with 12 free-range eggs\n2. 48-hour cold-chain delivery anywhere in California\n3. Dine-in cooking at our own restaurant, prepared by our chefs for just a $18–28 cooking fee — private rooms and grounds free to enjoy\nSwitch freely every month, change anytime.",
    },
    {
      icon: Sprout,
      title: zh ? "农场直供，限量试点" : "Farm-Direct, Limited Pilot",
      desc: zh
        ? "洛杉矶自家农场散养，一期只招 30 个家庭。养多少卖多少，不批发、不囤货。"
        : "Raised on our own LA-area farm. Phase 1 is capped at 30 families — we sell only what we raise.",
    },
  ];

  const faqs = zh
    ? [
        ["什么时候收到第一只鸡？", "首批预计 2027 年春季开始交付。鸡苗入场后我们邮件通知确切起始月份——鸡的生长决定时间，我们不会为了赶日期提前出栏。"],
        ["步数走不够一百万怎么办？", "不出栏。走满 1,000,000 步是硬标准，宁可多养几天，也不提前交付。步数进度在会员后台实时可见。"],
        ["冷链送哪里？多少钱？", "加州全境 48 小时冷链，$18/次，每月预约配送时从保存的银行卡扣除；没保存银行卡可选自提或堂食。"],
        ["能退款吗？", "首只鸡出栏前随时取消、全额退款；交付开始后，未交付的鸡按 $49.92/只比例退款。试点无法进行时未交付部分全额退。"],
        ["American Bresse 什么时候能买？", "高端线正在筹备，产量极少。加入等候名单，开放时第一时间通知你。"],
      ]
    : [
        ["When does the first bird arrive?", "First deliveries are expected in spring 2027. We email your start month once chicks are placed — the birds set the schedule, and we never harvest early to hit a date."],
        ["What if a bird doesn't reach 1,000,000 steps?", "It isn't harvested. The million-step standard is firm; we'd rather raise a bird longer than deliver early. Progress is visible live in your dashboard."],
        ["Where does cold-chain delivery go, and what does it cost?", "Anywhere in California within 48 hours, $18 per delivery, charged to your saved card when you reserve each month. No saved card? Choose pickup or dine-in."],
        ["Can I get a refund?", "Cancel anytime before your first bird is harvested for a full refund. After deliveries begin, undelivered birds refund pro-rata at $49.92 per bird."],
        ["When can I buy American Bresse?", "Our premium line is in preparation and supply will be very limited. Join the waitlist and we'll notify you first."],
      ];

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />

      {/* Hero: gift-first */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3.5 py-1 text-xs font-semibold text-forest shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              {zh ? "一期试点 · 加州仅 30 席" : "Phase 1 Pilot · Only 30 Spots in California"}
            </div>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight text-forest sm:text-5xl">
              {zh ? "圣诞、春节，送一份让人记住你一整年的豪礼" : "A Gift They'll Remember All Year"}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest/80 sm:text-lg">
              {zh
                ? "真正的走地鸡——走满一百万步，才上餐桌。每月一只，送满 12 个月，脚环步数实时可查。"
                : "Real free-range chickens that walk 1,000,000 steps before harvest. One bird a month for 12 months — every step tracked by leg ring."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/gift" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-cream shadow-md hover:bg-forest-light transition">
                <Gift className="h-4 w-4" />
                {zh ? "送体验礼品卡" : "Send a Gift Card"}
              </Link>
              <a href="#pricing" className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-white px-6 py-3 text-sm font-bold text-forest hover:bg-gold/10 transition">
                {zh ? "订一年送家人" : "Gift a Year"}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-5 text-xs text-forest/65">
              {zh ? "加州自家农场 · 自提 / 冷链 / 堂食任选 · 已收到礼品卡？" : "Our own California farm · Pickup / delivery / dine-in · Got a gift card? "}
              <Link href="/redeem" className="underline font-semibold">{zh ? "点这里兑换" : "Redeem here"}</Link>
            </p>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="relative overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-lg">
              <img src="/images/hero-pasture.webp" alt="Two pasture-raised hens wearing StepChicken pedometer leg-bands" className="h-64 w-full object-cover sm:h-72" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-forest/90 px-4 py-2.5 text-xs text-cream backdrop-blur">
                <span>{zh ? "南加州阳光散养牧场 • 每只佩戴计步脚环" : "SoCal Open Pasture • Pedometer Leg-Band"}</span>
                <span className="font-bold text-gold-light">1M GOAL</span>
              </div>
            </div>
            <LiveStepCounter lang={lang} />
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-forest/10 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-forest sm:text-4xl">
            {zh ? "为什么选我们" : "Why Step Chicken"}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div key={item.title} className="rounded-2xl border border-forest/10 bg-cream/60 p-6">
                <item.icon className="h-7 w-7 text-gold-dark" />
                <h3 className="mt-3 font-serif text-lg font-bold text-forest">{item.title}</h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-forest/75">{item.desc}</p>
              </div>
            ))}
          </div>
          <details className="mx-auto mt-8 max-w-3xl rounded-2xl border border-forest/10 bg-cream/50 px-5 py-4 text-sm text-forest/80">
            <summary className="cursor-pointer font-bold text-forest">{zh ? "详情：脚环与出栏标准" : "Details: the leg-band & harvest standard"}</summary>
            <p className="mt-3 leading-relaxed">
              {zh
                ? "每只鸡 3 周龄起佩戴轻量防水计步脚环，在草地上自由觅食奔跑。出栏标准：日均约 10,000 步、累计 1,000,000 步，散养周期约 150–160 天。步数在会员看板实时可见，出栏随箱附可扫码的步数证书。"
                : "From three weeks old every bird wears a lightweight waterproof pedometer band and roams freely. Harvest standard: ~10,000 steps a day to 1,000,000 total, a pasture cycle of ~150–160 days, with a scannable step certificate in every box."}
            </p>
          </details>
        </div>
      </section>

      {/* Breeds */}
      <section id="breeds" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">{zh ? "专鸡专用：精选全美最具特色品种" : "Hand-Picked: America's Most Distinctive Breeds"}</h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">
            {zh ? "会员配比 6 只吃肉型 + 6 只炖汤型；American Bresse 为独立高端线，逐步开放。" : "Membership is 6 meat + 6 soup birds. American Bresse is a separate premium line, opening gradually."}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-sm">
            <img src="/images/breed-meat.webp" alt="White-cut heritage chicken" className="h-44 w-full object-cover border-b border-forest/10" />
            <div className="p-6">
              <span className="inline-block rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">{t.breeds.meat.badge}</span>
              <h3 className="mt-3 font-serif text-xl font-bold text-forest">{t.breeds.meat.name}</h3>
              <p className="mt-1 text-xs font-semibold text-gold-dark">{t.breeds.meat.cycle}</p>
              <p className="mt-3 text-sm leading-relaxed text-forest/80">{t.breeds.meat.desc}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-sm">
            <img src="/images/breed-soup.webp" alt="Slow-simmered heritage chicken soup" className="h-44 w-full object-cover border-b border-forest/10" />
            <div className="p-6">
              <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">{t.breeds.soup.badge}</span>
              <h3 className="mt-3 font-serif text-xl font-bold text-forest">{t.breeds.soup.name}</h3>
              <p className="mt-1 text-xs font-semibold text-gold-dark">{t.breeds.soup.cycle}</p>
              <p className="mt-3 text-sm leading-relaxed text-forest/80">{t.breeds.soup.desc}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border-2 border-gold bg-white shadow-sm">
            <img src="/images/breed-bresse.jpg" alt="Roasted American Bresse chicken, golden and crisp" className="h-44 w-full object-cover border-b border-forest/10" />
            <div className="p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-gold-dark">
                <Crown className="h-3.5 w-3.5" />
                {zh ? "高端限定 · 独立于会员配比" : "Premium · Separate from Membership"}
              </span>
              <h3 className="mt-3 font-serif text-xl font-bold text-forest">American Bresse</h3>
              <p className="mt-1 text-xs font-semibold text-gold-dark">{zh ? "法国布雷斯血统 · 产量极少" : "French Bresse bloodline · Very limited"}</p>
              <p className="mt-3 text-sm leading-relaxed text-forest/80">
                {zh
                  ? "世界公认最好吃的鸡：白羽蓝脚红冠，肉带大理石纹，骨细皮薄。法国原版有原产地保护、按磅卖。我们正在筹备自家高端线，先加入等候名单，开放时第一时间通知。"
                  : "Widely regarded as the finest eating chicken in the world — white feathers, blue legs, marbled meat. We're preparing our own premium line; join the waitlist to hear first."}
              </p>
              <details className="mt-3 text-sm text-forest/80">
                <summary className="cursor-pointer font-bold text-forest">{zh ? "详情：为什么贵" : "Details: why it's prized"}</summary>
                <p className="mt-2 leading-relaxed">
                  {zh
                    ? "布雷斯鸡的基因让脂肪沉进肌肉形成大理石纹，出栏前再以牛奶谷物育肥收尾。法国市场约 $48/磅。我们的 Bresse 同样走满一百万步，育肥在步数达标之后。"
                    : "Bresse genetics marble fat through the meat, finished on milk and grain. In France it sells for ~$48/lb. Ours will walk the full million steps first, then finish."}
                </p>
              </details>
              <a href="mailto:tuostepchicken@gmail.com?subject=American%20Bresse%20Waitlist" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-forest-dark hover:bg-gold-light transition">
                {zh ? "加入等候名单" : "Join the Waitlist"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 border-y border-forest/10 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-forest sm:text-4xl">{zh ? "怎么运作" : "How It Works"}</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {(zh
              ? [["1 · 认领或送礼", "在线付款，礼品卡即时发到邮箱，收礼人自己填地址激活。激活后点击进入「我的鸡场」，能实时监控自己的鸡的步数。"],
                 ["2 · 看它长大", "会员后台实时看步数，每月预约自提、冷链或堂食。"],
                 ["3 · 每月上桌", "走满一百万步才出栏，每月一只，附步数证书。"]]
              : [["1 · Join or Gift", "Pay online; gift cards arrive by email instantly for the recipient to activate. After activation, open 'My Farm' to monitor your chickens' step counts in real time."],
                 ["2 · Watch It Grow", "Track steps live in your dashboard and reserve pickup, delivery, or dine-in monthly."],
                 ["3 · Monthly Harvest", "Harvested only after 1,000,000 steps — one bird a month with its step certificate."]]
            ).map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-forest/10 bg-cream/60 p-6">
                <h3 className="font-serif text-lg font-bold text-forest">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">{desc}</p>
              </div>
            ))}
          </div>
          <details className="mx-auto mt-8 max-w-3xl rounded-2xl border border-forest/10 bg-cream/50 px-5 py-4 text-sm text-forest/80">
            <summary className="cursor-pointer font-bold text-forest">{zh ? "详情：预约与收费" : "Details: reservations & fees"}</summary>
            <p className="mt-3 leading-relaxed">
              {zh
                ? "每月 1–7 日与 15–21 日两个预约窗口。结账只收会员费，存卡可选（默认不勾选）；冷链 $18/次在预约配送时扣除，扣款失败自动改为自提并邮件通知。自提每次送 12 枚鸡蛋；堂食在霸王别鸡生态园，仅收 $18–28 加工费。"
                : "Reservation windows run the 1st–7th and 15th–21st monthly. Checkout charges membership only; saving a card is optional. Cold-chain delivery ($18) is charged when you reserve it; pickup includes 12 free eggs; dine-in cooking is $18–28 at our restaurant."}
            </p>
          </details>
        </div>
      </section>


      {/* Farm Veg Box (coming soon) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-sm lg:grid-cols-2">
          <img src="/images/veg-box.webp" alt={zh ? "农场刚采摘的时令蔬菜箱" : "Freshly harvested farm vegetable box"} className="h-64 w-full object-cover lg:h-full" />
          <div className="p-8 lg:py-10 lg:pr-10">
            <span className="inline-block rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">
              {zh ? "筹备中 · 会员优先" : "Coming Soon · Members First"}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest">
              {zh ? "农场菜箱：鸡在旁边长大的菜" : "Farm Veg Box: Grown Beside the Chickens"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest/80 sm:text-base">
              {zh
                ? "同一片农场，鸡粪做肥、无农药种植，每周一箱时令蔬菜配送到家。会员可加购，与每月一只鸡凑成一桌完整的农场餐。先加入意向名单，开放时会员优先。"
                : "From the same farm: compost-fed, pesticide-free seasonal vegetables, one box a week delivered to your door. Members can add it to their monthly bird for a complete farm table. Join the interest list — members get first access."}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-forest/80">
              {(zh
                ? ["每周一箱，时令轮换：番茄、黄瓜、辣椒、叶菜、香草", "无农药 · 鸡粪肥 · 当天采摘", "会员加购价筹备中，自提免费"]
                : ["Weekly box, seasonal rotation: tomatoes, cucumbers, peppers, greens, herbs", "Pesticide-free · chicken-compost fed · picked same day", "Member add-on pricing in preparation; pickup free"]
              ).map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <a href="mailto:tuostepchicken@gmail.com?subject=Farm%20Veg%20Box%20Interest" className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream hover:bg-forest-light transition">
              {zh ? "加入意向名单" : "Join the Interest List"}
            </a>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">{t.pricing.title}</h2>
          <p className="mt-3 text-sm text-forest/75 sm:text-base">{t.pricing.subtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 pt-4 lg:grid-cols-3">
          {t.pricing.tiers.map((tier) => (
            <div key={tier.id} className={`relative flex flex-col justify-between rounded-2xl p-7 transition ${tier.featured ? "border-2 border-forest bg-white shadow-xl" : "border border-forest/15 bg-white shadow-sm"}`}>
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-white shadow">
                  {zh ? "最受欢迎" : "MOST POPULAR"}
                </span>
              )}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-forest">{tier.name}</h3>
                  <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-gold-dark">{tier.spots}</span>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-forest">${tier.price}</span>
                  <span className="text-sm text-forest/60">/ {zh ? "年" : "year"}</span>
                  {tier.original > tier.price && <span className="text-sm text-forest/40 line-through">${tier.original}</span>}
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-forest/80">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => setSelectedTier({ id: tier.id, name: tier.name, price: tier.price })} className={`mt-7 w-full rounded-xl py-3 text-sm font-bold transition ${tier.featured ? "bg-forest text-cream hover:bg-forest-light" : "border border-forest bg-cream text-forest hover:bg-forest hover:text-cream"}`}>
                {zh ? "立即订购" : "Order Now"}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/gift" className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-white px-6 py-3 text-sm font-bold text-forest hover:bg-gold/10 transition">
            <Gift className="h-4 w-4 text-gold-dark" />
            {zh ? "或送一张礼品卡（$169 起）" : "Or send a gift card (from $169)"}
          </Link>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs font-medium text-forest/75">
          <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
          <span>{t.pricing.guarantee}</span>
        </div>
        <details id="terms" className="scroll-mt-24 mx-auto mt-8 max-w-3xl rounded-2xl border border-forest/15 bg-white px-6 py-5 text-sm text-forest/80">
          <summary className="cursor-pointer font-serif text-lg font-bold text-forest">{zh ? "试点条款与退款说明" : "Pilot Terms & Refunds"}</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {(zh
              ? ["试点会员费预付全年 12 只鸡（6 只吃肉型 + 6 只炖汤型），每月交付 1 只；每只鸡走满 1,000,000 步后才出栏。",
                 "首批鸡预计 2027 年春季开始交付；确切起始月份在鸡苗入场后邮件通知。",
                 "农场自提免费；加州冷链 $18/次（预约配送时从保存的银行卡扣除）；霸王别鸡生态园堂食仅收加工费。",
                 "首只鸡出栏前可随时取消并全额退款；交付开始后未交付的鸡按 $49.92/只比例退款。",
                 "试点无法按计划进行时，未交付部分全额退款。鸡只在加州持牌设施加工。联系：tuostepchicken@gmail.com"]
              : ["Pilot membership prepays 12 chickens (6 meat + 6 soup), one per month, each harvested only after 1,000,000 steps.",
                 "First deliveries expected spring 2027; we email your start month once chicks are placed.",
                 "Pickup is free; CA cold-chain is $18 per delivery charged at reservation; dine-in at our restaurant charges only the cooking fee.",
                 "Full refund before your first harvest; afterwards undelivered birds refund pro-rata at $49.92 each.",
                 "If the pilot cannot proceed, undelivered birds are refunded in full. Processed at a California-licensed facility. Contact: tuostepchicken@gmail.com"]
            ).map((line) => <li key={line}>{line}</li>)}
          </ul>
        </details>
      </section>

      {/* Trust + FAQ */}
      <section className="border-t border-forest/10 bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-center text-sm text-forest/75">
            {zh ? "自家餐厅霸王别鸡生态园 · 2107 Desire Ave, Rowland Heights, CA · 855-666-9988" : "Our restaurant: Bawang Bieji Eco Farm · 2107 Desire Ave, Rowland Heights, CA · 855-666-9988"}
          </p>
          <h2 className="mt-8 text-center font-serif text-2xl font-bold text-forest">{zh ? "常见问题" : "FAQ"}</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-forest/10 bg-cream/50 px-5 py-4 text-sm text-forest/80">
                <summary className="cursor-pointer font-bold text-forest">{q}</summary>
                <p className="mt-2 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FloatingGiftBanner lang={lang} />
      {selectedTier && (
        <CheckoutModal isOpen={!!selectedTier} onClose={() => setSelectedTier(null)} tierId={selectedTier.id} tierName={selectedTier.name} price={selectedTier.price} lang={lang} />
      )}
    </div>
  );
}
