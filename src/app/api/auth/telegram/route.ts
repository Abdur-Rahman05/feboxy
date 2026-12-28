import { NextRequest, NextResponse } from 'next/server';
import { verifyTelegramInitData } from '@/lib/telegram-auth';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { initData, startParam } = await req.json();
    const botToken = process.env.TELEGRAM_BOT_TOKEN || '';

    const { isValid, user } = verifyTelegramInitData(initData, botToken);
    if (!isValid || !user) {
      return NextResponse.json({ error: 'Unauthorized request' }, { status: 401 });
    }

    const telegramId = BigInt(user.id);
    let dbUser = await prisma.user.findUnique({
      where: { telegramId },
      include: { wallet: true },
    });

    if (!dbUser) {
      let referrerId: string | null = null;
      if (startParam) {
        const referrer = await prisma.user.findUnique({ where: { referralCode: startParam } });
        if (referrer) referrerId = referrer.id;
      }

      const generatedCode = 'FX-' + crypto.randomBytes(3).toString('hex').toUpperCase();

      dbUser = await prisma.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            telegramId,
            username: user.username,
            firstName: user.first_name,
            lastName: user.last_name,
            referralCode: generatedCode,
            referredById: referrerId,
            wallet: { create: { balance: 0, pendingBalance: 0, withdrawnTotal: 0 } },
          },
          include: { wallet: true },
        });

        if (referrerId) {
          const refWallet = await tx.wallet.findUnique({ where: { userId: referrerId } });
          if (refWallet) {
            await tx.wallet.update({
              where: { id: refWallet.id },
              data: { balance: { increment: 50.0 } },
            });
            await tx.rewardTransaction.create({
              data: {
                walletId: refWallet.id,
                type: 'REFERRAL_BONUS',
                amount: 50.0,
                referenceId: newUser.id,
                description: `Invited user ${newUser.firstName || 'Friend'}`,
              },
            });
          }
        }
        return newUser;
      });
    }

    return NextResponse.json({
      success: true,
      user: {
        id: dbUser.id,
        telegramId: dbUser.telegramId?.toString(),
        firstName: dbUser.firstName,
        referralCode: dbUser.referralCode,
        balance: dbUser.wallet?.balance || 0,
      },
    });
  } catch (error) {
    console.error('Telegram auth error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
