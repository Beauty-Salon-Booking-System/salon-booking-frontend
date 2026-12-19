// import { useState } from "react";
// import { Link, useNavigate, useSearchParams } from "react-router-dom";
// import { homeFor, setAuth } from "../../utils/auth";

// function GoogleIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
//       <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.32 2.98-7.35Z" />
//       <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A10 10 0 0 0 12 22Z" />
//       <path fill="#FBBC05" d="M6.4 13.91A6 6 0 0 1 6.08 12c0-.66.11-1.31.32-1.91V7.5H3.06A10 10 0 0 0 2 12c0 1.62.39 3.16 1.06 4.5l3.34-2.59Z" />
//       <path fill="#EA4335" d="M12 6.01c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.94 5.5l3.34 2.59C7.19 7.73 9.4 6.01 12 6.01Z" />
//     </svg>
//   )
// }

// function FacebookIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
//       <circle cx="12" cy="12" r="10" fill="#1877F2" />
//       <path fill="#fff" d="M13.55 20v-7.05h2.37l.36-2.75h-2.73V8.37c0-.8.22-1.34 1.37-1.34h1.47V4.56a19.7 19.7 0 0 0-2.14-.11c-2.12 0-3.57 1.29-3.57 3.66v2.09H8.3v2.75h2.38V20h2.87Z" />
//     </svg>
//   )
// }

// function EyeIcon({ hidden }) {
//   return (
//     <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
//       {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
//     </svg>
//   )
// }

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:8000/api"
// ).replace(/\/+$/, "");

// const OAUTH_ERRORS = {
//   oauth_failed: "Social sign in failed. Please try again.",
//   no_email: "Your account did not share an email. Please try again.",
// };

// function SpinnerIcon() {
//   return (
//     <svg
//       className="h-4 w-4 animate-spin text-[#a75b46]"
//       viewBox="0 0 24 24"
//       aria-hidden="true"
//     >
//       <circle
//         className="opacity-25"
//         cx="12"
//         cy="12"
//         r="10"
//         stroke="currentColor"
//         strokeWidth="3"
//         fill="none"
//       />
//       <path
//         className="opacity-75"
//         fill="currentColor"
//         d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
//       />
//     </svg>
//   );
// }

// function DesignLogin() {
//   const [searchParams] = useSearchParams();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [errorMessage, setErrorMessage] = useState(
//     OAUTH_ERRORS[searchParams.get("error")] || "",
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [socialProvider, setSocialProvider] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (isSubmitting || socialProvider) return;
//     setErrorMessage("");
//     setIsSubmitting(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           email: email.trim(),
//           password,
//         }),
//       });

//       const payload = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         const firstValidationError =
//           payload?.errors && typeof payload.errors === "object"
//             ? Object.values(payload.errors).flat()[0]
//             : null;
//         setErrorMessage(
//           firstValidationError ||
//             payload?.message ||
//             "Invalid email or password.",
//         );
//         return;
//       }

//       const token = payload?.data?.token ?? payload?.token;
//       const user = payload?.data?.user ?? payload?.user;

//       if (!token) {
//         setErrorMessage(
//           "Login succeeded, but no token was returned by the server.",
//         );
//         return;
//       }

//       setAuth(token, user);
//       navigate(homeFor(user?.role), { replace: true });
//     } catch {
//       setErrorMessage(
//         "Cannot connect to the server. Please check if the backend is running.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleSocialLogin = async (provider) => {
//     if (socialProvider || isSubmitting) return;
//     setErrorMessage("");
//     setSocialProvider(provider);

//     try {
//       const res = await fetch(`${API_BASE_URL}/auth/${provider}/redirect`, {
//         headers: { Accept: "application/json" },
//       });
//       const data = await res.json().catch(() => ({}));

//       if (res.ok && data?.url) {
//         window.location.href = data.url;
//         return;
//       }

//       setErrorMessage(
//         data?.message || `Unable to start ${provider} sign in.`,
//       );
//       setSocialProvider(null);
//     } catch {
//       setErrorMessage("Cannot connect to the server.");
//       setSocialProvider(null);
//     }
//   };

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
//       <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
//         <section
//           className="order-2 flex min-h-[620px] w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:order-2 lg:px-[52px]"
//           aria-labelledby="login-title"
//         >
//           <div className="mb-7 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
//             Belly
//           </div>

