// // app/profile/page.jsx or components/ProfilePage.jsx
// 'use client';

// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@/contexts/AuthContext';


// const showToast = (title, message) => {
//   alert(`${title}: ${message}`);
// };

// // --- Sign out helper ---


// export default function ProfilePage() {
//     const router = useRouter();
//     const { logout } = useAuth();
//   // Profile form state
//   const [displayName, setDisplayName] = useState('arbion123');
//   const [email, setEmail] = useState('trader@arbion.ai');
//   const [phone, setPhone] = useState('');
//   const [country, setCountry] = useState('United States');

//   // Settings toggle states
//   const [twoFactorAuth, setTwoFactorAuth] = useState(true);
//   const [emailNotifications, setEmailNotifications] = useState(true);
//   const [autoCompound, setAutoCompound] = useState(false);
//   const [riskAlerts, setRiskAlerts] = useState(true);
//   const [withdrawal2FA, setWithdrawal2FA] = useState(true);

//   // Affiliate code
//   const affiliateCode = 'ARB-a9x7k2';
//   const apiKey = 'arb_live_••••••••••••••••';

//   const handleSaveProfile = () => {
//     showToast('Saved!', 'Profile updated successfully');
//     // In a real app, you would send this data to your backend
//     console.log({ displayName, email, phone, country });
//   };

//   const copyAffiliateCode = async () => {
//     try {
//       await navigator.clipboard.writeText(affiliateCode);
//       showToast('Copied!', 'Affiliate code copied to clipboard');
//     } catch (err) {
//       showToast('Error', 'Failed to copy code');
//     }
//   };

//   const revealApiKey = () => {
//     showToast('Revealed', 'API key shown — keep it safe');
//     // In a real app, you would show the actual API key
//     console.log('API key revealed');
//   };

//   // Toggle component for consistent styling
//   const ToggleSwitch = ({ enabled, onChange, label, description }) => (
//     <div className="flex items-center justify-between gap-3">
//       <div>
//         <div className="text-xs font-semibold">{label}</div>
//         <div className="text-[10.5px] text-white-500">{description}</div>
//       </div>
//       <label className="relative inline-flex items-center cursor-pointer">
//         <input
//           type="checkbox"
//           className="sr-only peer"
//           checked={enabled}
//           onChange={(e) => onChange(e.target.checked)}
//         />
//         <div className="w-10 h-5 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
//       </label>
//     </div>
//   );

//   return (
//     <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
//       {/* PROFILE PAGE */}
//       <div id="p-profile" className="page on">
//         <div className="grid items-start grid-cols-1 gap-4 lg:grid-cols-3">
//           {/* Left Column */}
//           <div className="space-y-4 lg:col-span-2">
//             {/* Profile Info Card */}
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="flex items-center justify-center w-16 h-16 text-2xl font-bold text-white rounded-full bg-gradient-to-br from-purple-500 to-purple-700">
//                   A
//                 </div>
//                 <div>
//                   <div className="mb-1 text-xl font-black tracking-tight">{displayName}</div>
//                   <div className="mb-2 text-xs text-gray-500">{email} · 0x8b5…cf6A</div>
//                   <div className="flex flex-wrap gap-2">
//                     <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">PRO</span>
//                     <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">Verified</span>
//                     <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">Gold</span>
//                   </div>
//                 </div>
//               </div>
              
//               <hr className="mb-4 border-gray-800" />
              
//               <div className="grid grid-cols-1 gap-3 mb-4 md:grid-cols-2">
//                 <div>
//                   <label className="block mb-1 text-xs text-white-400">Display Name</label>
//                   <input
//                     type="text"
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                     value={displayName}
//                     onChange={(e) => setDisplayName(e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className="block mb-1 text-xs text-white-400">Email</label>
//                   <input
//                     type="email"
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className="block mb-1 text-xs text-white-400">Phone</label>
//                   <input
//                     type="tel"
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                     placeholder="+1 555 0000"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className="block mb-1 text-xs text-white-400">Country</label>
//                   <select
//                     className="w-full px-3 py-2 text-sm border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
//                     value={country}
//                     onChange={(e) => setCountry(e.target.value)}
//                   >
//                     <option>United States</option>
//                     <option>Germany</option>
//                     <option>India</option>
//                     <option>Singapore</option>
//                   </select>
//                 </div>
//               </div>
              
