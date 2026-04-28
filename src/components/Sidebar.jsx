'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Sidebar() {
  const route  = useRouter()
  const [uptime, setUptime] = useState('14h 35m 00s')

  useEffect(() => {
    let secs = 14 * 3600 + 35 * 60
    const t = setInterval(() => {
      secs++
      const h = Math.floor(secs / 3600)
      const m = Math.floor((secs % 3600) / 60)
      const s = secs % 60
      setUptime(`${h}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`)
    }, 1000)
    return () => clearInterval(t)
  }, [])


// const handleSignout = () => {
//   // Remove all auth data from localStorage
//   localStorage.removeItem('authToken')  
//   localStorage.removeItem('botPackage')
//   localStorage.removeItem('userData')
//   localStorage.removeItem('userEmail')
//   localStorage.removeItem('UserId')
  
//   route.push('/login')
// }

  const navItems = [
    {
      group: 'Platform',
      items: [
        { href: '/', label: 'Dashboard', active: true, icon: (
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <rect x="1" y="1" width="6" height="6" rx="1"/>
            <rect x="9" y="1" width="6" height="6" rx="1"/>
            <rect x="1" y="9" width="6" height="6" rx="1"/>
            <rect x="9" y="9" width="6" height="6" rx="1"/>
          </svg>
        )},
        { href: '/arbionengine', label: 'Arb Engine', live: true, icon: (
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="8" cy="8" r="2.5"/>
            <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.5 3.5l1 1M11.5 11.5l1 1M11.5 3.5l-1 1M4.5 11.5l-1 1" strokeLinecap="round"/>
          </svg>
        )},
        { href: '/analytics', label: 'Analytics', icon: (
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="1,13 5,8 8,10.5 11,6 15,9"/>
          </svg>
        )},
        { href: '/simulate', label: 'Simulate', badge: 'Beta', icon: (
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="2" y="3" width="5" height="5" rx="1"/>
            <rect x="9" y="8" width="5" height="5" rx="1"/>
            <path d="M7 5.5h2M5 11h4" strokeLinecap="round"/>
          </svg>
        )},
      ]
    },
    // {
    //   group: 'Finance',
    //   items: [
    //     { href: '/wallet', label: 'Wallet', icon: (
    //       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
    //         <rect x="1" y="4" width="14" height="9" rx="1.5"/>
    //         <path d="M10 8.5h2.5M1 7h14" strokeLinecap="round"/>
    //       </svg>
    //     )},
    //     { href: '/community', label: 'Community', icon: (
    //       <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
    //         <circle cx="5.5" cy="5" r="2.5"/>
    //         <circle cx="11" cy="5.5" r="2"/>
    //         <path d="M1 14c0-2.5 2-4.5 4.5-4.5S10 11.5 10 14"/>
    //         <path d="M12.5 9.5c1.4.4 2.5 1.7 2.5 3.5" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    //       </svg>
    //     )},
    //   ]
    // },
    {
      group: 'Account',
      items: [
        { href: '/profile', label: 'Profile', icon: (
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <circle cx="8" cy="5.5" r="3"/>
            <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" opacity=".8"/>
          </svg>
        )},

        
//        { href: '#', label: 'Signout', icon: (
//   <svg 
//     className="w-4 h-4 text-red-500" 
//     viewBox="0 0 24 24" 
//     fill="none" 
//     stroke="currentColor" 
//     strokeWidth="2" 
//     strokeLinecap="round" 
//     strokeLinejoin="round"
//   >
//     <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//     <polyline points="16 17 21 12 16 7" />
//     <line x1="21" y1="12" x2="9" y2="12" />
//   </svg>
// ), className: "text-red-500 hover:text-red-400",
// onClick: handleSignout }
      ]
    }
  ]

  return (
    <aside className="relative flex flex-col w-[215px] h-screen bg-[#060f20]  flex-shrink-0 z-10 overflow-hidden">
      <div className="sb-glow" />

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-[18px] border-b border-[rgba(124,58,237,0.1)]">
       <img src="/Logo.png" alt="Logo" className="object-contain w-auto h-10" />
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2.5 overflow-y-auto">
        {navItems.map(group => (
          <div key={group.group}>
            <div className="text-[9.5px] font-bold tracking-[0.7px] uppercase text-[var(--t3)] px-2.5 pt-4 pb-1.5">{group.group}</div>
            {group.items.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-2.5 py-[9px] rounded-lg text-[12.5px] font-medium mb-0.5 transition-all duration-200 group relative
                  ${item.active
                    ? 'bg-[rgba(124,58,237,0.15)] text-[#a78bfa] border border-[rgba(124,58,237,0.2)]'
                    : 'text-[var(--t2)] hover:bg-[rgba(124,58,237,0.08)] hover:text-[var(--t1)]'
                  }`}
              >
                <span className={item.active ? 'text-[#a78bfa]' : 'text-[var(--t3)] group-hover:text-[var(--t2)]'}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] pulse-dot shadow-[0_0_5px_#10b981]" />
                )}
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[rgba(6,182,212,0.15)] text-[#06b6d4] border border-[rgba(6,182,212,0.2)] tracking-wide">{item.badge}</span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Bot status */}
      <div className="px-4 py-3 border-t border-[rgba(124,58,237,0.1)] bg-[rgba(16,185,129,0.04)]">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_5px_#10b981] pulse-dot" />
          <span className="text-[10px] font-bold tracking-widest text-[#10b981] uppercase">Engine Live</span>
        </div>
        <div className="font-mono text-[10.5px] text-[var(--t3)]">↑ {uptime}</div>
      </div>
    </aside>
  )
}
