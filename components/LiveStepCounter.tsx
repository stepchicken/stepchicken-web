"use client";

import { useState, useEffect } from "react";
import { Activity, ShieldCheck, BatteryCharging } from "lucide-react";
import { copy, Lang } from "@/lib/i18n";

export default function LiveStepCounter({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [category, setCategory] = useState<"meat" | "soup">("meat");
  const [meatSteps, setMeatSteps] = useState(843200);
  const [soupSteps, setSoupSteps] = useState(964800);

  // Subtle live simulation tick to reflect real-time IoT gateway telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setMeatSteps((prev) => (prev < 1000000 ? prev + Math.floor(Math.random() * 40) + 10 : 1000000));
      setSoupSteps((prev) => (prev < 1000000 ? prev + Math.floor(Math.random() * 30) + 10 : 1000000));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const currentSteps = category === "meat" ? meatSteps : soupSteps;
  const bandId = category === "meat" ? "SC-CA-0418 (Freedom Ranger)" : "SC-CA-0192 (Barred Rock)";
  const dailyAvg = category === "meat" ? "9,860" : "9,420";
  const pct = Math.min(100, Math.round((currentSteps / 1000000) * 100));

  return (
    <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-forest/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest/70">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600"></span>
          </span>
          {t.hero.counterTitle}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-forest/5 px-2.5 py-0.5 text-xs font-medium text-forest">
          <BatteryCharging className="h-3.5 w-3.5 text-emerald-700" /> {lang === "zh" ? "电量" : "Battery"} 96%
        </span>
      </div>

      {/* Category Toggle */}
      <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-cream p-1">
        <button
          type="button"
          onClick={() => setCategory("meat")}
          className={`rounded-lg py-2 px-3 text-xs font-semibold transition ${
            category === "meat"
              ? "bg-forest text-cream shadow-sm"
              : "text-forest/70 hover:text-forest"
          }`}
        >
          {t.hero.meatTab}
        </button>
        <button
          type="button"
          onClick={() => setCategory("soup")}
          className={`rounded-lg py-2 px-3 text-xs font-semibold transition ${
            category === "soup"
              ? "bg-forest text-cream shadow-sm"
              : "text-forest/70 hover:text-forest"
          }`}
        >
          {t.hero.soupTab}
        </button>
      </div>

      {/* Step Counter Readout */}
      <div className="mt-5 flex items-baseline justify-between">
        <div>
          <div className="text-3xl font-bold tracking-tight text-forest sm:text-4xl font-serif">
            {currentSteps.toLocaleString()}
            <span className="text-base font-normal text-forest/50"> / 1,000,000</span>
          </div>
          <p className="mt-1 text-xs text-forest/65">
            Tag: <span className="font-mono font-medium text-forest">{bandId}</span>
          </p>
        </div>
        <div className="text-right">
          <span className="inline-block rounded-lg bg-gold/15 px-2.5 py-1 text-sm font-bold text-gold-dark">
            {pct}%
          </span>
          <p className="mt-1 text-xs text-forest/60">~{dailyAvg} steps/day</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-cream">
        <div
          className="h-full rounded-full bg-gradient-to-r from-forest to-gold transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-forest/70">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="h-4 w-4 text-emerald-700" />
          {t.hero.verifiedLabel}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-forest">
          <Activity className="h-3.5 w-3.5" /> LoRa Gateway Synced
        </span>
      </div>
    </div>
  );
}
