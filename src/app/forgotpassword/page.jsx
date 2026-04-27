// "use client";
// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import { Mail, RotateCcw, Volume2, ArrowLeft } from "lucide-react";
// import Link from "next/link";
// import toast, { Toaster } from "react-hot-toast";

// // Helper function: Create random captcha string
// const createRandomString = () => {
//   const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//   let result = "";
//   for (let i = 0; i < 6; i++) {
//     result += chars.charAt(Math.floor(Math.random() * chars.length));
//   }
//   return result;
// };

// export default function ForgotPasswordPage() {
//   const router = useRouter();
  
//   const [email, setEmail] = useState("");
//   const [captchaInput, setCaptchaInput] = useState("");
//   const [captchaText, setCaptchaText] = useState(() => createRandomString());
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Captcha refresh function
//   const handleRefreshCaptcha = (e) => {
//     if (e) e.preventDefault();
//     const newCaptcha = createRandomString();
//     setCaptchaText(newCaptcha);
//     setCaptchaInput("");
//     setError("");
//   };

//   // Audio function for captcha
//   const handleAudioCaptcha = (e) => {
//     e.preventDefault();
//     if ("speechSynthesis" in window) {
//       const speakText = captchaText.split("").join(" ");
//       const msg = new SpeechSynthesisUtterance(speakText);
//       msg.rate = 0.8;
//       window.speechSynthesis.speak(msg);
//     }
//   };

//   const validateForm = () => {
//     // Email validation
//     if (!email || !email.trim()) {
//       toast.error("Email is required");
//       return false;
//     }
//     if (!/^\S+@\S+\.\S+$/.test(email)) {
//       toast.error("Please enter a valid email address");
//       return false;
//     }

//     // Captcha validation
//     if (!captchaInput || !captchaInput.trim()) {
//       toast.error("Captcha is required");
//       return false;
//     }
//     if (captchaInput.toUpperCase() !== captchaText) {
//       toast.error("Invalid captcha");
//       handleRefreshCaptcha();
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!validateForm()) return;
    
//     setLoading(true);

//     try {
//       const requestBody = {
//         email: email.trim()
//       };

//       console.log("Sending request:", requestBody);

//       const response = await fetch("https://apis.arbionai.com/api/Authentication/forgotPassword", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(requestBody),
//       });

//       const data = await response.json();
      
//       if (!response.ok) throw new Error(data.message || "Failed to send reset email");
      
//       toast.success(data.message || "Password reset email sent successfully! 📧");
      
//       // Reset form
//       setEmail("");
//       setCaptchaInput("");
//       handleRefreshCaptcha();
      
//       // Redirect to login after 3 seconds
//       setTimeout(() => {
//         router.push("/login");
//       }, 3000);
      
//     } catch (err) {
//       toast.error(err.message);
//       handleRefreshCaptcha();
//       setCaptchaInput("");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const inputCls = (hasError = false) =>
//     `w-full px-3 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border ${
//       hasError ? 'border-red-500/50 focus:border-red-500/60' : 'border-purple-500/20 focus:border-purple-500/60'
//     } outline-none focus:bg-purple-500/[0.12] transition-all`

//   return (
//     <>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000,
//           style: {
//             background: '#081226',
//             color: '#e8e4ff',
//             border: '1px solid rgba(99,76,210,0.3)',
//             borderRadius: '12px',
//           },
//           success: {
//             iconTheme: {
//               primary: '#10b981',
//               secondary: '#e8e4ff',
//             },
//           },
//           error: {
//             iconTheme: {
//               primary: '#ef4444',
//               secondary: '#e8e4ff',
//             },
//           },
//         }}
//       />
      
//       <div className="relative min-h-screen flex items-center justify-center bg-[#040c1a] overflow-hidden px-4 py-10">
//         {/* Background grid */}
//         <div
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(99,76,210,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(99,76,210,0.07) 1px, transparent 1px)",
//             backgroundSize: "40px 40px",
//           }}
//         />

//         {/* Orb effects */}
//         <div
//           className="absolute rounded-full pointer-events-none -top-28 -left-28 w-96 h-96"
//           style={{ background: "rgba(99,76,210,0.18)", filter: "blur(60px)" }}
//         />
//         <div
//           className="absolute w-64 h-64 rounded-full pointer-events-none -bottom-20 -right-16"
//           style={{ background: "rgba(29,158,117,0.12)", filter: "blur(60px)" }}
//         />

//         {/* Card */}
//         <div className="relative z-10 w-full max-w-md rounded-2xl border border-purple-500/20 bg-[#081226]/80 backdrop-blur-md px-8 py-10">
//           {/* Top shimmer line */}
//           <div
//             className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
//             style={{ background: "linear-gradient(90deg, transparent, rgba(99,76,210,0.7), transparent)" }}
//           />

