// // app/page.jsx or components/ArbionEngine.jsx
// 'use client';

// import React, { useState, useEffect, useRef } from 'react';

// // --- Helper function for explorer links ---
// const openExplorer = (chain, hash) => {
//   const explorers = {
//     sol: `https://solscan.io/tx/${hash}`,
//     bsc: `https://bscscan.com/tx/${hash}`,
//     eth: `https://etherscan.io/tx/${hash}`,
//   };
//   const url = explorers[chain] || '#';
//   if (url !== '#') window.open(url, '_blank');
// };

// // --- Initial transaction data (simulated stream) ---
// const generateMockTx = () => {
//   const chains = ['SOL', 'BSC', 'ETH'];
//   const chain = chains[Math.floor(Math.random() * chains.length)];
//   const profit = (Math.random() * 45 + 2).toFixed(2);
//   const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
//   const hash = '0x' + Math.random().toString(36).substring(2, 18);
//   return { time, chain, hash, profit: `+$${profit}` };
// };

// export default function ArbionEngine() {
//   const [isBotActive, setIsBotActive] = useState(true);
//   const [oppsPerMin, setOppsPerMin] = useState(119);
//   const [executionsToday, setExecutionsToday] = useState(1942);
//   const [transactions, setTransactions] = useState([
//     { time: "11:03:41", chain: "SOL", hash: "0x94d5b49aa9e945c5", profit: "+$44.60" },
//     { time: "11:03:41", chain: "BSC", hash: "0xb58be4c5fe6066aa", profit: "+$21.44" },
//     { time: "11:03:40", chain: "BSC", hash: "0x01a4a0878fdd68c6", profit: "+$22.00" },
//     { time: "11:03:40", chain: "ETH", hash: "0xd4ac19c6d3166ac3", profit: "+$38.68" },
//     { time: "11:03:39", chain: "ETH", hash: "0x6c37ae2de3427cdf", profit: "+$16.30" },
//     { time: "11:03:39", chain: "BSC", hash: "0xa7c63b0d8b9e7be3", profit: "+$8.47" },
//     { time: "11:03:38", chain: "BSC", hash: "0xc5179883f98a5262", profit: "+$44.07" },
//     { time: "11:03:38", chain: "SOL", hash: "0x5670f4455bf677e9", profit: "+$36.18" },
//     { time: "11:03:37", chain: "SOL", hash: "0x17e361f94c7fb712", profit: "+$23.11" },
//     { time: "11:03:37", chain: "BSC", hash: "0x070539a9aa99776b", profit: "+$16.19" },
//     { time: "11:03:36", chain: "BSC", hash: "0x2427c4bf44a680fc", profit: "+$7.23" },
//     { time: "11:03:36", chain: "BSC", hash: "0xf9990fe89e643d63", profit: "+$14.49" },
//     { time: "11:03:35", chain: "BSC", hash: "0x4d3d4f8b06adc348", profit: "+$30.59" },
//     { time: "11:03:35", chain: "ETH", hash: "0xae05fa465dbaa841", profit: "+$21.45" },
//   ]);
//   const [selectedStrategy, setSelectedStrategy] = useState('MEV Sandwich');
//   const [slippage, setSlippage] = useState(0.5);
//   const [minProfit, setMinProfit] = useState(5);
//   const [maxGas, setMaxGas] = useState(50);

//   const canvasRef = useRef(null);
//   const intervalRef = useRef(null);

//   // Simulate live transaction stream
//   useEffect(() => {
//     if (isBotActive) {
//       intervalRef.current = setInterval(() => {
//         const newTx = generateMockTx();
//         setTransactions(prev => [newTx, ...prev.slice(0, 49)]); // keep last 50
//         setOppsPerMin(prev => Math.floor(prev + (Math.random() - 0.5) * 10));
//         setExecutionsToday(prev => prev + 1);
//       }, 1200);
//     } else if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//     }
//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [isBotActive]);

//   // Draw scanner activity chart
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     const width = canvas.clientWidth;
//     const height = canvas.clientHeight;
//     canvas.width = width;
//     canvas.height = height;

