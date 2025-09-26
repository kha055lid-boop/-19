'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/donations')
      .then(res => res.json())
      .then(data => {
        setDonations(data);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <Image src="/assets/logo.png" alt="شعار جمعية نماء الأهلية" width={100} height={50} className="mx-auto mb-4" />
        <p className="text-gray-600">جاري التحميل...</p>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary-900">سجل التبرعات</h1>
        <Image src="/assets/logo.png" alt="شعار جمعية نماء الأهلية" width={60} height={30} />
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-primary-50">
              <th className="border border-gray-300 p-2 text-right">نوع التبرع</th>
              <th className="border border-gray-300 p-2 text-right">المبلغ</th>
              <th className="border border-gray-300 p-2 text-right">تاريخ التبرع</th>
              <th className="border border-gray-300 p-2 text-right">الأيام المتبقية</th>
              <th className="border border-gray-300 p-2 text-right">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation: any) => (
              <tr key={donation.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2">{donation.type}</td>
                <td className="border border-gray-300 p-2">{donation.amount} ريال</td>
                <td className="border border-gray-300 p-2">{new Date(donation.donatedAt).toLocaleDateString('ar-SA')}</td>
                <td className="border border-gray-300 p-2">{donation.daysRemaining}</td>
                <td className="border border-gray-300 p-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    donation.status === 'ساري' ? 'bg-green-100 text-green-800' :
                    donation.status === 'قريب الانتهاء' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {donation.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
