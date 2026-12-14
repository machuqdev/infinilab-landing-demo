"use client"

import { getWorkplaceBadgeColor } from './JobCard'
import React, { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Briefcase, Clock, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { JobContentRenderer } from '@/lib/job-parser'

interface JobQuickViewModalProps {
  isOpen: boolean
  onClose: () => void
  job: any | null
  onApplyClick: (job: any) => void
  closeOnMouseLeave?: boolean
}

export default function JobQuickViewModal({
  isOpen,
  onClose,
  job,
  onApplyClick,
  closeOnMouseLeave = false,
}: JobQuickViewModalProps) {
  const t = useTranslations('careers.preview')
  const tCard = useTranslations('careers.card')
  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !job || !mounted) return null

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : t('continuous')

  const handleModalMouseLeave = () => {
    if (!closeOnMouseLeave) return
    leaveTimeoutRef.current = setTimeout(() => {
      onClose()
    }, 300)
  }

  const handleModalMouseEnter = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current)
      leaveTimeoutRef.current = null
    }
  }

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        />

        {/* Modal Dialog Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={handleModalMouseEnter}
          onMouseLeave={handleModalMouseLeave}
          className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl z-10 my-8 max-h-[90vh] overflow-y-auto border border-slate-200/80"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
            aria-label="Đóng"
          >
            <X size={20} />
          </button>

          {/* TopCV Header Style (Logo + Title + Company + Salary) */}
          <div className="flex items-start gap-4 pb-5 border-b border-slate-100 pr-10">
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
              <Link href={`/careers/${job.slug}`} onClick={onClose}>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 hover:text-[#0052CC] transition leading-snug">
                  {job.title}
                </h3>
              </Link>
              <p className="text-xs font-semibold text-slate-500 mt-1">
                {t('companyName')}
              </p>
              <div className="mt-2 text-lg sm:text-xl font-black text-[#0052CC]">
                {job.salary?.display || tCard('negotiable')}
              </div>
            </div>
          </div>

          {/* Quick Meta Badges Row */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {job.status === 'closed' ? (
              <span className="inline-flex items-center rounded-lg bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 border border-rose-200/60">
                {t('closed')}
              </span>
            ) : job.status === 'draft' ? (
              <span className="inline-flex items-center rounded-lg bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200/60">
                {t('draft')}
              </span>
            ) : (
              <span className="inline-flex items-center rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/60">
                {tCard('hiring')}
              </span>
            )}

            {job.featured && (
              <span className="inline-flex items-center rounded-lg bg-[#0052CC] px-3 py-1 text-xs font-bold text-white shadow-xs">
                {tCard('hot')}
              </span>
            )}

            {job.workplace && (
              <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium border ${getWorkplaceBadgeColor(job.workplace)}`}>
                <Briefcase size={14} className="shrink-0 opacity-70" />
                {job.workplace}
              </span>
            )}

            {job.level && (
              <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200/60">
                {job.level}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              <MapPin size={14} className="text-slate-400 shrink-0" />
              {job.location}
            </span>

            {formattedDeadline && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                <Clock size={14} className="text-slate-400 shrink-0" />
                {formattedDeadline}
              </span>
            )}
          </div>

          {/* Mô tả công việc */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-4 w-1 rounded-full bg-[#0052CC]" />
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t('jobDescription')}
              </h4>
            </div>
            <JobContentRenderer text={job.description} />
          </div>

          {/* Yêu cầu ứng viên */}
          {job.requirements && (
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-4 w-1 rounded-full bg-emerald-500" />
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {t('jobRequirements')}
                </h4>
              </div>
              <JobContentRenderer text={job.requirements} />
            </div>
          )}

          {/* Quyền lợi & Chế độ */}
          {job.benefits && (
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-4 w-1 rounded-full bg-amber-500" />
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {t('jobBenefits')}
                </h4>
              </div>
              <JobContentRenderer text={job.benefits} />
            </div>
          )}

          {/* Skills Badges */}
          {job.skills && job.skills.length > 0 && (
            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {job.skills.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="rounded-md bg-[#F0F5FF] px-2.5 py-1 text-xs font-semibold text-[#0052CC] border border-[#0052CC]/15"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action CTA Buttons */}
          <div className="mt-8 pt-5 border-t border-slate-100 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                onClose()
                onApplyClick(job)
              }}
              className="w-full rounded-2xl border-2 border-[#0052CC] bg-white py-3 text-sm font-bold text-[#0052CC] transition hover:bg-[#0052CC]/5 active:scale-95 text-center shadow-xs"
            >
              {t('quickApply')}
            </button>

            <Link
              href={`/careers/${job.slug}`}
              onClick={onClose}
              className="w-full rounded-2xl bg-[#0052CC] py-3 text-sm font-bold text-white transition hover:bg-[#0041A1] active:scale-95 text-center shadow-md shadow-[#0052CC]/20 flex items-center justify-center gap-1.5"
            >
              <span>{t('quickView')}</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