//     const draw = () => {
//       ctx.clearRect(0, 0, width, height);
//       ctx.beginPath();
//       ctx.strokeStyle = '#8b5cf6';
//       ctx.lineWidth = 2;
//       let x = 0;
//       const step = width / 40;
//       for (let i = 0; i <= 40; i++) {
//         const y = height / 2 + Math.sin(Date.now() / 500 + i * 0.5) * (height / 3) + Math.cos(Date.now() / 300 + i) * (height / 6);
//         if (i === 0) ctx.moveTo(x, y);
//         else ctx.lineTo(x, y);
//         x += step;
//       }
//       ctx.stroke();
//       requestAnimationFrame(draw);
//     };
//     const anim = requestAnimationFrame(draw);
//     return () => cancelAnimationFrame(anim);
//   }, []);

//   const handleStrategySelect = (strategy) => {
//     setSelectedStrategy(strategy);
//   };

//   const handleApply = () => {
//     // In a real app, this would restart the bot with new params
//     console.log({ slippage, minProfit, maxGas, selectedStrategy, isBotActive });
//     // Simulate restart feedback
//     alert(`Bot restarted with:\nSlippage: ${slippage}%\nMin Profit: $${minProfit}\nMax Gas: ${maxGas} gwei\nStrategy: ${selectedStrategy}`);
//   };

//   const getChainColor = (chain) => {
//     switch(chain) {
//       case 'SOL': return 'bg-purple-500/20 text-purple-300';
//       case 'BSC': return 'bg-amber-500/20 text-amber-300';
//       case 'ETH': return 'bg-blue-500/20 text-blue-300';
//       default: return 'bg-gray-500/20 text-gray-300';
//     }
//   };

//   return (
//     <div id="mainScroll" className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
//       {/* ENGINE PAGE */}
//       <div id="p-engine" className="page on">
//         <div className="grid items-start grid-cols-1 gap-4 lg:grid-cols-3">
//           {/* Left column */}
//           <div className="space-y-4 lg:col-span-2">
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="flex items-start justify-between mb-4">
//                 <div>
//                   <div className="mb-1 text-lg font-black tracking-tight">Arbion Engine</div>
//                   <div className="text-xs text-gray-400">AI MEV + cross-chain arb · 24/7 autonomous — click TX to view on explorer</div>
//                 </div>
//                 <label className="relative inline-flex items-center cursor-pointer">
//                   <input 
//                     type="checkbox" 
//                     className="sr-only peer" 
//                     checked={isBotActive} 
//                     onChange={(e) => setIsBotActive(e.target.checked)} 
//                   />
//                   <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
//                 </label>
//               </div>
//               <div className="grid grid-cols-3 gap-3 mb-4">
//                 <div className="p-2 text-center rounded-lg bg-black/30">
//                   <div className="text-xs text-gray-400">Opps/min</div>
//                   <div className="text-xl font-bold text-purple-400">{oppsPerMin}</div>
//                 </div>
//                 <div className="p-2 text-center rounded-lg bg-black/30">
//                   <div className="text-xs text-gray-400">Avg Spread</div>
//                   <div className="text-xl font-bold text-emerald-400">0.38%</div>
//                 </div>
//                 <div className="p-2 text-center rounded-lg bg-black/30">
//                   <div className="text-xs text-gray-400">Execs today</div>
//                   <div className="text-xl font-bold text-sky-400">{executionsToday}</div>
//                 </div>
//               </div>
//               <div className="flex items-center justify-between mb-2">
//                 <div className="text-xs font-semibold tracking-wide">Live TX Stream</div>
//                 <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full animate-pulse">● LIVE</span>
//               </div>
//               <div className="p-2 space-y-1 overflow-y-auto font-mono text-xs border rounded-lg h-80 bg-black/20 border-gray-800/30">
//                 {transactions.map((tx, idx) => (
//                   <div key={idx} className="flex items-center gap-2 py-1 border-b border-gray-800/40">
//                     <span className="w-16 text-gray-500">{tx.time}</span>
//                     <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getChainColor(tx.chain)}`}>{tx.chain}</span>
//                     <button 
//                       onClick={() => openExplorer(tx.chain.toLowerCase(), tx.hash)} 
//                       className="text-gray-400 hover:text-purple-400 transition truncate max-w-[150px] md:max-w-xs"
//                       title="Open on explorer"
//                     >
//                       {tx.hash.slice(0, 12)}… 🔗
//                     </button>
//                     <span className="ml-auto text-emerald-400">{tx.profit}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="flex items-center justify-between mb-3">
//                 <div className="text-xs font-semibold tracking-wide">Scanner Activity</div>
//                 <span className="text-[10px] bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">Real-time</span>
//               </div>
//               <div className="relative w-full h-24 overflow-hidden rounded-lg bg-black/20">
//                 <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
//               </div>
//             </div>
//           </div>

