'use client'
import { useState, useEffect } from 'react'
import Link from "next/link";

export default function Topbar({ onOpenRef, sidebarOpen, setSidebarOpen }) {
  const [activeChain, setActiveChain] = useState('SOL')
  const [userEmail, setUserEmail] = useState('')
  const [userId, setUserId] = useState('')

  const chains = [
    { id: 'SOL', color: '#9945ff' },
    { id: 'ETH', color: '#627eea' },
    { id: 'BSC', color: '#f3ba2f' },
  ]

  useEffect(() => {
    // Get email from localStorage
    const email = localStorage.getItem('userEmail')
    if (email) {
      setUserEmail(email)
      const extractedUserId = email
      setUserId(extractedUserId)
    }
  }, [])

  return (
    <div className="flex items-center gap-3 px-5 py-3 border-b border-[rgba(124,58,237,0.1)] bg-[#060f20] flex-shrink-0 flex-wrap">
      <button 
        className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 mr-2 -ml-1"
        onClick={() => setSidebarOpen((open) => !open)}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="text-sm font-bold text-[var(--t1)] mr-auto">System Overview</div>

      {/* Chain chips */}
      <div className="flex gap-1.5">
        {chains.map(c => (
          <button
            key={c.id}
            onClick={() => setActiveChain(c.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all border
              ${activeChain === c.id
                ? 'border-[rgba(124,58,237,0.4)] bg-[rgba(124,58,237,0.15)] text-[var(--t1)]'
                : 'border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] text-[var(--t3)] hover:border-[rgba(124,58,237,0.2)]'
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.color }} />
            {c.id}
          </button>
        ))}
      </div>

      {/* Gas */}
      <div className="text-[11.5px] text-[var(--t3)] font-mono bg-[rgba(255,255,255,0.04)] px-2.5 py-1 rounded-lg border border-[rgba(255,255,255,0.06)]">
        ⛽ 43 gwei
      </div>

      {/* User ID Display */}
      {userId && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(124,58,237,0.1)] border border-[rgba(124,58,237,0.2)]">
          <svg className="w-3.5 h-3.5 text-[#a78bfa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[11px] font-mono text-[#a78bfa] font-semibold">
            {userId}
          </span>
        </div>
      )}

      {/* Invite & Earn */}
      {/* <button
        onClick={onOpenRef}
        className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--t2)] hover:text-[#a78bfa] transition-colors px-3 py-1.5 rounded-lg border border-[rgba(124,58,237,0.15)] hover:border-[rgba(124,58,237,0.35)] hover:bg-[rgba(124,58,237,0.06)] w-auto inline-flex"
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="5" r="2.5"/>
          <circle cx="5" cy="7" r="2"/>
          <path d="M1 14c0-2.2 1.8-4 4-4s4 1.8 4 4" strokeLinecap="round"/>
          <path d="M10 9c1.7.3 3 1.8 3 3.5" strokeLinecap="round"/>
        </svg>
        Invite & Earn
      </button> */}

      {/* Deposit */}
      {/* <button className="text-[11.5px] font-bold px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] text-white hover:opacity-90 transition-opacity shadow-[0_0_12px_rgba(124,58,237,0.35)]">
        + Deposit
      </button> */}

      {/* Avatar with User ID initial */}
      {/* <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-105 transition-transform shadow-[0_0_8px_rgba(124,58,237,0.4)]">
        {userId ? userId.charAt(0).toUpperCase() : 'A'}
      </div> */}
      <Link href="/profile">
  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-105 transition-transform shadow-[0_0_8px_rgba(124,58,237,0.4)]">
    {userId ? userId.charAt(0).toUpperCase() : 'A'}
  </div>
</Link>
    </div>
  )
}