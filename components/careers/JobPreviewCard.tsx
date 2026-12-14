"use client"

import { getWorkplaceBadgeColor } from './JobCard'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Briefcase, Clock, ArrowUpRight, Users } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { JobContentRenderer } from '@/lib/job-parser'

export interface JobPreviewCardProps {
  job: any | null
  onApplyClick: (job: any) => void
}

export default function JobPreviewCard({
  job,
  onApplyClick,
}: JobPreviewCardProps) {
  const t = useTranslations('careers.preview')
  const tCard = useTranslations('careers.card')

  if (!job) {
    return (
      <div className="h-full min-h-[480px] rounded-3xl border border-dashed border-slate-200 bg-white/80 p-8 flex flex-col items-center justify-center text-center shadow-xs">
        <div className="h-16 w-16 rounded-2xl bg-[#0052CC]/5 text-[#0052CC] flex items-center justify-center mb-3">
          <Briefcase size={28} />
        </div>
        <h4 className="text-base font-bold text-slate-800 mb-1">
          {t('hoverTip')}
        </h4>
        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
          {t('selectPrompt')}
        </p>
      </div>
    )
  }

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : t('continuous')

  // Parse skills array if it is a comma-separated string or array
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
      key={job.id || job._id || job.slug}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xl shadow-slate-900/5 max-h-[calc(100vh-6.5rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200"
    >
      <div>
        {/* Top Header: Logo + Title + Company + Salary */}
        <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-[#F0F5FF]/80 p-2 shadow-xs">
            <Image
              src="/logo/logo icon-03.png"
              width={36}
              height={36}
              alt="Infinilab"
              className="h-9 w-9 object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <Link href={`/careers/${job.slug}`}>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 hover:text-[#0052CC] transition leading-snug">
                {job.title}
              </h3>
            </Link>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {t('companyName')}
            </p>
            <div className="mt-2 text-base sm:text-lg font-black text-[#0052CC]">
              {displaySalary}
            </div>
          </div>
        </div>

        {/* Meta badges pills row */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {job.status === 'closed' ? (
            <span className="inline-flex items-center rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 border border-rose-200/60">
              {t('closed')}
            </span>
          ) : job.status === 'draft' ? (
            <span className="inline-flex items-center rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-200/60">
              {t('draft')}
            </span>
          ) : (
            <span className="inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/60">
              {tCard('hiring')}
            </span>
          )}

          {job.featured && (
            <span className="inline-flex items-center rounded-lg bg-[#0052CC] px-2.5 py-1 text-xs font-bold text-white shadow-xs">
              {tCard('hot')}
            </span>
          )}

          {job.workplace && (
            <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium border ${getWorkplaceBadgeColor(job.workplace)}`}>
              <Briefcase size={13} className="shrink-0 opacity-70" />
              {job.workplace}
            </span>
          )}

          {job.level && (
            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200/60">
              {job.level}
            </span>
          )}

          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            <MapPin size={13} className="text-slate-400 shrink-0" />
            {job.location}
          </span>

          {job.vacancies && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
              <Users size={13} className="text-slate-400 shrink-0" />
              {job.vacancies} {t('vacanciesCount')}
            </span>
          )}

          {formattedDeadline && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
              <Clock size={13} className="text-slate-400 shrink-0" />
              {formattedDeadline}
            </span>
          )}
        </div>

        {/* Job Description */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-4 w-1 rounded-full bg-[#0052CC]" />
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {t('jobDescription')}
            </h4>
          </div>
          <JobContentRenderer text={job.description} />
        </div>

        {/* Job Requirements */}
        {job.requirements && (
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-4 w-1 rounded-full bg-emerald-500" />
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t('jobRequirements')}
              </h4>
            </div>
            <JobContentRenderer text={job.requirements} />
          </div>
        )}

        {/* Job Benefits (Welfare) */}
        {job.benefits && (
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-4 w-1 rounded-full bg-amber-500" />
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t('jobBenefits')}
              </h4>
            </div>
            <JobContentRenderer text={job.benefits} />
          </div>
        )}

        {/* Skills Chips */}
        {skillsList.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              {t('skillsRequired')}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {skillsList.map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="rounded-md bg-[#F0F5FF] px-2 py-0.5 text-[11px] font-medium text-[#0052CC] border border-[#0052CC]/15"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action CTA Buttons */}
      <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 sticky bottom-0 bg-white">
        <button
          type="button"
          onClick={() => onApplyClick(job)}
          className="w-full rounded-xl border-2 border-[#0052CC] bg-white py-2.5 text-xs sm:text-sm font-bold text-[#0052CC] transition hover:bg-[#0052CC]/5 active:scale-95 text-center shadow-xs"
        >
          {t('quickApply')}
        </button>

        <Link
          href={`/careers/${job.slug}`}
          className="w-full rounded-xl bg-[#0052CC] py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-[#0041A1] active:scale-95 text-center shadow-sm shadow-[#0052CC]/20 flex items-center justify-center gap-1"
        >
          <span>{t('quickView')}</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.div>
  )
}
