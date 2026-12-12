// import { useEffect } from 'react'
// import { useNavigate, useSearchParams } from 'react-router-dom'

// export default function OAuthCallback() {
//   const [searchParams] = useSearchParams()
//   const navigate = useNavigate()

//   useEffect(() => {
//     const token = searchParams.get('token')
//     const error = searchParams.get('error')

//     if (token) {
//       localStorage.setItem('auth_token', token)
//       navigate('/dashboard', { replace: true })
//     } else {
//       const target = error ? `/login?error=${encodeURIComponent(error)}` : '/login'
//       navigate(target, { replace: true })
//     }
//   }, [searchParams, navigate])

//   return (
//     <main className="grid min-h-screen place-items-center bg-[#eceae5] px-4 font-sans text-[#242424]">
//       <div className="rounded-xl border border-white/80 bg-white px-6 py-5 text-center shadow-sm">
//         <p className="text-sm font-medium text-[#202124]">Signing you in...</p>
//         <p className="mt-1 text-xs text-[#686762]">Please wait while we complete your authentication.</p>
//       </div>
//     </main>
//   )
// }