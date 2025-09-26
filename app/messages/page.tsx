'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Messages() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/templates')
      .then(res => res.json())
      .then(data => {
        setTemplates(data);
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
        <h1 className="text-2xl font-bold text-primary-900">قوالب الرسائل</h1>
        <Image src="/assets/logo.png" alt="شعار جمعية نماء الأهلية" width={60} height={30} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map((template: any) => (
          <div key={template.id} className="bg-white p-6 rounded-lg shadow-lg border border-primary-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-primary-800">{template.title}</h2>
              <span className={`px-2 py-1 rounded text-sm ${
                template.channel === 'whatsapp' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {template.channel === 'whatsapp' ? 'واتساب' : 'رسائل نصية'}
              </span>
            </div>
            <p className="text-gray-700 mb-4">{template.body}</p>
            <div className="text-sm text-gray-500">
              <p>المتغيرات: {template.variables.join(', ')}</p>
              <p>تاريخ الإنشاء: {new Date(template.createdAt).toLocaleDateString('ar-SA')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
