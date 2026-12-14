'use client'

import { useState } from 'react'
import { Share2, Check } from 'lucide-react'

interface ShareArticleButtonProps {
  shareText?: string
  copiedText?: string
}

export default function ShareArticleButton({ 
  shareText = 'Chia sẻ bài viết', 
  copiedText = 'Đã sao chép liên kết!' 
}: ShareArticleButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    if (typeof window === 'undefined') return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback
    }
  }

  return (
    <button
      onClick={handleShare}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
        copied 
          ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-[#0052CC]'
      }`}
      title={shareText}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>{copiedText}</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5" />
          <span>{shareText}</span>
        </>
      )}
    </button>
  )
}
