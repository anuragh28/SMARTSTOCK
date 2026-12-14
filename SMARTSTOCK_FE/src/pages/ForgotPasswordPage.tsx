import { useState, type FormEvent } from 'react'
import { Icon } from '@iconify/react'
import { Link } from 'react-router-dom'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-300">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-[440px]">
          <div className="flex justify-center mb-10">
            <Link to="/login" className="flex items-center gap-3">
              <div className="bg-[#4F46E5] w-11 h-11 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Icon icon="lucide:package-check" className="text-white text-2xl" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                SmartStock<span className="text-[#4F46E5]">.</span>
              </span>
            </Link>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 p-8 md:p-10 auth-card transition-all">
            <div className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
              <Icon icon="lucide:info" className="mt-0.5 text-base shrink-0" />
              <span>Preview only — the password-reset API arrives in Phase 2. No email is sent yet.</span>
            </div>

            {!submitted ? (
              <div>
                <div className="mb-8 text-center">
                  <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/30 text-[#4F46E5] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon icon="lucide:key-round" className="text-2xl" />
                  </div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                    Forgot password?
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Enter your work email and we&apos;ll send you a link to reset your account password.
                  </p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label
                      htmlFor="email-address"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Work Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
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
                        className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm"
                        placeholder="alex.rivera@smartstock.io"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex justify-center py-4 px-4 rounded-2xl shadow-lg shadow-indigo-500/20 text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] focus:outline-none transition-all transform active:scale-[0.98]"
                  >
                    Send Reset Link
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-2 success-checkmark">
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-[#10B981] rounded-full flex items-center justify-center mx-auto mb-8">
                  <Icon icon="lucide:check-circle-2" className="text-4xl" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                  Check your email
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-10">
                  A password reset link would be sent to{' '}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{email}</span> once the
                  reset API is implemented.
                </p>
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full flex justify-center py-4 px-4 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                  >
                    Use a different email
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                <Icon icon="lucide:arrow-left" className="text-lg" />
                Back to login
              </Link>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-8 text-[12px] text-slate-400 dark:text-slate-500 font-semibold">
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Help Center
            </a>
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-[#4F46E5] transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
