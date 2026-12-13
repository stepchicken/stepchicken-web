import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import sharp from 'sharp'
import { generateImage, aiConfigured, type Aspect } from '@/lib/ai-image'

// 免费 AI 生图：登录可用，每日 5 张基础额度，每发 1 帖 +10 张（当日上限 30 张）
// 月度成本封顶：AI_MONTHLY_BUDGET_USD（默认 $50），超了停生成
export const maxDuration = 60

const BASE_QUOTA = 5
const POST_BONUS = 10
const DAILY_CAP = 30
const HOUSING_CATEGORIES = ['housing', 'rental', 'looking']

function admin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

// 洛杉矶时区的今天（YYYY-MM-DD）和今天零点的 UTC ISO
function laToday(): { dateKey: string; dayStartIso: string; monthStartIso: string } {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now) // YYYY-MM-DD
  // LA 与 UTC 的偏移（小时），用当前时刻的时区名推算
  const tzName = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', timeZoneName: 'shortOffset',
  }).formatToParts(now).find(p => p.type === 'timeZoneName')?.value || 'GMT-8'
  const offsetHours = parseInt(tzName.replace('GMT', ''), 10) || -8
  const dayStartUtc = new Date(`${parts}T00:00:00Z`).getTime() - offsetHours * 3600_000
  const [y, m] = parts.split('-')
  const monthStartUtc = new Date(`${y}-${m}-01T00:00:00Z`).getTime() - offsetHours * 3600_000
  return {
    dateKey: parts,
    dayStartIso: new Date(dayStartUtc).toISOString(),
    monthStartIso: new Date(monthStartUtc).toISOString(),
  }
}

async function getUser(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  const token = auth.replace(/^Bearer\s+/i, '')
  if (!token) return null
  const { data, error } = await admin().auth.getUser(token)
  if (error || !data.user) return null
  return data.user
}

async function quotaStatus(userId: string) {
  const db = admin()
  const { dateKey, dayStartIso } = laToday()
  const [{ count: used }, { count: postsToday }] = await Promise.all([
    db.from('ai_generations').select('id', { count: 'exact', head: true })
      .eq('user_id', userId).eq('gen_date', dateKey),
    db.from('posts').select('id', { count: 'exact', head: true })
      .eq('user_id', userId).gte('created_at', dayStartIso),
  ])
  const allowance = Math.min(BASE_QUOTA + POST_BONUS * (postsToday || 0), DAILY_CAP)
  return { used: used || 0, allowance, remaining: Math.max(allowance - (used || 0), 0), postsToday: postsToday || 0 }
}

// GET: 查今日额度
export async function GET(req: NextRequest) {
  const user = await getUser(req)
  if (!user) return NextResponse.json({ error: '请先登录' }, { status: 401 })
  const quota = await quotaStatus(user.id)
  return NextResponse.json({ ...quota, configured: aiConfigured() })
}

export async function POST(req: NextRequest) {
  try {
    const user = await getUser(req)
    if (!user) return NextResponse.json({ error: '请先登录后再生成图片' }, { status: 401 })
    if (!aiConfigured()) {
      return NextResponse.json({ error: 'AI 生图暂时未开通，请稍后再来' }, { status: 503 })
    }

    const body = await req.json().catch(() => ({}))
    const prompt = String(body.prompt || '').trim().slice(0, 1000)
    const aspect: Aspect = ['3:4', '1:1', '4:3'].includes(body.aspect) ? body.aspect : '3:4'
    const category = String(body.category || '')
    if (!prompt) return NextResponse.json({ error: '请先描述一下你想要的图片' }, { status: 400 })

    const db = admin()
    const { dateKey, monthStartIso } = laToday()

    // ── 额度检查 ──
    const quota = await quotaStatus(user.id)
    if (quota.remaining <= 0) {
      return NextResponse.json({
        error: `今日免费额度已用完（${quota.allowance} 张）。发一篇帖子可 +${POST_BONUS} 张，或明天再来。`,
        ...quota,
      }, { status: 429 })
    }

    // ── 月度预算封顶 ──
    const budget = parseFloat(process.env.AI_MONTHLY_BUDGET_USD || '50')
    const { data: monthRows } = await db.from('ai_generations')
      .select('cost_usd').gte('created_at', monthStartIso)
    const spent = (monthRows || []).reduce((s, r: any) => s + Number(r.cost_usd || 0), 0)
    if (spent >= budget) {
      return NextResponse.json({ error: '本月免费生图额度已用完，下月 1 号恢复，敬请期待' }, { status: 429 })
    }

    // ── 生成 ──
    const fullPrompt = `${prompt}\n风格要求：画面干净明亮、适合做社交媒体封面图；不要出现水印和多余文字（除非描述中明确要求文字）。`
    const result = await generateImage(fullPrompt, aspect)

    // ── 水印 + 租房类 AI 标注 ──
    const img = sharp(result.buffer)
    const meta = await img.metadata()
    const w = meta.width || 1024
    const fontSize = Math.max(Math.round(w * 0.032), 20)
    const overlays: { input: Buffer; top: number; left: number }[] = []

    const wmSvg = Buffer.from(
      `<svg width="${w}" height="${fontSize * 2}"><text x="${w - 16}" y="${fontSize * 1.4}" ` +
      `font-family="sans-serif" font-size="${fontSize}" fill="rgba(255,255,255,0.85)" ` +
      `stroke="rgba(0,0,0,0.35)" stroke-width="1" text-anchor="end">bighongshu.com</text></svg>`
    )
    overlays.push({ input: wmSvg, top: (meta.height || 1024) - fontSize * 2, left: 0 })

    if (HOUSING_CATEGORIES.includes(category)) {
      const badgeSvg = Buffer.from(
        `<svg width="${fontSize * 4}" height="${fontSize * 2}">` +
        `<rect x="8" y="8" rx="8" width="${fontSize * 3.2}" height="${fontSize * 1.5}" fill="rgba(0,0,0,0.55)"/>` +
        `<text x="${8 + fontSize * 1.6}" y="${8 + fontSize * 1.05}" font-family="sans-serif" ` +
        `font-size="${fontSize}" fill="#fff" text-anchor="middle">AI</text></svg>`
      )
      overlays.push({ input: badgeSvg, top: 8, left: 8 })
    }

    const finalBuffer = await img.composite(overlays).jpeg({ quality: 88 }).toBuffer()

    // ── 上传 Storage ──
    const path = `ai/${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
    const { error: upErr } = await db.storage.from('post-images')
      .upload(path, finalBuffer, { contentType: 'image/jpeg' })
    if (upErr) throw new Error(`图片保存失败: ${upErr.message}`)
    const { data: pub } = db.storage.from('post-images').getPublicUrl(path)

    // ── 记账（额度 + 成本）──
    await db.from('ai_generations').insert({
      user_id: user.id,
      gen_date: dateKey,
      prompt,
      aspect,
      category: category || null,
      image_url: pub.publicUrl,
      provider: result.provider,
      model: result.model,
      cost_usd: result.costUsd,
    })

    const after = await quotaStatus(user.id)
    return NextResponse.json({ url: pub.publicUrl, ...after })
  } catch (err: any) {
    console.error('ai-image error:', err)
    return NextResponse.json(
      { error: err?.message?.includes('审核') ? err.message : '生成失败，请稍后再试一次' },
      { status: 500 }
    )
  }
}
