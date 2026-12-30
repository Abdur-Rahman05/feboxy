'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  XCircle, 
  Copy, 
  Clock, 
  ArrowLeft,
  DollarSign,
  Users,
  LogOut,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';

interface Withdrawal {
  id: string;
  userName: string;
  method: 'BKASH' | 'ROCKET';
  account: string;
  points: number;
  taka: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // আপনার এডমিন সিক্রেট পাসওয়ার্ড
  const ADMIN_SECRET = "feboxy@2026";

  // উইথড্রল লিস্ট স্টেট
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([
    {
      id: 'REQ-9102',
      userName: 'Abdur',
      method: 'BKASH',
      account: '01712345678',
      points: 500,
      taka: 100,
      status: 'PENDING',
      date: '10 mins ago'
    },
    {
      id: 'REQ-8821',
      userName: 'Tanvir',
      method: 'ROCKET',
      account: '01898765432',
      points: 1000,
      taka: 200,
      status: 'PENDING',
      date: '25 mins ago'
    }
  ]);

  // চেক করুন সেশন সংরক্ষিত আছে কি না
  useEffect(() => {
    const authSession = sessionStorage.getItem('feboxy_admin_auth');
    if (authSession === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // পাসকোড ভেরিফিকেশন
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_SECRET) {
      setIsAuthenticated(true);
      sessionStorage.setItem('feboxy_admin_auth', 'true');
      setErrorMsg('');
    } else {
      setErrorMsg('ভুল পাসকোড! পাসকোড হলো: feboxy@2026');
    }
  };

  // লগআউট
  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('feboxy_admin_auth');
  };

  // এক ক্লিকে নম্বর কপি
  const handleCopyNumber = (acc: string, id: string) => {
    navigator.clipboard.writeText(acc);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // এপ্রুভ বা রিজেক্ট হ্যান্ডলার
  const handleAction = (id: string, action: 'APPROVED' | 'REJECTED') => {
    setWithdrawals(prev => 
      prev.map(item => item.id === id ? { ...item, status: action } : item)
    );
  };

  const pendingRequests = withdrawals.filter(w => w.status === 'PENDING');
  const totalPendingTaka = pendingRequests.reduce((acc, curr) => acc + curr.taka, 0);

  // ================= ১. পাসকোড লক স্ক্রিন (Eye Toggle সহ) =================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07090E] flex items-center justify-center p-4 text-white">
        <div className="w-full max-w-sm p-6 rounded-3xl bg-[#0F111E] border border-gray-800 shadow-2xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center mx-auto mb-4 text-purple-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold text-white">Feboxy Admin Gate</h2>
          <p className="text-xs text-gray-400 mt-1 mb-6">এডমিন প্যানেলে ঢুকতে সিক্রেট পাসকোড দিন</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* পাসওয়ার্ড ইনপুট এবং Eye বাটন */}
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                required
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                placeholder="Enter Admin Passcode"
                className="w-full pl-4 pr-11 py-3 bg-gray-900 border border-gray-800 rounded-xl text-center text-sm tracking-wider focus:outline-none focus:border-purple-600 text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5 text-purple-400" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {errorMsg && <p className="text-xs text-rose-500 font-semibold">{errorMsg}</p>}
            
            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-xs font-bold shadow-lg shadow-purple-950/50 active:scale-95 transition-all"
            >
              Unlock Dashboard
            </button>
          </form>
          <span className="block text-[10px] text-gray-600 mt-4">Protected by Feboxy Security Guard</span>
        </div>
      </div>
    );
  }

  // ================= ২. এডমিন মূল ড্যাশবোর্ড =================
  return (
    <div className="min-h-screen bg-[#07090E] text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* হেডার */}
        <header className="flex items-center justify-between pb-5 border-b border-gray-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center font-bold text-lg shadow-md shadow-purple-900/40">
              F
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-wide">Feboxy Control Panel</h1>
              <span className="text-xs text-purple-400 font-medium">Payout Management & Approvals</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a 
              href="/" 
              className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800 text-xs text-gray-300 flex items-center gap-1.5 hover:bg-gray-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </a>
            <button 
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-950/40 border border-rose-900/40 text-rose-400 hover:bg-rose-900/30"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* স্ট্যাটিস্টিকস */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#0F111E] border border-purple-900/30">
            <span className="text-xs text-gray-400 font-semibold block">Pending Payouts</span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <h2 className="text-2xl font-extrabold text-white">{pendingRequests.length}</h2>
              <span className="text-xs text-purple-400 font-bold">Requests</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F111E] border border-emerald-900/30">
            <span className="text-xs text-gray-400 font-semibold block">Total Payable Taka</span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <h2 className="text-2xl font-extrabold text-emerald-400">৳ {totalPendingTaka}</h2>
              <span className="text-xs text-gray-400">BDT</span>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-[#0F111E] border border-blue-900/30">
            <span className="text-xs text-gray-400 font-semibold block">Exchange Policy</span>
            <div className="mt-2 text-xs font-bold text-blue-300">
              500 PTS = 100 Taka
            </div>
          </div>
        </div>

        {/* উইথড্রল তালিকা */}
        <div className="p-5 rounded-3xl bg-[#0F111E] border border-gray-800/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wide uppercase text-gray-300">
              Pending Withdrawal Requests ({pendingRequests.length})
            </h3>
            <span className="text-[11px] text-gray-500">Live Updates</span>
          </div>

          <div className="space-y-3">
            {withdrawals.map(w => (
              <div 
                key={w.id} 
                className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-white">@{w.userName}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black tracking-wide text-white ${
                      w.method === 'BKASH' ? 'bg-[#D12053]' : 'bg-[#8B2D88]'
                    }`}>
                      {w.method}
                    </span>
                    <span className="text-[10px] text-gray-500">{w.date}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-gray-400">Number:</span>
                    <code className="text-sm font-mono text-purple-300 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40">
                      {w.account}
                    </code>
                    <button 
                      onClick={() => handleCopyNumber(w.account, w.id)}
                      className="p-1 rounded bg-gray-800 text-gray-400 hover:text-white"
                      title="Copy Number"
                    >
                      {copiedId === w.id ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    {copiedId === w.id && <span className="text-[10px] text-emerald-400 font-semibold">Copied!</span>}
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-gray-800/60 pt-3 md:pt-0">
                  <div className="text-right">
                    <span className="block text-base font-black text-emerald-400">৳ {w.taka} BDT</span>
                    <span className="text-[10px] text-gray-500">({w.points} PTS)</span>
                  </div>

                  {w.status === 'PENDING' ? (
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleAction(w.id, 'APPROVED')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 shadow-md shadow-emerald-950/40"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Pay Done</span>
                      </button>
                      <button 
                        onClick={() => handleAction(w.id, 'REJECTED')}
                        className="px-3 py-2 rounded-xl bg-rose-600/20 text-rose-400 border border-rose-500/30 hover:bg-rose-600/30 text-xs font-semibold"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      w.status === 'APPROVED' 
                        ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' 
                        : 'bg-rose-950/40 border-rose-800 text-rose-400'
                    }`}>
                      {w.status === 'APPROVED' ? '✓ Paid' : '✗ Rejected'}
                    </span>
                  )}
                </div>

              </div>
            ))}

            {withdrawals.length === 0 && (
              <div className="p-8 text-center text-gray-500 border border-dashed border-gray-800 rounded-2xl">
                কোনো পেন্ডিং উইথড্রল রিকোয়েস্ট নেই।
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
