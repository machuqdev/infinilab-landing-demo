"use client"

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UploadCloud, CheckCircle2, AlertCircle, Loader2, FileText } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useAuth } from '@/context/AuthContext'
import { getCandidateCVs, type CandidateCVs } from '@/lib/candidate-storage'

interface JobApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  job: any | null
}

export default function JobApplicationModal({
  isOpen,
  onClose,
  job,
}: JobApplicationModalProps) {
  const t = useTranslations('careers.modal')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [portfolioUrl, setPortfolioUrl] = useState('')
  const [coverNote, setCoverNote] = useState('')
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvs, setCvs] = useState<CandidateCVs>({ primary: null, secondary: null })
  const [selectedCvSource, setSelectedCvSource] = useState<'primary' | 'secondary' | 'upload'>('upload')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { user } = useAuth()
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

  React.useEffect(() => {
    if (isOpen && user) {
      if (!name) {
        const uName = (user.name || `${user.firstName || ''} ${user.lastName || ''}`).trim()
        if (uName) setName(uName)
      }
      if (!email && user.email) setEmail(user.email)
      if (!phone && user.phone) setPhone(user.phone)

      const userCvs = getCandidateCVs(user)
      setCvs(userCvs)
      if (userCvs.primary) {
        setSelectedCvSource('primary')
      } else if (userCvs.secondary) {
        setSelectedCvSource('secondary')
      } else {
        setSelectedCvSource('upload')
      }
    }
  }, [isOpen, user])

  if (!isOpen || !job || !mounted) return null

  const handleFileChange = (file: File | null) => {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMessage('Định dạng tệp không hợp lệ. Vui lòng chọn tệp định dạng .PDF.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('Kích thước tệp vượt quá 10MB cho phép.')
      return
    }
    setErrorMessage('')
    setCvFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Vui lòng điền đầy đủ họ tên, email và số điện thoại.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Định dạng email không hợp lệ.')
      return
    }

    const phoneDigits = phone.trim().replace(/[^0-9]/g, '')
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      setErrorMessage('Vui lòng nhập số điện thoại hợp lệ (từ 8 đến 15 chữ số).')
      return
    }

    let cvUrl = ''
    let cvFileName = 'CV.pdf'

    if (selectedCvSource === 'primary' && cvs.primary) {
      cvUrl = cvs.primary.url
      cvFileName = cvs.primary.fileName
    } else if (selectedCvSource === 'secondary' && cvs.secondary) {
      cvUrl = cvs.secondary.url
      cvFileName = cvs.secondary.fileName
    } else {
      if (!cvFile) {
        setErrorMessage('Vui lòng tải lên tệp tin CV (PDF) hoặc chọn CV đã lưu.')
        return
      }
      cvFileName = cvFile.name || 'CV.pdf'
    }

    try {
      setIsSubmitting(true)

      if (selectedCvSource === 'upload' && cvFile) {
        try {
          const uploadFormData = new FormData()
          uploadFormData.append('file', cvFile)
          const uploadRes = await fetch('/api/jobs/upload-cv', {
            method: 'POST',
            body: uploadFormData,
          })
          const uploadJson = await uploadRes.json()
          cvUrl = uploadJson.url || uploadJson.data?.url || ''
        } catch (uploadErr) {
          console.warn('Direct upload fallback:', uploadErr)
        }
      }

      const payload = {
        jobId: Number(job.id || job._id) || 1,
        jobSlug: job.slug || '',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim() || undefined,
        portfolioUrl: portfolioUrl.trim() || undefined,
        coverNote: coverNote.trim() || undefined,
        cvUrl: cvUrl || `https://storage.infinilab.vn/cv/${encodeURIComponent(cvFileName)}`,
        cvFileName,
      }

      const res = await fetch('/api/jobs/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        let msg = data.message || data.error
        if (data.errors) {
          if (data.errors.email) {
            msg = 'Định dạng email không hợp lệ.'
          } else if (data.errors.phone) {
            msg = 'Số điện thoại không hợp lệ.'
          } else {
            const firstKey = Object.keys(data.errors)[0]
            msg = data.errors[firstKey]
          }
        }
        throw new Error(msg || 'Có lỗi xảy ra khi nộp hồ sơ. Vui lòng thử lại.')
      }

      setIsSuccess(true)
    } catch (err: any) {
      setErrorMessage(err.message || 'Lỗi gửi hồ sơ, vui lòng kiểm tra lại kết nối.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setAddress('')
    setPortfolioUrl('')
    setCoverNote('')
    setCvFile(null)
    setErrorMessage('')
    setIsSuccess(false)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl z-10 my-4 max-h-[92vh] flex flex-col overflow-hidden border border-slate-100"
        >


          {isSuccess ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {t('successTitle')}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                {t('successDesc')}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#0052CC] px-8 py-2.5 text-sm font-semibold text-white hover:bg-[#0041A1] transition shadow-md shadow-[#0052CC]/20"
              >
                {t('close')}
              </button>
            </div>
          ) : (
            <div className="flex flex-col h-full overflow-hidden">
              {/* Pinned Modal Header */}
              <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between shrink-0 bg-white">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0052CC]">
                    {t('title')}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {job.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {job.department} • {job.location} • {job.workplace}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition shrink-0 ml-3 cursor-pointer"
                  title="Đóng"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable Form Body */}
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-5 space-y-4 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-transparent">
                  {errorMessage && (
                    <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                      <AlertCircle size={16} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('fullName')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('email')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('phone')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('address')}
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('portfolio')}
                  </label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                  />
                </div>

                {/* CV File Upload Box */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('uploadCv')} <span className="text-red-500">*</span>
                  </label>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
                      isDragging
                        ? 'border-[#0052CC] bg-[#0052CC]/5'
                        : cvFile
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-[#F8FBFF] hover:border-[#0052CC]/50 hover:bg-[#F0F5FF]/40'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                      className="hidden"
                    />

                    {cvFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                          <FileText size={20} />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-semibold text-slate-900 truncate max-w-xs">
                            {cvFile.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {(cvFile.size / (1024 * 1024)).toFixed(2)} MB • Nhấp để đổi file khác
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0052CC]/10 text-[#0052CC]">
                          <UploadCloud size={20} />
                        </div>
                        <p className="text-sm font-semibold text-slate-700">
                          Kéo thả file CV vào đây hoặc <span className="text-[#0052CC]">{t('chooseFile')}</span>
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Định dạng hỗ trợ: <strong>.PDF</strong> (Dung lượng tối đa 10MB)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('coverNote')}
                  </label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0052CC]/10"
                  />
                </div>

                </div>

                {/* Pinned Modal Footer */}
                <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-end gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
                  >
                    {t('close')}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-7 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#0041A1] disabled:opacity-50 shadow-md shadow-[#0052CC]/20 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>{t('submitting')}</span>
                      </>
                    ) : (
                      <span>{t('submit')}</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  )
}
