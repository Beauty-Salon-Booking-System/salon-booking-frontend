// import { useState } from "react";
// import { Link, useNavigate, useSearchParams } from "react-router-dom";
// import { homeFor, setAuth } from "../../utils/auth";

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:8000/api"
// ).replace(/\/+$/, "");

// export default function CompleteEmail() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const token = searchParams.get("token");

//   const [email, setEmail] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setErrorMessage("");
//     setIsSubmitting(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/social/complete`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({ token, email: email.trim() }),
//       });

//       const payload = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         const firstError =
//           payload?.errors && typeof payload.errors === "object"
//             ? Object.values(payload.errors).flat()[0]
//             : null;
//         setErrorMessage(
//           firstError || payload?.message || "Something went wrong.",
//         );
//         return;
//       }

//       const authToken = payload?.data?.token;
//       const user = payload?.data?.user;

//       if (!authToken) {
//         setErrorMessage("No token was returned by the server.");
//         return;
//       }

//       setAuth(authToken, user);
//       navigate(homeFor(user?.role), { replace: true });
//     } catch {
//       setErrorMessage(
//         "Cannot connect to the server. Please check if the backend is running.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-3.5 py-5 font-sans text-[#242424] sm:px-6 sm:py-8">
//       <div className="w-full max-w-[460px] rounded-[22px] border border-white/80 bg-white px-6 py-8 shadow-[0_18px_60px_rgba(74,58,45,0.14)] sm:px-10">
//         <div className="mb-7 font-serif text-[22px] font-bold leading-6 text-[#a4513b]">
//           Belly
//         </div>

//         <h1 className="mb-2 font-serif text-[28px] font-bold leading-[1.15] tracking-[-1px] text-[#202124]">
//           One last step
//         </h1>
//         <p className="mb-6 text-[14px] leading-[1.55] text-[#686762]">
//           Your social account did not share an email address. Please enter your
//           email to finish creating your account.
//         </p>

//         {!token && (
//           <div
//             role="alert"
//             className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
//           >
//             This link is invalid or has expired. Please{" "}
//             <Link className="underline" to="/login">
//               sign in again
//             </Link>
//             .
//           </div>
//         )}

//         {errorMessage && (
//           <div
//             role="alert"
//             className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
//           >
//             {errorMessage}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <label
//             className="mb-1.5 block text-[13px] font-semibold text-[#41413d]"
//             htmlFor="email"
//           >
//             Email address
//           </label>
//           <input
//             id="email"
//             name="email"
//             type="email"
//             required
//             autoComplete="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="you@example.com"
//             className="h-[47px] w-full rounded-lg border border-[#dddcd7] bg-white px-4 text-[14px] text-[#242424] outline-none transition placeholder:text-[#9a9995] focus:border-[#b36851] focus:ring-[3px] focus:ring-[#a95b4520]"
//           />

//           <button
//             type="submit"
//             disabled={isSubmitting || !token}
//             className="mt-5 h-12 w-full rounded-[7px] bg-[#a75b46] text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(82,44,31,0.12)] transition hover:bg-[#95503d] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSubmitting ? "Saving..." : "Continue"}
//           </button>
//         </form>

//         <p className="mt-5 text-center text-[12.5px] text-[#777873]">
//           <Link
//             className="font-medium text-[#a44f3a] no-underline hover:underline"
//             to="/login"
//           >
//             Back to sign in
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// }
