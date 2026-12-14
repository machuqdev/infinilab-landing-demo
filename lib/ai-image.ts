/**
 * Danh sách đen các trang web bán ảnh luôn có logo / watermark / chữ mờ bản quyền
 */
const WATERMARKED_DOMAINS_BLACKLIST = [
  'dreamstime.com',
  'shutterstock.com',
  'istockphoto.com',
  'gettyimages.com',
  'alamy.com',
  '123rf.com',
  'depositphotos.com',
  'vectorstock.com',
  'freepik.com',
  'stock.adobe.com',
  'envato.com',
  'elements.envato.com',
  'canva.com',
  'bigstockphoto.com',
  'fotolia.com',
  'pond5.com',
  'eyeem.com',
]

/**
 * Kiểm tra URL có dính logo, watermark hoặc thuộc nguồn bản quyền có dấu mờ hay không
 */
function isWatermarkedOrLowQuality(url: string, title?: string): boolean {
  if (!url) return true
  const lowerUrl = url.toLowerCase()
  const lowerTitle = (title || '').toLowerCase()

  // 1. Kiểm tra domain danh sách đen
  for (const domain of WATERMARKED_DOMAINS_BLACKLIST) {
    if (lowerUrl.includes(domain)) return true
  }

  // 2. Kiểm tra từ khóa trong URL hoặc Title
  const badPatterns = [
    'watermark',
    'watermarked',
    'wm_',
    '_wm',
    'preview',
    'comp_',
    'vector',
    'clipart',
    'illustration',
    'cartoon',
    'logo',
    'icon',
    'badge',
    'banner-ad',
    'avatar',
    'thumb',
    '.svg',
    '.gif',
  ]

  for (const pattern of badPatterns) {
    if (lowerUrl.includes(pattern) || lowerTitle.includes(pattern)) return true
  }

  return false
}

/**
 * Chuẩn hóa URL ảnh để có kích thước & chất lượng cao nhất (1200px)
 */
export function cleanImageUrl(rawUrl: string): string {
  if (!rawUrl) return ''
  try {
    const urlObj = new URL(rawUrl)
    // Xử lý Unsplash (100% sạch, không watermark)
    if (urlObj.hostname.includes('unsplash.com')) {
      urlObj.searchParams.delete('mark')
      urlObj.searchParams.delete('markalign')
      urlObj.searchParams.delete('txt')
      urlObj.searchParams.delete('txtalign')
      urlObj.searchParams.delete('txtsize')
      urlObj.searchParams.delete('txtclr')
      urlObj.searchParams.delete('txtfont')
      urlObj.searchParams.delete('txtshad')
      urlObj.searchParams.set('auto', 'format')
      urlObj.searchParams.set('fit', 'crop')
      urlObj.searchParams.set('w', '1200')
      urlObj.searchParams.set('q', '80')
      return urlObj.toString()
    }
    // Xử lý Pexels (100% sạch, không watermark)
    if (urlObj.hostname.includes('pexels.com') || urlObj.hostname.includes('imgix.net')) {
      urlObj.searchParams.delete('mark')
      urlObj.searchParams.delete('markalign')
      urlObj.searchParams.delete('txt')
      urlObj.searchParams.delete('txtalign')
      urlObj.searchParams.delete('txtsize')
      urlObj.searchParams.delete('txtclr')
      urlObj.searchParams.delete('txtfont')
      urlObj.searchParams.delete('txtshad')
      urlObj.searchParams.set('auto', 'compress')
      urlObj.searchParams.set('cs', 'tinysrgb')
      urlObj.searchParams.set('w', '1200')
      return urlObj.toString()
    }
    // Xử lý Pixabay (100% sạch, không watermark)
    if (urlObj.hostname.includes('pixabay.com')) {
      return rawUrl
    }
    // Xử lý Wikimedia Commons (100% sạch, public domain)
    if (urlObj.hostname.includes('wikimedia.org')) {
      return rawUrl
    }
    return rawUrl
  } catch {
    return rawUrl
  }
}

