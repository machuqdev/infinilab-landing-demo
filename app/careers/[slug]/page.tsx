"use client"

import { getWorkplaceBadgeColor } from '@/components/careers/JobCard'
import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin,
  Globe,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  Calendar,
  Users,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Copy,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Bookmark
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JobApplicationModal from '@/components/careers/JobApplicationModal'
import { useAuth } from '@/context/AuthContext'
import { isJobSaved, toggleSaveJob } from '@/lib/candidate-storage'
import { JobContentRenderer } from '@/lib/job-parser'

export default function JobDetailPage() {
  const t = useTranslations('careers.detail')
  const params = useParams()
  const slug = params?.slug as string

  const [job, setJob] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function fetchJob() {
      if (!slug) return
      try {
        setIsLoading(true)
        const res = await fetch(`/api/jobs/${slug}`)
        if (res.ok) {
          const data = await res.json()
          const foundJob = data.data || data
          setJob(foundJob)
          if (foundJob?.id) {
            fetch(`/api/jobs/${foundJob.id}/views`, { method: 'POST' }).catch(() => {})
          }
        } else {
          // Fallback fetch all and find by slug or id
          const allRes = await fetch('/api/jobs')
          if (allRes.ok) {
            const allData = await allRes.json()
            const list = Array.isArray(allData) ? allData : (allData.data || allData.jobs || [])
            const found = list.find((j: any) => j.slug === slug || String(j.id || j._id) === slug)
            if (found) setJob(found)
          }
        }
      } catch (err) {
        console.error('Error fetching job details:', err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchJob()
  }, [slug])

  const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(false)

  const checkIfSaved = () => {
    if (!job) return
    setIsSaved(isJobSaved(user, job.id || job._id))
  }

  useEffect(() => {
    checkIfSaved()
    const handleSync = () => checkIfSaved()
    window.addEventListener('infinilab_saved_jobs_updated', handleSync)
    return () => window.removeEventListener('infinilab_saved_jobs_updated', handleSync)
  }, [job, user])

  const handleToggleSave = () => {
    if (!job) return
    const nextSaved = toggleSaveJob(user, job)
    setIsSaved(nextSaved)
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
        <Header />
        <div className="py-24 text-center">
          <Loader2 size={40} className="animate-spin text-[#0052CC] mx-auto mb-4" />
          <p className="text-base text-slate-500 font-medium">{t('loading', { defaultMessage: 'Đang tải thông tin vị trí tuyển dụng...' })}</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!job) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
        <Header />
        <div className="py-24 max-w-xl mx-auto px-4 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertCircle size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{t('notFoundTitle', { defaultMessage: 'Vị trí không tồn tại hoặc đã đóng' })}</h1>
          <p className="text-sm text-slate-500 mb-6">
            {t('notFoundDesc', { defaultMessage: 'Rất tiếc, cơ hội nghề nghiệp này có thể đã hết hạn nhận hồ sơ hoặc đường dẫn không chính xác.' })}
          </p>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0041A1]"
          >
            <ArrowLeft size={16} />
            <span>{t('backToList', { defaultMessage: 'Quay lại danh sách việc làm' })}</span>
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : t('continuous', { defaultMessage: 'Tuyển liên tục' })

  const formattedCreated = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : t('justPosted', { defaultMessage: 'Mới đăng' })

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
      : t('negotiable', { defaultMessage: 'Thỏa thuận theo năng lực' }))

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header />

      {/* ─── Breadcrumb Navigation ─── */}
      <div className="py-2.5 sm:py-3 bg-gradient-to-b from-[#EBF2FC]/60 to-[#F8FAFC] border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex items-center gap-1.5 text-xs text-slate-500">
              <Link href="/" className="hover:text-[#0052CC] transition">Infinilab</Link>
              <ChevronRight size={13} className="text-slate-400" />
              <Link href="/careers" className="hover:text-[#0052CC] transition">{t('careers', { defaultMessage: 'Tuyển dụng' })}</Link>
              <ChevronRight size={13} className="text-slate-400" />
              <span className="text-slate-800 font-semibold truncate max-w-[200px] sm:max-w-md">{job.title}</span>
            </nav>

            <Link
              href="/careers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0052CC] transition"
            >
              <ArrowLeft size={13} />
              <span>{t('backToList', { defaultMessage: 'Quay lại danh sách việc làm' })}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ─── LEFT COLUMN: Single unified card ─── */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs">
              {/* ─── TOP SECTION: Logo + Title + Badges + Metadata ─── */}
              <div className="flex items-start gap-4 sm:gap-6 pb-6">
                <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-[#F0F5FF]/80 p-2.5 shadow-xs">
                  <Image
                    src="/logo/logo icon-03.png"
                    width={56}
                    height={56}
                    alt="Infinilab"
                    className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0052CC] tracking-tight leading-snug">
                      {job.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {job.featured && (
                        <span className="inline-flex items-center rounded-md bg-[#0052CC] px-2.5 py-0.5 text-xs font-bold text-white shadow-xs">
                          {t('hotBadge', { defaultMessage: 'Vị trí Hot' })}
                        </span>
                      )}

                      {job.status === 'closed' ? (
                        <span className="inline-flex items-center rounded-md bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 border border-rose-200/70">
                          {t('closedBadge', { defaultMessage: 'Đã đóng' })}
                        </span>
                      ) : job.status === 'draft' ? (
                        <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200/70">
                          {t('draftBadge', { defaultMessage: 'Bản nháp' })}
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200/70">
                          {t('hiringBadge', { defaultMessage: 'Đang tuyển' })}
                        </span>
                      )}

                      {job.workplace && (
                        <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium border ${getWorkplaceBadgeColor(job.workplace)}`}>
                          {job.workplace}
                        </span>
                      )}

                      {job.level && (
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 border border-slate-200/60">
                          {job.level}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                    {t('companyLabel', { defaultMessage: 'Công ty:' })}{' '}
                    <span className="font-bold text-slate-900">Infinilab Global</span>
                  </p>
                </div>
              </div>

              {/* ─── METADATA GRID ─── */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 pt-2 pb-6 text-xs sm:text-sm">
                <div>
                  <span className="block text-slate-400 font-medium text-xs">{t('vacancies', { defaultMessage: 'Number of vacancies' })}</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{job.vacancies || 1}</span>
                </div>

                <div>
                  <span className="block text-slate-400 font-medium text-xs">{t('deadline', { defaultMessage: 'Deadline' })}</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{formattedDeadline}</span>
                </div>

                <div>
                  <span className="block text-slate-400 font-medium text-xs">{t('created', { defaultMessage: 'Created' })}</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{formattedCreated}</span>
                </div>

                <div>
                  <span className="block text-slate-400 font-medium text-xs">{t('salaryRange', { defaultMessage: 'Salary range' })}</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{displaySalary}</span>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-slate-400 font-medium text-xs">{t('workplace', { defaultMessage: 'Workplace' })}</span>
                  <span className="font-bold text-slate-800 mt-0.5 block leading-relaxed">{job.location}</span>
                </div>
              </div>

              <hr className="border-slate-200/80 my-2" />

              {/* ─── 1. Description ─── */}
              <div className="pt-6 pb-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#0052CC] mb-4 tracking-tight">
                  {t('description', { defaultMessage: 'Description' })}
                </h2>
                <JobContentRenderer text={job.description} />
              </div>

              <hr className="border-slate-200/80 my-6" />

              {/* ─── 2. Requirement ─── */}
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0052CC] mb-4 tracking-tight">
                  {t('requirement', { defaultMessage: 'Requirement' })}
                </h2>
                <JobContentRenderer text={job.requirements} />
              </div>

              {/* ─── 3. Welfare ─── */}
              {job.benefits && (
                <>
                  <hr className="border-slate-200/80 my-6" />
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#0052CC] mb-4 tracking-tight">
                      {t('welfare', { defaultMessage: 'Welfare' })}
                    </h2>
                    <JobContentRenderer text={job.benefits} />
                  </div>
                </>
              )}

              {/* ─── 4. Skills Tags ─── */}
              {skillsList.length > 0 && (
                <>
                  <hr className="border-slate-200/80 my-6" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      {t('skills', { defaultMessage: 'Skills' })}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skillsList.map((skill: string, idx: number) => (
                        <span
                          key={idx}
                          className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Company information + Quick Apply ─── */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0052CC] to-[#2684FF]" />

              <div className="p-6">
                <h3 className="text-base font-extrabold text-slate-900 mb-4">
                  {t('companyInfo', { defaultMessage: 'Company information' })}
                </h3>

                <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-[#F0F5FF]/80 p-2 shadow-xs">
                    <Image
                      src="/logo/logo icon-03.png"
                      width={40}
                      height={40}
                      alt="Infinilab"
                      className="h-9 w-9 object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      Infinilab Global
                    </h4>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0052CC] border border-blue-200/60">
                      <ShieldCheck size={12} />
                      {t('verifiedEmployer', { defaultMessage: 'Verified Employer' })}
                    </span>
                  </div>
                </div>

                <div className="py-5 space-y-4 text-xs sm:text-sm text-slate-600 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <Users size={18} className="text-[#0052CC] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-slate-800">{t('companySize', { defaultMessage: 'Company size' })}</span>
                      <span className="text-slate-600 text-xs">{t('companySizeVal', { defaultMessage: '50 - 100 members' })}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#0052CC] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-slate-800">{t('location', { defaultMessage: 'Location' })}</span>
                      <span className="text-slate-600 text-xs leading-relaxed">
                        140 Hoàng Sâm, Nghĩa Đô, Cầu Giấy, Hà Nội
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe size={18} className="text-[#0052CC] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-slate-800">{t('industry', { defaultMessage: 'Industry' })}</span>
                      <span className="text-slate-600 text-xs">
                        {t('industryVal', { defaultMessage: 'AI Solutions, Blockchain & Enterprise Tech' })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/company/about"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0052CC] py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#0052CC]/20 hover:bg-[#0041A1] transition active:scale-95"
                  >
                    <span>{t('viewCompany', { defaultMessage: 'VIEW COMPANY' })}</span>
                    <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick Apply Card */}
            <div className="sticky top-20 rounded-3xl border border-[#0052CC]/20 bg-gradient-to-br from-[#0052CC]/5 via-white to-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {t('readyToApply', { defaultMessage: 'Sẵn sàng đón nhận cơ hội mới?' })}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                {t('applyDesc', { defaultMessage: 'Nộp hồ sơ ngay hôm nay để trở thành một phần trong đội ngũ kỹ sư và chuyên gia công nghệ tại Infinilab.' })}
              </p>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052CC] py-3 text-sm font-bold text-white shadow-md shadow-[#0052CC]/20 transition hover:bg-[#0041A1] active:scale-95 mb-3"
              >
                <span>{t('applyNow', { defaultMessage: 'Nộp CV ứng tuyển ngay' })}</span>
                <CheckCircle2 size={16} />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleSave}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition shadow-sm ${
                    isSaved
                      ? 'border-slate-200 bg-[#F3F4F6] text-[#F5B000]'
                      : 'border-[#FDE68A]/70 bg-[#FEF7EC] text-[#E67E22] hover:bg-[#FDEED3]'
                  }`}
                >
                  <Bookmark
                    size={15}
                    className={isSaved ? 'fill-[#F5B000] text-[#F5B000] stroke-[2]' : 'text-[#E67E22] stroke-[2.2]'}
                  />
                  <span>{isSaved ? t('savedJob', { defaultMessage: 'Đã lưu việc làm' }) : t('saveJob', { defaultMessage: 'Lưu việc làm' })}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] transition"
                >
                  <Copy size={14} />
                  <span>{copied ? t('copied', { defaultMessage: 'Đã sao chép!' }) : t('shareJob', { defaultMessage: 'Chia sẻ tin' })}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <JobApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={job}
      />
    </main>
  )
}
