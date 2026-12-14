'use client'

import React, { useState, useEffect } from 'react'
import {
  Info,
  Lightbulb,
  AlertTriangle,
  Maximize2,
  X,
  Play,
  ExternalLink,
  Film,
  Tv,
} from 'lucide-react'

interface MarkdownContentProps {
  content: string
}

function renderFormattedText(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*.*?\*\*|\*.*?\*|==.*?==|`.*?`|\[.*?\]\(.*?\))/g
  const parts = text.split(tokenRegex)

  return parts.map((part, index) => {
    if (!part) return null

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-extrabold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      )
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={index} className="italic text-slate-800 font-serif">
          {part.slice(1, -1)}
        </em>
      )
    }

    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <mark key={index} className="bg-amber-100 text-amber-950 px-1.5 py-0.5 rounded-md font-semibold">
          {part.slice(2, -2)}
        </mark>
      )
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="bg-indigo-50 text-[#4338CA] px-1.5 py-0.5 rounded-md font-mono text-xs font-semibold border border-indigo-100">
          {part.slice(1, -1)}
        </code>
      )
    }

    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/)
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0052CC] font-semibold underline underline-offset-4 hover:text-[#0041a1] transition-colors"
        >
          {linkMatch[1]}
        </a>
      )
    }

    return <span key={index}>{part}</span>
  })
}

