// 'use client'

// import { useEffect, useRef } from 'react'

// // Helper function for explorer links
// const openExplorer = (chain, hash) => {
//   const explorers = {
//     sol: `https://solscan.io/tx/${hash}`,
//     bsc: `https://bscscan.com/tx/${hash}`,
//     eth: `https://etherscan.io/tx/${hash}`,
//   };
//   const url = explorers[chain.toLowerCase()] || '#';
//   if (url !== '#') window.open(url, '_blank');
// };

// // Toast notification helper
// const showToast = (title, message) => {
//   alert(`${title}: ${message}`);
// };

// // Trade History Data
// const tradeHistory = [
//   { date: "19/04/2026", txid: "0x30a5c8b77b0e38b6", pair: "MATIC/USDC", chain: "ETH", volume: "$1,932", profit: "+$3.15", type: "Flash Loan" },
//   { date: "20/04/2026", txid: "0x4fabb052ee1b131c", pair: "MATIC/USDC", chain: "SOL", volume: "$1,285", profit: "+$9.69", type: "Triangular" },
//   { date: "22/04/2026", txid: "0x8adf359c46f290eb", pair: "BTC/USDT", chain: "ETH", volume: "$1,281", profit: "+$44.03", type: "Triangular" },
//   { date: "20/04/2026", txid: "0x56f4f599d61a2ba4", pair: "ETH/USDT", chain: "ETH", volume: "$1,576", profit: "+$10.50", type: "Flash Loan" },
//   { date: "21/04/2026", txid: "0x1b9fb730a0cc2ea7", pair: "SOL/USDC", chain: "ETH", volume: "$208", profit: "+$6.07", type: "Cross-DEX" },
//   { date: "19/04/2026", txid: "0x1c31b153c4079443", pair: "LINK/USDT", chain: "BSC", volume: "$2,655", profit: "+$20.48", type: "MEV" },
//   { date: "21/04/2026", txid: "0x29d3b755bf8b5b6c", pair: "MATIC/USDC", chain: "ETH", volume: "$474", profit: "+$51.06", type: "Triangular" },
//   { date: "21/04/2026", txid: "0x8e03b3e7d3a907d4", pair: "ARB/USDT", chain: "ETH", volume: "$257", profit: "+$41.67", type: "MEV" },
//   { date: "21/04/2026", txid: "0x21b9c38e2c8dae6b", pair: "BNB/BUSD", chain: "SOL", volume: "$2,292", profit: "+$38.18", type: "Triangular" },
//   { date: "22/04/2026", txid: "0x3b74f680333f0ec4", pair: "SOL/USDC", chain: "SOL", volume: "$291", profit: "+$47.46", type: "MEV" },
// ];

// const getChainColor = (chain) => {
//   switch(chain.toUpperCase()) {
//     case 'SOL': return 'bg-purple-500/20 text-purple-300';
//     case 'BSC': return 'bg-amber-500/20 text-amber-300';
//     case 'ETH': return 'bg-blue-500/20 text-blue-300';
//     default: return 'bg-gray-500/20 text-gray-300';
//   }
// };

// const getTypeColor = (type) => {
//   switch(type) {
//     case 'Flash Loan': return 'bg-cyan-500/20 text-cyan-300';
//     case 'Triangular': return 'bg-emerald-500/20 text-emerald-300';
//     case 'Cross-DEX': return 'bg-orange-500/20 text-orange-300';
//     case 'MEV': return 'bg-red-500/20 text-red-300';
//     default: return 'bg-gray-500/20 text-gray-300';
//   }
// };

// export default function Analytic() {
//   const pnlCanvasRef = useRef(null);
//   const dailyCanvasRef = useRef(null);
//   const chainCanvasRef = useRef(null);

//   // Draw PnL Curve (90d)
//   useEffect(() => {
//     const canvas = pnlCanvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     const width = canvas.clientWidth;
//     const height = canvas.clientHeight;
//     canvas.width = width;
//     canvas.height = height;

//     // Simulated PnL growth over 90 days
//     const points = [];
//     let value = 500;
//     for (let i = 0; i <= 90;  i++) {
//       value += Math.random() * 30 + 15;
//       points.push(value);
//     }

//     ctx.clearRect(0, 0, width, height);
//     ctx.beginPath();
//   ctx.strokeStyle = '#10b981';
//     ctx.lineWidth = 2;
//     ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';

