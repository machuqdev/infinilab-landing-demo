import React from 'react'
import { CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react'

export interface AdminToastProps {
  message: string
  type?: 'success' | 'error' | 'warning' | 'info'
}

export function AdminToast({ message, type = 'success' }: AdminToastProps) {
  if (!message) return null

  return (
    <div className="fixed top-6 right-6 z-[999999] max-w-md shadow-xl transition-all animate-fade-in pointer-events-none">
      <div
        className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold pointer-events-auto ${
          type === 'error'
            ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/90 dark:border-red-800 dark:text-red-200'
            : type === 'warning'
            ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/90 dark:border-amber-800 dark:text-amber-200'
            : type === 'info'
            ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/90 dark:border-blue-800 dark:text-blue-200'
            : 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/90 dark:border-emerald-800 dark:text-emerald-200'
        }`}
      >
        {type === 'error' ? (
          <AlertCircle size={18} className="shrink-0 text-red-600 dark:text-red-400" />
        ) : type === 'warning' ? (
          <AlertTriangle size={18} className="shrink-0 text-amber-600 dark:text-amber-400" />
        ) : type === 'info' ? (
          <Info size={18} className="shrink-0 text-blue-600 dark:text-blue-400" />
        ) : (
          <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
        )}
        <span className="leading-snug">{message}</span>
      </div>
    </div>
  )
}
