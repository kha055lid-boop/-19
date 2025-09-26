  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary-900">لوحة التقارير</h1>
        <Image src="/assets/logo.png" alt="شعار جمعية نماء الأهلية" width={60} height={30} />
      </div>
      <button onClick={generateReport} className="btn-primary mb-6 py-2 px-4 rounded">
        توليد التقرير
      </button>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg border border-primary-200 text-center">
          <h2 className="text-lg font-semibold text-primary-800 mb-2">إجمالي المتبرعين</h2>
          <p className="text-3xl font-bold text-primary-900">{reportData.totalDonors}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border border-primary-200 text-center">
          <h2 className="text-lg font-semibold text-primary-800 mb-2">إجمالي التبرعات</h2>
          <p className="text-3xl font-bold text-primary-900">{reportData.totalDonations.toLocaleString()} ريال</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border border-primary-200 text-center">
          <h2 className="text-lg font-semibold text-primary-800 mb-2">متوسط التبرع</h2>
          <p className="text-3xl font-bold text-primary-900">{reportData.averageDonation} ريال</p>
        </div>
      </div>
    </div>
  );
