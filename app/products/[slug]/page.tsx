'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  Presentation,
  Target,
  Users,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ProductIcon } from '@/components/products/ProductIcon';
import {
  PRODUCTS_CATALOG,
  getAdjacentProducts,
  getProductBySlug,
} from '@/lib/products-data';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug || '';
  const t = useTranslations('products');
  const locale = (useLocale() === 'en' ? 'en' : 'vi') as 'vi' | 'en';

  const product = getProductBySlug(slug);
  const { prev, next } = getAdjacentProducts(slug);

  const [embedLang, setEmbedLang] = useState<'vi' | 'en'>(locale);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
        <Header />
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-[#0052CC]">
            <AlertCircle size={30} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            {locale === 'vi' ? 'Không tìm thấy sản phẩm' : 'Product not found'}
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            {locale === 'vi'
              ? 'Sản phẩm bạn tìm kiếm hiện không tồn tại trong danh mục.'
              : 'The requested product could not be found in our portfolio.'}
          </p>
          <Link href="/products" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} />
            <span>{t('detail.backToCatalog')}</span>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const categoryLabel =
    product.category === 'enterprise'
      ? t('filters.enterprise')
      : product.category === 'smartCity'
      ? t('filters.smartCity')
      : product.category === 'eduHealth'
      ? t('filters.eduHealth')
      : t('filters.profile');

  const activeEmbedUrl =
    embedLang === 'en'
      ? product.googleSlideEmbedEn || product.googleSlideEmbedVi
      : product.googleSlideEmbedVi || product.googleSlideEmbedEn;

  const hasEmbed = Boolean(product.googleSlideEmbedVi || product.googleSlideEmbedEn);
  const relatedProducts = PRODUCTS_CATALOG.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200/70 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0052CC] transition">
              {t('detail.breadcrumbHome')}
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <Link href="/products" className="hover:text-[#0052CC] transition">
              {t('detail.breadcrumbProducts')}
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="font-semibold text-slate-800 truncate max-w-[240px] sm:max-w-md">
              {product.shortTitle[locale]}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0052CC] transition"
          >
            <ArrowLeft size={13} />
            <span>{t('detail.backToCatalog')}</span>
          </Link>
        </div>
      </div>

      {/* Product Hero Banner */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 sm:pt-12 sm:pb-14 border-b border-slate-200/70">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,rgba(0,82,204,0.12),transparent_48%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FF] border border-[#0052CC]/20 px-3.5 py-1 text-xs font-bold text-[#0052CC]">
                  <Layers size={13} />
                  {categoryLabel}
                </span>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white font-mono">
                  #{String(product.id).padStart(2, '0')} / 14
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#0052CC] border border-[#0052CC]/15">
                  <ProductIcon name={product.iconName} size={30} />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                    {product.name[locale]}
                  </h1>
                  <p className="mt-2 text-sm sm:text-base font-semibold text-[#0052CC]">
                    {product.tagline[locale]}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {product.summary[locale]}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Summary Card */}
            <div className="lg:col-span-4 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-200/70">
                <Users size={18} className="text-[#0052CC] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {locale === 'vi' ? 'Đối tượng triển khai' : 'Target Organizations'}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                    {product.audience[locale]}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052CC] hover:bg-[#0041A1] py-3 px-4 text-sm font-bold text-white shadow-sm shadow-[#0052CC]/25 transition"
                >
                  <span>{t('detail.requestDemo')}</span>
                  <ArrowRight size={16} />
                </Link>

                {product.internalDetailHref && (
                  <Link
                    href={product.internalDetailHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 py-2.5 px-4 text-xs sm:text-sm font-bold text-indigo-700 transition"
                  >
                    <ExternalLink size={15} />
                    <span>{t('detail.openHrmExperience')}</span>
                  </Link>
                )}

                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 py-2.5 px-4 text-xs sm:text-sm font-bold text-emerald-700 transition"
                  >
                    <span>{t('detail.openLiveApp')}</span>
                    <ExternalLink size={14} />
                  </a>
                )}

                {(product.slideViUrl || product.slideEnUrl) && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {product.slideViUrl && (
                      <a
                        href={product.slideViUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#0052CC] hover:text-[#0052CC] py-2 px-3 text-xs font-semibold text-slate-700 transition"
                      >
                        <Presentation size={14} />
                        <span>{t('catalog.slideVi')}</span>
                      </a>
                    )}
                    {product.slideEnUrl && (
                      <a
                        href={product.slideEnUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#0052CC] hover:text-[#0052CC] py-2 px-3 text-xs font-semibold text-slate-700 transition"
                      >
                        <Presentation size={14} />
                        <span>{t('catalog.slideEn')}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Challenges & Solutions Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Target size={18} />
              </span>
              <span>{t('detail.challengesTitle')}</span>
            </h2>
            <ul className="space-y-3">
              {product.challenges[locale].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#0052CC]/20 bg-white p-6 sm:p-8 shadow-2xs">
            <h2 className="text-lg sm:text-xl font-bold text-[#0052CC] mb-4 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#0052CC]">
                <Layers size={18} />
              </span>
              <span>{t('detail.solutionsTitle')}</span>
            </h2>
            <ul className="space-y-3">
              {product.solutions[locale].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 size={17} className="text-[#0052CC] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Functional Modules */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {t('detail.modulesTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.modules[locale].map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-2xs flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF3FF] text-xs font-bold text-[#0052CC]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
                  {mod.description}
                </p>
                <ul className="space-y-2 mt-auto pt-3 border-t border-slate-100">
                  {mod.items.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Measurable Benefits Dark Highlight */}
        <section className="relative overflow-hidden rounded-[32px] bg-[#0B1220] text-white p-7 sm:p-10">
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#0052CC]/35 blur-[110px]" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                Business Value
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white leading-tight">
                {t('detail.benefitsTitle')}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-3">
              {product.benefits[locale].map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-slate-200"
                >
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Embedded Slide Deck / Presentation Links */}
        {(hasEmbed || product.slideViUrl || product.slideEnUrl) && (
          <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Presentation size={20} className="text-[#0052CC]" />
                  <span>{t('detail.deckTitle')}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t('detail.deckDesc')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {product.googleSlideEmbedVi && product.googleSlideEmbedEn && (
                  <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                    <button
                      type="button"
                      onClick={() => setEmbedLang('vi')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        embedLang === 'vi'
                          ? 'bg-[#0052CC] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      VIE
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmbedLang('en')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        embedLang === 'en'
                          ? 'bg-[#0052CC] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      ENG
                    </button>
                  </div>
                )}

                {product.slideViUrl && (
                  <a
                    href={product.slideViUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF3FF] hover:bg-blue-100 px-3.5 py-2 text-xs font-bold text-[#0052CC] transition"
                  >
                    <span>{t('detail.openSlideVi')}</span>
                    <ExternalLink size={13} />
                  </a>
                )}

                {product.slideEnUrl && (
                  <a
                    href={product.slideEnUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#0052CC] hover:text-[#0052CC] px-3.5 py-2 text-xs font-bold text-slate-700 transition"
                  >
                    <span>{t('detail.openSlideEn')}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>

            {activeEmbedUrl && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 aspect-[16/9]">
                <iframe
                  src={activeEmbedUrl}
                  title={product.name[locale]}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            )}
          </section>
        )}

        {/* Prev / Next Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {prev ? (
            <Link
              href={`/products/${prev.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0052CC] transition flex items-center gap-4 group"
            >
              <ArrowLeft
                size={18}
                className="text-slate-400 group-hover:text-[#0052CC] transition shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t('detail.prevProduct')}
                </span>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-[#0052CC] truncate">
                  #{String(prev.id).padStart(2, '0')} {prev.shortTitle[locale]}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`/products/${next.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0052CC] transition flex items-center justify-end gap-4 text-right group"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t('detail.nextProduct')}
                </span>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-[#0052CC] truncate">
                  #{String(next.id).padStart(2, '0')} {next.shortTitle[locale]}
                </span>
              </div>
              <ArrowRight
                size={18}
                className="text-slate-400 group-hover:text-[#0052CC] transition shrink-0"
              />
            </Link>
          )}
        </div>

        {/* Related Products */}
        <section className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">{t('detail.relatedTitle')}</h2>
            <Link
              href="/products"
              className="text-xs sm:text-sm font-bold text-[#0052CC] hover:underline"
            >
              {t('filters.all')} →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0052CC] transition shadow-2xs"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#0052CC]">
                    <ProductIcon name={rel.iconName} size={18} />
                  </div>
                  <span className="text-xs font-bold font-mono text-slate-400">
                    #{String(rel.id).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0052CC]">
                  {rel.name[locale]}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                  {rel.tagline[locale]}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
