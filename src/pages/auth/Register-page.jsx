// import { useState } from 'react'
// import { Link } from 'react-router-dom'

// function EyeIcon({ hidden }) {
//   return (
//     <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
//       {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
//     </svg>
//   )
// }

// const inputClassName =
//   'h-[47px] w-full rounded-lg border border-[#e5ded6] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#817a73] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]'

// function RegisterPage() {
//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
//       <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
//         <section
//           className="order-2 flex w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:px-[52px]"
//           aria-labelledby="register-title"
//         >
//           <div className="mb-5 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
//             Belly
//           </div>

//           <h1
//             id="register-title"
//             className="font-serif text-[30px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
//           >
//             Create your account
//           </h1>
//           <p className="mb-5 mt-2 text-[14px] leading-[1.5] text-[#77716a]">
//             A little more care starts here.
//           </p>

//         <form onSubmit={(event) => event.preventDefault()}>
//           <label className="mb-1.5 block text-[13px] font-medium" htmlFor="full-name">
//             Full Name
//           </label>
//           <input
//             id="full-name"
//             name="name"
//             type="text"
//             required
//             autoComplete="name"
//             placeholder="Your full name"
//             className={inputClassName}
//           />

//           <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="register-email">
//             Email Address
//           </label>
//           <input
//             id="register-email"
//             name="email"
//             type="email"
//             required
//             autoComplete="email"
//             placeholder="you@example.com"
//             className={inputClassName}
//           />

//           <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="phone">
//             Phone Number
//           </label>
//           <input
//             id="phone"
//             name="phone"
//             type="tel"
//             required
//             autoComplete="tel"
//             placeholder="+1 (555) 000-0000"
//             className={inputClassName}
//           />

//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
//             <div>
//               <label className="mb-1.5 block text-[13px] font-medium" htmlFor="register-password">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="register-password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   minLength={8}
//                   autoComplete="new-password"
//                   placeholder="Create a password"
//                   className={`${inputClassName} pr-12`}
//                 />
//                 <button
//                   type="button"
//                   aria-label={showPassword ? 'Hide password' : 'Show password'}
//                   aria-pressed={showPassword}
//                   onClick={() => setShowPassword((current) => !current)}
//                   className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
//                 >
//                   <EyeIcon hidden={!showPassword} />
//                 </button>
//               </div>
//             </div>

//             <div>
//               <label className="mb-1.5 block text-[13px] font-medium" htmlFor="confirm-password">
//                 Confirm Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="confirm-password"
//                   name="confirmPassword"
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   required
//                   autoComplete="new-password"
//                   placeholder="Re-enter password"
//                   className={`${inputClassName} pr-12`}
//                 />
//                 <button
//                   type="button"
//                   aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
//                   aria-pressed={showConfirmPassword}
//                   onClick={() => setShowConfirmPassword((current) => !current)}
//                   className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
//                 >
//                   <EyeIcon hidden={!showConfirmPassword} />
//                 </button>
//               </div>
//             </div>
//           </div>

//           <label className="mt-[19px] flex cursor-pointer items-start gap-2 text-[12px] leading-[1.5] text-[#77716a]">
//             <input
//               type="checkbox"
//               name="terms"
//               required
//               className="mt-px h-4 w-4 shrink-0 rounded border-[#c9bfb5] accent-[#a75b46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46]"
//             />
//             <span>
//               I agree to the{' '}
//               <a className="font-medium text-[#a44f3a] hover:underline" href="#terms">
//                 Terms of Service
//               </a>{' '}
//               and{' '}
//               <a className="font-medium text-[#a44f3a] hover:underline" href="#privacy">
//                 Privacy Policy
//               </a>
//             </span>
//           </label>

//           <button
//             type="submit"
//             className="mt-5 h-[47px] w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46] active:translate-y-px"
//           >
//             Create Account
//           </button>
//         </form>

//         <p className="mt-[21px] text-center text-[12.5px] text-[#777873]">
//           Already have an account?{' '}
//           <Link className="font-medium text-[#a44f3a] no-underline hover:underline" to="/login">
//             Sign in
//           </Link>
//         </p>
//         </section>

//         <aside
//           className="relative hidden min-h-[650px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
//           aria-label="Salon and self-care feature"
//         >
//           <img
//             src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
//             alt="Warm, elegant salon interior"
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//           <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.08)_0%,rgba(35,25,18,0.02)_34%,rgba(35,25,18,0.78)_100%)]" />

//           <div className="absolute left-0 right-0 top-0 px-9 py-9 text-white">
//             <div className="font-serif text-[26px] font-bold leading-none">Belly</div>
//             <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">Salon &amp; Self-Care</div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
//             <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
//               A little time. All yours.
//             </div>
//             <h2 className="font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
//               Good hair.<br />Great company.
//             </h2>
//             <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
//               Find your people, book your moment, and make a little space for yourself.
//             </p>
//             <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-semibold uppercase tracking-[1.8px]">
//               <span>Care. Down to the details.</span>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>
//   )
// }

// export default RegisterPage


// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'

// function EyeIcon({ hidden }) {
//   return (
//     <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
//       {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
//     </svg>
//   )
// }

// const inputClassName =
//   'h-[47px] w-full rounded-lg border border-[#e5ded6] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#817a73] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]'

// const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '')

// function RegisterPage() {
//   const [fullName, setFullName] = useState('')
//   const [email, setEmail] = useState('')
//   const [phone, setPhone] = useState('')
//   const [password, setPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
//   const [errorMessage, setErrorMessage] = useState('')
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const navigate = useNavigate()

//   const handleSubmit = async (event) => {
//     event.preventDefault()
//     setErrorMessage('')

//     if (password !== confirmPassword) {
//       setErrorMessage('Password and Confirm Password do not match.')
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/register`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Accept': 'application/json',
//         },
//         body: JSON.stringify({
//           full_name: fullName.trim(),
//           email: email.trim(),
//           phone: phone.trim(),
//           password,
//           password_confirmation: confirmPassword,
//         }),
//       })

//       const payload = await response.json().catch(() => ({}))

//       if (!response.ok) {
//         const firstValidationError =
//           payload?.errors && typeof payload.errors === 'object'
//             ? Object.values(payload.errors).flat()[0]
//             : null
//         setErrorMessage(firstValidationError || payload?.message || 'Registration failed.')
//         return
//       }

//       const token = payload?.data?.token ?? payload?.token
//       const user = payload?.data?.user ?? payload?.user
//       const customer = payload?.data?.customer ?? payload?.customer

//       if (token) {
//         localStorage.setItem('auth_token', token)
//       }
//       if (user) {
//         localStorage.setItem('auth_user', JSON.stringify(user))
//       }
//       if (customer) {
//         localStorage.setItem('auth_customer', JSON.stringify(customer))
//       }

//       navigate('/Dashboard')
//     } catch {
//       setErrorMessage('Cannot connect to the server. Please check if the backend is running.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
//       <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
//         <section
//           className="order-2 flex w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:px-[52px]"
//           aria-labelledby="register-title"
//         >
//           <div className="mb-5 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
//             Belly
//           </div>

//           <h1
//             id="register-title"
//             className="font-serif text-[30px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
//           >
//             Create your account
//           </h1>
//           <p className="mb-5 mt-2 text-[14px] leading-[1.5] text-[#77716a]">
//             A little more care starts here.
//           </p>

//           {errorMessage && (
//             <div
//               role="alert"
//               className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
//             >
//               {errorMessage}
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             <label className="mb-1.5 block text-[13px] font-medium" htmlFor="full-name">
//               Full Name
//             </label>
//             <input
//               id="full-name"
//               name="name"
//               type="text"
//               required
//               autoComplete="name"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               placeholder="Your full name"
//               className={inputClassName}
//             />

//             <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="register-email">
//               Email Address
//             </label>
//             <input
//               id="register-email"
//               name="email"
//               type="email"
//               required
//               autoComplete="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//               className={inputClassName}
//             />

//             <label className="mb-1.5 mt-4 block text-[13px] font-medium" htmlFor="phone">
//               Phone Number
//             </label>
//             <input
//               id="phone"
//               name="phone"
//               type="tel"
//               required
//               autoComplete="tel"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               placeholder="+1 (555) 000-0000"
//               className={inputClassName}
//             />

//             <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
//               <div>
//                 <label className="mb-1.5 block text-[13px] font-medium" htmlFor="register-password">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <input
//                     id="register-password"
//                     name="password"
//                     type={showPassword ? 'text' : 'password'}
//                     required
//                     minLength={8}
//                     autoComplete="new-password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="Create a password"
//                     className={`${inputClassName} pr-12`}
//                   />
//                   <button
//                     type="button"
//                     aria-label={showPassword ? 'Hide password' : 'Show password'}
//                     aria-pressed={showPassword}
//                     onClick={() => setShowPassword((current) => !current)}
//                     className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
//                   >
//                     <EyeIcon hidden={!showPassword} />
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-[13px] font-medium" htmlFor="confirm-password">
//                   Confirm Password
//                 </label>
//                 <div className="relative">
//                   <input
//                     id="confirm-password"
//                     name="confirmPassword"
//                     type={showConfirmPassword ? 'text' : 'password'}
//                     required
//                     autoComplete="new-password"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     placeholder="Re-enter password"
//                     className={`${inputClassName} pr-12`}
//                   />
//                   <button
//                     type="button"
//                     aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
//                     aria-pressed={showConfirmPassword}
//                     onClick={() => setShowConfirmPassword((current) => !current)}
//                     className="absolute right-[7px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center rounded text-[#777873] transition hover:text-[#a4513b] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a4513b]"
//                   >
//                     <EyeIcon hidden={!showConfirmPassword} />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <label className="mt-[19px] flex cursor-pointer items-start gap-2 text-[12px] leading-[1.5] text-[#77716a]">
//               <input
//                 type="checkbox"
//                 name="terms"
//                 required
//                 className="mt-px h-4 w-4 shrink-0 rounded border-[#c9bfb5] accent-[#a75b46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46]"
//               />
//               <span>
//                 I agree to the{' '}
//                 <a className="font-medium text-[#a44f3a] hover:underline" href="#terms">
//                   Terms of Service
//                 </a>{' '}
//                 and{' '}
//                 <a className="font-medium text-[#a44f3a] hover:underline" href="#privacy">
//                   Privacy Policy
//                 </a>
//               </span>
//             </label>

//             <button
//               disabled={isSubmitting}
//               type="submit"
//               className="mt-5 h-[47px] w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {isSubmitting ? 'Creating account...' : 'Create Account'}
//             </button>
//           </form>

//           <p className="mt-[21px] text-center text-[12.5px] text-[#777873]">
//             Already have an account?{' '}
//             <Link className="font-medium text-[#a44f3a] no-underline hover:underline" to="/login">
//               Sign in
//             </Link>
//           </p>
//         </section>

//         <aside
//           className="relative hidden min-h-[650px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
//           aria-label="Salon and self-care feature"
//         >
//           <img
//             src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
//             alt="Warm, elegant salon interior"
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//           <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.08)_0%,rgba(35,25,18,0.02)_34%,rgba(35,25,18,0.78)_100%)]" />

//           <div className="absolute left-0 right-0 top-0 px-9 py-9 text-white">
//             <div className="font-serif text-[26px] font-bold leading-none">Belly</div>
//             <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">Salon &amp; Self-Care</div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
//             <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
//               A little time. All yours.
//             </div>
//             <h2 className="font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
//               Good hair.<br />Great company.
//             </h2>
//             <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
//               Find your people, book your moment, and make a little space for yourself.
//             </p>
//             <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-semibold uppercase tracking-[1.8px]">
//               <span>Care. Down to the details.</span>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>
//   )
// }

// export default RegisterPage

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function EyeIcon({ hidden }) {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  );
}

const inputClassName =
  "h-[47px] w-full rounded-lg border border-[#e5ded6] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#817a73] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setErrorMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Password and Confirm Password do not match.");
      return;
    }

    if (!termsAccepted) {
      setErrorMessage("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register({
        name,
        email,
        phone,
        password,
        password_confirmation: confirmPassword,
      });

      if (result.token) {
        navigate(result.redirectTo || "/dashboard", { replace: true });
      } else {
        navigate("/login", {
          replace: true,
          state: { registered: true, email: email.trim() },
        });
      }
    } catch (err) {
      setErrorMessage(err?.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
      <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
        <section
          className="order-2 flex w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:px-[52px]"
          aria-labelledby="register-title"
        >
          <div className="mb-5 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
            Belle
          </div>

          <h1
            id="register-title"
            className="font-serif text-[30px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
          >
            Create your account
          </h1>
          <p className="mb-5 mt-2 text-[14px] leading-[1.5] text-[#77716a]">
            A little more care starts here.
          </p>

          {errorMessage && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label className="mb-1.5 block text-[13px] font-medium" htmlFor="full-name">
              Full Name
            </label>
            <input
              id="full-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+855 12 345 678"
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
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className={`${inputClassName} pr-12`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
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
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className={`${inputClassName} pr-12`}
                  />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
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
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-px h-4 w-4 shrink-0 rounded border-[#c9bfb5] accent-[#a75b46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46]"
              />
              <span>
                I agree to the{" "}
                <a className="font-medium text-[#a44f3a] hover:underline" href="#terms">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="font-medium text-[#a44f3a] hover:underline" href="#privacy">
                  Privacy Policy
                </a>
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 h-[47px] w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a75b46] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-[21px] text-center text-[12.5px] text-[#777873]">
            Already have an account?{" "}
            <Link className="font-medium text-[#a44f3a] no-underline hover:underline" to="/login">
              Sign in
            </Link>
          </p>
        </section>

        <aside
          className="relative hidden min-h-[650px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
          aria-label="Salon and self-care feature"
        >
          <img
            src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
            alt="Warm, elegant salon interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.08)_0%,rgba(35,25,18,0.02)_34%,rgba(35,25,18,0.78)_100%)]" />

          <div className="absolute left-0 right-0 top-0 px-9 py-9 text-white">
            <div className="font-serif text-[26px] font-bold leading-none">Belle</div>
            <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">Salon &amp; Self-Care</div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
            <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
              A little time. All yours.
            </div>
            <h2 className="font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
              Good hair.<br />Great company.
            </h2>
            <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
              Find your people, book your moment, and make a little space for yourself.
            </p>
            <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-semibold uppercase tracking-[1.8px]">
              <span>Care. Down to the details.</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default RegisterPage;