//           <h1
//             id="login-title"
//             className="mb-2 font-serif text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
//           >
//             Welcome back
//           </h1>

//           <p className="mb-7 text-[14px] leading-[1.55] text-[#686762]">
//             Sign in to manage bookings, schedules, or your account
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
//             <label
//               className="mb-1.5 block text-[13px] font-semibold text-[#41413d]"
//               htmlFor="email"
//             >
//               Email address
//             </label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               required
//               autoComplete="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//               className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
//             />

//             <label
//               className="mb-1.5 mt-4 block text-[13px] font-semibold text-[#41413d]"
//               htmlFor="password"
//             >
//               Password
//             </label>
//             <div className="relative">
//               <input
//                 id="password"
//                 name="password"
//                 type={showPassword ? "text" : "password"}
//                 required
//                 autoComplete="current-password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 pr-12 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
//               />
//               <button
//                 type="button"
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 aria-pressed={showPassword}
//                 onClick={() => setShowPassword((current) => !current)}
//                 className="absolute right-[10px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center text-[#777873]"
//               >
//                 <EyeIcon hidden={!showPassword} />
//               </button>
//             </div>

//             <div className="my-3 flex items-center justify-between text-[12.5px]">
//               <label className="inline-flex cursor-pointer items-center gap-2 text-[#777773]">
//                 <input type="checkbox" name="remember" className="peer sr-only" />
//                 <span
//                   className="relative h-4 w-4 rounded-[3px] border border-[#aaa9a5] bg-white peer-checked:border-[#2f8f46] peer-checked:before:absolute peer-checked:before:left-[5px] peer-checked:before:top-[1px] peer-checked:before:h-[9px] peer-checked:before:w-[5px] peer-checked:before:rotate-45 peer-checked:before:border-r-2 peer-checked:before:border-b-2 peer-checked:before:border-[#2f8f46] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2f8f46]"
//                   aria-hidden="true"
//                 />
//                 <span>Remember me</span>
//               </label>
//               <a
//                 className="font-medium text-[#a44f3a] no-underline hover:underline"
//                 href="#forgot-password"
//               >
//                 Forgot password?
//               </a>
//             </div>

//             <button
//               disabled={isSubmitting || Boolean(socialProvider)}
//               type="submit"
//               className="mt-1 h-12 w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {isSubmitting ? "Signing in..." : "Sign in"}
//             </button>
//           </form>

//           <div className="flex h-[43px] items-center text-[12.5px] text-[#777873] before:h-px before:flex-1 before:bg-[#ecece8] after:h-px after:flex-1 after:bg-[#ecece8]">
//             <span className="px-[11px]">or</span>
//           </div>

//           <div className="grid grid-cols-2 gap-[11px]">
//             <button
//               type="button"
//               disabled={Boolean(socialProvider) || isSubmitting}
//               aria-busy={socialProvider === "google"}
//               onClick={() => handleSocialLogin("google")}
//               className={`flex h-[47px] items-center justify-center gap-2 rounded-lg border text-[14px] font-semibold text-[#242424] transition-all duration-150 active:translate-y-0 active:shadow-[0_8px_20px_rgba(36,36,36,0.16)] disabled:cursor-not-allowed ${
//                 socialProvider === "google"
//                   ? "-translate-y-[1px] border-[#a75b46] bg-[#faf5f3] shadow-[0_8px_22px_rgba(167,91,70,0.25)] ring-[3px] ring-[#a95b4526]"
//                   : "border-[#dddcd7] bg-white shadow-[0_2px_6px_rgba(36,36,36,0.05)] hover:-translate-y-[1px] hover:border-[#bcbcb6] hover:bg-[#fdfdfc] hover:shadow-[0_6px_14px_rgba(36,36,36,0.1)] disabled:opacity-60"
//               }`}
//             >
//               {socialProvider === "google" ? (
//                 <>
//                   <SpinnerIcon />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <GoogleIcon />
//                   <span>Google</span>
//                 </>
//               )}
//             </button>
//             <button
//               type="button"
//               disabled={Boolean(socialProvider) || isSubmitting}
//               aria-busy={socialProvider === "facebook"}
//               onClick={() => handleSocialLogin("facebook")}
//               className={`flex h-[47px] items-center justify-center gap-2 rounded-lg border text-[14px] font-semibold text-[#242424] transition-all duration-150 active:translate-y-0 active:shadow-[0_8px_20px_rgba(36,36,36,0.16)] disabled:cursor-not-allowed ${
//                 socialProvider === "facebook"
//                   ? "-translate-y-[1px] border-[#a75b46] bg-[#faf5f3] shadow-[0_8px_22px_rgba(167,91,70,0.25)] ring-[3px] ring-[#a95b4526]"
//                   : "border-[#dddcd7] bg-white shadow-[0_2px_6px_rgba(36,36,36,0.05)] hover:-translate-y-[1px] hover:border-[#bcbcb6] hover:bg-[#fdfdfc] hover:shadow-[0_6px_14px_rgba(36,36,36,0.1)] disabled:opacity-60"
//               }`}
//             >
//               {socialProvider === "facebook" ? (
//                 <>
//                   <SpinnerIcon />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <FacebookIcon />
//                   <span>Facebook</span>
//                 </>
//               )}
//             </button>
//           </div>

