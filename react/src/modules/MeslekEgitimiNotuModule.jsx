import React, { useState } from 'react';
import { Printer, ChevronLeft, ChevronRight } from 'lucide-react';
import MeslekEgitimiNotuForm from './MeslekEgitimiNotuForm';

const MeslekEgitimiNotuModule = ({
  students = [],
  businessCompanies = [],
  coordinators = [],
  userInfo,
  theme,
  fontSize,
  showToast,
  onBack,
  schoolInfo,
  dallar = [],
  alanAdi,
}) => {
  const [selectedCompanyIndex, setSelectedCompanyIndex] = useState(0);
  const [selectedDonem, setSelectedDonem] = useState('1');
  const [printMode, setPrintMode] = useState('single');

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-700',
          buttonDisabled: 'bg-gray-300 text-gray-500 cursor-not-allowed',
          tableHead: 'bg-gray-100',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          buttonDisabled: 'bg-gray-700 text-gray-500 cursor-not-allowed',
          tableHead: 'bg-gray-700',
        };

  const userFullName = userInfo ? `${userInfo.name} ${userInfo.surname}` : '';
  const userCoordinator = coordinators.find((c) => c.ad === userFullName);

  const userCompanies = businessCompanies
    .filter((company) => {
      const hasCoordinator = company.koordinatorId === userCoordinator?.id;
      const hasStudents = students.some((s) => s.isletmeId === company.id);
      return hasCoordinator && hasStudents;
    })
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

  const selectedCompany = userCompanies[selectedCompanyIndex] || null;
  const companyStudents = selectedCompany
    ? students.filter((s) => s.isletmeId === selectedCompany.id)
    : [];

  const getDalAdi = (dalId) => {
    const dal = dallar.find((d) => d.id === dalId);
    return dal ? dal.ad : '-';
  };

  // Yazdırma — print alanı her zaman DOM'da gizli duruyor, sadece window.print() tetikleniyor
  const handleSinglePrint = () => {
    if (!selectedCompany) {
      showToast('⚠️ Lütfen işletme seçin!');
      return;
    }
    setPrintMode('single');
    setTimeout(() => window.print(), 50);
  };

  const handleAllPrint = () => {
    if (userCompanies.length === 0) {
      showToast('⚠️ Yazdırılacak işletme bulunamadı!');
      return;
    }
    setPrintMode('all');
    setTimeout(() => window.print(), 50);
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* ── YAZDIRMA STİLLERİ ── */}
      <style>{`
        @media screen {
          .men-print-area { position: fixed; left: -9999px; top: 0; visibility: hidden; }
        }
        @media print {
          body * { visibility: hidden; }
          .men-print-area { visibility: visible !important; position: absolute; left: 0; top: 0; width: 100%; }
          .men-print-area * { visibility: visible !important; }
          @page { size: A4 landscape; margin: 0.5cm; }
        }
      `}</style>

      {/* ── YAZDIRMA ALANI — her zaman DOM'da, gizli ── */}
      <div className="men-print-area">
        {printMode === 'single' && selectedCompany ? (
          <MeslekEgitimiNotuForm
            company={selectedCompany}
            students={companyStudents}
            donem={selectedDonem}
            schoolInfo={schoolInfo}
            dallar={dallar}
            theme="light"
          />
        ) : (
          userCompanies.map((company, index) => (
            <div
              key={company.id}
              style={{
                pageBreakAfter:
                  index < userCompanies.length - 1 ? 'always' : 'auto',
              }}
            >
              <MeslekEgitimiNotuForm
                company={company}
                students={students.filter((s) => s.isletmeId === company.id)}
                donem={selectedDonem}
                schoolInfo={schoolInfo}
                dallar={dallar}
                theme="light"
              />
            </div>
          ))
        )}
      </div>

      {/* BAŞLIK */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className={`flex items-center gap-2 px-4 py-2 rounded ${t.buttonSecondary}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          Geri
        </button>
        <h1
          className={`font-bold ${t.text} flex-1 text-center`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          📝 İşletmede Meslek Eğitimi Notu
        </h1>
        <div style={{ width: '80px' }} />
      </div>

      {/* SEÇİM KARTI */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-6`}>
        <div className="flex flex-col gap-4">
          {/* SATIR 1: Dönem + Tüm İşletmeleri Yazdır */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                Dönem
              </label>
              <div className="flex gap-2">
                {['1', '2'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDonem(d)}
                    className={`flex-1 px-4 py-2 rounded border ${
                      selectedDonem === d
                        ? 'bg-blue-600 text-white border-blue-600'
                        : `${t.buttonSecondary} ${t.border}`
                    }`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {d}. Dönem
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleAllPrint}
                disabled={userCompanies.length === 0}
                className={`w-full px-4 py-2 rounded flex items-center justify-center gap-2 ${
                  userCompanies.length > 0
                    ? t.buttonSecondary
                    : t.buttonDisabled
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Printer size={18} />
                Tüm İşletmeleri Yazdır ({userCompanies.length})
              </button>
            </div>
          </div>

          {/* SATIR 2: İşletme + Bu Belgeyi Yazdır */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                İşletme ({userCompanies.length} işletme)
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setSelectedCompanyIndex((i) => Math.max(0, i - 1))
                  }
                  disabled={selectedCompanyIndex === 0}
                  className={`px-3 py-2 rounded border ${
                    selectedCompanyIndex === 0
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronLeft size={18} />
                </button>
                <select
                  value={selectedCompanyIndex}
                  onChange={(e) =>
                    setSelectedCompanyIndex(Number(e.target.value))
                  }
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  {userCompanies.map((company, i) => (
                    <option key={company.id} value={i}>
                      {company.ad}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() =>
                    setSelectedCompanyIndex((i) =>
                      Math.min(userCompanies.length - 1, i + 1)
                    )
                  }
                  disabled={selectedCompanyIndex === userCompanies.length - 1}
                  className={`px-3 py-2 rounded border ${
                    selectedCompanyIndex === userCompanies.length - 1
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleSinglePrint}
                disabled={!selectedCompany}
                className={`w-full px-4 py-2 rounded flex items-center justify-center gap-2 ${
                  selectedCompany ? t.button : t.buttonDisabled
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Printer size={18} />
                Bu Belgeyi Yazdır
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ÖĞRENCİ LİSTESİ BİLGİ KARTI */}
      {selectedCompany && (
        <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
          <h2
            className={`font-semibold ${t.text} mb-1`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            {selectedCompany.ad}
          </h2>
          <p
            className={`${t.textSecondary} mb-4`}
            style={{ fontSize: `${fontSize - 1}px` }}
          >
            {selectedDonem}. Dönem — {companyStudents.length} öğrenci
          </p>
          <div className="overflow-x-auto">
            <table
              className="w-full border-collapse"
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              <thead>
                <tr className={t.tableHead}>
                  {['No', 'Adı Soyadı', 'Sınıf', 'Alan / Dal'].map((h) => (
                    <th
                      key={h}
                      className={`border ${t.border} px-3 py-2 text-left ${t.textSecondary}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {companyStudents.map((student, i) => (
                  <tr key={student.id}>
                    <td
                      className={`border ${t.border} px-3 py-2 ${t.textSecondary} text-center`}
                    >
                      {i + 1}
                    </td>
                    <td className={`border ${t.border} px-3 py-2 ${t.text}`}>
                      {student.ad} {student.soyad}
                    </td>
                    <td
                      className={`border ${t.border} px-3 py-2 ${t.textSecondary} text-center`}
                    >
                      {student.sinif}
                    </td>
                    <td
                      className={`border ${t.border} px-3 py-2 ${t.textSecondary}`}
                    >
                      {getDalAdi(student.dalId)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p
            className={`mt-3 ${t.textSecondary}`}
            style={{ fontSize: `${fontSize - 2}px` }}
          >
            ℹ️ Notlar form yazdırıldıktan sonra işletme yetkilisi tarafından
            elle doldurulacaktır.
          </p>
        </div>
      )}

      {userCompanies.length === 0 && (
        <div
          className={`${t.card} rounded-lg border ${t.border} p-12 text-center`}
        >
          <div className="text-5xl mb-4">📋</div>
          <p className={t.textSecondary} style={{ fontSize: `${fontSize}px` }}>
            Sorumlu olduğunuz aktif işletme bulunamadı.
          </p>
        </div>
      )}
    </div>
  );
};

export default MeslekEgitimiNotuModule;
