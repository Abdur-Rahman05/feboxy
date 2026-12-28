import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const AD_RATES: Record<string, number> = {
  ADSGRAM: 15.0,
  MONETAG: 10.0,
  TELEADS: 12.0,
};

export async function POST(req: NextRequest) {
  try {
    const { userId, network } = await req.json();
    if (!userId || !AD_RATES[network]) {
      return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 });
    }

    // Cooldown check (15 seconds)
    const fifteenSecsAgo = new Date(Date.now() - 15 * 1000);
    const recentView = await prisma.adView.findFirst({
      where: { userId, createdAt: { gte: fifteenSecsAgo } },
    });

    if (recentView) {
      return NextResponse.json({ error: 'Please wait 15s before watching another ad.' }, { status: 429 });
    }

    const reward = AD_RATES[network];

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
          description: `Watched ${network} rewarded advertisement`,
        },
      });
    });

    return NextResponse.json({ success: true, reward });
  } catch (err) {
    console.error('Ad verify error:', err);
    return NextResponse.json({ error: 'Reward verification failed' }, { status: 500 });
  }
}
