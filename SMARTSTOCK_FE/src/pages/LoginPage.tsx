import { useEffect, useState, type FormEvent } from 'react'
import { Icon } from '@iconify/react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard'

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      await login(email, password, rememberMe)
      navigate(from, { replace: true })
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Unable to sign in right now. Please check that the backend is running.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="w-full max-w-[440px]">
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-2.5">
            <div className="bg-[#4F46E5] w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Icon icon="lucide:package" className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              SmartStock <span className="text-[#4F46E5] font-medium">ERP</span>
            </span>
          </div>
        </div>

        <main className="bg-white dark:bg-slate-900 rounded-[24px] border border-slate-200 dark:border-slate-800 p-10 auth-card transition-all">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">Welcome back</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Enter your enterprise credentials to access the portal.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                <Icon icon="lucide:alert-circle" className="mt-0.5 text-lg shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="email-address"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Enterprise Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Icon icon="lucide:mail" className="text-slate-400 text-lg" />
                </div>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="block w-full pl-10 pr-3.5 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm"
                  placeholder="name@smartstock.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Icon icon="lucide:lock" className="text-slate-400 text-lg" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="block w-full pl-10 pr-10 py-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon
                    icon={showPassword ? 'lucide:eye-off' : 'lucide:eye'}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 text-[#4F46E5] focus:ring-[#4F46E5] border-slate-300 dark:border-slate-700 rounded cursor-pointer transition-colors"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2.5 block text-sm text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Remember this session
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-500/20 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4F46E5] transition-all transform active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Signing in…' : 'Sign In to Enterprise Portal'}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white dark:bg-slate-900 px-4 text-slate-400 font-bold">
                  Identity Provider
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <button
                type="button"
                disabled
                title="SSO coming soon"
                className="flex items-center justify-center py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group opacity-60 cursor-not-allowed"
              >
                <Icon icon="logos:google-icon" className="mr-2 text-sm" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Google</span>
              </button>
              <button
                type="button"
                disabled
                title="SSO coming soon"
                className="flex items-center justify-center py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group opacity-60 cursor-not-allowed"
              >
                <Icon icon="logos:microsoft-icon" className="mr-2 text-sm" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">SSO</span>
              </button>
            </div>
          </div>
        </main>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          New to the platform?{' '}
          <Link to="/register" className="font-bold text-[#4F46E5] hover:text-[#4338CA] transition-colors">
            Request Enterprise Access
          </Link>
        </p>

        <div className="mt-10 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 transition-colors">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Authorized Directories
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/reports"
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm transition-all group"
            >
              <Icon icon="lucide:bar-chart-3" className="text-[#4F46E5]" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100">
                Reports
              </span>
            </Link>
            <Link
              to="/customers"
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm transition-all group"
            >
              <Icon icon="lucide:users" className="text-[#4F46E5]" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100">
                Customers
              </span>
            </Link>
            <Link
              to="/suppliers"
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm transition-all group"
            >
              <Icon icon="lucide:truck" className="text-[#4F46E5]" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100">
                Suppliers
              </span>
            </Link>
            <span className="flex items-center gap-2 p-2 rounded-lg opacity-50 cursor-not-allowed">
              <Icon icon="lucide:settings" className="text-[#4F46E5]" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Settings</span>
            </span>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-6 text-xs text-slate-400 dark:text-slate-500 font-bold">
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Support Portal
          </a>
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Service Agreement
          </a>
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  )
}
