// app/wallet/page.jsx or components/WalletPage.jsx
'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Helper for explorer links ---
const openExplorer = (chain, hash) => {
  const explorers = {
    sol: `https://solscan.io/tx/${hash}`,
    bsc: `https://bscscan.com/tx/${hash}`,
    eth: `https://etherscan.io/tx/${hash}`,
  };
  const url = explorers[chain.toLowerCase()] || '#';
  if (url !== '#') window.open(url, '_blank');
};

// --- Toast notification helper ---
const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

// --- Wallet Data ---
const walletBalances = {
  commission: 2140.00,
  trading: 18500.00,
  compound: 27192.00,
};

const transactionHistory = [
  { date: "17/04/2026", type: "Deposit", amount: "$440.39", network: "Solana", txid: "0xfa19c5d5d30ffd08", chain: "sol", status: "Confirmed" },
  { date: "22/04/2026", type: "Profit", amount: "$1100.97", network: "BEP20", txid: "0x22e8d4777d8bb15e", chain: "bsc", status: "Confirmed" },
  { date: "16/04/2026", type: "Fee", amount: "$932.85", network: "BEP20", txid: "0xdc04e9960116b1cd", chain: "bsc", status: "Confirmed" },
  { date: "16/04/2026", type: "Profit", amount: "$1518.45", network: "TRC20", txid: "0x95468baaef2d1ecf", chain: "bsc", status: "Confirmed" },
  { date: "21/04/2026", type: "Withdraw", amount: "$1466.83", network: "ERC20", txid: "0x54442cf498f3ba7f", chain: "eth", status: "Confirmed" },
  { date: "19/04/2026", type: "Withdraw", amount: "$1688.29", network: "ERC20", txid: "0xf542e3b512cce748", chain: "eth", status: "Confirmed" },
  { date: "13/04/2026", type: "Fee", amount: "$121.51", network: "TRC20", txid: "0x4186d529d04d7047", chain: "bsc", status: "Confirmed" },
  { date: "18/04/2026", type: "Fee", amount: "$909.93", network: "TRC20", txid: "0x907edcfcdbfc5546", chain: "bsc", status: "Confirmed" },
];

