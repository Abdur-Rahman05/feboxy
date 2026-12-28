import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// ১. Adsgram Server-to-Server (GET Request) হ্যান্ডলার
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const tgUserId = searchParams.get('userId') || searchParams.get('userid');

    if (!tgUserId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }

    const reward = 10.0; // Adsgram Reward Points

    // টেলিগ্রাম আইডি দিয়ে ইউজার এবং তার ওয়ালেট খুঁজে বের করা
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { id: tgUserId },
          { telegramId: !isNaN(Number(tgUserId)) ? BigInt(tgUserId) : undefined }
        ]
      },
      include: { wallet: true }
    });

    if (user && user.wallet) {
      await prisma.$transaction(async (tx) => {
        await tx.wallet.update({
          where: { id: user.wallet!.id },
          data: { balance: { increment: reward } },
        });

        await tx.rewardTransaction.create({
          data: {
            walletId: user.wallet!.id,
            type: 'AD_REWARD_ADSGRAM',
            amount: reward,
            description: 'Adsgram Rewarded Video (Verified)',
          },
        });
      });
    }

    return NextResponse.json({ ok: true, reward });
  } catch (err) {
    console.error('Adsgram Webhook error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// ২. অ্যাপের ভেতর থেকে আসা ক্লায়েন্ট-সাইড (POST Request) হ্যান্ডলার
export async function POST(req: NextRequest) {
  try {
    const { userId, network } = await req.json();
    const AD_RATES: Record<string, number> = { ADSGRAM: 10.0, MONETAG: 10.0, TELEADS: 10.0 };
    const reward = AD_RATES[network] || 10.0;

    // Cooldown check (15 seconds)
    const fifteenSecsAgo = new Date(Date.now() - 15 * 1000);
    const recentView = await prisma.adView.findFirst({
      where: { userId, createdAt: { gte: fifteenSecsAgo } },
    });

    if (recentView) {
      return NextResponse.json({ error: 'Cooldown active. Wait 15s.' }, { status: 429 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.adView.create({
        data: {
          userId,
          network,
          rewardEarned: reward,
          ipAddress: req.headers.get('x-forwarded-for') || '127.0.0.1',
        },
      });

      const wallet = await tx.wallet.update({
        where: { userId },
        data: { balance: { increment: reward } },
      });

      await tx.rewardTransaction.create({
        data: {
          walletId: wallet.id,
          type: `AD_REWARD_${network}` as any,
          amount: reward,
          description: `Watched ${network} rewarded ad`,
        },
      });
    });

    return NextResponse.json({ success: true, reward });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to credit' }, { status: 500 });
  }
}
