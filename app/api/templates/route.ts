import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const templates = await prisma.messageTemplate.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(templates);
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في جلب القوالب' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { channel, title, body, variables } = await request.json();

    const template = await prisma.messageTemplate.create({
      data: {
        channel,
        title,
        body,
        variables,
      },
    });

    return NextResponse.json(template, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في إنشاء القالب' }, { status: 500 });
  }
}
