// 'use client'

// import React, { useState, useEffect } from "react"
// import { useAuth } from '../../contexts/AuthContext'
// import { useRouter } from "next/navigation"
// import { RotateCcw, Volume2 } from "lucide-react"
// import toast, { Toaster } from "react-hot-toast"

// const TEAL = "#25d3bc"
// const TEAL_BG = "#061417"

// const createRandomString = () => {
//   const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
//   let result = ""
//   for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
//   return result
// }

// export default function LoginPage() {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [captchaInput, setCaptchaInput] = useState("")
//   const [captchaText, setCaptchaText] = useState(() => createRandomString())
//   const [error, setError] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [showPassword, setShowPassword] = useState(false)

//   const { isLoggedIn } = useAuth()
//   const router = useRouter()

//   useEffect(() => {
//     if (isLoggedIn) router.push('/dashboard')
//   }, [isLoggedIn, router])

//   const handleRefreshCaptcha = (e) => {
//     if (e) e.preventDefault()
//     setCaptchaText(createRandomString())
//     setCaptchaInput("")
//     setError("")
//   }

//   const handleAudioCaptcha = (e) => {
//     e.preventDefault()
//     if ("speechSynthesis" in window) {
//       const msg = new SpeechSynthesisUtterance(captchaText.split("").join(" "))
//       msg.rate = 0.8
//       window.speechSynthesis.speak(msg)
//     }
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError("")

//     if (!captchaInput?.trim()) {
//       toast.error("Captcha is required")
//       setLoading(false)
//       return
//     }
//     if (captchaInput.toUpperCase() !== captchaText) {
//       toast.error("Invalid captcha")
//       handleRefreshCaptcha()
//       setLoading(false)
//       return
//     }

//     try {
//       const response = await fetch("https://apis.arbionai.com/api/Authentication/appLogin", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username: email, password }),
//       })

//       const data = await response.json()
//       if (!response.ok) throw new Error(data.message || "Login failed")

//       // Store data in localStorage
//       localStorage.setItem('authToken', data.token || data.accessToken || `api_token_${Date.now()}`)
//       localStorage.setItem('userEmail', email)
      
//       // Store UserId from response
//       if (data.UserId) {
//         localStorage.setItem('UserId', data.UserId)
//       }
      
//       // Also store any other important data from response
//       if (data.data) {
//         localStorage.setItem('userData', JSON.stringify(data.data))
//       }

//       console.log('Stored in localStorage:', {
//         userEmail: localStorage.getItem('userEmail'),
//         UserId: localStorage.getItem('UserId'),
//         fullResponse: data
//       })

//       toast.success("Login successful!")
//       setTimeout(() => { window.location.href = '/dashboard' }, 1000)

//     } catch (err) {
//       toast.error(err.message)
//       handleRefreshCaptcha()
//       setCaptchaInput("")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const EyeIcon = () => (
//     <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
//       <circle cx="12" cy="12" r="3" />
//     </svg>
//   )

//   const EyeOffIcon = () => (
//     <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
//       <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
//       <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
//       <line x1="2" x2="22" y1="2" y2="22" />
//     </svg>
//   )

//   // Shared input style
//   const inputStyle = (hasError = false) => ({
//     background: "rgba(37,211,188,0.05)",
//     border: `1px solid ${hasError ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"}`,
//     color: "#e0faf6",
//     caretColor: TEAL,
//   })

//   const inputCls = "w-full px-3 py-3 rounded-xl text-sm outline-none transition-all placeholder-[rgba(37,211,188,0.25)]"
//   const labelCls = "block text-[12px] font-mono tracking-[1.5px] uppercase mb-1.5"
//   const labelStyle = { color: "rgba(37,211,188,0.45)" }

//   const handleFocus = (e) => {
//     e.target.style.borderColor = "rgba(37,211,188,0.5)"
//     e.target.style.background = "rgba(37,211,188,0.08)"
//   }
//   const handleBlur = (e, hasError = false) => {
//     e.target.style.borderColor = hasError ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"
//     e.target.style.background = "rgba(37,211,188,0.05)"
//   }