//           <p className="mt-[22px] text-center text-[12.5px] text-[#777873]">
//             Don&apos;t have an account?{' '}
//             <Link
//               className="font-medium text-[#a44f3a] no-underline hover:underline"
//               to="/register"
//             >
//               Create Account
//             </Link>
//           </p>
//         </section>

//         <aside
//           className="relative hidden min-h-[620px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
//           aria-label="Salon and self-care feature"
//         >
//           <img
//             src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
//             alt="Warm, elegant salon interior"
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//           <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.12)_0%,rgba(35,25,18,0.04)_34%,rgba(35,25,18,0.78)_100%)]" />

//           <div className="absolute left-0 right-0 top-0 flex items-start justify-between px-9 py-9 text-white">
//             <div>
//               <div className="font-serif text-[26px] font-bold leading-none">Belly</div>
//               <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">Salon &amp; Self-Care</div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
//             <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
//               Your next chapter in self-care
//             </div>
//             <h2 className="max-w-[520px] font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
//               Beautiful moments,<br />beautifully managed.
//             </h2>
//             <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
//               Your appointments, your team, your time.<br />
//               A calmer way to bring it all together.
//             </p>
//             <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-semibold uppercase tracking-[1.8px]">
//               <span>Care. Down to the details.</span>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>
//   );
// }

// export default DesignLogin;


// import { useState } from "react";
// import { Link, useNavigate, useSearchParams } from "react-router-dom";

// function GoogleIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
//       <path
//         fill="#4285F4"
//         d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.32 2.98-7.35Z"
//       />
//       <path
//         fill="#34A853"
//         d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A10 10 0 0 0 12 22Z"
//       />
//       <path
//         fill="#FBBC05"
//         d="M6.4 13.91A6 6 0 0 1 6.08 12c0-.66.11-1.31.32-1.91V7.5H3.06A10 10 0 0 0 2 12c0 1.62.39 3.16 1.06 4.5l3.34-2.59Z"
//       />
//       <path
//         fill="#EA4335"
//         d="M12 6.01c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.94 5.5l3.34 2.59C7.19 7.73 9.4 6.01 12 6.01Z"
//       />
//     </svg>
//   );
// }

// function FacebookIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
//       <circle cx="12" cy="12" r="10" fill="#1877F2" />
//       <path
//         fill="#fff"
//         d="M13.55 20v-7.05h2.37l.36-2.75h-2.73V8.37c0-.8.22-1.34 1.37-1.34h1.47V4.56a19.7 19.7 0 0 0-2.14-.11c-2.12 0-3.57 1.29-3.57 3.66v2.09H8.3v2.75h2.38V20h2.87Z"
//       />
//     </svg>
//   );
// }

// function EyeIcon({ hidden }) {
//   return (
//     <svg
//       className="h-[18px] w-[18px]"
//       viewBox="0 0 24 24"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path
//         d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"
//         stroke="currentColor"
//         strokeWidth="1.8"
//       />
//       <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
//       {hidden && (
//         <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />
//       )}
//     </svg>
//   );
// }