const getTypeColor = (type) => {
  switch(type) {
    case 'Deposit': return 'bg-emerald-500/20 text-emerald-300';
    case 'Profit': return 'bg-sky-500/20 text-sky-300';
    case 'Withdraw': return 'bg-red-500/20 text-red-300';
    case 'Fee': return 'bg-amber-500/20 text-amber-300';
    default: return 'bg-gray-500/20 text-gray-300';
  }
};

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState('deposit');
  const [depositCurrency, setDepositCurrency] = useState('USDT (TRC20)');
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawNetwork, setWithdrawNetwork] = useState('TRC20 (USDT)');
  const [withdraw2FA, setWithdraw2FA] = useState('');
  const [swapFrom, setSwapFrom] = useState('USDT');
  const [swapTo, setSwapTo] = useState('SOL');
  const [swapAmount, setSwapAmount] = useState('');

  const walletCanvasRef = useRef(null);

  // Draw Portfolio Split Donut Chart
  useEffect(() => {
    const canvas = walletCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const total = walletBalances.commission + walletBalances.trading + walletBalances.compound;
    const percentages = [
      (walletBalances.commission / total) * 100,
      (walletBalances.trading / total) * 100,
      (walletBalances.compound / total) * 100,
    ];
    const colors = ['#f3ba2f', '#627eea', '#9945ff'];
    const labels = ['Commission', 'Trading', 'Compound'];
    
    let startAngle = -Math.PI / 2;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2.5;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < percentages.length; i++) {
      const angle = (percentages[i] / 100) * Math.PI * 2;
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
  }, []);

  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) < 50) {
      alert('Minimum deposit amount is $50');
      return;
    }
    showToast('Deposit Initiated', `Generating invoice for ${depositAmount} ${depositCurrency}`);
  };

  const handleWithdraw = () => {
    if (!withdrawAddress) {
      alert('Please enter a destination address');
      return;
    }
    if (!withdrawAmount || parseFloat(withdrawAmount) < 20) {
      alert('Minimum withdrawal amount is $20');
      return;
    }
    if (!withdraw2FA || withdraw2FA.length !== 6) {
      alert('Please enter a valid 6-digit 2FA code');
      return;
    }
    showToast('Withdrawal Requested', `Processing withdrawal of $${withdrawAmount} to ${withdrawAddress}`);
  };

  const handleSwap = () => {
    if (!swapAmount || parseFloat(swapAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    showToast('Swap Initiated', `Swapping ${swapAmount} ${swapFrom} to ${swapTo}`);
  };

  const copyAddress = () => {
    const address = 'TXarbion8b5cf6A2D3EE7F4C9B0d1E2';
    navigator.clipboard.writeText(address);
    showToast('Copied!', 'Deposit address copied to clipboard');
  };

  const inBot = walletBalances.compound + walletBalances.trading;
  const available = walletBalances.commission;
  const gasReserve = 248;

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      {/* WALLET PAGE */}
      <div id="p-wallet" className="space-y-4 page on">
        {/* Wallet Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="p-4 border shadow-lg bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/30 rounded-xl">
            <div className="mb-2 text-2xl">🔷</div>
            <div className="mb-1 text-xs text-gray-400">Commission Wallet</div>
            <div className="text-2xl font-bold text-white">${walletBalances.commission.toFixed(2)}</div>
            <div className="text-[10px] text-gray-500 font-mono mt-1">USDT · TRC20</div>
          </div>
          <div className="p-4 border shadow-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/30 rounded-xl">
            <div className="mb-2 text-2xl">💵</div>
            <div className="mb-1 text-xs text-gray-400">Trading Wallet</div>
            <div className="text-2xl font-bold text-white">${walletBalances.trading.toFixed(2)}</div>
            <div className="text-[10px] text-gray-500 font-mono mt-1">USDT · ERC20</div>
          </div>
          <div className="p-4 border shadow-lg bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/30 rounded-xl">
            <div className="mb-2 text-2xl">📦</div>
            <div className="mb-1 text-xs text-gray-400">Compound Wallet</div>
            <div className="text-2xl font-bold text-white">${walletBalances.compound.toFixed(2)}</div>
            <div className="text-[10px] text-gray-500 font-mono mt-1">SOL · Compound</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left Column - Tabs */}
          <div className="lg:col-span-2">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 shadow-lg overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-gray-800">
                <button
                  onClick={() => setActiveTab('deposit')}
                  className={`flex-1 py-3 text-sm font-medium transition ${
                    activeTab === 'deposit'
                      ? 'text-purple-400 border-b-2 border-purple-400 bg-purple-500/5'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  Deposit
                </button>
                <button
                  onClick={() => setActiveTab('withdraw')}
                  className={`flex-1 py-3 text-sm font-medium transition ${
                    activeTab === 'withdraw'
                      ? 'text-purple-400 border-b-2 border-purple-400 bg-purple-500/5'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  Withdraw
                </button>
                <button
                  onClick={() => setActiveTab('history')}
                  className={`flex-1 py-3 text-sm font-medium transition ${
                    activeTab === 'history'
                      ? 'text-purple-400 border-b-2 border-purple-400 bg-purple-500/5'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  History
                </button>
              </div>

              {/* Deposit Tab */}
              {activeTab === 'deposit' && (
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 text-xs text-gray-400">Currency</label>
                      <select
                        className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                        value={depositCurrency}
                        onChange={(e) => setDepositCurrency(e.target.value)}
                      >
                        <option>USDT (TRC20)</option>
                        <option>USDT (ERC20)</option>
                        <option>SOL</option>
                        <option>ETH</option>
                        <option>BNB</option>
                      </select>
                    </div>
                    <div>
                      <label className="block mb-1 text-xs text-gray-400">Amount (USD)</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                        placeholder="Min $50"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="bg-[#020210] border border-gray-800 rounded-lg p-4 flex items-center gap-4">
                    <div className="flex items-center justify-center w-20 h-20 bg-white rounded-lg shrink-0">
                      <svg width="64" height="64" viewBox="0 0 64 64">
                        <rect x="4" y="4" width="24" height="24" rx="2" fill="none" stroke="#111" strokeWidth="3"/>
                        <rect x="10" y="10" width="12" height="12" fill="#111"/>
                        <rect x="36" y="4" width="24" height="24" rx="2" fill="none" stroke="#111" strokeWidth="3"/>
                        <rect x="42" y="10" width="12" height="12" fill="#111"/>
                        <rect x="4" y="36" width="24" height="24" rx="2" fill="none" stroke="#111" strokeWidth="3"/>
                        <rect x="10" y="42" width="12" height="12" fill="#111"/>
                        <rect x="36" y="36" width="4" height="4" fill="#111"/>
                        <rect x="44" y="36" width="4" height="4" fill="#111"/>
                        <rect x="52" y="36" width="4" height="4" fill="#111"/>
                        <rect x="36" y="44" width="4" height="4" fill="#111"/>
                        <rect x="44" y="52" width="4" height="4" fill="#111"/>
                        <rect x="52" y="44" width="4" height="4" fill="#111"/>
                        <rect x="56" y="56" width="8" height="8" fill="#111"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] text-gray-500 font-bold mb-1">DEPOSIT ADDRESS</div>
                      <div className="font-mono text-[10px] text-sky-400 break-all mb-2">
                        TXarbion8b5cf6A2D3EE7F4C9B0d1E2
                      </div>
                      <button
                        onClick={copyAddress}
                        className="bg-gray-700 hover:bg-gray-600 transition text-xs py-1.5 px-3 rounded-lg"
                      >
                        Copy Address
                      </button>
                    </div>
                  </div>

                  <div className="p-2 text-xs border rounded-lg bg-sky-500/10 border-sky-500/30 text-sky-400">
                    ℹ️ Send only supported tokens. Minimum $50. Confirms in 1–3 min.
                  </div>

                  <button
                    onClick={handleDeposit}
                    className="w-full bg-purple-600 hover:bg-purple-700 transition py-2.5 rounded-lg font-bold text-sm"
                  >
                    Generate Invoice
                  </button>
                </div>
              )}

              {/* Withdraw Tab */}
              {activeTab === 'withdraw' && (
                <div className="p-4 space-y-4">
                  <div>
                    <label className="block mb-1 text-xs text-gray-400">Destination Address</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                      placeholder="0x… or Solana address"
                      value={withdrawAddress}
                      onChange={(e) => setWithdrawAddress(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs text-gray-400">Amount (USD)</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                      placeholder="Min $20"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs text-gray-400">Network</label>
                    <select
                      className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                      value={withdrawNetwork}
                      onChange={(e) => setWithdrawNetwork(e.target.value)}
                    >
                      <option>TRC20 (USDT)</option>
                      <option>ERC20 (ETH/USDT)</option>
                      <option>BEP20 (BNB)</option>
                      <option>Solana (SOL)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1 text-xs text-gray-400">2FA Code</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                      placeholder="6-digit code"
                      value={withdraw2FA}
                      onChange={(e) => setWithdraw2FA(e.target.value)}
                    />
                  </div>
                  <div className="p-2 text-xs border rounded-lg bg-amber-500/10 border-amber-500/30 text-amber-400">
                    ⚠️ Withdrawals via smart contract. Gas fees apply. Est. 15–60 min.
                  </div>
                  <button
                    onClick={handleWithdraw}
                    className="w-full bg-purple-600 hover:bg-purple-700 transition py-2.5 rounded-lg font-bold text-sm"
                  >
                    Withdraw via Smart Contract →
                  </button>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="border-b border-gray-800 bg-gray-900/50">
                      <tr className="text-left text-gray-400">
                        <th className="p-3 font-medium">Date</th>
                        <th className="p-3 font-medium">Type</th>
                        <th className="p-3 font-medium">Amount</th>
                        <th className="p-3 font-medium">Network</th>
                        <th className="p-3 font-medium">TXID</th>
                        <th className="p-3 font-medium">Explorer</th>
                        <th className="p-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactionHistory.map((tx, idx) => (
                        <tr key={idx} className="border-b border-gray-800/50">
                          <td className="p-3 text-gray-300">{tx.date}</td>
                          <td className="p-3">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${getTypeColor(tx.type)}`}>
                              {tx.type}
                            </span>
                          </td>
                          <td className="p-3 text-gray-300">{tx.amount}</td>
                          <td className="p-3 text-gray-300">{tx.network}</td>
                          <td className="p-3">
                            <button
                              onClick={() => openExplorer(tx.chain, tx.txid)}
                              className="text-purple-400 transition hover:text-purple-300"
                            >
                              {tx.txid.slice(0, 10)}…
                            </button>
                          </td>
                          <td className="p-3">
                            <button
                              onClick={() => openExplorer(tx.chain, tx.txid)}
                              className="text-blue-400 hover:text-blue-300 transition text-[10px]"
                            >
                              🔗 {tx.chain === 'eth' ? 'Etherscan' : tx.chain === 'sol' ? 'Solscan' : 'BscScan'}
                            </button>
                          </td>
                          <td className="p-3">
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/20 text-emerald-300">
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Portfolio and Swap */}
          <div className="space-y-4">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Portfolio Split</div>
              <div className="relative w-full h-36">
                <canvas ref={walletCanvasRef} className="w-full h-full" style={{ display: 'block' }} />
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">In Bot</span>
                  <span className="font-mono text-sky-400">${inBot.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Available</span>
                  <span className="font-mono text-emerald-400">${available.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Gas Reserve</span>
                  <span className="font-mono text-amber-400">${gasReserve}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Quick Swap</div>
              <div className="space-y-3">
                <div>
                  <label className="block mb-1 text-xs text-gray-400">From</label>
                  <select
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={swapFrom}
                    onChange={(e) => setSwapFrom(e.target.value)}
                  >
                    <option>USDT</option>
                    <option>SOL</option>
                    <option>ETH</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">To</label>
                  <select
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={swapTo}
                    onChange={(e) => setSwapTo(e.target.value)}
                  >
                    <option>SOL</option>
                    <option>ETH</option>
                    <option>USDT</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Amount</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    placeholder="0.00"
                    value={swapAmount}
                    onChange={(e) => setSwapAmount(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleSwap}
                  className="w-full py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  Swap →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}