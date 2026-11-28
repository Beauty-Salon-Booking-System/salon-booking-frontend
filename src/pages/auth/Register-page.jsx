import { useState } from 'react'
import { Link } from 'react-router-dom'

function EyeIcon({ hidden }) {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  )
}

const inputClassName =
  'h-[47px] w-full rounded-lg border border-[#e5ded6] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#817a73] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]'

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f4f2] px-3.5 py-6 font-sans text-[#242424] sm:px-5 sm:py-8">
      <section
        className="w-full max-w-[506px] rounded-[17px] border border-[#e8dfd7] bg-white px-5 py-7 sm:px-[31px] sm:py-[31px]"
        aria-labelledby="register-title"
      >
        <div className="mb-1.5 font-serif text-[25px] font-bold leading-7 text-[#a4513b]">
          Belly
        </div>

        <h1
          id="register-title"
          className="font-serif text-[27px] font-bold leading-[1.2] tracking-[-1.2px] text-[#202124] sm:text-[29px]"
        >
          Create your account
        </h1>
        <p className="mb-[21px] mt-2 text-[14px] leading-[1.5] text-[#77716a]">
          A little more care starts here.
        </p>

        <form onSubmit={(event) => event.preventDefault()}>
          <label className="mb-1.5 block text-[13px] font-medium" htmlFor="full-name">
            Full Name
          </label>
          <input
            id="full-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClassName}
          />

          <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="register-email">
            Email Address
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClassName}
          />

          <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            className={inputClassName}
          />

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium" htmlFor="register-password">
                Password
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className={`${inputClassName} pr-12`}
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
                >
                  <EyeIcon hidden={!showPassword} />
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-medium" htmlFor="confirm-password">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  className={`${inputClassName} pr-12`}
                />
                <button
                  type="button"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  aria-pressed={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
                >
                  <EyeIcon hidden={!showConfirmPassword} />
                </button>
              </div>
            </div>
          </div>

          <label className="mt-[19px] flex cursor-pointer items-start gap-2 text-[12px] leading-[1.5] text-[#77716a]">
            <input
              type="checkbox"
              name="terms"
              required
              className="mt-px h-4 w-4 shrink-0 rounded border-[#c9bfb5] accent-[#a75b46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46]"
            />
            <span>
              I agree to the{' '}
              <a className="font-medium text-[#a44f3a] hover:underline" href="#terms">
                Terms of Service
              </a>{' '}
              and{' '}
              <a className="font-medium text-[#a44f3a] hover:underline" href="#privacy">
                Privacy Policy
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="mt-5 h-[47px] w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46] active:translate-y-px"
          >
            Create Account
          </button>
        </form>

        <p className="mt-[21px] text-center text-[12.5px] text-[#777873]">
          Already have an account?{' '}
          <Link className="font-medium text-[#a44f3a] no-underline hover:underline" to="/login">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage