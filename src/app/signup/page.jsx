// 'use client'

// import React, { useState } from "react"
// import { useRouter } from "next/navigation"

// export default function SignupPage() {
//   const router = useRouter()

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     passwordHash: "",
//     phoneNo: ""
//   })

//   const [showPassword, setShowPassword] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")
//   const [success, setSuccess] = useState("")

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     if (name === "phoneNo") {
//       if (!/^\d*$/.test(value)) return
//       if (value.length > 10) return
//     }
//     setFormData({ ...formData, [name]: value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setError("")
//     setSuccess("")

//     if (!formData.fullName || !formData.email || !formData.passwordHash || !formData.phoneNo) {
//       setError("All fields are required")
//       return
//     }
//     if (formData.phoneNo.length !== 13) {
//       setError("Mobile number must be 13 digits")
//       return
//     }

//     try {
//       setLoading(true)
//       const res = await fetch("https://apis.arbionai.com/api/Authentication/userRegistration", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData)
//       })
//       const data = await res.json()
//       if (!res.ok) throw new Error(data.message || "Signup failed")

//       setSuccess("Account created successfully!")
//       setTimeout(() => router.push("/login"), 1500)

//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const EyeIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
//       fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
//       <circle cx="12" cy="12" r="3" />
//     </svg>
//   )

//   const EyeOffIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
//       fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
//       <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
//       <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
//       <line x1="2" x2="22" y1="2" y2="22" />
//     </svg>
//   )

//   return (
//     <div className="relative min-h-screen flex items-center justify-center bg-[#040c1a] overflow-hidden px-4 py-10">

//       {/* Background grid */}
//       <div
//         className="absolute inset-0 pointer-events-none"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(99,76,210,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,76,210,0.07) 1px, transparent 1px)",
//           backgroundSize: "40px 40px",
//         }}
//       />

//       {/* Orb top-right */}
//       <div
//         className="absolute rounded-full pointer-events-none -top-28 -right-28 w-96 h-96"
//         style={{ background: "rgba(99,76,210,0.18)", filter: "blur(60px)" }}
//       />

//       {/* Orb bottom-left */}
//       <div
//         className="absolute w-64 h-64 rounded-full pointer-events-none -bottom-20 -left-16"
//         style={{ background: "rgba(29,158,117,0.12)", filter: "blur(60px)" }}
//       />

//       {/* Card */}
//       <div className="relative z-10 w-full max-w-md rounded-2xl border border-purple-500/20 bg-[#081226]/80 backdrop-blur-md px-8 py-10">

//         {/* Top shimmer line */}
//         <div
//           className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
//           style={{ background: "linear-gradient(90deg, transparent, rgba(99,76,210,0.7), transparent)" }}
//         />

//         {/* Logo */}
//         <div className="flex items-center gap-2.5 mb-1 justify-center">
          
//           <span className="text-[22px] font-bold tracking-tight text-purple-100 font-sans">
//             Arbion<span className="text-emerald-500">.</span>ai
//           </span>
//         </div>


//         {/* Divider */}
//         <div className="flex items-center gap-3 mt-4 mb-7">
//           <div className="flex-1 h-px bg-purple-500/20" />
//           <span className="text-[10px] font-mono tracking-widest uppercase text-purple-300/40">
//             Create Account
//           </span>
//           <div className="flex-1 h-px bg-purple-500/20" />
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Error */}
//           {error && (
//             <div className="px-3 py-2.5 rounded-lg border border-red-500/25 bg-red-500/10 text-red-300 text-[11px] font-mono">
//               ! {error}
//             </div>
//           )}

//           {/* Success */}
//           {success && (
//             <div className="px-3 py-2.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 text-[11px] font-mono">
//               ✓ {success}
//             </div>
//           )}

//           {/* Full Name */}
//           <div>
//             <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//               Full Name
//             </label>
//             <input
//               type="text"
//               name="fullName"
//               placeholder="Enter Name"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border border-purple-500/20 outline-none focus:border-purple-500/60 focus:bg-purple-500/[0.12] transition-all"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border border-purple-500/20 outline-none focus:border-purple-500/60 focus:bg-purple-500/[0.12] transition-all"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//               Password
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="passwordHash"
//                 placeholder="Enter Password"
//                 value={formData.passwordHash}
//                 onChange={handleChange}
//                 required
//                 className="w-full pl-3 pr-10 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border border-purple-500/20 outline-none focus:border-purple-500/60 focus:bg-purple-500/[0.12] transition-all"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 className="absolute transition-colors -translate-y-1/2 right-3 top-1/2 text-purple-400/50 hover:text-purple-300 focus:outline-none"
//               >
//                 {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//               </button>
//             </div>
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//               Mobile Number
//             </label>
//             <input
//               type="text"
//               name="phoneNo"
//               placeholder="Enter Mobile Number"
//               value={formData.phoneNo}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border border-purple-500/20 outline-none focus:border-purple-500/60 focus:bg-purple-500/[0.12] transition-all"
//             />
//           </div>

