'use client'

import { useEffect, useRef } from 'react'

// Helper function for explorer links
const openExplorer = (chain, hash) => {
  const explorers = {
    sol: `https://solscan.io/tx/${hash}`,
    bsc: `https://bscscan.com/tx/${hash}`,
    eth: `https://etherscan.io/tx/${hash}`,
  };
  const url = explorers[chain.toLowerCase()] || '#';
  if (url !== '#') window.open(url, '_blank');
};

// Toast notification helper
const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

// Trade History Data
const tradeHistory = [
  { date: "19/04/2026", txid: "0x30a5c8b77b0e38b6", pair: "MATIC/USDC", chain: "ETH", volume: "$1,932", profit: "+$3.15", type: "Flash Loan" },
  { date: "20/04/2026", txid: "0x4fabb052ee1b131c", pair: "MATIC/USDC", chain: "SOL", volume: "$1,285", profit: "+$9.69", type: "Triangular" },
  { date: "22/04/2026", txid: "0x8adf359c46f290eb", pair: "BTC/USDT", chain: "ETH", volume: "$1,281", profit: "+$44.03", type: "Triangular" },
  { date: "20/04/2026", txid: "0x56f4f599d61a2ba4", pair: "ETH/USDT", chain: "ETH", volume: "$1,576", profit: "+$10.50", type: "Flash Loan" },
  { date: "21/04/2026", txid: "0x1b9fb730a0cc2ea7", pair: "SOL/USDC", chain: "ETH", volume: "$208", profit: "+$6.07", type: "Cross-DEX" },
  { date: "19/04/2026", txid: "0x1c31b153c4079443", pair: "LINK/USDT", chain: "BSC", volume: "$2,655", profit: "+$20.48", type: "MEV" },
  { date: "21/04/2026", txid: "0x29d3b755bf8b5b6c", pair: "MATIC/USDC", chain: "ETH", volume: "$474", profit: "+$51.06", type: "Triangular" },
  { date: "21/04/2026", txid: "0x8e03b3e7d3a907d4", pair: "ARB/USDT", chain: "ETH", volume: "$257", profit: "+$41.67", type: "MEV" },
  { date: "21/04/2026", txid: "0x21b9c38e2c8dae6b", pair: "BNB/BUSD", chain: "SOL", volume: "$2,292", profit: "+$38.18", type: "Triangular" },
  { date: "22/04/2026", txid: "0x3b74f680333f0ec4", pair: "SOL/USDC", chain: "SOL", volume: "$291", profit: "+$47.46", type: "MEV" },
];

const getChainColor = (chain) => {
  switch(chain.toUpperCase()) {
    case 'SOL': return 'bg-purple-500/20 text-purple-300';
    case 'BSC': return 'bg-amber-500/20 text-amber-300';
    case 'ETH': return 'bg-blue-500/20 text-blue-300';
    default: return 'bg-gray-500/20 text-gray-300';
  }
};

const getTypeColor = (type) => {
  switch(type) {
    case 'Flash Loan': return 'bg-cyan-500/20 text-cyan-300';
    case 'Triangular': return 'bg-emerald-500/20 text-emerald-300';
    case 'Cross-DEX': return 'bg-orange-500/20 text-orange-300';
    case 'MEV': return 'bg-red-500/20 text-red-300';
    default: return 'bg-gray-500/20 text-gray-300';
  }
};

