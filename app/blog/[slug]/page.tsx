"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { posts } from "@/lib/posts";
import { useLang } from "@/lib/useLang";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const [lang, setLang] = useLang();
  const zh = lang === "zh";
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar lang={lang} setLang={setLang} />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Link href="/blog" className="text-sm font-bold underline">{zh ? "← 返回农场日志" : "← Back to Farm Journal"}</Link>
        <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-gold-dark">
          <span className="rounded-full bg-gold/15 px-2.5 py-0.5">{post.category[lang]}</span>
          <span className="text-forest/50">{post.date}</span>
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">{post.title[lang]}</h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-forest/85">
          {post.body[lang].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="mt-12 rounded-2xl border border-forest/10 bg-white p-6 text-center">
          <p className="font-serif text-lg font-bold">{zh ? "一期试点仅 30 席" : "Phase 1 Pilot: Only 30 Spots"}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/#pricing" className="rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream hover:bg-forest-light transition">{zh ? "订一年" : "Join for a Year"}</Link>
            <Link href="/gift" className="rounded-full border-2 border-gold bg-white px-6 py-2.5 text-sm font-bold text-forest hover:bg-gold/10 transition">{zh ? "送礼品卡" : "Send a Gift Card"}</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
