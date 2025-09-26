import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || '';
    const tag = searchParams.get('tag') || '';

    const donors = await prisma.donor.findMany({
      where: {
        AND: [
          {
            OR: [
              { name: { contains: query } },
              { phone: { contains: query } },
            ],
          },
          tag ? { tags: { has: tag } } : {},
        ],
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(donors);
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في جلب المتبرعين' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, phone, email, city, tags, consent } = await request.json();

    // التحقق من رقم الجوال
    if (!phone.startsWith('05') || phone.length !== 10) {
      return NextResponse.json({ error: 'رقم الجوال غير صحيح' }, { status: 400 });
    }

    const donor = await prisma.donor.create({
      data: {
        name,
        phone,
        email,
        city,
        tags,
        consent,
      },
    });

    return NextResponse.json(donor, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في إنشاء المتبرع' }, { status: 500 });
  }
}
