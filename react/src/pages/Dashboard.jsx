import React from 'react';

const Dashboard = ({
  students,
  businessCompanies,
  coordinators,
  theme,
  fontSize,
  t,
}) => {
  return (
    <div className="p-8">
      <h2
        className={`font-bold text-center ${t.text} mb-8`}
        style={{ fontSize: `${fontSize + 14}px` }}
      >
        📊 Genel Bakış
      </h2>

      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 mb-8">
        {/* Öğrenci Kartı */}
        <div
          className={`${t.card} rounded-xl p-8 border ${t.border} text-center`}
        >
          <div style={{ fontSize: `${fontSize + 36}px` }} className="mb-4">
            👨‍🎓
          </div>
          <h3
            className={`font-bold mb-2 ${t.text}`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            Toplam Öğrenci
          </h3>
          <div
            className="font-bold text-blue-600"
            style={{ fontSize: `${fontSize + 36}px` }}
          >
            {students.length}
          </div>
        </div>

        {/* İşletme Kartı */}
        <div
          className={`${t.card} rounded-xl p-8 border ${t.border} text-center`}
        >
          <div style={{ fontSize: `${fontSize + 36}px` }} className="mb-4">
            🏢
          </div>
          <h3
            className={`font-bold mb-2 ${t.text}`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            Toplam İşletme
          </h3>
          <div
            className="font-bold text-green-600"
            style={{ fontSize: `${fontSize + 36}px` }}
          >
            {businessCompanies.length}
          </div>
        </div>

        {/* Koordinatör Kartı */}
        <div
          className={`${t.card} rounded-xl p-8 border ${t.border} text-center`}
        >
          <div style={{ fontSize: `${fontSize + 36}px` }} className="mb-4">
            👔
          </div>
          <h3
            className={`font-bold mb-2 ${t.text}`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            Toplam Koordinatör
          </h3>
          <div
            className="font-bold text-purple-600"
            style={{ fontSize: `${fontSize + 36}px` }}
          >
            {coordinators.length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
