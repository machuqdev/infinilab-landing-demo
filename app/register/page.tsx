'use client'

import React, { Suspense } from 'react'
import LoginPage from '../login/page'

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-900/90 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#8eb5a2] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  )
}
