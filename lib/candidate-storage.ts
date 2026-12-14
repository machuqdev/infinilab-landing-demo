"use client"

import { getUserAuthHeaders } from './auth-headers'

export interface CandidateCV {
  url: string
  fileName: string
  uploadedAt: string
  size?: string
}

export interface CandidateCVs {
  primary: CandidateCV | null
  secondary: CandidateCV | null
}

export interface CandidateProfile {
  avatarUrl?: string
  fullName: string
  email: string
  phone: string
  headline: string
  desiredRole: string
  expectedSalary: string
  experienceYears: string
  bio: string
  skills: string
  location: string
}

export function getUserKey(user?: any): string {
  if (!user) return 'guest'
  return String(user.email || user.id || 'guest').toLowerCase().trim()
}

export function getSavedJobsKey(user?: any): string {
  return `infinilab_user_${getUserKey(user)}_saved_jobs`
}

export function getCVsKey(user?: any): string {
  return `infinilab_user_${getUserKey(user)}_cvs`
}

export function getProfileKey(user?: any): string {
  return `infinilab_user_${getUserKey(user)}_profile`
}

// ─── Remote Sync Helper ───
export async function syncCandidateDataFromBackend(user: any): Promise<{
  profile: CandidateProfile | null
  cvs: CandidateCVs
  savedJobs: any[]
} | null> {
  if (!user?.email || typeof window === 'undefined') return null
  try {
    const res = await fetch(`/api/jobs/candidate/data?email=${encodeURIComponent(user.email)}`, {
      cache: 'no-store',
      headers: getUserAuthHeaders(),
    })
    if (res.ok) {
      const data = await res.json()
      if (data.profile) {
        const existing = getCandidateProfile(user)
        const merged = { ...existing, ...data.profile }
        localStorage.setItem(getProfileKey(user), JSON.stringify(merged))
        window.dispatchEvent(new CustomEvent('infinilab_profile_updated', { detail: merged }))
      }
      if (data.cvs) {
        localStorage.setItem(getCVsKey(user), JSON.stringify(data.cvs))
        window.dispatchEvent(new CustomEvent('infinilab_cvs_updated', { detail: data.cvs }))
      }
      if (data.savedJobs) {
        localStorage.setItem(getSavedJobsKey(user), JSON.stringify(data.savedJobs))
        window.dispatchEvent(new Event('infinilab_saved_jobs_updated'))
      }
      return data
    }
  } catch (err) {
    console.warn('Backend candidate sync fallback:', err)
  }
  return null
}

// ─── Saved Jobs ───
export function getSavedJobs(user?: any): any[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(getSavedJobsKey(user))
    if (!raw) return []
    return JSON.parse(raw) || []
  } catch {
    return []
  }
}

export function isJobSaved(user: any, jobId: any): boolean {
  if (!jobId) return false
  const list = getSavedJobs(user)
  return list.some((j: any) => (j.id || j._id) === jobId)
}

export async function toggleSaveJobAsync(user: any, job: any): Promise<boolean> {
  const result = toggleSaveJob(user, job)
  if (user?.email) {
    try {
      await fetch('/api/jobs/candidate/saved-jobs', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, job }),
      })
    } catch (err) {
      console.warn('Backend saved-jobs async error:', err)
    }
  }
  return result
}

export function toggleSaveJob(user: any, job: any): boolean {
  if (typeof window === 'undefined') return false
  try {
    const key = getSavedJobsKey(user)
    const list = getSavedJobs(user)
    const jobId = job.id || job._id
    const exists = list.some((j: any) => (j.id || j._id) === jobId)

    let next: any[]
    let result = false
    if (exists) {
      next = list.filter((j: any) => (j.id || j._id) !== jobId)
      result = false
    } else {
      next = [...list, job]
      result = true
    }

    localStorage.setItem(key, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent('infinilab_saved_jobs_updated', { detail: { jobId, saved: result } }))

    if (user?.email) {
      fetch('/api/jobs/candidate/saved-jobs', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, job }),
      }).catch((err) => console.warn('Backend saved-jobs sync note:', err))
    }

    return result
  } catch (err) {
    console.error('Error toggling save job:', err)
    return false
  }
}

// ─── Candidate CVs ───
export function getCandidateCVs(user?: any): CandidateCVs {
  if (typeof window === 'undefined') return { primary: null, secondary: null }
  try {
    const raw = localStorage.getItem(getCVsKey(user))
    if (!raw) return { primary: null, secondary: null }
    const parsed = JSON.parse(raw)
    return {
      primary: parsed.primary || null,
      secondary: parsed.secondary || null,
    }
  } catch {
    return { primary: null, secondary: null }
  }
}

export async function saveCandidateCVAsync(
  user: any,
  cv: { url: string; fileName: string; uploadedAt?: string; size?: string },
  slot: 'primary' | 'secondary'
): Promise<CandidateCVs> {
  const next = saveCandidateCV(user, cv, slot)
  if (user?.email) {
    try {
      const res = await fetch('/api/jobs/candidate/cvs', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, slot, cv: next[slot] }),
      })
      if (res.ok) {
        const json = await res.json()
        return { ...next, ...json }
      }
    } catch (err) {
      console.warn('Backend cv async error:', err)
    }
  }
  return next
}

