import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export async function POST(req: NextRequest) {
  try {
    const { userId, amount, method, accountDetails } = await req.json();
    const withdrawAmount = new Prisma.Decimal(amount);
    const MINIMUM_WITHDRAWAL = new Prisma.Decimal(500.0);

    if (withdrawAmount.lt(MINIMUM_WITHDRAWAL)) {
      return NextResponse.json(
        { error: `Minimum withdrawal is ${MINIMUM_WITHDRAWAL} points.` },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { userId } });
      if (!wallet || wallet.balance.lt(withdrawAmount)) {
        throw new Error('INSUFFICIENT_FUNDS');
      }

      await tx.wallet.update({
        where: { id: wallet.id },
        data: {
          balance: { decrement: withdrawAmount },
          pendingBalance: { increment: withdrawAmount },
        },
      });

      const reqRecord = await tx.withdrawalRequest.create({
        data: {
          userId,
          amount: withdrawAmount,
          method,
          accountDetails,
          status: 'PENDING',
        },
      });

      await tx.rewardTransaction.create({
        data: {
          walletId: wallet.id,
          type: 'WITHDRAWAL_LOCK',
          amount: withdrawAmount.negated(),
          referenceId: reqRecord.id,
          description: `Withdrawal request #${reqRecord.id.substring(0, 8)} to ${method}`,
        },
      });

      return reqRecord;
    });

    return NextResponse.json({ success: true, request: result });
  } catch (error: any) {
    if (error.message === 'INSUFFICIENT_FUNDS') {
      return NextResponse.json({ error: 'Insufficient points in balance' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to submit withdrawal' }, { status: 500 });
  }
}