/**
 * Tìm kiếm ảnh thực tế hoàn toàn KHÔNG CÓ LOGO / WATERMARK từ các nguồn uy tín
 */
export async function searchFreeStockImage(
  keyword: string,
  excludeUrls: string[] = []
): Promise<string | null> {
  if (!keyword || typeof keyword !== 'string') return null

  // 1. Làm sạch từ khóa tìm kiếm
  const cleanKeyword = keyword
    .replace(/(photorealistic|cinematic|8k|detailed|illustration|editorial|photograph|3d render|visualization|authentic|studio|prompt|overview|introduction|analysis|strategy)/gi, '')
    .replace(/[^\w\s\u00C0-\u1EF9-]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')

  if (!cleanKeyword) return null

  try {
    const tokenUrl = `https://duckduckgo.com/?q=${encodeURIComponent(cleanKeyword)}&t=h_&iax=images&ia=images`
    const resToken = await fetch(tokenUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    })
    const html = await resToken.text()
    const vqdMatch = html.match(/vqd=["']?([^"'\s&]+)/i) || html.match(/vqd=([\d-]+)/)

    if (vqdMatch) {
      const searchUrl = `https://duckduckgo.com/i.js?l=us-en&o=json&q=${encodeURIComponent(cleanKeyword)}&vqd=${vqdMatch[1]}&f=,,,&p=1`
      const searchRes = await fetch(searchUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Referer: 'https://duckduckgo.com/',
        },
      })

      if (searchRes.ok) {
        const data = await searchRes.json()
        const results = data.results || []

        // ƯU TIÊN 1: Các nguồn ảnh chất lượng cao 100% MIỄN PHÍ & KHÔNG WATERMARK (Unsplash, Pexels, Wikimedia, Pixabay)
        for (const item of results) {
          const img = item.image || ''
          if (isWatermarkedOrLowQuality(img, item.title)) continue

          if (
            img.includes('unsplash.com') ||
            img.includes('pexels.com') ||
            img.includes('wikimedia.org') ||
            img.includes('pixabay.com')
          ) {
            const cleaned = cleanImageUrl(img)
            if (cleaned && !excludeUrls.includes(cleaned)) {
              return cleaned
            }
          }
        }

        // ƯU TIÊN 2: Nguồn ảnh báo chí / chụp thực tế trực tiếp từ website tin tức (Đã loại trừ toàn bộ blacklist watermark)
        for (const item of results) {
          const img = item.image || ''
          if (isWatermarkedOrLowQuality(img, item.title)) continue

          if (
            img.startsWith('https://') &&
            (item.width ? item.width >= 600 : true)
          ) {
            const cleaned = cleanImageUrl(img)
            if (cleaned && !excludeUrls.includes(cleaned)) {
              return cleaned
            }
          }
        }
      }
    }
  } catch (e: any) {
    console.warn('[StockImageSearch] Lỗi tìm ảnh:', e?.message || e)
  }

  return null
}

/**
 * Sinh ảnh AI Photorealistic chất lượng cao - TUYỆT ĐỐI KHÔNG CÓ CHỮ, LOGO, WATERMARK
 */
