'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'
import { useLang, getT } from '@/lib/i18n'

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null)
  const [coinBalance, setCoinBalance] = useState<number | null>(null)
  const { lang, toggle } = useLang()
  const t = getT(lang)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      if (data.user) {
        supabase
          .from('coin_balances')
          .select('balance')
          .eq('user_id', data.user.id)
          .single()
          .then(({ data: balData }) => setCoinBalance(balData?.balance ?? 0))
      }
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        supabase
          .from('coin_balances')
          .select('balance')
          .eq('user_id', session.user.id)
          .single()
          .then(({ data: balData }) => setCoinBalance(balData?.balance ?? 0))
      } else {
        setCoinBalance(null)
      }
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <nav className="bg-red-600 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-center">
          <Image src="/logo.png" alt="大红书" width={32} height={32} className="rounded-lg" />
          <span className="text-xs font-bold tracking-wide leading-tight">大红书</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/ai-image" className="text-white text-sm opacity-90 hover:opacity-100 whitespace-nowrap">
            🎨 AI生图
          </Link>
          <Link href="/circles" className="text-white text-sm opacity-90 hover:opacity-100 whitespace-nowrap">
            {t('circles')} Circles
          </Link>
          <Link href="/circles/new/select" className="bg-white text-red-600 text-sm font-medium px-3 py-1.5 rounded-full hover:bg-red-50 transition-colors whitespace-nowrap">
            {t('newCircle')} Post
          </Link>
          {user ? (
            <>
              {coinBalance !== null && (
                <span className="text-white text-xs opacity-80 flex items-center gap-0.5 whitespace-nowrap">
                  🪙 {coinBalance}
                </span>
              )}
              <Link href="/profile" className="text-white text-sm opacity-90 hover:opacity-100 whitespace-nowrap">
                {t('myProfile')} Me
              </Link>
            </>
          ) : (
            <Link href="/auth" className="text-white text-sm opacity-90 hover:opacity-100 whitespace-nowrap">
              {t('login')} Login
            </Link>
          )}
          {/* 繁简切换按钮 */}
          <button
            onClick={toggle}
            title={lang === 'zh-CN' ? '切換繁體中文' : '切换简体中文'}
            className="text-white text-xs opacity-70 hover:opacity-100 border border-white/40 hover:border-white/80 rounded px-1.5 py-0.5 transition-all whitespace-nowrap"
          >
            {t('langToggle')}
          </button>
        </div>
      </div>
    </nav>
  )
}
