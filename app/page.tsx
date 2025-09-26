import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-primary-50 to-white p-8">
      <div className="text-center mb-12">
        <Image
          src="/assets/logo.png"
          alt="شعار جمعية نماء الأهلية"
          width={200}
          height={100}
          className="mx-auto mb-6"
        />
        <h1 className="text-4xl font-bold text-primary-900 mb-4">
          مرحباً بك في تطبيق جمعية نماء الأهلية
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          نظام شامل لإدارة التبرعات والمتبرعين بكفاءة وأمان
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        <a
          href="/donors"
          className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary-200 text-center"
        >
          <h2 className="text-xl font-semibold text-primary-800 mb-2">إدارة المتبرعين</h2>
          <p className="text-gray-600">إضافة وتتبع المتبرعين بسهولة</p>
        </a>
        <a
          href="/donations"
          className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary-200 text-center"
        >
          <h2 className="text-xl font-semibold text-primary-800 mb-2">سجل التبرعات</h2>
          <p className="text-gray-600">متابعة التبرعات والحسابات التلقائية</p>
        </a>
        <a
          href="/messages"
          className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary-200 text-center"
        >
          <h2 className="text-xl font-semibold text-primary-800 mb-2">الرسائل الجماعية</h2>
          <p className="text-gray-600">إرسال رسائل WhatsApp وSMS</p>
        </a>
        <a
          href="/reports"
          className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary-200 text-center"
        >
          <h2 className="text-xl font-semibold text-primary-800 mb-2">التقارير</h2>
          <p className="text-gray-600">تقارير مفصلة وطباعة احترافية</p>
        </a>
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-500">
          بناء مستقبل أفضل مع جمعية نماء الأهلية
        </p>
      </div>
    </div>
  );
}
