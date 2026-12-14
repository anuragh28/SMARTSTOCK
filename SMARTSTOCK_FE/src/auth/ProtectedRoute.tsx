import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { useAuth } from './AuthContext'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex flex-col items-center justify-center gap-4">
        <div className="bg-[#4F46E5] w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 animate-pulse">
          <Icon icon="lucide:package" className="text-white text-2xl" />
        </div>
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Loading SmartStock…</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <>{children}</>
}
