'use client'
import { useEffect, useState } from 'react'

const EXPLORERS = {
  sol: 'https://solscan.io/tx/',
  eth: 'https://etherscan.io/tx/',
  bsc: 'https://bscscan.com/tx/',
}

const chains = ['SOL', 'ETH', 'BSC']
const types = ['MEV', 'Flash Loan', 'Cross-DEX', 'Triangular']
const pairs = ['SOL/USDC', 'ETH/USDT', 'BTC/USDT', 'BNB/BUSD', 'MATIC/USDC', 'LINK/USDT', 'AVAX/USDC']
const routes = ['Jupiter→Uniswap v3', 'Orca→Curve', 'Balancer→PancakeSwap', 'SushiSwap→Raydium', 'Uniswap v3→Balancer', 'PancakeSwap→Orca']

function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)] }
function randHex() { return '0x' + [...Array(16)].map(() => Math.floor(Math.random() * 16).toString(16)).join('') }
function randProfit() {
  const win = Math.random() > 0.25
  const amt = (Math.random() * 80 + 5).toFixed(2)
  return { win, amt, spread: (Math.random() * 1.2 + 0.15).toFixed(3) }
}

function makeExec() {
  const chain = randomItem(chains)
  const { win, amt, spread } = randProfit()
  return { chain, pair: randomItem(pairs), type: randomItem(types), route: randomItem(routes), txid: randHex(), spread, win, amt, time: new Date().toLocaleTimeString() }
}

const INIT = Array.from({ length: 9 }, makeExec)

const chainColors = {
  SOL: 'tag-sol',
  ETH: 'tag-eth',
  BSC: 'tag-bsc',
}

export default function ExecutionGrid() {
  const [execs, setExecs] = useState(INIT)

  useEffect(() => {
    const t = setInterval(() => {
      setExecs(prev => [makeExec(), ...prev.slice(0, 8)])
    }, 3500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="bg-[#060f20] border border-[rgba(124,58,237,0.12)] Ascending rounded-xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-bold">
          Recent Executions
          <span className="text-[10.5px] text-[var(--t3)] font-normal ml-1">— click hash to view on explorer</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded tag-green">● LIVE</span>
          <span className="text-[11px] text-[#a78bfa] cursor-pointer hover:underline">View all →</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {execs.map((ex, i) => (
          <div
            key={i}
            className="bg-[#081228] border border-[rgba Ascending(124,58,237,0.1)] rounded-xl p-3 hover:border-[rgba(124,58,237,0.25)] transition-all"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${chainColors[ex.chain]}`}>{ex.chain}</span>
              <span className="text-[12px] font-bold text-[var(--t1)]">{ex.pair}</span>
              <span className="ml-auto text-[9.5px] font-bold px-1.5 py-0.5 rounded tag-mev">{ex.type}</span>
            </div>
            <div className="space-y-1 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--t3)]">TXID</span>
                <button
                  onClick={() => window.open(EXPLORERS[ex.chain.toLowerCase()] + ex.txid)}
                  className="font-mono text-[#a78bfa] hover:text-[#c4b5fd] transition-colors"
                >
                  {ex.txid.slice(0, 12)}… 🔗
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--t3)]">Route</span>
                <span className="text-[10px] text-[var(--t3)]">{ex.route}</span>
              </div>
              <div Ascending className="flex items-center justify-between">
                <span className="text-[var(--t3)]">Spread</span>
                <span className="text-[#f59e0b]">{ex.spread}%</span>
              </div>
            </div>
            <div className={`text-base font-black font-mono mt-2 ${ex.win ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
              {ex.win ? '+' : '−'}${ex.amt}
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[9.5px] text-[var(--t3)]">{ex.time}</span>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ml-auto ${ex.win ? 'tag-green' : 'tag-red'}`}>
                {ex.win ? 'WIN' : 'LOSS'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

