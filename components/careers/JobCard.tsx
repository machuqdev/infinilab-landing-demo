"use client"

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { MapPin, DollarSign, Clock, ArrowUpRight, Bookmark } from 'lucide-react'
import { useTranslations } from 'next-intl'
import JobHoverPopover from './JobHoverPopover'
import { useAuth } from '@/context/AuthContext'
import { isJobSaved, toggleSaveJob } from '@/lib/candidate-storage'

export interface JobCardProps {
  job: {
    _id?: string | number
    id?: string | number
    title: string
    slug: string
    department: string
    jobType: string
    workplace: string
    location: string
    level: string
    status?: string
    salary?: {
      isNegotiable?: boolean
      display?: string
    }
    deadline?: string | Date | null
    description?: string
    requirements?: string
    responsibilities?: string[]
    skills?: string[]
    featured?: boolean
  }
  isSelected?: boolean
  showHoverPopover?: boolean
  columnIndex?: number
  isRightColumn?: boolean
  onMouseEnter?: (e?: React.MouseEvent<HTMLDivElement>) => void
  onMouseLeave?: () => void
  onApplyClick?: (job: any) => void
  onQuickViewClick?: (job: any) => void
}

export const getWorkplaceBadgeColor = (wp?: string) => {
  if (!wp) return 'bg-slate-50 text-slate-700 border-slate-200'
  const lower = wp.toLowerCase()
  if (lower.includes('remote') || lower.includes('từ xa')) {
    return 'bg-purple-50 text-purple-700 border-purple-200/60'
  }
  if (lower.includes('hybrid') || lower.includes('linh hoạt')) {
    return 'bg-blue-50 text-[#0052CC] border-blue-200/60'
  }
  if (lower.includes('onsite') || lower.includes('văn phòng')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
  }
  return 'bg-indigo-50 text-indigo-700 border-indigo-200/60'
}