// function SpinnerIcon() {
//   return (
//     <svg
//       className="h-4 w-4 animate-spin text-[#a75b46]"
//       viewBox="0 0 24 24"
//       fill="none"
//       aria-hidden="true"
//     >
//       <circle
//         className="opacity-25"
//         cx="12"
//         cy="12"
//         r="10"
//         stroke="currentColor"
//         strokeWidth="3"
//       />
//       <path
//         className="opacity-75"
//         fill="currentColor"
//         d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
//       />
//     </svg>
//   );
// }

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:8000/api"
// ).replace(/\/+$/, "");

// const OAUTH_ERRORS = {
//   oauth_failed: "Social sign in failed. Please try again.",
//   no_email: "Your account did not share an email. Please try again.",
// };

// function DesignLogin() {
//   const [searchParams] = useSearchParams();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [errorMessage, setErrorMessage] = useState(
//     OAUTH_ERRORS[searchParams.get("error")] || "",
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [socialProvider, setSocialProvider] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (isSubmitting || socialProvider) return;
//     setErrorMessage("");
//     setIsSubmitting(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           email: email.trim(),
//           password,
//         }),
//       });

//       const payload = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         const firstValidationError =
//           payload?.errors && typeof payload.errors === "object"
//             ? Object.values(payload.errors).flat()[0]
//             : null;
//         setErrorMessage(
//           firstValidationError ||
//             payload?.message ||
//             "Invalid email or password.",
//         );
//         return;
//       }

//       const token = payload?.data?.token ?? payload?.token;
//       const user = payload?.data?.user ?? payload?.user;

//       if (!token) {
//         setErrorMessage(
//           "Login succeeded, but no token was returned by the server.",
//         );
//         return;
//       }

//       localStorage.setItem("auth_token", token);
//       if (user) {
//         localStorage.setItem("auth_user", JSON.stringify(user));
//       }

//       navigate("/dashboard");
//     } catch {
//       setErrorMessage(
//         "Cannot connect to the server. Please check if the backend is running.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleSocialLogin = async (provider) => {
//     if (socialProvider || isSubmitting) return;
//     setErrorMessage("");
//     setSocialProvider(provider);

//     try {
//       const res = await fetch(`${API_BASE_URL}/auth/${provider}/redirect`, {
//         headers: { Accept: "application/json" },
//       });
//       const data = await res.json().catch(() => ({}));

//       if (res.ok && data?.url) {
//         window.location.href = data.url;
//         return;
//       }

//       setErrorMessage(
//         data?.message || `Unable to start ${provider} sign in.`,
//       );
//       setSocialProvider(null);
//     } catch {
//       setErrorMessage("Cannot connect to the server.");
//       setSocialProvider(null);
//     }
//   };

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
//       <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
//         <section
//           className="order-2 flex min-h-[620px] w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:order-2 lg:px-[52px]"
//           aria-labelledby="login-title"
//         >
//           <div className="mb-7 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
//             Belly
//           </div>

//           <h1
//             id="login-title"
//             className="mb-2 font-serif text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
//           >
//             Welcome back
//           </h1>

//           <p className="mb-7 text-[14px] leading-[1.55] text-[#686762]">
//             Sign in to manage bookings, schedules, or your account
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
//             <label
//               className="mb-1.5 block text-[13px] font-semibold text-[#41413d]"
//               htmlFor="email"
//             >
//               Email address
//             </label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               required
//               autoComplete="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//               className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
//             />

//             <label
//               className="mb-1.5 mt-4 block text-[13px] font-semibold text-[#41413d]"
//               htmlFor="password"
//             >
//               Password
//             </label>
//             <div className="relative">
//               <input
//                 id="password"
//                 name="password"
//                 type={showPassword ? "text" : "password"}
//                 required
//                 autoComplete="current-password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 pr-12 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
//               />
//               <button
//                 type="button"
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 aria-pressed={showPassword}
//                 onClick={() => setShowPassword((current) => !current)}
//                 className="absolute right-[10px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center text-[#777873]"
//               >
//                 <EyeIcon hidden={!showPassword} />
//               </button>
//             </div>