function extractYouTubeId(url: string): string | null {
  if (!url) return null
  const cleanUrl = url.trim()
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=|shorts\/)|youtu\.be\/)([^"&?\/\s]{11})/i
  const match = cleanUrl.match(regExp)
  return match && match[1]?.length === 11 ? match[1] : null
}

function extractTikTokInfo(url: string): { videoId: string | null; isShortUrl: boolean; rawUrl: string } | null {
  if (!url) return null
  const cleanUrl = url.trim()
  if (!cleanUrl.includes('tiktok.com')) return null

  const videoIdMatch = cleanUrl.match(/(?:video\/|v\/|embed\/v2\/)(\d+)/i)
  if (videoIdMatch && videoIdMatch[1]) {
    return { videoId: videoIdMatch[1], isShortUrl: false, rawUrl: cleanUrl }
  }
  if (/tiktok\.com\/(?:t\/|@|v\/|.*)/i.test(cleanUrl) || /vt\.tiktok\.com/i.test(cleanUrl)) {
    return { videoId: null, isShortUrl: true, rawUrl: cleanUrl }
  }
  return null
}

function RenderYouTubeEmbed({ videoId, caption }: { videoId: string; caption?: string }) {
  return (
    <figure className="my-6 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-950 clear-both">
      <div className="relative w-full aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={caption || 'YouTube Video Player'}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
      {caption && (
        <figcaption className="p-3 text-xs text-center text-slate-400 bg-slate-900 border-t border-slate-800 font-medium flex items-center justify-center gap-1.5">
          <Tv className="w-3.5 h-3.5 text-red-500" />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}

function RenderTikTokEmbed({ info, caption }: { info: { videoId: string | null; rawUrl: string }; caption?: string }) {
  const { videoId, rawUrl } = info
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== 'undefined' && !document.getElementById('tiktok-embed-script')) {
      const script = document.createElement('script')
      script.id = 'tiktok-embed-script'
      script.src = 'https://www.tiktok.com/embed.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return (
    <figure className="my-8 flex flex-col items-center justify-center clear-both group">
      <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[750px] rounded-2xl overflow-hidden shadow-xl bg-black border border-slate-200">
        {videoId ? (
          <>
            {loading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 text-slate-400 space-y-3">
                <div className="w-8 h-8 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
                <span className="text-xs font-medium text-slate-400">Đang tải video TikTok...</span>
              </div>
            )}
            <iframe
              src={`https://www.tiktok.com/embed/v2/${videoId}?lang=vi-VN`}
              title={caption || 'TikTok Video Player'}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              scrolling="no"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setLoading(false)}
              style={{ border: 'none', overflow: 'hidden' }}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-b from-slate-900 to-black space-y-4">
            <div className="w-14 h-14 rounded-full bg-rose-600/20 text-rose-500 border border-rose-500/40 flex items-center justify-center">
              <Film className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm">Video TikTok</h4>
              <p className="text-[11px] text-slate-400">Xem video trực tiếp trên nền tảng TikTok</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
        {caption && (
          <span className="text-xs text-slate-600 font-medium italic bg-slate-100 px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
            {caption}
          </span>
        )}
        <a
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Mở xem trên App TikTok</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>
    </figure>
  )
}

function RenderImageFigure({
  caption,
  url,
  layout,
  onZoom,
}: {
  caption: string
  url: string
  layout: string
  onZoom: (url: string, title: string) => void
}) {
  if (layout === 'half') {
    return (
      <figure className="my-6 max-w-md mx-auto rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50/70 p-2 clear-both group relative">
        <div className="relative overflow-hidden rounded-xl bg-white">
          <img
            src={url}
            alt={caption}
            className="w-full h-auto max-h-[380px] object-contain rounded-xl mx-auto block cursor-zoom-in"
            onClick={() => onZoom(url, caption)}
          />
          <button
            type="button"
            onClick={() => onZoom(url, caption)}
            className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
            title="Phóng to ảnh"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
        {caption && (
          <figcaption className="text-xs text-center text-slate-500 mt-2 font-medium italic">
            {caption}
          </figcaption>
        )}
      </figure>
    )
  }

  if (layout === 'left') {
    return (
      <figure className="my-4 sm:float-left sm:mr-6 sm:mb-4 sm:w-1/2 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50/70 p-2 group relative">
        <div className="relative overflow-hidden rounded-xl bg-white">
          <img
            src={url}
            alt={caption}
            className="w-full h-auto max-h-[340px] object-contain rounded-xl mx-auto block cursor-zoom-in"
            onClick={() => onZoom(url, caption)}
          />
          <button
            type="button"
            onClick={() => onZoom(url, caption)}
            className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
            title="Phóng to ảnh"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
        {caption && (
          <figcaption className="text-xs text-center text-slate-500 mt-2 font-medium italic">
            {caption}
          </figcaption>
        )}
      </figure>
    )
  }

  if (layout === 'right') {
    return (
      <figure className="my-4 sm:float-right sm:ml-6 sm:mb-4 sm:w-1/2 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50/70 p-2 group relative">
        <div className="relative overflow-hidden rounded-xl bg-white">
          <img
            src={url}
            alt={caption}
            className="w-full h-auto max-h-[340px] object-contain rounded-xl mx-auto block cursor-zoom-in"
            onClick={() => onZoom(url, caption)}
          />
          <button
            type="button"
            onClick={() => onZoom(url, caption)}
            className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
            title="Phóng to ảnh"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
        {caption && (
          <figcaption className="text-xs text-center text-slate-500 mt-2 font-medium italic">
            {caption}
          </figcaption>
        )}
      </figure>
    )
  }

  return (
    <figure className="my-6 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50/70 p-2 sm:p-3 clear-both group relative">
      <div className="relative overflow-hidden rounded-xl bg-white">
        <img
          src={url}
          alt={caption}
          className="w-full h-auto max-h-[500px] object-contain rounded-xl mx-auto block cursor-zoom-in"
          onClick={() => onZoom(url, caption)}
        />
        <button
          type="button"
          onClick={() => onZoom(url, caption)}
          className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-900"
          title="Phóng to ảnh"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
      {caption && (
        <figcaption className="text-xs text-center text-slate-500 mt-2 font-medium italic">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  const [zoomImage, setZoomImage] = useState<{ url: string; title: string } | null>(null)

  if (!content) {
    return <p className="text-slate-400 italic text-center py-8">Chưa có nội dung bài viết.</p>
  }

  const handleZoom = (url: string, title: string) => {
    setZoomImage({ url, title })
  }

  let normalizedContent = content.replace(/https?:\/\/[^\/:]+:9000\/infinilab-media\//gi, '/api/media/')

  normalizedContent = normalizedContent.replace(/<img\s+[^>]*src=["']([^"']+)["'][^>]*alt=["']?([^"'>]*)["']?[^>]*\/?>/gi, '\n\n![$2]($1)\n\n')
  normalizedContent = normalizedContent.replace(/<img\s+[^>]*alt=["']?([^"'>]*)["']?[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, '\n\n![$1]($2)\n\n')

  normalizedContent = normalizedContent.replace(
    /^((?:https?:\/\/|\/api\/media\/)[^\s]+?\.(?:png|jpe?g|webp|gif|svg|avif)(?:\?[^\s]*)?)$/gim,
    '\n\n![Hình ảnh]($1)\n\n'
  )
  normalizedContent = normalizedContent.replace(
    /^(https?:\/\/(?:images\.unsplash\.com|image\.pollinations\.ai|encrypted-tbn\d*\.gstatic\.com)[^\s]+)$/gim,
    '\n\n![Hình ảnh minh họa]($1)\n\n'
  )

  normalizedContent = normalizedContent.replace(
    /^(https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)[^\s]+)$/gim,
    '\n\n@[youtube]($1)\n\n'
  )
  normalizedContent = normalizedContent.replace(
    /^(https?:\/\/(?:www\.)?(?:tiktok\.com\/@[^\/]+\/video\/|vt\.tiktok\.com\/|tiktok\.com\/t\/)[^\s]+)$/gim,
    '\n\n@[tiktok]($1)\n\n'
  )

  normalizedContent = normalizedContent.replace(/(!\[.*?\]\(.*?\))/g, '\n\n$1\n\n')
  normalizedContent = normalizedContent.replace(/(@\[.*?\]\(.*?\))/g, '\n\n$1\n\n')

  const blocks = normalizedContent.split(/\n\n+/).map((b) => b.trim()).filter(Boolean)

  return (
    <div className="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base clearfix">
      {zoomImage && (
        <div
          className="fixed inset-0 z-[9999999] bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-in"
          onClick={() => setZoomImage(null)}
        >
          <button
            onClick={() => setZoomImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl p-2" onClick={(e) => e.stopPropagation()}>
            <img src={zoomImage.url} alt={zoomImage.title} className="w-full h-auto max-h-[80vh] object-contain mx-auto" />
            {zoomImage.title && (
              <p className="text-center text-xs text-slate-300 py-2 font-medium">{zoomImage.title}</p>
            )}
          </div>
        </div>
      )}

      {blocks.map((block, idx) => {
        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-10 mb-4 pb-2.5 border-b border-slate-100 flex items-center gap-2.5 clear-both"
            >
              <span className="w-1.5 h-6 rounded-full bg-[#0052CC] inline-block" />
              <span>{block.replace('## ', '')}</span>
            </h2>
          )
        }

        if (block.startsWith('### ')) {
          return (
            <h3
              key={idx}
              className="text-xl sm:text-2xl font-extrabold text-[#0052CC] mt-6 mb-2.5 clear-both"
            >
              {block.replace('### ', '')}
            </h3>
          )
        }

        if (block.startsWith('#### ')) {
          return (
            <h4
              key={idx}
              className="text-lg sm:text-xl font-bold text-slate-800 mt-5 mb-2 clear-both"
            >
              {block.replace('#### ', '')}
            </h4>
          )
        }

        const videoMatch = block.match(/^@\[(youtube|tiktok)(?:\|(.*?))?\]\((.*?)\)$/i)
        if (videoMatch) {
          const type = videoMatch[1].toLowerCase()
          const caption = videoMatch[2] || ''
          const videoUrl = videoMatch[3].trim()

          if (type === 'youtube') {
            const ytId = extractYouTubeId(videoUrl)
            if (ytId) {
              return <RenderYouTubeEmbed key={idx} videoId={ytId} caption={caption} />
            }
          }

          if (type === 'tiktok') {
            const ttInfo = extractTikTokInfo(videoUrl)
            if (ttInfo) {
              return <RenderTikTokEmbed key={idx} info={ttInfo} caption={caption} />
            }
          }
        }

        const directYtId = extractYouTubeId(block)
        if (directYtId && (block.startsWith('http') || block.includes('youtube') || block.includes('youtu.be'))) {
          return <RenderYouTubeEmbed key={idx} videoId={directYtId} />
        }

        const directTtInfo = extractTikTokInfo(block)
        if (directTtInfo && block.startsWith('http')) {
          return <RenderTikTokEmbed key={idx} info={directTtInfo} />
        }

        if (block.startsWith('> [!TIP]')) {
          const text = block.replace('> [!TIP]', '').trim()
          return (
            <div key={idx} className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-900 my-5 flex gap-3 shadow-xs clear-both">
              <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm font-medium leading-relaxed">{renderFormattedText(text)}</div>
            </div>
          )
        }

        if (block.startsWith('> [!IMPORTANT]') || block.startsWith('> [!WARNING]')) {
          const text = block.replace(/> \[(?:!IMPORTANT|!WARNING)\]/, '').trim()
          return (
            <div key={idx} className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 my-5 flex gap-3 shadow-xs clear-both">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm font-medium leading-relaxed">{renderFormattedText(text)}</div>
            </div>
          )
        }

        if (block.startsWith('> [!NOTE]')) {
          const text = block.replace('> [!NOTE]', '').trim()
          return (
            <div key={idx} className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 text-indigo-950 my-5 flex gap-3 shadow-xs clear-both">
              <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div className="text-sm font-medium leading-relaxed">{renderFormattedText(text)}</div>
            </div>
          )
        }

        if (block.startsWith('> ')) {
          const text = block.replace('> ', '').trim()
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-[#0052CC] bg-blue-50/50 pl-5 py-3 my-5 rounded-r-2xl italic text-slate-700 text-sm sm:text-base font-normal clear-both"
            >
              {renderFormattedText(text)}
            </blockquote>
          )
        }

        if (block.startsWith('```')) {
          const lines = block.split('\n')
          const code = lines.slice(1, -1).join('\n')
          return (
            <pre
              key={idx}
              className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-indigo-300 font-mono text-xs overflow-x-auto my-5 shadow-lg clear-both"
            >
              <code>{code}</code>
            </pre>
          )
        }

        const imageMatch = block.match(/^!\[(.*?)\]\((.*?)\)$/)
        if (imageMatch) {
          const rawCaption = imageMatch[1] || ''
          const imageUrl = imageMatch[2]
          const [captionText, layoutType] = rawCaption.split('|')
          const layout = (layoutType || 'full').trim().toLowerCase()

          return (
            <RenderImageFigure
              key={idx}
              caption={captionText}
              url={imageUrl}
              layout={layout}
              onZoom={handleZoom}
            />
          )
        }

        if (block.startsWith('- ') || block.startsWith('* ')) {
          const items = block.split('\n').filter(Boolean)
          return (
            <ul key={idx} className="space-y-2.5 my-4 pl-2 clear-both">
              {items.map((it, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2.5 text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-[#0052CC] mt-2 shrink-0" />
                  <div>{renderFormattedText(it.replace(/^[-*]\s+/, ''))}</div>
                </li>
              ))}
            </ul>
          )
        }

        if (/^\d+\.\s+/.test(block)) {
          const items = block.split('\n').filter(Boolean)
          return (
            <ol key={idx} className="space-y-3 my-4 pl-1 clear-both">
              {items.map((it, itemIdx) => {
                const numMatch = it.match(/^(\d+)\.\s+(.*)$/)
                const num = numMatch ? numMatch[1] : String(itemIdx + 1)
                const text = numMatch ? numMatch[2] : it
                return (
                  <li key={itemIdx} className="flex items-start gap-3 text-slate-700">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-[#4338CA] font-bold text-xs shrink-0 mt-0.5 shadow-2xs">
                      {num}
                    </span>
                    <div className="flex-1">{renderFormattedText(text)}</div>
                  </li>
                )
              })}
            </ol>
          )
        }

        const lines = block.split('\n')
        return (
          <p key={idx} className="leading-relaxed text-slate-700 my-3">
            {lines.map((line, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {lineIdx > 0 && <br />}
                {renderFormattedText(line)}
              </React.Fragment>
            ))}
          </p>
        )
      })}
    </div>
  )
}