//   return (
//     <>
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 4000,
//           style: {
//             background: TEAL_BG,
//             color: "#e0faf6",
//             border: "1px solid rgba(37,211,188,0.25)",
//             borderRadius: "12px",
//             fontSize: "13px",
//           },
//           success: { iconTheme: { primary: TEAL, secondary: TEAL_BG } },
//           error: { iconTheme: { primary: "#ef4444", secondary: "#e0faf6" } },
//         }}
//       />

//       <div className="relative min-h-screen flex items-center justify-center bg-[#061417] overflow-hidden px-4 py-10">

//         {/* Background grid */}
//         <div className="absolute inset-0 pointer-events-none" style={{
//           backgroundImage: "linear-gradient(rgba(37,211,188,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,211,188,0.04) 1px, transparent 1px)",
//           backgroundSize: "40px 40px",
//         }} />

//         {/* Orb top-left */}
//         <div className="absolute rounded-full pointer-events-none -top-28 -left-28 w-96 h-96"
//           style={{ background: "rgba(37,211,188,0.08)", filter: "blur(80px)" }} />

//         {/* Orb bottom-right */}
//         <div className="absolute w-64 h-64 rounded-full pointer-events-none -bottom-20 -right-16"
//           style={{ background: "rgba(15,110,86,0.12)", filter: "blur(70px)" }} />

//         {/* Center glow */}
//         <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none top-1/2 left-1/2 w-96 h-96"
//           style={{ background: "rgba(37,211,188,0.03)", filter: "blur(100px)" }} />

//         {/* Card */}
//         <div className="relative z-10 w-full max-w-md px-8 py-10 rounded-2xl"
//           style={{
//             background: "rgba(6,20,23,0.92)",
//             border: "1px solid rgba(37,211,188,0.15)",
//             backdropFilter: "blur(16px)",
//             boxShadow: "0 0 60px rgba(37,211,188,0.05), inset 0 1px 0 rgba(37,211,188,0.08)",
//           }}>

//           {/* Top shimmer line */}
//           <div className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
//             style={{ background: "linear-gradient(90deg, transparent, rgba(37,211,188,0.6), transparent)" }} />

//           {/* Logo */}
//           <div className="flex items-center justify-center mb-1">
//             <img src="/Logo.png" alt="Logo" className="object-contain w-auto h-10" />
//           </div>

        

//           {/* Divider */}
//           <div className="flex items-center gap-3 mt-6 mb-7">
//             <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
//             <span className="text-[15px] font-mono tracking-widest uppercase" style={{ color: "rgba(37,211,188,0.35)" }}>
//               Sign In
//             </span>
//             <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-4">

//             {/* Error box */}
//             {error && (
//               <div className="px-3 py-2.5 rounded-lg text-[11px] font-mono"
//                 style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.2)", color: "rgba(252,165,165,0.9)" }}>
//                 ! {error}
//               </div>
//             )}

//             {/* Email */}
//             <div>
//               <label className={labelCls} style={labelStyle}>Email</label>
//               <input type="email" value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter Email" required
//                 className={inputCls} style={inputStyle()}
//                 onFocus={handleFocus} onBlur={handleBlur}
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className={labelCls} style={labelStyle}>Password</label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Enter Password" required
//                   className="w-full pl-3 pr-10 py-3 rounded-xl text-sm outline-none transition-all placeholder-[rgba(37,211,188,0.25)]"
//                   style={inputStyle()}
//                   onFocus={handleFocus} onBlur={handleBlur}
//                 />
//                 <button type="button" onClick={() => setShowPassword((p) => !p)}
//                   aria-label={showPassword ? "Hide password" : "Show password"}
//                   className="absolute transition-colors -translate-y-1/2 right-3 top-1/2 focus:outline-none"
//                   style={{ color: "rgba(37,211,188,0.4)" }}>
//                   {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//                 </button>
//               </div>
//               <button type="button" onClick={() => router.push('/forgotpassword')}
//                 className="mt-1.5 ml-auto block text-[12px] font-mono transition-colors"
//                 style={{ color: "rgba(37,211,188,0.4)" }}
//                 onMouseEnter={(e) => { e.target.style.color = TEAL }}
//                 onMouseLeave={(e) => { e.target.style.color = "rgba(37,211,188,0.4)" }}>
//                 Forgot password?
//               </button>
//             </div>

