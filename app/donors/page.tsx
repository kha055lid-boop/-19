'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Donors() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/donors')
      .then(res => res.json())
      .then(data => {
        setDonors(data);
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
        <h1 className="text-2xl font-bold text-primary-900">إدارة المتبرعين</h1>
        <Image src="/assets/logo.png" alt="شعار جمعية نماء الأهلية" width={60} height={30} />
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-primary-50">
              <th className="border border-gray-300 p-2 text-right">الاسم</th>
              <th className="border border-gray-300 p-2 text-right">رقم الجوال</th>
              <th className="border border-gray-300 p-2 text-right">المدينة</th>
              <th className="border border-gray-300 p-2 text-right">الوسوم</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor: any) => (
              <tr key={donor.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2">{donor.name}</td>
                <td className="border border-gray-300 p-2">{donor.phone}</td>
                <td className="border border-gray-300 p-2">{donor.city}</td>
                <td className="border border-gray-300 p-2">{donor.tags.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
