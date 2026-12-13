// AI 生图 provider 抽象层（服务端专用，勿在客户端 import）
//
// 默认 provider: Meta Muse Image（muse-image-1.0, $0.01/张，2026-12 核价）
//   Meta Model API: https://api.meta.ai/v1，OpenAI 兼容接口，key 环境变量 MODEL_API_KEY
// 备用: Google Gemini（Nano Banana 3, $0.0336/张）、OpenAI gpt-image-2.6-flare（约 $0.034/张）
// 选择顺序: AI_IMAGE_PROVIDER 显式指定 > muse（有 MODEL_API_KEY）
//           > gemini（有 GEMINI_API_KEY）> openai（有 OPENAI_API_KEY）
// 模型可用 AI_IMAGE_MODEL 覆盖。密钥只读环境变量，永不进代码库。

export type Aspect = '3:4' | '1:1' | '4:3'

export interface GenerateResult {
  buffer: Buffer
  provider: string
  model: string
  costUsd: number
}

// 每张估算成本（美元），用于月度预算封顶统计
const COST_PER_IMAGE: Record<string, number> = {
  muse: 0.01,
  gemini: 0.0336,
  openai: 0.034, // medium 质量竖/横版约 $0.034，方形 $0.0435，取近似
}

const PROVIDER_KEY_ENV: Record<string, string> = {
  muse: 'MODEL_API_KEY',
  gemini: 'GEMINI_API_KEY',
  openai: 'OPENAI_API_KEY',
}

export function aiProvider(): string {
  const explicit = (process.env.AI_IMAGE_PROVIDER || '').toLowerCase()
  if (explicit && PROVIDER_KEY_ENV[explicit]) return explicit
  if (process.env.MODEL_API_KEY) return 'muse'
  if (process.env.GEMINI_API_KEY) return 'gemini'
  if (process.env.OPENAI_API_KEY) return 'openai'
  return 'muse' // 无任何 key 时的默认（aiConfigured 返回 false）
}

export function aiConfigured(): boolean {
  return !!process.env[PROVIDER_KEY_ENV[aiProvider()]]
}

export async function generateImage(prompt: string, aspect: Aspect): Promise<GenerateResult> {
  const provider = aiProvider()
  if (provider === 'gemini') return generateGemini(prompt, aspect)
  if (provider === 'openai') return generateOpenAI(prompt, aspect)
  return generateMuse(prompt, aspect)
}

async function generateMuse(prompt: string, aspect: Aspect): Promise<GenerateResult> {
  const key = process.env.MODEL_API_KEY
  if (!key) throw new Error('MODEL_API_KEY 未配置')
  const model = process.env.AI_IMAGE_MODEL || 'muse-image-1.0'
  // Muse Image 精确尺寸支持未实测，映射到 OpenAI 兼容接口的标准尺寸
  const size = aspect === '3:4' ? '1024x1536' : aspect === '4:3' ? '1536x1024' : '1024x1024'

  const res = await fetch('https://api.meta.ai/v1/images/generations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, prompt, size, n: 1 }),
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Muse 生图失败 (${res.status}): ${detail.slice(0, 300)}`)
  }
  const data: any = await res.json()
  const item = data?.data?.[0]
  if (item?.b64_json) {
    return {
      buffer: Buffer.from(item.b64_json, 'base64'),
      provider: 'muse',
      model,
      costUsd: COST_PER_IMAGE.muse,
    }
  }
  if (item?.url) {
    // 返回签名 URL 时下载图片字节
    const imgRes = await fetch(item.url)
    if (!imgRes.ok) throw new Error(`Muse 图片下载失败 (${imgRes.status})`)
    return {
      buffer: Buffer.from(await imgRes.arrayBuffer()),
      provider: 'muse',
      model,
      costUsd: COST_PER_IMAGE.muse,
    }
  }
  throw new Error('Muse 未返回图片，可能被内容审核拦截，换个描述试试')
}

async function generateGemini(prompt: string, aspect: Aspect): Promise<GenerateResult> {
  const key = process.env.GEMINI_API_KEY
  if (!key) throw new Error('GEMINI_API_KEY 未配置')
  const model = process.env.AI_IMAGE_MODEL || 'gemini-nano-banana-3'

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['IMAGE'],
          imageConfig: { aspectRatio: aspect },
        },
      }),
    }
  )
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Gemini 生图失败 (${res.status}): ${detail.slice(0, 300)}`)
  }
  const data: any = await res.json()
  const parts = data?.candidates?.[0]?.content?.parts || []
  const imgPart = parts.find((p: any) => p.inlineData?.data)
  if (!imgPart) throw new Error('Gemini 未返回图片，可能被内容审核拦截，换个描述试试')
  return {
    buffer: Buffer.from(imgPart.inlineData.data, 'base64'),
    provider: 'gemini',
    model,
    costUsd: COST_PER_IMAGE.gemini,
  }
}

async function generateOpenAI(prompt: string, aspect: Aspect): Promise<GenerateResult> {
  const key = process.env.OPENAI_API_KEY
  if (!key) throw new Error('OPENAI_API_KEY 未配置')
  const model = process.env.AI_IMAGE_MODEL || 'gpt-image-2.6-flare'
  const size = aspect === '3:4' ? '1024x1536' : aspect === '4:3' ? '1536x1024' : '1024x1024'

  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, prompt, size, quality: 'medium', n: 1 }),
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`OpenAI 生图失败 (${res.status}): ${detail.slice(0, 300)}`)
  }
  const data: any = await res.json()
  const b64 = data?.data?.[0]?.b64_json
  if (!b64) throw new Error('OpenAI 未返回图片，可能被内容审核拦截，换个描述试试')
  return {
    buffer: Buffer.from(b64, 'base64'),
    provider: 'openai',
    model,
    costUsd: COST_PER_IMAGE.openai,
  }
}
