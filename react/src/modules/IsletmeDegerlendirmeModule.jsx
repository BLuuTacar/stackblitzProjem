import React, { useState, useEffect, useRef } from 'react';
import { Settings, Printer, ChevronLeft, ChevronRight } from 'lucide-react';

// FORM COMPONENT'LERİNİ İMPORT ET
import {
  MonthlyEvaluationForm1,
  MonthlyEvaluationForm2,
} from './MonthlyEvaluationForms';

const IsletmeDegerlendirmeModule = ({
  students,
  businessCompanies,
  coordinators,
  userInfo,
  theme,
  fontSize,
  showToast,
  onBack,
  schoolInfo,
  onNavigate,
  companyDays,
}) => {
  // FORM TİPİNİ LOCALSTORAGE'DAN YÜKLE
  const [formType, setFormType] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('evaluationFormType');
    setFormType(saved || '');
  }, []);

  // SEÇİMLER
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedCompanyIndex, setSelectedCompanyIndex] = useState(0);

  // CEVAP DİYALOGU
  const [showAnswerDialog, setShowAnswerDialog] = useState(false);
  const [rememberChoice, setRememberChoice] = useState(false);
  const [formAnswers, setFormAnswers] = useState(null);
  const [useDefaultAnswers, setUseDefaultAnswers] = useState(false);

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

  const selectedCompany = userCompanies[selectedCompanyIndex];
  const companyStudents = selectedCompany
    ? students.filter((s) => s.isletmeId === selectedCompany.id)
    : [];

  // AY SEÇİMLERİ - DİNAMİK (-6 ay / +6 ay)
  const getMonthOptions = () => {
    const options = [];
    const today = new Date();

    for (let i = -6; i <= 6; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthName = date.toLocaleString('tr-TR', { month: 'long' });
      const year = date.getFullYear();
      const monthValue = date.getMonth() + 1;

      options.push({
        value: monthValue,
        year: year,
        label: `${
          monthName.charAt(0).toUpperCase() + monthName.slice(1)
        } ${year}`,
        dateKey: `${year}-${monthValue}`,
      });
    }

    return options;
  };

  const monthOptions = getMonthOptions();

  // CEVAPLARI YÜkLE (işletme veya ay değiştiğinde)
  useEffect(() => {
    if (selectedCompany && formType) {
      // ⭐ AylikFormDoldurModal ile AYNI anahtar formatı
      const storageKey = `monthlyForm_${selectedCompany.id}_${formType}`;
      const savedAnswers = localStorage.getItem(storageKey);
      setFormAnswers(savedAnswers ? JSON.parse(savedAnswers) : null);
    }
  }, [selectedCompany, selectedMonth, formType]);

  // AY DEĞİŞTİRME
  const changeMonth = (direction) => {
    const currentIndex = monthOptions.findIndex(
      (opt) => opt.value === selectedMonth
    );
    const newIndex = currentIndex + direction;

    if (newIndex >= 0 && newIndex < monthOptions.length) {
      setSelectedMonth(monthOptions[newIndex].value);
    }
  };

  // İŞLETME DEĞİŞTİRME
  const changeCompany = (direction) => {
    const newIndex = selectedCompanyIndex + direction;
    if (newIndex >= 0 && newIndex < userCompanies.length) {
      setSelectedCompanyIndex(newIndex);
    }
  };

  // YAZDIRMA MODU STATE
  const [printMode, setPrintMode] = useState('single'); // 'single' | 'bulk'

  // YAZDIRMA FONKSİYONLARI
  const handleSinglePrint = () => {
    if (!formType) {
      showToast('⚠️ Lütfen önce form tipini seçin!');
      return;
    }
    if (!selectedCompany) {
      showToast('⚠️ Lütfen işletme seçin!');
      return;
    }

    setPrintMode('single'); // ⭐ TEK İŞLETME MODU

    // Cevap kontrolü - null, undefined VEYA boş obje kontrolü
    const hasAnswers = formAnswers && Object.keys(formAnswers).length > 0;

    if (!hasAnswers) {
      // Tercih hatırlanmış mı kontrol et
      const preference = localStorage.getItem(
        'monthlyEvaluation_printPreference'
      );

      if (preference === 'empty') {
        // Boş yazdır
        setUseDefaultAnswers(false);
        showToast('📄 Boş form yazdırılıyor...');
        setTimeout(() => window.print(), 300);
      } else if (preference === 'defaults') {
        // Hazır cevaplarla yazdır
        setUseDefaultAnswers(true);
        showToast('✅ Hazır cevaplarla yazdırılıyor...');
        setTimeout(() => window.print(), 300);
      } else {
        // Dialog göster
        setShowAnswerDialog(true);
      }
    } else {
      // Cevaplar var, direkt yazdır
      setUseDefaultAnswers(false);
      showToast('📄 Yazdırılıyor...');
      setTimeout(() => window.print(), 300);
    }
  };

  const handleBulkPrint = () => {
    if (!formType) {
      showToast('⚠️ Lütfen önce form tipini seçin!');
      return;
    }
    if (userCompanies.length === 0) {
      showToast('⚠️ Yazdırılacak işletme bulunamadı!');
      return;
    }

    setPrintMode('bulk'); // ⭐ TOPLU YAZDIRMA MODU

    // Cevapsız işletmeleri kontrol et - null, undefined VEYA boş obje
    const companiesWithoutAnswers = userCompanies.filter((company) => {
      const storageKey = `monthlyForm_${company.id}_${formType}`;
      const savedAnswers = localStorage.getItem(storageKey);

      if (!savedAnswers) return true; // null/undefined

      try {
        const parsed = JSON.parse(savedAnswers);
        return Object.keys(parsed).length === 0; // Boş obje kontrolü
      } catch {
        return true; // Parse hatası varsa cevapsız say
      }
    });

    if (companiesWithoutAnswers.length > 0) {
      // Cevapsız işletme var - Dialog göster
      // Dialog'da işletme listesi gösterilecek
      setShowAnswerDialog(true);
    } else {
      // Tüm işletmelerin cevabı var - Direkt yazdır
      setUseDefaultAnswers(false);
      showToast(
        `📅 ${userCompanies.length} işletme için belgeler yazdırılıyor...`
      );
      setTimeout(() => {
        window.print();
      }, 300);
    }
  };

  // DİYALOG SEÇENEKLERİ
  const handlePrintEmpty = () => {
    if (rememberChoice) {
      localStorage.setItem('monthlyEvaluation_printPreference', 'empty');
    }
    setUseDefaultAnswers(false);
    setShowAnswerDialog(false);
    showToast('📄 Boş form yazdırılıyor...');
    setTimeout(() => window.print(), 300);
  };

  const handlePrintWithDefaults = () => {
    if (rememberChoice) {
      localStorage.setItem('monthlyEvaluation_printPreference', 'defaults');
    }
    setUseDefaultAnswers(true);
    setShowAnswerDialog(false);
    showToast('✅ Hazır cevaplarla yazdırılıyor...');
    setTimeout(() => window.print(), 300);
  };

  // FORM AYARLARINA GİT
  const handleGoToSettings = () => {
    if (onNavigate) {
      onNavigate('form-ayarlari', 'aylik'); // ✅ 2 parametre
    } else {
      showToast('⚠️ Navigasyon hatası!');
    }
  };

  // AY ADI
  const getMonthName = () => {
    const option = monthOptions.find((opt) => opt.value === selectedMonth);
    return option ? option.label : '';
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* BAŞLIK */}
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
          📊 İşletme Aylık Değerlendirme
        </h1>
        <div style={{ width: '80px' }}></div>
      </div>

      {/* FORM TİPİ UYARISI */}
      {!formType && (
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg no-print">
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
                  Lütfen Form Ayarları'ndan aylık değerlendirme form tipini
                  seçin.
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

      {/* NAVİGASYON KARTI */}
      <div
        className={`${t.card} rounded-lg border ${t.border} p-6 mb-6 no-print`}
      >
        <div className="space-y-3">
          {/* SATIR 1: AY SEÇİMİ + TÜM BELGELERİ YAZDIR */}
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
                  onClick={() => changeMonth(-1)}
                  className={`px-3 py-2 rounded border ${t.buttonSecondary}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  className={`flex-1 px-3 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {monthOptions.map((month) => (
                    <option key={month.dateKey} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => changeMonth(1)}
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
                onClick={handleBulkPrint}
                disabled={!formType || userCompanies.length === 0}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${
                  !formType || userCompanies.length === 0
                    ? t.buttonDisabled
                    : t.button
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Printer size={20} />
                Tüm Belgeleri Yazdır
              </button>
            </div>
          </div>

          {/* SATIR 2: İŞLETME SEÇİMİ + BU BELGEYİ YAZDIR */}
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
                  disabled={selectedCompanyIndex === 0}
                  className={`px-2 py-2 rounded border flex-shrink-0 ${
                    selectedCompanyIndex === 0
                      ? t.buttonDisabled
                      : t.buttonSecondary
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>

                <select
                  value={selectedCompanyIndex}
                  onChange={(e) =>
                    setSelectedCompanyIndex(Number(e.target.value))
                  }
                  className={`flex-1 px-2 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  {userCompanies.map((company, index) => (
                    <option key={company.id} value={index}>
                      {company.ad}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => changeCompany(1)}
                  disabled={selectedCompanyIndex === userCompanies.length - 1}
                  className={`px-2 py-2 rounded border flex-shrink-0 ${
                    selectedCompanyIndex === userCompanies.length - 1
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
                disabled={!formType || !selectedCompany}
                className={`w-full px-4 py-3 rounded flex items-center justify-center gap-2 ${
                  !formType || !selectedCompany ? t.buttonDisabled : t.button
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Printer size={20} />
                Bu Belgeyi Yazdır
              </button>
            </div>
          </div>

          {/* BİLGİ SATIRI */}
          <div
            className={`${t.textSecondary} text-center`}
            style={{ fontSize: `${fontSize - 1}px` }}
          >
            {companyStudents.length} öğrenci • {getMonthName()} • Form Tipi:{' '}
            {formType === 'form1'
              ? 'İki Tablo'
              : formType === 'form2'
              ? 'Tek Tablo'
              : 'Seçilmedi'}
          </div>
        </div>
      </div>

      {/* ÖNİZLEME KARTI */}
      {formType && selectedCompany && (
        <div
          className={`${t.card} rounded-lg border ${t.border} p-6 mb-6 no-print`}
        >
          <div className="space-y-3">
            {/* ÜST BAR: FORM TİPİ + AYARLAR BUTONU */}
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                Seçili Form:{' '}
                {formType === 'form1' ? '📄 İki Tablo' : '📄 Tek Tablo'}
              </h3>

              <button
                onClick={handleGoToSettings}
                className={`px-4 py-2 rounded flex items-center gap-2 ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Settings size={20} />
                Form Tipini Değiştir
              </button>
            </div>

            {/* ÖNİZLEME ALANI - OTOMATİK GÖSTER */}
            <div
              className={`border ${t.border} rounded p-4`}
              style={{
                transform: 'scale(1.4)',
                transformOrigin: 'top center',
                paddingBottom: '100px',
              }}
            >
              {formType === 'form1' ? (
                <MonthlyEvaluationForm1
                  company={selectedCompany}
                  students={companyStudents}
                  selectedMonth={selectedMonth}
                  schoolInfo={schoolInfo}
                  theme={theme}
                  userFullName={userFullName}
                  companyDays={companyDays}
                  formAnswers={formAnswers}
                />
              ) : (
                <MonthlyEvaluationForm2
                  company={selectedCompany}
                  students={companyStudents}
                  selectedMonth={selectedMonth}
                  schoolInfo={schoolInfo}
                  theme={theme}
                  userFullName={userFullName}
                  companyDays={companyDays}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* YAZDIRMA ALANI - GİZLİ */}
      <style>
        {`
          @media print {
            @page {
              size: A4 portrait;
              margin: 1cm;
            }
            
            /* Yazdırmada her zaman siyah-beyaz */
            * {
              color: #000 !important;
              background-color: #fff !important;
              border-color: #000 !important;
            }
            
            body * {
              visibility: hidden;
            }
            .print-area,
            .print-area * {
              visibility: visible;
            }
            .print-area {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
            .no-print {
              display: none !important;
            }
            .page-break {
              page-break-after: always;
              page-break-inside: avoid;
            }
          }
          
          @media screen {
            .print-area {
              position: fixed;
              left: -9999px;
              top: 0;
            }
          }
        `}
      </style>

      <div className="print-area">
        {printMode === 'single'
          ? /* TEK İŞLETME YAZDIRMA */
            selectedCompany &&
            formType &&
            (formType === 'form1' ? (
              <MonthlyEvaluationForm1
                company={selectedCompany}
                students={companyStudents}
                selectedMonth={selectedMonth}
                schoolInfo={schoolInfo}
                theme="light"
                userFullName={userFullName}
                companyDays={companyDays}
                formAnswers={formAnswers}
                useDefaults={useDefaultAnswers}
              />
            ) : (
              <MonthlyEvaluationForm2
                company={selectedCompany}
                students={companyStudents}
                selectedMonth={selectedMonth}
                schoolInfo={schoolInfo}
                theme="light"
                userFullName={userFullName}
                companyDays={companyDays}
                formAnswers={formAnswers}
                useDefaults={useDefaultAnswers}
              />
            ))
          : /* TOPLU YAZDIRMA - TÜM İŞLETMELER */
            userCompanies.map((company, index) => {
              const companyStudentsList = students.filter(
                (s) => s.isletmeId === company.id
              );

              // Bu işletmenin cevaplarını yükle
              const companyFormAnswers = (() => {
                const storageKey = `monthlyForm_${company.id}_${formType}`;
                const savedAnswers = localStorage.getItem(storageKey);
                return savedAnswers ? JSON.parse(savedAnswers) : null;
              })();

              return (
                <div
                  key={company.id}
                  style={{
                    pageBreakAfter:
                      index < userCompanies.length - 1 ? 'always' : 'auto',
                  }}
                >
                  {formType === 'form1' ? (
                    <MonthlyEvaluationForm1
                      company={company}
                      students={companyStudentsList}
                      selectedMonth={selectedMonth}
                      schoolInfo={schoolInfo}
                      theme="light"
                      userFullName={userFullName}
                      companyDays={companyDays}
                      formAnswers={companyFormAnswers}
                      useDefaults={useDefaultAnswers}
                    />
                  ) : (
                    <MonthlyEvaluationForm2
                      company={company}
                      students={companyStudentsList}
                      selectedMonth={selectedMonth}
                      schoolInfo={schoolInfo}
                      theme="light"
                      userFullName={userFullName}
                      companyDays={companyDays}
                      formAnswers={companyFormAnswers}
                      useDefaults={useDefaultAnswers}
                    />
                  )}
                </div>
              );
            })}
      </div>

      {/* CEVAP DİYALOGU */}
      {showAnswerDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 no-print">
          <div
            className={`${t.card} p-6 rounded-lg ${
              printMode === 'bulk' ? 'max-w-2xl' : 'max-w-md'
            } shadow-xl border ${t.border}`}
          >
            <h3
              className={`text-xl font-bold mb-4 ${t.text}`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              ⚠️ Form Cevapları Girilmemiş
            </h3>

            {printMode === 'single' ? (
              <p
                className={`${t.textSecondary} mb-6`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <strong>{selectedCompany?.ad}</strong> işletmesi için{' '}
                <strong>{getMonthName()}</strong> ayı değerlendirme cevapları
                bulunmuyor.
              </p>
            ) : (
              <div className="mb-6">
                <p
                  className={`${t.textSecondary} mb-4`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Aşağıdaki{' '}
                  <strong>
                    {
                      userCompanies.filter((company) => {
                        const storageKey = `monthlyForm_${company.id}_${formType}`;
                        const savedAnswers = localStorage.getItem(storageKey);
                        if (!savedAnswers) return true;
                        try {
                          const parsed = JSON.parse(savedAnswers);
                          return Object.keys(parsed).length === 0;
                        } catch {
                          return true;
                        }
                      }).length
                    }
                  </strong>{' '}
                  işletme için form cevapları bulunmuyor:
                </p>
                <div
                  className={`max-h-40 overflow-y-auto border ${t.border} rounded p-3 mb-4`}
                >
                  <ul className="space-y-2">
                    {userCompanies
                      .filter((company) => {
                        const storageKey = `monthlyForm_${company.id}_${formType}`;
                        const savedAnswers = localStorage.getItem(storageKey);
                        if (!savedAnswers) return true;
                        try {
                          const parsed = JSON.parse(savedAnswers);
                          return Object.keys(parsed).length === 0;
                        } catch {
                          return true;
                        }
                      })
                      .map((company) => (
                        <li key={company.id} className={`${t.text} text-sm`}>
                          • {company.ad}
                        </li>
                      ))}
                  </ul>
                </div>
                <p
                  className={`${t.textSecondary} text-sm`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  Bu işletmeler için ne yapmak istersiniz?
                </p>
              </div>
            )}

            {/* SEÇENEKLER */}
            <div className="space-y-3 mb-6">
              <button
                onClick={handlePrintEmpty}
                className={`w-full px-4 py-3 rounded text-left flex items-center gap-3 ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <span>📄</span>
                <div>
                  <div className="font-semibold">Boş Formu Yazdır</div>
                  <div className="text-sm opacity-75">
                    Soruları elle doldurmak için
                  </div>
                </div>
              </button>

              <button
                onClick={handlePrintWithDefaults}
                className={`w-full px-4 py-3 rounded text-left flex items-center gap-3 ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <span>✅</span>
                <div>
                  <div className="font-semibold">Hazır Cevaplarla Yazdır</div>
                  <div className="text-sm opacity-90">
                    Varsayılan cevapları kullan
                  </div>
                </div>
              </button>
            </div>

            {/* HATIRLA CHECKBOX */}
            <label
              className={`flex items-center gap-2 mb-4 cursor-pointer ${t.text}`}
            >
              <input
                type="checkbox"
                checked={rememberChoice}
                onChange={(e) => setRememberChoice(e.target.checked)}
                className="w-4 h-4"
              />
              <span style={{ fontSize: `${fontSize - 1}px` }}>
                Bu tercihi hatırla (bir dahaki sefere sorma)
              </span>
            </label>

            {/* İPTAL BUTONU */}
            <button
              onClick={() => setShowAnswerDialog(false)}
              className={`w-full px-4 py-2 rounded ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              İptal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IsletmeDegerlendirmeModule;