export function saveCandidateCV(
  user: any,
  cv: { url: string; fileName: string; uploadedAt?: string; size?: string },
  slot: 'primary' | 'secondary'
): CandidateCVs {
  if (typeof window === 'undefined') return { primary: null, secondary: null }
  try {
    const current = getCandidateCVs(user)
    const item: CandidateCV = {
      url: cv.url,
      fileName: cv.fileName,
      uploadedAt: cv.uploadedAt || new Date().toISOString(),
      size: cv.size || 'PDF',
    }

    const next: CandidateCVs = {
      ...current,
      [slot]: item,
    }

    localStorage.setItem(getCVsKey(user), JSON.stringify(next))
    window.dispatchEvent(new CustomEvent('infinilab_cvs_updated', { detail: next }))

    if (user?.email) {
      fetch('/api/jobs/candidate/cvs', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, slot, cv: item }),
      }).catch((err) => console.warn('Backend cv sync note:', err))
    }

    return next
  } catch (err) {
    console.error('Error saving CV:', err)
    return getCandidateCVs(user)
  }
}

export async function removeCandidateCVAsync(user: any, slot: 'primary' | 'secondary'): Promise<CandidateCVs> {
  const next = removeCandidateCV(user, slot)
  if (user?.email) {
    try {
      await fetch(`/api/jobs/candidate/cvs?email=${encodeURIComponent(user.email)}&slot=${slot}`, {
        method: 'DELETE',
        headers: getUserAuthHeaders(),
      })
    } catch (err) {
      console.warn('Backend cv delete error:', err)
    }
  }
  return next
}

export function removeCandidateCV(user: any, slot: 'primary' | 'secondary'): CandidateCVs {
  if (typeof window === 'undefined') return { primary: null, secondary: null }
  try {
    const current = getCandidateCVs(user)
    const next: CandidateCVs = {
      ...current,
      [slot]: null,
    }
    localStorage.setItem(getCVsKey(user), JSON.stringify(next))
    window.dispatchEvent(new CustomEvent('infinilab_cvs_updated', { detail: next }))

    if (user?.email) {
      fetch(`/api/jobs/candidate/cvs?email=${encodeURIComponent(user.email)}&slot=${slot}`, {
        method: 'DELETE',
        headers: getUserAuthHeaders(),
      }).catch((err) => console.warn('Backend cv delete sync note:', err))
    }

    return next
  } catch (err) {
    console.error('Error removing CV:', err)
    return getCandidateCVs(user)
  }
}

// ─── Candidate Profile ───
export function getCandidateProfile(user?: any): CandidateProfile {
  const defaultFullName = user
    ? (user.name || [user.firstName, user.lastName].filter(Boolean).join(' ')).trim()
    : ''

  const defaults: CandidateProfile = {
    avatarUrl: user?.photo?.path || user?.picture || user?.avatarUrl || user?.avatar || '',
    fullName: defaultFullName,
    email: user?.email || '',
    phone: user?.phone || '',
    headline: '',
    desiredRole: '',
    expectedSalary: '',
    experienceYears: '3+ năm (Middle)',
    bio: '',
    skills: '',
    location: '',
  }

  if (typeof window === 'undefined') return defaults
  try {
    const raw = localStorage.getItem(getProfileKey(user))
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    const result = { ...defaults, ...parsed }
    if (!result.avatarUrl && (user?.picture || user?.photo?.path)) {
      result.avatarUrl = user?.photo?.path || user?.picture || ''
    }
    return result
  } catch {
    return defaults
  }
}

export async function saveCandidateProfileAsync(user: any, profile: Partial<CandidateProfile>): Promise<CandidateProfile> {
  const next = saveCandidateProfile(user, profile)
  if (user?.email) {
    try {
      const res = await fetch('/api/jobs/candidate/profile', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, profile: next }),
      })
      if (res.ok) {
        const json = await res.json()
        const merged = { ...next, ...json }
        localStorage.setItem(getProfileKey(user), JSON.stringify(merged))
        return merged
      }
    } catch (err) {
      console.warn('Backend profile save error:', err)
    }
  }
  return next
}

export function saveCandidateProfile(user: any, profile: Partial<CandidateProfile>): CandidateProfile {
  if (typeof window === 'undefined') return profile as CandidateProfile
  try {
    const current = getCandidateProfile(user)
    const next = { ...current, ...profile }
    localStorage.setItem(getProfileKey(user), JSON.stringify(next))
    window.dispatchEvent(new CustomEvent('infinilab_profile_updated', { detail: next }))

    if (user?.email) {
      fetch('/api/jobs/candidate/profile', {
        method: 'POST',
        headers: getUserAuthHeaders('application/json'),
        body: JSON.stringify({ email: user.email, profile: next }),
      }).catch((err) => console.warn('Backend profile sync note:', err))
    }

    return next
  } catch (err) {
    console.error('Error saving profile:', err)
    return profile as CandidateProfile
  }
}
