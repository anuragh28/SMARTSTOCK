import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Icon } from '@iconify/react'
import { Link } from 'react-router-dom'

const STEPS = [
  { label: 'Verification', icon: '1' },
  { label: 'Security Code', icon: '2' },
  { label: 'New Access', icon: '3' },
]

export default function ResetPasswordPage() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''))
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const otpRefs = useRef<Array<HTMLInputElement | null>>([])

  function handleOtpChange(index: number, value: string) {
    if (!/^\d?$/.test(value)) {
      return
    }

    const next = [...otp]
    next[index] = value
    setOtp(next)

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep(2)
  }

  function handleVerify() {
    if (otp.some((digit) => digit === '')) {
      setError('Enter all 6 digits to continue.')
      return
    }
    setError(null)
    setStep(3)
  }

  function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setError(null)
    setDone(true)
  }

  return (
    <div className="bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-200">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-[480px]">
          <div className="flex justify-center mb-10">
            <div className="flex items-center gap-3">
              <div className="bg-[#4F46E5] w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                <Icon icon="lucide:shield-check" className="text-white text-2xl" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                SmartStock <span className="text-[#4F46E5] font-black">ERP</span>
              </span>
            </div>
          </div>

          {!done && (
            <div className="flex items-center justify-center mb-10 px-4">
              <div className="flex items-center w-full">
                {STEPS.map((item, index) => {
                  const number = index + 1
                  const isActive = step >= number
                  const isCurrent = step === number

                  return (
                    <div key={item.label} className="contents">
                      <div className="flex flex-col items-center flex-1">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                            isActive
                              ? 'bg-[#4F46E5] text-white ring-4 ring-indigo-50 dark:ring-indigo-950/30'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {number}
                        </div>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider mt-3 ${
                            isCurrent || isActive
                              ? 'text-[#4F46E5]'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      {index < STEPS.length - 1 && (
                        <div
                          className={`h-[2px] flex-1 mb-8 ${
                            step > number ? 'bg-[#4F46E5]' : 'bg-slate-100 dark:bg-slate-800'
                          }`}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 p-10 auth-card">
            <div className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
              <Icon icon="lucide:info" className="mt-0.5 text-base shrink-0" />
              <span>UI preview — the OTP reset API is part of Phase 2, so no password is changed.</span>
            </div>

            {error && (
              <div className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                <Icon icon="lucide:alert-circle" className="mt-0.5 text-lg shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {done ? (
              <div className="text-center py-4 success-checkmark">
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-[#10B981] rounded-full flex items-center justify-center mx-auto mb-8">
                  <Icon icon="lucide:check-circle-2" className="text-4xl" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                  Credentials ready
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">
                  This is where the reset would complete. Sign in with your existing password until Phase 2
                  wires the reset endpoints.
                </p>
                <Link
                  to="/login"
                  className="w-full flex justify-center py-4 px-4 rounded-2xl shadow-md text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] transition-all"
                >
                  Return to ERP Login
                </Link>
              </div>
            ) : (
              <>
                {step === 1 && (
                  <div className="animate-fade-in">
                    <div className="mb-8 text-center">
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                        Reset Password
                      </h1>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Secure your enterprise account. Enter your company email to receive a recovery token.
                      </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleEmailSubmit}>
                      <div>
                        <label
                          htmlFor="reset-email"
                          className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                        >
                          Corporate Email Address
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Icon icon="lucide:mail" className="text-slate-400 text-lg" />
                          </div>
                          <input
                            id="reset-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm outline-none"
                            placeholder="employee@smartstock.com"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-2xl shadow-md shadow-indigo-100 dark:shadow-none text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all transform active:scale-[0.98]"
                      >
                        Generate Recovery Code
                        <Icon icon="lucide:arrow-right" />
                      </button>
                    </form>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-in">
                    <div className="mb-8 text-center">
                      <div className="mx-auto w-14 h-14 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center mb-4">
                        <Icon icon="lucide:fingerprint" className="text-[#4F46E5] text-2xl" />
                      </div>
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                        Auth Verification
                      </h1>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Enter the 6-digit code sent to{' '}
                        <span className="font-bold text-slate-900 dark:text-slate-200">{email}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-6 gap-3 mb-8">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          ref={(element) => {
                            otpRefs.current[index] = element
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(event) => handleOtpChange(index, event.target.value)}
                          onKeyDown={(event) => handleOtpKeyDown(index, event)}
                          className="otp-input w-full h-14 border border-slate-200 dark:border-slate-700 rounded-2xl text-center text-xl font-bold bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800"
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleVerify}
                      className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-md text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] transition-all"
                    >
                      Verify System Code
                    </button>

                    <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      Code not received?{' '}
                      <button
                        type="button"
                        disabled
                        title="Resend arrives with Phase 2"
                        className="font-bold text-[#4F46E5] hover:underline opacity-60 cursor-not-allowed"
                      >
                        Resend via Email
                      </button>
                    </p>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-fade-in">
                    <div className="mb-8 text-center">
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                        Establish New Access
                      </h1>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Create a robust password to maintain system integrity.
                      </p>
                    </div>

                    <form className="space-y-6" onSubmit={handlePasswordSubmit}>
                      <div>
                        <label
                          htmlFor="new-password"
                          className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                        >
                          New Password
                        </label>
                        <input
                          id="new-password"
                          type="password"
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={newPassword}
                          onChange={(event) => setNewPassword(event.target.value)}
                          className="block w-full px-4 py-3.5 border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-800 transition-all"
                          placeholder="••••••••"
                        />
                        <div className="mt-3 flex gap-1.5">
                          {[0, 1, 2, 3].map((index) => (
                            <div
                              key={index}
                              className={`h-1.5 flex-1 rounded-full ${
                                newPassword.length > index * 3
                                  ? 'bg-[#10B981]'
                                  : 'bg-slate-200 dark:bg-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-[11px] font-bold text-[#10B981] uppercase">Strong Security</p>
                          <p className="text-[11px] text-slate-400">Min 8 characters</p>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="confirm-new-password"
                          className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                        >
                          Confirm Password
                        </label>
                        <input
                          id="confirm-new-password"
                          type="password"
                          autoComplete="new-password"
                          required
                          minLength={8}
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          className="block w-full px-4 py-3.5 border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-800 transition-all"
                          placeholder="••••••••"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-md text-sm font-bold text-white bg-[#4F46E5] hover:bg-[#4338CA] transition-all"
                      >
                        Update Credentials
                      </button>
                    </form>
                  </div>
                )}
              </>
            )}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Account access recovered?{' '}
            <Link to="/login" className="font-bold text-[#4F46E5] hover:text-[#4338CA] transition-colors">
              Return to ERP Login
            </Link>
          </p>

          <div className="mt-12 flex justify-center gap-8 text-[11px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              IT Support
            </a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