//           {/* Right column */}
//           <div className="space-y-4">
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-3 text-xs font-semibold tracking-wide">Strategy Mode</div>
//               <div className="flex flex-col gap-2">
//                 {['MEV Sandwich', 'Cross-DEX Arb', 'Flash Loan Arb', 'Triangular Arb'].map((strategy) => {
//                   const details = {
//                     'MEV Sandwich': { desc: 'Front-run pending large txs', apy: '~340% APY' },
//                     'Cross-DEX Arb': { desc: 'Jupiter, Orca, Uniswap, Curve', apy: '~180% APY' },
//                     'Flash Loan Arb': { desc: 'Aave/dYdX zero-capital flash', apy: '~260% APY' },
//                     'Triangular Arb': { desc: 'A → B → C → A profit loops', apy: '~120% APY' },
//                   };
//                   return (
//                     <div 
//                       key={strategy}
//                       onClick={() => handleStrategySelect(strategy)}
//                       className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${selectedStrategy === strategy ? 'bg-purple-600/20 border border-purple-500/50' : 'hover:bg-gray-800/50 border border-transparent'}`}
//                     >
//                       <div className="flex items-center justify-center w-5 h-5 border border-purple-500 rounded-full">
//                         {selectedStrategy === strategy && <div className="w-3 h-3 bg-purple-500 rounded-full"></div>}
//                       </div>
//                       <div className="flex-1">
//                         <div className="text-sm font-bold">{strategy}</div>
//                         <div className="text-xs text-gray-400">{details[strategy].desc}</div>
//                       </div>
//                       <div className="font-mono text-xs text-emerald-400">{details[strategy].apy}</div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-3 text-xs font-semibold tracking-wide">Parameters</div>
//               <div className="space-y-4">
//                 <div>
//                   <label className="block mb-1 text-xs text-gray-400">Max slippage</label>
//                   <input 
//                     type="range" 
//                     min="0.1" 
//                     max="3" 
//                     step="0.1" 
//                     value={slippage} 
//                     onChange={(e) => setSlippage(parseFloat(e.target.value))}
//                     className="w-full accent-purple-500"
//                   />
//                   <div className="mt-1 font-mono text-xs text-right text-purple-400">{slippage.toFixed(1)}%</div>
//                 </div>
//                 <div>
//                   <label className="block mb-1 text-xs text-gray-400">Min profit (USD)</label>
//                   <input 
//                     type="number" 
//                     value={minProfit} 
//                     onChange={(e) => setMinProfit(parseInt(e.target.value))}
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block mb-1 text-xs text-gray-400">Max gas (gwei)</label>
//                   <input 
//                     type="number" 
//                     value={maxGas} 
//                     onChange={(e) => setMaxGas(parseInt(e.target.value))}
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                   />
//                 </div>
//                 <button 
//                   onClick={handleApply}
//                   className="w-full py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
//                 >
//                   Apply &amp; Restart
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Helper function for explorer links ---
const openExplorer = (chain, hash) => {
  const explorers = {
    sol: `https://solscan.io/tx/${hash}`,
    bsc: `https://bscscan.com/tx/${hash}`,
    eth: `https://etherscan.io/tx/${hash}`,
    'bsc scan': `https://bscscan.com/tx/${hash}`,
    ethereum: `https://etherscan.io/tx/${hash}`,
    solana: `https://solscan.io/tx/${hash}`,
  };
  // Normalize chain name
  const normalizedChain = chain?.toLowerCase().includes('sol') ? 'sol' : 
                         chain?.toLowerCase().includes('bsc') ? 'bsc' : 
                         chain?.toLowerCase().includes('eth') ? 'eth' : 'eth';
  const url = explorers[normalizedChain] || '#';
  if (url !== '#') window.open(url, '_blank');
};

// Helper function to truncate hash
const truncateHash = (hash, maxLength = 66) => {
  if (!hash) return '';
  if (hash.length <= maxLength) return hash;
  return `${hash.slice(0, maxLength - 3)}...`;
};

