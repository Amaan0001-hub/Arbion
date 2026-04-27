// app/profile/page.jsx or components/ProfilePage.jsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';


const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

// --- Sign out helper ---


export default function ProfilePage() {
    const router = useRouter();
    const { logout } = useAuth();
  // Profile form state
  const [displayName, setDisplayName] = useState('arbion123');
  const [email, setEmail] = useState('trader@arbion.ai');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');

  // Settings toggle states
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoCompound, setAutoCompound] = useState(false);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [withdrawal2FA, setWithdrawal2FA] = useState(true);

  // Affiliate code
  const affiliateCode = 'ARB-a9x7k2';
  const apiKey = 'arb_live_••••••••••••••••';

  const handleSaveProfile = () => {
    showToast('Saved!', 'Profile updated successfully');
    // In a real app, you would send this data to your backend
    console.log({ displayName, email, phone, country });
  };

  const copyAffiliateCode = async () => {
    try {
      await navigator.clipboard.writeText(affiliateCode);
      showToast('Copied!', 'Affiliate code copied to clipboard');
    } catch (err) {
      showToast('Error', 'Failed to copy code');
    }
  };

  const revealApiKey = () => {
    showToast('Revealed', 'API key shown — keep it safe');
    // In a real app, you would show the actual API key
    console.log('API key revealed');
  };

  // Toggle component for consistent styling
  const ToggleSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-xs font-semibold">{label}</div>
        <div className="text-[10.5px] text-gray-500">{description}</div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={enabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div className="w-10 h-5 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
      </label>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
      {/* PROFILE PAGE */}
      <div id="p-profile" className="page on">
        <div className="grid items-start grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-4 lg:col-span-2">
            {/* Profile Info Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-16 h-16 text-2xl font-bold text-white rounded-full bg-gradient-to-br from-purple-500 to-purple-700">
                  A
                </div>
                <div>
                  <div className="mb-1 text-xl font-black tracking-tight">{displayName}</div>
                  <div className="mb-2 text-xs text-gray-500">{email} · 0x8b5…cf6A</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">PRO</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">Verified</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">Gold</span>
                  </div>
                </div>
              </div>
              
              <hr className="mb-4 border-gray-800" />
              
              <div className="grid grid-cols-1 gap-3 mb-4 md:grid-cols-2">
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Display Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Email</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    placeholder="+1 555 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Country</label>
                  <select
                    className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option>United States</option>
                    <option>Germany</option>
                    <option>India</option>
                    <option>Singapore</option>
                  </select>
                </div>
              </div>
              
              <button
                onClick={handleSaveProfile}
                className="px-6 py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
              >
                Save Changes
              </button>
            </div>

            {/* Account Stats Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Account Stats</div>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-gray-500">Member Since</div>
                  <div className="mt-1 text-sm font-bold">Jan 2024</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-gray-500">Total Deposited</div>
                  <div className="mt-1 font-mono text-sm font-bold">$42,000</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-gray-500">Total Withdrawn</div>
                  <div className="mt-1 font-mono text-sm font-bold text-emerald-400">$14,200</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-gray-500">Referrals</div>
                  <div className="mt-1 font-mono text-sm font-bold text-purple-400">12 direct</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Security & Settings Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-3 text-xs font-semibold tracking-wide">Security &amp; Settings</div>
              <div className="space-y-4">
                <ToggleSwitch
                  enabled={twoFactorAuth}
                  onChange={setTwoFactorAuth}
                  label="Two-Factor Auth"
                  description="Google Authenticator"
                />
                <ToggleSwitch
                  enabled={emailNotifications}
                  onChange={setEmailNotifications}
                  label="Email Notifications"
                  description="Trades, profits, alerts"
                />
                <ToggleSwitch
                  enabled={autoCompound}
                  onChange={setAutoCompound}
                  label="Auto-Compound"
                  description="Reinvest profits daily"
                />
                <ToggleSwitch
                  enabled={riskAlerts}
                  onChange={setRiskAlerts}
                  label="Risk Alerts"
                  description="High drawdown warnings"
                />
                <ToggleSwitch
                  enabled={withdrawal2FA}
                  onChange={setWithdrawal2FA}
                  label="Withdrawal 2FA"
                  description="Require 2FA for withdrawals"
                />
              </div>
            </div>

            {/* Affiliate Code Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-2 text-xs font-semibold tracking-wide">Affiliate Code</div>
              <div className="p-2 mb-3 font-mono text-xs text-center border border-gray-700 rounded-lg bg-black/40 text-sky-400">
                {affiliateCode}
              </div>
              <button
                onClick={copyAffiliateCode}
                className="w-full py-2 text-xs font-medium transition bg-gray-700 rounded-lg hover:bg-gray-600"
              >
                📋 Copy Code
              </button>
            </div>

            {/* API Access Card */}
            <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
              <div className="mb-2 text-xs font-semibold tracking-wide">API Access</div>
              <div className="p-2 mb-3 font-mono text-xs text-center border border-gray-700 rounded-lg bg-black/40 text-amber-400">
                {apiKey}
              </div>
              <button
                onClick={revealApiKey}
                className="w-full py-2 text-xs font-medium transition bg-gray-700 rounded-lg hover:bg-gray-600"
              >
                Reveal Key
              </button>
            </div>

            {/* Sign Out Button */}
          <button
  onClick={logout}
  className="w-full py-2 text-sm font-bold transition bg-red-600 rounded-lg hover:bg-red-700"
>
  Sign Out
</button>
          </div>
        </div>
      </div>
    </div>
  );
}