//             <div className="my-3 flex items-center justify-between text-[12.5px]">
//               <label className="inline-flex cursor-pointer items-center gap-2 text-[#777773]">
//                 <input
//                   type="checkbox"
//                   name="remember"
//                   className="peer sr-only"
//                 />
//                 <span
//                   className="relative h-4 w-4 rounded-[3px] border border-[#aaa9a5] bg-white peer-checked:border-[#2f8f46] peer-checked:before:absolute peer-checked:before:left-[5px] peer-checked:before:top-[1px] peer-checked:before:h-[9px] peer-checked:before:w-[5px] peer-checked:before:rotate-45 peer-checked:before:border-r-2 peer-checked:before:border-b-2 peer-checked:before:border-[#2f8f46] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2f8f46]"
//                   aria-hidden="true"
//                 />
//                 <span>Remember me</span>
//               </label>
//               <a
//                 className="font-medium text-[#a44f3a] no-underline hover:underline"
//                 href="#forgot-password"
//               >
//                 Forgot password?
//               </a>
//             </div>

//             <button
//               disabled={isSubmitting || Boolean(socialProvider)}
//               type="submit"
//               className="mt-1 h-12 w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {isSubmitting ? "Signing in..." : "Sign in"}
//             </button>
//           </form>

//           <div className="flex h-[43px] items-center text-[12.5px] text-[#777873] before:h-px before:flex-1 before:bg-[#ecece8] after:h-px after:flex-1 after:bg-[#ecece8]">
//             <span className="px-[11px]">or</span>
//           </div>

//           <div className="grid grid-cols-2 gap-[11px]">
//             <button
//               type="button"
//               disabled={Boolean(socialProvider) || isSubmitting}
//               aria-busy={socialProvider === "google"}
//               onClick={() => handleSocialLogin("google")}
//               className={`flex h-[47px] items-center justify-center gap-2 rounded-lg border text-[14px] font-semibold text-[#242424] transition-all duration-150 active:translate-y-0 active:shadow-[0_8px_20px_rgba(36,36,36,0.16)] disabled:cursor-not-allowed ${
//                 socialProvider === "google"
//                   ? "-translate-y-[1px] border-[#a75b46] bg-[#faf5f3] shadow-[0_8px_22px_rgba(167,91,70,0.25)] ring-[3px] ring-[#a95b4526]"
//                   : "border-[#dddcd7] bg-white shadow-[0_2px_6px_rgba(36,36,36,0.05)] hover:-translate-y-[1px] hover:border-[#bcbcb6] hover:bg-[#fdfdfc] hover:shadow-[0_6px_14px_rgba(36,36,36,0.1)] disabled:opacity-60"
//               }`}
//             >
//               {socialProvider === "google" ? (
//                 <>
//                   <SpinnerIcon />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <GoogleIcon />
//                   <span>Google</span>
//                 </>
//               )}
//             </button>

//             <button
//               type="button"
//               disabled={Boolean(socialProvider) || isSubmitting}
//               aria-busy={socialProvider === "facebook"}
//               onClick={() => handleSocialLogin("facebook")}
//               className={`flex h-[47px] items-center justify-center gap-2 rounded-lg border text-[14px] font-semibold text-[#242424] transition-all duration-150 active:translate-y-0 active:shadow-[0_8px_20px_rgba(36,36,36,0.16)] disabled:cursor-not-allowed ${
//                 socialProvider === "facebook"
//                   ? "-translate-y-[1px] border-[#a75b46] bg-[#faf5f3] shadow-[0_8px_22px_rgba(167,91,70,0.25)] ring-[3px] ring-[#a95b4526]"
//                   : "border-[#dddcd7] bg-white shadow-[0_2px_6px_rgba(36,36,36,0.05)] hover:-translate-y-[1px] hover:border-[#bcbcb6] hover:bg-[#fdfdfc] hover:shadow-[0_6px_14px_rgba(36,36,36,0.1)] disabled:opacity-60"
//               }`}
//             >
//               {socialProvider === "facebook" ? (
//                 <>
//                   <SpinnerIcon />
//                   <span>Redirecting...</span>
//                 </>
//               ) : (
//                 <>
//                   <FacebookIcon />
//                   <span>Facebook</span>
//                 </>
//               )}
//             </button>
//           </div>

