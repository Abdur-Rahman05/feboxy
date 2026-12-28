'use client';
import { useState } from 'react';

export function useAds(userId: string, onRewardSuccess: () => void) {
  const [loadingAd, setLoadingAd] = useState<string | null>(null);

  const showAdsgram = async () => {
    const blockId = process.env.NEXT_PUBLIC_ADSGRAM_BLOCK_ID || 'YOUR_BLOCK_ID';
    if (typeof window !== 'undefined' && (window as any).Adsgram) {
      try {
        setLoadingAd('ADSGRAM');
        const AdController = (window as any).Adsgram.init({ blockId, debug: false });
        const result = await AdController.show();
        if (result.done) await claimReward('ADSGRAM');
      } catch (e) {
        console.error(e);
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
      const directUrl = process.env.NEXT_PUBLIC_MONETAG_DIRECT_URL || 'https://example.com';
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
          zoneId: process.env.NEXT_PUBLIC_TELEADS_ZONE_ID || '',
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
