'use client'

import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useAuth } from '@/context/AuthContext'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const bannerSlides = [
  {
    image: '/images/login-banner-portrait.jpeg',
    fallback: '/Requesting_full_image_without_login_2K_20260923112950.jpeg',
    titleKey: 'auth.login.slides.0.title',
    descKey: 'auth.login.slides.0.desc',
    defaultTitle: 'Hệ sinh thái AI & Cloud hiện đại',
    defaultDesc: 'Tích hợp công nghệ AI tiên tiến, tối ưu hiệu suất và chuẩn hóa quy trình doanh nghiệp.',
  },
  {
    image: '/images/login-banner-landscape.jpeg',
    fallback: '/Requesting_full_image_without_login_2K_20260923112838.jpeg',
    titleKey: 'auth.login.slides.1.title',
    descKey: 'auth.login.slides.1.desc',
    defaultTitle: 'Bảo mật & Hiệu năng cấp Doanh nghiệp',
    defaultDesc: 'Bảo vệ dữ liệu tuyệt đối với hạ tầng đám mây phân tán và chuẩn mã hóa cao cấp.',
  },
  {
    image: '/images/login-banner-portrait.jpeg',
    fallback: '/Requesting_full_image_without_login_2K_20260923112950.jpeg',
    titleKey: 'auth.login.slides.2.title',
    descKey: 'auth.login.slides.2.desc',
    defaultTitle: 'Chuyển đổi số toàn diện cùng Infinilab',
    defaultDesc: 'Đồng hành cùng hàng trăm đối tác công nghệ và tập đoàn hàng đầu thế giới.',
  },
]

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useTranslations()
  const { login, register, loginWithGoogle, isAuthenticated } = useAuth()

  // Form mode: 'login' | 'register'
  const modeParam = searchParams.get('mode')
  const [mode, setMode] = useState<'login' | 'register'>(modeParam === 'register' ? 'register' : 'login')

  // Carousel slide index
  const [activeSlide, setActiveSlide] = useState(0)

  // Login inputs
  const [account, setAccount] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Register inputs
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)

  // Status & feedback
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  // Auto advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % bannerSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  // Handle Login Submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!account.trim() || !loginPassword.trim()) {
      setErrorMsg(t('auth.errors.loginFailed') || 'Vui lòng điền đầy đủ tài khoản và mật khẩu.')
      return
    }

    setIsLoading(true)
    const res = await login(account.trim(), loginPassword, rememberMe)
    setIsLoading(false)

    if (res.success) {
      const roleId = Number(res.user?.role?.id)
      const roleName = String(res.user?.role?.name || '').toLowerCase()
      const isAdmin = roleId === 1 || roleName === 'admin'

      setSuccessMsg('??ng nh?p th?nh c?ng! ?ang chuy?n h??ng...')
      setTimeout(() => {
        const redirectParam = searchParams.get('redirect')
        if (redirectParam) {
          if (redirectParam.startsWith('/admin') && !isAdmin) {
            router.push('/profile')
          } else {
            router.push(redirectParam)
          }
        } else if (isAdmin) {
          router.push('/admin')
        } else {
          router.push('/')
        }
      }, 500)
    } else {
      setErrorMsg(res.error || t('auth.errors.loginFailed'))
    }
  }

  // Handle Register Submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!fullName.trim()) {
      setErrorMsg('Vui lòng nhập họ và tên.')
      return
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMsg('Vui lòng nhập số điện thoại hoặc email.')
      return
    }
    if (registerPassword.length < 6) {
      setErrorMsg('Mật khẩu phải có tối thiểu 6 ký tự.')
      return
    }
    if (registerPassword !== confirmPassword) {
      setErrorMsg(t('auth.errors.passwordMismatch') || 'Mật khẩu xác nhận không khớp!')
      return
    }
    if (!agreeTerms) {
      setErrorMsg(t('auth.errors.termsRequired') || 'Vui lòng đồng ý với điều khoản sử dụng.')
      return
    }

    setIsLoading(true)
    const names = fullName.trim().split(' ')
    const firstName = names[0] || 'User'
    const lastName = names.slice(1).join(' ') || ''

    const res = await register(
      {
        firstName,
        lastName,
        phone: phone.trim() || undefined,
        email: email.trim() || undefined,
        password: registerPassword,
      },
      rememberMe
    )
    setIsLoading(false)

    if (res.success) {
      setSuccessMsg('Đăng ký thành công! Đang chuyển hướng...')
      setTimeout(() => {
        router.push('/')
      }, 600)
    } else {
      setErrorMsg(res.error || t('auth.errors.registerFailed'))
    }
  }

  const googleBtnRef = useRef<HTMLDivElement | null>(null)

  // Initialize official Google Identity Services button
  const initGoogleButton = useCallback(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
    if (!clientId) {
      console.warn('NEXT_PUBLIC_GOOGLE_CLIENT_ID is not configured in .env')
      return
    }

    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id && googleBtnRef.current) {
      try {
        (window as any).google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response: any) => {
            if (response.credential) {
              setIsLoading(true)
              setErrorMsg('')
              setSuccessMsg('')
              const res = await loginWithGoogle(response.credential, rememberMe)
              setIsLoading(false)
              if (res.success) {
                const roleId = Number(res.user?.role?.id)
                const roleName = String(res.user?.role?.name || '').toLowerCase()
                const isAdmin = roleId === 1 || roleName === 'admin'

                setSuccessMsg('??ng nh?p v?i t?i kho?n Google th?nh c?ng!')
                setTimeout(() => {
                  const redirectParam = searchParams.get('redirect')
                  if (redirectParam) {
                    if (redirectParam.startsWith('/admin') && !isAdmin) {
                      router.push('/profile')
                    } else {
                      router.push(redirectParam)
                    }
                  } else if (isAdmin) {
                    router.push('/admin')
                  } else {
                    router.push('/')
                  }
                }, 500)
                setErrorMsg(res.error || 'Đăng nhập Google không thành công.')
              }
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        })

        if (googleBtnRef.current) {
          googleBtnRef.current.innerHTML = ''
        }

        // Render official Google button which triggers the native account chooser popup
        (window as any).google.accounts.id.renderButton(googleBtnRef.current, {
          theme: 'outline',
          size: 'large',
          type: 'standard',
          shape: 'pill',
          text: 'signin_with',
          logo_alignment: 'left',
          width: 360,
          locale: 'vi',
        })
      } catch (err) {
        console.error('Google Sign In initialization error:', err)
      }
    }
  }, [loginWithGoogle, rememberMe, router])

  useEffect(() => {
    initGoogleButton()
    const timer = setInterval(() => {
      if ((window as any).google?.accounts?.id) {
        initGoogleButton()
        clearInterval(timer)
      }
    }, 300)
    return () => clearInterval(timer)
  }, [initGoogleButton])

  const currentSlide = bannerSlides[activeSlide]

  return (
    <>
      {/* Official Google Identity Services SDK */}
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />

      {/* 
        Background is tuned to perfectly match the Infinilab cyber-tech palette:
        Deep navy #070d1e with ambient radial blues (#0052CC and #1e3a8a).
      */}
      <div className="min-h-screen bg-white sm:bg-[#eaedf2] text-slate-800 flex items-center justify-center p-0 sm:p-6 md:p-10 relative overflow-hidden">
        {/* Subtle ambient light glow for desktop */}
        <div className="hidden sm:block absolute top-[-12%] left-[-10%] w-[650px] h-[650px] rounded-full bg-[#0052CC]/7 blur-[140px] pointer-events-none" />
        <div className="hidden sm:block absolute bottom-[-12%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#00D2FF]/8 blur-[150px] pointer-events-none" />

        {/* Main Container: On mobile it is pure form without background/border/shadow, on desktop it is split-screen card */}
        <div className="w-full max-w-[500px] lg:max-w-[1040px] min-h-screen sm:min-h-0 bg-white rounded-none sm:rounded-[36px] shadow-none sm:shadow-2xl sm:shadow-slate-300/60 overflow-hidden grid grid-cols-1 lg:grid-cols-2 border-0 sm:border sm:border-slate-200/80 relative z-10 transition-all flex flex-col justify-center">

          {/* ─── LEFT SIDE: 2K Tech Artwork Banner (Hidden on mobile, visible on desktop) ─── */}
          <div className="hidden lg:flex relative bg-[#0b1739] p-8 lg:p-10 flex-col justify-between overflow-hidden min-h-[640px]">
            {/* Dynamic Background Image with Smooth Fade */}
            <div className="absolute inset-0">
              <Image
                src={currentSlide.image}
                alt="InfiniLab AI Engineering"
                fill
                priority
                className="object-cover object-center transition-all duration-700 scale-100 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
              {/* Refined gradient scrim so text and buttons read with razor contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08122c] via-[#08122c]/40 to-[#08122c]/20 pointer-events-none" />
              <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#050b1a]/70 pointer-events-none" />
            </div>

            {/* Top Navigation Row (No Arrow on Trang chủ/Home) */}
            <div className="w-full flex items-center justify-between relative z-10">
              <Link
                href="/"
                className="inline-flex items-center text-xs font-semibold text-white/90 hover:text-white bg-slate-900/60 hover:bg-slate-900/80 border border-white/20 px-4 py-1.5 rounded-full transition-all shadow-xs backdrop-blur-md"
              >
                <span>{t('common.nav.home') || 'Trang chủ'}</span>
              </Link>

              {/* Logo icon pill */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 border border-white/15 backdrop-blur-md">
                <Image
                  src="/logo/logo icon-03.png"
                  alt="Infinilab"
                  width={18}
                  height={18}
                  className="w-4 h-4 object-contain"
                />
                <span className="text-[11px] font-bold tracking-wider text-white uppercase font-sans">
                  InfiniLab
                </span>
              </div>
            </div>

            {/* Bottom Inspiring Slide Narrative */}
            <div className="relative z-10 pt-20 mt-auto">
              <div className="max-w-md transition-all duration-300">
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight font-sans tracking-tight drop-shadow-sm">
                  {t(currentSlide.titleKey) || currentSlide.defaultTitle}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200/90 leading-relaxed drop-shadow-xs">
                  {t(currentSlide.descKey) || currentSlide.defaultDesc}
                </p>
              </div>

              {/* 3-Dot Slider Indicator (Centered) */}
              <div className="flex items-center justify-center gap-2 pt-6 w-full">
                {bannerSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`transition-all duration-300 rounded-full ${activeSlide === idx
                        ? 'w-7 h-2 bg-white shadow-xs'
                        : 'w-2 h-2 bg-white/40 hover:bg-white/80'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ─── RIGHT SIDE: Clean Authentication Form ─── */}
          <div className="p-6 sm:p-9 lg:p-12 flex flex-col justify-between relative bg-white">
            {/* Top Bar inside Card: Official Logo and Icon-Only Language Switcher */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
                <Image
                  src="/logo/logo full-02.png"
                  alt="Infinilab"
                  width={150}
                  height={38}
                  priority
                  style={{ width: 'auto', height: '34px' }}
                  className="h-7 sm:h-8 md:h-[34px] w-auto object-contain block"
                />
              </Link>

              {/* Language Switcher - ICON ONLY */}
              <div className="flex items-center">
                <LanguageSwitcher variant="light" iconOnly={true} />
              </div>
            </div>

            {/* Center Form Area */}
            <div className="my-auto py-3 sm:py-5">
              {/* Title Greeting */}
              <div className="mb-5 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                  {mode === 'login'
                    ? (t('auth.login.title') || 'Welcome to Infinilab')
                    : (t('auth.register.title') || 'Create an Infinilab Account')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {mode === 'login'
                    ? (t('auth.login.subtitle') || 'Sign in to explore cutting-edge AI and enterprise tech solutions')
                    : (t('auth.register.subtitle') || 'Join the premier ecosystem of tech innovators and global engineers')}
                </p>
              </div>

              {/* Feedback Notifications */}
              {errorMsg && (
                <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={17} className="shrink-0 mt-0.5 text-red-500" />
                  <span className="flex-1">{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-emerald-600" />
                  <span className="flex-1">{successMsg}</span>
                </div>
              )}

              {/* ─── LOGIN FORM ─── */}
              {mode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('auth.login.accountLabel') || 'Tài khoản, Số điện thoại hoặc Email'}
                    </label>
                    <input
                      type="text"
                      required
                      value={account}
                      onChange={(e) => setAccount(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t('auth.login.passwordLabel') || 'Mật khẩu'}
                      </label>
                      <a
                        href="#forgot-password"
                        onClick={(e) => {
                          e.preventDefault()
                          alert('Vui lòng liên hệ ban quản trị qua contact@infinilab.io để được hỗ trợ cấp lại mật khẩu.')
                        }}
                        className="text-xs font-semibold text-slate-400 hover:text-[#0052CC] transition"
                      >
                        {t('auth.login.forgotPassword') || 'Forgot password?'}
                      </a>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50 pr-11"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me Checkbox */}
                  <div className="flex items-center justify-between pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded-md text-[#0052CC] border-slate-300 focus:ring-[#0052CC]/30 transition"
                      />
                      <span>{t('auth.login.rememberMe') || 'Ghi nhớ đăng nhập'}</span>
                    </label>
                  </div>

                  {/* Pill Shaped Sign In Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-1.5 rounded-full bg-[#1b2537] hover:bg-[#0052CC] text-white py-3 px-6 text-sm font-bold tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span>{t('auth.login.submitButton') || 'Sign in'}</span>
                    )}
                  </button>
                </form>
              ) : (
                /* ─── REGISTER FORM ─── */
                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      {t('auth.register.fullNameLabel') || 'Họ và tên'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {t('auth.register.phoneLabel') || 'Số điện thoại'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {t('auth.register.emailLabel') || 'Email (tùy chọn)'}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {t('auth.register.passwordLabel') || 'Mật khẩu'}
                      </label>
                      <input
                        type="password"
                        required
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        {t('auth.register.confirmPasswordLabel') || 'Xác nhận mật khẩu'}
                      </label>
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/15 focus:outline-hidden transition bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Terms Checkbox */}
                  <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-slate-600 pt-0.5">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded-md text-[#0052CC] border-slate-300 focus:ring-[#0052CC]/30 transition shrink-0"
                    />
                    <span className="leading-tight">
                      {t('auth.register.agreeTerms') || 'Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của Infinilab.'}
                    </span>
                  </label>

                  {/* Submit Register Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-1.5 rounded-full bg-[#1b2537] hover:bg-[#0052CC] text-white py-3 px-6 text-sm font-bold tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span>{t('auth.register.submitButton') || 'Create Account'}</span>
                    )}
                  </button>
                </form>
              )}

              {/* Divider 'or' */}
              <div className="relative my-3.5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-slate-400 font-medium">
                    {t('auth.login.orDivider') || 'or'}
                  </span>
                </div>
              </div>

              {/* Google Sign In Button (Google Identity Services chính thức) */}
              <div className="w-full flex flex-col items-center justify-center">
                <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]"></div>
              </div>
            </div>

            {/* Bottom Switch Mode Link */}
            <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
              {mode === 'login' ? (
                <div>
                  <span>{t('auth.login.noAccount') || 'New to Infinilab?'} </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register')
                      setErrorMsg('')
                      setSuccessMsg('')
                    }}
                    className="font-bold text-[#0052CC] hover:underline"
                  >
                    {t('auth.login.createAccount') || 'Create Account'}
                  </button>
                </div>
              ) : (
                <div>
                  <span>{t('auth.register.hasAccount') || 'Already have an account?'} </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login')
                      setErrorMsg('')
                      setSuccessMsg('')
                    }}
                    className="font-bold text-[#0052CC] hover:underline"
                  >
                    {t('auth.register.signInNow') || 'Sign in'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white sm:bg-[#eaedf2] flex items-center justify-center">
          <div className="w-9 h-9 border-4 border-[#0052CC] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
