"use client"

import React, { useState } from 'react'
import { Search, MapPin, Briefcase, RotateCcw, DollarSign, Building2 } from 'lucide-react'
import { useTranslations } from 'next-intl'

export interface JobFilterValues {
  keyword: string
  department: string
  workplace: string
  level: string
  location?: string
  salaryRange?: string
}

interface JobFiltersProps {
  values: JobFilterValues
  departments: string[]
  workplaces?: string[]
  levels?: string[]
  popularTags?: string[]
  onChange: (values: JobFilterValues) => void
  onReset: () => void
  totalJobs: number
  allJobsCount?: number
  getDepartmentCount?: (dept: string) => number
}

const POPULAR_TAGS = ['AI Engineer', 'Next.js', 'NestJS', 'React', 'DevOps', 'UI/UX']

export default function JobFilters({
  values,
  departments,
  workplaces,
  levels,
  popularTags,
  onChange,
  onReset,
  totalJobs,
  allJobsCount = 0,
  getDepartmentCount = () => 0,
}: JobFiltersProps) {
  const t = useTranslations('careers.filters')
  const [localKeyword, setLocalKeyword] = useState(values.keyword)

  // 100% Dynamic workplaces from database jobs + standard defaults
  const standardWorkplaces = ['Onsite', 'Hybrid', 'Remote']
  const availableWorkplaces = Array.from(
    new Set([
      ...(workplaces || []),
      ...(values.workplace !== 'all' ? [values.workplace] : []),
      ...standardWorkplaces,
    ])
  ).filter(Boolean)

  // 100% Dynamic levels from database jobs + standard defaults
  const standardLevels = ['Intern', 'Junior', 'Middle', 'Senior', 'Lead']
  const availableLevels = Array.from(
    new Set([
      ...(levels || []),
      ...(values.level !== 'all' ? [values.level] : []),
      ...standardLevels,
    ])
  ).filter(Boolean)

  // 100% Dynamic skills/keywords
  const activePopularTags = (popularTags && popularTags.length > 0)
    ? popularTags
    : ['AI Engineer', 'Next.js', 'NestJS', 'React', 'DevOps', 'UI/UX']

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onChange({ ...values, keyword: localKeyword })
  }

  const handleTagClick = (tag: string) => {
    const nextKeyword = values.keyword === tag ? '' : tag
    setLocalKeyword(nextKeyword)
    onChange({ ...values, keyword: nextKeyword })
  }

  const handleDeptClick = (dept: string) => {
    onChange({ ...values, department: dept })
  }

  const hasActiveFilters =
    values.keyword !== '' ||
    values.department !== 'all' ||
    values.workplace !== 'all' ||
    values.level !== 'all' ||
    (values.location && values.location !== 'all') ||
    (values.salaryRange && values.salaryRange !== 'all')

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xl shadow-slate-900/5">
      {/* Search Input Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative flex items-center">
          <Search size={20} className="absolute left-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={localKeyword}
            onChange={(e) => setLocalKeyword(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] pl-11 pr-32 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
          />
          <button
            type="submit"
            className="absolute right-2 rounded-xl bg-[#0052CC] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0041A1] shadow-sm active:scale-95"
          >
            {t('searchButton')}
          </button>
        </div>
      </form>

      {/* ─── Department Filter Tabs (Wrapped, no horizontal scroll) ─── */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleDeptClick('all')}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
              values.department === 'all'
                ? 'bg-[#0052CC] text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t('allDepartments')} ({allJobsCount})
          </button>
          {departments.map((dept) => {
            const count = getDepartmentCount(dept)
            const isSelected = values.department === dept
            return (
              <button
                key={dept}
                type="button"
                onClick={() => handleDeptClick(dept)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[#0052CC] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {dept} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Filter Dropdowns Grid */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Workplace Filter */}
        <div className="relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            {t('workplace')}
          </label>
          <div className="relative">
            <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={values.workplace}
              onChange={(e) => onChange({ ...values, workplace: e.target.value })}
              aria-label={t('workplace')}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 py-2.5 text-xs sm:text-sm text-slate-700 font-medium transition hover:border-slate-300 focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
            >
              <option value="all">{t('allWorkplaces')}</option>
              {availableWorkplaces.map((wp) => (
                <option key={wp} value={wp}>
                  {wp === 'Onsite' ? t('workplaceOnsite') : wp === 'Hybrid' ? t('workplaceHybrid') : wp === 'Remote' ? t('workplaceRemote') : wp}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Level Filter */}
        <div className="relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            {t('level')}
          </label>
          <div className="relative">
            <Briefcase size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={values.level}
              onChange={(e) => onChange({ ...values, level: e.target.value })}
              aria-label={t('level')}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 py-2.5 text-xs sm:text-sm text-slate-700 font-medium transition hover:border-slate-300 focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
            >
              <option value="all">{t('allLevels')}</option>
              {availableLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'Intern' ? t('levelIntern') : lvl === 'Junior' ? t('levelJunior') : lvl === 'Middle' ? t('levelMiddle') : lvl === 'Senior' ? t('levelSenior') : lvl === 'Lead' ? t('levelLead') : lvl}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
        {/* Location Filter */}
        <div className="relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Địa điểm làm việc
          </label>
          <div className="relative">
            <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={values.location || 'all'}
              onChange={(e) => onChange({ ...values, location: e.target.value })}
              aria-label="Địa điểm"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 py-2.5 text-xs sm:text-sm text-slate-700 font-medium transition hover:border-slate-300 focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
            >
              <option value="all">Tất cả địa điểm</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Remote">Làm việc từ xa (Remote)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Salary Range Filter */}
        <div className="relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Mức lương đãi ngộ
          </label>
          <div className="relative">
            <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={values.salaryRange || 'all'}
              onChange={(e) => onChange({ ...values, salaryRange: e.target.value })}
              aria-label="Mức lương"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-8 py-2.5 text-xs sm:text-sm text-slate-700 font-medium transition hover:border-slate-300 focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
            >
              <option value="all">Tất cả mức lương</option>
              <option value="under15">Dưới 15 triệu</option>
              <option value="15to30">15 - 30 triệu</option>
              <option value="30to50">30 - 50 triệu</option>
              <option value="above50">Trên 50 triệu</option>
              <option value="negotiable">Thỏa thuận cạnh tranh</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Keyword Chips & Active Filter Indicator */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-slate-500 mr-1">
            {t('popularKeywords')}:
          </span>
          {activePopularTags.map((tag) => {
            const isSelected = values.keyword === tag
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  isSelected
                    ? 'bg-[#0052CC] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3 ml-auto text-xs">
          <span className="font-medium text-slate-500">
            {t('showing')} <strong className="text-slate-900">{totalJobs}</strong> {t('positionsMatching')}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700 transition"
            >
              <RotateCcw size={12} />
              <span>{t('reset')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