export function generatePhotorealisticAiImage(prompt: string): string {
  const cleanPrompt = prompt
    .replace(/(logo|text|watermark|banner|signature|typography|letters)/gi, '')
    .replace(/[^\w\s\u00C0-\u1EF9,-]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')

  const seed = Math.floor(Math.random() * 900000) + 100000
  // Cấu hình nghiêm ngặt loại bỏ chữ viết, text, ký tự và watermark
  const enhancedPrompt = `authentic real-life documentary photography, photojournalism news shot: ${cleanPrompt}, realistic natural lighting, high detail, 8k resolution, clean composition, no text, no watermark, no logo, no letters, no labels, no typography`

  return `https://image.pollinations.ai/prompt/${encodeURIComponent(
    enhancedPrompt
  )}?width=1200&height=675&model=flux&nologo=true&seed=${seed}`
}

export async function generateOpenAiImage(
  prompt: string,
  openaiApiKey?: string
): Promise<string | null> {
  const apiKey = openaiApiKey || process.env.OPENAI_API_KEY || ''
  if (!apiKey) return null

  try {
    const imageModel = process.env.OPENAI_IMAGE_MODEL || 'dall-e-3'
    const res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: imageModel,
        prompt: `Realistic documentary photography, no text, no logo, no watermark: ${prompt.substring(0, 900)}`,
        n: 1,
        size: '1024x1024',
        quality: 'standard',
        response_format: 'url',
      }),
    })

    if (res.ok) {
      const data = await res.json()
      const imageUrl = data.data?.[0]?.url
      if (imageUrl) return imageUrl
    }
  } catch {}

  return null
}

export async function generateGoogleAiImage(
  prompt: string,
  apiKey: string
): Promise<string | null> {
  if (!apiKey) return null

  try {
    const imagenModel = process.env.IMAGEN_MODEL || 'imagen-3.0-generate-002'
    const imagenUrl = `https://generativelanguage.googleapis.com/v1beta/models/${imagenModel}:predict?key=${apiKey}`
    const imagenRes = await fetch(imagenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt: `Realistic photojournalism, no text, no logo, no watermark: ${prompt.substring(0, 480)}` }],
        parameters: { sampleCount: 1, aspectRatio: '16:9' },
      }),
    })

    if (imagenRes.ok) {
      const data = await imagenRes.json()
      const b64 = data.predictions?.[0]?.bytesBase64Encoded
      if (b64) {
        const mimeType = 'image/jpeg'
        return `data:${mimeType};base64,${b64}`
      }
    }
  } catch {}

  return null
}

export interface GenerateImageOptions {
  openaiApiKey?: string
  geminiApiKey?: string
  excludeUrls?: string[]
  preferAiGeneration?: boolean
}

/**
 * Hàm lấy ảnh chuẩn cho bài viết:
 * 1. Tìm ảnh thực tế 100% KHÔNG CÓ LOGO / WATERMARK (Unsplash, Pexels, Pixabay, Wikimedia, News)
 * 2. Nếu sinh ảnh AI -> Bắt buộc prompt không được vẽ chữ, logo hay watermark
 */
export async function generateAiImage(
  prompt: string,
  keys?: GenerateImageOptions
): Promise<string> {
  // 1. Thử tìm ảnh thực tế chất lượng cao sạch 100%
  if (!keys?.preferAiGeneration) {
    const stockImg = await searchFreeStockImage(prompt, keys?.excludeUrls || [])
    if (stockImg) {
      return stockImg
    }
  }

  // 2. Fallback nếu có OpenAI DALL-E 3
  const openaiKey = keys?.openaiApiKey || process.env.OPENAI_API_KEY || ''
  if (openaiKey) {
    const openaiImg = await generateOpenAiImage(prompt, openaiKey)
    if (openaiImg) return openaiImg
  }

  // 3. Fallback nếu có Google Imagen
  const geminiKey = keys?.geminiApiKey || process.env.GEMINI_API_KEY || ''
  if (geminiKey) {
    const googleImg = await generateGoogleAiImage(prompt, geminiKey)
    if (googleImg) return googleImg
  }

  // 4. Sinh ảnh Photorealistic AI Flux chân thực sạch chữ & watermark
  return generatePhotorealisticAiImage(prompt)
}

export const generateMultiTierImage = (
  prompt: string,
  _category?: string,
  keys?: GenerateImageOptions
) => generateAiImage(prompt, keys)

export const generateNanoBananaImage = generateAiImage
export const generateTopicImage = (topic?: string, _category?: string) =>
  generateAiImage(topic || 'authentic modern photojournalism scene')