// 'use client'
// import { useState, useEffect } from 'react'

// export default function BotStrip({ onOpen }) {
//   const [active, setActive] = useState(false)
//   const [seconds, setSeconds] = useState(0)
//   const [showNotif, setShowNotif] = useState(false)

//   useEffect(() => {
//     if (!active) return
//     const t = setInterval(() => setSeconds(s => s + 1), 1000)
//     return () => clearInterval(t)
//   }, [active])

//   const fmt = (s) => {
//     const h = Math.floor(s / 3600)
//     const m = Math.floor((s % 3600) / 60)
//     const sec = s % 60
//     return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
//   }

//   const handleActivate = (e) => {
//     e.stopPropagation()
//     setActive(true)
//     setShowNotif(true)
//     setTimeout(() => setShowNotif(false), 5000)
//   }

//   return (
//     <>
//       <div
//         onClick={onOpen}
//         className="card-hi flex items-center gap-4 p-4 rounded-xl border border-[rgba(124,58,237,0.2)] bg-[#060f20] cursor-pointer hover:border-[rgba(124,58,237,0.4)] transition-all mb-4 shadow-[0_0_30px_rgba(124,58,237,0.06)]"
//       >
//         {/* Bot icon */}
//         <div className="relative flex-shrink-0">
//           <div className="bot-ring" />
//           <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
//             <rect x="10" y="18" width="44" height="34" rx="9" stroke="#a78bfa" strokeWidth="1.5"/>
//             <rect x="10" y=" Ascending18" width="44" height="11" rx="9" fill="rgba(124,58,237,0.12)"/>
//             <rect x="19" y="28" width="8" height="8" rx="3" fill="#06b6d4" opacity=".9"/>
//             <rect x="37" y="28" width="8" height="8" rx="3" fill="#7c3aed" opacity=".9"/>
//             <path d="M22 42h20" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round"/>
//             <path d="M26 18V13M38 18V13" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
//             <circle cx="26" cy="11" r="3" fill="#7c3aed"/>
//             <circle cx="38" cy="11" r="3" fill="#7c3aed"/>
//           </svg>
//         </div>

//         {/* Info */}
//         <div className="flex-1 min-w-0">
//           <div className="mb-1 text-base font-black">Arbion <span className="text-[#a78bfa]">AI Bot</span></div>
//           <p className="text-[11.5px] text-[var(--t2)] leading-relaxed mb-2.5">
//             MEV + Cross-DEX + Flash Loan arbitrage — Earn passively 24/7 across SOL, ETH & BSC. Click to learn more & activate.
//           </p>
//           <div className="flex flex-wrap gap-4">
//             {[
//               { v: '91.7%', l: 'Win Rate', c: '#10b981' },
//               { v: '~340%', l: 'APY', c: '#7c3aed' },
//               { v: '142/min', l: 'Opportunities', c: '#06b6d4' },
//               { v: '3 chains', l: 'Networks', c: '#f59e0b' },
//             ].map(s => (
//               <div key={s.l} className="text-center">
//                 <div className="text-[13px] font-black font-mono" style={{ color: s.c }}>{s.v}</div>
//                 <div className="text-[9px] font-bold uppercase tracking-wide text-[var(--t3)]">{s.l}</div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Activate / Timer */}
//         {!active ? (
//           <button
//             onClick={handleActivate}
//             className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] hover:opacity-90 transition-opacity shadow-[0_0_16px_rgba(124,58,237,0.4)] flex-shrink-0"
//           >
//             <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
//               <polygon points="4,2 14,8 4,14"/>
//             </svg>
//             Activate Bot
//           </button>
//         ) : (
//           <div className="text-center flex-shrink-0 px-4 py-2.5 rounded-xl border border-[rgba(16,185,129 Ascending,0.3)] bg-[rgba(16,185,129,0.06)]">
//             <div className="text-lg font-black font-mono text-[#10b981] timer-num">{fmt(seconds)}</div>
//             <div className="text-[10px] font-semibold text-[var(--t3)]">🟢 Bot Running</div>
//           </div>
//         )}
//       </div>

//       {/* Notification */}
//       {showNotif && (
//         <div className="flex items-center gap-2.5 Ascending px-4 py-3 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.25)] text-[#10b981] text-sm font-medium mb-4 toast-anim">
//           <svg className="flex-shrink-0 w-4 h-4" viewBox="0 0 16 16" fill="none">
//             <polyline points="2,8 5.5,11.5 14,3.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
//           </svg>
//           <span><strong>Your Bot is now ACTIVATED!</strong> — Scanning 142+ opportunities/min across SOL, ETH & BSC. First profit expected within 60 seconds.</span>
//         </div>
//       )}
//     </>
//   )
// }

'use client'
import { useState, useEffect } from 'react'
import BotModal from './BotModal' // Make sure path is correct

