'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Layers,
  Presentation,
  Search,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection from '@/components/sections/ContactSection';
import { ProductIcon } from '@/components/products/ProductIcon';
import {
  AI_AGENT_PRODUCTS,
  PRODUCTS_CATALOG,
  type ProductCategory,
} from '@/lib/products-data';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

type FilterValue = 'all' | ProductCategory;

export default function ProductsOverviewPage() {
  const t = useTranslations('products');
  const locale = (useLocale() === 'en' ? 'en' : 'vi') as 'vi' | 'en';

  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAgentId, setActiveAgentId] = useState<string>(AI_AGENT_PRODUCTS[0].id);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      enterprise: 0,
      smartCity: 0,
      eduHealth: 0,
      profile: 0,
    };
    for (const item of PRODUCTS_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filterTabs: { key: FilterValue; label: string; count: number }[] = [
    { key: 'all', label: t('filters.all'), count: PRODUCTS_CATALOG.length },
    { key: 'enterprise', label: t('filters.enterprise'), count: categoryCounts.enterprise },
    { key: 'smartCity', label: t('filters.smartCity'), count: categoryCounts.smartCity },
    { key: 'eduHealth', label: t('filters.eduHealth'), count: categoryCounts.eduHealth },
    { key: 'profile', label: t('filters.profile'), count: categoryCounts.profile },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name[locale].toLowerCase().includes(q) ||
        item.shortTitle[locale].toLowerCase().includes(q) ||
        item.tagline[locale].toLowerCase().includes(q) ||
        item.summary[locale].toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [locale, searchQuery, selectedCategory]);

  const activeAgent = useMemo(
    () => AI_AGENT_PRODUCTS.find((a) => a.id === activeAgentId) || AI_AGENT_PRODUCTS[0],
    [activeAgentId],
  );

  const categoryBadgeLabel = (cat: ProductCategory) => {
    if (cat === 'enterprise') return t('filters.enterprise');
    if (cat === 'smartCity') return t('filters.smartCity');
    if (cat === 'eduHealth') return t('filters.eduHealth');
    return t('filters.profile');
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-slate-100">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,rgba(0,82,204,0.14),transparent_48%)] pointer-events-none" />
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-sky-200/30 blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0052CC]/20 bg-[#EEF3FF] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#0052CC]">
              <Layers size={14} />
              {t('hero.badge')}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0f172a] leading-[1.14]">
              {t('hero.title')}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#catalog"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowRight size={17} />
              </a>
              <a
                href="#ai-agents"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900 bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <Bot size={16} className="text-sky-400" />
                <span>{t('hero.ctaAgents')}</span>
              </a>
              <Link
                href="/contact"
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <span>{t('hero.ctaConsult')}</span>
              </Link>
            </div>
          </motion.div>

          {/* Overview Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t('overview.totalLabel')}
              </p>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0052CC]">
                {t('overview.totalValue')}
              </p>
              <p className="mt-1 text-xs text-slate-600">{t('overview.totalSub')}</p>
            </div>

            <div className="rounded-3xl border border-slate-900 bg-[#0B1220] p-5 sm:p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                {t('overview.aiLabel')}
              </p>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
                {t('overview.aiValue')}
              </p>
              <p className="mt-1 text-xs text-slate-300">{t('overview.aiSub')}</p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t('overview.sectorsLabel')}
              </p>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
                {t('overview.sectorsValue')}
              </p>
              <p className="mt-1 text-xs text-slate-600">{t('overview.sectorsSub')}</p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t('overview.deployLabel')}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                {t('overview.deployValue')}
              </p>
              <p className="mt-1 text-xs text-slate-600">{t('overview.deploySub')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Catalog Section: All 14 Products */}
      <section
        id="catalog"
        className="py-16 sm:py-20 bg-gradient-to-b from-[#F4F8FF] via-white to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#0052CC] mb-3">
                {t('catalog.eyebrow')}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] tracking-tight">
                {t('catalog.title')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t('catalog.subtitle')}
              </p>
            </div>

            {/* Search Box */}
            <div className="relative w-full lg:w-80">
              <Search
                size={16}
                className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('filters.searchPlaceholder')}
                className="w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-9 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0052CC] focus:outline-none shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#0052CC] text-white shadow-sm shadow-[#0052CC]/25'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0052CC]/40 hover:text-[#0052CC]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.key !== 'all' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white py-16 text-center px-6">
              <p className="text-base font-bold text-slate-800">{t('catalog.emptyTitle')}</p>
              <p className="mt-1 text-sm text-slate-500">{t('catalog.emptyDesc')}</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => {
                const modules = product.modules[locale];
                return (
                  <motion.article
                    key={product.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    className="group flex flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0052CC]/50 hover:shadow-[0_24px_60px_-32px_rgba(0,82,204,0.35)]"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#0052CC] transition group-hover:bg-[#0052CC] group-hover:text-white">
                          <ProductIcon name={product.iconName} size={22} />
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                            {categoryBadgeLabel(product.category)}
                          </span>
                          <span className="rounded-full bg-[#0052CC]/10 px-2.5 py-1 text-[11px] font-bold text-[#0052CC] font-mono">
                            #{String(product.id).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* Title & Tagline */}
                      <Link href={`/products/${product.slug}`} className="block">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#0052CC] transition-colors leading-snug">
                          {product.name[locale]}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-xs font-semibold text-[#0052CC]/90">
                        {product.tagline[locale]}
                      </p>

                      {/* Summary */}
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {product.summary[locale]}
                      </p>

                      {/* Key Modules */}
                      <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                        {modules.slice(0, 3).map((mod) => (
                          <div
                            key={mod.title}
                            className="flex items-start gap-2 text-xs text-slate-700"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-[#0052CC] shrink-0 mt-0.5"
                            />
                            <span className="font-medium leading-snug">{mod.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer Links */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0052CC] hover:text-[#0041A1] transition"
                      >
                        <span>{t('catalog.viewDetail')}</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </Link>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {product.liveUrl && (
                          <a
                            href={product.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100 transition"
                          >
                            <span>{t('catalog.openPlatform')}</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                        {product.internalDetailHref && (
                          <Link
                            href={product.internalDetailHref}
                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200/70 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 transition"
                          >
                            <span>Showcase</span>
                            <ArrowRight size={11} />
                          </Link>
                        )}
                        {product.slideViUrl && (
                          <a
                            href={product.slideViUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition"
                          >
                            <Presentation size={11} />
                            <span>{t('catalog.slideVi')}</span>
                          </a>
                        )}
                        {product.slideEnUrl && (
                          <a
                            href={product.slideEnUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition"
                          >
                            <Presentation size={11} />
                            <span>{t('catalog.slideEn')}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Dedicated AI Agent & GBN Section */}
      <section id="ai-agents" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[36px] bg-[#0B1220] text-white p-6 sm:p-10 lg:p-12 shadow-[0_30px_90px_-30px_rgba(11,18,32,0.75)]">
            {/* Ambient glows */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#0052CC]/35 blur-[130px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-500/20 blur-[120px]" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-300">
                    <Bot size={14} />
                    {t('aiAgents.badge')}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                    {t('aiAgents.title')}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {t('aiAgents.subtitle')}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0052CC] hover:bg-[#1967D2] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0052CC]/30 transition shrink-0"
                >
                  <span>{t('aiAgents.ctaConsult')}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Agent Selector Cards + Live Workflow Inspector */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: 4 AI Agents list (Highlighting 2 GBN Flagship Agents) */}
                <div className="lg:col-span-6 grid grid-cols-1 gap-4">
                  {AI_AGENT_PRODUCTS.map((agent) => {
                    const isActive = agent.id === activeAgent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => setActiveAgentId(agent.id)}
                        className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                          isActive
                            ? 'border-sky-400/70 bg-white/10 shadow-lg shadow-sky-500/10'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                agent.isGbn
                                  ? 'bg-gradient-to-br from-[#0052CC] to-sky-500 text-white'
                                  : 'bg-white/10 text-sky-300'
                              }`}
                            >
                              <ProductIcon name={agent.iconName} size={20} />
                            </div>
                            <div>
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                  agent.isGbn
                                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                                    : 'bg-white/10 text-slate-300'
                                }`}
                              >
                                {agent.badge[locale]}
                              </span>
                              <h3 className="mt-1.5 text-base font-bold text-white leading-snug">
                                {agent.name[locale]}
                              </h3>
                            </div>
                          </div>
                          {agent.isGbn && (
                            <span className="hidden sm:inline-flex rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-bold text-emerald-300 shrink-0">
                              GBN Series
                            </span>
                          )}
                        </div>
                        <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {agent.tagline[locale]}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Active Agent Deep-Dive Panel */}
                <div className="lg:col-span-6 rounded-3xl border border-white/15 bg-slate-900/90 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0052CC] text-white">
                        <ProductIcon name={activeAgent.iconName} size={22} />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                          {activeAgent.badge[locale]}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                          {activeAgent.name[locale]}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeAgent.description[locale]}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {activeAgent.metrics.map((metric) => (
                      <div
                        key={metric.label[locale]}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center"
                      >
                        <p className="text-sm sm:text-base font-extrabold text-sky-300">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {metric.label[locale]}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Capabilities */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <ShieldCheck size={14} className="text-sky-400" />
                      <span>
                        {locale === 'vi' ? 'Năng lực cốt lõi' : 'Core Agent Capabilities'}
                      </span>
                    </h4>
                    <ul className="space-y-2">
                      {activeAgent.capabilities[locale].map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-emerald-400 shrink-0 mt-0.5"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Workflow Execution */}
                  <div className="pt-2 border-t border-white/10">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <Workflow size={14} className="text-sky-400" />
                      <span>
                        {locale === 'vi'
                          ? 'Chu trình thực thi tự động'
                          : 'Autonomous Execution Pipeline'}
                      </span>
                    </h4>
                    <div className="space-y-2">
                      {activeAgent.workflows[locale].map((step, i) => (
                        <div
                          key={step}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-200"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052CC] text-[10px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t('cta.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t('cta.description')}
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2"
            >
              <span>{t('cta.button')}</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
