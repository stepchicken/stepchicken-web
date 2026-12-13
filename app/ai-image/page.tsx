'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const ASPECTS = [
  { value: '3:4', label: '竖版 3:4（封面推荐）' },
  { value: '1:1', label: '方形 1:1' },
  { value: '4:3', label: '横版 4:3' },
] as const

const EXAMPLES = [
  '一盘热气腾腾的红烧肉，家常菜摆盘，暖色灯光',
  '洛杉矶棕榈树街道边的温馨小公寓外观，阳光明媚',
  '二手沙发放在明亮客厅里，干净整洁',
  '华人私厨在厨房颠勺，火焰和蒸汽，食欲感拉满',
]

export default function AiImagePage() {
  const router = useRouter()
  const [token, setToken] = useState('')
  const [prompt, setPrompt] = useState('')
  const [aspect, setAspect] = useState<string>('3:4')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [resultUrl, setResultUrl] = useState('')
  const [quota, setQuota] = useState<{ used: number; allowance: number; remaining: number } | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) { router.push('/auth'); return }
      setToken(data.session.access_token)
      const res = await fetch('/api/ai-image', {
        headers: { Authorization: `Bearer ${data.session.access_token}` },
      })
      if (res.ok) setQuota(await res.json())
    })
  }, [router])

  const generate = async () => {
    if (!prompt.trim()) { setError('请先描述一下你想要的图片'); return }
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/ai-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt: prompt.trim(), aspect }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || '生成失败，请稍后再试'); return }
      setResultUrl(data.url)
      setQuota({ used: data.used, allowance: data.allowance, remaining: data.remaining })
    } catch {
      setError('网络出错，请稍后再试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold text-gray-900">🎨 免费 AI 生图</h1>
      <p className="text-sm text-gray-500 mt-1">
        不用等 ChatGPT / Gemini 免费额度，登录每天免费生成 5 张；发一篇帖子再 +10 张（每日上限 30 张）。
        生成的图可以直接当帖子封面。
      </p>
      {quota && (
        <p className="text-sm mt-2 text-red-600 font-medium">
          今日已用 {quota.used} / {quota.allowance} 张，还剩 {quota.remaining} 张
        </p>
      )}

      <div className="card p-4 mt-4">
        <label className="block text-xs text-gray-500 mb-1">描述你想要的图片（中文就行，越具体越好）</label>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="例如：一盘热气腾腾的红烧肉，家常菜摆盘，暖色灯光"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {EXAMPLES.map(ex => (
            <button key={ex} type="button" onClick={() => setPrompt(ex)}
              className="text-xs bg-gray-50 border border-gray-200 rounded-full px-2.5 py-1 text-gray-600 hover:border-red-300">
              {ex.slice(0, 18)}…
            </button>
          ))}
        </div>

        <label className="block text-xs text-gray-500 mt-4 mb-1">尺寸</label>
        <div className="flex gap-2">
          {ASPECTS.map(a => (
            <button key={a.value} type="button" onClick={() => setAspect(a.value)}
              className={`text-xs rounded-lg px-3 py-2 border ${aspect === a.value
                ? 'border-red-500 text-red-600 bg-red-50 font-medium'
                : 'border-gray-200 text-gray-600'}`}>
              {a.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm mt-4">{error}</div>
        )}

        <button type="button" onClick={generate} disabled={loading}
          className="w-full btn-primary py-3 text-base mt-4 disabled:opacity-60">
          {loading ? '生成中，大约 10–30 秒…' : '✨ 生成图片'}
        </button>
      </div>

      {resultUrl && (
        <div className="card p-4 mt-4">
          <img src={resultUrl} alt="AI 生成图" className="w-full rounded-lg" />
          <div className="flex gap-2 mt-3">
            <a href={`/post/new?aiImage=${encodeURIComponent(resultUrl)}`}
              className="flex-1 text-center btn-primary py-2.5 text-sm">
              用这张图发帖
            </a>
            <a href={resultUrl} download target="_blank" rel="noreferrer"
              className="flex-1 text-center border border-gray-200 rounded-lg py-2.5 text-sm text-gray-700">
              下载图片
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-2">图片右下角带 bighongshu.com 水印。租房帖使用 AI 图会自动标注「AI示意图」。</p>
        </div>
      )}
    </div>
  )
}
