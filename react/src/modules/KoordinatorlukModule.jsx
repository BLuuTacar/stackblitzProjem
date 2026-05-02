import React, { useState, useEffect, useRef } from 'react';
import {
  Settings,
  Printer,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// FORM COMPONENT'LERİNİ İMPORT ET
import {
  PreviewFormTable,
  PreviewFormTable2,
  PreviewFormTable3,
  PreviewFormTable4,
} from './FormAyarlariModule';
import {
  FormTable,
  FormTable2,
  FormTable3,
  FormTable4,
} from './FormComponents';

const KoordinatorlukModule = ({
  students,
  businessCompanies,
  coordinators,
  userInfo,
  theme,
  fontSize,
  showToast,
  onBack,
  schoolInfo,
  companyDays,
  setCompanyDays,
  onNavigate,
  dallar,
  alanAdi,
}) => {
  // STATE TANIMLAMALARI
  const [formType, setFormType] = useState('');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showPrintArea, setShowPrintArea] = useState(false);
  const [bulkPrintMode, setBulkPrintMode] = useState(false);
  const [bulkPrintData, setBulkPrintData] = useState([]);
  const printAreaRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('koordinatorlukFormType');
    setFormType(saved || '');
  }, []);

  // SEÇİMLER
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState('');

  // TEMA AYARLARI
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
          formBorder: 'black',
          formText: 'black',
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
          formBorder: 'white',
          formText: 'white',
        };

  // KULLANICI VERİLERİ
  const userFullName = userInfo ? `${userInfo.name} ${userInfo.surname}` : '';
  const userCoordinator = coordinators.find((c) => c.ad === userFullName);

  const userCompanies = businessCompanies
    .filter((company) => {
      const hasCoordinator = company.koordinatorId === userCoordinator?.id;
      const hasStudents = students.some((s) => s.isletmeId === company.id);
      return hasCoordinator && hasStudents;
    })
    .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

  // İLK İŞLETMEYİ OTOMATİK SEÇ
  useEffect(() => {
    if (userCompanies.length > 0 && !selectedCompanyId) {
      setSelectedCompanyId(userCompanies[0].id);
    }
  }, [userCompanies.length, selectedCompanyId]);

  // FORMLARIN YÜKLENMESINI BEKLE
  const waitForFormsToLoad = () => {
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        const printArea = printAreaRef.current;
        if (!printArea) {
          clearInterval(checkInterval);
          resolve();
          return;
        }

        const hasForms =
          printArea.querySelector('table') !== null ||
          printArea.querySelector('div[style*="border"]') !== null;

        const expectedFormCount = bulkPrintMode ? bulkPrintData.length : 1;
        const actualFormCount = printArea.querySelectorAll(
          'table, div[style*="maxWidth"]'
        ).length;

        if (hasForms && actualFormCount >= expectedFormCount) {
          clearInterval(checkInterval);
          setTimeout(resolve, 200);
        }
      }, 100);

      setTimeout(() => {
        clearInterval(checkInterval);
        resolve();
      }, 10000);
    });
  };

  // İŞLETME DEĞİŞTİRME
  const changeCompany = (direction) => {
    const currentIndex = userCompanies.findIndex(
      (c) => c.id === selectedCompanyId
    );
    const newIndex = currentIndex + direction;

    if (newIndex >= 0 && newIndex < userCompanies.length) {
      setSelectedCompanyId(userCompanies[newIndex].id);
    }
  };

  // HAFTA FONKSİYONLARI
  const getISOWeek = (date) => {
    const target = new Date(date.valueOf());
    const dayNr = (date.getDay() + 6) % 7;
    target.setDate(target.getDate() - dayNr + 3);
    const jan4 = new Date(target.getFullYear(), 0, 4);
    const dayDiff = (target - jan4) / 86400000;
    return 1 + Math.round((dayDiff - 3 + ((jan4.getDay() + 6) % 7)) / 7);
  };

  const getWeekStart = (year, weekNumber) => {
    const jan4 = new Date(year, 0, 4);
    const jan4DayOfWeek = (jan4.getDay() + 6) % 7;
    const jan4WeekStart = new Date(jan4);
    jan4WeekStart.setDate(jan4.getDate() - jan4DayOfWeek);
    const targetDate = new Date(jan4WeekStart);
    targetDate.setDate(targetDate.getDate() + (weekNumber - 1) * 7);
    return targetDate;
  };

  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.toLocaleString('tr-TR', { month: 'long' });
    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)}`;
  };

  const getWeeksInMonth = (year, month) => {
    const weeks = new Set();
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);

    for (
      let date = new Date(firstDay);
      date <= lastDay;
      date.setDate(date.getDate() + 1)
    ) {
      const dayOfWeek = date.getDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        const weekNumber = getISOWeek(date);
        weeks.add(weekNumber);
      }
    }

    return Array.from(weeks)
      .sort((a, b) => a - b)
      .map((weekNumber) => {
        const weekStart = getWeekStart(year, weekNumber);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 4);

        return {
          week: weekNumber,
          label: `${weekNumber}. Hafta (${formatDate(weekStart)} - ${formatDate(
            weekEnd
          )})`,
          start: weekStart,
          end: weekEnd,
        };
      });
  };

  const weeksInMonth = getWeeksInMonth(selectedYear, selectedMonth);

  useEffect(() => {
    if (weeksInMonth.length > 0 && !selectedWeek) {
      setSelectedWeek(weeksInMonth[0].week);
    }
  }, [selectedMonth, selectedYear, weeksInMonth, selectedWeek]);

  const yearOptions = [
    currentYear - 2,
    currentYear - 1,
    currentYear,
    currentYear + 1,
    currentYear + 2,
  ];

  const monthOptions = [
    { value: 1, label: 'Ocak' },
    { value: 2, label: 'Şubat' },
    { value: 3, label: 'Mart' },
    { value: 4, label: 'Nisan' },
    { value: 5, label: 'Mayıs' },
    { value: 6, label: 'Haziran' },
    { value: 7, label: 'Temmuz' },
    { value: 8, label: 'Ağustos' },
    { value: 9, label: 'Eylül' },
    { value: 10, label: 'Ekim' },
    { value: 11, label: 'Kasım' },
    { value: 12, label: 'Aralık' },
  ];

  const handleSinglePrint = async () => {
    if (!formType) {
      showToast('⚠️ Lütfen önce form tipini seçin!');
      return;
    }
    if (!selectedCompanyId) {
      showToast('⚠️ Lütfen işletme seçin!');
      return;
    }

    const companyDay = companyDays[selectedCompanyId];
    if (!companyDay || companyDay === 'Seçilmedi') {
      showToast('⚠️ Bu işletme için koordinatörlük günü seçilmemiş!');
      return;
    }

    executeSinglePrint();
  };

  const executeSinglePrint = async () => {
    showToast('📄 Yazdırılıyor...');

    setBulkPrintMode(false);
    setShowPrintArea(true);

    await waitForFormsToLoad();

    window.print();

    setTimeout(() => {
      setShowPrintArea(false);
    }, 1000);
  };

  const handleWeeklyPrint = async () => {
    if (!formType) {
      showToast('⚠️ Lütfen önce form tipini seçin!');
      return;
    }
    if (userCompanies.length === 0) {
      showToast('⚠️ Yazdırılacak işletme bulunamadı!');
      return;
    }

    const noDayCompanies = userCompanies.filter(
      (c) => !companyDays[c.id] || companyDays[c.id] === 'Seçilmedi'
    );

    if (noDayCompanies.length > 0) {
      showToast(
        `⚠️ ${noDayCompanies.length} işletme için koordinatörlük günü seçilmemiş!`
      );
      return;
    }

    executeWeeklyPrint();
  };

  const executeWeeklyPrint = async () => {
    const sortedCompanies = [...userCompanies].sort((a, b) => {
      const dayOrder = {
        Pazartesi: 1,
        Salı: 2,
        Çarşamba: 3,
        Perşembe: 4,
        Cuma: 5,
      };
      return dayOrder[companyDays[a.id]] - dayOrder[companyDays[b.id]];
    });

    showToast(`📅 ${sortedCompanies.length} belge yazdırılıyor...`);

    const printData = sortedCompanies.map((company) => ({
      company,
      week: selectedWeek,
      year: selectedYear,
    }));

    setBulkPrintData(printData);
    setBulkPrintMode(true);
    setShowPrintArea(true);

    await waitForFormsToLoad();

    window.print();

    setTimeout(() => {
      setShowPrintArea(false);
      setBulkPrintMode(false);
      setBulkPrintData([]);
    }, 1000);
  };

  const handleGoToSettings = () => {
    if (onNavigate) {
      onNavigate('form-ayarlari');
    }
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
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
          📋 Koordinatörlük Formları
        </h1>
        <div style={{ width: '80px' }}></div>
      </div>

      {/* FORM TİPİ UYARISI */}
      {!formType && (
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">⚠️</div>
              <div>
                <p
                  className="font-bold text-yellow-800 dark:text-yellow-200"
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  Form tipi seçilmemiş!
                </p>
                <p
                  className="text-yellow-700 dark:text-yellow-300"
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  Lütfen Form Ayarları'ndan form tipini seçin.
                </p>
              </div>
            </div>
            <button
              onClick={handleGoToSettings}
              className="px-4 py-2 rounded bg-yellow-600 hover:bg-yellow-700 text-white flex items-center gap-2"
              style={{ fontSize: `${fontSize}px` }}
            >
              <Settings size={20} />
              Form Ayarlarına Git
            </button>
          </div>
        </div>
      )}

      {/* SEÇİM ALANI */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-6`}>
        <div className="space-y-3">
          {/* SATIR 1: YIL + KOORDİNATÖRLÜK GÜNÜ AYARLA */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                Yıl
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedYear(selectedYear - 1);
                    setSelectedWeek(null);
                  }}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedYear}
                  onChange={(e) => {
                    setSelectedYear(Number(e.target.value));
                    setSelectedWeek(null);
                  }}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {yearOptions.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    setSelectedYear(selectedYear + 1);
                    setSelectedWeek(null);
                  }}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                onClick={() => setShowSettingsModal(true)}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Settings size={20} />
                Koordinatörlük Günü Ayarla
              </button>
            </div>
          </div>

          {/* SATIR 2: AY + FORM AYARLARI */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                Ay
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const newMonth =
                      selectedMonth === 1 ? 12 : selectedMonth - 1;
                    setSelectedMonth(newMonth);
                    setSelectedWeek(null);
                  }}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedMonth}
                  onChange={(e) => {
                    setSelectedMonth(Number(e.target.value));
                    setSelectedWeek(null);
                  }}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {monthOptions.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    const newMonth =
                      selectedMonth === 12 ? 1 : selectedMonth + 1;
                    setSelectedMonth(newMonth);
                    setSelectedWeek(null);
                  }}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                onClick={handleGoToSettings}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 border-2 ${
                  !formType
                    ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                    : `${t.border} ${t.buttonSecondary}`
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Settings size={20} />
                Form Ayarları (Form Tipi:{' '}
                {formType
                  ? formType === 'form1'
                    ? 'Yatay'
                    : formType === 'form2'
                    ? 'Dikey'
                    : formType === 'form3'
                    ? 'Rehberlik'
                    : 'Yoklama'
                  : 'Seçilmedi'}
                )
              </button>
            </div>
          </div>

          {/* SATIR 3: HAFTA + BU HAFTAYI YAZDIR */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                Hafta
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const currentIndex = weeksInMonth.findIndex(
                      (w) => w.week === selectedWeek
                    );
                    if (currentIndex > 0) {
                      setSelectedWeek(weeksInMonth[currentIndex - 1].week);
                    }
                  }}
                  disabled={
                    !selectedWeek ||
                    weeksInMonth.findIndex((w) => w.week === selectedWeek) === 0
                  }
                  className={`px-3 py-2 rounded border ${
                    !selectedWeek ||
                    weeksInMonth.findIndex((w) => w.week === selectedWeek) === 0
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedWeek || ''}
                  onChange={(e) => setSelectedWeek(Number(e.target.value))}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {weeksInMonth.map((week) => (
                    <option key={week.week} value={week.week}>
                      {week.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    const currentIndex = weeksInMonth.findIndex(
                      (w) => w.week === selectedWeek
                    );
                    if (currentIndex < weeksInMonth.length - 1) {
                      setSelectedWeek(weeksInMonth[currentIndex + 1].week);
                    }
                  }}
                  disabled={
                    !selectedWeek ||
                    weeksInMonth.findIndex((w) => w.week === selectedWeek) ===
                      weeksInMonth.length - 1
                  }
                  className={`px-3 py-2 rounded border ${
                    !selectedWeek ||
                    weeksInMonth.findIndex((w) => w.week === selectedWeek) ===
                      weeksInMonth.length - 1
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                onClick={handleWeeklyPrint}
                disabled={!formType || userCompanies.length === 0}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${
                  !formType || userCompanies.length === 0
                    ? t.buttonDisabled
                    : t.button
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Calendar size={20} />
                Bu Haftayı Yazdır
              </button>
            </div>
          </div>

          {/* SATIR 4: İŞLETME + BU BELGEYİ YAZDIR */}
          <div className="grid grid-cols-12 gap-4">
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
                  disabled={
                    !selectedCompanyId ||
                    userCompanies.findIndex(
                      (c) => c.id === selectedCompanyId
                    ) === 0
                  }
                  className={`px-2 py-2 rounded border flex-shrink-0 ${
                    !selectedCompanyId ||
                    userCompanies.findIndex(
                      (c) => c.id === selectedCompanyId
                    ) === 0
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>

                <select
                  value={selectedCompanyId}
                  onChange={(e) => setSelectedCompanyId(Number(e.target.value))}
                  className={`flex-1 px-2 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  {userCompanies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.ad} ({companyDays[company.id] || 'Gün yok'})
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => changeCompany(1)}
                  disabled={
                    !selectedCompanyId ||
                    userCompanies.findIndex(
                      (c) => c.id === selectedCompanyId
                    ) ===
                      userCompanies.length - 1
                  }
                  className={`px-2 py-2 rounded border flex-shrink-0 ${
                    !selectedCompanyId ||
                    userCompanies.findIndex(
                      (c) => c.id === selectedCompanyId
                    ) ===
                      userCompanies.length - 1
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="col-span-6">
              <label
                className={`block ${t.textSecondary} mb-2`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                &nbsp;
              </label>
              <button
                onClick={handleSinglePrint}
                disabled={!formType || !selectedCompanyId}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${
                  !formType || !selectedCompanyId ? t.buttonDisabled : t.button
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Printer size={20} />
                Bu Belgeyi Yazdır
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BİLGİ ALANI */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span
              className={t.textSecondary}
              style={{ fontSize: `${fontSize}px` }}
            >
              Seçili Form Tipi:
            </span>
            <span
              className={`font-bold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {formType === 'form1'
                ? '📄 Form 1 (Yatay)'
                : formType === 'form2'
                ? '📄 Form 2 (Dikey)'
                : formType === 'form3'
                ? '📄 Form 3 (Rehberlik)'
                : formType === 'form4'
                ? '📄 Form 4 (Yoklama)'
                : '❌ Seçilmedi'}
            </span>
          </div>
          <div className="flex justify-between">
            <span
              className={t.textSecondary}
              style={{ fontSize: `${fontSize}px` }}
            >
              Toplam İşletme:
            </span>
            <span
              className={`font-bold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {userCompanies.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span
              className={t.textSecondary}
              style={{ fontSize: `${fontSize}px` }}
            >
              Gün Seçilmemiş:
            </span>
            <span
              className={`font-bold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {
                userCompanies.filter(
                  (c) => !companyDays[c.id] || companyDays[c.id] === 'Seçilmedi'
                ).length
              }
            </span>
          </div>
        </div>
      </div>

      {/* YAZDIRMA ALANI */}
      {showPrintArea && (
        <div className="print-area" ref={printAreaRef}>
          <style>
            {`
              @media screen {
                .print-area {
                  position: fixed;
                  left: -9999px;
                  top: 0;
                }
              }

              @media print {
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
                @page { 
                  size: A4 landscape;
                  margin: 1cm;
                }
              }
            `}
          </style>

          {/* TEK BELGE MODU */}
          {!bulkPrintMode && selectedCompanyId && (
            <PrintSingleForm
              formType={formType}
              company={userCompanies.find((c) => c.id === selectedCompanyId)}
              students={students}
              selectedWeek={selectedWeek}
              selectedYear={selectedYear}
              companyDay={companyDays[selectedCompanyId]}
              userFullName={userFullName}
              schoolInfo={schoolInfo}
              theme={theme}
              getWeekStart={getWeekStart}
              dallar={dallar}
              alanAdi={alanAdi}
            />
          )}

          {/* TOPLU YAZDIRMA MODU */}
          {bulkPrintMode &&
            bulkPrintData.map((item, index) => (
              <PrintSingleForm
                key={index}
                formType={formType}
                company={item.company}
                students={students}
                selectedWeek={item.week}
                selectedYear={item.year}
                companyDay={companyDays[item.company.id]}
                userFullName={userFullName}
                schoolInfo={schoolInfo}
                theme={theme}
                getWeekStart={getWeekStart}
                dallar={dallar}
                alanAdi={alanAdi}
              />
            ))}
        </div>
      )}

      {/* AYARLAR MODALI */}
      {showSettingsModal && (
        <SettingsModal
          userCompanies={userCompanies}
          students={students}
          companyDays={companyDays}
          setCompanyDays={setCompanyDays}
          onClose={() => setShowSettingsModal(false)}
          showToast={showToast}
          theme={theme}
          fontSize={fontSize}
          t={t}
        />
      )}
    </div>
  );
};

// YAZDIRMA COMPONENT'İ
const PrintSingleForm = ({
  formType,
  company,
  students,
  selectedWeek,
  selectedYear,
  companyDay,
  userFullName,
  schoolInfo,
  theme,
  getWeekStart,
  dallar,
  alanAdi,
}) => {
  if (!company) {
    return (
      <div style={{ pageBreakAfter: 'always', padding: '20px' }}>
        <p>İşletme bulunamadı</p>
      </div>
    );
  }

  const companyStudents = students.filter((s) => s.isletmeId === company.id);

  let FormComponent;
  switch (formType) {
    case 'form1':
      FormComponent = FormTable;
      break;
    case 'form2':
      FormComponent = FormTable2;
      break;
    case 'form3':
      FormComponent = FormTable3;
      break;
    case 'form4':
      FormComponent = FormTable4;
      break;
    default:
      return (
        <div style={{ pageBreakAfter: 'always', padding: '20px' }}>
          <p>Form tipi bulunamadı: {formType}</p>
        </div>
      );
  }

  return (
    <FormComponent
      company={company}
      companyStudents={companyStudents}
      selectedWeek={selectedWeek}
      selectedYear={selectedYear}
      companyDay={companyDay}
      userFullName={userFullName}
      schoolInfo={schoolInfo}
      getDateOfISOWeek={getWeekStart}
      currentYear={selectedYear}
      theme={theme}
      dallar={dallar}
      alanAdi={alanAdi}
    />
  );
};

// AYARLAR MODALI
const SettingsModal = ({
  userCompanies,
  students,
  companyDays,
  setCompanyDays,
  onClose,
  showToast,
  theme,
  fontSize,
  t,
}) => {
  const [tempCompanyDays, setTempCompanyDays] = useState({ ...companyDays });
  const days = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];

  const handleSave = () => {
    setCompanyDays(tempCompanyDays);
    showToast('✅ Koordinatörlük günleri kaydedildi!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className={`${t.card} rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden`}
      >
        <div
          className={`${t.card} border-b ${t.border} p-6 flex items-center justify-between`}
        >
          <h3
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 4}px` }}
          >
            📅 Koordinatörlük Günü Ayarları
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

        <div className="p-6 overflow-y-auto flex-1">
          <div className="space-y-3">
            {userCompanies.map((company) => (
              <div
                key={company.id}
                className={`${t.card} border ${t.border} rounded-lg p-4`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-semibold ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {company.ad}
                  </span>
                  <span
                    className={t.textSecondary}
                    style={{ fontSize: `${fontSize - 2}px` }}
                  >
                    {students.filter((s) => s.isletmeId === company.id).length}{' '}
                    öğrenci
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {days.map((day) => (
                    <button
                      key={day}
                      onClick={() =>
                        setTempCompanyDays((prev) => ({
                          ...prev,
                          [company.id]: day,
                        }))
                      }
                      className={`px-4 py-2 rounded ${
                        tempCompanyDays[company.id] === day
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KoordinatorlukModule;