//           {/* Submit button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full mt-2 py-3 rounded-xl text-sm font-semibold tracking-wide text-purple-100 border border-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-85 active:scale-[0.99] transition-all"
//             style={{ background: "linear-gradient(135deg, #534ab7, #3c3489)" }}
//           >
//             {loading ? "Creating Account..." : "Create Account"}
//           </button>

//         </form>

//         {/* Separator */}
//         <div className="flex items-center gap-2.5 my-5">
//           <div className="flex-1 h-px bg-purple-500/15" />
//           <span className="text-[15px] font-mono text-purple-300/30 font-bold">or</span>
//           <div className="flex-1 h-px bg-purple-500/15" />
//         </div>

//         {/* Login redirect */}
//         <button
//           onClick={() => router.push('/login')}
//           className="w-full py-3 rounded-xl text-sm font-medium text-emerald-500 border border-emerald-500/30 bg-transparent hover:bg-emerald-500/[0.08] hover:border-emerald-500/50 transition-all"
//         >
//           Already have an account? Sign In
//         </button>

//       </div>
//     </div>
//   )
// }
'use client'

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Select from "react-select"
import { Toaster, toast } from 'react-hot-toast'
import { RotateCcw, Volume2, User, Mail, Lock, Phone, Globe } from "lucide-react"

const TEAL = "#25d3bc"
const TEAL_BG = "#061417"

const createRandomString = () => {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let result = ""
  for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
  return result
}

