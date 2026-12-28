'use client';
import React from 'react';
import { useAds } from '@/hooks/useAds';
import { PlayCircle, ExternalLink, Tv } from 'lucide-react';

export default function EarnPage() {
  const { showAdsgram, showMonetag, showTeleads, loadingAd } = useAds("USR-101", () => {
    alert('Congratulations! Reward points added.');
  });

  return (
    <div className="flex flex-col min-h-screen px-4 py-4 pb-24 bg-[#0B0E17] text-white">
      <h2 className="text-xl font-bold tracking-wide">Rewarded Zone</h2>
      <p className="text-xs text-gray-400 mt-1 mb-5">Watch videos and collect points.</p>

      <div className="space-y-3">
        <div className="p-4 rounded-2xl bg-[#141624] border border-purple-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Tv className="w-5 h-5 text-purple-400" />
            <div>
              <h4 className="text-sm font-bold">Adsgram Video</h4>
              <span className="text-xs text-purple-400">+10.00 PTS</span>
            </div>
          </div>
          <button onClick={showAdsgram} disabled={!!loadingAd} className="px-4 py-2 bg-purple-600 rounded-xl text-xs font-semibold">
            {loadingAd === 'ADSGRAM' ? 'Watching...' : 'Watch'}
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-[#141624] border border-blue-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ExternalLink className="w-5 h-5 text-blue-400" />
            <div>
              <h4 className="text-sm font-bold">Monetag Offer</h4>
              <span className="text-xs text-blue-400">+10.00 PTS</span>
            </div>
          </div>
          <button onClick={showMonetag} disabled={!!loadingAd} className="px-4 py-2 bg-blue-600 rounded-xl text-xs font-semibold">
            {loadingAd === 'MONETAG' ? 'Visiting...' : 'Open'}
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-[#141624] border border-indigo-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PlayCircle className="w-5 h-5 text-indigo-400" />
            <div>
              <h4 className="text-sm font-bold">Teleads Clip</h4>
              <span className="text-xs text-indigo-400">+10.00 PTS</span>
            </div>
          </div>
          <button onClick={showTeleads} disabled={!!loadingAd} className="px-4 py-2 bg-indigo-600 rounded-xl text-xs font-semibold">
            {loadingAd === 'TELEADS' ? 'Loading...' : 'Watch'}
          </button>
        </div>
      </div>
    </div>
  );
}
