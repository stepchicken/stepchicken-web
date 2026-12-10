"use client";

import { useState } from "react";
import {
  Activity,
  Award,
  Copy,
  Check,
  UtensilsCrossed,
  Truck,
  Store,
  Share2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ReservationPanel from "@/components/ReservationPanel";
import { Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

export default function MemberDashboardPage() {
  const [lang, setLang] = useLang();
  const [copied, setCopied] = useState(false);
  const [nextMode, setNextMode] = useState<"cold_chain_48h" | "farm_pickup" | "restaurant_dine_in">("restaurant_dine_in");
  const [restaurant, setRestaurant] = useState("霸王别鸡生态园 (Bawang Bieji Eco Farm - Rowland Heights)");
  const [dishStyle, setDishStyle] = useState("金牌白切鸡 (White-Cut Heritage Chicken)");
  const [savedBanner, setSavedBanner] = useState(false);

  const referralLink = "https://stepchicken.com/?ref=SC-DEMO-0000";

  const copyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-2xl border border-gold/50 bg-gold/10 px-5 py-3.5 text-sm font-medium text-forest">
          {lang === "zh"
            ? "预览模式：以下为示例数据，展示会员看板的样子。试点上线后，会员登录即可看到自己鸡的真实步数。"
            : "Preview mode: this is sample data showing how the member dashboard works. When the pilot launches, members sign in to see their own birds' real step counts."}
        </div>
        <ReservationPanel lang={lang} />

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-forest/15 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <span className="rounded-full bg-gold/15 px-3 py-0.5 text-xs font-bold text-gold-dark">
              {lang === "zh" ? "一期创始会员 • 年度 12 只配额（6吃肉 + 6炖汤）" : "Phase 1 Founding Member • 12 Birds/Yr (6 Meat + 6 Soup)"}
            </span>
            <h1 className="mt-2 font-serif text-2xl font-bold text-forest sm:text-3xl">
              {lang === "zh" ? "我的云养鸡牧场看板 (My Flock)" : "My Flock Dashboard"}
            </h1>
          </div>
          <div className="text-left sm:text-right text-xs text-forest/70">
            <div>{lang === "zh" ? "剩余年度配额" : "Remaining Annual Quota"}</div>
            <div className="font-serif text-xl font-bold text-forest">
              5 {lang === "zh" ? "吃肉型" : "Meat"} + 6 {lang === "zh" ? "炖汤型" : "Soup"}
            </div>
          </div>
        </div>

        {/* Active Birds Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Bird #1 - Ready for Harvest */}
          <div className="rounded-2xl border-2 border-emerald-700/30 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800">
                {lang === "zh" ? "已走满一百万步 • 本月即将出栏" : "1,000,000 Steps Reached • Ready"}
              </span>
              <span className="font-mono text-xs text-forest/60">Tag #SC-CA-0418</span>
            </div>
            <h3 className="mt-3 font-serif text-xl font-bold text-forest">
              “小飞侠 (Dash)” — Freedom Ranger ({lang === "zh" ? "A类吃肉型" : "Meat Bird"})
            </h3>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-emerald-800">1,024,800</span>
              <span className="text-xs text-forest/60">/ 1,000,000 steps (goal reached)</span>
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-cream">
              <div className="h-full w-full rounded-full bg-emerald-700" />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                <Award className="h-4 w-4" />
                {lang === "zh" ? "《一百万步运动履历证书》已生成" : "1,000,000-Step Certificate Ready"}
              </span>
              <span className="font-medium text-forest underline cursor-pointer">
                {lang === "zh" ? "查看电子证书" : "View Certificate"}
              </span>
            </div>
          </div>

          {/* Bird #2 - In Pasture */}
          <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-gold/15 px-3 py-0.5 text-xs font-bold text-gold-dark">
                {lang === "zh" ? "牧场奔跑中 • 预计下月出栏" : "Active on Pasture • Next Month"}
              </span>
              <span className="font-mono text-xs text-forest/60">Tag #SC-CA-0192</span>
            </div>
            <h3 className="mt-3 font-serif text-xl font-bold text-forest">
              “金汤圆 (Goldie)” — Barred Rock ({lang === "zh" ? "B类炖汤型" : "Soup Bird"})
            </h3>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-forest">689,100</span>
              <span className="text-xs text-forest/60">/ 1,000,000 steps (68.9%)</span>
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-cream">
              <div className="h-full w-[69%] rounded-full bg-gold" />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3 text-xs text-forest/70">
              <span className="inline-flex items-center gap-1">
                <Activity className="h-4 w-4 text-forest" />
                {lang === "zh" ? "日均步数：9,850 步 | 饲料：有机粮+新鲜生菜羽衣甘蓝" : "Avg: 9,850 steps/day | Organic Feed + Fresh Greens"}
              </span>
            </div>
          </div>
        </div>

        {/* Next Bird Fulfillment Selector */}
        <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-forest text-balance">
            {lang === "zh" ? "本月出栏走地鸡履约方式预约" : "Configure Your Upcoming Bird Fulfillment"}
          </h2>
          <p className="mt-1 text-xs text-forest/70">
            {lang === "zh"
              ? "您可随时切换冷链直送、自提领 12 颗土鸡蛋，或预约到旗下餐厅霸王别鸡生态园现做堂食（仅收加工费，用餐环境免费）。"
              : "Switch between 48h cold-chain delivery, pickup (+12 free eggs), or chef dine-in cooking."}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <button
              type="button"
              onClick={() => setNextMode("cold_chain_48h")}
              className={`rounded-xl border p-4 text-left ${
                nextMode === "cold_chain_48h" ? "border-2 border-forest bg-cream/60" : "border-forest/15"
              }`}
            >
              <Truck className="h-5 w-5 text-forest" />
              <div className="mt-2 text-sm font-bold">
                {lang === "zh" ? "48小时加州冷链到家" : "48-Hr CA Cold-Chain"}
              </div>
              <div className="mt-1 text-xs text-forest/65">
                {lang === "zh" ? "周二屠宰，周三发出，周四送达（48 小时内）" : "Ships Wed, arrives chilled within 48 hrs"}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setNextMode("farm_pickup")}
              className={`rounded-xl border p-4 text-left ${
                nextMode === "farm_pickup" ? "border-2 border-forest bg-cream/60" : "border-forest/15"
              }`}
            >
              <Store className="h-5 w-5 text-gold-dark" />
              <div className="mt-2 text-sm font-bold">
                {lang === "zh" ? "上门自提（送 12 颗土鸡蛋）" : "Farm / Hub Pickup (+12 Eggs)"}
              </div>
              <div className="mt-1 text-xs text-gold-dark font-semibold">
                {lang === "zh" ? "现场自提免费赠送 12 颗新鲜散养土鸡蛋" : "Includes 1 dozen free pasture eggs"}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setNextMode("restaurant_dine_in")}
              className={`rounded-xl border p-4 text-left ${
                nextMode === "restaurant_dine_in" ? "border-2 border-forest bg-cream/60" : "border-forest/15"
              }`}
            >
              <UtensilsCrossed className="h-5 w-5 text-forest" />
              <div className="mt-2 text-sm font-bold">
                {lang === "zh" ? "旗下餐厅现做堂食（仅收加工费）" : "Dine-In at Our Own Restaurant"}
              </div>
              <div className="mt-1 text-xs text-forest/65">
                {lang === "zh" ? "霸王别鸡生态园主厨现烹，仅收 $18–$28 加工费，用餐环境免费" : "Chefs at Bawang Bieji Eco Farm cook it fresh — only $18–$28 cooking fee, free dining space"}
              </div>
            </button>
          </div>

          {nextMode === "restaurant_dine_in" && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-cream p-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "选择餐厅" : "Select Restaurant"}
                </label>
                <select
                  value={restaurant}
                  onChange={(e) => setRestaurant(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
                >
                  <option>霸王别鸡生态园 (Bawang Bieji Eco Farm - Rowland Heights)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest">
                  {lang === "zh" ? "预约代加工菜式（到店仅收加工费）" : "Select Dish Style (Cooking Fee Only)"}
                </label>
                <select
                  value={dishStyle}
                  onChange={(e) => setDishStyle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm"
                >
                  <option>金牌白切鸡 / 葱油走地鸡 (加工费 $18)</option>
                  <option>生炒走地鸡煲 (加工费 $22)</option>
                  <option>老火花胶滋补走地鸡汤 (加工费 $28)</option>
                </select>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between">
            {savedBanner ? (
              <span className="text-xs font-bold text-emerald-700">
                ✓ {lang === "zh" ? "本月履约预约已保存！" : "Fulfillment preference saved!"}
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => setSavedBanner(true)}
              className="rounded-xl bg-forest px-5 py-2.5 text-xs font-bold text-cream hover:bg-forest-light transition"
            >
              {lang === "zh" ? "保存本月履约设置" : "Save Fulfillment Preference"}
            </button>
          </div>
        </div>

        {/* Referral Program Card */}
        <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark">
                <Share2 className="h-4 w-4" />
                Give $40, Get $40
              </div>
              <h3 className="mt-1 font-serif text-lg font-bold text-forest">
                {lang === "zh"
                  ? "邀请好友认领，双方各得 $40（或额外获赠 1 只一百万步走地鸡）"
                  : "Share Your Referral Link: Give $40, Get $40 (or 1 Bonus Bird)"}
              </h3>
              <p className="mt-1 text-xs text-forest/70">
                {lang === "zh"
                  ? "累计成功推荐 3 位好友，直接免除您下一年度 $599 续费！"
                  : "Refer 3 friends and get your next year's 12-bird membership 100% FREE."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                readOnly
                value={referralLink}
                className="w-60 rounded-xl border border-forest/20 bg-cream px-3 py-2 font-mono text-xs"
              />
              <button
                type="button"
                onClick={copyReferral}
                className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-4 py-2 text-xs font-bold text-cream hover:bg-forest-light"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