export default function SignupPage() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "",
    passwordHash: "", phoneNo: "", countryId: "", userCaptchaInput: "",
  })

  const [countryOptions, setCountryOptions] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [captchaText, setCaptchaText] = useState(() => createRandomString())
  const [errors, setErrors] = useState({
    firstName: "", lastName: "", email: "",
    passwordHash: "", phoneNo: "", countryId: "", captcha: "",
  })

  useEffect(() => {
    fetch("https://apis.vibeworld.online/api/Geography/getAllCountry")
      .then((res) => res.json())
      .then((response) => {
        if (response.statusCode === 200 && response.data) {
          const options = response.data
            .filter((c) => c.isActive)
            .map((c) => ({
              value: c.phonecode,
              label: c.country_Name,
              dialCode: c.phonecode,
              flagUrl: c.countryFlag,
              countryCode: c.country_Code.trim(),
            }))
            .sort((a, b) => a.label.localeCompare(b.label))
          setCountryOptions(options)
        }
      })
      .catch(() => toast.error("Failed to load countries. Please refresh."))
  }, [])

  const handleRefreshCaptcha = (e) => {
    if (e) e.preventDefault()
    setCaptchaText(createRandomString())
    setFormData((prev) => ({ ...prev, userCaptchaInput: "" }))
    setErrors((prev) => ({ ...prev, captcha: "" }))
  }

  const handleAudioCaptcha = (e) => {
    e.preventDefault()
    if ("speechSynthesis" in window) {
      const msg = new SpeechSynthesisUtterance(captchaText.split("").join(" "))
      msg.rate = 0.8
      window.speechSynthesis.speak(msg)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === "phoneNo") {
      if (!/^\d*$/.test(value)) return
      if (value.length > 13) return
    }
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const handleCountryChange = (selected) => {
    setFormData((prev) => ({ ...prev, countryId: selected.value }))
    if (errors.countryId) setErrors((prev) => ({ ...prev, countryId: "" }))
  }

  const validateForm = () => {
    let newErrors = { firstName: "", lastName: "", email: "", passwordHash: "", phoneNo: "", countryId: "", captcha: "" }
    if (!formData.firstName?.trim()) newErrors.firstName = "First name is required"
    else if (formData.firstName.trim().length < 2) newErrors.firstName = "At least 2 characters"
    if (!formData.lastName?.trim()) newErrors.lastName = "Last name is required"
    else if (formData.lastName.trim().length < 2) newErrors.lastName = "At least 2 characters"
    if (!formData.email?.trim()) newErrors.email = "Email is required"
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Enter a valid email"
    if (!formData.passwordHash) newErrors.passwordHash = "Password is required"
    else if (formData.passwordHash.length < 6) newErrors.passwordHash = "Min 6 characters"
    if (!formData.phoneNo) newErrors.phoneNo = "Mobile number is required"
    else if (formData.phoneNo.length !== 13) newErrors.phoneNo = "Must be 13 digits"
    if (!formData.countryId) newErrors.countryId = "Please select a country"
    if (!formData.userCaptchaInput?.trim()) newErrors.captcha = "Captcha is required"
    else if (formData.userCaptchaInput.toUpperCase() !== captchaText) {
      newErrors.captcha = "Invalid captcha"
      handleRefreshCaptcha()
    }
    setErrors(newErrors)
    return Object.values(newErrors).every((e) => e === "")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      setLoading(true)
      const res = await fetch("https://apis.arbionai.com/api/Authentication/userRegistration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `${formData.firstName} ${formData.lastName}`,
          countryId: formData.countryId.toString(),
          email: formData.email,
          passwordHash: formData.passwordHash,
          phoneNo: formData.phoneNo,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Signup failed")
      toast.success("Account created successfully!")
      setFormData({ firstName: "", lastName: "", email: "", passwordHash: "", phoneNo: "", countryId: "", userCaptchaInput: "" })
      handleRefreshCaptcha()
      setTimeout(() => router.push("/login"), 1500)
    } catch (err) {
      toast.error(err.message)
      handleRefreshCaptcha()
    } finally {
      setLoading(false)
    }
  }

  const EyeIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
    </svg>
  )
  const EyeOffIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )

  // ── Teal-themed react-select styles ──────────────────────────────────────
  const selectStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: "rgba(37,211,188,0.05)",
      borderColor: state.isFocused ? "rgba(37,211,188,0.5)" : "rgba(37,211,188,0.15)",
      borderRadius: "0.75rem",
      minHeight: "48px",
      boxShadow: "none",
      transition: "all 0.2s",
      cursor: "pointer",
      "&:hover": { borderColor: "rgba(37,211,188,0.35)" },
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#071b1e",
      border: "1px solid rgba(37,211,188,0.15)",
      borderRadius: "0.75rem",
      overflow: "hidden",
      zIndex: 9999,
    }),
    menuList: (base) => ({ ...base, padding: "4px", maxHeight: "200px" }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "rgba(37,211,188,0.1)" : "transparent",
      color: "#e0faf6",
      fontSize: "13px",
      borderRadius: "8px",
      cursor: "pointer",
      padding: "8px 10px",
    }),
    singleValue: (base) => ({ ...base, color: "#e0faf6", fontSize: "14px" }),
    placeholder: (base) => ({ ...base, color: "rgba(37,211,188,0.3)", fontSize: "14px" }),
    input: (base) => ({ ...base, color: "#e0faf6", fontSize: "14px" }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "rgba(37,211,188,0.4)",
      "&:hover": { color: "rgba(37,211,188,0.8)" },
    }),
  }

  const formatOptionLabel = ({ label, dialCode, flagUrl }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <img src={flagUrl} alt={label} style={{ width: "20px", height: "14px", borderRadius: "2px", objectFit: "cover" }}
        onError={(e) => { e.target.style.display = "none" }} />
      <span style={{ color: "#e0faf6", fontSize: "13px" }}>{label}</span>
      <span style={{ color: "rgba(37,211,188,0.35)", fontSize: "12px", marginLeft: "auto" }}>+{dialCode}</span>
    </div>
  )

  // Shared class helpers
  const inputBase = (hasError) =>
    `w-full pl-10 pr-3 py-3 rounded-xl text-sm placeholder-[rgba(37,211,188,0.25)] outline-none transition-all`

  const inputStyle = (hasError) => ({
    background: "rgba(37,211,188,0.05)",
    border: `1px solid ${hasError ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"}`,
    color: "#e0faf6",
    caretColor: TEAL,
  })

  const labelCls = "block text-[10px] font-mono tracking-[1.5px] uppercase mb-1.5"
  const labelStyle = { color: "rgba(37,211,188,0.45)" }
  const errorCls = "text-red-400 text-[11px] mt-1 ml-0.5 font-mono"
  const iconColor = "rgba(37,211,188,0.4)"

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#061417",
            color: "#e0faf6",
            border: "1px solid rgba(37,211,188,0.25)",
            borderRadius: "12px",
            fontSize: "13px",
          },
          success: { iconTheme: { primary: TEAL, secondary: "#061417" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#e0faf6" } },
        }}
      />

      <div className="relative min-h-screen flex items-center justify-center bg-[#061417] overflow-hidden px-4 py-10">

        {/* Background grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "linear-gradient(rgba(37,211,188,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,211,188,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        {/* Orbs */}
        <div className="absolute rounded-full pointer-events-none -top-32 -right-32 w-[420px] h-[420px]"
          style={{ background: "rgba(37,211,188,0.08)", filter: "blur(80px)" }} />
        <div className="absolute rounded-full pointer-events-none w-72 h-72 -bottom-24 -left-20"
          style={{ background: "rgba(15,110,86,0.12)", filter: "blur(70px)" }} />
        <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none top-1/2 left-1/2 w-96 h-96"
          style={{ background: "rgba(37,211,188,0.03)", filter: "blur(100px)" }} />

        {/* Card */}
        <div className="relative z-10 w-full max-w-2xl px-8 py-10 rounded-2xl"
          style={{
            background: "rgba(6,20,23,0.92)",
            border: "1px solid rgba(37,211,188,0.15)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 60px rgba(37,211,188,0.05), inset 0 1px 0 rgba(37,211,188,0.08)",
          }}>

          {/* Top shimmer */}
          <div className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(37,211,188,0.6), transparent)" }} />

          {/* Logo */}
          <div className="flex items-center justify-center mb-1">
            <img src="/Logo.png" alt="Logo" className="object-contain w-auto h-10" />
          </div>

          

          {/* Divider */}
          <div className="flex items-center gap-3 mt-6 mb-7">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
            <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: "rgba(37,211,188,0.35)" }}>
              Create Account
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Row 1: First + Last Name */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { name: "firstName", placeholder: "Enter First Name", label: "First Name", error: errors.firstName },
                { name: "lastName", placeholder: "Enter Last Name", label: "Last Name", error: errors.lastName },
              ].map(({ name, placeholder, label, error }) => (
                <div key={name}>
                  <label className={labelCls} style={labelStyle}>{label}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5" size={16} style={{ color: iconColor }} />
                    <input type="text" name={name} placeholder={placeholder}
                      value={formData[name]} onChange={handleChange}
                      className={inputBase(error)} style={inputStyle(error)}
                      onFocus={(e) => { e.target.style.borderColor = "rgba(37,211,188,0.5)"; e.target.style.background = "rgba(37,211,188,0.08)" }}
                      onBlur={(e) => { e.target.style.borderColor = error ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"; e.target.style.background = "rgba(37,211,188,0.05)" }}
                    />
                  </div>
                  {error && <p className={errorCls}>{error}</p>}
                </div>
              ))}
            </div>

            {/* Row 2: Country + Country Code */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} style={labelStyle}>Country</label>
                <Select options={countryOptions} onChange={handleCountryChange}
                  formatOptionLabel={formatOptionLabel} placeholder="Select country..."
                  isSearchable styles={selectStyles}
                  value={countryOptions.find((o) => o.value === formData.countryId) || null}
                />
                {errors.countryId && <p className={errorCls}>{errors.countryId}</p>}
              </div>
              <div>
                <label className={labelCls} style={labelStyle}>Country Code (Auto-filled)</label>
                <div className="flex items-center gap-2.5 px-3 rounded-xl min-h-[48px]"
                  style={{
                    background: "rgba(37,211,188,0.03)",
                    border: `1px solid ${formData.countryId ? "rgba(37,211,188,0.2)" : "rgba(37,211,188,0.08)"}`,
                  }}>
                  {formData.countryId && (
                    <img src={countryOptions.find((c) => c.value === formData.countryId)?.flagUrl}
                      alt="flag" style={{ width: "22px", height: "15px", borderRadius: "2px", objectFit: "cover", flexShrink: 0 }}
                      onError={(e) => { e.target.style.display = "none" }} />
                  )}
                  <span className="text-sm" style={{ color: formData.countryId ? "#e0faf6" : "rgba(37,211,188,0.3)" }}>
                    {formData.countryId ? `+${formData.countryId}` : "Select a country first"}
                  </span>
                </div>
              </div>
            </div>

            {/* Row 3: Email + Mobile */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} style={labelStyle}>Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5" size={16} style={{ color: iconColor }} />
                  <input type="email" name="email" placeholder="Enter Email"
                    value={formData.email} onChange={handleChange}
                    className={inputBase(errors.email)} style={inputStyle(errors.email)}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(37,211,188,0.5)"; e.target.style.background = "rgba(37,211,188,0.08)" }}
                    onBlur={(e) => { e.target.style.borderColor = errors.email ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"; e.target.style.background = "rgba(37,211,188,0.05)" }}
                  />
                </div>
                {errors.email && <p className={errorCls}>{errors.email}</p>}
              </div>
              <div>
                <label className={labelCls} style={labelStyle}>Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5" size={16} style={{ color: iconColor }} />
                  <input type="text" name="phoneNo" placeholder="Enter Mobile Number"
                    value={formData.phoneNo} onChange={handleChange}
                    className={inputBase(errors.phoneNo)} style={inputStyle(errors.phoneNo)}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(37,211,188,0.5)"; e.target.style.background = "rgba(37,211,188,0.08)" }}
                    onBlur={(e) => { e.target.style.borderColor = errors.phoneNo ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"; e.target.style.background = "rgba(37,211,188,0.05)" }}
                  />
                </div>
                {errors.phoneNo && <p className={errorCls}>{errors.phoneNo}</p>}
              </div>
            </div>

            {/* Row 4: Password */}
            <div>
              <label className={labelCls} style={labelStyle}>Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5" size={16} style={{ color: iconColor }} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="passwordHash" placeholder="Enter Password"
                  value={formData.passwordHash} onChange={handleChange}
                  className="w-full py-3 pl-10 pr-10 text-sm transition-all outline-none rounded-xl"
                  style={inputStyle(errors.passwordHash)}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(37,211,188,0.5)"; e.target.style.background = "rgba(37,211,188,0.08)" }}
                  onBlur={(e) => { e.target.style.borderColor = errors.passwordHash ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"; e.target.style.background = "rgba(37,211,188,0.05)" }}
                />
                <button type="button" onClick={() => setShowPassword((p) => !p)}
                  className="absolute transition-colors -translate-y-1/2 right-3 top-1/2 focus:outline-none"
                  style={{ color: "rgba(37,211,188,0.4)" }}>
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.passwordHash && <p className={errorCls}>{errors.passwordHash}</p>}
            </div>

            {/* Row 5: Captcha */}
            <div>
              <label className={labelCls} style={labelStyle}>Captcha</label>
              <div className="flex flex-wrap items-center gap-3 md:flex-nowrap">
                <div className="relative flex-grow">
                  <Globe className="absolute left-3 top-3.5" size={16} style={{ color: iconColor }} />
                  <input name="userCaptchaInput" value={formData.userCaptchaInput}
                    onChange={handleChange}
                    onPaste={(e) => e.preventDefault()}
                    onCopy={(e) => e.preventDefault()}
                    onCut={(e) => e.preventDefault()}
                    placeholder="Enter Captcha"
                    className={inputBase(errors.captcha)} style={inputStyle(errors.captcha)}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(37,211,188,0.5)"; e.target.style.background = "rgba(37,211,188,0.08)" }}
                    onBlur={(e) => { e.target.style.borderColor = errors.captcha ? "rgba(239,68,68,0.45)" : "rgba(37,211,188,0.15)"; e.target.style.background = "rgba(37,211,188,0.05)" }}
                  />
                </div>

                <div className="flex gap-2">
                  {/* Captcha display box */}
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
                    style={{
                      background: "rgba(37,211,188,0.06)",
                      border: "1px solid rgba(37,211,188,0.18)",
                      color: "rgba(37,211,188,0.6)",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
                    <RotateCcw size={17} />
                  </button>

                  {/* Audio */}
                  <button type="button" onClick={handleAudioCaptcha}
                    className="p-3 transition-all rounded-xl"
                    style={{
                      background: "rgba(37,211,188,0.06)",
                      border: "1px solid rgba(37,211,188,0.18)",
                      color: "rgba(37,211,188,0.6)",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.12)"; e.currentTarget.style.color = TEAL }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.color = "rgba(37,211,188,0.6)" }}>
                    <Volume2 size={17} />
                  </button>
                </div>
              </div>
              {errors.captcha && <p className={errorCls}>{errors.captcha}</p>}
            </div>

            {/* Submit — solid teal like SANTRX button */}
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
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          {/* Separator */}
          <div className="flex items-center gap-2.5 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
            <span className="text-[15px] font-mono" style={{ color: "rgba(37,211,188,0.25)" }}>or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
          </div>

          {/* Login redirect */}
          <button onClick={() => router.push("/login")}
            className="flex items-center justify-center w-full py-3 text-sm font-medium transition-all rounded-xl"
            style={{ background: "transparent", border: "1px solid rgba(37,211,188,0.2)", color: "rgba(37,211,188,0.7)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(37,211,188,0.06)"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.35)"; e.currentTarget.style.color = TEAL }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(37,211,188,0.2)"; e.currentTarget.style.color = "rgba(37,211,188,0.7)" }}>
            Already have an account? Sign In
          </button>

        </div>
      </div>
    </>
  )
}