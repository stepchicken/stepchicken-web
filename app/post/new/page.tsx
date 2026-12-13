'use client'
import { useEffect, useState, useRef } from 'react'
import { supabase, CATEGORIES } from '@/lib/supabase'
import { SELECTABLE_CATEGORIES } from '@/lib/categories'
import type { Category } from '@/lib/supabase'
import { checkPost } from '@/lib/moderation'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { REGIONS } from '@/components/RegionSelector'

export default function NewPostPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const [warning, setWarning] = useState('')
  const [modTips, setModTips] = useState<string[]>([])
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  // Step 1: pick category, Step 2: fill form
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [categoryLocked, setCategoryLocked] = useState(false)

  // Location autocomplete
  const [locationInput, setLocationInput] = useState('')
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [approvedCustomCities, setApprovedCustomCities] = useState<string[]>([])
  const locationRef = useRef<HTMLDivElement>(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    contact_phone: '',
    contact_wechat: '',
    contact_email: '',
  })
  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  // AI 生成的封面图（已上传到 Storage 的 URL，发布时排在最前面）
  const [aiImages, setAiImages] = useState<string[]>([])
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')
  const [circles, setCircles] = useState<{ id: string; slug: string; name_zh: string; emoji: string }[]>([])
  const [selectedCircleId, setSelectedCircleId] = useState<string>('')
  const [createCircle, setCreateCircle] = useState(false)
  const [circleName, setCircleName] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/auth')
      else setUser(data.user)
    })
    supabase.from('circles').select('id, slug, name_zh, emoji').order('member_count', { ascending: false }).then(({ data }) => {
      setCircles(data || [])
    })
    const params = new URLSearchParams(window.location.search)
    const circleSlug = params.get('circle')
    if (circleSlug) {
      supabase.from('circles').select('id').eq('slug', circleSlug).single().then(({ data }) => {
        if (data) setSelectedCircleId(data.id)
      })
    }
    // 如果 URL 带了 category 参数，直接跳到第二步
    const presetCategory = params.get('category') as Category | null
    if (presetCategory) {
      setSelectedCategory(presetCategory)
      setCategoryLocked(true)
      setStep(2)
    }
    // 从 AI 生图页带过来的图
    const aiImage = params.get('aiImage')
    if (aiImage) setAiImages([aiImage])
  }, [])

  // AI 生成封面：按标题 + 分类生成，自动挂到帖子图片最前面
  const handleAiCover = async () => {
    if (!form.title.trim()) { setAiError('先填标题，AI 按标题生成封面'); return }
    setAiLoading(true); setAiError('')
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData.session?.access_token
      if (!token) { setAiError('请先登录'); return }
      const catZh = selectedCategory ? CATEGORIES[selectedCategory].zh : ''
      const res = await fetch('/api/ai-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          prompt: `为一篇${catZh}帖子生成封面图，主题：${form.title.trim()}。${form.description.trim().slice(0, 200)}`,
          aspect: '3:4',
          category: selectedCategory || '',
        }),
      })
      const data = await res.json()
      if (!res.ok) { setAiError(data.error || '生成失败，请稍后再试'); return }
      setAiImages(prev => [data.url, ...prev].slice(0, maxImages))
    } catch {
      setAiError('网络出错，请稍后再试')
    } finally {
      setAiLoading(false)
    }
  }

  // Load approved custom cities for autocomplete
  useEffect(() => {
    supabase
      .from('custom_regions')
      .select('city_name')
      .eq('approved', true)
      .then(({ data }) => {
        if (data) setApprovedCustomCities(data.map((r: { city_name: string }) => r.city_name))
      })
  }, [])

  // Update suggestions when location input changes
  useEffect(() => {
    if (!locationInput.trim()) {
      setLocationSuggestions([])
      setShowSuggestions(false)
      return
    }
    const allCities = [
      ...REGIONS.filter(r => r.id !== 'all').map(r => r.zh),
      ...approvedCustomCities,
    ]
    const seen = new Set<string>()
    const filtered = allCities.filter(c => {
      if (seen.has(c)) return false
      seen.add(c)
      return c.includes(locationInput)
    }).slice(0, 5)
    setLocationSuggestions(filtered)
    setShowSuggestions(filtered.length > 0)
  }, [locationInput, approvedCustomCities])

  // Close suggestions on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const maxImages = selectedCategory ? CATEGORIES[selectedCategory].maxImages : 4

  const handleCategorySelect = (key: Category) => {
    setSelectedCategory(key)
  }

  const handleCategoryConfirm = () => {
    if (!selectedCategory) return
    // 组队打球直接跳建圈页面（球队模式）
    if (selectedCategory === 'sports-club') {
      router.push('/circles/new?type=club')
      return
    }
    setStep(2)
  }

  const handleImages = (files: FileList | null) => {
    if (!files) return
    const selected = Array.from(files).slice(0, maxImages - images.length)
    const newImages = [...images, ...selected].slice(0, maxImages)
    setImages(newImages)
    setPreviews(newImages.map(f => URL.createObjectURL(f)))
  }

  const removeImage = (i: number) => {
    const newImages = images.filter((_, idx) => idx !== i)
    setImages(newImages)
    setPreviews(newImages.map(f => URL.createObjectURL(f)))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setWarning('')
    setError('')
    setModTips([])

    if (!form.title.trim() || !form.description.trim()) {
      setError('请填写标题和描述')
      return
    }

    const check = checkPost(form.title, form.description)
    if (!check.safe) {
      setWarning(check.warning || '内容不当')
      return
    }
    if (check.tips?.length) setModTips(check.tips)

    setLoading(true)

    try {
      const imageUrls: string[] = [...aiImages]
      for (const file of images) {
        const ext = file.name.split('.').pop()
        const path = `${user!.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
        const { error: upErr } = await supabase.storage
          .from('post-images')
          .upload(path, file)
        if (!upErr) {
          const { data } = supabase.storage.from('post-images').getPublicUrl(path)
          imageUrls.push(data.publicUrl)
        }
      }

      const { data, error: postErr } = await supabase.from('posts').insert({
        user_id: user!.id,
        category: selectedCategory,
        title: form.title.trim(),
        // 租房类帖子用了 AI 图：描述开头自动标注，防假房源误会
        description: (aiImages.length > 0 && ['housing', 'rental', 'looking'].includes(selectedCategory || '')
          ? '【封面为AI示意图】\n' : '') + form.description.trim(),
        price: form.price.trim() || null,
        location: form.location.trim() || null,
        contact_phone: form.contact_phone.trim() || null,
        contact_wechat: form.contact_wechat.trim() || null,
        contact_email: form.contact_email.trim() || null,
        images: imageUrls,
        status: 'active',
        circle_id: selectedCircleId || null,
      }).select().single()

      if (postErr) throw postErr

      // 如果用户选择创建小圈子，自动建圈并关联这个帖子
      if (createCircle && circleName.trim() && data?.id) {
        const slug = `user-${user!.id.slice(0, 8)}-${Date.now()}`
        const catEmoji = selectedCategory ? CATEGORIES[selectedCategory].emoji : '🔴'
        const { data: newCircle } = await supabase.from('circles').insert({
          name_zh: circleName.trim(),
          name_en: circleName.trim(),
          slug,
          description_zh: `${circleName.trim()} 的小圈子`,
          description_en: circleName.trim(),
          emoji: catEmoji,
          member_count: 1,
          owner_id: user!.id,
          post_id: data.id,
        }).select().single()
        // 圈主自动加入
        if (newCircle) {
          await supabase.from('circle_members').insert({ circle_id: newCircle.id, user_id: user!.id })
        }
      }

      // 发帖奖励 5 红币
      await fetch('/api/coins/award', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user!.id,
          amount: 5,
          type: 'post',
          description: '📝 发帖奖励',
          refId: data.id,
        }),
      })

      // 统计城市帖子数量（用于城市自动成长）
      const cityName = form.location.trim()
      if (cityName) {
        await fetch('/api/regions/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cityName }),
        })
      }

      // 私厨美食直接去管理后台添加菜品
      if (selectedCategory === 'homechef') {
        router.push(`/post/${data.id}/manage`)
      } else {
        router.push(`/post/${data.id}`)
      }
    } catch (err: any) {
      setError(err.message || '发帖失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const update = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    if (k === 'location') setLocationInput(v)
  }

  const selectLocationSuggestion = (city: string) => {
    setForm(f => ({ ...f, location: city }))
    setLocationInput(city)
    setShowSuggestions(false)
  }

  // ── Step 1：选择分类 ──────────────────────────────
  if (step === 1) {
    return (
      <div className="max-w-xl mx-auto">
        <h1 className="text-xl font-bold text-gray-900 mb-2">发布帖子</h1>
        <p className="text-sm text-red-500 font-medium mb-1">发帖免费 · 无需审核 · 立即展示</p>
        <p className="text-sm text-gray-400 mb-6">第一步：选择分类</p>

        <div className="grid grid-cols-2 gap-3">
          {SELECTABLE_CATEGORIES.map(cat => {
            const key = cat.slug
            const isSelected = selectedCategory === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCategorySelect(key as Category)}
                className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-red-500 bg-red-50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50/30'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
                )}
                <div className="text-2xl mb-1">{cat.emoji}</div>
                <div className="font-medium text-gray-800 text-sm">{cat.zh}</div>
                <div className="text-xs text-gray-400">{cat.en}</div>
              </button>
            )
          })}
        </div>

        <button
          onClick={handleCategoryConfirm}
          disabled={!selectedCategory}
          className="w-full btn-primary py-3 text-base mt-6 disabled:opacity-40"
        >
          {selectedCategory ? `下一步：填写${CATEGORIES[selectedCategory].zh}信息 →` : '请先选择分类'}
        </button>
      </div>
    )
  }

  // ── Step 2：填写内容 ──────────────────────────────
  const cat = CATEGORIES[selectedCategory!]
  const isHomechef = selectedCategory === 'homechef'
  const isLifestyle = selectedCategory === 'lifestyle'
  const isGolf = selectedCategory === 'golf'

  return (
    <div className="max-w-xl mx-auto">
      {/* Header with back button */}
      <div className="flex items-center gap-3 mb-6">
        {!categoryLocked && (
          <button
            onClick={() => setStep(1)}
            className="text-gray-400 hover:text-gray-600 text-sm flex items-center gap-1"
          >
            ← 返回
          </button>
        )}
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {cat.emoji} {cat.zh}
          </h1>
          <p className="text-xs text-gray-400">第二步：填写详情</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* 私厨美食：专属提示 + 免责声明 */}
        {isHomechef && (
          <div className="space-y-3">
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm text-orange-700">
              🍜 这里先建你的特色介绍，发布后会直接进入<strong>菜单管理后台</strong>，在那里添加菜品和价格
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-xs text-yellow-800 space-y-2">
              <p className="font-semibold">⚠️ 法律免责声明</p>
              <p>本平台仅提供信息展示服务，不参与任何食品交易，不对食品安全及合规性承担责任。</p>
              <p>在加州销售自制食品须遵守《家庭食品法》(Cottage Food Law) 相关规定。发布者须自行确保符合当地食品经营法规，并承担全部法律责任。</p>
              <label className="flex items-start gap-2 cursor-pointer mt-2">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 accent-red-500"
                />
                <span>我已了解上述声明，并同意自行承担所有法律责任。</span>
              </label>
            </div>
          </div>
        )}

        {/* Basic info */}
        <div className="card p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">标题 Title *</label>
            <input value={form.title} onChange={e => update('title', e.target.value)}
              placeholder={isHomechef ? '例：阿姨家私房菜·每周五六营业' : '简短描述你的帖子'}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isHomechef ? '简介 About' : '详情 Description'} *
            </label>
            <textarea value={form.description} onChange={e => update('description', e.target.value)}
              rows={4}
              placeholder={isHomechef ? '介绍你的私厨特色、营业时间、地区...' : '详细描述...'}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400 resize-none" />
          </div>

          {isGolf && (
            <div ref={locationRef} className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">地点 Location</label>
              <input
                value={locationInput}
                onChange={e => update('location', e.target.value)}
                onFocus={() => locationSuggestions.length > 0 && setShowSuggestions(true)}
                placeholder="SGV / Irvine..."
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
              />
              {showSuggestions && (
                <ul className="absolute z-10 left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  {locationSuggestions.map(city => (
                    <li key={city}>
                      <button type="button" onMouseDown={() => selectLocationSuggestion(city)}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-gray-700">{city}</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {!isHomechef && !isLifestyle && !isGolf && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">价格 Price</label>
                <input value={form.price} onChange={e => update('price', e.target.value)}
                  placeholder="$0 / 面议"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
              </div>
              <div ref={locationRef} className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">地点 Location</label>
                <input
                  value={locationInput}
                  onChange={e => update('location', e.target.value)}
                  onFocus={() => locationSuggestions.length > 0 && setShowSuggestions(true)}
                  placeholder="SGV / Irvine..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                />
                {showSuggestions && (
                  <ul className="absolute z-10 left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    {locationSuggestions.map(city => (
                      <li key={city}>
                        <button
                          type="button"
                          onMouseDown={() => selectLocationSuggestion(city)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-gray-700"
                        >
                          {city}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {isHomechef && (
            <div ref={locationRef} className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">地区 Location</label>
              <input
                value={locationInput}
                onChange={e => update('location', e.target.value)}
                onFocus={() => locationSuggestions.length > 0 && setShowSuggestions(true)}
                placeholder="例：San Gabriel / Irvine"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
              />
              {showSuggestions && (
                <ul className="absolute z-10 left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  {locationSuggestions.map(city => (
                    <li key={city}>
                      <button
                        type="button"
                        onMouseDown={() => selectLocationSuggestion(city)}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-gray-700"
                      >
                        {city}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* 创建 / 关联小圈子 */}
        <div className="card p-4 space-y-3">
          <p className="text-sm font-medium text-gray-700">🔴 建立我的小圈子（可选）</p>
          <p className="text-xs text-gray-400">开启后，看到这个帖子的人可以加入你的圈子，你可以随时给圈友发通知</p>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={createCircle}
              onChange={e => setCreateCircle(e.target.checked)}
              className="accent-red-500 w-4 h-4"
            />
            <span className="text-sm text-gray-700">为这个帖子创建小圈子</span>
          </label>
          {createCircle && (
            <input
              value={circleName}
              onChange={e => setCircleName(e.target.value)}
              placeholder="给你的圈子起个名字，比如：Jenny私厨、蒙古酸奶爱好者..."
              className="w-full border border-red-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
            />
          )}
        </div>

        {/* Contact - hidden for lifestyle & homechef */}
        {!isLifestyle && !isHomechef && (
          <div className="card p-4 space-y-3">
            <h2 className="text-sm font-medium text-gray-700">联系方式 Contact</h2>
            <div>
              <label className="block text-xs text-gray-500 mb-1">📞 电话 Phone</label>
              <input value={form.contact_phone} onChange={e => update('contact_phone', e.target.value)}
                placeholder="+1 (000) 000-0000" type="tel"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">💬 微信号 WeChat ID</label>
              <input value={form.contact_wechat} onChange={e => update('contact_wechat', e.target.value)}
                placeholder="your_wechat_id"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">✉️ 邮箱 Email</label>
              <input value={form.contact_email} onChange={e => update('contact_email', e.target.value)}
                placeholder="email@example.com" type="email"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
            </div>
          </div>
        )}

        {/* Images */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {isHomechef ? '封面图片 Cover Photo' : `图片 Photos`} ({images.length}/{maxImages})
            </span>
            {images.length < maxImages && (
              <label className="relative text-xs text-red-600 hover:underline cursor-pointer overflow-hidden inline-block">
                <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => { handleImages(e.target.files); e.target.value='' }} />
                + 添加图片
              </label>
            )}
          </div>
          <button type="button" onClick={handleAiCover} disabled={aiLoading}
            className="w-full border border-dashed border-red-300 text-red-600 rounded-lg py-2.5 text-sm mb-2 disabled:opacity-60">
            {aiLoading ? 'AI 生成中，大约 10–30 秒…' : '🎨 AI 生成封面（免费，按标题生成）'}
          </button>
          {aiError && <p className="text-xs text-red-600 mb-2">{aiError}</p>}
          {aiImages.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mb-2">
              {aiImages.map((src, i) => (
                <div key={src} className="relative">
                  <img src={src} alt="AI 封面" className="w-full h-16 object-cover rounded-lg" />
                  <span className="absolute bottom-0.5 left-0.5 bg-black/55 text-white text-[10px] px-1 rounded">AI</span>
                  <button type="button" onClick={() => setAiImages(aiImages.filter((_, idx) => idx !== i))}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          {previews.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {previews.map((src, i) => (
                <div key={i} className="relative">
                  <img src={src} alt="" className="w-full h-16 object-cover rounded-lg" />
                  <button type="button" onClick={() => removeImage(i)}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
                    ×
                  </button>
                </div>
              ))}
              {previews.length < maxImages && (
                <label className="relative w-full h-16 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-red-300 cursor-pointer transition-colors overflow-hidden">
                  <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" onChange={e => { handleImages(e.target.files); e.target.value='' }} />
                  <span className="text-lg pointer-events-none">🖼️</span>
                  <span className="text-xs pointer-events-none">相册</span>
                </label>
              )}
            </div>
          )}
          {previews.length === 0 && (
            <label className="relative w-full h-24 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-red-300 transition-colors cursor-pointer overflow-hidden">
              <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" onChange={e => { handleImages(e.target.files); e.target.value='' }} />
              <span className="text-2xl pointer-events-none">📷</span>
              <span className="text-xs mt-1 pointer-events-none">点击上传图片</span>
              <span className="text-xs text-gray-300 pointer-events-none">安卓用户：选「文件」即可打开相册</span>
            </label>
          )}
        </div>

        {warning && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-3 text-sm">
            {warning}
          </div>
        )}
        {modTips.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-lg p-3 text-sm space-y-1">
            {modTips.map((tip, i) => <div key={i}>{tip}</div>)}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
            {error}
          </div>
        )}

        <button type="submit" disabled={loading}
          className="w-full btn-primary py-3 text-base disabled:opacity-60">
          {loading ? '发布中...' : isHomechef ? '🍜 发布并进入菜单管理' : '🚀 发布帖子'}
        </button>
      </form>
    </div>
  )
}
