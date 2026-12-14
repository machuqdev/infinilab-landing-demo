"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { syncCandidateDataFromBackend, saveCandidateProfile } from '@/lib/candidate-storage'

export interface AuthUser {
  id: number | string
  email?: string | null
  phone?: string | null
  firstName?: string | null
  lastName?: string | null
  photo?: { id: string; path: string } | null
  role?: { id: number | string; name?: string } | null
  status?: { id: number | string; name?: string } | null
  provider?: string
  picture?: string | null
  avatarUrl?: string | null
}

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (account: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string; user?: AuthUser }>
  register: (data: {
    firstName: string
    lastName: string
    email?: string
    phone?: string
    password: string
  }, rememberMe?: boolean) => Promise<{ success: boolean; error?: string; user?: AuthUser }>
  loginWithGoogle: (idToken: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string; user?: AuthUser }>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const TOKEN_KEY = 'infinilab_auth_token'
const REFRESH_TOKEN_KEY = 'infinilab_refresh_token'
const REMEMBER_KEY = 'infinilab_remember_me'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Storage helper: rememberMe determines localStorage vs sessionStorage
  const saveTokens = (accessToken: string, refToken?: string | null, rememberMe = false) => {
    if (typeof window === 'undefined') return

    // Clear both first to avoid stale cross-storage artifacts
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(REMEMBER_KEY)

    if (rememberMe) {
      localStorage.setItem(TOKEN_KEY, accessToken)
      localStorage.setItem(REMEMBER_KEY, 'true')
      if (refToken) localStorage.setItem(REFRESH_TOKEN_KEY, refToken)
    } else {
      // Session-only: automatically disappears when browser tab/window is closed or computer shuts down
      sessionStorage.setItem(TOKEN_KEY, accessToken)
      if (refToken) sessionStorage.setItem(REFRESH_TOKEN_KEY, refToken)
    }

    if (typeof document !== 'undefined') {
      const maxAge = rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60
      document.cookie = `infinilab_auth_token=${accessToken}; path=/; max-age=${maxAge}; SameSite=Lax`
    }
    setToken(accessToken)
    if (refToken) setRefreshToken(refToken)
  }

  const clearTokens = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(REFRESH_TOKEN_KEY)
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(REFRESH_TOKEN_KEY)
      localStorage.removeItem(REMEMBER_KEY)
      localStorage.removeItem('infinilab_admin_token')
      localStorage.removeItem('infinilab_admin_user')
      localStorage.removeItem('infinilab_admin_name')
      localStorage.removeItem('infinilab_admin_avatar')
    }
    if (typeof document !== 'undefined') {
      document.cookie = 'infinilab_auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax'
      document.cookie = 'infinilab_admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax'
    }
    setToken(null)
    setRefreshToken(null)
    setUser(null)
  }

  // Single Sign-On (SSO): Dong bo session Admin neu user co role Admin
  const syncAdminSession = (token: string, u: any, rememberMe = false) => {
    if (typeof window === 'undefined' || !u) return
    const roleId = Number(u?.role?.id)
    const roleName = String(u?.role?.name || '').toLowerCase()
    if (roleId === 1 || roleName === 'admin') {
      const maxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 24
      if (typeof document !== 'undefined') {
        document.cookie = `infinilab_admin_token=${token}; path=/; max-age=${maxAge}; SameSite=Lax`
      }
      localStorage.setItem('infinilab_admin_token', token)
      localStorage.setItem('infinilab_admin_user', JSON.stringify({
        id: u.id,
        name: `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'Super Admin',
        username: u.email?.split('@')[0] || 'admin',
        email: u.email,
        role: 'admin',
        avatar: u.photo?.path || u.picture || u.avatarUrl || '',
      }))
    }
  }

  const getStoredTokens = () => {
    if (typeof window === 'undefined') return { token: null, refreshToken: null }
    // Check sessionStorage first (session priority), then localStorage
    const sToken = sessionStorage.getItem(TOKEN_KEY)
    const sRefreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY)
    if (sToken) return { token: sToken, refreshToken: sRefreshToken }

    const lToken = localStorage.getItem(TOKEN_KEY)
    const lRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)
    return { token: lToken, refreshToken: lRefreshToken }
  }

  // Attempt refresh token when access token expires
  const attemptRefreshToken = useCallback(async (currentRefreshToken: string): Promise<string | null> => {
    try {
      const res = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: currentRefreshToken }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data.token) {
          const isRemember = typeof window !== 'undefined' && localStorage.getItem(REMEMBER_KEY) === 'true'
          saveTokens(data.token, data.refreshToken || currentRefreshToken, isRemember)
          return data.token
        }
      }
    } catch (err) {
      console.warn('Refresh token failed:', err)
    }
    return null
  }, [])

  // Verify and load current user from token
  const fetchCurrentUser = useCallback(async (jwtToken: string, refToken?: string | null) => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      })
      if (res.ok) {
        const userData = await res.json()
        setUser(userData)
        return userData
      } else if (res.status === 401 && refToken) {
        // Access token expired, attempt refresh
        const newToken = await attemptRefreshToken(refToken)
        if (newToken) {
          const retryRes = await fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${newToken}` },
          })
          if (retryRes.ok) {
            const userData = await retryRes.json()
            setUser(userData)
            return userData
          }
        }
      }
      clearTokens()
    } catch (err) {
      console.error('Failed to fetch user:', err)
      clearTokens()
    }
    return null
  }, [attemptRefreshToken])

  // Initialize auth state on mount
  useEffect(() => {
    const { token: savedToken, refreshToken: savedRefresh } = getStoredTokens()
    if (savedToken) {
      if (typeof document !== 'undefined') {
        document.cookie = `infinilab_auth_token=${savedToken}; path=/; max-age=86400; SameSite=Lax`
      }
      setToken(savedToken)
      setRefreshToken(savedRefresh)
      fetchCurrentUser(savedToken, savedRefresh).finally(() => setIsLoading(false))
    } else {
      setIsLoading(false)
    }
  }, [fetchCurrentUser])

  // Login with Email or Phone + Password
  const login = async (account: string, password: string, rememberMe = false) => {
    try {
      setIsLoading(true)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        const errorMsg =
          data.message ||
          (data.errors && Object.values(data.errors).join(', ')) ||
          'Tài khoản hoặc mật khẩu không chính xác.'
        return { success: false, error: errorMsg }
      }

      if (data.token) {
        saveTokens(data.token, data.refreshToken, rememberMe)
        setUser(data.user)
        syncAdminSession(data.token, data.user, rememberMe)
        return { success: true, user: data.user }
      }

      return { success: false, error: 'Đăng nhập thất bại. Vui lòng thử lại.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Lỗi kết nối máy chủ.' }
    } finally {
      setIsLoading(false)
    }
  }

  // Register with Phone / Email + Password
  const register = async (
    data: {
      firstName: string
      lastName: string
      email?: string
      phone?: string
      password: string
    },
    rememberMe = false
  ) => {
    try {
      setIsLoading(true)
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const resData = await res.json()

      if (!res.ok) {
        let errorMsg = resData.message || 'Đăng ký không thành công.'
        if (resData.errors) {
          if (resData.errors.email) errorMsg = 'Email này đã được sử dụng.'
          else if (resData.errors.phone) errorMsg = 'Số điện thoại này đã được sử dụng.'
          else errorMsg = Object.values(resData.errors).join(', ')
        }
        return { success: false, error: errorMsg }
      }

      if (resData.token) {
        saveTokens(resData.token, resData.refreshToken, rememberMe)
        setUser(resData.user)
        return { success: true, user: resData.user }
      }

      return { success: true }
    } catch (err: any) {
      return { success: false, error: err.message || 'Lỗi kết nối máy chủ.' }
    } finally {
      setIsLoading(false)
    }
  }

  // Login with Google OAuth
  const loginWithGoogle = async (idToken: string, rememberMe = false) => {
    try {
      setIsLoading(true)
      // Extract picture from Google ID token JWT payload if present
      let googlePicture = ''
      try {
        const parts = idToken.split('.')
        if (parts[1]) {
          const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          )
          const parsed = JSON.parse(jsonPayload)
          if (parsed.picture) googlePicture = parsed.picture
        }
      } catch (e) {}

      const res = await fetch('/api/auth/google/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      })

      const data = await res.json()

      if (!res.ok) {
        return { success: false, error: data.message || 'Xác thực Google không thành công.' }
      }

      if (data.token) {
        saveTokens(data.token, data.refreshToken, rememberMe)
        const loggedUser: AuthUser = {
          ...data.user,
          picture: googlePicture || data.user?.picture || null,
        }
        if (googlePicture && loggedUser) {
          try {
            saveCandidateProfile(loggedUser, { avatarUrl: googlePicture })
          } catch (e) {}
        }
        setUser(loggedUser)
        syncAdminSession(data.token, loggedUser, rememberMe)
        return { success: true, user: loggedUser }
      }

      return { success: false, error: 'Đăng nhập Google thất bại.' }
    } catch (err: any) {
      return { success: false, error: err.message || 'Lỗi kết nối máy chủ.' }
    } finally {
      setIsLoading(false)
    }
  }

  // Logout
  const logout = async () => {
    try {
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      }
    } catch (e) {
      // Ignore network errors on logout
    } finally {
      clearTokens()
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
    }
  }

  const refreshUser = async () => {
    if (token) {
      await fetchCurrentUser(token, refreshToken)
    }
  }

  // Auto-sync candidate data from PostgreSQL backend whenever user changes
  useEffect(() => {
    if (user?.email) {
      syncCandidateDataFromBackend(user)
    }
  }, [user?.email])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        loginWithGoogle,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