//           <p className="mt-[22px] text-center text-[12.5px] text-[#777873]">
//             Don&apos;t have an account?{" "}
//             <Link
//               className="font-medium text-[#a44f3a] no-underline hover:underline"
//               to="/register"
//             >
//               Create Account
//             </Link>
//           </p>
//         </section>

//         <aside
//           className="relative hidden min-h-[620px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
//           aria-label="Salon and self-care feature"
//         >
//           <img
//             src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
//             alt="Warm, elegant salon interior"
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//           <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.12)_0%,rgba(35,25,18,0.04)_34%,rgba(35,25,18,0.78)_100%)]" />

//           <div className="absolute left-0 right-0 top-0 flex items-start justify-between px-9 py-9 text-white">
//             <div>
//               <div className="font-serif text-[26px] font-bold leading-none">
//                 Belly
//               </div>
//               <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">
//                 Salon &amp; Self-Care
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
//             <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
//               Your next chapter in self-care
//             </div>
//             <h2 className="max-w-[520px] font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
//               Beautiful moments,
//               <br />
//               beautifully managed.
//             </h2>
//             <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
//               Your appointments, your team, your time.
//               <br />A calmer way to bring it all together.
//             </p>
//             <div className="mt-8 flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-semibold uppercase tracking-[1.8px]">
//               <span>Care. Down to the details.</span>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>
//   );
// }

// export default DesignLogin;

import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.32 2.98-7.35Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 13.91A6 6 0 0 1 6.08 12c0-.66.11-1.31.32-1.91V7.5H3.06A10 10 0 0 0 2 12c0 1.62.39 3.16 1.06 4.5l3.34-2.59Z" />
      <path fill="#EA4335" d="M12 6.01c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.94 5.5l3.34 2.59C7.19 7.73 9.4 6.01 12 6.01Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path fill="#fff" d="M13.55 20v-7.05h2.37l.36-2.75h-2.73V8.37c0-.8.22-1.34 1.37-1.34h1.47V4.56a19.7 19.7 0 0 0-2.14-.11c-2.12 0-3.57 1.29-3.57 3.66v2.09H8.3v2.75h2.38V20h2.87Z" />
    </svg>
  );
}

function EyeIcon({ hidden }) {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      {hidden && <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  );
}

const OAUTH_ERRORS = {
  oauth_failed: "Social sign in failed. Please try again.",
  no_email: "Your account did not share an email. Please try again.",
};

function SpinnerIcon() {
  return (
    <svg className="h-4 w-4 animate-spin text-[#a75b46]" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z" />
    </svg>
  );
}