//           {/* Logo */}
//           <div className="flex items-center gap-2.5 mb-1 justify-center">
//             <span className="text-[22px] font-bold tracking-tight text-purple-100 font-sans">
//               Arbion<span className="text-emerald-500">.</span>ai
//             </span>
//           </div>

//           {/* Divider */}
//           <div className="flex items-center gap-3 mt-4 mb-7">
//             <div className="flex-1 h-px bg-purple-500/20" />
//             <span className="text-[10px] font-mono tracking-widest uppercase text-purple-300/40">
//               Forgot Password
//             </span>
//             <div className="flex-1 h-px bg-purple-500/20" />
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             {/* Error Message */}
//             {error && (
//               <div className="px-3 py-2.5 rounded-lg border border-red-500/25 bg-red-500/10 text-red-300 text-[11px] font-mono">
//                 ! {error}
//               </div>
//             )}

//             {/* Email field */}
//             <div>
//               <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <Mail
//                   className="absolute left-3 top-3.5 text-purple-700"
//                   size={18}
//                 />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="Enter your registered email"
//                   required
//                   className="w-full pl-10 pr-3 py-3 rounded-xl text-sm text-purple-100 placeholder-purple-300/30 bg-purple-500/[0.07] border border-purple-500/20 outline-none focus:border-purple-500/60 focus:bg-purple-500/[0.12] transition-all"
//                 />
//               </div>
//               <p className="mt-1.5 text-[10px] font-mono text-purple-400/40">
//                 We'll send a password reset link to this email
//               </p>
//             </div>

//             {/* Captcha Section */}
//             <div className="space-y-1">
//               <label className="block text-[10px] font-mono tracking-[1.5px] uppercase text-purple-300/50 mb-1.5">
//                 Captcha
//               </label>
//               <div className="flex flex-wrap items-center gap-3 md:flex-nowrap">
//                 <div className="relative flex-grow">
//                   <input
//                     value={captchaInput}
//                     onChange={(e) => setCaptchaInput(e.target.value)}
//                     onPaste={(e) => e.preventDefault()}
//                     onCopy={(e) => e.preventDefault()}
//                     onCut={(e) => e.preventDefault()}
//                     placeholder="Enter Captcha"
//                     className={inputCls()}
//                     required
//                   />
//                 </div>

//                 <div className="flex gap-2">
//                   <div className="bg-slate-100 rounded-lg px-4 flex items-center justify-center min-w-[130px] h-[48px] border-2 border-purple-500/20 select-none overflow-hidden">
//                     <span className="text-slate-800 font-black tracking-[0.3em] text-xl italic line-through decoration-purple-500/40 decoration-wavy">
//                       {captchaText}
//                     </span>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={handleRefreshCaptcha}
//                     className="p-3 text-purple-400 transition border rounded-lg bg-purple-900/40 hover:bg-purple-800 border-purple-500/30"
//                   >
//                     <RotateCcw size={18} />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={handleAudioCaptcha}
//                     className="p-3 text-purple-400 transition border rounded-lg bg-purple-900/40 hover:bg-purple-800 border-purple-500/30"
//                   >
//                     <Volume2 size={18} />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full mt-4 py-3 rounded-xl text-sm font-semibold tracking-wide text-purple-100 border border-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-85 active:scale-[0.99] transition-all flex justify-center items-center gap-2"
//               style={{ background: "linear-gradient(135deg, #534ab7, #3c3489)" }}
//             >
//               {loading && (
//                 <span className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin" />
//               )}
//               {loading ? "Sending..." : "Send Reset Link"}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="flex items-center gap-2.5 my-6">
//             <div className="flex-1 h-px bg-purple-500/15" />
//             <span className="text-[10px] font-mono text-purple-300/30">or</span>
//             <div className="flex-1 h-px bg-purple-500/15" />
//           </div>