export default function JobCard({
  job,
  isSelected = false,
  showHoverPopover = false,
  columnIndex,
  isRightColumn,
  onMouseEnter,
  onMouseLeave,
  onApplyClick,
  onQuickViewClick,
}: JobCardProps) {
  const router = useRouter()
  const t = useTranslations('careers.card')
  const [isHovered, setIsHovered] = useState(false)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Compute if popover should flip to the left to avoid viewport overflow
  const shouldFlipLeft = isRightColumn ?? (columnIndex !== undefined && columnIndex % 3 === 2)


  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : null

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(true)
    }, 350)
    if (onMouseEnter) onMouseEnter(e)
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 120)
    if (onMouseLeave) onMouseLeave()
  }

    const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(false)

  const checkIfSaved = () => {
    setIsSaved(isJobSaved(user, job.id || job._id))
  }

  useEffect(() => {
    checkIfSaved()
    const handleSync = () => checkIfSaved()
    window.addEventListener('infinilab_saved_jobs_updated', handleSync)
    return () => window.removeEventListener('infinilab_saved_jobs_updated', handleSync)
  }, [job, user])

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    const nextSaved = toggleSaveJob(user, job)
    setIsSaved(nextSaved)
  }

  const handleCardClick = () => {
    if (job.slug) {
      router.push(`/careers/${job.slug}`)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.3 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 sm:p-5.5 transition-all duration-300 ease-out cursor-pointer overflow-visible ${
        isHovered ? 'z-40' : 'z-10'
      } ${
        isSelected
          ? 'border-[#0052CC] ring-2 ring-[#0052CC]/25 shadow-xl shadow-[#0052CC]/15 bg-gradient-to-b from-[#F0F5FF]/50 via-white to-white -translate-y-1'
          : job.featured
          ? 'border-blue-200/90 hover:border-[#0052CC] shadow-[0_4px_20px_-4px_rgba(0,82,204,0.12),0_2px_8px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_40px_-8px_rgba(0,82,204,0.22),0_8px_18px_-4px_rgba(15,23,42,0.08)] hover:-translate-y-1.5 bg-white'
          : 'border-slate-200/90 hover:border-[#0052CC]/70 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.08),0_2px_8px_-2px_rgba(15,23,42,0.04)] hover:shadow-[0_22px_40px_-8px_rgba(0,82,204,0.15),0_8px_18px_-4px_rgba(15,23,42,0.07)] hover:-translate-y-1.5 bg-white'
      }`}
    >
      <div>
        {/* ─── Top Row: Logo positioned high & flush with tags, with clear distance ─── */}
        <div className="flex items-start justify-between gap-2 sm:gap-2.5 mb-3.5 -mt-0.5">
          {/* Logo container: distinct spacing from the badges on the right */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-[#F0F5FF] to-white p-1 shadow-xs transition-transform duration-200 group-hover:scale-110 mr-1 sm:mr-2">
            <Image
              src="/logo/logo icon-03.png"
              width={26}
              height={26}
              alt="Infinilab"
              className="h-6 w-6 object-contain"
            />
          </div>

          {/* Badges on the top-right: Compact & non-wrapping across 3 columns */}
          <div className="flex items-center justify-end gap-1 sm:gap-1.5 ml-auto flex-nowrap shrink-0 overflow-visible">
            {/* 1. Hot Tag */}
            {job.featured && (
              <span className="inline-flex items-center rounded-md bg-[#0052CC] px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[10.5px] font-bold text-white shadow-xs whitespace-nowrap shrink-0">
                {t('hot')}
              </span>
            )}

            {/* 2. Hiring Status Tag */}
            {job.status === 'closed' ? (
              <span className="inline-flex items-center rounded-lg bg-rose-50 px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-bold text-rose-700 border border-rose-200/70 whitespace-nowrap shrink-0">
                Đã đóng
              </span>
            ) : job.status === 'draft' ? (
              <span className="inline-flex items-center rounded-lg bg-amber-50 px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-bold text-amber-700 border border-amber-200/70 whitespace-nowrap shrink-0">
                Bản nháp
              </span>
            ) : (
              <span className="inline-flex items-center rounded-lg bg-emerald-50 px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-bold text-emerald-700 border border-emerald-200/70 shadow-2xs whitespace-nowrap shrink-0">
                {t('hiring')}
              </span>
            )}

            {/* 3. Workplace Tag */}
            {job.workplace && (
              <span className={`inline-flex items-center rounded-lg px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-semibold border shadow-2xs whitespace-nowrap shrink-0 ${getWorkplaceBadgeColor(job.workplace)}`}>
                {job.workplace}
              </span>
            )}

            {/* 4. Level Tag (Senior, Junior, Lead...) */}
            {job.level && (
              <span className="inline-flex items-center rounded-lg bg-slate-100/90 px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-semibold text-slate-700 border border-slate-200/60 shadow-2xs whitespace-nowrap shrink-0">
                {job.level}
              </span>
            )}
          </div>
        </div>

        {/* Job Title & Company */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-[17px] font-extrabold text-slate-900 transition-colors group-hover:text-[#0052CC] line-clamp-1 leading-snug">
            {job.title}
          </h3>

          <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="font-bold text-slate-800">Infinilab</span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 truncate text-slate-500">
              <MapPin size={12} className="text-[#0052CC] shrink-0" />
              {job.location}
            </span>
          </div>

          {/* Salary pill - High contrast & prominent */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EBF3FF] to-[#F2F7FF] border border-[#BFDBFE]/80 px-3 py-1.5 text-xs sm:text-sm font-black text-[#0052CC] shadow-xs">
              <DollarSign size={14} className="text-[#0052CC] shrink-0" />
              <span>{job.salary?.display || t('negotiable')}</span>
            </div>

            {formattedDeadline && (
              <div className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200/60 px-2 py-1 rounded-lg">
                <Clock size={12} className="text-slate-400" />
                <span>{formattedDeadline}</span>
              </div>
            )}
          </div>

          {/* Skills Tags */}
          {job.skills && job.skills.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {job.skills.slice(0, 3).map((skill, idx) => (
                <span
                  key={idx}
                  className="rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 border border-slate-200/70"
                >
                  {skill}
                </span>
              ))}
              {job.skills.length > 3 && (
                <span className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500 border border-slate-200/70">
                  +{job.skills.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 transition-colors group-hover:text-[#0052CC]">
          <span>{t('viewDetails')}</span>
          <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSave}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
              isSaved
                ? 'bg-[#F3F4F6] border border-slate-200 text-[#F5B000] hover:bg-slate-100 shadow-sm'
                : 'bg-[#FEF7EC] border border-[#FDE68A]/70 text-[#E67E22] hover:bg-[#FDEED3] shadow-sm'
            }`}
            title={isSaved ? 'Bỏ lưu việc làm' : 'Lưu việc làm'}
            aria-label={isSaved ? 'Bỏ lưu việc làm' : 'Lưu việc làm'}
          >
            <Bookmark
              size={16}
              className={isSaved ? 'fill-[#F5B000] text-[#F5B000] stroke-[2]' : 'text-[#E67E22] stroke-[2.2]'}
            />
          </button>

          {onApplyClick ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onApplyClick(job)
              }}
              className="rounded-xl bg-gradient-to-r from-[#0052CC] to-[#0041A1] hover:from-[#0041A1] hover:to-[#003180] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#0052CC]/25 hover:shadow-lg hover:shadow-[#0052CC]/35 active:scale-95 transition-all cursor-pointer"
            >
              {t('applyNow')}
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleCardClick()
              }}
              className="rounded-xl bg-gradient-to-r from-[#0052CC] to-[#0041A1] hover:from-[#0041A1] hover:to-[#003180] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#0052CC]/25 hover:shadow-lg hover:shadow-[#0052CC]/35 active:scale-95 transition-all cursor-pointer"
            >
              {t('applyNow')}
            </button>
          )}
        </div>
      </div>

      {/* ─── TopCV Hover Popover (Attached right beside this card) ─── */}
      {showHoverPopover && isHovered && (
        <div
          className={`absolute -top-4 sm:-top-6 z-50 hidden md:block transition-opacity duration-150 ${
            shouldFlipLeft
              ? 'right-[calc(100%+14px)]'
              : 'left-[calc(100%+14px)]'
          }`}
          onMouseEnter={() => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
            setIsHovered(true)
          }}
          onMouseLeave={() => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
            hoverTimeoutRef.current = setTimeout(() => {
              setIsHovered(false)
            }, 120)
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Invisible hover bridge across 14px gap */}
          <div
            className={`absolute top-0 bottom-0 w-6 ${
              shouldFlipLeft ? '-right-6' : '-left-6'
            }`}
          />
          <JobHoverPopover job={job} onApplyClick={onApplyClick} />
        </div>
      )}
    </motion.div>
  )
}
