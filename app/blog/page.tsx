"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { posts } from "@/lib/posts";
import { useLang } from "@/lib/useLang";

export default function BlogPage() {
  const [lang, setLang] = useLang();
  const zh = lang === "zh";
  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h1 className="font-serif text-4xl font-bold">{zh ? "农场日志" : "Farm Journal"}</h1>
        <p className="mt-3 text-sm text-forest/75 sm:text-base">
          {zh ? "品种介绍、养殖标准和农场新闻，都记在这里。" : "Breed spotlights, our raising standards, and farm news."}
        </p>
        <div className="mt-10 space-y-5">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block rounded-2xl border border-forest/10 bg-white p-6 shadow-sm transition hover:border-forest/30">
              <div className="flex items-center gap-3 text-xs font-semibold text-gold-dark">
                <span className="rounded-full bg-gold/15 px-2.5 py-0.5">{post.category[lang]}</span>
                <span className="text-forest/50">{post.date}</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-bold">{post.title[lang]}</h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/75">{post.excerpt[lang]}</p>
              <span className="mt-3 inline-block text-sm font-bold text-forest underline">{zh ? "阅读全文 →" : "Read more →"}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
