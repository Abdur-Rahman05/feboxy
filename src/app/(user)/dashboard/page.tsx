'use client';

import React, { useEffect, useState } from 'react';
import { Wallet, Sparkles, Gift, ArrowUpRight, ShieldCheck, Users } from 'lucide-react';

export default function UserDashboard() {
  const [userData, setUserData] = useState({
    name: 'Alex Hunter',
    balance: 1450.5,
    pending: 0.0,
    referrals: 12,
  });

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-4 bg-[#0B0E17]">
      {/* হেডার */}
      <div className="flex items-center justify-between py-2 border-b border-gray-800/80">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-black text-lg shadow-lg shadow-purple-900/40">
            F
          </div>
          <span className="font-bold text-xl tracking-wide bg-gradient-to-r from-white via-gray-200 to-purple-400 bg-clip-text text-transparent">
            Feboxy
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-950/40 border border-purple-800/40 rounded-full text-xs text-purple-300 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
          <span>Verified User</span>
        </div>
      </div>

      {/* ব্যালেন্স কার্ড */}
      <div className="mt-5 p-6 rounded-3xl bg-gradient-to-b from-[#18152E] to-[#121124] border border-purple-900/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
        <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Total Points Balance</span>
        <div className="flex items-baseline gap-2 mt-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            {userData.balance.toLocaleString()}
          </h1>
          <span className="text-purple-400 font-bold text-sm tracking-wide">PTS</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-gray-800/60">
          <div>
            <span className="text-[11px] text-gray-400 uppercase font-medium">Pending Claim</span>
            <p className="text-sm font-semibold text-gray-200 mt-0.5">{userData.pending} PTS</p>
          </div>
          <div>
            <span className="text-[11px] text-gray-400 uppercase font-medium">Network Friends</span>
            <p className="text-sm font-semibold text-gray-200 mt-0.5">{userData.referrals} Joined</p>
          </div>
        </div>
      </div>

      {/* ডেইলি বোনাস ক্লেইম সেকশন */}
      <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-purple-900/30 to-indigo-900/20 border border-purple-700/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Gift className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-100">Daily Login Bonus</h4>
            <p className="text-xs text-gray-400">+20 PTS available right now</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-semibold rounded-xl active:scale-95 transition-all shadow-md shadow-purple-900/40">
          Claim
        </button>
      </div>

      {/* কুইক অ্যাকশন বাটন */}
      <div className="grid grid-cols-2 gap-3 mt-5">
        <a
          href="/earn"
          className="flex flex-col items-start p-4 rounded-2xl bg-[#141624] border border-gray-800/80 active:border-purple-600 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-600/20 flex items-center justify-center mb-3 group-hover:bg-purple-600/30">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <span className="font-bold text-sm text-gray-100">Watch & Earn</span>
          <span className="text-xs text-gray-400 mt-0.5">Adsgram, Teleads, Tasks</span>
        </a>

        <a
          href="/wallet"
          className="flex flex-col items-start p-4 rounded-2xl bg-[#141624] border border-gray-800/80 active:border-purple-600 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-600/20 flex items-center justify-center mb-3 group-hover:bg-emerald-600/30">
            <Wallet className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="font-bold text-sm text-gray-100">Payout Wallet</span>
          <span className="text-xs text-gray-400 mt-0.5">BKASH, ROCKET</span>
        </a>
      </div>

      {/* বটম নেভিগেশন বার */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0B0E17]/95 backdrop-blur-md border-t border-gray-800 px-6 py-3 flex justify-between items-center z-50">
        <a href="/dashboard" className="flex flex-col items-center gap-1 text-purple-400 font-semibold text-[11px]">
          <Sparkles className="w-5 h-5" />
          <span>Home</span>
        </a>
        <a href="/earn" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white text-[11px]">
          <ArrowUpRight className="w-5 h-5" />
          <span>Earn</span>
        </a>
        <a href="/wallet" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white text-[11px]">
          <Wallet className="w-5 h-5" />
          <span>Wallet</span>
        </a>
        <a href="/referrals" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white text-[11px]">
          <Users className="w-5 h-5" />
          <span>Referral</span>
        </a>
      </div>
    </div>
  );
}