//           {/* Back to Login Button */}
//           <button
//             onClick={() => router.push('/login')}
//             className="w-full py-3 rounded-xl text-sm font-medium text-emerald-500 border border-emerald-500/30 bg-transparent hover:bg-emerald-500/[0.08] hover:border-emerald-500/50 transition-all flex items-center justify-center gap-2"
//           >
//             <ArrowLeft size={16} />
//             Back to Login
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const MailIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )

  const ArrowLeftIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  )

  const validateForm = () => {
    if (!email || !email.trim()) {
      toast.error("Email is required");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;
    setLoading(true);

    try {
      const response = await fetch(
        "https://apis.arbionai.com/api/Authentication/forgotPassword",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to send reset email");

      toast.success(data.message || "Password reset link sent!");
      setEmail("");
      setTimeout(() => router.push("/login"), 3000);

    } catch (err) {
      toast.error(err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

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
          success: { iconTheme: { primary: "#25d3bc", secondary: "#061417" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#e0faf6" } },
        }}
      />

      <div className="relative min-h-screen flex items-center justify-center bg-[#061417] overflow-hidden px-4 py-10">

        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37,211,188,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,211,188,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Orb top-left — teal */}
        <div
          className="absolute rounded-full pointer-events-none -top-32 -left-32 w-[420px] h-[420px]"
          style={{ background: "rgba(37,211,188,0.08)", filter: "blur(80px)" }}
        />

        {/* Orb bottom-right — deeper teal */}
        <div
          className="absolute rounded-full pointer-events-none -bottom-24 -right-20 w-72 h-72"
          style={{ background: "rgba(15,110,86,0.12)", filter: "blur(70px)" }}
        />

        {/* Orb center — subtle glow */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none top-1/2 left-1/2 w-96 h-96"
          style={{ background: "rgba(37,211,188,0.03)", filter: "blur(100px)" }}
        />

        {/* Card */}
        <div
          className="relative z-10 w-full max-w-md px-8 py-10 rounded-2xl"
          style={{
            background: "rgba(6,20,23,0.92)",
            border: "1px solid rgba(37,211,188,0.15)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 60px rgba(37,211,188,0.05), inset 0 1px 0 rgba(37,211,188,0.08)",
          }}
        >

          {/* Top shimmer line — teal */}
          <div
            className="absolute top-0 w-3/5 h-px -translate-x-1/2 left-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(37,211,188,0.6), transparent)" }}
          />

          {/* Logo */}
          <div className="flex items-center justify-center mb-1">
            <img
              src="/Logo.png"
              alt="Logo"
              className="object-contain w-auto h-10"
            />
          </div>


          {/* Divider */}
          <div className="flex items-center gap-3 mt-6 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
            <span
              className="text-[12px] tracking-widest uppercase"
              style={{ color: "rgba(37,211,188,0.35)", fontFamily: "monospace" }}
            >
              Forgot Password
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.12)" }} />
          </div>

          

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Error */}
            {error && (
              <div
                className="px-3 py-2.5 rounded-lg text-[11px]"
                style={{
                  background: "rgba(239,68,68,0.07)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  color: "rgba(252,165,165,0.9)",
                  fontFamily: "monospace",
                }}
              >
                ! {error}
              </div>
            )}

            {/* Email field */}
            <div>
              <label
                className="block text-[11px] tracking-[1.5px] uppercase mb-1.5"
                style={{ color: "rgba(37,211,188,0.45)", fontFamily: "monospace" }}
              >
                Email Address
              </label>
              <div className="relative">
                <span
                  className="absolute -translate-y-1/2 pointer-events-none left-3 top-1/2"
                  style={{ color: "rgba(37,211,188,0.35)" }}
                >
                  <MailIcon />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                  className="w-full py-3 pr-3 text-sm transition-all outline-none pl-9 rounded-xl"
                  style={{
                    background: "rgba(37,211,188,0.05)",
                    border: "1px solid rgba(37,211,188,0.15)",
                    color: "#e0faf6",
                    caretColor: "#25d3bc",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(37,211,188,0.5)"
                    e.target.style.background = "rgba(37,211,188,0.08)"
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(37,211,188,0.15)"
                    e.target.style.background = "rgba(37,211,188,0.05)"
                  }}
                />
              </div>
             
            </div>

            {/* Submit button — teal fill like SANTRX */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 rounded-xl text-sm font-bold tracking-widest uppercase transition-all flex justify-center items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
              style={{
                background: loading ? "rgba(37,211,188,0.5)" : "#25d3bc",
                color: "#061417",
                boxShadow: loading ? "none" : "0 4px 24px rgba(37,211,188,0.25)",
              }}
              onMouseEnter={(e) => { if (!loading) e.target.style.filter = "brightness(1.1)" }}
              onMouseLeave={(e) => { e.target.style.filter = "brightness(1)" }}
            >
              {loading && (
                <span
                  className="w-4 h-4 border-2 rounded-full animate-spin"
                  style={{ borderColor: "rgba(6,20,23,0.3)", borderTopColor: "#061417" }}
                />
              )}
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

          </form>

          {/* Separator */}
          <div className="flex items-center gap-2.5 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
            <span
              className="text-[15px]"
              style={{ color: "rgba(37,211,188,0.25)", fontFamily: "monospace" }}
            >
              or
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(37,211,188,0.08)" }} />
          </div>

          {/* Back to login — teal outline */}
          <button
            onClick={() => router.push("/login")}
            className="flex items-center justify-center w-full gap-2 py-3 text-sm font-medium transition-all rounded-xl"
            style={{
              background: "transparent",
              border: "1px solid rgba(37,211,188,0.2)",
              color: "rgba(37,211,188,0.7)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(37,211,188,0.06)"
              e.currentTarget.style.borderColor = "rgba(37,211,188,0.35)"
              e.currentTarget.style.color = "#25d3bc"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.borderColor = "rgba(37,211,188,0.2)"
              e.currentTarget.style.color = "rgba(37,211,188,0.7)"
            }}
          >
            <ArrowLeftIcon />
            Back to Login
          </button>

        </div>
      </div>
    </>
  );
}