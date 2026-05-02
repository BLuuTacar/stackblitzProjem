import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Settings,
  Printer,
  FileDown,
} from 'lucide-react';

const AylikDevamsizlikModule = ({
  students,
  businessCompanies,
  coordinators,
  dallar,
  userInfo,
  theme,
  fontSize,
  activeTab,
  showToast,
  onBack,
  schoolInfo,
  workCalendar,
}) => {
  // workCalendar yoksa schoolInfo'yu kullan (fallback)
  const calendar = workCalendar || schoolInfo || {};

  // Tema renkleri
  const t = {
    bg: theme === 'dark' ? 'bg-gray-900' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    textSecondary: theme === 'dark' ? 'text-gray-400' : 'text-gray-600',
    border: theme === 'dark' ? 'border-gray-700' : 'border-gray-300',
    card: theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50',
    input:
      theme === 'dark'
        ? 'bg-gray-700 text-white border-gray-600'
        : 'bg-white text-gray-900 border-gray-300',
    hover: theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100',
    button:
      theme === 'dark'
        ? 'bg-blue-600 hover:bg-blue-700 text-white'
        : 'bg-blue-500 hover:bg-blue-600 text-white',
    buttonSecondary:
      theme === 'dark'
        ? 'bg-gray-700 hover:bg-gray-600 text-white'
        : 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  };

  // Kullanıcının koordinatör bilgisini bul
  const userFullName = userInfo ? `${userInfo.name} ${userInfo.surname}` : '';
  const userCoordinator = coordinators.find((c) => c.ad === userFullName);

  // Kullanıcıya atanmış işletmeleri bul
  const userCompanies = businessCompanies
    .filter((company) => {
      const hasCoordinator = company.koordinatorId === userCoordinator?.id;
      const hasStudents = students.some((s) => s.isletmeId === company.id);
      return hasCoordinator && hasStudents;
    })
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

  // State'ler
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}`;
  });

  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Toplu yazdırma verisi (tüm işletmeler tek PDF'te)
  const [bulkPrintData, setBulkPrintData] = useState([]);

  // Dal bazlı okul günleri ayarları
  const [schoolDaySettings, setSchoolDaySettings] = useState(() => {
    const saved = localStorage.getItem('devamsizlikSchoolDays');
    return saved ? JSON.parse(saved) : {};
  });

  // Devamsızlık verileri
  const [attendanceData, setAttendanceData] = useState(() => {
    const saved = localStorage.getItem(
      `devamsizlik_${selectedMonth}_${selectedCompany?.id}`
    );
    return saved ? JSON.parse(saved) : {};
  });

  // localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem(
      'devamsizlikSchoolDays',
      JSON.stringify(schoolDaySettings)
    );
  }, [schoolDaySettings]);

  useEffect(() => {
    if (selectedCompany) {
      localStorage.setItem(
        `devamsizlik_${selectedMonth}_${selectedCompany.id}`,
        JSON.stringify(attendanceData)
      );
    }
  }, [attendanceData, selectedMonth, selectedCompany]);

  // İşletmeye giden öğrenciler
  const companyStudents =
    selectedCompany && students
      ? students.filter((s) => s.isletmeId === selectedCompany.id)
      : [];

  // Seçilen aydaki gün sayısı
  const getDaysInMonth = () => {
    if (!selectedMonth) return 31;
    const [year, month] = selectedMonth.split('-').map(Number);
    return new Date(year, month, 0).getDate();
  };

  // Türkiye resmi tatilleri
  const getTurkishHolidays = () => {
    const [year] = selectedMonth.split('-').map(Number);

    // Sabit resmi tatiller
    const staticHolidays = {
      '01-01': 'Yılbaşı',
      '04-23': '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı',
      '05-01': '1 Mayıs Emek ve Dayanışma Günü',
      '05-19': '19 Mayıs Gençlik ve Spor Bayramı',
      '07-15': '15 Temmuz Demokrasi ve Milli Birlik Günü',
      '08-30': '30 Ağustos Zafer Bayramı',
      '10-28': '28 Ekim Cumhuriyet Bayramı Arefe',
      '10-29': '29 Ekim Cumhuriyet Bayramı',
    };

    // Değişken tatiller
    const variableHolidays = {};

    // Ramazan Bayramı
    if (calendar?.ramazanBayramiArefesi && calendar?.ramazanBayramiBitis) {
      const ramazanArefe = new Date(calendar.ramazanBayramiArefesi);
      const ramazanBitis = new Date(calendar.ramazanBayramiBitis);
      const ramazanYear = ramazanArefe.getFullYear();

      if (ramazanYear === year) {
        let currentDate = new Date(ramazanArefe);
        while (currentDate <= ramazanBitis) {
          const dateStr = `${String(currentDate.getMonth() + 1).padStart(
            2,
            '0'
          )}-${String(currentDate.getDate()).padStart(2, '0')}`;
          variableHolidays[dateStr] = 'Ramazan Bayramı';
          currentDate.setDate(currentDate.getDate() + 1);
        }
      }
    }

    // Kurban Bayramı
    if (calendar?.kurbanBayramiArefesi && calendar?.kurbanBayramiBitis) {
      const kurbanArefe = new Date(calendar.kurbanBayramiArefesi);
      const kurbanBitis = new Date(calendar.kurbanBayramiBitis);
      const kurbanYear = kurbanArefe.getFullYear();

      if (kurbanYear === year) {
        let currentDate = new Date(kurbanArefe);
        while (currentDate <= kurbanBitis) {
          const dateStr = `${String(currentDate.getMonth() + 1).padStart(
            2,
            '0'
          )}-${String(currentDate.getDate()).padStart(2, '0')}`;
          variableHolidays[dateStr] = 'Kurban Bayramı';
          currentDate.setDate(currentDate.getDate() + 1);
        }
      }
    }

    return {
      ...staticHolidays,
      ...variableHolidays,
    };
  };

  // Tatil kontrolü
  const isHoliday = (day) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    const dayOfWeek = date.getDay();

    // Hafta sonu
    if (dayOfWeek === 0 || dayOfWeek === 6) return true;

    // Resmi tatil
    const holidays = getTurkishHolidays();
    const dateStr = `${String(month).padStart(2, '0')}-${String(day).padStart(
      2,
      '0'
    )}`;

    if (holidays[dateStr]) return true;

    return false;
  };

  // Okul günü kontrolü
  const isSchoolDay = (student, day) => {
    if (isHoliday(day)) return false;
    if (!student.dalId || !schoolDaySettings[student.dalId]) return false;

    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    if (!calendar) {
      const dayOfWeek = date.getDay();
      const dayNames = [
        'Pazar',
        'Pazartesi',
        'Salı',
        'Çarşamba',
        'Perşembe',
        'Cuma',
        'Cumartesi',
      ];
      const dayName = dayNames[dayOfWeek];
      const sinif = student.sinif || '9';
      const dalSettings = schoolDaySettings[student.dalId][sinif] || [];
      return dalSettings.includes(dayName);
    }

    // Yaz tatili
    if (calendar?.yazTatiliBaslangic) {
      const yazBaslangic = new Date(calendar.yazTatiliBaslangic);
      yazBaslangic.setHours(0, 0, 0, 0);
      const agustosSonu = new Date(year, 7, 31);
      agustosSonu.setHours(0, 0, 0, 0);
      if (date >= yazBaslangic && date <= agustosSonu) {
        return false;
      }
    }

    // Okul başlangıcı
    if (month === 9 && calendar?.donem1Baslangic) {
      const okulBaslangic = new Date(calendar.donem1Baslangic);
      okulBaslangic.setHours(0, 0, 0, 0);
      if (date < okulBaslangic) {
        return false;
      }
    }

    // Yarıyıl tatili
    if (calendar?.yariyilTatilBaslangic && calendar?.yariyilTatilBitis) {
      const yariyilBaslangic = new Date(calendar.yariyilTatilBaslangic);
      yariyilBaslangic.setHours(0, 0, 0, 0);
      const yariyilBitis = new Date(calendar.yariyilTatilBitis);
      yariyilBitis.setHours(0, 0, 0, 0);
      if (date >= yariyilBaslangic && date <= yariyilBitis) {
        return false;
      }
    }

    // Ara tatil 1
    if (calendar?.araTatil1Kullan === true) {
      if (calendar?.araTatil1Baslangic && calendar?.araTatil1Bitis) {
        const ara1Baslangic = new Date(calendar.araTatil1Baslangic);
        ara1Baslangic.setHours(0, 0, 0, 0);
        const ara1Bitis = new Date(calendar.araTatil1Bitis);
        ara1Bitis.setHours(0, 0, 0, 0);
        if (date >= ara1Baslangic && date <= ara1Bitis) {
          return false;
        }
      }
    }

    // Ara tatil 2
    if (calendar?.araTatil2Kullan === true) {
      if (calendar?.araTatil2Baslangic && calendar?.araTatil2Bitis) {
        const ara2Baslangic = new Date(calendar.araTatil2Baslangic);
        ara2Baslangic.setHours(0, 0, 0, 0);
        const ara2Bitis = new Date(calendar.araTatil2Bitis);
        ara2Bitis.setHours(0, 0, 0, 0);
        if (date >= ara2Baslangic && date <= ara2Bitis) {
          return false;
        }
      }
    }

    // Gün kontrolü
    const dayOfWeek = date.getDay();
    const dayNames = [
      'Pazar',
      'Pazartesi',
      'Salı',
      'Çarşamba',
      'Perşembe',
      'Cuma',
      'Cumartesi',
    ];
    const dayName = dayNames[dayOfWeek];
    const sinif = student.sinif || '9';
    const dalSettings = schoolDaySettings[student.dalId][sinif] || [];
    return dalSettings.includes(dayName);
  };

  // Hücre değerini güncelle
  const updateCell = (studentId, day, value) => {
    setAttendanceData((prev) => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [day]: value,
      },
    }));
  };

  const handleSinglePrint = () => {
    if (!selectedCompany) {
      showToast('❌ Lütfen önce bir işletme seçin');
      return;
    }

    setBulkPrintData([]);
    showToast('📄 Yazdırılıyor...');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleBulkPrint = async () => {
    if (userCompanies.length === 0) {
      showToast('❌ Yazdırılacak belge yok');
      return;
    }

    showToast(`📄 ${userCompanies.length} işletme yazdırılıyor...`);

    const printData = userCompanies.map((company) => {
      const companyStudents = students.filter(
        (s) => s.isletmeId === company.id
      );
      return { company, students: companyStudents };
    });

    setBulkPrintData(printData);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        setBulkPrintData([]);
        showToast('✅ Yazdırma tamamlandı');
      }, 1000);
    }, 500);
  };

  // Ay değiştirme
  const changeMonth = (direction) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const newDate = new Date(year, month - 1 + direction, 1);
    const newMonth = `${newDate.getFullYear()}-${String(
      newDate.getMonth() + 1
    ).padStart(2, '0')}`;
    setSelectedMonth(newMonth);
  };

  // İşletme değiştirme
  const [selectedCompanyIndex, setSelectedCompanyIndex] = useState(0);

  const changeCompany = (direction) => {
    const newIndex = selectedCompanyIndex + direction;
    if (newIndex >= 0 && newIndex < userCompanies.length) {
      setSelectedCompanyIndex(newIndex);
      setSelectedCompany(userCompanies[newIndex]);
    }
  };

  // İlk işletmeyi seç
  useEffect(() => {
    if (userCompanies.length > 0 && !selectedCompany) {
      setSelectedCompany(userCompanies[0]);
      setSelectedCompanyIndex(0);
    }
  }, [userCompanies]);

  // Ay adını al
  const getMonthName = () => {
    if (!selectedMonth) return '';
    const [year, month] = selectedMonth.split('-').map(Number);
    return new Date(year, month - 1, 1).toLocaleDateString('tr-TR', {
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* GLOBAL PRINT CSS */}
      <style>
        {`
          /* NORMAL MOD - THIN BORDER */
          .attendance-table-container table,
          .attendance-table-container th,
          .attendance-table-container td {
            border-width: 0.5px !important;
          }
          
          @media print {
            @page { 
              size: A4 landscape; 
              margin: 0.5cm; 
            }
            body * { 
              visibility: hidden; 
            }
            .print-area, .print-area * { 
              visibility: visible; 
            }
            .print-area { 
              position: absolute; 
              left: 0; 
              top: 0; 
              width: 100%;
            }
            /* TABLO YAZDIRMADA SİYAH */
            .print-area table,
            .print-area th,
            .print-area td {
              border-color: black !important;
              color: black !important;
              border-width: 0.5px !important;
            }
            .print-area table *,
            .print-area th *,
            .print-area td * {
              color: black !important;
            }
            .print-area * {
              border-color: black !important;
            }
            .no-print { 
              display: none !important; 
            }
            .bulk-company-form {
              page-break-after: always;
              page-break-inside: avoid;
            }
            .bulk-company-form:last-child {
              page-break-after: auto;
            }
          }
        `}
      </style>

      {/* ÜST BAR */}
      <div className="flex items-center justify-between mb-6 no-print">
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
          📋 Aylık Devamsızlık Formu
        </h1>
        <button
          onClick={() => setShowSettingsModal(true)}
          className={`px-4 py-2 rounded ${t.button} flex items-center gap-2`}
          style={{ fontSize: `${fontSize}px` }}
        >
          <Settings size={20} />
          Ayarlar
        </button>
      </div>

      {/* NAVİGASYON VE BUTONLAR - KOORDİNATÖRLÜK STİLİ */}
      <div
        className={`${t.card} rounded-lg border ${t.border} p-6 mb-6 no-print`}
      >
        <div className="space-y-3">
          {/* SATIR 1: AY SEÇİMİ + TÜM BELGELERİ YAZDIR */}
          <div className="grid grid-cols-12 gap-4">
            {/* SOL: AY SEÇİMİ */}
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                Ay
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => changeMonth(-1)}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {/* -6 aydan +6 aya kadar (toplam 13 ay) */}
                  {Array.from({ length: 13 }, (_, i) => {
                    const date = new Date();
                    date.setMonth(date.getMonth() - 6 + i);
                    const value = `${date.getFullYear()}-${String(
                      date.getMonth() + 1
                    ).padStart(2, '0')}`;
                    const label = date.toLocaleDateString('tr-TR', {
                      month: 'long',
                      year: 'numeric',
                    });
                    return (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    );
                  })}
                </select>
                <button
                  onClick={() => changeMonth(1)}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* SAĞ: TÜM BELGELERİ YAZDIR */}
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
                disabled={userCompanies.length === 0}
                onClick={handleBulkPrint}
              >
                <Printer size={20} />
                Bu Ayın Tüm Belgelerini Yazdır ({userCompanies.length} işletme)
              </button>
            </div>
          </div>

          {/* SATIR 2: İŞLETME SEÇİMİ + BU BELGEYİ YAZDIR */}
          <div className="grid grid-cols-12 gap-4">
            {/* SOL: İŞLETME SEÇİMİ */}
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                İşletme
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => changeCompany(-1)}
                  disabled={selectedCompanyIndex === 0}
                  className={`px-3 py-2 rounded border ${
                    selectedCompanyIndex === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedCompanyIndex}
                  onChange={(e) => {
                    const newIndex = Number(e.target.value);
                    setSelectedCompanyIndex(newIndex);
                    setSelectedCompany(userCompanies[newIndex]);
                  }}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                  disabled={userCompanies.length === 0}
                >
                  {userCompanies.map((company, index) => (
                    <option key={company.id} value={index}>
                      {company.ad}
                    </option>
                  ))}
                  {userCompanies.length === 0 && (
                    <option value="">İşletme Yok</option>
                  )}
                </select>
                <button
                  onClick={() => changeCompany(1)}
                  disabled={selectedCompanyIndex >= userCompanies.length - 1}
                  className={`px-3 py-2 rounded border ${
                    selectedCompanyIndex >= userCompanies.length - 1
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* SAĞ: BU BELGEYİ YAZDIR */}
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${
                  !selectedCompany
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : t.button
                }`}
                style={{ fontSize: `${fontSize}px` }}
                disabled={!selectedCompany}
                onClick={handleSinglePrint}
              >
                <Printer size={20} />
                Bu Belgeyi Yazdır
              </button>
            </div>
          </div>

          {/* BİLGİ SATIRI */}
          <div
            className={`mt-2 text-center ${t.textSecondary}`}
            style={{ fontSize: `${fontSize - 2}px` }}
          >
            {selectedCompany && `${companyStudents.length} öğrenci`} •{' '}
            {getDaysInMonth()} gün • {getMonthName()}
          </div>
        </div>
      </div>

      {/* ANA İÇERİK */}
      <div
        className={`${
          theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'
        } p-6 rounded-lg print:p-0 print:bg-white`}
      >
        {/* TEK BELGE FORMU */}
        {selectedCompany && bulkPrintData.length === 0 ? (
          <div
            className={`${
              theme === 'dark'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-black'
            } p-8 rounded-lg shadow-lg print:shadow-none print:bg-white print:text-black print:p-0 print-area`}
          >
            {/* BAŞLIK */}
            <h1
              className="text-center font-bold mb-2"
              style={{ fontSize: '14px' }}
            >
              {schoolInfo?.okulAdi || 'OKUL ADI'}
            </h1>
            <h2
              className="text-center font-bold mb-4"
              style={{ fontSize: '11px' }}
            >
              ÖĞRENCİLERİNİN İŞLETMELERDE MESLEKİ EĞİTİMİ AYLIK
              DEVAM-DEVAMSIZLIK BİLDİRİM ÇİZELGESİ
            </h2>

            {/* İşletme Bilgileri */}
            <div
              className={`grid grid-cols-5 gap-2 mb-4 text-xs border-t border-b ${
                theme === 'dark' ? 'border-white' : 'border-black'
              } py-2`}
            >
              <div>
                <strong className="text-xs">İŞLETME ADI:</strong>
                <br />
                <span className="font-bold" style={{ fontSize: '16px' }}>
                  {selectedCompany.ad}
                </span>
              </div>
              <div>
                <strong>İŞLETME TEL.:</strong>
                <br />
                {selectedCompany.telefon || ''}
              </div>
              <div>
                <strong>İŞLETME E-POSTA:</strong>
                <br />
                {selectedCompany.eposta || ''}
              </div>
              <div>
                <strong>Ait Olduğu Ay:</strong>
                <br />
                {new Date(selectedMonth + '-01').toLocaleDateString('tr-TR', {
                  month: 'long',
                  year: 'numeric',
                })}
              </div>
              <div>
                <strong>Belgenin Düzenlendiği Tarih:</strong>
                <br />
                ......../......../..........
              </div>
            </div>

            {/* Devamsızlık Tablosu */}
            <AttendanceTable
              students={companyStudents}
              dallar={dallar}
              selectedMonth={selectedMonth}
              attendanceData={attendanceData}
              updateCell={updateCell}
              isHoliday={isHoliday}
              isSchoolDay={isSchoolDay}
              getDaysInMonth={getDaysInMonth}
              theme={theme}
            />

            {/* Alt Bilgiler */}
            <div
              className={`mt-1 grid grid-cols-3 gap-4 text-xs ${
                theme === 'dark' ? 'border-white' : 'border-black'
              } pt-0`}
            >
              <div
                className={`border ${
                  theme === 'dark' ? 'border-white' : 'border-black'
                } p-4 text-center`}
              >
                <p className="font-bold mb-20">İŞLETME YETKİLİSİ</p>
                <div className="mt-8"></div>
                <p className="mt-8">Kaşe - İmza</p>
              </div>

              <div
                className={`border ${
                  theme === 'dark' ? 'border-white' : 'border-black'
                } p-4 text-center`}
              >
                <p className="font-bold mb-6">İNCELENDİ</p>
                <div className="mt-8"></div>
                <p className="mb-1">......../......../...........</p>
                <p className="font-semibold">
                  {schoolInfo?.koordinatorMudurYardimcisi ||
                    '...................................'}
                </p>
                <p className="text-xs mt-1">Koordinatör Müdür Yardımcısı</p>
              </div>

              <div
                className={`border ${
                  theme === 'dark' ? 'border-white' : 'border-black'
                } p-3`}
              >
                <p className="font-bold mb-1">Devamın Göstereceği Semboller</p>
                <p className="mb-2">X: İşletmede&nbsp;&nbsp;O: Okulda</p>
                <p className="font-bold mb-1">
                  Devamsızlığın Göstereceği Semboller
                </p>
                <p>İ: İzinli&nbsp;&nbsp;D: Özürsüz Devamsız</p>
                <p>H: Hasta&nbsp;&nbsp;S: Sabah&nbsp;&nbsp;R: Raporlu</p>
                <p>Ö: Öğle&nbsp;&nbsp;T: Resmi Tatil</p>
              </div>
            </div>

            {/* Açıklama */}
            <div
              className={`mt-1 text-xs ${
                theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
              } p-3 rounded`}
            >
              <p>
                • Bu çizelge, işletme tarafından tutlacak, öğrencinin işletmede
                bulunması gereken günlere ait devamsızlık durumları ilgili
                sütunda, yanda gösterilen uygun sembolle belirlenecektir.
              </p>
              <p className="mt-1">
                • (İ), (H), (R) sembolleri ile gösterilen devamsızlıklar toplamı
                özürlü devamsızlık sütununa yazılacaktır.
              </p>
            </div>
          </div>
        ) : bulkPrintData.length === 0 ? (
          <div
            className={`${t.card} border ${t.border} rounded-lg p-12 text-center`}
          >
            <p
              className={t.textSecondary}
              style={{ fontSize: `${fontSize + 2}px` }}
            >
              📋 Lütfen yukarıdan bir işletme ve ay seçiniz
            </p>
          </div>
        ) : null}

        {/* TOPLU YAZDIRMA */}
        {bulkPrintData.length > 0 && (
          <div className="print-area print:bg-white print:text-black">
            {bulkPrintData.map((item, index) => (
              <div key={index} className="bulk-company-form p-8 mb-4 print:p-0">
                <h1
                  className="text-center font-bold mb-2"
                  style={{ fontSize: '14px', color: 'black' }}
                >
                  {schoolInfo?.okulAdi || 'OKUL ADI'}
                </h1>
                <h2
                  className="text-center font-bold mb-4"
                  style={{ fontSize: '11px', color: 'black' }}
                >
                  ÖĞRENCİLERİNİN İŞLETMELERDE MESLEKİ EĞİTİMİ AYLIK
                  DEVAM-DEVAMSIZLIK BİLDİRİM ÇİZELGESİ
                </h2>

                <div className="grid grid-cols-5 gap-2 mb-4 text-xs border-t border-b border-black py-2">
                  <div>
                    <strong className="text-xs">İŞLETME ADI:</strong>
                    <br />
                    <span
                      className="font-bold"
                      style={{ fontSize: '16px', color: 'black' }}
                    >
                      {item.company.ad}
                    </span>
                  </div>
                  <div>
                    <strong>İŞLETME TEL.:</strong>
                    <br />
                    <span style={{ color: 'black' }}>
                      {item.company.telefon || ''}
                    </span>
                  </div>
                  <div>
                    <strong>İŞLETME E-POSTA:</strong>
                    <br />
                    <span style={{ color: 'black' }}>
                      {item.company.eposta || ''}
                    </span>
                  </div>
                  <div>
                    <strong>Ait Olduğu Ay:</strong>
                    <br />
                    <span style={{ color: 'black' }}>
                      {new Date(selectedMonth + '-01').toLocaleDateString(
                        'tr-TR',
                        { month: 'long', year: 'numeric' }
                      )}
                    </span>
                  </div>
                  <div>
                    <strong>Belgenin Düzenlendiği Tarih:</strong>
                    <br />
                    <span style={{ color: 'black' }}>
                      ......../......../..........
                    </span>
                  </div>
                </div>

                <AttendanceTable
                  students={item.students}
                  dallar={dallar}
                  selectedMonth={selectedMonth}
                  attendanceData={attendanceData}
                  updateCell={updateCell}
                  isHoliday={isHoliday}
                  isSchoolDay={isSchoolDay}
                  getDaysInMonth={getDaysInMonth}
                  theme={theme}
                />

                <div className="mt-1 grid grid-cols-3 gap-4 text-xs border-black pt-0">
                  <div
                    className={`border ${
                      theme === 'dark' ? 'border-white' : 'border-black'
                    } p-4 text-center`}
                  >
                    <p className="font-bold mb-6" style={{ color: 'black' }}>
                      İŞLETME YETKİLİSİ
                    </p>
                    <div className="mt-18"></div>
                    <p className="mt-8" style={{ color: 'black' }}>
                      Kaşe - İmza
                    </p>
                  </div>

                  <div
                    className={`border ${
                      theme === 'dark' ? 'border-white' : 'border-black'
                    } p-4 text-center`}
                  >
                    <p className="font-bold mb-6" style={{ color: 'black' }}>
                      İNCELENDİ
                    </p>
                    <div className="mt-8"></div>
                    <p className="mb-1" style={{ color: 'black' }}>
                      ......../......../...........
                    </p>
                    <p className="font-semibold" style={{ color: 'black' }}>
                      {schoolInfo?.koordinatorMudurYardimcisi ||
                        '...................................'}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'black' }}>
                      Koordinatör Müdür Yardımcısı
                    </p>
                  </div>

                  <div
                    className={`border ${
                      theme === 'dark' ? 'border-white' : 'border-black'
                    } p-3`}
                  >
                    <p className="font-bold mb-1" style={{ color: 'black' }}>
                      Devamın Göstereceği Semboller
                    </p>
                    <p className="mb-2" style={{ color: 'black' }}>
                      X: İşletmede&nbsp;&nbsp;O: Okulda
                    </p>
                    <p className="font-bold mb-1" style={{ color: 'black' }}>
                      Devamsızlığın Göstereceği Semboller
                    </p>
                    <p style={{ color: 'black' }}>
                      İ: İzinli&nbsp;&nbsp;D: Özürsüz Devamsız
                    </p>
                    <p style={{ color: 'black' }}>
                      H: Hasta&nbsp;&nbsp;S: Sabah&nbsp;&nbsp;R: Raporlu
                    </p>
                    <p style={{ color: 'black' }}>
                      Ö: Öğle&nbsp;&nbsp;T: Resmi Tatil
                    </p>
                  </div>
                </div>

                <div
                  className="mt-0 text-xs bg-white p-3 rounded"
                  style={{ color: 'black' }}
                >
                  <p>
                    • Bu çizelge, işletme tarafından tutlacak, öğrencinin
                    işletmede bulunması gereken günlere ait devamsızlık
                    durumları ilgili sütunda, yanda gösterilen uygun sembolle
                    belirlenecektir.
                  </p>
                  <p className="mt-1">
                    • (İ), (H), (R) sembolleri ile gösterilen devamsızlıklar
                    toplamı özürlü devamsızlık sütununa yazılacaktır.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AYARLAR MODAL */}
      {showSettingsModal && (
        <SettingsModal
          onClose={() => setShowSettingsModal(false)}
          students={students}
          dallar={dallar}
          schoolDaySettings={schoolDaySettings}
          setSchoolDaySettings={setSchoolDaySettings}
          theme={theme}
          fontSize={fontSize}
          t={t}
          showToast={showToast}
        />
      )}
    </div>
  );
};