export default function ArbionEngine() {
  const [isBotActive, setIsBotActive] = useState(true);
  const [oppsPerMin, setOppsPerMin] = useState(0);
  const [executionsToday, setExecutionsToday] = useState(0);
  const [averageSpread, setAverageSpread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [selectedStrategy, setSelectedStrategy] = useState('MEV Sandwich');
  const [slippage, setSlippage] = useState(0.5);
  const [minProfit, setMinProfit] = useState(5);
  const [maxGas, setMaxGas] = useState(50);

  const canvasRef = useRef(null);

  // Fetch ABR Engine data from API
  const fetchABREngineData = async (userId) => {
    if (!userId) {
      console.log('No userId found');
      return;
    }

    try {
      const url = `https://apis.arbionai.com/api/Authentication/getABREngine?URID=${userId}`;
      console.log('Fetching ABR Engine data from:', url);
      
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
      console.log('ABR Engine API Response:', result);
      
      if (result.statusCode === 200 && result.data && result.data[0]) {
        const data = result.data[0];
        
        if (data.oppsMin !== undefined && data.oppsMin !== null) {
          setOppsPerMin(data.oppsMin);
        }
        
        if (data.ExcessToday !== undefined && data.ExcessToday !== null) {
          setExecutionsToday(data.ExcessToday);
        }
        
        if (data.AverageSpread !== undefined && data.AverageSpread !== null) {
          setAverageSpread(data.AverageSpread);
        }
      }
    } catch (error) {
      console.error('Error fetching ABR Engine data:', error);
    }
  };

  // Fetch Transaction Log from API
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
        // Transform API data to match the transaction format
        const formattedTransactions = result.data.map(tx => {
          // Format date to time string
          const date = new Date(tx.Datex);
          const time = date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: false 
          });
          
          // Determine chain display name
          let chainDisplay = tx.NetworkChain || 'Unknown';
          if (chainDisplay.toLowerCase().includes('sol')) chainDisplay = 'SOL';
          else if (chainDisplay.toLowerCase().includes('bsc')) chainDisplay = 'BSC';
          else if (chainDisplay.toLowerCase().includes('eth')) chainDisplay = 'ETH';
          
          // Format profit (positive for now, can be enhanced based on your logic)
          const profit = `+$${tx.Amount?.toFixed(2) || '0.00'}`;
          
          return {
            time: time,
            chain: chainDisplay,
            hash: tx.TransactionHash,
            profit: profit,
            amount: tx.Amount,
            fromAddress: tx.FromAddress,
            toAddress: tx.ToAddress,
            tokenSymbol: tx.TokenSymbol
          };
        });
        
        // Take first 50 transactions
        setTransactions(formattedTransactions.slice(0, 50));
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
          const userId = parsedUserData.UserId || parsedUserData.userId;
          
          if (userId) {
            await Promise.all([
              fetchABREngineData(userId),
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

  // Draw scanner activity chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 2;
      let x = 0;
      const step = width / 40;
      for (let i = 0; i <= 40; i++) {
        const y = height / 2 + Math.sin(Date.now() / 500 + i * 0.5) * (height / 3) + Math.cos(Date.now() / 300 + i) * (height / 6);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += step;
      }
      ctx.stroke();
      requestAnimationFrame(draw);
    };
    const anim = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(anim);
  }, []);

  const handleStrategySelect = (strategy) => {
    setSelectedStrategy(strategy);
  };

  const handleApply = () => {
    console.log({ slippage, minProfit, maxGas, selectedStrategy, isBotActive });
    alert(`Bot restarted with:\nSlippage: ${slippage}%\nMin Profit: $${minProfit}\nMax Gas: ${maxGas} gwei\nStrategy: ${selectedStrategy}`);
  };

  const getChainColor = (chain) => {
    switch(chain) {
      case 'SOL': return 'bg-purple-500/20 text-purple-300';
      case 'BSC': return 'bg-amber-500/20 text-amber-300';
      case 'ETH': return 'bg-blue-500/20 text-blue-300';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div id="mainScroll" className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
            <p className="text-gray-400">Loading ABR Engine data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="mainScroll" className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      <div id="p-engine" className="page on">
        <div className="grid items-start grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left column */}
          <div className="space-y-4 lg:col-span-2">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="mb-1 text-lg font-black tracking-tight">Arbion Engine</div>
                  <div className="text-xs text-gray-400">AI MEV + cross-chain arb · 24/7 autonomous — click TX to view on explorer</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={isBotActive} 
                    onChange={(e) => setIsBotActive(e.target.checked)} 
                  />
                  <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-2 text-center rounded-lg bg-black/30">
                  <div className="text-xs text-gray-400">Opps/min</div>
                  <div className="text-xl font-bold text-purple-400">{oppsPerMin.toLocaleString()}</div>
                </div>
                <div className="p-2 text-center rounded-lg bg-black/30">
                  <div className="text-xs text-gray-400">Avg Spread</div>
                  <div className="text-xl font-bold text-emerald-400">{averageSpread.toFixed(2)}%</div>
                </div>
                <div className="p-2 text-center rounded-lg bg-black/30">
                  <div className="text-xs text-gray-400">Execs today</div>
                  <div className="text-xl font-bold text-sky-400">{executionsToday.toFixed(2)}</div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-semibold tracking-wide">Live TX Stream</div>
                <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full animate-pulse">● LIVE</span>
              </div>
              <div className="p-2 space-y-1 overflow-y-auto font-mono text-xs border rounded-lg h-80 bg-black/20 border-gray-800/30">
                {transactions.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    No transactions found
                  </div>
                ) : (
                  transactions.map((tx, idx) => (
                    <div key={idx} className="flex flex-wrap items-center gap-2 py-1 border-b border-grflex-wrap">
                      <span className="w-16 text-white-500 shrink-0">{tx.time}</span>
                     
                     <div className='flex gap-2 align-text-center ml-9'>
                       <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold
                       <span className="w-16 text-white-500 shrink-0">{tx.time}</span>  
                        ${getChainColor(tx.chain)} shrink-0`}>{tx.chain}</span>
                      <button 
                        onClick={() => openExplorer(tx.chain, tx.hash)} 
                        className="font-mono text-xs text-left break-all transition text-white-400 hover:text-purple-400"
                        title="Open on explorer">
                        {truncateHash(tx.hash, 66)}
                      </button>
                      </div>
                      <span className="ml-auto text-emerald-400 whitespace-nowrap shrink-0">{tx.profit}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-semibold tracking-wide">Scanner Activity</div>
                <span className="text-[10px] bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">Real-time</span>
              </div>
              <div className="relative w-full h-24 overflow-hidden rounded-lg bg-black/20">
                <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Strategy Mode</div>
              <div className="flex flex-col gap-2">
                {['MEV Sandwich', 'Cross-DEX Arb', 'Flash Loan Arb', 'Triangular Arb'].map((strategy) => {
                  const details = {
                    'MEV Sandwich': { desc: 'Front-run pending large txs', apy: '~340% APY' },
                    'Cross-DEX Arb': { desc: 'Jupiter, Orca, Uniswap, Curve', apy: '~180% APY' },
                    'Flash Loan Arb': { desc: 'Aave/dYdX zero-capital flash', apy: '~260% APY' },
                    'Triangular Arb': { desc: 'A → B → C → A profit loops', apy: '~120% APY' },
                  };
                  return (
                    <div 
                      key={strategy}
                      onClick={() => handleStrategySelect(strategy)}
                      className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${selectedStrategy === strategy ? 'bg-purple-600/20 border border-purple-500/50' : 'hover:bg-gray-800/50 border border-transparent'}`}
                    >
                      <div className="flex items-center justify-center w-5 h-5 border border-purple-500 rounded-full">
                        {selectedStrategy === strategy && <div className="w-3 h-3 bg-purple-500 rounded-full"></div>}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold">{strategy}</div>
                        <div className="text-xs text-gray-400">{details[strategy].desc}</div>
                      </div>
                      <div className="font-mono text-xs text-emerald-400">{details[strategy].apy}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Parameters</div>
              <div className="space-y-4">
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Max slippage</label>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="3" 
                    step="0.1" 
                    value={slippage} 
                    onChange={(e) => setSlippage(parseFloat(e.target.value))}
                    className="w-full accent-purple-500"
                  />
                  <div className="mt-1 font-mono text-xs text-right text-purple-400">{slippage.toFixed(1)}%</div>
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Min profit (USD)</label>
                  <input 
                    type="number" 
                    value={minProfit} 
                    onChange={(e) => setMinProfit(parseInt(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Max gas (gwei)</label>
                  <input 
                    type="number" 
                    value={maxGas} 
                    onChange={(e) => setMaxGas(parseInt(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <button 
                  onClick={handleApply}
                  className="w-full py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  Apply &amp; Restart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}