export const dynamic = 'force-dynamic'
export const revalidate = 0
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPostBySlug, getPublishedPosts, incrementPostViews } from '@/lib/posts'
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Sparkles, 
  Bot, 
  Check, 
  ChevronRight,
  Bookmark,
  MessageSquareQuote,
  Eye
} from 'lucide-react'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Không tìm thấy bài viết | Infinilab',
    }
  }

  return {
    title: `${post.title} | Infinilab Insights`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
      type: 'article',
      publishedTime: post.publishedAt || post.createdAt,
      authors: [post.author?.name || 'Infinilab'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  }
}

export default async function SinglePostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Increment views
  await incrementPostViews(post.id)

  const allPosts = await getPublishedPosts()
  const relatedPosts = allPosts
    .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3)

  // Markdown renderer helper
  const renderContent = (raw: string) => {
    const blocks = raw.split('\n\n')
    return blocks.map((block, idx) => {
      const trimmed = block.trim()

      if (trimmed.startsWith('## ')) {
        const text = trimmed.replace('## ', '')
        return (
          <h2 key={idx} id={`heading-${idx}`} className="text-xl sm:text-2xl font-bold text-white mt-8 mb-4 border-b border-slate-800 pb-2">
            {text}
          </h2>
        )
      }

      if (trimmed.startsWith('### ')) {
        const text = trimmed.replace('### ', '')
        return (
          <h3 key={idx} className="text-lg sm:text-xl font-semibold text-cyan-300 mt-6 mb-3">
            {text}
          </h3>
        )
      }

      if (trimmed.startsWith('> ')) {
        const text = trimmed.replace(/^>\s*"?/g, '').replace(/"?$/g, '')
        return (
          <blockquote key={idx} className="my-6 p-4 rounded-2xl bg-cyan-950/20 border-l-4 border-cyan-400 text-slate-300 italic text-sm sm:text-base flex items-start gap-3">
            <MessageSquareQuote className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
            <span>{text}</span>
          </blockquote>
        )
      }

      if (trimmed.startsWith('![')) {
        const match = trimmed.match(/!\[(.*?)\]\((.*?)\)/)
        if (match) {
          return (
            <figure key={idx} className="my-8 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900">
              <img src={match[2]} alt={match[1]} className="w-full max-h-[480px] object-cover" />
              {match[1] && (
                <figcaption className="text-center text-xs text-slate-500 py-2.5 bg-slate-950/60 font-mono">
                  {match[1]}
                </figcaption>
              )}
            </figure>
          )
        }
      }

      if (trimmed.startsWith('```')) {
        const lines = trimmed.split('\n')
        const codeLines = lines.slice(1, -1).join('\n')
        return (
          <div key={idx} className="my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Code Snippet</span>
              <span className="text-cyan-400">TypeScript / Solution</span>
            </div>
            <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto">
              <code>{codeLines}</code>
            </pre>
          </div>
        )
      }

      if (trimmed.startsWith('|')) {
        const rows = trimmed.split('\n').filter(r => !r.includes('---'))
        return (
          <div key={idx} className="my-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40">
            <table className="w-full text-left text-xs">
              <tbody>
                {rows.map((row, rIdx) => {
                  const cells = row.split('|').map(c => c.trim()).filter(Boolean)
                  if (rIdx === 0) {
                    return (
                      <tr key={rIdx} className="bg-slate-950 border-b border-slate-800 text-cyan-300 font-mono">
                        {cells.map((cell, cIdx) => (
                          <th key={cIdx} className="p-3 font-semibold">{cell}</th>
                        ))}
                      </tr>
                    )
                  }
                  return (
                    <tr key={rIdx} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                      {cells.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3 text-slate-300">{cell}</td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const items = trimmed.split('\n').map(i => i.replace(/^[-*]\s+/, ''))
        return (
          <ul key={idx} className="my-4 space-y-2 pl-4 list-disc marker:text-cyan-400 text-sm text-slate-300">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="leading-relaxed">{item}</li>
            ))}
          </ul>
        )
      }

      if (/^\d+\./.test(trimmed)) {
        const items = trimmed.split('\n').map(i => i.replace(/^\d+\.\s+/, ''))
        return (
          <ol key={idx} className="my-4 space-y-2 pl-4 list-decimal marker:text-cyan-400 text-sm text-slate-300">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="leading-relaxed">{item}</li>
            ))}
          </ol>
        )
      }

      return (
        <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
          {trimmed}
        </p>
      )
    })
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-cyan-500 selection:text-black">
      <Header />

      <main className="pt-28 pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
            <Link href="/insights" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Tất cả Insights
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
            <span className="text-cyan-400">{post.category}</span>
          </div>

          {/* Header Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {post.category}
              </span>
              {post.isAutoGenerated && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-950 text-cyan-300 border border-cyan-500/40 flex items-center gap-1">
                  <Bot className="w-3.5 h-3.5" /> AI Generated
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-sm sm:text-lg text-slate-400 leading-relaxed italic border-l-2 border-slate-700 pl-4">
              {post.excerpt}
            </p>

            {/* Author & Read Time Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center space-x-3">
                <img
                  src={post.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={post.author?.name}
                  className="h-10 w-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <p className="font-bold text-white text-sm">{post.author?.name}</p>
                  <p className="text-xs text-slate-400">{post.author?.role}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 font-mono text-xs">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  {new Date(post.publishedAt || post.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  {post.readingTime}
                </span>
                <span className="flex items-center gap-1.5 text-slate-500">
                  <Eye className="w-4 h-4" />
                  {post.views || 1} lượt xem
                </span>
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 aspect-[16/9] shadow-2xl">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none py-6">
            {renderContent(post.content)}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h4 className="text-xs font-mono text-slate-400">THẺ TỪ KHÓA</h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 border border-slate-800 text-cyan-300"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Call to Action Box */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-950 border border-cyan-500/30 text-center space-y-4 shadow-[0_0_50px_rgba(6,182,212,0.15)]">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
              GIẢI PHÁP DOANH NGHIỆP INFINILAB
            </span>
            <h3 className="text-2xl font-bold text-white">
              Bạn Cần Tư Vấn & Triển Khai Giải Pháp Tương Tự?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
              Đội ngũ kỹ sư cấp cao tại Infinilab sẵn sàng hỗ trợ khảo sát, thiết kế kiến trúc và phát triển phần mềm chuẩn quốc tế.
            </p>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)]"
              >
                <span>Liên Hệ Đội Ngũ Chuyên Gia</span>
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="pt-12 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-3">
                Bài Viết Liên Quan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/insights/${rel.slug}`}
                    className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/40 transition-colors group space-y-2 block"
                  >
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      className="h-28 w-full rounded-xl object-cover"
                    />
                    <span className="text-[10px] font-mono text-cyan-400 block">{rel.category}</span>
                    <h4 className="text-xs font-semibold text-white group-hover:text-cyan-300 line-clamp-2">
                      {rel.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  )
}
