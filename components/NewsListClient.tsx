'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { 
  Sparkles, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Bot, 
  Search, 
  Eye, 
  X,
  Layers,
  Filter,
  FileText
} from 'lucide-react'
import { Post } from '@/lib/posts'

interface NewsListClientProps {
  initialPosts: Post[]
  categories: string[]
}

export default function NewsListClient({ initialPosts, categories }: NewsListClientProps) {
  const t = useTranslations('news')
  const locale = useLocale()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
      if (!matchesCategory) return false

      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      const inTitle = post.title.toLowerCase().includes(q)
      const inExcerpt = post.excerpt?.toLowerCase().includes(q)
      const inCategory = post.category.toLowerCase().includes(q)
      const inTags = post.tags?.some((t) => t.toLowerCase().includes(q))
      const inAuthor = post.author?.name?.toLowerCase().includes(q)
      return inTitle || inExcerpt || inCategory || inTags || inAuthor
    })
  }, [initialPosts, selectedCategory, searchQuery])

  const isFiltering = Boolean(searchQuery.trim() || selectedCategory !== 'all')

  const featuredPost = useMemo(() => {
    if (isFiltering) return null
    if (initialPosts.length === 0) return null
    return initialPosts.find((p) => p.featured) || initialPosts[0]
  }, [initialPosts, isFiltering])

  const gridPosts = filteredPosts

  const dateFormatLocale = locale === 'vi' ? 'vi-VN' : 'en-US'

  return (
    <div className="space-y-12">
      {/* Featured Post Banner (Only when not searching) */}
      {featuredPost && (
        <div className="relative group rounded-3xl overflow-hidden border border-slate-200/80 bg-white hover:border-indigo-300 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-[#4338CA] border border-indigo-100">
                  {featuredPost.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> {t('featuredBadge')}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 group-hover:text-[#4338CA] transition-colors leading-tight">
                <Link href={`/news/${featuredPost.slug}`}>
                  {featuredPost.title}
                </Link>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base line-clamp-3 leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center space-x-3">
                  <img
                    src={featuredPost.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                    alt={featuredPost.author?.name}
                    className="h-9 w-9 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <p className="font-bold text-slate-900">{featuredPost.author?.name}</p>
                    <p className="text-[11px] text-slate-400">{featuredPost.author?.role}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 font-mono text-[11px]">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-[#4338CA]" />
                    {new Date(featuredPost.publishedAt || featuredPost.createdAt).toLocaleDateString(dateFormatLocale)}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-[#4338CA]" />
                    {featuredPost.readingTime}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    {featuredPost.views || 0} {t('views')}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/news/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0052CC] hover:bg-[#0041a1] text-white font-bold text-xs transition-all shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30"
                >
                  <span>{t('readArticle')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[16/10] border border-slate-100 bg-slate-50 shadow-sm group-hover:scale-[1.01] transition-transform duration-300">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Interactive Search Bar & Categories Filters */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#0052CC] focus:outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="text-xs text-slate-500 font-medium self-end md:self-center">
            {locale === 'vi' ? 'Hiển thị ' : 'Showing '}
            <span className="font-bold text-[#0052CC]">{isFiltering ? filteredPosts.length : initialPosts.length}</span>
            {locale === 'vi' ? ' bài viết' : ' articles'}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#0052CC] text-white shadow-sm'
                : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {t('allNews')} ({initialPosts.length})
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === c
                  ? 'bg-[#0052CC] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-[#0052CC] hover:border-blue-200 hover:bg-blue-50/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-indigo-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/95 backdrop-blur border border-slate-200 text-slate-800 shadow-sm">
                    {post.category}
                  </span>
                  {post.isAutoGenerated && (
                    <span className="px-2 py-1 rounded-lg text-[10px] font-mono bg-indigo-50/95 text-[#4338CA] border border-indigo-100 flex items-center gap-1 font-bold shadow-sm">
                      <Bot className="w-3 h-3" /> AI
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                    <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString(dateFormatLocale)}</span>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0052CC] transition-colors line-clamp-2 leading-snug">
                    <Link href={`/news/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img
                      src={post.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                      alt={post.author?.name}
                      className="h-6 w-6 rounded-full object-cover border border-slate-200"
                    />
                    <span className="text-xs text-slate-700 font-medium">{post.author?.name}</span>
                  </div>

                  <Link
                    href={`/news/${post.slug}`}
                    className="text-xs text-[#0052CC] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold"
                  >
                    <span>{t('readArticle')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : isFiltering ? (
        <div className="py-16 text-center bg-white border border-slate-200 rounded-3xl p-8 space-y-3">
          <Search className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">{t('noResults')}</h3>
          <p className="text-xs text-slate-500">
            {locale === 'vi' ? 'Hãy thử tìm kiếm với từ khóa khác hoặc chuyển sang danh mục khác.' : 'Try searching with another keyword or explore other topics.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('all')
            }}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors inline-block"
          >
            {t('clearFilter')}
          </button>
        </div>
      ) : !featuredPost ? (
        <div className="py-16 text-center bg-white border border-slate-200 rounded-3xl p-8 space-y-3">
          <FileText className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">
            {locale === 'vi' ? 'Chưa có bài viết nào được xuất bản' : 'No published articles yet'}
          </h3>
          <p className="text-xs text-slate-500">
            {locale === 'vi' ? 'Các bài viết mới nhất sẽ sớm được cập nhật tại đây.' : 'The latest articles will be updated here soon.'}
          </p>
        </div>
      ) : null}
    </div>
  )
}