//             {/* Captcha */}
//             <div>
//               <label className={labelCls} style={labelStyle}>Captcha</label>
//               <div className="flex flex-wrap items-center gap-3 md:flex-nowrap">
//                 <div className="relative flex-grow">
//                   <input value={captchaInput}
//                     onChange={(e) => setCaptchaInput(e.target.value)}
//                     onPaste={(e) => e.preventDefault()}
//                     onCopy={(e) => e.preventDefault()}
//                     onCut={(e) => e.preventDefault()}
//                     placeholder="Enter Captcha" required
//                     className={inputCls} style={inputStyle()}
//                     onFocus={handleFocus} onBlur={handleBlur}
//                   />
//                 </div>

//                 <div className="flex gap-2">
//                   {/* Captcha display */}
//                   <div className="flex items-center justify-center px-4 min-w-[130px] h-[48px] rounded-xl select-none overflow-hidden"
//                     style={{
//                       background: "rgba(37,211,188,0.07)",
//                       border: "1px solid rgba(37,211,188,0.2)",
//                     }}>
//                     <span className="font-black tracking-[0.3em] text-xl italic"
//                       style={{
//                         color: TEAL,
//                         textDecoration: "line-through",
//                         textDecorationColor: "rgba(37,211,188,0.3)",
//                         textDecorationStyle: "wavy",
//                         filter: "blur(0.3px)",
//                         letterSpacing: "0.35em",
//                       }}>
//                       {captchaText}
//                     </span>
//                   </div>

//                   {/* Refresh */}
//                   <button type="button" onClick={handleRefreshCaptcha}
//                     className="p-3 transition-all rounded-xl"
//                     style={{ background: "rgba(37,211,188,0.06)", border: "1px solid rgba(37,211,188,0.18)", color: "rgba(37,211,188,0.6)" }}
//                     onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
//                     onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
//                     <RotateCcw size={17} />
//                   </button>

//                   {/* Audio */}
//                   <button type="button" onClick={handleAudioCaptcha}
//                     className="p-3 transition-all rounded-xl"
//                     style={{ background: "rgba(37,211,188,0.06)", border: "1px solid rgba(37,211,188,0.18)", color: "rgba(37,211,188,0.6)" }}
//                     onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
//                     onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
//                     <Volume2 size={17} />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Login button — solid teal */}
//             <button type="submit" disabled={loading}
//               className="w-full mt-2 py-3.5 rounded-xl text-sm font-bold tracking-widest uppercase transition-all flex justify-center items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
//               style={{
//                 background: loading ? "rgba(37,211,188,0.5)" : TEAL,
//                 color: TEAL_BG,
//                 boxShadow: loading ? "none" : "0 4px 24px rgba(37,211,188,0.25)",
//               }}
//               onMouseEnter={(e) => { if (!loading) e.currentTarget.style.filter = "brightness(1.1)" }}
//               onMouseLeave={(e) => { e.currentTarget.style.filter = "brightness(1)" }}>
//               {loading && (
//                 <span className="w-4 h-4 border-2 rounded-full animate-spin"
//                   style={{ borderColor: "rgba(6,20,23,0.3)", borderTopColor: TEAL_BG }} />
//               )}
//               {loading ? "Logging In..." : "Login Now"}
//             </button>

//           </form>

//           {/* Separator */}
//           <div className="flex items-center gap-2.5 my-5">
//             <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
//             <span className="text-[15px] font-mono" style={{ color: "rgba(37,211,188,0.25)" }}>or</span>
//             <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
//           </div>

//           {/* Signup button */}
//           <button onClick={() => router.push('/signup')}
//             className="w-full py-3 text-sm font-medium transition-all rounded-xl"
//             style={{ background: "transparent", border: "1px solid rgba(37,211,188,0.2)", color: "rgba(37,211,188,0.7)" }}
//             onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.35)"; e.currentTarget.style.color = TEAL }}
//             onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.2)"; e.currentTarget.style.color = "rgba(37,211,188,0.7)" }}>
//             Create an account
//           </button>

//         </div>
//       </div>
//     </>
//   )
// }

'use client'

import React, { useState, useEffect } from "react"
import { useAuth } from '../../contexts/AuthContext'
import { useRouter } from "next/navigation"
import { RotateCcw, Volume2 } from "lucide-react"
import toast, { Toaster } from "react-hot-toast"