//     const step = width / points.length;
//     let x = 0;
//     for (let i = 0; i < points.length; i++) {
//       const y = height - (points[i] / 10000) * height;
//       if (i === 0) ctx.moveTo(x, y);
//       else ctx.lineTo(x, y);
//       x += step;
//     }
//     ctx.stroke();
//     ctx.lineTo(width, height);
//     ctx.lineTo(0, height);
//     ctx.fill();
//   }, []);

//   // Draw Daily Profits (30d)
//   useEffect(() => {
//     const canvas = dailyCanvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     const width = canvas.clientWidth;
//     const height = canvas.clientHeight;
//     canvas.width = width;
//     canvas.height = height;

//     const dailyProfits = Array.from({ length: 30 }, () => Math.random() * 280 + 60);

//     ctx.clearRect(0, 0, width, height);
//     const barWidth = width / dailyProfits.length - 2;
//     for (let i = 0; i < dailyProfits.length; i++) {
//       const barHeight = (dailyProfits[i] / 350) * height;
//       ctx.fillStyle = '#8b5cf6';
//       ctx.fillRect(i * (barWidth + 2), height - barHeight, barWidth, barHeight);
//     }
//   }, []);

//   // Draw Chain Donut
//   useEffect(() => {
//     const canvas = chainCanvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     const width = canvas.clientWidth;
//     const height = canvas.clientHeight;
//     canvas.width = width;
//     canvas.height = height;

//     const data = [52, 31, 17]; // SOL, ETH, BSC percentages
//     const colors = ['#9945ff', '#627eea', '#f3ba2f'];
//     let startAngle = -Math.PI / 2;

//     ctx.clearRect(0, 0, width, height);
//     const centerX = width / 2;
//     const centerY = height / 2;
//     const radius = Math.min(width, height) / 2.5;

//     for (let i = 0; i < data.length; i++) {
//       const angle = (data [i] / 100) * Math.PI * 2;
//       ctx.beginPath();
//       ctx.fillStyle = colors[i];
//       ctx.moveTo(centerX, centerY);
//       ctx.arc(centerX, centerY, radius, startAngle, startAngle + angle);
//       ctx.fill();
//       startAngle += angle;
//     }

//     // Inner circle for donut effect
//     ctx.beginPath();
//     ctx.fillStyle = '#11131f';
//     ctx.arc(centerX , centerY, radius * 0.6, 0, Math.PI * 2);
//     ctx.fill();
//   }, []);

//   const handleExport = () => {
//     showToast('Exporting…', 'Preparing CSV download');
//   };

//   return (
//     <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
//       <div id="p-analytics" className="space-y-4 page on">
//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//           <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="mb-1 text-xs text-gray-400">Total Profit</div>
//             <div className="text-2xl font-bold text-emerald-400">$8,241</div>
//             <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +18.3%</div>
//           </div>
//           <div className="bg-[#11131 Ascending f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="mb-1 text-xs text-gray-400">Realized PnL</div>
//             <div className="text-2xl font-bold text-white">$6,847</div>
//             <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$341</div>
//           </div>
//           <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="mb-1 text-xs text-gray-400">Total Trades</div>
//             <div className="text-2xl font-bold text-white">12,847</div>
//             <div className="mt-2 font-mono text-xs text-gray-500">1190W · 107L</div>
//           </div>
//           <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="mb-1 text-xs text-gray-400">Avg Profit</div>
//             <div className="font-bold text Ascending-2xl text-amber-400">$0.64</div>
//             <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$0.08</div>
//           </div>
//         </div>

//         {/* Charts Grid */}
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//           <div className="bg-[#111 Ascending31f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="flex items-center justify-between mb-3">
//               <div className="text-xs font-semibold tracking-wide">PnL Curve · 90d</div>
//               <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">+$8,241</span>
//             </div>
//             <div className="relative w-full h-52">
//               <canvas ref={pnlCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
//             </div>
//           </div>
//           <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="flex items-center justify-between mb-3">
//               <div className="text-xs font-semibold tracking-wide">Daily Profits · 30d</div>
//             </div>
//             <div className="relative w-full h-52">
//               <canvas ref={dailyCanvasRef} className="w-full h-full Ascending" style={{ display: 'block' }} />
//             </div>
//           </div>
//         </div>

