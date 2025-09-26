# جمعية نماء الأهلية - تطبيق إدارة التبرعات

تطبيق ويب شامل لإدارة التبرعات والمتبرعين في جمعية نماء الأهلية، مبني باستخدام Next.js 14 مع دعم كامل للغة العربية وRTL.

## الميزات الرئيسية

- **إدارة المتبرعين**: إضافة، تعديل، حذف، واستيراد/تصدير بيانات المتبرعين
- **سجل التبرعات**: تتبع التبرعات مع حسابات تلقائية للأيام المتبقية والحالة
- **الرسائل الجماعية**: إرسال رسائل WhatsApp وSMS مع قوالب وقوائم مخصصة
- **لوحة التقارير**: تقارير PDF احترافية وبطاقات A5 جاهزة للطباعة
- **الأمان والامتثال**: دعم PDPL السعودي، تسجيل دخول آمن، وسجلات تدقيق
- **التصميم الاحترافي**: شعار الجمعية في جميع الصفحات مع ثيم بنفسجي/أبيض

## التقنيات المستخدمة

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL مع Prisma ORM
- **Queue**: Redis مع BullMQ
- **Authentication**: NextAuth.js مع OTP
- **Testing**: Jest و Playwright
- **Deployment**: Vercel مع GitHub Actions

## التثبيت والتشغيل

### المتطلبات

- Node.js 18+
- PostgreSQL
- Redis
- حسابات WhatsApp Business API وSMS provider

### خطوات التثبيت

1. استنساخ المشروع:
```bash
git clone https://github.com/yourusername/namaa-association-app.git
cd namaa-association-app
```

2. تثبيت التبعيات:
```bash
npm install
```

3. إعداد قاعدة البيانات:
```bash
npx prisma generate
npx prisma migrate dev
```

4. إعداد المتغيرات البيئية:
انسخ `.env.example` إلى `.env.local` واملأ القيم الحقيقية.

5. تشغيل التطبيق:
```bash
npm run dev
```

## النشر

### النشر التلقائي على Vercel

1. ادفع الكود إلى GitHub
2. اربط المشروع بـ Vercel
3. أضف المتغيرات البيئية في Vercel Dashboard
4. كل push إلى main branch سيتم نشره تلقائياً

### النشر اليدوي

```bash
npm run build
npm start
```

## البيئات

- **Development**: `npm run dev`
- **Production**: `npm run build && npm start`

## الاختبارات

```bash
npm run test          # Unit tests
npm run test:e2e      # E2E tests
```

## المساهمة

1. Fork المشروع
2. إنشاء branch جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى الـ branch (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT.

## الدعم

للدعم، يرجى التواصل مع فريق التطوير.

---

*جمعية نماء الأهلية - بناء مستقبل أفضل*
