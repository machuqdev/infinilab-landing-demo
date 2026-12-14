"use client"

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import {
  Users,
  Award,
  Globe2,
  TrendingUp,
  Laptop,
  HeartPulse,
  Coins,
  GraduationCap,
  Palmtree,
  Filter,
  Loader2,
  Columns,
  LayoutGrid,
  Info,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/sections/ContactForm'
import JobCard from '@/components/careers/JobCard'
import JobFilters, { JobFilterValues } from '@/components/careers/JobFilters'
import JobPreviewCard from '@/components/careers/JobPreviewCard'
import JobQuickViewModal from '@/components/careers/JobQuickViewModal'
import JobApplicationModal from '@/components/careers/JobApplicationModal'

const PERK_ICONS = [Coins, Laptop, HeartPulse, Globe2, GraduationCap, Palmtree]

export default function CareersPage() {
  const t = useTranslations('careers')
  const tPreview = useTranslations('careers.preview')
  const [jobs, setJobs] = useState<any[]>([])
  const [allJobs, setAllJobs] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [departments, setDepartments] = useState<string[]>([])

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalJobs, setTotalJobs] = useState(0)

  const [filters, setFilters] = useState<JobFilterValues>({
    keyword: '',
    department: 'all',
    workplace: 'all',
    level: 'all',
    location: 'all',
    salaryRange: 'all',
  })

  // Selected job for live preview panel in split view
  const [hoveredJob, setHoveredJob] = useState<any | null>(null)



  // Mobile / click quick view modal
  const [quickViewJob, setQuickViewJob] = useState<any | null>(null)
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)

  // Selected job for apply modal
  const [selectedJobForModal, setSelectedJobForModal] = useState<any | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // View mode: 'split' (TopCV 2-column live preview) or 'grid' (3-column)
  const [viewMode, setViewMode] = useState<'split' | 'grid'>('grid')

  // Fetch jobs from API
  const fetchJobs = async (filterParams: JobFilterValues, pageNumber = 1) => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams()
      params.append('page', String(pageNumber || 1))
      params.append('limit', '6')
      if (filterParams.keyword) params.append('keyword', filterParams.keyword)
      if (filterParams.department && filterParams.department !== 'all') {
        params.append('department', filterParams.department)
      }
      if (filterParams.workplace && filterParams.workplace !== 'all') {
        params.append('workplace', filterParams.workplace)
      }
      if (filterParams.level && filterParams.level !== 'all') {
        params.append('level', filterParams.level)
      }
      if (filterParams.location && filterParams.location !== 'all') {
        params.append('location', filterParams.location)
      }
      if (filterParams.salaryRange && filterParams.salaryRange !== 'all') {
        if (filterParams.salaryRange === 'under15') {
          params.append('salaryMax', '15000000')
        } else if (filterParams.salaryRange === '15to30') {
          params.append('salaryMin', '15000000')
          params.append('salaryMax', '30000000')
        } else if (filterParams.salaryRange === '30to50') {
          params.append('salaryMin', '30000000')
          params.append('salaryMax', '50000000')
        } else if (filterParams.salaryRange === 'above50') {
          params.append('salaryMin', '50000000')
        }
      }

      const res = await fetch(`/api/jobs?${params.toString()}`)
      const data = await res.json()

      const jobList = Array.isArray(data) ? data : (data.data || data.jobs || [])
      setJobs(jobList)
      if (data.total !== undefined) {
        setTotalJobs(data.total)
        setTotalPages(data.totalPages || Math.ceil(data.total / 6) || 1)
      } else {
        setTotalJobs(jobList.length)
        setTotalPages(1)
      }

      if (allJobs.length === 0) {
        setAllJobs(jobList)
      }

      const uniqueDepts = Array.from(new Set((allJobs.length > 0 ? allJobs : jobList).map((j: any) => j.department).filter(Boolean))) as string[]
      if (uniqueDepts.length > 0 && departments.length === 0) {
        setDepartments(uniqueDepts)
      }

      // Default selected preview job
      if (jobList.length > 0) {
        setHoveredJob((prev: any) => prev ? (jobList.find((j: any) => (j.id || j._id) === (prev.id || prev._id)) || jobList[0]) : jobList[0])
      } else {
        setHoveredJob(null)
      }
    } catch (err) {
      console.error('Error loading jobs:', err)
    } finally {
      setIsLoading(false)
    }
  }

  // Debounce search keyword (350ms) to optimize performance and prevent network spam
  const [debouncedKeyword, setDebouncedKeyword] = useState(filters.keyword)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(filters.keyword)
    }, 350)
    return () => clearTimeout(timer)
  }, [filters.keyword])

  useEffect(() => {
    fetchJobs({ ...filters, keyword: debouncedKeyword }, currentPage)
  }, [
    debouncedKeyword,
    filters.department,
    filters.workplace,
    filters.level,
    filters.location,
    filters.salaryRange,
    currentPage,
  ])

  const handleFilterChange = (newValues: JobFilterValues) => {
    setCurrentPage(1)
    setFilters(newValues)
  }

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return
    setCurrentPage(newPage)
    const element = document.getElementById('open-positions')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleResetFilters = () => {
    setCurrentPage(1)
    const reset: JobFilterValues = {
      keyword: '',
      department: 'all',
      workplace: 'all',
      level: 'all',
      location: 'all',
      salaryRange: 'all',
    }
    setFilters(reset)
  }

  const handleOpenApplyModal = (job: any) => {
    setSelectedJobForModal(job)
    setIsModalOpen(true)
  }

  const handleOpenQuickView = (job: any) => {
    setQuickViewJob(job)
    setIsQuickViewOpen(true)
  }



  const getDepartmentCount = (dept: string) => {
    const source = allJobs.length > 0 ? allJobs : jobs
    return source.filter((j) => j.department === dept).length
  }

  // Compute dynamic filter options from all jobs
  const dynamicWorkplaces = Array.from(
    new Set((allJobs.length > 0 ? allJobs : jobs).map((j: any) => j.workplace).filter(Boolean))
  ) as string[]

  const dynamicLevels = Array.from(
    new Set((allJobs.length > 0 ? allJobs : jobs).map((j: any) => j.level).filter(Boolean))
  ) as string[]

  const dynamicPopularTags = Array.from(
    new Set(
      (allJobs.length > 0 ? allJobs : jobs).flatMap((j: any) =>
        Array.isArray(j.skills)
          ? j.skills
          : typeof j.skills === 'string'
          ? j.skills.split(',')
          : []
      ).map((s: string) => s.trim()).filter(Boolean)
    )
  ).slice(0, 8) as string[]

  // Raw arrays from translation json
  const statsList = (t.raw('stats') as Array<{ value: string; label: string; sub: string }>) || []
  const perksList = (t.raw('perks.items') as Array<{ title: string; desc: string }>) || []
  const stepsList = (t.raw('steps.items') as Array<{ step: string; title: string; desc: string }>) || []

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Header />

      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative pt-6 pb-6 md:pt-8 md:pb-8 overflow-hidden bg-gradient-to-b from-[#EBF3FF]/70 via-white to-[#F8FAFC]">
        <div className="absolute inset-0 bg-[radial-gradient(#0052CC_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#0052CC]/20 bg-[#0052CC]/5 px-4 py-1.5 text-xs font-semibold text-[#0052CC] mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#0052CC]" />
              <span>{t('hero.badge')}</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
            >
              {t('hero.title')}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Quick Action CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#open-positions"
                className="rounded-full bg-[#0052CC] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0052CC]/25 transition hover:bg-[#0041A1] hover:scale-105 active:scale-95"
              >
                {t('hero.exploreButton')}
              </a>
              <a
                href="#perks"
                className="rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#0052CC] hover:text-[#0052CC] hover:bg-slate-50"
              >
                {t('hero.cultureButton')}
              </a>
            </motion.div>
          </div>

          {/* ─── 2. STATS (Ảnh 1) - PLACED BEFORE SEARCH ─── */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {statsList.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 text-center shadow-md shadow-slate-900/5 hover:-translate-y-1 transition-transform"
              >
                <div className="text-3xl sm:text-4xl font-black text-[#0052CC] tracking-tight">{item.value}</div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 mt-1">{item.label}</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-1">{item.sub}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── 4. JOB LISTINGS & UNIFIED FILTER SECTION ─── */}
      <section className="pt-4 pb-20 md:pb-28" id="open-positions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Unified Search & Filter Center - perfectly aligned with job container */}
          <div className="mb-8">
            <JobFilters
              values={filters}
              departments={departments}
              workplaces={dynamicWorkplaces}
              levels={dynamicLevels}
              popularTags={dynamicPopularTags}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              totalJobs={jobs.length}
              allJobsCount={allJobs.length > 0 ? allJobs.length : jobs.length}
              getDepartmentCount={getDepartmentCount}
            />
          </div>

          {/* Section Heading & View Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0052CC]">
                {t('openPositions.eyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                {t('openPositions.title')} ({jobs.length})
              </h2>
            </div>

            {/* View Mode Toggle: Grid first, then List */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0052CC] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <LayoutGrid size={14} />
                <span>Xem dạng lưới</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'split'
                    ? 'bg-white text-[#0052CC] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <Columns size={14} />
                <span>Xem dạng list</span>
              </button>
            </div>
          </div>



          {/* Job Content State */}
          {isLoading ? (
            <div className="py-24 text-center">
              <Loader2 size={36} className="animate-spin text-[#0052CC] mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-500">{t('openPositions.loading')}</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="py-16 text-center rounded-3xl border border-dashed border-slate-300 bg-white p-8">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Filter size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{t('openPositions.emptyTitle')}</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-5">
                {t('openPositions.emptyDesc')}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-full bg-[#0052CC] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0041A1] transition"
              >
                {t('openPositions.resetButton')}
              </button>
            </div>
          ) : viewMode === 'split' ? (
            /* ─── TOPCV 2-COLUMN SPLIT VIEW: FULL HEIGHT COLUMN + STICKY SCROLL FOLLOWING ─── */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Job Cards List (7 cols) */}
              <div className="lg:col-span-6 xl:col-span-7 space-y-4">
                {jobs.map((job) => {
                  const isSelected = hoveredJob && ((hoveredJob.id || hoveredJob._id) === (job.id || job._id))
                  return (
                    <div
                      key={job.id || job._id || job.slug}
                      onMouseEnter={() => setHoveredJob(job)}
                      onClick={() => setHoveredJob(job)}
                    >
                      <JobCard
                        job={job}
                        isSelected={isSelected}
                        onMouseEnter={() => setHoveredJob(job)}
                        onApplyClick={handleOpenApplyModal}
                        onQuickViewClick={handleOpenQuickView}
                      />
                    </div>
                  )
                })}
              </div>

              {/* Right Column: Full height track with sticky inner child -> sticks and follows scroll all the way */}
              <div className="hidden lg:block lg:col-span-6 xl:col-span-5 relative">
                <div className="sticky top-24">
                  <JobPreviewCard
                    job={hoveredJob || jobs[0]}
                    onApplyClick={handleOpenApplyModal}
                  />
                </div>
              </div>
            </div>
          ) : (
            /* ─── DẠNG LƯỚI (GRID VIEW): HOVER POPOVER TỰ ĐỘNG GẮN BÊN CẠNH CARD ─── */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative">
              {jobs.map((job, idx) => (
                <JobCard
                  key={job.id || job._id || job.slug}
                  job={job}
                  showHoverPopover={true}
                  columnIndex={idx}
                  onApplyClick={handleOpenApplyModal}
                  onQuickViewClick={handleOpenQuickView}
                />
              ))}
            </div>
          )}

          {/* ─── PAGINATION CONTROLS ─── */}
          {!isLoading && totalPages > 1 && (
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
              <div className="text-xs text-slate-500 font-medium">
                Đang hiển thị trang <strong className="text-slate-900">{currentPage}</strong> / <strong className="text-slate-900">{totalPages}</strong> (Tổng số <strong className="text-slate-900">{totalJobs}</strong> vị trí tuyển dụng)
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] disabled:opacity-40 disabled:pointer-events-none transition shadow-2xs"
                >
                  <ChevronLeft size={14} />
                  <span>Trang trước</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => handlePageChange(pageNum)}
                      className={`h-8 w-8 rounded-xl text-xs font-bold transition ${
                        pageNum === currentPage
                          ? 'bg-[#0052CC] text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] disabled:opacity-40 disabled:pointer-events-none transition shadow-2xs"
                >
                  <span>Trang sau</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── PERKS & BENEFITS SECTION ─── */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-100" id="perks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0052CC]">
              {t('perks.eyebrow')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {t('perks.title')}
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t('perks.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {perksList.map((perk, i) => {
              const Icon = PERK_ICONS[i % PERK_ICONS.length] || Coins
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FBFF] p-7 transition hover:-translate-y-1 hover:border-[#0052CC]/40 hover:bg-white hover:shadow-xl hover:shadow-[#0052CC]/5"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0052CC]/10 text-[#0052CC]">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {perk.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── RECRUITMENT PROCESS (4 STEPS) ─── */}
      <section className="py-20 md:py-28 bg-[#F0F5FF]/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0052CC]">
              {t('steps.eyebrow')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {t('steps.title')}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t('steps.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {stepsList.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0052CC]/40 hover:shadow-md"
              >
                <div className="text-4xl font-black text-[#0052CC]/20 mb-3">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form CTA */}
      <ContactForm />

      <Footer />

      {/* Quick View Modal (When user clicks "Xem chi tiết" button on mobile / card) */}
      <JobQuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        job={quickViewJob}
        onApplyClick={handleOpenApplyModal}
      />

      {/* Application Popup Modal */}
      <JobApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJobForModal}
      />
    </main>
  )
}
