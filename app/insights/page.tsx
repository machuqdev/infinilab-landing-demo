export const dynamic = 'force-dynamic'
export const revalidate = 0

import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPublishedPosts } from '@/lib/posts'
import { 
  Sparkles, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Tag, 
  Bot, 
  Search,
  Layers,
  BookOpen
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Insights & Báo Cáo Công Nghệ | Infinilab',
  description: 'Khám phá các bài viết phân tích chuyên sâu về Trí tuệ nhân tạo (AI), Blockchain, Cloud & Kỹ thuật phần mềm từ các chuyên gia hàng đầu tại Infinilab.',
}

export default async function InsightsPage() {
  const posts = await getPublishedPosts()
  const featuredPost = posts.find(p => p.featured) || posts[0]
  const otherPosts = posts.filter(p => p.id !== featuredPost?.id)
  const categories = Array.from(new Set(posts.map(p => p.category)))

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-cyan-500 selection:text-black">
      <Header />

      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <div className="relative overflow-hidden border-b border-slate-800/80 py-16 lg:py-24">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052cc10_1px,transparent_1px),linear-gradient(to_bottom,#0052cc10_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyan-500/15 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" /> INFINILAB TECH INSIGHTS & RESEARCH
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
              Góc Nhìn Công Nghệ & <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Đổi Mới Sáng Tạo
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base leading-relaxed">
              Tổng hợp những phân tích chuyên sâu, xu hướng công nghệ mới nhất về Trí tuệ nhân tạo, Web3 và Kiến trúc phần mềm doanh nghiệp.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* Featured Post Banner */}
          {featuredPost && (
            <div className="relative group rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/40 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.4)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {featuredPost.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Bài Viết Nổi Bật
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight">
                    <Link href={`/insights/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="text-slate-400 text-sm sm:text-base line-clamp-3 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
                    <div className="flex items-center space-x-3">
                      <img
                        src={featuredPost.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                        alt={featuredPost.author?.name}
                        className="h-8 w-8 rounded-full object-cover border border-slate-700"
                      />
                      <div>
                        <p className="font-semibold text-white">{featuredPost.author?.name}</p>
                        <p className="text-[11px] text-slate-500">{featuredPost.author?.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 font-mono text-[11px]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {new Date(featuredPost.publishedAt || featuredPost.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        {featuredPost.readingTime}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/insights/${featuredPost.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    >
                      <span>Đọc Bài Viết Ngay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[16/10] border border-slate-800 group-hover:scale-[1.02] transition-transform duration-500">
                  <img
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          )}

          {/* Categories Filters Bar */}
          <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-800/80">
            <span className="px-4 py-2 rounded-full text-xs font-semibold bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              Tất Cả Bài Viết ({posts.length})
            </span>
            {categories.map((c) => (
              <span
                key={c}
                className="px-4 py-2 rounded-full text-xs font-medium bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col rounded-3xl overflow-hidden bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(0,0,0,0.2)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-950/80 backdrop-blur border border-slate-700 text-cyan-300">
                      {post.category}
                    </span>
                    {post.isAutoGenerated && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 flex items-center gap-1">
                        <Bot className="w-2.5 h-2.5" /> AI Insight
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
                      <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString('vi-VN')}</span>
                      <span>•</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                      <Link href={`/insights/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img
                        src={post.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                        alt={post.author?.name}
                        className="h-6 w-6 rounded-full object-cover border border-slate-700"
                      />
                      <span className="text-xs text-slate-300 font-medium">{post.author?.name}</span>
                    </div>

                    <Link
                      href={`/insights/${post.slug}`}
                      className="text-xs text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold"
                    >
                      <span>Đọc tiếp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
