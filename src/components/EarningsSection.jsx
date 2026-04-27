'use client'

const profits = [16,283,269,31,17,160,138,253,49,207,233,260,227,301,43,15,338,16,83,107,79,226,118,220,52,77,270,37]
const days = ['M','T','W','T','F','S','S']
const max = Math.max(...profits)

function getColor(v) {
  const ratio = v / max
  const r = Math.round(126 + 42 * ratio)
  const g = Math.round(63 + 91 * ratio)
  const b = Math.round(232 - 87 * ratio)
  return `rgba(${r},${g},${b},${0.14 + ratio * 0.86})`
}

export function Heatmap() {
  return (
    <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.05)]">
      <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--t3)] mb-2">Profit Heatmap · 28d</div>
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {days.map(d => (
          <div key={d} className="text-[8px] text-[var(--t3)] text-center">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {profits.map((v, i) => (
          <div
            key={i}
            className="relative hm-cell group"
            style={{ background: getColor(v) }}
            title={`$${v} profit`}
          >
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#0a0a1a] border border-[rgba(124,58,237,0.3)] text-[#a78bfa] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              ${v}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function EarningsTracker() {
  const total = 8241
  const limit = 12000
  const remaining = limit - total
  const pct = ((total / limit) * 100).toFixed(1)

  const breakdown = [
    { label: 'Trading', val: '$4,286', pct: '52%', color: '#22d3ee' },
    { label: 'Level', val: '$1,841', pct: '22%', color: '#34d399' },
    { label: 'Affiliate', val: '$841', pct: '16%', color: '#a78bfa' },
    { label: 'Compound', val: '$1,274', pct: '10%', color: '#fbbf24' },
  ]

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: 'Total Earned', val: `$${total.toLocaleString()}`, c: '#7c3aed', bg: 'rgba(124,58,237,0.08)', border: 'rgba(124,58,237,0.2)' },
          { label: 'Income Limit', val: `$${limit.toLocaleString()}`, c: '#ef4444', bg: 'rgba(239,68,68,0.06)', border: 'rgba(239,68,68,0.2)' },
          { label: 'Remaining', val: `$${remaining.toLocaleString()}`, c: '#10b981', bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.2)' },
        ].map(s => (
          <div key={s.label} className="rounded-lg p-2.5 text-center border" style={{ background: s.bg, borderColor: s.border }}>
            <div className="text-[9.5px] font-bold uppercase tracking-wider text-[var(--t3)] mb-0.5">{s.label}</div>
            <div className="font-mono text-lg font-black" style={{ color: s.c }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-between text-[10.5px] text-[var(--t2)] mb-1">
        <span>Income Used</span>
        <span className="font-mono font-bold text-[#7c3aed]">{pct}%</span>
      </div>
      <div className="h-2 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden mb-4">
        <div
          className="h-full rounded-full earn-prog-fill"
          style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
        />
      </div>

      {/* Breakdown */}
      <div className="pt-3 border-t border-[rgba(255,255,255,0.05)]">
        <div className="text-[12.5px] font-bold mb-3">Income Breakdown</div>
        <div className="flex items-center gap-4">
          {/* Mini donut */}
          <svg viewBox="0 0 80 80" className="flex-shrink-0 w-20 h-20 -rotate-90">
            {breakdown.reduce((acc, b, i) => {
              const pctVal = parseInt(b.pct) / 100
              const circumference = 2 * Math.PI * 28
              const strokeDasharray = `${pctVal * circumference} ${circumference}`
              const strokeDashoffset = -acc.offset * circumference
              acc.elements.push(
                <circle key={i} cx="40" cy="40" r="28" fill="none" stroke={b.color} strokeWidth="14"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  opacity="0.85"
                />
              )
              acc.offset += pctVal
              return acc
            }, { offset: 0, elements: [] }).elements}
          </svg>
          <div className="flex-1 space-y-2">
            {breakdown.map(b => (
              <div key={b.label} className="flex items-center justify-between text-[11.5px]">
                <div className="flex items-center gap-1.5">
                  <div className="flex-shrink-0 w-2 h-2 rounded-sm" style={{ background: b.color }} />
                  <span className="text-[var(--t2)]">{b.label}</span>
                </div>
                <span className="font-mono font-bold">{b.val} <span className="text-[10px] text-[var(--t3)]">{b.pct}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

