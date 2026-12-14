"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Gift } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const KEY = "sc-gift-banner-dismissed";

export default function FloatingGiftBanner({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);
  const [detail, setDetail] = useState(false);

  useEffect(() => {
    try {
      const today = new Date().toDateString();
      if (localStorage.getItem(KEY) === today) return;
    } catch {}
    const timer = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  const close = () => {
    try {
      localStorage.setItem(KEY, new Date().toDateString());
    } catch {}
    setShow(false);
  };

  const zh = lang === "zh";

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[370px]">
      <div className="relative rounded-2xl border border-gold/40 bg-forest p-5 text-cream shadow-2xl">
        <button
          onClick={close}
          aria-label={zh ? "关闭" : "Close"}
          className="absolute right-3 top-3 rounded-full p-1 text-cream/70 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 text-gold-light">
          <Gift className="h-5 w-5" />
          <span className="text-xs font-bold tracking-wide">
            {zh ? "圣诞 · 春节送礼" : "Christmas · Lunar New Year"}
          </span>
        </div>
        <h2 className="mt-2 pr-6 font-serif text-xl font-bold leading-snug">
          {zh
            ? "圣诞、春节送礼别发愁"
            : "Christmas & Lunar New Year gifting, solved"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cream/90">
          {zh
            ? "送一份让人记住你一整年的豪礼！真正的走地鸡——走满一百万步，才上你的餐桌。每月一只，精致礼盒，冷链 48 小时送达（仅限加州），一送就是 12 个月。"
            : "A gift they'll remember you for all year. Real pasture-raised chicken — 1,000,000 steps before it reaches your table. One bird a month in a gift box, 48-hour cold-chain delivery (California only), for a full 12 months."}
        </p>
        <p className="mt-2 text-sm text-cream/90">
          {zh ? "还可以自提、堂食。" : "Farm pickup and dine-in available too."}{" "}
          <button
            onClick={() => setDetail(!detail)}
            className="font-bold text-gold-light underline hover:text-white"
          >
            {zh ? "详情" : "Details"}
          </button>
        </p>
        {detail && (
          <p className="mt-2 rounded-xl bg-white/10 p-3 text-xs leading-relaxed text-cream/90">
            {zh
              ? "自提每次送 12 颗散养土鸡蛋；堂食在我们自己的霸王别鸡生态园，厨师现做、只收 $18–$28 加工费。冷链配送 $18/次，预约时收取。每月在会员后台自由切换方式。"
              : "Pickup includes 12 free pasture eggs every time. Dine-in at our own Bawang Bieji Eco Farm — chef-cooked, $18–$28 cooking fee only. Cold-chain delivery is $18 per delivery, charged at reservation. Switch methods monthly in your member dashboard."}
          </p>
        )}
        <div className="mt-4 flex gap-2.5">
          <Link
            href="/gift"
            className="flex-1 rounded-full bg-gold px-4 py-2.5 text-center text-sm font-bold text-forest hover:bg-gold-light transition"
          >
            {zh ? "送体验礼品卡" : "Gift Experience Card"}
          </Link>
          <a
            href="#pricing"
            onClick={close}
            className="flex-1 rounded-full border border-cream/40 px-4 py-2.5 text-center text-sm font-bold text-cream hover:bg-white/10 transition"
          >
            {zh ? "订一年" : "Join for a Year"}
          </a>
        </div>
      </div>
    </div>
  );
}
