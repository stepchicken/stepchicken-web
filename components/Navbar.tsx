"use client";

import Link from "next/link";
import { Globe, Gift, UserCheck } from "lucide-react";
import { copy, Lang } from "@/lib/i18n";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const t = copy[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/images/logo-mark.png" alt="StepChicken logo" className="h-10 w-10 object-contain" />
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-forest">
              {t.brand}
            </span>
            <span className="ml-2 hidden rounded-full bg-gold/15 px-2 py-0.5 text-xs font-medium text-gold-dark sm:inline-block">
              stepchicken.com
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-forest/80 md:flex">
          <a href="/#how-it-works" className="hover:text-forest transition">
            {t.nav.promise}
          </a>
          <a href="/#breeds" className="hover:text-forest transition">
            {t.nav.breeds}
          </a>
          <a href="/#pricing" className="hover:text-forest transition">
            {t.nav.pricing}
          </a>
          <Link href="/blog" className="hover:text-forest transition">
            {lang === "zh" ? "农场日志" : "Journal"}
          </Link>
          <Link
            href="/gift"
            className="flex items-center gap-1.5 font-semibold text-gold-dark hover:text-gold transition"
          >
            <Gift className="h-4 w-4" />
            {t.nav.gift}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="flex items-center gap-1.5 rounded-full border border-forest/20 px-3 py-1.5 text-xs font-medium text-forest hover:bg-forest/5 transition"
            title="Switch Language / 切换语言"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "en" ? "中文" : "EN"}
          </button>

          <Link
            href="/redeem"
            className="hidden rounded-full border border-forest/20 px-3.5 py-1.5 text-xs font-semibold text-forest hover:bg-forest/5 sm:inline-flex"
          >
            {t.nav.redeem}
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-cream hover:bg-forest-light transition"
          >
            <UserCheck className="h-3.5 w-3.5" />
            {t.nav.dashboard}
          </Link>
        </div>
      </div>
    </header>
  );
}
