'use client';

import React, { useState } from 'react';
import { 
  Home as HomeIcon, 
  Sparkles, 
  Wallet as WalletIcon, 
  Users, 
  Settings, 
  Gift, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  PlayCircle, 
  Tv, 
  ArrowUpRight, 
  Clock, 
  ChevronRight,
  Send
} from 'lucide-react';
import { useAds } from '@/hooks/useAds';

export default function FeboxyApp() {
  // Navigation Tabs: 'home' | 'earn' | 'wallet' | 'refer' | 'settings'
  const [activeTab, setActiveTab] = useState<'home' | 'earn' | 'wallet' | 'refer' | 'settings'>('home');
  
  // App States
  const [balance, setBalance] = useState(1250.00);
  const [dailyClaimed, setDailyClaimed] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Withdrawal States
  const [withdrawMethod, setWithdrawMethod] = useState<'BKASH' | 'ROCKET'>('ROCKET');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  // Ad Handlers
  const { showAdsgram, showMonetag, showTeleads, loadingAd } = useAds("USR-101", () => {
    setBalance(prev => prev + 10);
    alert('🎉 Points successfully credited!');
  });

  // Daily Bonus Handler
  const handleDailyClaim = () => {
    if (!dailyClaimed) {
      setBalance(prev => prev + 20);
      setDailyClaimed(true);
      alert('🎁 Daily Bonus +20 PTS added to your wallet!');
    }
  };

  // Copy Referral Handler
  const handleCopyRef = () => {
    navigator.clipboard.writeText('https://t.me/feboxy_bot?start=FX9928');
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  // Withdraw Request Handler
  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (!amt || amt < 500) {
      alert('⚠️ Minimum withdrawal amount is 500 PTS');
      return;
    }
    if (amt > balance) {
      alert('⚠️ Insufficient balance available');
      return;
    }
    setBalance(prev => prev - amt);
    setWithdrawAmount('');
    setAccountNumber('');
    alert(`✅ Withdrawal request of ${amt} PTS submitted for review!`);
  };

  return (
    <div className="flex justify-center bg-black min-h-screen text-white select-none">
      {/* Mobile Container Framework */}
      <div className="w-full max-w-md bg-[#0B0E17] min-h-screen flex flex-col justify-between relative pb-24 shadow-2xl border-x border-gray-900/60">
        
        {/* ================= TOP HEADER ================= */}
        <header className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-gray-800/80 bg-[#0B0E17]/90 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-black text-lg shadow-lg shadow-purple-900/40">
              F
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wide bg-gradient-to-r from-white via-gray-200 to-purple-400 bg-clip-text text-transparent">
                Feboxy
              </span>
              <span className="block text-[10px] text-gray-500 font-medium -mt-1">v1.0</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-950/50 border border-purple-800/40 rounded-full text-xs text-purple-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Verified</span>
            </div>
          </div>
        </header>

        {/* ================= TAB CONTENTS ================= */}
        <main className="flex-1 px-5 pt-4 overflow-y-auto">

          {/* ------------- 1. HOME TAB ------------- */}
          {activeTab === 'home' && (
            <div className="space-y-4">
              {/* Balance Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-[#18152E] to-[#121124] border border-purple-900/40 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 bg-purple-600/15 rounded-full blur-2xl pointer-events-none" />
                <span className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold">Total Points Balance</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <h1 className="text-4xl font-extrabold tracking-tight text-white">
                    {balance.toLocaleString()}
                  </h1>
                  <span className="text-purple-400 font-bold text-sm tracking-wide">PTS</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-gray-800/60">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-medium">Pending Payout</span>
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">0.00 PTS</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-medium">Total Friends</span>
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">0 Joined</p>
                  </div>
                </div>
              </div>

              {/* Daily Login Bonus Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-800/40 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                    <Gift className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-100">Daily Login Bonus</h4>
                    <p className="text-xs text-gray-400">+20 PTS every 24 hours</p>
                  </div>
                </div>
                <button 
                  onClick={handleDailyClaim}
                  disabled={dailyClaimed}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md ${
                    dailyClaimed 
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white active:scale-95 shadow-purple-900/40'
                  }`}
                >
                  {dailyClaimed ? 'Claimed' : 'Claim'}
                </button>
              </div>

              {/* Quick Navigation Cards */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div 
                  onClick={() => setActiveTab('earn')}
                  className="cursor-pointer p-4 rounded-2xl bg-[#141624] border border-gray-800/80 active:border-purple-600 transition-all flex flex-col items-start"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple-600/20 flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="font-bold text-sm text-gray-100">Watch Ads</span>
                </div>

                <div 
                  onClick={() => setActiveTab('wallet')}
                  className="cursor-pointer p-4 rounded-2xl bg-[#141624] border border-gray-800/80 active:border-emerald-600 transition-all flex flex-col items-start"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-600/20 flex items-center justify-center mb-3">
                    <WalletIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="font-bold text-sm text-gray-100">Withdraw</span>
                  <span className="text-[11px] text-gray-400 mt-0.5">BKASH, ROCKET</span>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Recent Transactions</span>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-[#121422] border border-gray-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-600/20 flex items-center justify-center text-emerald-400">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-200 block">Adsgram Reward</span>
                        <span className="text-[10px] text-gray-500">2 mins ago</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">+10.00 PTS</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#121422] border border-gray-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-600/20 flex items-center justify-center text-purple-400">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-200 block">Referral Bonus</span>
                        <span className="text-[10px] text-gray-500">1 hour ago</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-purple-400">+50.00 PTS</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------- 2. EARN TAB ------------- */}
          {activeTab === 'earn' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-white tracking-wide">Rewarded Zone</h2>
                <p className="text-xs text-gray-400 mt-0.5">Watch video clips and collect points instantly.</p>
              </div>

              <div className="space-y-3">
                {/* Adsgram Card */}
                <div className="p-4 rounded-2xl bg-[#141624] border border-purple-900/40 flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                      <Tv className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-100">Adsgram Video</h4>
                      <span className="text-xs text-purple-400 font-semibold">+10.00 PTS</span>
                    </div>
                  </div>
                  <button
                    onClick={showAdsgram}
                    disabled={!!loadingAd}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-900/30"
                  >
                    {loadingAd === 'ADSGRAM' ? 'Watching...' : 'Watch'}
                  </button>
                </div>

                {/* Monetag Card */}
                <div className="p-4 rounded-2xl bg-[#141624] border border-blue-900/40 flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-100">Monetag SmartLink</h4>
                      <span className="text-xs text-blue-400 font-semibold">+10.00 PTS</span>
                    </div>
                  </div>
                  <button
                    onClick={showMonetag}
                    disabled={!!loadingAd}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-900/30"
                  >
                    {loadingAd === 'MONETAG' ? 'Visiting...' : 'Visit Link'}
                  </button>
                </div>

                {/* Teleads Card */}
                <div className="p-4 rounded-2xl bg-[#141624] border border-indigo-900/40 flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                      <PlayCircle className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-100">Teleads Clip</h4>
                      <span className="text-xs text-indigo-400 font-semibold">+10.00 PTS</span>
                    </div>
                  </div>
                  <button
                    onClick={showTeleads}
                    disabled={!!loadingAd}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-900/30"
                  >
                    {loadingAd === 'TELEADS' ? 'Loading...' : 'Watch'}
                  </button>
                </div>
              </div>

              {/* Social Tasks */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Partner Missions</span>
                <div className="space-y-2">
                  <div className="p-3.5 rounded-xl bg-[#141624] border border-gray-800/80 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-gray-200">Join Feboxy Official Channel</h5>
                      <span className="text-[11px] text-purple-400 font-semibold">+50 PTS</span>
                    </div>
                    <button onClick={() => alert('Redirecting to Telegram Channel')} className="px-3 py-1.5 bg-gray-800 border border-gray-700 text-xs font-semibold rounded-lg">
                      Join
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------- 3. WALLET TAB ------------- */}
          {activeTab === 'wallet' && (
            <div className="space-y-4">
              {/* Wallet Summary */}
              <div className="p-5 rounded-3xl bg-gradient-to-b from-[#102018] to-[#0D1612] border border-emerald-900/40 shadow-xl">
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">Available to Cash Out</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="text-3xl font-extrabold text-white">{balance.toLocaleString()}</h2>
                  <span className="text-emerald-400 font-bold text-sm">PTS</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t border-emerald-900/30 pt-3">
                  <span>Minimum Withdrawal:</span>
                  <span className="text-emerald-300 font-bold">500 PTS</span>
                </div>
              </div>

              {/* Payout Form */}
              <form onSubmit={handleWithdrawSubmit} className="p-5 rounded-2xl bg-[#141624] border border-gray-800/80 space-y-4">
                <h3 className="text-sm font-bold text-gray-200">Request Withdrawal</h3>

                {/* Method Selector */}
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5 font-medium">Select Method</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['BKASH', 'ROCKET'] as const).map(m => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setWithdrawMethod(m)}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                          withdrawMethod === m 
                            ? 'bg-purple-600/30 border-purple-500 text-purple-300' 
                            : 'bg-gray-800/40 border-gray-800 text-gray-400'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Account Details */}
                <div>
                  <label className="text-xs text-gray-400 block mb-1 font-medium">
                    {withdrawMethod === 'BKASH' || withdrawMethod === 'ROCKET' ? 'Phone Number' : 'Wallet Address'}
                  </label>
                  <input
                    type="text"
                    required
                    value={accountNumber}
                    onChange={e => setAccountNumber(e.target.value)}
                    placeholder={withdrawMethod === 'BKASH' || withdrawMethod === 'ROCKET' ? '01XXXXXXXXX' : 'Enter Wallet Address'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-900/80 border border-gray-800 text-sm text-white focus:outline-none focus:border-purple-600"
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="text-xs text-gray-400 block mb-1 font-medium">Amount (Points)</label>
                  <input
                    type="number"
                    required
                    value={withdrawAmount}
                    onChange={e => setWithdrawAmount(e.target.value)}
                    placeholder="Min 500 PTS"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-900/80 border border-gray-800 text-sm text-white focus:outline-none focus:border-purple-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/40 active:scale-95 transition-all"
                >
                  Submit Payout Request
                </button>
              </form>
            </div>
          )}

          {/* ------------- 4. REFER / FRENS TAB ------------- */}
          {activeTab === 'refer' && (
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/30 mx-auto flex items-center justify-center text-purple-400 mb-3">
                  <Users className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold text-white">Invite Friends & Earn</h2>
                <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                  Earn <span className="text-purple-400 font-bold">+50 PTS</span> for every friend who joins via your link!
                </p>
              </div>

              {/* Referral Link Box */}
              <div className="p-4 rounded-2xl bg-[#141624] border border-purple-900/30">
                <span className="text-[11px] text-gray-400 uppercase font-semibold">Your Unique Invite Link</span>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    readOnly
                    value="https://t.me/feboxy_bot?start=FX9928"
                    className="w-full px-3 py-2 bg-gray-900/90 border border-gray-800 text-xs rounded-xl text-gray-300 font-mono"
                  />
                  <button
                    onClick={handleCopyRef}
                    className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 shrink-0"
                  >
                    {copiedRef ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedRef ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Friends Stats List */}
              <div className="p-4 rounded-2xl bg-[#141624] border border-gray-800">
                <h4 className="text-xs font-bold text-gray-300 uppercase mb-3">Your Top Referrals</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center py-1.5 border-b border-gray-800/60">
                    <span className="text-gray-300 font-medium">@abdullah556</span>
                    <span className="text-purple-400 font-bold">+50 PTS</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-gray-800/60">
                    <span className="text-gray-300 font-medium">@jabed123</span>
                    <span className="text-purple-400 font-bold">+50 PTS</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-gray-300 font-medium">@tanjila37</span>
                    <span className="text-purple-400 font-bold">+50 PTS</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------- 5. SETTINGS / PROFILE TAB ------------- */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#141624] border border-gray-800 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-xl font-bold">
                  FX
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Alex Hunter</h3>
                  <p className="text-xs text-gray-400">@alex_hunter</p>
                  <span className="inline-block mt-1 text-[10px] bg-purple-900/40 text-purple-300 px-2 py-0.5 rounded-full border border-purple-800/40">
                    UID: 89421098
                  </span>
                </div>
              </div>

              <div className="p-2 rounded-2xl bg-[#141624] border border-gray-800 divide-y divide-gray-800/60">
                <div className="p-3 flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-medium text-gray-200">Community Channel</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
                <div className="p-3 flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-medium text-gray-200">Terms of Service & Rules</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <div className="p-3 flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-medium text-gray-200">Customer Support</span>
                  <Send className="w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="text-center pt-4">
                <span className="text-[11px] text-gray-600">Feboxy Security Engine • Protected by Argon2 & HMAC</span>
              </div>
            </div>
          )}

        </main>

        {/* ================= FIXED BOTTOM NAVIGATION BAR ================= */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0B0E17]/95 backdrop-blur-lg border-t border-gray-800/80 px-4 py-2.5 flex justify-between items-center z-50">
          {/* Home */}
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'home' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400 hover:text-gray-200 font-medium'
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>

          {/* Earn */}
          <button
            onClick={() => setActiveTab('earn')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'earn' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400 hover:text-gray-200 font-medium'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px]">Earn</span>
          </button>

          {/* Wallet */}
          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'wallet' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400 hover:text-gray-200 font-medium'
            }`}
          >
            <WalletIcon className="w-5 h-5" />
            <span className="text-[10px]">Wallet</span>
          </button>

          {/* Frens / Refer */}
          <button
            onClick={() => setActiveTab('refer')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'refer' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400 hover:text-gray-200 font-medium'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Referral</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'settings' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400 hover:text-gray-200 font-medium'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
