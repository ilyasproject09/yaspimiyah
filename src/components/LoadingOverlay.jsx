import { useSyncExternalStore } from 'react'
import { getLoadingState, subscribeLoading } from '../lib/loading.js'

// Spinner SVG sendiri karena website tidak memakai lucide-react.
export function Spinner({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`inline-block shrink-0 animate-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12a10 10 0 0 0-10-10v3a7 7 0 0 1 7 7h3Z" fill="currentColor" />
    </svg>
  )
}

// Layar penuh saat website pertama dimuat dari Supabase.
export function LoadingScreen({ text = 'Memuat website...' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg-soft px-6 text-center" role="status" aria-live="polite">
      <Spinner size={42} className="text-primary" />
      <p className="mt-4 text-sm font-semibold text-muted">{text}</p>
    </div>
  )
}

// Overlay layar penuh saat proses async website berjalan.
export default function LoadingOverlay() {
  const state = useSyncExternalStore(subscribeLoading, getLoadingState)
  if (!state.loading) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dark/40 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label={state.message || 'Memuat'}
    >
      <div className="flex flex-col items-center rounded-2xl bg-white px-8 py-7 shadow-xl">
        <Spinner size={36} className="text-primary" />
        <p className="mt-4 text-sm font-semibold text-dark">{state.message || 'Memuat...'}</p>
        <p className="mt-1 text-xs text-muted">Mohon tunggu sebentar.</p>
      </div>
    </div>
  )
}
