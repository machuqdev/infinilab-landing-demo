/**
 * Module tìm kiếm và trích xuất dữ liệu tin tức công nghệ thời gian thực (Real-time Tech News & Context)
 */

interface NewsItem {
  title: string
  snippet: string
  source?: string
  publishedDate?: string
  link?: string
}

function cleanHtmlText(raw: string): string {
  if (!raw) return ''
  return raw
    .replace(/<!\[CDATA\[(.*?)\]\]>/gi, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Lấy tin tức mới nhất từ Google News RSS theo từ khóa
 */
async function fetchGoogleNews(keyword: string): Promise<NewsItem[]> {
  const newsItems: NewsItem[] = []
  try {
    const isVietnamese = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(keyword)
    const hl = isVietnamese ? 'vi' : 'en-US'
    const gl = isVietnamese ? 'VN' : 'US'
    const ceid = isVietnamese ? 'VN:vi' : 'US:en'

    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(keyword)}&hl=${hl}&gl=${gl}&ceid=${ceid}`
    const res = await fetch(rssUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    })

    if (!res.ok) return []
    const xml = await res.text()

    const itemRegex = /<item>([\s\S]*?)<\/item>/gi
    let match: RegExpExecArray | null

    while ((match = itemRegex.exec(xml)) !== null && newsItems.length < 5) {
      const itemContent = match[1]
      const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/i)
      const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/i)
      const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)
      const descMatch = itemContent.match(/<description>([\s\S]*?)<\/description>/i)
      const sourceMatch = itemContent.match(/<source[^>]*>([\s\S]*?)<\/source>/i)

      if (titleMatch && titleMatch[1]) {
        newsItems.push({
          title: cleanHtmlText(titleMatch[1]),
          link: linkMatch ? linkMatch[1].trim() : '',
          publishedDate: pubDateMatch ? pubDateMatch[1].trim() : '',
          snippet: descMatch ? cleanHtmlText(descMatch[1]) : '',
          source: sourceMatch ? cleanHtmlText(sourceMatch[1]) : '',
        })
      }
    }
  } catch (error) {
    console.warn('[RealtimeNews] Không thể lấy tin từ Google News RSS:', error)
  }
  return newsItems
}

/**
 * Tìm kiếm tóm tắt thời gian thực từ DuckDuckGo
 */
async function fetchDuckDuckGoSnippets(keyword: string): Promise<NewsItem[]> {
  const newsItems: NewsItem[] = []
  try {
    const searchUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(keyword + ' latest news updates')}`
    const res = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    })

    if (!res.ok) return []
    const html = await res.text()

    const resultRegex = /<a class="result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>/gi
    let match: RegExpExecArray | null
    while ((match = resultRegex.exec(html)) !== null && newsItems.length < 4) {
      const snippetText = cleanHtmlText(match[1])
      if (snippetText) {
        newsItems.push({
          title: 'Tin tức & Phân tích thị trường',
          snippet: snippetText,
        })
      }
    }
  } catch (error) {
    console.warn('[RealtimeNews] DuckDuckGo search fallback skipped:', error)
  }
  return newsItems
}

/**
 * Hàm lấy toàn bộ thông tin tin tức thời gian thực mới nhất để làm ngữ cảnh sinh bài
 */
export async function fetchLatestNewsContext(topic: string, category?: string): Promise<string> {
  if (!topic) return ''

  console.log(`[RealtimeNews] Đang thu thập tin tức thời gian thực mới nhất cho: "${topic}"...`)

  // Truy vấn song song Google News RSS
  const [newsList, genericList] = await Promise.all([
    fetchGoogleNews(topic),
    category && category !== topic ? fetchGoogleNews(`${category} ${topic}`) : Promise.resolve([]),
  ])

  let combined = [...newsList, ...genericList]

  // Khử trùng lặp theo title
  const seenTitles = new Set<string>()
  combined = combined.filter((item) => {
    const key = item.title.toLowerCase().trim()
    if (!key || seenTitles.has(key)) return false
    seenTitles.add(key)
    return true
  })

  // Nếu Google News không có kết quả, thử qua DuckDuckGo
  if (combined.length === 0) {
    combined = await fetchDuckDuckGoSnippets(topic)
  }

  if (combined.length === 0) {
    console.log(`[RealtimeNews] Không tìm thấy tin tức trực tiếp từ web, chuyển sang tri thức AI thuần túy.`)
    return ''
  }

  console.log(`[RealtimeNews] ✓ Đã thu thập thành công ${combined.length} nguồn tin tức thời gian thực.`)

  let contextFormatted = `\n\n=== THÔNG TIN TIN TỨC & DỮ LIỆU THỰC TẾ MỚI NHẤT TRÊN INTERNET (CẬP NHẬT THỜI GIAN THỰC) ===\n`
  contextFormatted += `Hãy sử dụng các dữ kiện, sự kiện và số liệu mới nhất dưới đây để đưa vào nội dung bài viết:\n\n`

  combined.slice(0, 5).forEach((item, idx) => {
    contextFormatted += `[${idx + 1}] Tiêu đề: ${item.title}\n`
    if (item.publishedDate) contextFormatted += `    Ngày phát hành: ${item.publishedDate}\n`
    if (item.source) contextFormatted += `    Nguồn: ${item.source}\n`
    if (item.snippet) contextFormatted += `    Tóm tắt: ${item.snippet}\n`
    contextFormatted += `\n`
  })

  contextFormatted += `=== HẾT DỮ LIỆU THỰC TẾ MỚI NHẤT ===\n\n`
  return contextFormatted
}