// DEVAMSIZLIK TABLOSU - AYNEN KALACAK
const AttendanceTable = ({
  students = [],
  dallar = [],
  selectedMonth,
  attendanceData,
  updateCell,
  isHoliday,
  isSchoolDay,
  getDaysInMonth,
  theme,
}) => {
  const daysInMonth = getDaysInMonth();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const borderColor = theme === 'dark' ? 'border-white' : 'border-black';
  const textColor = theme === 'dark' ? 'text-white' : 'text-black';
  const bgColor = theme === 'dark' ? 'bg-gray-800' : 'bg-white';

  const rowHeight = 10;
  const fontSize = 12;
  const sOFontSize = 8;
  const cellPadding = 'p-0';

  const displayStudents = Array.from(
    { length: 15 },
    (_, i) =>
      students[i] || {
        id: `empty-${i}`,
        ad: '',
        soyad: '',
        numara: '',
        dalId: '',
        isEmpty: true,
      }
  );

  const getDalAdi = (dalId) => {
    const dal = dallar.find((d) => d.id === dalId);
    return dal?.ad || '';
  };

  const getCellValue = (student, day) => {
    if (student.isEmpty) {
      if (isHoliday(day)) return 'T';
      return '';
    }
    if (isHoliday(day)) return 'T';
    if (isSchoolDay(student, day)) return 'O';
    return attendanceData[student.id]?.[day] || '';
  };

  const calculateAbsences = (student) => {
    if (student.isEmpty) return { excused: 0, unexcused: 0 };

    const excused = ['İ', 'H', 'R'];
    let excusedCount = 0;
    let unexcusedCount = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const value = getCellValue(student, day);
      if (excused.includes(value)) {
        excusedCount++;
      } else if (value === 'D') {
        unexcusedCount++;
      }
    }

    return { excused: excusedCount, unexcused: unexcusedCount };
  };

  return (
    <div className="overflow-x-auto attendance-table-container">
      <table
        className={`w-full border-collapse border ${borderColor} ${textColor} ${bgColor}`}
        style={{ fontSize: '11px' }}
      >
        <thead>
          <tr>
            <th
              className={`border ${borderColor} p-1 text-center`}
              colSpan="3"
              style={{ fontSize: '10px' }}
            >
              ÖĞRENCİNİN
            </th>
            <th
              className={`border ${borderColor} p-1 text-center`}
              colSpan="1"
              rowSpan="2"
              style={{ fontSize: '10px', width: '30px' }}
            >
              GÜNLER
            </th>
            {days.map((day) => {
              const [year, month] = selectedMonth.split('-').map(Number);
              const date = new Date(year, month - 1, day);
              const dayNames = [
                'Pazar',
                'Pazartesi',
                'Salı',
                'Çarşamba',
                'Perşembe',
                'Cuma',
                'Cumartesi',
              ];
              const dayName = dayNames[date.getDay()];

              return (
                <th
                  key={day}
                  className={`border ${borderColor} p-0`}
                  rowSpan="2"
                  style={{
                    minWidth: '18px',
                    fontSize: `${sOFontSize}px`,
                    writingMode: 'vertical-lr',
                    transform: 'rotate(180deg)',
                    whiteSpace: 'nowrap',
                    textAlign: 'left',
                    verticalAlign: 'middle',
                  }}
                >
                  {day} {dayName}
                </th>
              );
            })}
            <th
              className={`border ${borderColor} p-1 text-center`}
              colSpan="2"
              style={{ fontSize: '10px' }}
            >
              TOPLAM DEVAMSIZLIĞI
            </th>
          </tr>

          <tr>
            <th
              className={`border ${borderColor} p-1`}
              style={{ width: '150px', fontSize: '9px' }}
            >
              ADI SOYADI
            </th>
            <th
              className={`border ${borderColor} p-1`}
              style={{ width: '60px', fontSize: '9px' }}
            >
              NUMARASI
            </th>
            <th
              className={`border ${borderColor} p-1`}
              style={{ width: '120px', fontSize: '9px' }}
            >
              ALAN / DAL
            </th>
            <th
              className={`border ${borderColor} p-0 text-center`}
              style={{ width: '40px', fontSize: '9px' }}
            >
              ÖZÜRLÜ
            </th>
            <th
              className={`border ${borderColor} p-0 text-center`}
              style={{ width: '40px', fontSize: '9px' }}
            >
              ÖZÜRSÜZ
            </th>
          </tr>
        </thead>

        <tbody>
          {displayStudents.map((student) => {
            const absences = calculateAbsences(student);

            return (
              <React.Fragment key={student.id}>
                <tr>
                  <td
                    className={`border ${borderColor} ${cellPadding}`}
                    rowSpan="2"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.ad} {student.soyad}
                  </td>
                  <td
                    className={`border ${borderColor} ${cellPadding} text-center`}
                    rowSpan="2"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.numara}
                  </td>
                  <td
                    className={`border ${borderColor} ${cellPadding}`}
                    rowSpan="2"
                    style={{
                      fontSize: `${fontSize - 2}px`,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '120px',
                      lineHeight: '1.2',
                    }}
                  >
                    {(() => {
                      const dalAdi = getDalAdi(student.dalId);
                      return dalAdi.length > 18
                        ? dalAdi.substring(0, 18) + '...'
                        : dalAdi;
                    })()}
                  </td>

                  <td
                    className={`border ${borderColor} p-0 text-center`}
                    style={{
                      fontSize: `${sOFontSize}px`,
                      height: `${rowHeight}px`,
                      width: '30px',
                      lineHeight: '1',
                      padding: '0',
                    }}
                  >
                    S
                  </td>
                  {days.map((day) => {
                    const cellValue = getCellValue(student, day);
                    const isTatil = cellValue === 'T';
                    const isOkul = cellValue === 'O';
                    const isSpecial = isTatil || isOkul;

                    if (isSpecial) {
                      return (
                        <td
                          key={`${day}-merged`}
                          className={`border ${borderColor} p-0`}
                          rowSpan="2"
                        >
                          <div
                            className={
                              theme === 'dark' ? 'text-white' : 'text-black'
                            }
                            style={{
                              fontSize: '7px',
                              width: '18px',
                              height: `${rowHeight * 2}px`,
                              fontWeight: 'bold',
                              writingMode: 'vertical-lr',
                              transform: 'rotate(180deg)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              textAlign: 'center',
                            }}
                          >
                            {isTatil ? 'TATİL' : 'OKUL'}
                          </div>
                        </td>
                      );
                    }

                    return (
                      <td
                        key={`${day}-s`}
                        className={`border ${borderColor} p-0`}
                      >
                        <input
                          type="text"
                          value={cellValue}
                          onChange={(e) => {
                            updateCell(
                              student.id,
                              day,
                              e.target.value.toUpperCase().substring(0, 1)
                            );
                          }}
                          className="w-full h-full text-center border-none outline-none p-0 m-0"
                          style={{
                            fontSize: '7px',
                            height: `${rowHeight}px`,
                            lineHeight: '1',
                            display: 'block',
                            backgroundColor:
                              theme === 'dark' ? '#1f2937' : 'white',
                            color: theme === 'dark' ? 'white' : 'black',
                          }}
                        />
                      </td>
                    );
                  })}

                  <td className={`border ${borderColor} p-0`} rowSpan="2">
                    <input
                      type="text"
                      className={`w-full text-center ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-white'
                          : 'bg-white text-black'
                      }`}
                      style={{
                        fontSize: '9px',
                        height: `${rowHeight * 2}px`,
                        border: 'none',
                        outline: 'none',
                      }}
                      readOnly
                      value={absences.excused || ''}
                    />
                  </td>

                  <td className={`border ${borderColor} p-0`} rowSpan="2">
                    <input
                      type="text"
                      className={`w-full text-center ${
                        theme === 'dark'
                          ? 'bg-gray-800 text-white'
                          : 'bg-white text-black'
                      }`}
                      style={{
                        fontSize: '9px',
                        height: `${rowHeight * 2}px`,
                        border: 'none',
                        outline: 'none',
                      }}
                      readOnly
                      value={absences.unexcused || ''}
                    />
                  </td>
                </tr>

                <tr>
                  <td
                    className={`border ${borderColor} p-0 text-center`}
                    style={{
                      fontSize: `${sOFontSize}px`,
                      height: `${rowHeight}px`,
                      width: '30px',
                      lineHeight: '1',
                      padding: '0',
                    }}
                  >
                    Ö
                  </td>
                  {days.map((day) => {
                    const cellValue = getCellValue(student, day);
                    const isSpecial = cellValue === 'T' || cellValue === 'O';

                    if (isSpecial) {
                      return null;
                    }

                    return (
                      <td
                        key={`${day}-o`}
                        className={`border ${borderColor} p-0`}
                      >
                        <input
                          type="text"
                          className="w-full h-full text-center border-none outline-none p-0 m-0"
                          style={{
                            fontSize: '7px',
                            height: `${rowHeight}px`,
                            lineHeight: '1',
                            display: 'block',
                            backgroundColor:
                              theme === 'dark' ? '#1f2937' : 'white',
                            color: theme === 'dark' ? 'white' : 'black',
                          }}
                        />
                      </td>
                    );
                  })}
                </tr>
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// SETTINGS MODAL - AYNEN KALACAK (çok uzun olduğu için eski halini kullan)
const SettingsModal = ({
  onClose,
  students = [],
  dallar = [],
  schoolDaySettings,
  setSchoolDaySettings,
  theme,
  fontSize,
  t,
  showToast,
}) => {
  const [tempSchoolDaySettings, setTempSchoolDaySettings] = useState({
    ...schoolDaySettings,
  });
  const [expandedDal, setExpandedDal] = useState(null);

  const getDalAdi = (dalId) => {
    const dal = dallar.find((d) => d.id === dalId);
    return dal?.ad || '';
  };

  const studentsWithDalAdi = students.map((s) => ({
    ...s,
    dalAdi: getDalAdi(s.dalId),
  }));

  const uniqueDalIds = [
    ...new Set(studentsWithDalAdi.map((s) => s.dalId).filter(Boolean)),
  ];
  const uniqueDals = uniqueDalIds
    .map((dalId) => ({
      id: dalId,
      ad: getDalAdi(dalId),
    }))
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

  const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
  const grades = ['9', '10', '11', '12'];

  const toggleDay = (dalId, grade, day) => {
    setTempSchoolDaySettings((prev) => {
      const dalSettings = prev[dalId] || {};
      const gradeSettings = dalSettings[grade] || [];

      const newGradeSettings = gradeSettings.includes(day)
        ? gradeSettings.filter((d) => d !== day)
        : [...gradeSettings, day];

      return {
        ...prev,
        [dalId]: {
          ...dalSettings,
          [grade]: newGradeSettings,
        },
      };
    });
  };

  const isDaySelected = (dalId, grade, day) => {
    return tempSchoolDaySettings[dalId]?.[grade]?.includes(day) || false;
  };

  const isDalExpanded = (dalId) => expandedDal === dalId;
  const toggleDal = (dalId) => {
    setExpandedDal(isDalExpanded(dalId) ? null : dalId);
  };

  const handleSave = () => {
    setSchoolDaySettings(tempSchoolDaySettings);
    showToast('✅ Okul günleri ayarları kaydedildi!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`${t.card} rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden`}
      >
        <div
          className={`${t.card} border-b ${t.border} p-6 flex items-center justify-between sticky top-0 z-10`}
        >
          <h3
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 4}px` }}
          >
            ⚙️ Okul Günleri Ayarları
          </h3>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              İptal
            </button>
            <button
              onClick={handleSave}
              className={`px-4 py-2 rounded ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Kaydet
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto">
          <p
            className={`${t.textSecondary} mb-6`}
            style={{ fontSize: `${fontSize - 1}px` }}
          >
            Her dal için sınıf seviyelerine göre okul günlerini belirleyin.
            Devamsızlık formunda bu günler otomatik olarak "O" (Okulda) olarak
            işaretlenecektir.
          </p>

          <div className="space-y-3">
            {uniqueDals.length === 0 ? (
              <div
                className={`${t.card} border ${t.border} rounded-lg p-8 text-center`}
              >
                <p
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Henüz öğrenci kaydı bulunmamaktadır.
                </p>
              </div>
            ) : (
              uniqueDals.map((dal) => {
                const isExpanded = isDalExpanded(dal.id);

                return (
                  <div
                    key={dal.id}
                    className={`${t.card} border ${t.border} rounded-lg overflow-hidden transition-all`}
                  >
                    <button
                      onClick={() => toggleDal(dal.id)}
                      className={`w-full p-4 flex items-center justify-between ${t.hover} transition-colors`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <span
                          className={`font-semibold ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          📚 {dal.ad}
                        </span>

                        <div className="flex gap-2 ml-auto mr-4">
                          {grades.map((grade) => {
                            const hasStudentsInGrade = studentsWithDalAdi.some(
                              (s) => s.dalId === dal.id && s.sinif === grade
                            );
                            const hasSchoolDays =
                              tempSchoolDaySettings[dal.id]?.[grade]?.length >
                              0;

                            if (!hasStudentsInGrade) return null;

                            return (
                              <span
                                key={grade}
                                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  hasSchoolDays
                                    ? 'bg-green-600 text-white'
                                    : theme === 'dark'
                                    ? 'bg-gray-700 text-gray-300'
                                    : 'bg-gray-200 text-gray-700'
                                }`}
                              >
                                {grade}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <ChevronDown
                        size={20}
                        className={`${t.text} transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className={`border-t ${t.border} p-4 space-y-4`}>
                        {grades.map((grade) => {
                          const hasStudents = studentsWithDalAdi.some(
                            (s) => s.dalId === dal.id && s.sinif === grade
                          );

                          if (!hasStudents) return null;

                          return (
                            <div
                              key={grade}
                              className={`${t.card} rounded-lg p-3`}
                            >
                              <h4
                                className={`font-semibold ${t.text} mb-3`}
                                style={{ fontSize: `${fontSize - 1}px` }}
                              >
                                {grade}. Sınıf
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {days.map((day) => (
                                  <button
                                    key={day}
                                    onClick={() =>
                                      toggleDay(dal.id, grade, day)
                                    }
                                    className={`px-4 py-2 rounded transition-colors ${
                                      isDaySelected(dal.id, grade, day)
                                        ? 'bg-blue-600 text-white'
                                        : t.buttonSecondary
                                    }`}
                                    style={{ fontSize: `${fontSize - 2}px` }}
                                  >
                                    {day}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AylikDevamsizlikModule;