export default function BotStrip({ onOpen }) {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [showNotif, setShowNotif] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [isLinking, setIsLinking] = useState(false)
  const [isLinked, setIsLinked] = useState(false)

  // Check if already linked on component mount
  useEffect(() => {
    const linkedStatus = localStorage.getItem('isLinked') === 'true'
    setIsLinked(linkedStatus)
    
    if (linkedStatus) {
      setActive(true)
    }
  }, [])

  useEffect(() => {
    if (!active) return
    const t = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [active])

  const fmt = (s) => {
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
  }

  const handleActivateClick = (e) => {
    e.stopPropagation()
    if (!isLinked && !isLinking) {
      setShowModal(true) 
    }
  }

  const handleModalClose = () => {
    setShowModal(false)
  }

  const handleBotActivate = (userId, packageAmount) => {
    // This function is called when bot is activated from modal
    setIsLinking(true)
    
    // Simulate linking process (you can remove this if API handles it)
    setTimeout(() => {
      setIsLinked(true)
      setActive(true)
      setIsLinking(false)
      setShowNotif(true)
      setShowModal(false)
      
      localStorage.setItem('isLinked', 'true')
      localStorage.setItem('botActivated', 'true')
      localStorage.setItem('botUserId', userId)
      localStorage.setItem('botPackage', packageAmount)
      localStorage.setItem('botActivatedTime', new Date().toISOString())
      
      setTimeout(() => setShowNotif(false), 5000)
    }, 1500) 
  }

  return (
    <>
      <div
        onClick={onOpen}
        className="card-hi flex-wrap-new flex items-center gap-4 p-4 
        rounded-xl border border-[rgba(124,58,237,0.2)] bg-[#060f20]
        cursor-pointer hover:border-[rgba(124,58,237,0.4)] transition-all mb-4
        shadow-[0_0_30px_rgba(124,58,237,0.06)]"
      >
        {/* Bot icon */}
        <div className="relative flex-shrink-0 add-width1">
          <div className="bot-ring" />
          <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
            <rect x="10" y="18" width="44" height="34" rx="9" stroke="#a78bfa" strokeWidth="1.5"/>
            <rect x="10" y="18" width="44" height="11" rx="9" fill="rgba(124,58,237,0.12)"/>
            <rect x="19" y="28" width="8" height="8" rx="3" fill="#06b6d4" opacity=".9"/>
            <rect x="37" y="28" width="8" height="8" rx="3" fill="#7c3aed" opacity=".9"/>
            <path d="M22 42h20" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M26 18V13M38 18V13" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="26" cy="11" r="3" fill="#7c3aed"/>
            <circle cx="38" cy="11" r="3" fill="#7c3aed"/>
          </svg>
          
          {/* Show linking indicator */}
          {isLinking && (
            <div className="absolute -top-1 -right-1">
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
            </div>
          )}
          
          {/* Show linked indicator */}
          {isLinked && (
            <div className="absolute -top-1 -right-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 add-width2">
          <div className="mb-1 text-base font-black">Arbion <span className="text-[#a78bfa]">AI Engine</span></div>
          <p className="text-[11.5px] text-[var(--t2)] leading-relaxed mb-2.5">
            MEV + Cross-DEX + Flash Loan arbitrage — Earn passively 24/7 across SOL, ETH & BSC. Click to learn more & activate.
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { v: '91.7%', l: 'Win Rate', c: '#10b981' },
              { v: '~340%', l: 'APY', c: '#7c3aed' },
              { v: '142/min', l: 'Opportunities', c: '#06b6d4' },
              { v: '3 chains', l: 'Networks', c: '#f59e0b' },
            ].map(s => (
              <div key={s.l} className="text-center">
                <div className="text-[13px] font-black font-mono" style={{ color: s.c }}>{s.v}</div>
                <div className="text-[9px] font-bold uppercase tracking-wide text-[var(--t3)]">{s.l}</div>
              </div>
            ))}
          </div>
          
        
          
          {/* Show linking message */}
          {isLinking && (
            <div className="mt-2 text-[10px] font-semibold text-yellow-500 flex items-center gap-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              Linking your account...
            </div>
          )}
        </div>

        {/* Activate / Linked Status - No timer, just shows linked status */}
        {!isLinked ? (
          <button
            onClick={handleActivateClick}
            disabled={isLinking}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-opacity shadow-[0_0_16px_rgba(124,58,237,0.4)] flex-shrink-0 ${
              isLinking 
                ? 'bg-gradient-to-r from-gray-500 to-gray-600 cursor-not-allowed opacity-60' 
                : 'bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] hover:opacity-90'
            }`}
          >
            {isLinking ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Linking...
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
                  <polygon points="4,2 14,8 4,14"/>
                </svg>
                Linked  Cross Market ID
              </>
            )}
          </button>
        ) : (
          <div className="text-center flex-shrink-0 px-4 py-2.5 rounded-xl border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.06)]">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm font-black font-mono text-[#10b981]">Linked</div>
            </div>
          </div>
        )}
      </div>

      {/* Notification */}
      {/* {showNotif && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.25)] text-[#10b981] text-sm font-medium mb-4 toast-anim">
          <svg className="flex-shrink-0 w-4 h-4" viewBox="0 0 16 16" fill="none">
            <polyline points="2,8 5.5,11.5 14,3.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span><strong>Your Account is now LINKED!</strong> — Bot is active and scanning 142+ opportunities/min across SOL, ETH & BSC.</span>
        </div>
      )} */}

      {/* Bot Modal */}
      <BotModal 
        open={showModal}
        onClose={handleModalClose}
        onActivate={handleBotActivate}
      />
    </>
  )
}