'use client';

import React, { useState, useEffect } from 'react';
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
  Inbox
} from 'lucide-react';
import { useAds } from '@/hooks/useAds';

interface Transaction {
  id: string;
  title: string;
  time: string;
  amount: number;
}

export default function FeboxyApp() {
  const [activeTab, setActiveTab] = useState<'home' | 'earn' | 'wallet' | 'refer' | 'settings'>('home');
  
  // সব ব্যালেন্স ও ডেটা একদম ০ দিয়ে শুরু
  const [balance, setBalance] = useState<number>(0.00);
  const [referralsCount, setReferralsCount] = useState<number>(0);
  const [dailyClaimed, setDailyClaimed] = useState<boolean>(false);
  const [copiedRef, setCopiedRef] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // বটের নাম
  const BOT_USERNAME = "FeboxyBot"; 

  // ইউজার প্রোফাইল
  const [tgUser, setTgUser] = useState<{ id: string; name: string }>({ 
    id: 'USR-DEFAULT', 
    name: 'Feboxy User' 
  });

  // পেজ লোড হলে টেলিগ্রাম ইউজার ডিটেকশন ও ব্যালেন্স আনা
  useEffect(() => {
    let currentId = 'USR-DEFAULT';

    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
      const tg = (window as any).Telegram.WebApp;
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user) {
        const u = tg.initDataUnsafe.user;
        currentId = u.id.toString();
        setTgUser({
          id: currentId,
          name: u.first_name || u.username || 'User'
        });
      }
    }

    // লোকাল স্টোরেজ থেকে ইউজারের নিজস্ব ব্যালেন্স আনা (নতুন ইউজারের জন্য ০)
    const savedBal = localStorage.getItem(`feboxy_bal_${currentId}`);
    if (savedBal !== null) {
      setBalance(parseFloat(savedBal));
    } else {
      localStorage.setItem(`feboxy_bal_${currentId}`, '0.00');
      setBalance(0.00);
    }

    // ট্রানজ্যাকশন হিস্ট্রি আনা
    const savedTx = localStorage.getItem(`feboxy_tx_${currentId}`);
    if (savedTx) {
      try {
        setTransactions(JSON.parse(savedTx));
      } catch (e) {
        setTransactions([]);
      }
    }

    // রেফারেল কাউন্ট আনা
    const savedRefs = localStorage.getItem(`feboxy_refs_${currentId}`);
    if (savedRefs) {
      setReferralsCount(parseInt(savedRefs, 10));
    }

    // ডেইলি বোনাস স্ট্যাটাস চেক
    const lastDaily = localStorage.getItem(`feboxy_daily_${currentId}`);
    const today = new Date().toDateString();
    if (lastDaily === today) {
      setDailyClaimed(true);
    }
  }, []);

  // নোটিফিকেশন টোস্ট
  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp?.HapticFeedback) {
      (window as any).Telegram.WebApp.HapticFeedback.notificationOccurred('success');
    }
    setTimeout(() => setToastMessage(null), 3500);
  };

  // পয়েন্ট যুক্ত করা এবং স্থায়ীভাবে হিস্ট্রিসহ সেভ করা
  const addPointsPermanently = (points: number, reason: string) => {
    setBalance(prev => {
      const newTotal = parseFloat((prev + points).toFixed(2));
      localStorage.setItem(`feboxy_bal_${tgUser.id}`, newTotal.toString());
      return newTotal;
    });

    // নতুন ট্রানজ্যাকশন রেকর্ড তৈরি
    const newTxItem: Transaction = {
      id: Date.now().toString(),
      title: reason,
      time: 'Just now',
      amount: points,
    };

    setTransactions(prev => {
      const updatedList = [newTxItem, ...prev].slice(0, 6);
      localStorage.setItem(`feboxy_tx_${tgUser.id}`, JSON.stringify(updatedList));
      return updatedList;
    });

    showToast(`🎉 +${points.toFixed(2)} PTS Added! (${reason})`);
  };

  // অ্যাডস হ্যান্ডলার
  const { showAdsgram, showMonetag, showTeleads, loadingAd } = useAds(
    tgUser.id, 
    (network, pts) => {
      addPointsPermanently(pts, network);
    }
  );

  // ডেইলি বোনাস ক্লেইম
  const handleDailyClaim = () => {
    const today = new Date().toDateString();
    if (!dailyClaimed) {
      addPointsPermanently(20.00, 'Daily Bonus');
      setDailyClaimed(true);
      localStorage.setItem(`feboxy_daily_${tgUser.id}`, today);
    }
  };

  // রেফারেল লিংক কপি
  const handleCopyRef = () => {
    const inviteLink = `https://t.me/${BOT_USERNAME}?start=${tgUser.id}`;
    navigator.clipboard.writeText(inviteLink);
    setCopiedRef(true);
    showToast('📋 Invite link copied to clipboard!');
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div className="flex justify-center bg-black min-h-screen text-white select-none">
      <div className="w-full max-w-md bg-[#0B0E17] min-h-screen flex flex-col justify-between relative pb-24 shadow-2xl border-x border-gray-900/60">
        
        {/* টোস্ট নোটিফিকেশন */}
        {toastMessage && (
          <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-sm p-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-2xl flex items-center justify-center gap-2 border border-purple-400/40">
            <span>{toastMessage}</span>
          </div>
        )}

        {/* হেডার */}
        <header className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-gray-800/80 bg-[#0B0E17]/90 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-black text-lg">
              F
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wide bg-gradient-to-r from-white via-gray-200 to-purple-400 bg-clip-text text-transparent">
                Feboxy
              </span>
              <span className="block text-[10px] text-gray-400 font-medium -mt-1">{tgUser.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-950/50 border border-purple-800/40 rounded-full text-xs text-purple-300 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>Verified</span>
          </div>
        </header>

        {/* মেইন কনটেন্ট */}
        <main className="flex-1 px-5 pt-4 overflow-y-auto">

          {/* ------------- 1. HOME TAB ------------- */}
          {activeTab === 'home' && (
            <div className="space-y-4">
              {/* ব্যালেন্স কার্ড (নতুন ইউজারের জন্য ০.০০ PTS) */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-[#18152E] to-[#121124] border border-purple-900/40 shadow-2xl relative">
                <span className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold">Total Points Balance</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <h1 className="text-4xl font-extrabold text-white">
                    {balance.toFixed(2)}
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
                    <p className="text-sm font-semibold text-gray-200 mt-0.5">{referralsCount} Joined</p>
                  </div>
                </div>
              </div>

              {/* ডেইলি বোনাস */}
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
                      : 'bg-purple-600 text-white active:scale-95 shadow-purple-900/40'
                  }`}
                >
                  {dailyClaimed ? 'Claimed' : 'Claim'}
                </button>
              </div>

              {/* কুইক নেভিগেশন */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div 
                  onClick={() => setActiveTab('earn')}
                  className="cursor-pointer p-4 rounded-2xl bg-[#141624] border border-gray-800 flex flex-col items-start"
                >
                  <Sparkles className="w-5 h-5 text-purple-400 mb-2" />
                  <span className="font-bold text-sm text-gray-100">Watch Ads</span>
                  <span className="text-[11px] text-gray-400 mt-0.5">Adsgram, Teleads</span>
                </div>

                <div 
                  onClick={() => setActiveTab('wallet')}
                  className="cursor-pointer p-4 rounded-2xl bg-[#141624] border border-gray-800 flex flex-col items-start"
                >
                  <WalletIcon className="w-5 h-5 text-emerald-400 mb-2" />
                  <span className="font-bold text-sm text-gray-100">Withdraw</span>
                  <span className="text-[11px] text-gray-400 mt-0.5">BKASH, ROCKET</span>
                </div>
              </div>

              {/* ট্রানজ্যাকশন হিস্ট্রি (কাজ করলে তৈরি হবে, নয়তো ফাঁকা থাকবে) */}
              <div className="mt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Recent Activity</span>
                {transactions.length > 0 ? (
                  <div className="space-y-2">
                    {transactions.map(tx => (
                      <div key={tx.id} className="p-3 rounded-xl bg-[#121422] border border-gray-800/60 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-purple-600/20 flex items-center justify-center text-purple-400">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold text-gray-200 block">{tx.title}</span>
                            <span className="text-[10px] text-gray-500">{tx.time}</span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-emerald-400">+{tx.amount.toFixed(2)} PTS</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-[#141624]/60 border border-gray-800/60 text-center">
                    <Inbox className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">No activity yet.</p>
                    <span className="text-[10px] text-gray-500">Watch ads or claim daily bonus to earn!</span>
                  </div>
                )}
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
                <div className="p-4 rounded-2xl bg-[#141624] border border-purple-900/40 flex items-center justify-between">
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
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold"
                  >
                    {loadingAd === 'ADSGRAM' ? 'Playing...' : 'Watch'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#141624] border border-blue-900/40 flex items-center justify-between">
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
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold"
                  >
                    {loadingAd === 'MONETAG' ? 'Visiting...' : 'Visit Link'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#141624] border border-indigo-900/40 flex items-center justify-between">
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
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold"
                  >
                    {loadingAd === 'TELEADS' ? 'Loading...' : 'Watch'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ------------- 3. WALLET TAB ------------- */}
          {activeTab === 'wallet' && (
            <div className="space-y-4">
              <div className="p-5 rounded-3xl bg-gradient-to-b from-[#102018] to-[#0D1612] border border-emerald-900/40">
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">Available Balance</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <h2 className="text-3xl font-extrabold text-white">
                    {balance.toFixed(2)}
                  </h2>
                  <span className="text-emerald-400 font-bold text-sm">PTS</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t border-emerald-900/30 pt-3">
                  <span>Minimum Threshold:</span>
                  <span className="text-emerald-300 font-bold">500 PTS</span>
                </div>
              </div>
            </div>
          )}

          {/* ------------- 4. REFERRAL TAB ------------- */}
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

              <div className="p-4 rounded-2xl bg-[#141624] border border-purple-900/30">
                <span className="text-[11px] text-gray-400 uppercase font-semibold">Your Unique Invite Link</span>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="text"
                    readOnly
                    value={`https://t.me/${BOT_USERNAME}?start=${tgUser.id}`}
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

              {/* রেফারেল লিস্ট (আগে কোনো রেফারেল না থাকলে খালি থাকবে) */}
              <div className="p-6 rounded-2xl bg-[#141624]/60 border border-gray-800 text-center">
                <Users className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                <p className="text-xs text-gray-400 font-medium">No friends joined yet.</p>
                <span className="text-[10px] text-gray-500">Share your link to invite your first friend!</span>
              </div>
            </div>
          )}

          {/* ------------- 5. PROFILE TAB ------------- */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#141624] border border-gray-800 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-xl font-bold">
                  FX
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{tgUser.name}</h3>
                  <span className="inline-block mt-1 text-[10px] bg-purple-900/40 text-purple-300 px-2 py-0.5 rounded-full border border-purple-800/40">
                    UID: {tgUser.id}
                  </span>
                </div>
              </div>
            </div>
          )}

        </main>

        {/* বটম নেভিগেশন বার */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0B0E17]/95 backdrop-blur-lg border-t border-gray-800/80 px-4 py-2.5 flex justify-between items-center z-50">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400'}`}>
            <HomeIcon className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>
          <button onClick={() => setActiveTab('earn')} className={`flex flex-col items-center gap-1 ${activeTab === 'earn' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400'}`}>
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px]">Earn</span>
          </button>
          <button onClick={() => setActiveTab('wallet')} className={`flex flex-col items-center gap-1 ${activeTab === 'wallet' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400'}`}>
            <WalletIcon className="w-5 h-5" />
            <span className="text-[10px]">Wallet</span>
          </button>
          <button onClick={() => setActiveTab('refer')} className={`flex flex-col items-center gap-1 ${activeTab === 'refer' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400'}`}>
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Referral</span>
          </button>
          <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-purple-400 font-bold scale-105' : 'text-gray-400'}`}>
            <Settings className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
