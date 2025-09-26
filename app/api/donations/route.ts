import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const donorId = searchParams.get('donorId');

    const donations = await prisma.donation.findMany({
      where: donorId ? { donorId } : {},
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(donations);
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في جلب التبرعات' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { donorId, type, amount, donatedAt, endAt, notes } = await request.json();

    // حساب الحالة والأيام المتبقية
    const today = new Date();
    const daysRemaining = endAt ? Math.max(0, Math.ceil((new Date(endAt).getTime() - today.getTime()) / (1000 * 60 * 60 * 24))) : null;
    let status = 'ساري';
    if (daysRemaining === 0) status = 'منتهي';
    else if (daysRemaining !== null && daysRemaining <= 7) status = 'قريب الانتهاء';

    const donation = await prisma.donation.create({
      data: {
        donorId,
        type,
        amount,
        donatedAt: new Date(donatedAt),
        endAt: endAt ? new Date(endAt) : null,
        status,
        notes,
      },
    });

    // تحديث lastDonationAt للمتبرع
    await prisma.donor.update({
      where: { id: donorId },
      data: { lastDonationAt: new Date(donatedAt) },
    });

    return NextResponse.json(donation, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في إنشاء التبرع' }, { status: 500 });
  }
}
