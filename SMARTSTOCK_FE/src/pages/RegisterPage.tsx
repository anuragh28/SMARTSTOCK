import { useEffect, useState, type FormEvent } from 'react'
import { Icon } from '@iconify/react'
import { Link, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function RegisterPage() {
  const { user, register } = useAuth()
  const navigate = useNavigate()

  const [companyName, setCompanyName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  function toggleTheme() {
    document.documentElement.classList.toggle('dark')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setFieldErrors({})

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setSubmitting(true)

    try {
      await register({ companyName, email, password, confirmPassword })
      navigate('/reports', { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        setFieldErrors(err.fieldErrors ?? {})
      } else {
        setError('Unable to create the account. Please check that the backend is running.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex items-center justify-center py-12 px-4 transition-colors duration-300">
      <div className="w-full max-w-[480px]">
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-3">
            <div className="bg-[#4F46E5] w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
              <Icon icon="lucide:package-check" className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              SmartStock<span className="text-[#4F46E5]">.</span>
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 p-8 md:p-10 auth-card transition-all">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
              Create your SmartStock account
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Join SmartStock Inventory Management to streamline your enterprise operations.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                <Icon icon="lucide:alert-circle" className="mt-0.5 text-lg shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="company-name"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Company Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Icon icon="lucide:building-2" className="text-slate-400 text-lg" />
                </div>
                <input
                  id="company-name"
                  name="company"
                  type="text"
                  required
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                  className="block w-full pl-10 pr-3.5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none"
                  placeholder="Enterprise name"
                />
              </div>
              {fieldErrors.companyName && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {fieldErrors.companyName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email-address"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Work Email Address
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
                  className="block w-full pl-10 pr-3.5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none"
                  placeholder="name@company.com"
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">{fieldErrors.email}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Icon icon="lucide:lock" className="text-slate-400 text-lg" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="block w-full pl-10 pr-3.5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none"
                    placeholder="••••••••"
                  />
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.password}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Confirm
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Icon icon="lucide:shield-check" className="text-slate-400 text-lg" />
                  </div>
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="block w-full pl-10 pr-3.5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none"
                    placeholder="••••••••"
                  />
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              * Password must contain at least 8 characters.
            </p>

            <div className="flex items-start pt-1">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  checked={terms}
                  onChange={(event) => setTerms(event.target.checked)}
                  className="h-4 w-4 text-[#4F46E5] focus:ring-[#4F46E5] border-slate-300 dark:border-slate-600 dark:bg-slate-800 rounded cursor-pointer transition-all"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="text-slate-500 dark:text-slate-400">
                  I accept the{' '}
                  <a
                    href="#"
                    className="font-semibold text-slate-700 dark:text-slate-200 hover:text-[#4F46E5] dark:hover:text-[#4F46E5] underline decoration-slate-200"
                  >
                    Terms &amp; Conditions
                  </a>
                  .
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md shadow-indigo-200 dark:shadow-none text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4F46E5] transition-all transform active:scale-[0.98] mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Creating account…' : 'Create Enterprise Account'}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                <span className="bg-white dark:bg-slate-900 px-4 text-slate-400">Already a member?</span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/login"
                className="w-full flex items-center justify-center py-3 px-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                Sign In to SmartStock
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="flex justify-center gap-6 text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Help Center
            </a>
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Contact Sales
            </a>
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Security
            </a>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            title="Toggle dark mode"
          >
            <Icon icon="lucide:sun" className="text-xl block dark:hidden" />
            <Icon icon="lucide:moon" className="text-xl hidden dark:block" />
          </button>
        </div>
      </div>
    </div>
  )
}