const TEAL = "#25d3bc"
const TEAL_BG = "#061417"

const createRandomString = () => {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let result = ""
  for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
  return result
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [captchaInput, setCaptchaInput] = useState("")
  const [captchaText, setCaptchaText] = useState(() => createRandomString())
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  // Validation states
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    captcha: false
  })
  const [validationErrors, setValidationErrors] = useState({
    email: "",
    password: "",
    captcha: ""
  })

  const { isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoggedIn) router.push('/dashboard')
  }, [isLoggedIn, router])

  // Validation functions
  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address"
    return ""
  }

  const validatePassword = (value) => {
    if (!value.trim()) return "Password is required"
    return ""
  }

  const validateCaptcha = (value) => {
    if (!value.trim()) return "Captcha is required"
    if (value.toUpperCase() !== captchaText) return "Invalid captcha"
    return ""
  }

  // Real-time validation
  const validateField = (field, value) => {
    let errorMsg = ""
    switch(field) {
      case "email":
        errorMsg = validateEmail(value)
        break
      case "password":
        errorMsg = validatePassword(value)
        break
      case "captcha":
        errorMsg = validateCaptcha(value)
        break
    }
    setValidationErrors(prev => ({ ...prev, [field]: errorMsg }))
    return errorMsg === ""
  }

  const handleFieldChange = (field, value) => {
    switch(field) {
      case "email":
        setEmail(value)
        break
      case "password":
        setPassword(value)
        break
      case "captcha":
        setCaptchaInput(value)
        break
    }
    if (touched[field]) {
      validateField(field, value)
    }
  }

  const handleFieldBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }))
    let value = ""
    switch(field) {
      case "email":
        value = email
        break
      case "password":
        value = password
        break
      case "captcha":
        value = captchaInput
        break
    }
    validateField(field, value)
  }

  const handleRefreshCaptcha = (e) => {
    if (e) e.preventDefault()
    setCaptchaText(createRandomString())
    setCaptchaInput("")
    setError("")
    // Reset captcha validation
    if (touched.captcha) {
      setValidationErrors(prev => ({ ...prev, captcha: "" }))
    }
  }

  const handleAudioCaptcha = (e) => {
    e.preventDefault()
    if ("speechSynthesis" in window) {
      const msg = new SpeechSynthesisUtterance(captchaText.split("").join(" "))
      msg.rate = 0.8
      window.speechSynthesis.speak(msg)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Mark all fields as touched
    setTouched({
      email: true,
      password: true,
      captcha: true
    })

    // Validate all fields
    const isEmailValid = validateField("email", email)
    const isPasswordValid = validateField("password", password)
    const isCaptchaValid = validateField("captcha", captchaInput)

    if (!isEmailValid || !isPasswordValid || !isCaptchaValid) {
      toast.error("Please fix the validation errors")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("https://apis.arbionai.com/api/Authentication/appLogin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || "Login failed")

      // Store data in localStorage
      localStorage.setItem('authToken', data.token || data.accessToken || `api_token_${Date.now()}`)
      localStorage.setItem('userEmail', email)
      
      if (data.UserId) {
        localStorage.setItem('UserId', data.UserId)
      }
      
      if (data.data) {
        localStorage.setItem('userData', JSON.stringify(data.data))
      }

      console.log('Stored in localStorage:', {
        userEmail: localStorage.getItem('userEmail'),
        UserId: localStorage.getItem('UserId'),
        fullResponse: data
      })

      toast.success("Login successful!")
      setTimeout(() => { window.location.href = '/dashboard' }, 1000)

    } catch (err) {
      toast.error(err.message)
      handleRefreshCaptcha()
      setCaptchaInput("")
    } finally {
      setLoading(false)
    }
  }

  const EyeIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )

  const EyeOffIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )

  // Shared input style with error state
  const inputStyle = (hasError = false) => ({
    background: "rgba(37,211,188,0.05)",
    border: `1px solid ${hasError ? "rgba(239,68,68,0.6)" : "rgba(37,211,188,0.15)"}`,
    color: "#e0faf6",
    caretColor: TEAL,
  })

  const inputCls = "w-full px-3 py-3 rounded-xl text-sm outline-none transition-all placeholder-[rgba(37,211,188,0.25)]"
  const labelCls = "block text-[12px] font-mono tracking-[1.5px] uppercase mb-1.5"
  const labelStyle = { color: "rgba(37,211,188,0.45)" }
  const errorLabelStyle = { color: "#ef4444", fontSize: "11px", marginTop: "6px", fontFamily: "monospace" }

  const handleInputFocus = (e) => {
    e.target.style.borderColor = "rgba(37,211,188,0.5)"
    e.target.style.background = "rgba(37,211,188,0.08)"
  }
  
  const handleInputBlur = (e, hasError = false) => {
    e.target.style.borderColor = hasError ? "rgba(239,68,68,0.6)" : "rgba(37,211,188,0.15)"
    e.target.style.background = "rgba(37,211,188,0.05)"
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: TEAL_BG,
            color: "#e0faf6",
            border: "1px solid rgba(37,211,188,0.25)",
            borderRadius: "12px",
            fontSize: "13px",
          },
          success: { iconTheme: { primary: TEAL, secondary: TEAL_BG } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#e0faf6" } },
        }}
      />

      <div className="relative min-h-screen flex items-center justify-center bg-[#061417] overflow-hidden px-4 py-10">

        {/* Background grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "linear-gradient(rgba(37,211,188,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,211,188,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        {/* Orb effects */}
        <div className="absolute rounded-full pointer-events-none -top-28 -left-28 w-96 h-96"
          style={{ background: "rgba(37,211,188,0.08)", filter: "blur(80px)" }} />
        <div className="absolute w-64 h-64 rounded-full pointer-events-none -bottom-20 -right-16"
          style={{ background: "rgba(15,110,86,0.12)", filter: "blur(70px)" }} />
        <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none top-1/2 left-1/2 w-96 h-96"
          style={{ background: "rgba(37,211,188,0.03)", filter: "blur(100px)" }} />

        {/* Card */}
        <div className="relative z-10 w-full max-w-md px-8 py-10 rounded-2xl"
          style={{
            background: "rgba(6,20,23,0.92)",
            border: "1px solid rgba(37,211,188,0.15)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 60px rgba(37,211,188,0.05), inset 0 1px 0 rgba(37,211,188,0.08)",
          }}>

          {/* Top shimmer line */}
          <div className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(37,211,188,0.6), transparent)" }} />

          {/* Logo */}
          <div className="flex items-center justify-center mb-1">
            <img src="/Logo.png" alt="Logo" className="object-contain w-auto h-10" />
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-6 mb-7">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
            <span className="text-[15px] font-mono tracking-widest uppercase" style={{ color: "rgba(37,211,188,0.35)" }}>
              Sign In
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* General error box */}
            {error && (
              <div className="px-3 py-2.5 rounded-lg text-[11px] font-mono"
                style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.2)", color: "rgba(252,165,165,0.9)" }}>
                ! {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className={labelCls} style={labelStyle}>Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                onBlur={() => handleFieldBlur("email")}
                placeholder="Enter Email" 
                required
                className={inputCls} 
                style={inputStyle(!!validationErrors.email && touched.email)}
                onFocus={handleInputFocus}
              />
              {touched.email && validationErrors.email && (
                <div style={errorLabelStyle}>⚠ {validationErrors.email}</div>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className={labelCls} style={labelStyle}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => handleFieldChange("password", e.target.value)}
                  onBlur={() => handleFieldBlur("password")}
                  placeholder="Enter Password" 
                  required
                  className="w-full pl-3 pr-10 py-3 rounded-xl text-sm outline-none transition-all placeholder-[rgba(37,211,188,0.25)]"
                  style={inputStyle(!!validationErrors.password && touched.password)}
                  onFocus={handleInputFocus}
                />
                <button type="button" onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute transition-colors -translate-y-1/2 right-3 top-1/2 focus:outline-none"
                  style={{ color: "rgba(37,211,188,0.4)" }}>
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {touched.password && validationErrors.password && (
                <div style={errorLabelStyle}>⚠ {validationErrors.password}</div>
              )}
              <button type="button" onClick={() => router.push('/forgotpassword')}
                className="mt-1.5 ml-auto block text-[12px] font-mono transition-colors"
                style={{ color: "rgba(37,211,188,0.4)" }}
                onMouseEnter={(e) => { e.target.style.color = TEAL }}
                onMouseLeave={(e) => { e.target.style.color = "rgba(37,211,188,0.4)" }}>
                Forgot password?
              </button>
            </div>

            {/* Captcha Field */}
            <div>
              <label className={labelCls} style={labelStyle}>Captcha</label>
              <div className="flex flex-wrap items-center gap-3 md:flex-nowrap">
                <div className="relative flex-grow">
                  <input 
                    value={captchaInput}
                    onChange={(e) => handleFieldChange("captcha", e.target.value)}
                    onBlur={() => handleFieldBlur("captcha")}
                    onPaste={(e) => e.preventDefault()}
                    onCopy={(e) => e.preventDefault()}
                    onCut={(e) => e.preventDefault()}
                    placeholder="Enter Captcha" 
                    required
                    className={inputCls} 
                    style={inputStyle(!!validationErrors.captcha && touched.captcha)}
                    onFocus={handleInputFocus}
                  />
                </div>

                <div className="flex gap-2">
                  {/* Captcha display */}
                  <div className="flex items-center justify-center px-4 min-w-[130px] h-[48px] rounded-xl select-none overflow-hidden"
                    style={{
                      background: "rgba(37,211,188,0.07)",
                      border: "1px solid rgba(37,211,188,0.2)",
                    }}>
                    <span className="font-black tracking-[0.3em] text-xl italic"
                      style={{
                        color: TEAL,
                        textDecoration: "line-through",
                        textDecorationColor: "rgba(37,211,188,0.3)",
                        textDecorationStyle: "wavy",
                        filter: "blur(0.3px)",
                        letterSpacing: "0.35em",
                      }}>
                      {captchaText}
                    </span>
                  </div>

                  {/* Refresh */}
                  <button type="button" onClick={handleRefreshCaptcha}
                    className="p-3 transition-all rounded-xl"
                    style={{ background: "rgba(37,211,188,0.06)", border: "1px solid rgba(37,211,188,0.18)", color: "rgba(37,211,188,0.6)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
                    <RotateCcw size={17} />
                  </button>

                  {/* Audio */}
                  <button type="button" onClick={handleAudioCaptcha}
                    className="p-3 transition-all rounded-xl"
                    style={{ background: "rgba(37,211,188,0.06)", border: "1px solid rgba(37,211,188,0.18)", color: "rgba(37,211,188,0.6)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
                    <Volume2 size={17} />
                  </button>
                </div>
              </div>
              {touched.captcha && validationErrors.captcha && (
                <div style={errorLabelStyle}>⚠ {validationErrors.captcha}</div>
              )}
            </div>

            {/* Login button */}
            <button type="submit" disabled={loading}
              className="w-full mt-2 py-3.5 rounded-xl text-sm font-bold tracking-widest uppercase transition-all flex justify-center items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
              style={{
                background: loading ? "rgba(37,211,188,0.5)" : TEAL,
                color: TEAL_BG,
                boxShadow: loading ? "none" : "0 4px 24px rgba(37,211,188,0.25)",
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.filter = "brightness(1.1)" }}
              onMouseLeave={(e) => { e.currentTarget.style.filter = "brightness(1)" }}>
              {loading && (
                <span className="w-4 h-4 border-2 rounded-full animate-spin"
                  style={{ borderColor: "rgba(6,20,23,0.3)", borderTopColor: TEAL_BG }} />
              )}
              {loading ? "Logging In..." : "Login Now"}
            </button>

          </form>

          {/* Separator */}
          <div className="flex items-center gap-2.5 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
            <span className="text-[15px] font-mono" style={{ color: "rgba(37,211,188,0.25)" }}>or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
          </div>

          {/* Signup button */}
          <button onClick={() => router.push('/signup')}
            className="w-full py-3 text-sm font-medium transition-all rounded-xl"
            style={{ background: "transparent", border: "1px solid rgba(37,211,188,0.2)", color: "rgba(37,211,188,0.7)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.35)"; e.currentTarget.style.color = TEAL }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.2)"; e.currentTarget.style.color = "rgba(37,211,188,0.7)" }}>
            Create an account
          </button>

        </div>
      </div>
    </>
  )
}