//               <button
//                 onClick={handleSaveProfile}
//                 className="px-6 py-2 text-sm font-bold transition bg-purple-600 rounded-lg hover:bg-purple-700"
//               >
//                 Save Changes
//               </button>
//             </div>

//             {/* Account Stats Card */}
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-3 text-xs font-semibold tracking-wide">Account Stats</div>
//               <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
//                 <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
//                   <div className="text-[11px] text-[#03a9f4]">Member Since</div>
//                   <div className="mt-1 text-sm font-bold">Jan 2024</div>
//                 </div>
//                 <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
//                   <div className="text-[11px] text-[#03a9f4]">Total Deposited</div>
//                   <div className="mt-1 font-mono text-sm font-bold">$42,000</div>
//                 </div>
//                 <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
//                   <div className="text-[11px] text-[#03a9f4]">Total Withdrawn</div>
//                   <div className="mt-1 font-mono text-sm font-bold text-emerald-400">$14,200</div>
//                 </div>
//                 <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
//                   <div className="text-[11px] text-[#03a9f4]">Referrals</div>
//                   <div className="mt-1 font-mono text-sm font-bold text-purple-400">12 direct</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="space-y-4">
//             {/* Security & Settings Card */}
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-3 text-xs font-semibold tracking-wide">Security &amp; Settings</div>
//               <div className="space-y-4">
//                 <ToggleSwitch
//                   enabled={twoFactorAuth}
//                   onChange={setTwoFactorAuth}
//                   label="Two-Factor Auth"
//                   description="Google Authenticator"
//                 />
//                 <ToggleSwitch
//                   enabled={emailNotifications}
//                   onChange={setEmailNotifications}
//                   label="Email Notifications"
//                   description="Trades, profits, alerts"
//                 />
//                 <ToggleSwitch
//                   enabled={autoCompound}
//                   onChange={setAutoCompound}
//                   label="Auto-Compound"
//                   description="Reinvest profits daily"
//                 />
//                 <ToggleSwitch
//                   enabled={riskAlerts}
//                   onChange={setRiskAlerts}
//                   label="Risk Alerts"
//                   description="High drawdown warnings"
//                 />
//                 <ToggleSwitch
//                   enabled={withdrawal2FA}
//                   onChange={setWithdrawal2FA}
//                   label="Withdrawal 2FA"
//                   description="Require 2FA for withdrawals"
//                 />
//               </div>
//             </div>

//             {/* Affiliate Code Card */}
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-2 text-xs font-semibold tracking-wide">Affiliate Code</div>
//               <div className="p-2 mb-3 font-mono text-xs text-center border border-gray-700 rounded-lg bg-black/40 text-sky-400">
//                 {affiliateCode}
//               </div>
//               <button
//                 onClick={copyAffiliateCode}
//                 className="w-full py-2 text-xs font-medium transition bg-gray-700 rounded-lg hover:bg-gray-600"
//               >
//                 📋 Copy Code
//               </button>
//             </div>

//             {/* API Access Card */}
//             <div className="bg-[#11131f] rounded-xl border border-gray-800/50 p-4 shadow-lg">
//               <div className="mb-2 text-xs font-semibold tracking-wide">API Access</div>
//               <div className="p-2 mb-3 font-mono text-xs text-center border border-gray-700 rounded-lg bg-black/40 text-amber-400">
//                 {apiKey}
//               </div>
//               <button
//                 onClick={revealApiKey}
//                 className="w-full py-2 text-xs font-medium transition bg-gray-700 rounded-lg hover:bg-gray-600"
//               >
//                 Reveal Key
//               </button>
//             </div>

//             {/* Sign Out Button */}
//           <button
//   onClick={logout}
//   className="w-full py-2 text-sm font-bold transition bg-red-600 rounded-lg hover:bg-red-700"
// >
//   Sign Out
// </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// app/profile/page.jsx or components/ProfilePage.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

const showToast = (title, message) => {
  alert(`${title}: ${message}`);
};

