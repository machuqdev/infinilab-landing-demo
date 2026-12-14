"use client"

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User as UserIcon,
  FileText,
  Bookmark,
  Send,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Trash2,
  Download,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Check,
  Star,
  Camera,
  Info,
  X,
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useAuth } from '@/context/AuthContext'
import { getUserAuthHeaders } from '@/lib/auth-headers'
import { useTranslations } from 'next-intl'
import JobApplicationModal from '@/components/careers/JobApplicationModal'
import {
  getCandidateProfile,
  saveCandidateProfile,
  saveCandidateProfileAsync,
  getCandidateCVs,
  saveCandidateCV,
  saveCandidateCVAsync,
  removeCandidateCV,
  removeCandidateCVAsync,
  getSavedJobs,
  toggleSaveJob,
  toggleSaveJobAsync,
  syncCandidateDataFromBackend,
  type CandidateCV,
  type CandidateCVs,
  type CandidateProfile,
} from '@/lib/candidate-storage'

export default function ProfilePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const { user, isAuthenticated, isLoading, refreshUser } = useAuth()
  const t = useTranslations('careers.profile')

  const [activeTab, setActiveTab] = useState<'profile' | 'cv' | 'applied' | 'saved'>('profile')

  // Toast Notification State
  const [toast, setToast] = useState<{ show: boolean; type: 'success' | 'error' | 'info'; message: string }>({
    show: false,
    type: 'success',
    message: '',
  })

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, type, message })
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }))
    }, 3500)
  }

  // Candidate Profile State
  const [profile, setProfile] = useState<CandidateProfile>({
    avatarUrl: '',
    fullName: '',
    email: '',
    phone: '',
    headline: '',
    desiredRole: '',
    expectedSalary: '',
    experienceYears: '3+ năm (Middle)',
    bio: '',
    skills: '',
    location: '',
  })
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false)
  const avatarInputRef = useRef<HTMLInputElement | null>(null)

  // CVs State (Primary & Secondary)
  const [cvs, setCvs] = useState<CandidateCVs>({ primary: null, secondary: null })
  const [uploadingSlot, setUploadingSlot] = useState<'primary' | 'secondary' | null>(null)
  const primaryInputRef = useRef<HTMLInputElement | null>(null)
  const secondaryInputRef = useRef<HTMLInputElement | null>(null)

  // Applied Jobs State
  const [appliedJobs, setAppliedJobs] = useState<any[]>([])
  const [isLoadingApplied, setIsLoadingApplied] = useState(false)

  // Saved Jobs State
  const [savedJobs, setSavedJobs] = useState<any[]>([])
  const [selectedJobToApply, setSelectedJobToApply] = useState<any | null>(null)

  // Authentication guard
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login?redirect=/profile')
    }
  }, [isLoading, isAuthenticated, router])

  // Sync active tab from query param
  useEffect(() => {
    if (tabParam && ['profile', 'cv', 'applied', 'saved'].includes(tabParam)) {
      setActiveTab(tabParam as any)
    }
  }, [tabParam])

  // Load and sync candidate data from PostgreSQL backend on mount / user change
  useEffect(() => {
    if (!user) return

    // 1. Load initial cache
    setProfile(getCandidateProfile(user))
    setCvs(getCandidateCVs(user))
    setSavedJobs(getSavedJobs(user))

    // 2. Fetch fresh data from backend PostgreSQL database
    syncCandidateDataFromBackend(user).then((remoteData) => {
      if (remoteData) {
        if (remoteData.profile) setProfile((prev) => ({ ...prev, ...remoteData.profile }))
        if (remoteData.cvs) setCvs(remoteData.cvs)
        if (remoteData.savedJobs) setSavedJobs(remoteData.savedJobs)
      }
    })

    // Listen to local sync events
    const handleCvsSync = (e: any) => {
      setCvs(e.detail || getCandidateCVs(user))
    }
    const handleSavedJobsSync = () => {
      setSavedJobs(getSavedJobs(user))
    }
    const handleProfileSync = (e: any) => {
      if (e.detail) setProfile(e.detail)
    }

    window.addEventListener('infinilab_cvs_updated', handleCvsSync)
    window.addEventListener('infinilab_saved_jobs_updated', handleSavedJobsSync)
    window.addEventListener('infinilab_profile_updated', handleProfileSync)

    return () => {
      window.removeEventListener('infinilab_cvs_updated', handleCvsSync)
      window.removeEventListener('infinilab_saved_jobs_updated', handleSavedJobsSync)
      window.removeEventListener('infinilab_profile_updated', handleProfileSync)
    }
  }, [user])

  // Load applied jobs when applied tab is active
  useEffect(() => {
    if (activeTab === 'applied' && user?.email) {
      fetchAppliedJobs(user.email)
    }
  }, [activeTab, user?.email])

  const fetchAppliedJobs = async (userEmail: string) => {
    try {
      setIsLoadingApplied(true)
      const res = await fetch(`/api/jobs/applications/all?email=${encodeURIComponent(userEmail)}`)
      if (res.ok) {
        const json = await res.json()
        setAppliedJobs(json.data || json || [])
      }
    } catch (err) {
      console.error('Error fetching applications:', err)
    } finally {
      setIsLoadingApplied(false)
    }
  }

  const handleTabChange = (tab: 'profile' | 'cv' | 'applied' | 'saved') => {
    setActiveTab(tab)
    router.replace(`/profile?tab=${tab}`, { scroll: false })
  }

  // Avatar Upload Handler
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    if (!file.type.startsWith('image/')) {
      showToast('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP).', 'error')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Kích thước ảnh tối đa 5MB.', 'error')
      return
    }

    try {
      setIsUploadingAvatar(true)
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: getUserAuthHeaders(),
        body: formData,
      })

      const data = await res.json()
      const url = data.url || data.data?.url || ''

      if (url) {
        const updated = await saveCandidateProfileAsync(user, { avatarUrl: url })
        setProfile(updated)
        showToast('Đã tải lên và cập nhật ảnh đại diện thành công!')
      } else {
        showToast('Không thể tải ảnh lên máy chủ.', 'error')
      }
    } catch (err) {
      showToast('Lỗi khi tải ảnh đại diện.', 'error')
    } finally {
      setIsUploadingAvatar(false)
    }
  }

  // Profile Save Handler
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    try {
      setIsSavingProfile(true)
      await saveCandidateProfileAsync(user, profile)

      // Sync name with backend /api/auth/me if names differ
      const names = profile.fullName.trim().split(' ')
      const firstName = names[0] || ''
      const lastName = names.slice(1).join(' ') || ''

      try {
        await fetch('/api/auth/me', {
          method: 'PATCH',
          headers: getUserAuthHeaders('application/json'),
          body: JSON.stringify({ firstName, lastName }),
        })
        if (refreshUser) refreshUser()
      } catch (err) {
        console.warn('Backend profile sync note:', err)
      }

      showToast(t('candidate.savedSuccess') || 'Đã lưu thông tin hồ sơ thành công!')
    } finally {
      setIsSavingProfile(false)
    }
  }

  // CV Upload Handler
  const handleUploadCV = async (file: File, slot: 'primary' | 'secondary') => {
    if (!user) return

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Chỉ hỗ trợ tệp định dạng PDF.', 'error')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('Kích thước tệp vượt quá 10MB cho phép.', 'error')
      return
    }

    try {
      setUploadingSlot(slot)
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: getUserAuthHeaders(),
        body: formData,
      })

      const data = await res.json()
      const url = data.url || data.data?.url || ''
      const sizeStr = `${(file.size / 1024 / 1024).toFixed(2)} MB`

      const updated = await saveCandidateCVAsync(
        user,
        {
          url: url || URL.createObjectURL(file),
          fileName: file.name,
          uploadedAt: new Date().toISOString(),
          size: sizeStr,
        },
        slot
      )

      setCvs(updated)
      showToast(
        slot === 'primary'
          ? 'Tải lên CV chính thành công!'
          : 'Tải lên CV phụ thành công!'
      )
    } catch (err: any) {
      showToast('Lỗi tải tệp lên máy chủ. Vui lòng thử lại.', 'error')
    } finally {
      setUploadingSlot(null)
    }
  }

  // CV Remove Handler
  const handleRemoveCV = async (slot: 'primary' | 'secondary') => {
    if (!user) return
    const updated = await removeCandidateCVAsync(user, slot)
    setCvs(updated)
    showToast(slot === 'primary' ? 'Đã xóa CV chính thành công.' : 'Đã xóa CV phụ thành công.')
  }

  // Promote Secondary CV to Primary
  const handlePromoteToPrimary = () => {
    if (!user || !cvs.secondary) return
    const currentPrimary = cvs.primary
    const currentSecondary = cvs.secondary

    saveCandidateCV(user, currentSecondary, 'primary')
    if (currentPrimary) {
      saveCandidateCV(user, currentPrimary, 'secondary')
    } else {
      removeCandidateCV(user, 'secondary')
    }

    const updated = getCandidateCVs(user)
    setCvs(updated)
    showToast('Đã đổi CV phụ thành CV chính!')
  }

  // Remove Saved Job
  const handleRemoveSavedJob = async (job: any) => {
    if (!user) return
    await toggleSaveJobAsync(user, job)
    setSavedJobs(getSavedJobs(user))
    showToast('Đã bỏ lưu việc làm.', 'info')
  }

  if (isLoading || (!isAuthenticated && typeof window !== 'undefined')) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-[#0052CC]" size={36} />
          <p className="text-xs font-semibold text-slate-500">Đang tải thông tin tài khoản...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FBFF] flex flex-col">
      <Header />

      <main className="flex-1 pt-4 sm:pt-6 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Page Hero Header */}
        <div className="mb-3.5 text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-slate-200/80 pb-3.5">
          <div>
            <div className="flex items-center gap-2 mb-1 justify-center sm:justify-start">
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-100/70 px-2.5 py-0.5 text-xs font-bold text-[#0052CC]">
                <ShieldCheck size={12} />
                Ứng viên Infinilab
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t('title') || 'Hồ sơ & Ứng tuyển nghề nghiệp'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
              {t('subtitle') || 'Quản lý thông tin cá nhân, hồ sơ CV ứng tuyển và theo dõi tiến độ tuyển dụng.'}
            </p>
          </div>

          <div className="flex items-center gap-3 justify-center sm:justify-end">
            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-2xl bg-[#0052CC] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#0052CC]/25 hover:bg-[#0041A1] transition active:scale-95"
            >
              <span>Tìm việc làm mới</span>
            </Link>
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-px overflow-x-auto custom-scrollbar">
          <button
            type="button"
            onClick={() => handleTabChange('profile')}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#0052CC] text-[#0052CC]'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            <UserIcon size={16} />
            <span>{t('tabs.profile') || 'Hồ sơ cá nhân'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('cv')}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'cv'
                ? 'border-[#0052CC] text-[#0052CC]'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            <FileText size={16} />
            <span>{t('tabs.cv') || 'Quản lý CV'}</span>
            {(cvs.primary || cvs.secondary) && (
              <span className="ml-1 inline-flex items-center justify-center rounded-full bg-blue-100 text-[#0052CC] px-2 py-0.5 text-[11px] font-bold">
                {(cvs.primary ? 1 : 0) + (cvs.secondary ? 1 : 0)}/2
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('applied')}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'applied'
                ? 'border-[#0052CC] text-[#0052CC]'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            <Send size={16} />
            <span>{t('tabs.applied') || 'Việc đã ứng tuyển'}</span>
            {appliedJobs.length > 0 && (
              <span className="ml-1 inline-flex items-center justify-center rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[11px] font-bold">
                {appliedJobs.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('saved')}
            className={`inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold border-b-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'saved'
                ? 'border-[#0052CC] text-[#0052CC]'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            <Bookmark size={16} className={activeTab === 'saved' ? 'fill-current' : ''} />
            <span>{t('tabs.saved') || 'Việc đã lưu'}</span>
            {savedJobs.length > 0 && (
              <span className="ml-1 inline-flex items-center justify-center rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-[11px] font-bold">
                {savedJobs.length}
              </span>
            )}
          </button>
        </div>

        {/* ─── TAB 1: HỒ SƠ CÁ NHÂN (CHIA TỶ LỆ 3:7 THEO YÊU CẦU) ─── */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* ─── CỘT TRÁI (3/10 ~ 4 COLS): AVATAR & THẺ TÓM TẮT HỒ SƠ ─── */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-18">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col items-center text-center">
                {/* Avatar with Camera Overlay */}
                <div
                  className="relative group cursor-pointer mb-3"
                  onClick={() => avatarInputRef.current?.click()}
                  title="Nhấp để thay đổi ảnh đại diện"
                >
                  <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-slate-100 shadow-md bg-gradient-to-tr from-blue-100 to-indigo-100 flex items-center justify-center transition group-hover:scale-105">
                    {profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt="Avatar"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-black text-[#0052CC]">
                        {profile.fullName ? profile.fullName.charAt(0).toUpperCase() : (user?.firstName ? user.firstName.charAt(0).toUpperCase() : 'U')}
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-slate-900/60 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera size={22} />
                    <span className="text-[11px] font-bold mt-1">Đổi ảnh</span>
                  </div>
                </div>

                {/* Candidate Name & Contact Preview */}
                <h3 className="text-base font-bold text-slate-900">
                  {profile.fullName || (user ? [user.firstName, user.lastName].filter(Boolean).join(' ') : 'Họ và tên')}
                </h3>
                <p className="text-xs font-semibold text-[#0052CC] mt-0.5 max-w-[240px] truncate">
                  {profile.headline || profile.desiredRole || 'Ứng viên công nghệ'}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate max-w-[240px]">
                  {profile.email || user?.email}
                </p>

                {/* Avatar Action Buttons */}
                <div className="mt-3.5 flex items-center gap-2 w-full justify-center">
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    disabled={isUploadingAvatar}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition cursor-pointer"
                  >
                    {isUploadingAvatar ? (
                      <>
                        <Loader2 size={13} className="animate-spin text-[#0052CC]" />
                        <span>Đang tải...</span>
                      </>
                    ) : (
                      <>
                        <Camera size={13} />
                        <span>Tải ảnh đại diện</span>
                      </>
                    )}
                  </button>
                  {profile.avatarUrl && (
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await saveCandidateProfileAsync(user, { avatarUrl: '' })
                        setProfile(updated)
                        showToast('Đã xóa ảnh đại diện.', 'info')
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-white border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <Trash2 size={12} />
                      <span>Xóa ảnh</span>
                    </button>
                  )}
                </div>

                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />

                {/* Quick Info Box */}
                <div className="w-full border-t border-slate-100 mt-4 pt-4 text-left space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Vị trí mong muốn:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[140px]">{profile.desiredRole || 'Chưa cập nhật'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Kinh nghiệm:</span>
                    <span className="font-semibold text-slate-800">{profile.experienceYears || '3+ năm'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Khu vực:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[140px]">{profile.location || 'Việt Nam'}</span>
                  </div>
                </div>


              </div>
            </div>

            {/* ─── CỘT PHẢI (7/10 ~ 8 COLS): FORM ĐIỀN THÔNG TIN CHI TIẾT ─── */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {t('candidate.title') || 'Thông tin hồ sơ ứng viên'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Cập nhật thông tin chi tiết để nhà tuyển dụng Infinilab dễ dàng tiếp cận và kết nối.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.fullName') || 'Họ và tên'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={profile.fullName}
                        onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.email') || 'Email liên hệ'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.phone') || 'Số điện thoại'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.headline') || 'Chức danh nghề nghiệp'}
                      </label>
                      <input
                        type="text"
                        value={profile.headline}
                        onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.desiredRole') || 'Vị trí mong muốn'}
                      </label>
                      <input
                        type="text"
                        value={profile.desiredRole}
                        onChange={(e) => setProfile({ ...profile, desiredRole: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.expectedSalary') || 'Mức lương mong muốn'}
                      </label>
                      <input
                        type="text"
                        value={profile.expectedSalary}
                        onChange={(e) => setProfile({ ...profile, expectedSalary: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.experienceYears') || 'Kinh nghiệm làm việc'}
                      </label>
                      <select
                        value={profile.experienceYears}
                        onChange={(e) => setProfile({ ...profile, experienceYears: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      >
                        <option value="Dưới 1 năm (Fresher / Intern)">Dưới 1 năm (Fresher / Intern)</option>
                        <option value="1 - 2 năm (Junior)">1 - 2 năm (Junior)</option>
                        <option value="3+ năm (Middle)">3+ năm (Middle)</option>
                        <option value="5+ năm (Senior)">5+ năm (Senior)</option>
                        <option value="8+ năm (Lead / Principal / Architect)">8+ năm (Lead / Principal / Architect)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t('candidate.location') || 'Địa điểm / Nơi sinh sống'}
                      </label>
                      <input
                        type="text"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      {t('candidate.skills') || 'Kỹ năng chuyên môn nổi bật'}
                    </label>
                    <input
                      type="text"
                      value={profile.skills}
                      onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      {t('candidate.bio') || 'Giới thiệu bản thân / Mục tiêu nghề nghiệp'}
                    </label>
                    <textarea
                      rows={4}
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3.5 py-2 text-sm text-slate-900 transition focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0052CC]/10"
                    />
                  </div>

                  <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#0052CC] px-7 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0052CC]/25 hover:bg-[#0041A1] transition active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      {isSavingProfile ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Đang lưu thông tin...</span>
                        </>
                      ) : (
                        <>
                          <Check size={16} />
                          <span>{t('candidate.save') || 'Lưu thông tin hồ sơ'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 2: QUẢN LÝ CV (TỐI ĐA 2 CV: CHÍNH & PHỤ) ─── */}
        {activeTab === 'cv' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
              <div className="border-b border-slate-100 pb-5 mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                  {t('cvManager.title') || 'Quản lý hồ sơ CV ứng tuyển'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t('cvManager.subtitle') || 'Hệ thống hỗ trợ lưu trữ tối đa 2 bản CV (1 CV chính và 1 CV phụ) để nộp ứng tuyển chỉ với 1 cú click.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ─── 1. CARD: CV CHÍNH ─── */}
                <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/30 to-white p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Star size={14} className="fill-emerald-500 text-emerald-500" />
                        {t('cvManager.primaryTitle') || 'CV Chính'}
                      </span>
                      <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        {t('cvManager.primaryBadge') || 'Mặc định ứng tuyển'}
                      </span>
                    </div>

                    {cvs.primary ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-emerald-200/60 shadow-xs">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                              <FileText size={22} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate" title={cvs.primary.fileName}>
                                {cvs.primary.fileName}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                {cvs.primary.size || 'PDF'} • {new Date(cvs.primary.uploadedAt).toLocaleDateString('vi-VN')}
                              </p>
                            </div>
                          </div>

                          {/* Thùng rác xóa CV ở góc phải bên dưới, song song với dòng ngày tháng */}
                          <div className="self-end shrink-0">
                            <button
                              type="button"
                              onClick={() => handleRemoveCV('primary')}
                              title="Xóa CV chính"
                              className="inline-flex items-center justify-center h-8 w-8 rounded-xl text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-rose-200/80 transition cursor-pointer shadow-2xs"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        {/* 3 nút thao tác cùng 1 hàng */}
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-emerald-100/70">
                          <a
                            href={cvs.primary.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] transition shadow-2xs whitespace-nowrap"
                          >
                            <ExternalLink size={13} className="shrink-0" />
                            <span>{t('cvManager.viewOnline') || 'View Online'}</span>
                          </a>

                          <a
                            href={cvs.primary.url}
                            download={cvs.primary.fileName}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 transition shadow-2xs whitespace-nowrap"
                          >
                            <Download size={13} className="shrink-0" />
                            <span>{t('cvManager.download') || 'Download'}</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => primaryInputRef.current?.click()}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 transition shadow-2xs cursor-pointer whitespace-nowrap"
                          >
                            <span>{t('cvManager.replace') || 'Replace File'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => primaryInputRef.current?.click()}
                        className="border-2 border-dashed border-emerald-300/80 rounded-xl bg-white p-6 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/20 transition-all"
                      >
                        {uploadingSlot === 'primary' ? (
                          <div className="flex flex-col items-center gap-2">
                            <Loader2 size={24} className="animate-spin text-emerald-600" />
                            <span className="text-xs font-bold text-slate-700">Đang tải lên CV chính...</span>
                          </div>
                        ) : (
                          <>
                            <UploadCloud size={28} className="mx-auto text-emerald-500 mb-2" />
                            <p className="text-xs font-bold text-slate-800">
                              {t('cvManager.uploadPrimary') || 'Tải lên CV chính (PDF)'}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-1">Định dạng PDF, dung lượng tối đa 10MB</p>
                          </>
                        )}
                      </div>
                    )}

                    <input
                      ref={primaryInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleUploadCV(file, 'primary')
                      }}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* ─── 2. CARD: CV PHỤ ─── */}
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50/50 to-white p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <FileText size={14} className="text-slate-500" />
                        {t('cvManager.secondaryTitle') || 'CV Phụ'}
                      </span>
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                        {t('cvManager.secondaryBadge') || 'Dự phòng'}
                      </span>
                    </div>

                    {cvs.secondary ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                              <FileText size={22} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate" title={cvs.secondary.fileName}>
                                {cvs.secondary.fileName}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                {cvs.secondary.size || 'PDF'} • {new Date(cvs.secondary.uploadedAt).toLocaleDateString('vi-VN')}
                              </p>
                            </div>
                          </div>

                          {/* Thùng rác xóa CV phụ ở góc phải bên dưới, song song với dòng ngày tháng */}
                          <div className="self-end shrink-0">
                            <button
                              type="button"
                              onClick={() => handleRemoveCV('secondary')}
                              title="Xóa CV phụ"
                              className="inline-flex items-center justify-center h-8 w-8 rounded-xl text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-rose-200/80 transition cursor-pointer shadow-2xs"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        {/* 3 nút thao tác cùng 1 hàng + Đặt làm chính bên dưới */}
                        <div className="space-y-2 pt-2 border-t border-slate-100">
                          <div className="grid grid-cols-3 gap-2">
                            <a
                              href={cvs.secondary.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] transition shadow-2xs whitespace-nowrap"
                            >
                              <ExternalLink size={13} className="shrink-0" />
                              <span>{t('cvManager.viewOnline') || 'View Online'}</span>
                            </a>

                            <a
                              href={cvs.secondary.url}
                              download={cvs.secondary.fileName}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 transition shadow-2xs whitespace-nowrap"
                            >
                              <Download size={13} className="shrink-0" />
                              <span>{t('cvManager.download') || 'Download'}</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => secondaryInputRef.current?.click()}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 transition shadow-2xs cursor-pointer whitespace-nowrap"
                            >
                              <span>{t('cvManager.replace') || 'Replace File'}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={handlePromoteToPrimary}
                            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100 transition shadow-2xs cursor-pointer"
                          >
                            <Star size={13} className="fill-amber-500 text-amber-500" />
                            <span>{t('cvManager.setPrimary') || 'Đặt làm CV chính'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => secondaryInputRef.current?.click()}
                        className="border-2 border-dashed border-slate-300 rounded-xl bg-white p-6 text-center cursor-pointer hover:border-slate-400 hover:bg-slate-50/50 transition-all"
                      >
                        {uploadingSlot === 'secondary' ? (
                          <div className="flex flex-col items-center gap-2">
                            <Loader2 size={24} className="animate-spin text-slate-600" />
                            <span className="text-xs font-bold text-slate-700">Đang tải lên CV phụ...</span>
                          </div>
                        ) : (
                          <>
                            <UploadCloud size={28} className="mx-auto text-slate-400 mb-2" />
                            <p className="text-xs font-bold text-slate-800">
                              {t('cvManager.uploadSecondary') || 'Tải lên CV phụ (PDF)'}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-1">Dành cho chuyên môn hoặc vị trí khác</p>
                          </>
                        )}
                      </div>
                    )}

                    <input
                      ref={secondaryInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleUploadCV(file, 'secondary')
                      }}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 3: VIỆC ĐÃ ỨNG TUYỂN ─── */}
        {activeTab === 'applied' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {t('applied.title') || 'Danh sách vị trí đã nộp hồ sơ'} ({appliedJobs.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hồ sơ ứng tuyển được lưu trữ trực tiếp trên hệ thống PostgreSQL và cập nhật theo thời gian thực.
                  </p>
                </div>
              </div>

              {isLoadingApplied ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2">
                  <Loader2 className="animate-spin text-[#0052CC]" size={32} />
                  <p className="text-xs text-slate-500">Đang tải danh sách hồ sơ ứng tuyển...</p>
                </div>
              ) : appliedJobs.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC]">
                    <Send size={28} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {t('applied.empty') || 'Bạn chưa ứng tuyển vị trí nào'}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-5">
                    Khám phá các cơ hội nghề nghiệp tại Infinilab và nộp đơn ngay để gia nhập đội ngũ.
                  </p>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0041A1] transition"
                  >
                    <span>{t('applied.explore') || 'Khám phá việc làm ngay'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600">
                        <th className="py-3 px-4 font-bold">{t('applied.colJob') || 'Vị trí ứng tuyển'}</th>
                        <th className="py-3 px-4 font-bold">{t('applied.colDate') || 'Ngày nộp'}</th>
                        <th className="py-3 px-4 font-bold">{t('applied.colStatus') || 'Trạng thái hồ sơ'}</th>
                        <th className="py-3 px-4 font-bold">{t('applied.colCV') || 'CV đã nộp'}</th>
                        <th className="py-3 px-4 font-bold">{t('applied.colNotes') || 'Ghi chú từ HR'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {appliedJobs.map((app: any) => {
                        const statusConfig: Record<string, { label: string; color: string }> = {
                          new: { label: 'Hồ sơ mới nhận', color: 'bg-blue-50 text-blue-700 border-blue-200' },
                          screening: { label: 'Đang sàng lọc', color: 'bg-amber-50 text-amber-700 border-amber-200' },
                          interview: { label: 'Mời phỏng vấn', color: 'bg-purple-50 text-purple-700 border-purple-200' },
                          offered: { label: 'Trúng tuyển', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                          rejected: { label: 'Chưa phù hợp', color: 'bg-slate-100 text-slate-600 border-slate-200' },
                        }
                        const st = statusConfig[app.status] || {
                          label: app.status,
                          color: 'bg-slate-100 text-slate-600 border-slate-200',
                        }

                        return (
                          <tr key={app.id} className="hover:bg-slate-50/60 transition">
                            <td className="py-4 px-4 font-semibold text-slate-900">
                              <Link
                                href={`/careers/${app.jobSlug || app.jobId}`}
                                className="hover:text-[#0052CC] transition inline-flex items-center gap-1.5"
                              >
                                <span>{app.jobTitle}</span>
                                <ExternalLink size={12} className="text-slate-400" />
                              </Link>
                            </td>
                            <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                              {app.createdAt ? new Date(app.createdAt).toLocaleDateString('vi-VN') : '—'}
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold border ${st.color}`}
                              >
                                {st.label}
                              </span>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              {app.cvUrl ? (
                                <a
                                  href={app.cvUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0052CC] hover:underline"
                                >
                                  <FileText size={14} />
                                  <span>{app.cvFileName || 'Xem CV'}</span>
                                </a>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="py-4 px-4 text-slate-600 max-w-xs truncate">
                              {app.adminNotes || '—'}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── TAB 4: VIỆC ĐÃ LƯU (BOOKMARK BUTTON STYLE GIỐNG ẢNH 3) ─── */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {t('saved.title') || 'Danh sách công việc đã lưu'} ({savedJobs.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Các vị trí bạn đã đánh dấu để theo dõi và ứng tuyển sau.
                  </p>
                </div>
              </div>

              {savedJobs.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <Bookmark size={28} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {t('saved.empty') || 'Bạn chưa lưu công việc nào'}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-5">
                    Hãy bấm biểu tượng Lưu tin tuyển dụng ở danh sách việc làm để theo dõi và ứng tuyển nhanh tại đây.
                  </p>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0041A1] transition"
                  >
                    <span>{t('saved.explore') || 'Tìm việc làm ngay'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedJobs.map((job: any) => {
                    const jId = job.id || job._id
                    return (
                      <div
                        key={jId}
                        className="group relative rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0052CC]/50 hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <span className="inline-flex rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#0052CC] mb-1">
                                {job.department || 'Công nghệ'}
                              </span>
                              <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0052CC] transition line-clamp-1">
                                {job.title}
                              </h4>
                            </div>

                            {/* Bookmark Button: Filled Yellow like Image 3 */}
                            <button
                              type="button"
                              onClick={() => handleRemoveSavedJob(job)}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] border border-slate-200 text-[#F5B000] hover:bg-slate-100 transition shadow-sm cursor-pointer"
                              title="Bỏ lưu việc làm"
                            >
                              <Bookmark size={16} className="fill-[#F5B000] text-[#F5B000] stroke-[2]" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 mb-4">
                            <span className="flex items-center gap-1">
                              <MapPin size={12} className="text-slate-400" />
                              {job.location || 'Hà Nội'}
                            </span>
                            <span className="flex items-center gap-1 font-semibold text-[#0052CC]">
                              <DollarSign size={12} />
                              {job.salary?.display || 'Thỏa thuận'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => setSelectedJobToApply(job)}
                            className="flex-1 rounded-xl bg-[#0052CC] px-4 py-2 text-xs font-bold text-white hover:bg-[#0041A1] transition text-center shadow-xs cursor-pointer"
                          >
                            {t('saved.applyNow') || 'Ứng tuyển ngay'}
                          </button>
                          <Link
                            href={`/careers/${job.slug || jId}`}
                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] transition shadow-xs"
                          >
                            {t('saved.viewDetail') || 'Chi tiết'}
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Toast Notification System */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 rounded-2xl bg-slate-900/95 text-white px-5 py-3.5 shadow-2xl border border-slate-800 backdrop-blur-md max-w-md"
          >
            {toast.type === 'success' && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 size={16} />
              </div>
            )}
            {toast.type === 'error' && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                <AlertCircle size={16} />
              </div>
            )}
            {toast.type === 'info' && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                <Info size={16} />
              </div>
            )}
            <p className="text-xs sm:text-sm font-semibold text-slate-100 flex-1 leading-snug">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => setToast((prev) => ({ ...prev, show: false }))}
              className="text-slate-400 hover:text-white transition p-1 cursor-pointer"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Application Modal */}
      {selectedJobToApply && (
        <JobApplicationModal
          isOpen={!!selectedJobToApply}
          onClose={() => setSelectedJobToApply(null)}
          job={selectedJobToApply}
        />
      )}

      <Footer />
    </div>
  )
}
