'use client';
import { useState } from 'react';

export function useAds(userId: string, onRewardSuccess: () => void) {
  const [loadingAd, setLoadingAd] = useState<string | null>(null);

  // এখানে আপনার আসল Adsgram Block ID নম্বরটি থাকবে
  const ADSGRAM_BLOCK_ID = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID || "68577"; 

  const showAdsgram = async () => {
    if (typeof window !== 'undefined' && (window as any).Adsgram) {
      try {
        setLoadingAd('ADSGRAM');
        const AdController = (window as any).Adsgram.init({ 
          blockId: ADSGRAM_BLOCK_ID, 
          debug: true // টেস্টিংয়ের জন্য ট্রু রাখা হয়েছে
        });
        const result = await AdController.show();
        if (result.done) await claimReward('ADSGRAM');
      } catch (e) {
        console.error('Adsgram play error:', e);
      } finally {
        setLoadingAd(null);
      }
    } else {
      alert('Adsgram SDK not loaded yet!');
    }
  };

  const showMonetag = async () => {
    try {
      setLoadingAd('MONETAG');
      const directUrl = process.env.NEXT_PUBLIC_MONETAG_DIRECT_URL || 'https://uplcm.com/4/11955601';
      if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
        (window as any).Telegram.WebApp.openLink(directUrl);
      } else {
        window.open(directUrl, '_blank');
      }
      setTimeout(async () => {
        await claimReward('MONETAG');
      }, 5000);
    } finally {
      setLoadingAd(null);
    }
  };

  const showTeleads = async () => {
    if (typeof window !== 'undefined' && (window as any).Teleads) {
      try {
        setLoadingAd('TELEADS');
        (window as any).Teleads.showRewardedVideo({
          zoneId: process.env.NEXT_PUBLIC_TELEADS_ZONE_ID || '1234',
          onComplete: async () => { await claimReward('TELEADS'); },
        });
      } finally {
        setLoadingAd(null);
      }
    } else {
      alert('Teleads SDK not ready');
    }
  };

  const claimReward = async (network: string) => {
    try {
      const res = await fetch('/api/ads/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, network }),
      });
      const data = await res.json();
      if (data.success) onRewardSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return { showAdsgram, showMonetag, showTeleads, loadingAd };
}