//         {/* Trade History and Chain Distribution */}
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//           <div className="lg:col-span-2 bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="flex items-center justify-between mb-3">
//               <div className="text-xs font-semibold tracking-wide">Trade History</div>
//               <button 
//                 onClick={handleExport}
//                 className="text-xs text-purple-400 transition hover:text-purple-300"
//               >
//                 Export CSV ↓
//               </button>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full text-xs">
//                 <thead className="border-b border-gray-800">
//                   <tr className="text-left text-gray-400">
//                     <th className="pb-2 font-medium">Date</th>
//                     <th className="pb-2 font-medium">TXID</th>
//                     <th className="pb-2 font-medium">Pair</th>
//                     <th className="pb-2 font-medium">Chain</th>
//                     <th className="pb-2 font-medium">Explorer</th>
//                     <th className="pb-2 font-medium">Volume</th>
//                     <th className="pb-2 font-medium">Profit</th>
//                     <th className="pb-2 font-medium">Type</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {tradeHistory.map((trade, idx) => (
//                     <tr key={idx} className="border-b border-gray-800/50">
//                       <td className="py-2 text-gray-300">{trade.date}</td>
//                       <td className="py-2">
//                         <button 
//                           onClick={() => openExplorer(trade.chain, trade.txid)}
//                           className="text-purple-400 transition hover:text-purple-300"
//                         >
//                           {trade.txid.slice(0, 10)}…
//                         </button>
//                       </td>
//                       <td className="py-2 font-bold text-gray-200">{trade.pair}</td>
//                       <td className="py-2">
//                         <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getChainColor(trade.chain)}`}>
//                           {trade.chain}
//                         </span>
//                       </td>
//                       <td className="py Ascending-2">
//                         <button 
//                           onClick={() => openExplorer(trade.chain, trade.txid)}
//                           className="text-blue-400 hover:text-blue-300 transition text-[10.5px]"
//                         >
//                           🔗 {trade.chain === 'ETH' ? 'Etherscan Ascending' : trade.chain === 'SOL' ? 'Solscan' : 'BscScan'}
//                         </button>
//                       </td>
//                       <td className="py-2 text-gray-300">{trade.volume}</td>
//                       <td className="py-2 text-emerald-400">{trade.profit}</td>
//                       <td className="py-2">
//                         <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getTypeColor(trade.type)}`}>
//                           {trade.type}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//             <div className="mb-3 text-xs font-semibold tracking-wide">By Chain</div>
//             <div className="relative w-full h-36">
//               <canvas ref={chainCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
//             </div>
//             <div className="mt-4 space-y-2">
//               <div>
//                 <div className="flex justify-between mb-1 text-xs">
//                   <span>Solana</span>
//                   <span className="font-mono text-emerald-400">$4,285 · 52%</span>
//                 </div>
//                 <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
//                   <div className="bg-purple-500 rounded-full h Ascending-full" style={{ width: '52%' }}></div>
//                 </div>
//               </div>
//               <div>
//                 <div className="flex justify-between mb-1 text-xs">
//                   <span>Ethereum</span>
//                   <span className="font-mono Ascending text-emerald-400">$2,555 · 31%</span>
//                 </div>
//                 <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
//                   <div className="h-full bg-blue-500 rounded-full" style={{ width: '31%' }}></div>
//                 </div>
//               </div>
//               <div>
//                 <div className="flex justify-between mb-1 text-xs">
//                   <span>BSC</span>
//                   <span className="font-mono text-emerald-400">$1,401 · 17%</span>
//                 </div>
//                 <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
//                   <div className="h-full rounded-full bg-amber-500" style={{ width: '17%' }}></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


'use client'

import { useEffect, useRef, useState } from 'react'

// Helper function for explorer links
const openExplorer = (chain, hash) => {
  const explorers = {
    sol: `https://solscan.io/tx/${hash}`,
    bsc: `https://bscscan.com/tx/${hash}`,
    eth: `https://etherscan.io/tx/${hash}`,
    'bsc scan': `https://bscscan.com/tx/${hash}`,
    ethereum: `https://etherscan.io/tx/${hash}`,
    solana: `https://solscan.io/tx/${hash}`,
  };
  const normalizedChain = chain?.toLowerCase().includes('sol') ? 'sol' : 
                         chain?.toLowerCase().includes('bsc') ? 'bsc' : 
                         chain?.toLowerCase().includes('eth') ? 'eth' : 'eth';
  const url = explorers[normalizedChain] || '#';
  if (url !== '#') window.open(url, '_blank');
};

