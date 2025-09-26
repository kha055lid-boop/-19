import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Image from 'next/image';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'جمعية نماء الأهلية',
  description: 'تطبيق إدارة التبرعات والمتبرعين',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.className} bg-white text-gray-900`}>
        <header className="flex items-center justify-between p-4 bg-primary-50 border-b border-primary-200">
          <div className="flex items-center space-x-4 space-x-reverse">
            <Image
              src="/assets/logo.png"
              alt="شعار جمعية نماء الأهلية"
              width={80}
              height={40}
              className="h-10 w-auto"
            />
            <h1 className="text-xl font-bold text-primary-900">جمعية نماء الأهلية</h1>
          </div>
          <nav className="hidden md:flex space-x-6 space-x-reverse">
            <a href="/donors" className="text-primary-700 hover:text-primary-900">المتبرعون</a>
            <a href="/donations" className="text-primary-700 hover:text-primary-900">التبرعات</a>
            <a href="/messages" className="text-primary-700 hover:text-primary-900">الرسائل</a>
            <a href="/reports" className="text-primary-700 hover:text-primary-900">التقارير</a>
          </nav>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-primary-900 text-white p-4 text-center">
          <p>&copy; 2023 جمعية نماء الأهلية. جميع الحقوق محفوظة.</p>
        </footer>
      </body>
    </html>
  );
}
