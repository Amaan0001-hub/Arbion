// app/community/page.jsx or components/CommunityPage.jsx
'use client';

import React, { useState } from 'react';

// --- Toast notification helper ---
const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

// --- Referral Data ---
const referrals = [
  { initial: 'T', name: 'trader_mike', volume: '$12,400', level: 'L1', commission: 992, color: '#10b981', bgColor: '#10b98122' },
  { initial: 'C', name: 'crypto_emma', volume: '$8,200', level: 'L1', commission: 656, color: '#10b981', bgColor: '#10b98122' },
  { initial: 'S', name: 'solana_king', volume: '$6,100', level: 'L2', commission: 305, color: '#06b6d4', bgColor: '#06b6d422' },
  { initial: 'E', name: 'eth_maxi', volume: '$4,800', level: 'L2', commission: 240, color: '#06b6d4', bgColor: '#06b6d422' },
  { initial: 'B', name: 'bnb_whale', volume: '$3,200', level: 'L3', commission: 96, color: '#a78bfa', bgColor: '#a78bfa22' },
  { initial: 'A', name: 'arb_hunter', volume: '$2,900', level: 'L3', commission: 87, color: '#a78bfa', bgColor: '#a78bfa22' },
];

const commissionTiers = [
  { level: 'L1', rate: '8%', volume: '$62,400', earned: '$499', color: 'bg-emerald-500/20 text-emerald-300' },
  { level: 'L2', rate: '5%', volume: '$28,000', earned: '$140', color: 'bg-sky-500/20 text-sky-300' },
  { level: 'L3', rate: '3%', volume: '$6,600', earned: '$198', color: 'bg-purple-500/20 text-purple-300' },
];

const getLevelColor = (level) => {
  switch(level) {
    case 'L1': return 'bg-emerald-500/20 text-emerald-300';
    case 'L2': return 'bg-sky-500/20 text-sky-300';
    case 'L3': return 'bg-purple-500/20 text-purple-300';
    default: return 'bg-gray-500/20 text-gray-300';
  }
};

export default function CommunityPage() {
  const [copied, setCopied] = useState(false);
  
  const referralLink = 'https://arbion.ai/ref/ARB-a9x7k2';

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      showToast('Copied!', 'Referral link copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      showToast('Error', 'Failed to copy link');
    }
  };

  // Stats data
  const stats = {
    directReferrals: 12,
    commission: 841,
    teamVolume: 92,
    networkRank: 47,
  };

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      {/* COMMUNITY PAGE */}
      <div id="p-community" className="space-y-4 page on">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Direct Referrals</div>
            <div className="text-2xl font-bold text-purple-400">{stats.directReferrals}</div>
            <div className="mt-2 text-xs text-gray-500">L1 team</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Commission</div>
            <div className="text-2xl font-bold text-emerald-400">${stats.commission}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$64 today</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Team Volume</div>
            <div className="text-2xl font-bold text-white">${stats.teamVolume}k</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400">▲ +$8.2k</div>
          </div>
          <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
            <div className="mb-1 text-xs text-gray-400">Network Rank</div>
            <div className="text-2xl font-bold text-amber-400">#{stats.networkRank}</div>
            <div className="mt-2 text-xs text-amber-400">Gold tier</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left Column - Community Tree */}
          <div className="lg:col-span-2">
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Community Tree</div>
              <div className="space-y-2">
                {referrals.map((ref, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 transition rounded-lg bg-black/20 hover:bg-black/30"
                  >
                    <div
                      className="flex items-center justify-center w-10 h-10 text-sm font-bold rounded-full shrink-0"
                      style={{ backgroundColor: ref.bgColor, color: ref.color }}
                    >
                      {ref.initial}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold truncate">{ref.name}</div>
                      <div className="text-[10.5px] text-white-500">Vol: {ref.volume}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getLevelColor(ref.level)}`}>
                      {ref.level}
                    </span>
                    <span className="font-mono text-sm font-bold text-emerald-400 shrink-0">
                      ${ref.commission}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Referral Link Card */}
            {/* <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Your Referral Link</div>
              <div className="p-2 mb-3 font-mono text-xs break-all border border-gray-700 rounded-lg bg-black/40 text-sky-400">
                {referralLink}
              </div>
              <button
                onClick={copyReferralLink}
                className="w-full py-2 mb-3 text-sm font-medium transition bg-gray-700 rounded-lg hover:bg-gray-600"
              >
                📋 {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <div className="p-2 text-xs border rounded-lg bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
                💰 Earn up to 8% on referred profits · 3-level deep
              </div>
            </div> */}

            {/* Commission Tiers Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Commission Tiers</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-gray-800">
                    <tr className="text-left text-gray-400">
                      <th className="pb-2 font-medium">Level</th>
                      <th className="pb-2 font-medium">Rate</th>
                      <th className="pb-2 font-medium">Volume</th>
                      <th className="pb-2 font-medium">Earned</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commissionTiers.map((tier, idx) => (
                      <tr key={idx} className="border-b border-gray-800/50">
                        <td className="py-2">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${tier.color}`}>
                            {tier.level}
                          </span>
                        </td>
                        <td className="py-2 text-gray-300">{tier.rate}</td>
                        <td className="py-2 text-gray-300">{tier.volume}</td>
                        <td className="py-2 text-emerald-400">{tier.earned}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Rank Progress Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-2 text-xs font-semibold tracking-wide">Rank Progress</div>
              <div className="mb-2">
                <div className="flex justify-between mb-1 text-xs">
                  <span>Gold → Platinum</span>
                  <span className="font-mono text-amber-400">67%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                    style={{ width: '67%' }}
                  ></div>
                </div>
              </div>
              <div className="text-[11px] text-gray-500">
                Need $8.2k more team volume for Platinum
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}