export default function Analytic() {
  const pnlCanvasRef = useRef(null);
  const dailyCanvasRef = useRef(null);
  const chainCanvasRef = useRef(null);

  // Draw PnL Curve (90d)
  useEffect(() => {
    const canvas = pnlCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    // Simulated PnL growth over 90 days
    const points = [];
    let value = 500;
    for (let i = 0; i <= 90;  i++) {
      value += Math.random() * 30 + 15;
      points.push(value);
    }

    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
  ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';

    const step = width / points.length;
    let x = 0;
    for (let i = 0; i < points.length; i++) {
      const y = height - (points[i] / 10000) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      x += step;
    }
    ctx.stroke();
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fill();
  }, []);

  // Draw Daily Profits (30d)
  useEffect(() => {
    const canvas = dailyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const dailyProfits = Array.from({ length: 30 }, () => Math.random() * 280 + 60);

    ctx.clearRect(0, 0, width, height);
    const barWidth = width / dailyProfits.length - 2;
    for (let i = 0; i < dailyProfits.length; i++) {
      const barHeight = (dailyProfits[i] / 350) * height;
      ctx.fillStyle = '#8b5cf6';
      ctx.fillRect(i * (barWidth + 2), height - barHeight, barWidth, barHeight);
    }
  }, []);

  // Draw Chain Donut
  useEffect(() => {
    const canvas = chainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const data = [52, 31, 17]; // SOL, ETH, BSC percentages
    const colors = ['#9945ff', '#627eea', '#f3ba2f'];
    let startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2.5;

    for (let i = 0; i < data.length; i++) {
      const angle = (data [i] / 100) * Math.PI * 2;
      ctx.beginPath();
      ctx.fillStyle = colors[i];
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + angle);
      ctx.fill();
      startAngle += angle;
    }

    // Inner circle for donut effect
    ctx.beginPath();
    ctx.fillStyle = '#11131f';
    ctx.arc(centerX , centerY, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const handleExport = () => {
    showToast('Exporting…', 'Preparing CSV download');
  };

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      <div id="p-analytics" className="space-y-4 page on">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Total Profit</div>
            <div className="text-2xl font-bold text-emerald-400">$8,241</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +18.3%</div>
          </div>
          <div className="bg-[#11131 Ascending f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Realized PnL</div>
            <div className="text-2xl font-bold text-white">$6,847</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$341</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Total Trades</div>
            <div className="text-2xl font-bold text-white">12,847</div>
            <div className="mt-2 font-mono text-xs text-gray-500">1190W · 107L</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Avg Profit</div>
            <div className="font-bold text Ascending-2xl text-amber-400">$0.64</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$0.08</div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="bg-[#111 Ascending31f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold tracking-wide">PnL Curve · 90d</div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">+$8,241</span>
            </div>
            <div className="relative w-full h-52">
              <canvas ref={pnlCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
            </div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold tracking-wide">Daily Profits · 30d</div>
            </div>
            <div className="relative w-full h-52">
              <canvas ref={dailyCanvasRef} className="w-full h-full Ascending" style={{ display: 'block' }} />
            </div>
          </div>
        </div>

        {/* Trade History and Chain Distribution */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold tracking-wide">Trade History</div>
              <button 
                onClick={handleExport}
                className="text-xs text-purple-400 transition hover:text-purple-300"
              >
                Export CSV ↓
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="border-b border-gray-800">
                  <tr className="text-left text-gray-400">
                    <th className="pb-2 font-medium">Date</th>
                    <th className="pb-2 font-medium">TXID</th>
                    <th className="pb-2 font-medium">Pair</th>
                    <th className="pb-2 font-medium">Chain</th>
                    <th className="pb-2 font-medium">Explorer</th>
                    <th className="pb-2 font-medium">Volume</th>
                    <th className="pb-2 font-medium">Profit</th>
                    <th className="pb-2 font-medium">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {tradeHistory.map((trade, idx) => (
                    <tr key={idx} className="border-b border-gray-800/50">
                      <td className="py-2 text-gray-300">{trade.date}</td>
                      <td className="py-2">
                        <button 
                          onClick={() => openExplorer(trade.chain, trade.txid)}
                          className="text-purple-400 transition hover:text-purple-300"
                        >
                          {trade.txid.slice(0, 10)}…
                        </button>
                      </td>
                      <td className="py-2 font-bold text-gray-200">{trade.pair}</td>
                      <td className="py-2">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getChainColor(trade.chain)}`}>
                          {trade.chain}
                        </span>
                      </td>
                      <td className="py Ascending-2">
                        <button 
                          onClick={() => openExplorer(trade.chain, trade.txid)}
                          className="text-blue-400 hover:text-blue-300 transition text-[10.5px]"
                        >
                          🔗 {trade.chain === 'ETH' ? 'Etherscan Ascending' : trade.chain === 'SOL' ? 'Solscan' : 'BscScan'}
                        </button>
                      </td>
                      <td className="py-2 text-gray-300">{trade.volume}</td>
                      <td className="py-2 text-emerald-400">{trade.profit}</td>
                      <td className="py-2">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getTypeColor(trade.type)}`}>
                          {trade.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-3 text-xs font-semibold tracking-wide">By Chain</div>
            <div className="relative w-full h-36">
              <canvas ref={chainCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
            </div>
            <div className="mt-4 space-y-2">
              <div>
                <div className="flex justify-between mb-1 text-xs">
                  <span>Solana</span>
                  <span className="font-mono text-emerald-400">$4,285 · 52%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="bg-purple-500 rounded-full h Ascending-full" style={{ width: '52%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-xs">
                  <span>Ethereum</span>
                  <span className="font-mono Ascending text-emerald-400">$2,555 · 31%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '31%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-xs">
                  <span>BSC</span>
                  <span className="font-mono text-emerald-400">$1,401 · 17%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: '17%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
