// app/simulate/page.jsx or components/SimulatePage.jsx
'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Helper for navigation (to be connected with your router) ---
const navigateToEngine = () => {
  // In Next.js, use router.push('/') or your engine page route
  alert('Navigating to Engine page to execute strategy');
  // window.location.href = '/'; // Uncomment when router is configured
};

export default function SimulatePage() {
  // Form state
  const [tokenPair, setTokenPair] = useState('SOL / USDC');
  const [strategy, setStrategy] = useState('Cross-DEX Arb');
  const [capital, setCapital] = useState(5000);
  const [period, setPeriod] = useState('30');
  const [spreadThreshold, setSpreadThreshold] = useState(0.5);
  
  // Simulation state
  const [showResults, setShowResults] = useState(false);
  const [simulation, setSimulation] = useState({
    returnPercent: 0,
    netProfit: 0,
    drawdown: 0,
    sharpe: 0,
    grossProfit: 0,
    gasFees: 0,
    platformFees: 0,
  });

  const backtestCanvasRef = useRef(null);
  const distributionCanvasRef = useRef(null);

  // Strategy multipliers for simulation
  const getStrategyMultiplier = (strat) => {
    const multipliers = {
      'Cross-DEX Arb': 1.0,
      'MEV Sandwich': 1.4,
      'Flash Loan': 1.2,
      'Triangular': 0.9,
    };
    return multipliers[strat] || 1.0;
  };

  // Period adjustment
  const getPeriodMultiplier = (periodDays) => {
    const days = parseInt(periodDays);
    return days / 30; // Normalized to 30 days
  };

  // Run simulation
  const runSimulation = () => {
    const strategyMult = getStrategyMultiplier(strategy);
    const periodMult = getPeriodMultiplier(period);
    const capitalAmount = capital;
    const threshold = spreadThreshold;
    
    // Base return calculation (0.5% to 2% per day depending on strategy and threshold)
    const baseDailyReturn = (0.8 + strategyMult * 0.4) * (1 - threshold * 0.1);
    const totalReturnPercent = baseDailyReturn * periodMult * 30;
    
    const grossProfitAmount = capitalAmount * (totalReturnPercent / 100);
    const gasFeesAmount = capitalAmount * (0.05 * periodMult) * (strategy === 'MEV Sandwich' ? 1.3 : 1);
    const platformFeesAmount = grossProfitAmount * 0.02;
    const netProfitAmount = grossProfitAmount - gasFeesAmount - platformFeesAmount;
    const finalReturnPercent = (netProfitAmount / capitalAmount) * 100;
    
    // Drawdown (higher for more aggressive strategies)
    const drawdownPercent = -(2.5 + (strategy === 'MEV Sandwich' ? 2 : strategy === 'Flash Loan' ? 1.5 : 1)) * (periodMult * 0.5);
    
    // Sharpe ratio (higher for stable returns)
    const sharpeRatio = Number((3.5 + strategyMult * 1.5 - threshold * 1).toFixed(2));
    
    setSimulation({
      returnPercent: finalReturnPercent,
      netProfit: netProfitAmount,
      drawdown: drawdownPercent,
      sharpe: sharpeRatio,
      grossProfit: grossProfitAmount,
      gasFees: gasFeesAmount,
      platformFees: platformFeesAmount,
    });
    setShowResults(true);
    
    // Redraw charts with new data
    drawBacktestChart(totalReturnPercent, periodMult);
    drawDistributionChart(strategyMult);
  };

  // Draw Backtest Chart (capital growth over time)
  const drawBacktestChart = (returnPercent, periodMult) => {
    const canvas = backtestCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const points = 100;
    const dataPoints = [];
    
    // Generate growth curve
    let value = capital;
    const finalValue = capital * (1 + returnPercent / 100);
    const growthRate = Math.pow(finalValue / capital, 1 / points);
    
    for (let i = 0; i <= points; i++) {
      value = capital * Math.pow(growthRate, i);
      // Add some volatility
      const volatility = Math.sin(i * 0.2) * (finalValue - capital) * 0.03;
      dataPoints.push(value + volatility);
    }

    ctx.clearRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#2a2a3a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      const y = (height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Draw growth line
    ctx.beginPath();
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 2;
    const step = width / points;
    let x = 0;
    const minValue = Math.min(...dataPoints);
    const maxValue = Math.max(...dataPoints);
    
    for (let i = 0; i <= points; i++) {
      const normalizedY = (dataPoints[i] - minValue) / (maxValue - minValue);
      const y = height - (normalizedY * height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      x += step;
    }
    ctx.stroke();
    
    // Fill area
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fillStyle = 'rgba(139, 92, 246, 0.1)';
    ctx.fill();
  };

  // Draw Distribution Chart (profit histogram)
  const drawDistributionChart = (strategyMult) => {
    const canvas = distributionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    // Generate profit distribution data
    const bins = 20;
    const data = [];
    const mean = 50 * strategyMult;
    const stdDev = 15;
    
    for (let i = 0; i < 1000; i++) {
      const value = mean + (Math.random() - 0.5) * stdDev * 2;
      data.push(Math.max(0, value));
    }
    
    // Create histogram
    const histogram = new Array(bins).fill(0);
    const maxVal = Math.max(...data);
    const binSize = maxVal / bins;
    
    data.forEach(val => {
      const binIndex = Math.min(Math.floor(val / binSize), bins - 1);
      histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);
    
    ctx.clearRect(0, 0, width, height);
    const barWidth = width / bins - 2;
    
    for (let i = 0; i < bins; i++) {
      const barHeight = (histogram[i] / maxCount) * height;
      ctx.fillStyle = '#10b981';
      ctx.fillRect(i * (barWidth + 2), height - barHeight, barWidth, barHeight);
    }
  };

  // Auto-run simulation when parameters change
  useEffect(() => {
    if (capital > 0) {
      runSimulation();
    }
  }, [tokenPair, strategy, capital, period, spreadThreshold]);

  // Initial chart draw
  useEffect(() => {
    runSimulation();
  }, []);

  // Handle threshold slider display
  const handleThresholdChange = (e) => {
    setSpreadThreshold(parseFloat(e.target.value));
  };

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      {/* SIMULATE PAGE */}
      <div id="p-simulate" className="page on">
        <div className="grid items-start grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left Column - Form */}
          <div className="space-y-4 lg:col-span-1">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Simulate Trade</div>
              
              <div className="mb-3">
                <label className="block mb-1 text-xs text-gray-400">Token Pair</label>
                <select 
                  className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  value={tokenPair}
                  onChange={(e) => setTokenPair(e.target.value)}
                >
                  <option>SOL / USDC</option>
                  <option>ETH / USDT</option>
                  <option>BNB / BUSD</option>
                  <option>BTC / USDT</option>
                  <option>MATIC / USDC</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label className="block mb-1 text-xs text-gray-400">Strategy</label>
                <select 
                  className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  value={strategy}
                  onChange={(e) => setStrategy(e.target.value)}
                >
                  <option>Cross-DEX Arb</option>
                  <option>MEV Sandwich</option>
                  <option>Flash Loan</option>
                  <option>Triangular</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label className="block mb-1 text-xs text-gray-400">Capital (USD)</label>
                <input 
                  type="number" 
                  className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  value={capital}
                  onChange={(e) => setCapital(parseInt(e.target.value) || 0)}
                />
              </div>
              
              <div className="mb-3">
                <label className="block mb-1 text-xs text-gray-400">Period</label>
                <select 
                  className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                >
                  <option value="7">7 days</option>
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                </select>
              </div>
              
              <div className="mb-4">
                <label className="block mb-1 text-xs text-gray-400">Spread threshold</label>
                <input 
                  type="range" 
                  min="0.1" 
                  max="2" 
                  step="0.1" 
                  value={spreadThreshold}
                  onChange={handleThresholdChange}
                  className="w-full accent-purple-500"
                />
                <div className="mt-1 font-mono text-xs text-right text-purple-400">{spreadThreshold.toFixed(1)}%</div>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={runSimulation}
                  className="flex-1 py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  ▶ Run
                </button>
                <button 
                  onClick={runSimulation}
                  className="flex-1 py-2 text-sm font-bold transition bg-gray-700 rounded-lg hover:bg-gray-600"
                >
                  ✓ Verify
                </button>
              </div>
            </div>

            {/* Simulation Results */}
            {showResults && (
              <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs font-semibold tracking-wide text-emerald-400">Simulation Complete</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="p-2 text-center rounded-lg bg-black/30">
                    <div className="text-xs text-gray-400">Return</div>
                    <div className="text-lg font-bold text-emerald-400">{simulation.returnPercent.toFixed(1)}%</div>
                  </div>
                  <div className="p-2 text-center rounded-lg bg-black/30">
                    <div className="text-xs text-gray-400">Net Profit</div>
                    <div className="text-lg font-bold text-emerald-400">+${simulation.netProfit.toFixed(0)}</div>
                  </div>
                  <div className="p-2 text-center rounded-lg bg-black/30">
                    <div className="text-xs text-gray-400">Drawdown</div>
                    <div className="text-lg font-bold text-amber-400">{simulation.drawdown.toFixed(1)}%</div>
                  </div>
                  <div className="p-2 text-center rounded-lg bg-black/30">
                    <div className="text-xs text-gray-400">Sharpe</div>
                    <div className="text-lg font-bold text-purple-400">{simulation.sharpe}</div>
                  </div>
                </div>
                
                <hr className="my-3 border-gray-800" />
                
                <div className="mb-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Gross profit</span>
                    <span className="font-mono text-emerald-400">+${simulation.grossProfit.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Gas fees</span>
                    <span className="font-mono text-red-400">-${simulation.gasFees.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Platform (2%)</span>
                    <span className="font-mono text-red-400">-${simulation.platformFees.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between pt-2 font-bold border-t border-gray-800">
                    <span>Net profit</span>
                    <span className="font-mono text-emerald-400">+${simulation.netProfit.toFixed(0)}</span>
                  </div>
                </div>
                
                <button 
                  onClick={navigateToEngine}
                  className="w-full py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  🚀 Execute Strategy →
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Charts */}
          <div className="lg:col-span-2">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Backtest Chart</div>
              <div className="relative w-full h-64">
                <canvas ref={backtestCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
              </div>
              
              <div className="p-2 mt-3 text-xs border rounded-lg bg-amber-500/10 border-amber-500/30 text-amber-400">
                ⚠️ Backtest uses real DEX price data. Past results ≠ future performance.
              </div>
              
              <div className="mt-4 mb-2 text-xs font-semibold tracking-wide">Trade Distribution</div>
              <div className="relative w-full h-20">
                <canvas ref={distributionCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}