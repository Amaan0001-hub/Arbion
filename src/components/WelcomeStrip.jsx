'use client'
import { useState, useEffect } from 'react'

export default function WelcomeStrip() {
  const [greeting, setGreeting] = useState('Good morning')

  useEffect(() => {
    const h = new Date().getHours()
    if (h < 12) setGreeting('Good morning')
    else if (h < 17) setGreeting('Good afternoon')
    else setGreeting('Good evening')
  }, [])

  return (
    <div className="flex items-center gap-3 px-5 py-2.5 border-b border-[rgba(124,58,237,0.08)] bg-[rgba(124,58,237,0.03)] flex-wrap gap-y-2">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] flex items-center justify-center text-xs font-black text-white flex-shrink-0">
        A
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-bold">{greeting} arbion123 ☀️</div>
        <div className="text-[10px] text-[var(--t3)]">Last login: Today 09:14 AM · 0x8b5…cf6A · IP 192.168.x.x</div>
      </div>
      <div className="flex flex-wrap gap-2">
        {[
          { dot: '#10b981', label: 'Bot', val: 'ACTIVE', c: '#10b981' },
          { dot: '#7c3aed', label: 'Today', val: '+$341.25', c: '#7c3aed' },
          { dot: '#f59e0b', label: 'Uptime', val: '14h 35m', c: '#f59e0b' },
        ].map(p => (
          <div key={p.label} className="flex items-center gap-1.5 text-[11.5px] px-2.5 py-1 bg-[rgba(255,255,255,0.03)] rounded-lg border border-[rgba(255,255,255,0.06)]">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.dot, boxShadow: `0 0 4px ${p.dot}` }} />
            <span className="text-[var(--t3)]">{p.label}</span>
            <span className="font-bold" style={{ color: p.c }}>{p.val}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