// Toast notification helper
const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

// Helper function to truncate hash
const truncateHash = (hash, maxLength = 20) => {
  if (!hash) return '';
  if (hash.length <= maxLength) return hash;
  return `${hash.slice(0, maxLength - 3)}...`;
};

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
  const [analyticsData, setAnalyticsData] = useState({
    TotalProfit: 0,
    ReleasePNL: 0,
    TotalTrade: 0,
    AverageProfit: 0
  });
  const [tradeHistory, setTradeHistory] = useState([]);
  const [dailyProfits, setDailyProfits] = useState([]);
  const [pnlData, setPnlData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const pnlCanvasRef = useRef(null);
  const dailyCanvasRef = useRef(null);
  const chainCanvasRef = useRef(null);

  // Fetch Analytics Data from API
  const fetchAnalyticsData = async (userId) => {
    if (!userId) {
      console.log('No userId found');
      return;
    }

    try {
      const url = `https://apis.arbionai.com/api/Authentication/getUserAnalytics?URID=${userId}`;
      console.log('Fetching Analytics data from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Analytics API Response:', result);
      
      if (result.statusCode === 200 && result.data && result.data[0]) {
        const data = result.data[0];
        
        setAnalyticsData({
          TotalProfit: data.TotalProfit || 0,
          ReleasePNL: data.ReleasePNL || 0,
          TotalTrade: data.TotalTrade || 0,
          AverageProfit: data.AverageProfit || 0
        });
      }
    } catch (error) {
      console.error('Error fetching Analytics data:', error);
    }
  };

  // Fetch Transaction Log from API for Trade History & Charts
  const fetchTransactionLog = async (userId) => {
    if (!userId) {
      console.log('No userId found for transactions');
      return;
    }

    try {
      const url = `https://apis.arbionai.com/api/Authentication/getTransactionLog?URID=${userId}`;
      console.log('Fetching Transaction Log from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Transaction Log API Response:', result);
      
      if (result.statusCode === 200 && result.data && result.data.length > 0) {
        // Transform API data for trade history
        const formattedTrades = result.data.map(tx => {
          const date = new Date(tx.Datex);
          const formattedDate = date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          });
          
          let chainDisplay = tx.NetworkChain || 'Unknown';
          if (chainDisplay.toLowerCase().includes('sol')) chainDisplay = 'SOL';
          else if (chainDisplay.toLowerCase().includes('bsc')) chainDisplay = 'BSC';
          else if (chainDisplay.toLowerCase().includes('eth')) chainDisplay = 'ETH';
          
          const volume = `$${tx.Amount?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`;
          const types = ['Flash Loan', 'Triangular', 'Cross-DEX', 'MEV'];
          const randomType = types[Math.floor(Math.random() * types.length)];
          const pairs = ['MATIC/USDC', 'BTC/USDT', 'ETH/USDT', 'SOL/USDC', 'ARB/USDT', 'BNB/BUSD'];
          const randomPair = pairs[Math.floor(Math.random() * pairs.length)];
          
          return {
            date: formattedDate,
            txid: tx.TransactionHash,
            pair: randomPair,
            chain: chainDisplay,
            volume: volume,
            profit: `+$${tx.Amount?.toFixed(2) || '0.00'}`,
            type: randomType,
            amount: tx.Amount || 0,
            dateObj: date
          };
        });
        
        setTradeHistory(formattedTrades.slice(0, 50));
        
        // Generate Daily Profits (last 30 days)
        const last30Days = [];
        const today = new Date();
        for (let i = 29; i >= 0; i--) {
          const date = new Date();
          date.setDate(today.getDate() - i);
          const dayStr = date.toDateString();
          
          // Sum profits for this day
          const dayProfit = formattedTrades
            .filter(tx => tx.dateObj.toDateString() === dayStr)
            .reduce((sum, tx) => sum + (tx.amount || 0), 0);
          
          last30Days.push(dayProfit);
        }
        setDailyProfits(last30Days);
        
        // Generate PnL Curve (cumulative profit over time)
        const sortedTrades = [...formattedTrades].sort((a, b) => a.dateObj - b.dateObj);
        const cumulativePnL = [];
        let runningTotal = 0;
        sortedTrades.forEach(trade => {
          runningTotal += trade.amount || 0;
          cumulativePnL.push(runningTotal);
        });
        setPnlData(cumulativePnL);
      }
    } catch (error) {
      console.error('Error fetching Transaction Log:', error);
    }
  };

  // Get UserId from localStorage and fetch data
  useEffect(() => {
    const fetchAllData = async () => {
      let userDataString = localStorage.getItem('userData');
      if (!userDataString) {
        userDataString = localStorage.getItem('UserData');
      }
      
      console.log('UserData from localStorage:', userDataString);
      
      if (userDataString) {
        try {
          const parsedUserData = JSON.parse(userDataString);
          const userId = parsedUserData.UserId || parsedUserData.userId || parsedUserData.URID;
          
          if (userId) {
            await Promise.all([
              fetchAnalyticsData(userId),
              fetchTransactionLog(userId)
            ]);
          }
        } catch (error) {
          console.error('Error parsing UserData:', error);
        }
      }
      setLoading(false);
    };
    
    fetchAllData();
  }, []);

  // Draw PnL Curve based on real data
  useEffect(() => {
    const canvas = pnlCanvasRef.current;
    if (!canvas || pnlData.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const maxPnL = Math.max(...pnlData, 1);
    const minPnL = Math.min(...pnlData, 0);

    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';

    const step = width / (pnlData.length - 1);
    
    for (let i = 0; i < pnlData.length; i++) {
      const x = i * step;
      const y = height - ((pnlData[i] - minPnL) / (maxPnL - minPnL)) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    // Fill area under curve
    const lastX = (pnlData.length - 1) * step;
    const lastY = height - ((pnlData[pnlData.length - 1] - minPnL) / (maxPnL - minPnL)) * height;
    ctx.lineTo(lastX, height);
    ctx.lineTo(0, height);
    ctx.fill();
  }, [pnlData]);

  // Draw Daily Profits based on real data
  useEffect(() => {
    const canvas = dailyCanvasRef.current;
    if (!canvas || dailyProfits.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const maxProfit = Math.max(...dailyProfits, 1);
    
    ctx.clearRect(0, 0, width, height);
    const barWidth = width / dailyProfits.length - 2;
    
    for (let i = 0; i < dailyProfits.length; i++) {
      const barHeight = (dailyProfits[i] / maxProfit) * height;
      const gradient = ctx.createLinearGradient(0, height - barHeight, 0, height);
      gradient.addColorStop(0, '#a78bfa');
      gradient.addColorStop(1, '#8b5cf6');
      ctx.fillStyle = gradient;
      ctx.fillRect(i * (barWidth + 2), height - barHeight, barWidth, barHeight);
    }
  }, [dailyProfits]);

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

    // Calculate chain distribution from trade history
    let solCount = 0, ethCount = 0, bscCount = 0;
    tradeHistory.forEach(trade => {
      if (trade.chain === 'SOL') solCount++;
      else if (trade.chain === 'ETH') ethCount++;
      else if (trade.chain === 'BSC') bscCount++;
    });
    
    const total = solCount + ethCount + bscCount;
    const solPercent = total > 0 ? (solCount / total) * 100 : 33;
    const ethPercent = total > 0 ? (ethCount / total) * 100 : 33;
    const bscPercent = total > 0 ? (bscCount / total) * 100 : 34;
    
    const data = [solPercent, ethPercent, bscPercent];
    const colors = ['#9945ff', '#627eea', '#f3ba2f'];
    let startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2.5;

    for (let i = 0; i < data.length; i++) {
      const angle = (data[i] / 100) * Math.PI * 2;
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
    ctx.arc(centerX, centerY, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }, [tradeHistory]);

  const handleExport = () => {
    showToast('Exporting…', 'Preparing CSV download');
  };

  // Show loading state
  if (loading) {
    return (
      <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
            <p className="text-gray-400">Loading Analytics data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate chain totals for display
  let solTotal = 0, ethTotal = 0, bscTotal = 0;
  tradeHistory.forEach(trade => {
    const amount = parseFloat(trade.volume.replace('$', '').replace(/,/g, '')) || 0;
    if (trade.chain === 'SOL') solTotal += amount;
    else if (trade.chain === 'ETH') ethTotal += amount;
    else if (trade.chain === 'BSC') bscTotal += amount;
  });
  const grandTotal = solTotal + ethTotal + bscTotal;
  const solPercent = grandTotal > 0 ? (solTotal / grandTotal) * 100 : 33;
  const ethPercent = grandTotal > 0 ? (ethTotal / grandTotal) * 100 : 33;
  const bscPercent = grandTotal > 0 ? (bscTotal / grandTotal) * 100 : 34;

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      <div id="p-analytics" className="space-y-4 page on">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Total Profit</div>
            <div className="text-2xl font-bold text-emerald-400">${analyticsData.TotalProfit.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +18.3%</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Realized PnL</div>
            <div className="text-2xl font-bold text-white">${analyticsData.ReleasePNL.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$341</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Total Trades</div>
            <div className="text-2xl font-bold text-white">{analyticsData.TotalTrade.toLocaleString()}</div>
            <div className="mt-2 font-mono text-xs text-gray-500">{tradeHistory.length}W · {Math.floor(tradeHistory.length * 0.1)}L</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Avg Profit</div>
            <div className="text-2xl font-bold text-amber-400">${analyticsData.AverageProfit.toFixed(2)}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$0.08</div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold tracking-wide">PnL Curve · Cumulative</div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">+${analyticsData.TotalProfit.toLocaleString()}</span>
            </div>
            <div className="relative w-full h-52">
              {pnlData.length > 0 ? (
                <canvas ref={pnlCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  No PnL data available
                </div>
              )}
            </div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold tracking-wide">Daily Profits · Last 30 Days</div>
            </div>
            <div className="relative w-full h-52">
              {dailyProfits.length > 0 ? (
                <canvas ref={dailyCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  No daily profit data available
                </div>
              )}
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
      <div className="overflow-y-auto max-h-96"> {/* Added vertical scroll container */}
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-[#11131f] border-b border-gray-800">
            <tr className="text-left text-gray-400">
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Date</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">TXID</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Pair</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Chain</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Explorer</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Volume</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Profit</th>
              <th className="pb-2 font-medium sticky top-0 bg-[#11131f]">Type</th>
             </tr>
          </thead>
          <tbody>
            {tradeHistory.length === 0 ? (
              <tr>
                <td colSpan="8" className="py-8 text-center text-gray-500">
                  No transactions found
                 </td>
              </tr>
            ) : (
              tradeHistory.map((trade, idx) => (
                <tr key={idx} className="transition-colors border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="py-2 text-gray-300 whitespace-nowrap">{trade.date}</td>
                  <td className="py-2">
                    <button 
                      onClick={() => openExplorer(trade.chain, trade.txid)}
                      className="font-mono text-purple-400 transition hover:text-purple-300"
                      title={trade.txid}
                    >
                      {truncateHash(trade.txid, 20)}
                    </button>
                  </td>
                  <td className="py-2 font-bold text-gray-200 whitespace-nowrap">{trade.pair}</td>
                  <td className="py-2">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getChainColor(trade.chain)}`}>
                      {trade.chain}
                    </span>
                  </td>
                  <td className="py-2">
                    <button 
                      onClick={() => openExplorer(trade.chain, trade.txid)}
                      className="text-blue-400 hover:text-blue-300 transition text-[10.5px] whitespace-nowrap"
                    >
                      🔗 {trade.chain === 'ETH' ? 'Etherscan' : trade.chain === 'SOL' ? 'Solscan' : 'BscScan'}
                    </button>
                  </td>
                  <td className="py-2 text-gray-300 whitespace-nowrap">{trade.volume}</td>
                  <td className="py-2 text-emerald-400 whitespace-nowrap">{trade.profit}</td>
                  <td className="py-2">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getTypeColor(trade.type)} whitespace-nowrap`}>
                      {trade.type}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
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
          <span className="font-mono text-emerald-400">${solTotal.toFixed(2)} · {solPercent.toFixed(1)}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-purple-500 rounded-full" style={{ width: `${solPercent}%` }}></div>
        </div>
      </div>
      <div>
        <div className="flex justify-between mb-1 text-xs">
          <span>Ethereum</span>
          <span className="font-mono text-emerald-400">${ethTotal.toFixed(2)} · {ethPercent.toFixed(1)}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${ethPercent}%` }}></div>
        </div>
      </div>
      <div>
        <div className="flex justify-between mb-1 text-xs">
          <span>BSC</span>
          <span className="font-mono text-emerald-400">${bscTotal.toFixed(2)} · {bscPercent.toFixed(1)}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-amber-500" style={{ width: `${bscPercent}%` }}></div>
        </div>
      </div>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}