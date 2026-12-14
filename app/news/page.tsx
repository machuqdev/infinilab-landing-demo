import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsListClient from '@/components/NewsListClient'
import { getPublishedPosts } from '@/lib/posts'
import { Sparkles } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('news')
  return {
    title: `${t('title')} | Infinilab`,
    description: t('subtitle'),
  }
}

export default async function NewsPage() {
  const t = await getTranslations('news')
  const posts = await getPublishedPosts()
  const categories = Array.from(new Set(posts.map((p) => p.category)))

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 selection:bg-indigo-500 selection:text-white">
      <Header />

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-white border-b border-slate-200/80 py-14 lg:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[280px] bg-gradient-to-r from-blue-100/60 via-indigo-100/40 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-[#4338CA] text-xs font-semibold mb-4 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> {t('badge')}
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4 leading-tight">
              {t('title')}
            </h1>
            <p className="max-w-2xl mx-auto text-slate-600 text-sm sm:text-base leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Client Search & Filterable Posts List */}
          <NewsListClient initialPosts={posts} categories={categories} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
