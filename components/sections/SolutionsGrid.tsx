'use client'

import Link from 'next/link'
import { Globe, Smartphone, ShoppingCart, Sparkles, Blocks, Zap, Users, Gamepad2 } from 'lucide-react'
import { useTranslations } from 'next-intl'

const solutionItems = [
  {
    icon: Globe,
    key: 'webApp',
    slug: 'web-app',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    key: 'mobileApp',
    slug: 'mobile-app',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: ShoppingCart,
    key: 'ecommerce',
    slug: 'ecommerce',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Sparkles,
    key: 'aiAutomation',
    slug: 'ai-automation',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Blocks,
    key: 'blockchain',
    slug: 'blockchain',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    icon: Zap,
    key: 'readyLaunch',
    slug: 'ready-launch',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Users,
    key: 'startupHub',
    slug: 'startup-hub',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    icon: Gamepad2,
    key: 'gameDevelopment',
    slug: 'game-development',
    color: 'from-purple-500 to-fuchsia-600',
  },
]

export default function SolutionsGrid() {
  const t = useTranslations()

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#0052CC] font-semibold mb-3">
            {t('solutions.overview.intro.eyebrow')}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
            {t('solutions.overview.intro.title')}
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            {t('solutions.overview.intro.description')}
          </p>
        </div>

        {/* Why block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 bg-[#F8FBFF] rounded-2xl p-8 border border-slate-100">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
              {t('solutions.overview.why.item1.title')}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('solutions.overview.why.item1.description')}
            </p>
          </div>
          <div className="md:border-x border-slate-200 md:px-8">
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
              {t('solutions.overview.why.item2.title')}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('solutions.overview.why.item2.description')}
            </p>
          </div>
          <div className="md:pl-8">
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
              {t('solutions.overview.why.item3.title')}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('solutions.overview.why.item3.description')}
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutionItems.map((solution, index) => {
            const Icon = solution.icon
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-200 rounded-2xl p-6 flex flex-col
                  transition-all duration-300 ease-out
                  hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(0,82,204,0.18)] hover:border-[#0052CC]/30"
              >
                {/* Icon circle */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${solution.color} flex items-center justify-center mb-5 shadow-sm
                  group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 text-white" strokeWidth={1.8} />
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug group-hover:text-[#0052CC] transition-colors duration-200">
                  {t(`solutions.items.${solution.key}.title`)}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed flex-1 mb-5">
                  {t(`solutions.items.${solution.key}.description`)}
                </p>

                <Link
                  href={`/solutions/${solution.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052CC] hover:gap-3 transition-all duration-200"
                >
                  {t('common.actions.learnMore')}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-100 pt-12">
          <div>
            <p className="text-lg font-bold text-slate-900">{t('footer.contactHeading')}</p>
            <p className="text-sm text-slate-500 mt-1">{t('footer.contactText')}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#0052CC] px-7 py-3 text-sm font-semibold text-white 
              hover:bg-[#0041A1] transition-all duration-200 shadow-lg shadow-[#0052CC]/25 hover:shadow-[#0052CC]/40 hover:-translate-y-0.5"
          >
            {t('common.nav.contactUs')}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

