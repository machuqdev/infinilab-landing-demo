"use client"

import { getWorkplaceBadgeColor } from './JobCard'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Bookmark, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useAuth } from '@/context/AuthContext'
import { isJobSaved, toggleSaveJob } from '@/lib/candidate-storage'
import { JobContentRenderer } from '@/lib/job-parser'

export interface JobHoverPopoverProps {
  job: any | null
  onApplyClick?: (job: any) => void
}

export default function JobHoverPopover({
  job,
  onApplyClick,
}: JobHoverPopoverProps) {
  const t = useTranslations('careers.preview')
  const tCard = useTranslations('careers.card')
  const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(false)

  const checkIfSaved = () => {
    setIsSaved(isJobSaved(user, job?.id || job?._id))
  }

  useEffect(() => {
    checkIfSaved()
    const handleSync = () => checkIfSaved()
    window.addEventListener('infinilab_saved_jobs_updated', handleSync)
    return () => window.removeEventListener('infinilab_saved_jobs_updated', handleSync)
  }, [job, user])

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!job) return
    const nextSaved = toggleSaveJob(user, job)
    setIsSaved(nextSaved)
  }

  if (!job) return null

  const skillsList: string[] = Array.isArray(job.skills)
    ? job.skills
    : typeof job.skills === 'string' && job.skills.trim()
    ? job.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
    : []

  const displaySalary =
    job.salary?.display ||
    job.salaryDisplay ||
    (job.salaryMin && job.salaryMax
      ? `${Number(job.salaryMin) / 1000000} - ${Number(job.salaryMax) / 1000000} triệu VND`
      : tCard('negotiable'))

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,35,90,0.25)] ring-1 ring-slate-900/10 pointer-events-auto w-[460px] sm:w-[500px] max-w-[92vw] flex flex-col max-h-[500px]"
    >
      {/* ─── 1. Header (Pinned at Top, soft blue gradient) ─── */}
      <div className="bg-gradient-to-b from-[#F0F5FF]/90 to-white px-5 sm:px-6 pt-4 pb-3.5 border-b border-slate-100 shrink-0">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white p-2 shadow-xs">
            <Image
              src="/logo/logo icon-03.png"
              width={32}
              height={32}
              alt="Infinilab"
              className="h-8 w-8 object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <Link href={`/careers/${job.slug}`}>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 hover:text-[#0052CC] transition leading-snug line-clamp-2">
                  {job.title}
                </h4>
              </Link>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-extrabold text-[#0052CC] mr-1">
                {displaySalary}
              </span>

              {job.featured && (
                <span className="inline-flex items-center rounded-md bg-[#0052CC] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                  {tCard('hot')}
                </span>
              )}

              {job.status === 'closed' ? (
                <span className="inline-flex items-center rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 border border-rose-200/60">
                  {t('closed')}
                </span>
              ) : job.status === 'draft' ? (
                <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 border border-amber-200/60">
                  {t('draft')}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200/60">
                  {tCard('hiring')}
                </span>
              )}

              {job.workplace && (
                <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium border ${getWorkplaceBadgeColor(job.workplace)}`}>
                  {job.workplace}
                </span>
              )}

              {job.level && (
                <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200/60">
                  {job.level}
                </span>
              )}
            </div>

            <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-500 truncate">
              <MapPin size={12} className="text-slate-400 shrink-0" />
              <span className="truncate">{t('companyName')} • {job.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 2. Scrollable Middle Body (Clean sections without ### artifacts) ─── */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5 text-slate-700 text-xs sm:text-sm custom-scrollbar">
        {/* Section: Description */}
        <div>
          <h5 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide mb-2">
            {t('jobDescription')}
          </h5>
          <JobContentRenderer text={job.description} />
        </div>

        {/* Section: Requirement */}
        {job.requirements && (
          <div>
            <h5 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide mb-2">
              {t('jobRequirements')}
            </h5>
            <JobContentRenderer text={job.requirements} />
          </div>
        )}

        {/* Section: Welfare / Benefits */}
        {job.benefits && (
          <div>
            <h5 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide mb-2">
              {t('jobBenefits')}
            </h5>
            <JobContentRenderer text={job.benefits} />
          </div>
        )}

        {/* Skills Tag Pills */}
        {skillsList.length > 0 && (
          <div>
            <h5 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide mb-2">
              {t('skillsRequired')}
            </h5>
            <div className="flex flex-wrap gap-1.5 pl-1">
              {skillsList.map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ─── 3. Action Footer ─── */}
      <div className="bg-slate-50/80 px-5 sm:px-6 py-3 border-t border-slate-100 flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={handleToggleSave}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer ${
            isSaved
              ? 'bg-[#F3F4F6] border border-slate-200 text-[#F5B000] hover:bg-slate-100 shadow-sm'
              : 'bg-[#FEF7EC] border border-[#FDE68A]/70 text-[#E67E22] hover:bg-[#FDEED3] shadow-sm'
          }`}
          title={isSaved ? 'Bỏ lưu tin tuyển dụng' : 'Lưu tin tuyển dụng'}
          aria-label={isSaved ? 'Bỏ lưu tin tuyển dụng' : 'Lưu tin tuyển dụng'}
        >
          <Bookmark
            size={18}
            className={isSaved ? 'fill-[#F5B000] text-[#F5B000] stroke-[2]' : 'text-[#E67E22] stroke-[2.2]'}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            if (onApplyClick) onApplyClick(job)
          }}
          className="flex-1 rounded-xl border-2 border-[#0052CC] bg-white py-2 px-4 text-xs sm:text-sm font-bold text-[#0052CC] transition hover:bg-[#0052CC]/5 active:scale-95 text-center shadow-xs"
        >
          {t('quickApply')}
        </button>

        <Link
          href={`/careers/${job.slug}`}
          className="flex-1 rounded-xl bg-[#0052CC] py-2 px-4 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#0052CC]/20 transition hover:bg-[#0041A1] active:scale-95 text-center inline-flex items-center justify-center gap-1"
        >
          <span>{t('quickView')}</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </motion.div>
  )
}