function DesignLogin() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    OAUTH_ERRORS[searchParams.get("error")] || ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [socialProvider, setSocialProvider] = useState(null);

  const { login, startSocialLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || socialProvider) return;
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const result = await login({ email, password });
      navigate(result.redirectTo || "/dashboard", { replace: true });
    } catch (err) {
      setErrorMessage(err?.message || "Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    if (socialProvider || isSubmitting) return;
    setErrorMessage("");
    setSocialProvider(provider);

    try {
      await startSocialLogin(provider);
    } catch (err) {
      setErrorMessage(err?.message || `Unable to start ${provider} sign in.`);
      setSocialProvider(null);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
      <div className="grid w-full max-w-[1120px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_18px_60px_rgba(74,58,45,0.14)] lg:grid-cols-[57%_43%]">
        <section
          className="order-2 flex min-h-[620px] w-full flex-col justify-center bg-white px-6 py-8 sm:px-12 lg:order-2 lg:px-[52px]"
          aria-labelledby="login-title"
        >
          <div className="mb-7 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
            Belle
          </div>

          <h1
            id="login-title"
            className="mb-2 font-serif text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#202124]"
          >
            Welcome back
          </h1>

          <p className="mb-7 text-[14px] leading-[1.55] text-[#686762]">
            Sign in to manage bookings, schedules, or your account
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
            <label className="mb-1.5 block text-[13px] font-semibold text-[#41413d]" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
            />

            <label className="mb-1.5 mt-4 block text-[13px] font-semibold text-[#41413d]" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 pr-12 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-[10px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 place-items-center text-[#777873]"
              >
                <EyeIcon hidden={!showPassword} />
              </button>
            </div>

            <div className="my-3 flex items-center justify-between text-[12.5px]">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[#777773]">
                <input type="checkbox" name="remember" className="peer sr-only" />
                <span
                  className="relative h-4 w-4 rounded-[3px] border border-[#aaa9a5] bg-white peer-checked:border-[#2f8f46] peer-checked:before:absolute peer-checked:before:left-[5px] peer-checked:before:top-[1px] peer-checked:before:h-[9px] peer-checked:before:w-[5px] peer-checked:before:rotate-45 peer-checked:before:border-r-2 peer-checked:before:border-b-2 peer-checked:before:border-[#2f8f46] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2f8f46]"
                  aria-hidden="true"
                />
                <span>Remember me</span>
              </label>
              <a className="font-medium text-[#a44f3a] no-underline hover:underline" href="#forgot-password">
                Forgot password?
              </a>
            </div>

            <button
              disabled={isSubmitting || Boolean(socialProvider)}
              type="submit"
              className="mt-1 h-12 w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="flex h-[43px] items-center text-[12.5px] text-[#777873] before:h-px before:flex-1 before:bg-[#ecece8] after:h-px after:flex-1 after:bg-[#ecece8]">
            <span className="px-[11px]">or</span>
          </div>

          <div className="grid grid-cols-2 gap-[11px]">
            <button
              type="button"
              disabled={Boolean(socialProvider) || isSubmitting}
              aria-busy={socialProvider === "google"}
              onClick={() => handleSocialLogin("google")}
              className="flex h-[47px] items-center justify-center gap-2 rounded-lg border border-[#dddcd7] bg-white text-[14px] font-semibold text-[#242424] transition hover:border-[#bcbcb6] hover:bg-[#fdfdfc] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {socialProvider === "google" ? (
                <>
                  <SpinnerIcon />
                  <span>Redirecting...</span>
                </>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Google</span>
                </>
              )}
            </button>
            <button
              type="button"
              disabled={Boolean(socialProvider) || isSubmitting}
              aria-busy={socialProvider === "facebook"}
              onClick={() => handleSocialLogin("facebook")}
              className="flex h-[47px] items-center justify-center gap-2 rounded-lg border border-[#dddcd7] bg-white text-[14px] font-semibold text-[#242424] transition hover:border-[#bcbcb6] hover:bg-[#fdfdfc] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {socialProvider === "facebook" ? (
                <>
                  <SpinnerIcon />
                  <span>Redirecting...</span>
                </>
              ) : (
                <>
                  <FacebookIcon />
                  <span>Facebook</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-[22px] text-center text-[12.5px] text-[#777873]">
            Don&apos;t have an account?{" "}
            <Link className="font-medium text-[#a44f3a] no-underline hover:underline" to="/register">
              Create Account
            </Link>
          </p>
        </section>

        <aside
          className="relative hidden min-h-[620px] overflow-hidden bg-[#9b8068] lg:order-1 lg:block"
          aria-label="Salon and self-care feature"
        >
          <img
            src="https://i.pinimg.com/736x/71/5c/37/715c375b898fb8870811e88bf91a2a3e.jpg"
            alt="Warm, elegant salon interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,25,18,0.12)_0%,rgba(35,25,18,0.04)_34%,rgba(35,25,18,0.78)_100%)]" />

          <div className="absolute left-0 right-0 top-0 flex items-start justify-between px-9 py-9 text-white">
            <div>
              <div className="font-serif text-[26px] font-bold leading-none">Belle</div>
              <div className="mt-2 text-[8px] font-semibold uppercase tracking-[3px]">Salon &amp; Self-Care</div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-9 pb-8 text-white">
            <div className="mb-5 text-[10px] font-semibold uppercase tracking-[2.2px]">
              Your next chapter in self-care
            </div>
            <h2 className="max-w-[520px] font-serif text-[43px] font-bold leading-[1.02] tracking-[-1.2px]">
              Beautiful moments,<br />beautifully managed.
            </h2>
            <p className="mt-4 max-w-[420px] text-[13px] leading-[1.55] text-white/85">
              Your appointments, your team, your time.<br />
              A calmer way to bring it all together.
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

export default DesignLogin;