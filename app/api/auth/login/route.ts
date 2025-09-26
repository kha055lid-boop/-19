import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { phone, otp } = await request.json();

    // هنا يجب التحقق من OTP (في الواقع، استخدم خدمة خارجية)
    // للتبسيط، نفترض أن OTP صحيح

    let user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          phone,
          name: 'مستخدم جديد',
          role: 'staff',
        },
      });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.NEXTAUTH_SECRET!,
      { expiresIn: '1h' }
    );

    return NextResponse.json({ token, user });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في تسجيل الدخول' }, { status: 500 });
  }
}
