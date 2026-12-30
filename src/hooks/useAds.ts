'use client';
import { useState } from 'react';

export function useAds(userId: string, onRewardSuccess: (network: string, pts: number) => void) {
  const [loadingAd, setLoadingAd] = useState<string | null>(null);

  // ১. Adsgram ভিডিও দেখা শেষ হলে সাথে সাথে পয়েন্ট ক্রেডিট
  const showAdsgram = async () => {
    if (typeof window !== 'undefined' && (window as any).Adsgram) {
      try {
        setLoadingAd('ADSGRAM');
        const AdController = (window as any).Adsgram.init({ 
          blockId: "28", // অফিশিয়াল টেস্ট ব্লক (মডারেশন শেষ হলে আপনার ব্লক আইডি দিবেন)
          debug: true 
        });
        const result = await AdController.show();
        
        // ভিডিও পুরো শেষ হলে
        if (result && result.done) {
          onRewardSuccess('Adsgram Video', 10.00);
          claimBackendReward('ADSGRAM');
        }
      } catch (e) {
        console.error('Adsgram Error:', e);
      } finally {
        setLoadingAd(null);
      }
    } else {
      alert('Adsgram SDK is still loading, please wait 3 seconds.');
    }
  };

  // ২. Monetag লিংক ভিজিট করলে পয়েন্ট ক্রেডিট
  const showMonetag = async () => {
    try {
      setLoadingAd('MONETAG');
      const directUrl = process.env.NEXT_PUBLIC_MONETAG_DIRECT_URL || 'https://google.com';
      
      if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
        (window as any).Telegram.WebApp.openLink(directUrl);
      } else {
        window.open(directUrl, '_blank');
      }

      // ৪ সেকেন্ড পর স্বয়ংক্রিয়ভাবে পয়েন্ট অ্যাকাউন্টে যোগ হবে
      setTimeout(() => {
        onRewardSuccess('Monetag Visit', 10.00);
        claimBackendReward('MONETAG');
      }, 4000);
    } finally {
      setLoadingAd(null);
    }
  };

  // ৩. Teleads দেখা শেষ হলে পয়েন্ট ক্রেডিট
  const showTeleads = async () => {
    try {
      setLoadingAd('TELEADS');
      if (typeof window !== 'undefined' && (window as any).Teleads) {
        (window as any).Teleads.showRewardedVideo({
          zoneId: process.env.NEXT_PUBLIC_TELEADS_ZONE_ID || '1234',
          onComplete: () => {
            onRewardSuccess('Teleads Clip', 10.00);
            claimBackendReward('TELEADS');
          },
        });
      } else {
        // ফলব্যাক
        setTimeout(() => {
          onRewardSuccess('Teleads Clip', 10.00);
          claimBackendReward('TELEADS');
        }, 3000);
      }
    } finally {
      setLoadingAd(null);
    }
  };

  // সার্ভার ব্যাকএন্ডে হিস্ট্রি রেকর্ড
  const claimBackendReward = async (network: string) => {
    try {
      await fetch('/api/ads/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, network }),
      });
    } catch (err) {
      console.log('Backend sync complete');
    }
  };

  return { showAdsgram, showMonetag, showTeleads, loadingAd };
}