export default function ProfilePage() {
  const router = useRouter();
  const { logout } = useAuth();
  
  // Profile form state - initialize with empty values
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [fullName, setFullName] = useState('');
  const [userId, setUserId] = useState('');
  const [memberSince, setMemberSince] = useState('');
  const [loading, setLoading] = useState(true);

  // Settings toggle states
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoCompound, setAutoCompound] = useState(false);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [withdrawal2FA, setWithdrawal2FA] = useState(true);

  // Affiliate code
  const affiliateCode = 'ARB-a9x7k2';
  const apiKey = 'arb_live_••••••••••••••••';

  // Fetch user data from localStorage
  useEffect(() => {
    const fetchUserData = () => {
      let userDataString = localStorage.getItem('userData');
      if (!userDataString) {
        userDataString = localStorage.getItem('UserData');
      }
      
      console.log('UserData from localStorage:', userDataString);
      
      if (userDataString) {
        try {
          const userData = JSON.parse(userDataString);
          console.log('Parsed UserData:', userData);
          
          // Set all user data from localStorage
          setFullName(userData.FullName || '');
          setDisplayName(userData.Username || userData.FullName || 'arbion123');
          setEmail(userData.Email || '');
          setPhone(userData.PhoneNo || '');
          setUserId(userData.UserId || '');
          
          // Format registration date
          if (userData.RegDate) {
            const date = new Date(userData.RegDate);
            const formattedDate = date.toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            });
            setMemberSince(formattedDate);
          } else {
            setMemberSince('Jan 2024');
          }
          
          // Set country based on PhoneNo or default
          if (userData.PhoneNo) {
            // You can add logic to determine country from phone number
            setCountry('India'); // Default, can be changed
          }
        } catch (error) {
          console.error('Error parsing UserData:', error);
        }
      }
      setLoading(false);
    };
    
    fetchUserData();
  }, []);

  const handleSaveProfile = () => {
    // Update localStorage with new values
    let userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      userDataString = localStorage.getItem('UserData');
    }
    
    if (userDataString) {
      try {
        const userData = JSON.parse(userDataString);
        userData.FullName = displayName;
        userData.Email = email;
        userData.PhoneNo = phone;
        userData.Username = displayName;
        
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('UserData', JSON.stringify(userData));
        
        showToast('Saved!', 'Profile updated successfully');
        console.log('Profile updated:', { displayName, email, phone, country });
      } catch (error) {
        console.error('Error saving profile:', error);
        showToast('Error', 'Failed to save profile');
      }
    } else {
      showToast('Error', 'No user data found');
    }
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
    console.log('API key revealed');
  };

  // Toggle component for consistent styling
  const ToggleSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-xs font-semibold">{label}</div>
        <div className="text-[10.5px] text-gray-400">{description}</div>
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

  // Show loading state
  if (loading) {
    return (
      <div className="h-full overflow-y-auto p-4 font-sans bg-[#0a0a0f] text-gray-200">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
            <p className="text-gray-400">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  // Get first letter for avatar
  const avatarLetter = displayName ? displayName.charAt(0).toUpperCase() : 'A';
  // Shorten UserId for display
  const shortUserId = userId ? `${userId.slice(0, 6)}...${userId.slice(-4)}` : '0x8b5…cf6A';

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
                  {avatarLetter}
                </div>
                <div>
                  <div className="mb-1 text-xl font-black tracking-tight">{displayName || fullName}</div>
                  <div className="mb-2 text-xs text-gray-500">{email} · {shortUserId}</div>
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
                  <label className="block mb-1 text-xs text-gray-400">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 text-sm text-gray-200 border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={fullName}
                    readOnly
                    disabled
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Email</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 text-sm text-gray-200 border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 text-sm text-gray-200 border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    placeholder="+1 555 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">Country</label>
                  <select
                    className="w-full px-3 py-2 text-sm text-gray-200 border border-gray-700 rounded-lg bg-black/40 focus:outline-none focus:border-purple-500"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option>United States</option>
                    <option>Germany</option>
                    <option>India</option>
                    <option>Singapore</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-xs text-gray-400">User ID</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 font-mono text-xs text-sm text-gray-400 border border-gray-700 rounded-lg bg-black/40"
                    value={userId}
                    readOnly
                    disabled
                  />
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
                  <div className="text-[11px] text-sky-400">Member Since</div>
                  <div className="mt-1 text-sm font-bold">{memberSince}</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-sky-400">Total Deposited</div>
                  <div className="mt-1 font-mono text-sm font-bold">$42,000</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-sky-400">Total Withdrawn</div>
                  <div className="mt-1 font-mono text-sm font-bold text-emerald-400">$14,200</div>
                </div>
                <div className="p-3 border border-gray-800 rounded-lg bg-black/40">
                  <div className="text-[11px] text-sky-400">Referrals</div>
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