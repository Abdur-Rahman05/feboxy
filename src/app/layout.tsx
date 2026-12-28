import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Feboxy - Earn Rewards',
  description: 'Premium Telegram Rewards Web Application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Telegram WebApp Core SDK */}
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />

        {/* --- [১] ADSGRAM SDK --- */}
        <Script
          src="https://sad.adsgram.ai/js/sad.min.js"
          strategy="afterInteractive"
        />

        {/* --- [২] MONETAG SDK (আপনার Monetag Zone Script এখানে দিবেন) --- */}
        <Script
          src="//thubanoa.com/1?z=YOUR_MONETAG_ZONE_ID"
          strategy="lazyOnload"
        />

        {/* --- [৩] TELEADS SDK --- */}
        <Script
          src="https://teleads.io/sdk/teleads-sdk.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="bg-[#0B0E17] text-white min-h-screen antialiased selection:bg-purple-600">
        {children}
      </body>
    </html>
  );
}