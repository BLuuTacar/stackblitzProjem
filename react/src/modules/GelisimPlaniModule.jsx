import React, { useState, useEffect } from 'react';
import { ChevronRight, Save, Printer } from 'lucide-react';

const GelisimPlaniModule = ({
  theme,
  fontSize,
  dallar,
  okulAdi,
  egitimYili,
  alanAdi,
  kullaniciAdi,
  koordinatorMudurYardimcisi,
  students,
  companies,
}) => {
  const [activeTab, setActiveTab] = useState('konu-girisi');
  const [selectedDal, setSelectedDal] = useState('');
  const [selectedSinif, setSelectedSinif] = useState('');
  const [selectedOgrenci, setSelectedOgrenci] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedDal, setExpandedDal] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [printMode, setPrintMode] = useState(''); // 'dal' veya 'ogrenci'
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [hasChanges, setHasChanges] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  const [gelisimPlanlari, setGelisimPlanlari] = useState(() => {
    const saved = localStorage.getItem('gelisimPlanlari');
    return saved ? JSON.parse(saved) : {};
  });
  const [currentPlan, setCurrentPlan] = useState({
    donem1: Array(18).fill(''),
    donem2: Array(18).fill(''),
  });

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          tableHeader: 'bg-gray-100',
          tableRow: 'hover:bg-gray-50',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          tableHeader: 'bg-gray-700',
          tableRow: 'hover:bg-gray-700',
        };

  useEffect(() => {
    if (Object.keys(gelisimPlanlari).length > 0) {
      localStorage.setItem('gelisimPlanlari', JSON.stringify(gelisimPlanlari));
    }
  }, [gelisimPlanlari]);

  useEffect(() => {
    if (selectedDal && selectedSinif && selectedDal !== 'select') {
      const key = `${selectedDal}-${selectedSinif}`;
      if (gelisimPlanlari[key]) {
        setCurrentPlan(gelisimPlanlari[key]);
      } else {
        setCurrentPlan({
          donem1: Array(18).fill(''),
          donem2: Array(18).fill(''),
        });
      }
      setHasChanges(false); // Plan yüklendiğinde değişiklik yok
    }
  }, [selectedDal, selectedSinif, gelisimPlanlari]);

  const handleKonuChange = (donem, index, value) => {
    setCurrentPlan((prev) => ({
      ...prev,
      [donem]: prev[donem].map((item, i) => (i === index ? value : item)),
    }));
    setHasChanges(true); // Değişiklik yapıldı
  };

  const handleKeyDown = (e, donem, index) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const nextIndex = index + 1;

      if (donem === 'donem1' && nextIndex < 18) {
        document.getElementById(`donem1-${nextIndex}`)?.focus();
      } else if (donem === 'donem1' && nextIndex === 18) {
        document.getElementById(`donem2-0`)?.focus();
      } else if (donem === 'donem2' && nextIndex < 18) {
        document.getElementById(`donem2-${nextIndex}`)?.focus();
      }
    }
    // Shift+Enter ise default davranış (alt satıra geç)
  };

  const handleSave = () => {
    if (!selectedDal || !selectedSinif) {
      showToast('Lütfen dal ve sınıf seçin!', 'error');
      return;
    }

    // Tüm girişlerin boş olup olmadığını kontrol et
    const hasContent =
      currentPlan.donem1.some((konu) => konu.trim() !== '') ||
      currentPlan.donem2.some((konu) => konu.trim() !== '');

    if (!hasContent) {
      showToast('Plan boş, kayıt yapılmadı!', 'error');
      return;
    }

    const key = `${selectedDal}-${selectedSinif}`;
    setGelisimPlanlari((prev) => ({
      ...prev,
      [key]: currentPlan,
    }));

    setHasChanges(false); // Kayıt sonrası değişiklik yok
    showToast('Plan başarıyla kaydedildi! ✅', 'success');
  };

  const handleGoBack = () => {
    if (hasChanges) {
      // Değişiklik varsa kaydet
      const hasContent =
        currentPlan.donem1.some((konu) => konu.trim() !== '') ||
        currentPlan.donem2.some((konu) => konu.trim() !== '');

      if (hasContent) {
        const key = `${selectedDal}-${selectedSinif}`;
        setGelisimPlanlari((prev) => ({
          ...prev,
          [key]: currentPlan,
        }));
        showToast('Plan otomatik kaydedildi! ✅', 'success');
      }
    }

    setIsEditMode(false);
    setSelectedDal('');
    setSelectedSinif('');
    setHasChanges(false);
    setShowDeleteConfirm(false);
  };

  const handleDeletePlan = () => {
    if (!selectedDal || !selectedSinif) return;

    const key = `${selectedDal}-${selectedSinif}`;

    // localStorage'dan sil
    setGelisimPlanlari((prev) => {
      const newPlanlari = { ...prev };
      delete newPlanlari[key];
      return newPlanlari;
    });

    // Ekrandaki planı temizle
    setCurrentPlan({
      donem1: Array(18).fill(''),
      donem2: Array(18).fill(''),
    });

    setHasChanges(false); // Değişiklik yok artık
    setShowDeleteConfirm(false);
    showToast('Plan kalıcı olarak silindi!', 'success');

    // 1 saniye sonra geri dön
    setTimeout(() => {
      setIsEditMode(false);
      setSelectedDal('');
      setSelectedSinif('');
    }, 1000);
  };

  // Modal klavye kontrolü
  useEffect(() => {
    if (showDeleteConfirm) {
      const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleDeletePlan();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          setShowDeleteConfirm(false);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [showDeleteConfirm]);

  const handlePrintDirect = () => {
    const style = document.createElement('style');
    style.id = 'print-style-gelisim';
    style.innerHTML = `
      @media print {
        @page {
          size: A4 portrait;
          margin: 15mm;
        }
        
        body * {
          visibility: hidden;
        }
        
        .print-content, .print-content * {
          visibility: visible;
        }
        
        .print-content {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
        }
        
        .no-print {
          display: none !important;
        }
        
        .print-only {
          display: block !important;
        }
        
        * {
          background-color: white !important;
          color: black !important;
          border-color: black !important;
        }
        
        table {
          width: 100% !important;
          border-collapse: collapse !important;
        }
        
        th {
          background-color: #f3f4f6 !important;
          color: black !important;
          font-weight: bold !important;
          border: 1px solid black !important;
          padding: 8px !important;
        }
        
        td {
          background-color: white !important;
          color: black !important;
          border: 1px solid black !important;
          padding: 8px !important;
          vertical-align: top !important;
        }
        
        .signature-section {
          page-break-inside: avoid !important;
        }
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById('print-style-gelisim');
        if (styleElement) {
          styleElement.remove();
        }
      }, 1000);
    }, 100);
  };

  const getDalAdi = (dalId) => {
    return dallar.find((d) => d.id === parseInt(dalId))?.ad || '';
  };

  return (
    <div className="p-6">
      {/* Toast Bildirimi */}
      {toast.show && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div
            className={`px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 ${
              toast.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
            style={{ fontSize: `${fontSize}px`, minWidth: '300px' }}
          >
            <span className="text-2xl">
              {toast.type === 'success' ? '✅' : '⚠️'}
            </span>
            <span className="font-semibold">{toast.message}</span>
          </div>
        </div>
      )}

      {!isEditMode ? (
        <div
          className={`${t.card} rounded-lg border ${t.border} p-8 max-w-7xl mx-auto`}
        >
          <h2
            className={`font-bold ${t.text} mb-6 text-center`}
            style={{ fontSize: `${fontSize + 10}px` }}
          >
            📈 Gelişim Planı
          </h2>

          <div className={`${t.card} rounded-lg border ${t.border} p-4 mb-6`}>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => {
                  setActiveTab('konu-girisi');
                  setPrintMode('');
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
                  activeTab === 'konu-girisi' ? t.button : t.buttonSecondary
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                📝 Konu Girişi
              </button>
              <button
                onClick={() => {
                  setActiveTab('plan-yazdir');
                  setPrintMode('');
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
                  activeTab === 'plan-yazdir' ? t.button : t.buttonSecondary
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                🖨️ Plan Yazdır
              </button>
            </div>
          </div>

          {activeTab === 'konu-girisi' && (
            <div>
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="🔍 Dal ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div className="space-y-3">
                {dallar
                  .filter((dal) =>
                    dal.ad.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((dal) => {
                    const isExpanded = expandedDal === dal.id;

                    return (
                      <div
                        key={dal.id}
                        className={`${t.card} border ${t.border} rounded-lg overflow-hidden`}
                      >
                        <button
                          onClick={() =>
                            setExpandedDal(isExpanded ? null : dal.id)
                          }
                          className={`w-full px-6 py-4 flex items-center justify-between ${t.hover} transition-colors`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">
                              {isExpanded ? '▼' : '▶'}
                            </span>
                            <span
                              className={`font-bold ${t.text}`}
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              {dal.ad}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            {['9', '10', '11', '12'].map((sinif) => {
                              const hasPlan =
                                gelisimPlanlari[`${dal.id}-${sinif}`];
                              return (
                                <span
                                  key={sinif}
                                  className={`px-2 py-1 rounded text-sm font-semibold ${
                                    hasPlan
                                      ? 'bg-yellow-400 dark:bg-green-600 text-gray-900 dark:text-white'
                                      : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-white'
                                  }`}
                                  style={{ fontSize: `${fontSize - 2}px` }}
                                >
                                  {sinif}
                                </span>
                              );
                            })}
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="px-6 pb-4 grid grid-cols-4 gap-3">
                            {['9', '10', '11', '12'].map((sinif) => {
                              const key = `${dal.id}-${sinif}`;
                              const hasPlan = gelisimPlanlari[key];
                              const sinifColors = {
                                9: 'border-blue-300 dark:border-blue-700 hover:opacity-80',
                                10: 'border-green-300 dark:border-green-700 hover:opacity-80',
                                11: 'border-orange-300 dark:border-orange-700 hover:opacity-80',
                                12: 'border-red-300 dark:border-red-700 hover:opacity-80',
                              };
                              const sinifBgColors = {
                                9: theme === 'light' ? '#EFF6FF' : '', // blue-50
                                10: theme === 'light' ? '#F0FDF4' : '', // green-50
                                11: theme === 'light' ? '#FFF7ED' : '', // orange-50
                                12: theme === 'light' ? '#FEF2F2' : '', // red-50
                              };
                              const darkBgClass = {
                                9: 'dark:bg-blue-900',
                                10: 'dark:bg-green-900',
                                11: 'dark:bg-orange-900',
                                12: 'dark:bg-red-900',
                              };

                              return (
                                <button
                                  key={sinif}
                                  onClick={() => {
                                    setSelectedDal(dal.id.toString());
                                    setSelectedSinif(sinif);
                                    setIsEditMode(true);
                                  }}
                                  className={`${sinifColors[sinif]} ${darkBgClass[sinif]} border-2 rounded-lg p-4 transition-all hover:scale-105`}
                                  style={{
                                    backgroundColor: sinifBgColors[sinif],
                                  }}
                                >
                                  <div
                                    className="font-bold text-center mb-2"
                                    style={{
                                      fontSize: `${fontSize + 1}px`,
                                      color:
                                        theme === 'light'
                                          ? '#111827'
                                          : '#ffffff',
                                    }}
                                  >
                                    {sinif}. Sınıf
                                  </div>
                                  <div className="text-center">
                                    {hasPlan ? (
                                      <span
                                        className="text-sm font-semibold"
                                        style={{
                                          fontSize: `${fontSize - 2}px`,
                                          color:
                                            theme === 'light'
                                              ? '#15803d'
                                              : '#4ade80',
                                        }}
                                      >
                                        ✅ Plan Var
                                      </span>
                                    ) : (
                                      <span
                                        className="text-sm"
                                        style={{
                                          fontSize: `${fontSize - 2}px`,
                                          color:
                                            theme === 'light'
                                              ? '#4b5563'
                                              : '#9ca3af',
                                        }}
                                      >
                                        📝 Oluştur
                                      </span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>

              <div
                className={`text-center py-12 ${t.textSecondary}`}
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                👆 Düzenlemek için dalı aç ve sınıf seç
              </div>
            </div>
          )}

          {activeTab === 'plan-yazdir' && (
            <div>
              {!printMode && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    onClick={() => {
                      setPrintMode('dal');
                      setSelectedDal('');
                      setSelectedSinif('9');
                    }}
                    className={`${t.card} border-2 ${t.border} rounded-lg p-8 transition-all hover:scale-105 hover:shadow-lg text-center`}
                  >
                    <div className="text-6xl mb-4">📋</div>
                    <h3
                      className={`font-bold ${t.text} mb-2`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      Dal Gelişim Planı
                    </h3>
                    <p
                      className={t.textSecondary}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Dal ve sınıf bazında plan yazdırın
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      setPrintMode('ogrenci');
                      setSelectedOgrenci('');
                      setSelectedDal('');
                      setSelectedSinif('9');
                    }}
                    className={`${t.card} border-2 ${t.border} rounded-lg p-8 transition-all hover:scale-105 hover:shadow-lg text-center`}
                  >
                    <div className="text-6xl mb-4">👨‍🎓👩‍🎓</div>
                    <h3
                      className={`font-bold ${t.text} mb-2`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      Öğrenci Gelişim Planı
                    </h3>
                    <p
                      className={t.textSecondary}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Öğrenci bazında plan yazdırın
                    </p>
                  </button>
                </div>
              )}

              {printMode === 'dal' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <button
                      onClick={() => {
                        setPrintMode('');
                        setSelectedDal('');
                        setSelectedSinif('');
                      }}
                      className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Geri
                    </button>
                    <h3
                      className={`font-bold ${t.text}`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      📋 Dal Gelişim Planı
                    </h3>
                    <button
                      onClick={handlePrintDirect}
                      disabled={
                        !selectedDal ||
                        !selectedSinif ||
                        !gelisimPlanlari[`${selectedDal}-${selectedSinif}`]
                      }
                      className={`px-6 py-2 rounded ${
                        selectedDal &&
                        selectedSinif &&
                        gelisimPlanlari[`${selectedDal}-${selectedSinif}`]
                          ? t.button
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      🖨️ Yazdır
                    </button>
                  </div>

                  <div className="flex justify-center gap-3 mb-6">
                    {['9', '10', '11', '12'].map((sinif) => (
                      <button
                        key={sinif}
                        onClick={() => setSelectedSinif(sinif)}
                        className={`px-6 py-3 rounded-lg font-semibold ${
                          selectedSinif === sinif ? t.button : t.buttonSecondary
                        }`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {sinif}. Sınıf
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-6">
                    <div
                      className={`w-64 ${t.card} border ${t.border} rounded-lg p-4`}
                    >
                      <h4
                        className={`font-bold ${t.text} mb-3`}
                        style={{ fontSize: `${fontSize + 1}px` }}
                      >
                        Dallar
                      </h4>
                      <div className="space-y-2">
                        {dallar.map((dal) => {
                          const hasPlan =
                            selectedSinif &&
                            gelisimPlanlari[`${dal.id}-${selectedSinif}`];
                          return (
                            <button
                              key={dal.id}
                              onClick={() => setSelectedDal(dal.id.toString())}
                              disabled={!hasPlan}
                              className={`w-full text-left px-3 py-2 rounded transition-all ${
                                selectedDal === dal.id.toString()
                                  ? t.button
                                  : hasPlan
                                  ? t.hover + ' ' + t.border + ' border'
                                  : 'opacity-50 cursor-not-allowed'
                              }`}
                              style={{ fontSize: `${fontSize}px` }}
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className={
                                    selectedDal === dal.id.toString()
                                      ? ''
                                      : t.text
                                  }
                                >
                                  {dal.ad}
                                </span>
                                {hasPlan && (
                                  <span className="text-green-500">✓</span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      className={`flex-1 ${t.card} border ${t.border} rounded-lg p-6 print-content`}
                    >
                      {selectedDal &&
                      selectedSinif &&
                      gelisimPlanlari[`${selectedDal}-${selectedSinif}`] ? (
                        <div>
                          <div className="text-center mb-6 no-print">
                            <h3
                              className={`font-bold ${t.text}`}
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              {okulAdi.toUpperCase()}
                            </h3>
                            <h4
                              className={`font-bold ${t.text}`}
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI{' '}
                              {alanAdi.toUpperCase()} ALANI
                            </h4>
                            <h4
                              className={`font-bold ${t.text}`}
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              {getDalAdi(selectedDal).toUpperCase()} DALI{' '}
                              {selectedSinif}. SINIF GELİŞİM PLANI
                            </h4>
                          </div>

                          <div
                            className="print-only"
                            style={{
                              display: 'none',
                              textAlign: 'center',
                              marginBottom: '30px',
                            }}
                          >
                            <h3
                              style={{
                                fontSize: `${fontSize}px`,
                                fontWeight: 'bold',
                                marginBottom: '3px',
                              }}
                            >
                              {okulAdi.toUpperCase()}
                            </h3>
                            <h4
                              style={{
                                fontSize: `${fontSize}px`,
                                fontWeight: 'bold',
                                marginBottom: '3px',
                              }}
                            >
                              {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI{' '}
                              {alanAdi.toUpperCase()} ALANI
                            </h4>
                            <h4
                              style={{
                                fontSize: `${fontSize}px`,
                                fontWeight: 'bold',
                                marginBottom: '20px',
                              }}
                            >
                              {getDalAdi(selectedDal).toUpperCase()} DALI{' '}
                              {selectedSinif}. SINIF GELİŞİM PLANI
                            </h4>
                          </div>

                          <table className="w-full border-collapse table-fixed">
                            <thead>
                              <tr className={t.tableHeader}>
                                <th
                                  className={`border ${t.border} px-2 py-2 ${t.text}`}
                                  style={{
                                    fontSize: `${fontSize}px`,
                                    width: '10%',
                                  }}
                                >
                                  Sıra
                                </th>
                                <th
                                  className={`border ${t.border} px-4 py-2 ${t.text}`}
                                  style={{
                                    fontSize: `${fontSize}px`,
                                    width: '40%',
                                  }}
                                >
                                  1. Dönem Yapılacak İş ve İşlemler
                                </th>
                                <th
                                  className={`border ${t.border} px-2 py-2 ${t.text}`}
                                  style={{
                                    fontSize: `${fontSize}px`,
                                    width: '10%',
                                  }}
                                >
                                  Sıra
                                </th>
                                <th
                                  className={`border ${t.border} px-4 py-2 ${t.text}`}
                                  style={{
                                    fontSize: `${fontSize}px`,
                                    width: '40%',
                                  }}
                                >
                                  2. Dönem Yapılacak İş ve İşlemler
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {Array.from({ length: 18 }).map((_, i) => {
                                const konu1 =
                                  gelisimPlanlari[
                                    `${selectedDal}-${selectedSinif}`
                                  ].donem1[i] || '';
                                const konu2 =
                                  gelisimPlanlari[
                                    `${selectedDal}-${selectedSinif}`
                                  ].donem2[i] || '';
                                if (!konu1.trim() && !konu2.trim()) return null;
                                return (
                                  <tr key={i} className={t.tableRow}>
                                    <td
                                      className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                                      style={{ fontSize: `${fontSize}px` }}
                                    >
                                      {i + 1}
                                    </td>
                                    <td
                                      className={`border ${t.border} px-4 py-2 ${t.text}`}
                                      style={{
                                        fontSize: `${fontSize}px`,
                                        whiteSpace: 'pre-wrap',
                                      }}
                                    >
                                      {konu1}
                                    </td>
                                    <td
                                      className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                                      style={{ fontSize: `${fontSize}px` }}
                                    >
                                      {i + 1}
                                    </td>
                                    <td
                                      className={`border ${t.border} px-4 py-2 ${t.text}`}
                                      style={{
                                        fontSize: `${fontSize}px`,
                                        whiteSpace: 'pre-wrap',
                                      }}
                                    >
                                      {konu2}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>

                          <div className="mt-8 signature-section">
                            <div className="flex justify-between items-start">
                              <div className="text-center">
                                <div
                                  className={`font-bold ${t.text} mb-2`}
                                  style={{ fontSize: `${fontSize + 2}px` }}
                                >
                                  {kullaniciAdi.toUpperCase()}
                                </div>
                                <div
                                  className={`${t.text}`}
                                  style={{ fontSize: `${fontSize}px` }}
                                >
                                  {alanAdi} Öğretmeni
                                </div>
                              </div>
                              <div className="text-center">
                                <div
                                  className={`font-bold ${t.text} mb-2`}
                                  style={{ fontSize: `${fontSize + 2}px` }}
                                >
                                  {koordinatorMudurYardimcisi
                                    ? koordinatorMudurYardimcisi.toUpperCase()
                                    : ''}
                                </div>
                                <div
                                  className={`${t.text}`}
                                  style={{ fontSize: `${fontSize}px` }}
                                >
                                  Koordinatör Müdür Yardımcısı
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`text-center py-20 ${t.textSecondary}`}
                          style={{ fontSize: `${fontSize + 2}px` }}
                        >
                          {!selectedSinif
                            ? '👆 Önce sınıf seçin'
                            : '← Sol taraftan dal seçin'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {printMode === 'ogrenci' && students && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <button
                      onClick={() => {
                        setPrintMode('');
                        setSelectedOgrenci('');
                        setSelectedDal('');
                        setSelectedSinif('');
                      }}
                      className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Geri
                    </button>
                    <h3
                      className={`font-bold ${t.text}`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      👨‍🎓👩‍🎓 Öğrenci Gelişim Planı
                    </h3>
                    <button
                      onClick={handlePrintDirect}
                      disabled={!selectedOgrenci}
                      className={`px-6 py-2 rounded ${
                        selectedOgrenci
                          ? t.button
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      🖨️ Yazdır
                    </button>
                  </div>

                  <div className="flex justify-center gap-3 mb-6">
                    {['9', '10', '11', '12'].map((sinif) => (
                      <button
                        key={sinif}
                        onClick={() => setSelectedSinif(sinif)}
                        className={`px-6 py-3 rounded-lg font-semibold ${
                          selectedSinif === sinif ? t.button : t.buttonSecondary
                        }`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {sinif}. Sınıf
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-6">
                    <div
                      className={`w-64 ${t.card} border ${t.border} rounded-lg p-4`}
                    >
                      <h4
                        className={`font-bold ${t.text} mb-3`}
                        style={{ fontSize: `${fontSize + 1}px` }}
                      >
                        Öğrenciler
                      </h4>
                      <div className="space-y-2">
                        {students
                          .filter((ogrenci) => ogrenci.sinif === selectedSinif)
                          .map((ogrenci) => {
                            const hasPlan =
                              gelisimPlanlari[
                                `${ogrenci.dalId}-${ogrenci.sinif}`
                              ];
                            return (
                              <button
                                key={ogrenci.id}
                                onClick={() =>
                                  setSelectedOgrenci(ogrenci.id.toString())
                                }
                                disabled={!hasPlan}
                                className={`w-full text-left px-3 py-2 rounded transition-all ${
                                  selectedOgrenci === ogrenci.id.toString()
                                    ? t.button
                                    : hasPlan
                                    ? t.hover + ' ' + t.border + ' border'
                                    : 'opacity-50 cursor-not-allowed'
                                }`}
                                style={{ fontSize: `${fontSize - 1}px` }}
                              >
                                <div className="flex items-center justify-between">
                                  <div>
                                    <div
                                      className={`font-semibold ${
                                        selectedOgrenci ===
                                        ogrenci.id.toString()
                                          ? ''
                                          : t.text
                                      }`}
                                    >
                                      {ogrenci.ad} {ogrenci.soyad}
                                    </div>
                                    <div
                                      className={`text-xs ${t.textSecondary}`}
                                    >
                                      {ogrenci.numara} -{' '}
                                      {
                                        dallar.find(
                                          (d) => d.id === ogrenci.dalId
                                        )?.ad
                                      }
                                    </div>
                                  </div>
                                  {hasPlan && (
                                    <span className="text-green-500">✓</span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                      </div>
                    </div>

                    <div
                      className={`flex-1 ${t.card} border ${t.border} rounded-lg p-6 print-content`}
                    >
                      {selectedOgrenci ? (
                        (() => {
                          const ogrenci = students.find(
                            (s) => s.id === parseInt(selectedOgrenci)
                          );
                          const plan = ogrenci
                            ? gelisimPlanlari[
                                `${ogrenci.dalId}-${ogrenci.sinif}`
                              ]
                            : null;
                          const dal = ogrenci
                            ? dallar.find((d) => d.id === ogrenci.dalId)
                            : null;

                          if (plan && ogrenci && dal) {
                            return (
                              <div>
                                <div className="text-center mb-6 no-print">
                                  <h3
                                    className={`font-bold ${t.text}`}
                                    style={{ fontSize: `${fontSize + 2}px` }}
                                  >
                                    {okulAdi.toUpperCase()}
                                  </h3>
                                  <h4
                                    className={`font-bold ${t.text}`}
                                    style={{ fontSize: `${fontSize + 2}px` }}
                                  >
                                    {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM
                                    YILI {alanAdi.toUpperCase()} ALANI
                                  </h4>
                                  <h4
                                    className={`font-bold ${t.text}`}
                                    style={{ fontSize: `${fontSize + 2}px` }}
                                  >
                                    {dal.ad.toUpperCase()} DALI {ogrenci.sinif}.
                                    SINIF ÖĞRENCİ GELİŞİM PLANI
                                  </h4>
                                  <h2
                                    className={`font-bold ${t.text} mt-4`}
                                    style={{ fontSize: `${fontSize + 4}px` }}
                                  >
                                    {ogrenci.numara} -{' '}
                                    {ogrenci.ad.toUpperCase()}{' '}
                                    {ogrenci.soyad.toUpperCase()}
                                  </h2>
                                </div>

                                <div
                                  className="print-only"
                                  style={{
                                    display: 'none',
                                    textAlign: 'center',
                                    marginBottom: '30px',
                                  }}
                                >
                                  <h3
                                    style={{
                                      fontSize: `${fontSize}px`,
                                      fontWeight: 'bold',
                                      marginBottom: '3px',
                                    }}
                                  >
                                    {okulAdi.toUpperCase()}
                                  </h3>
                                  <h4
                                    style={{
                                      fontSize: `${fontSize}px`,
                                      fontWeight: 'bold',
                                      marginBottom: '3px',
                                    }}
                                  >
                                    {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM
                                    YILI {alanAdi.toUpperCase()} ALANI
                                  </h4>
                                  <h4
                                    style={{
                                      fontSize: `${fontSize}px`,
                                      fontWeight: 'bold',
                                      marginBottom: '10px',
                                    }}
                                  >
                                    {dal.ad.toUpperCase()} DALI {ogrenci.sinif}.
                                    SINIF ÖĞRENCİ GELİŞİM PLANI
                                  </h4>
                                  <h2
                                    style={{
                                      fontSize: `${fontSize + 2}px`,
                                      fontWeight: 'bold',
                                      marginBottom: '20px',
                                    }}
                                  >
                                    {ogrenci.numara} -{' '}
                                    {ogrenci.ad.toUpperCase()}{' '}
                                    {ogrenci.soyad.toUpperCase()}
                                  </h2>
                                </div>

                                <table className="w-full border-collapse table-fixed">
                                  <thead>
                                    <tr className={t.tableHeader}>
                                      <th
                                        className={`border ${t.border} px-2 py-2 ${t.text}`}
                                        style={{
                                          fontSize: `${fontSize}px`,
                                          width: '10%',
                                        }}
                                      >
                                        Sıra
                                      </th>
                                      <th
                                        className={`border ${t.border} px-4 py-2 ${t.text}`}
                                        style={{
                                          fontSize: `${fontSize}px`,
                                          width: '40%',
                                        }}
                                      >
                                        1. Dönem Yapılacak İş ve İşlemler
                                      </th>
                                      <th
                                        className={`border ${t.border} px-2 py-2 ${t.text}`}
                                        style={{
                                          fontSize: `${fontSize}px`,
                                          width: '10%',
                                        }}
                                      >
                                        Sıra
                                      </th>
                                      <th
                                        className={`border ${t.border} px-4 py-2 ${t.text}`}
                                        style={{
                                          fontSize: `${fontSize}px`,
                                          width: '40%',
                                        }}
                                      >
                                        2. Dönem Yapılacak İş ve İşlemler
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {Array.from({ length: 18 }).map((_, i) => {
                                      const konu1 = plan.donem1[i] || '';
                                      const konu2 = plan.donem2[i] || '';
                                      if (!konu1.trim() && !konu2.trim())
                                        return null;
                                      return (
                                        <tr key={i} className={t.tableRow}>
                                          <td
                                            className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                                            style={{
                                              fontSize: `${fontSize}px`,
                                            }}
                                          >
                                            {i + 1}
                                          </td>
                                          <td
                                            className={`border ${t.border} px-4 py-2 ${t.text}`}
                                            style={{
                                              fontSize: `${fontSize}px`,
                                              whiteSpace: 'pre-wrap',
                                            }}
                                          >
                                            {konu1}
                                          </td>
                                          <td
                                            className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                                            style={{
                                              fontSize: `${fontSize}px`,
                                            }}
                                          >
                                            {i + 1}
                                          </td>
                                          <td
                                            className={`border ${t.border} px-4 py-2 ${t.text}`}
                                            style={{
                                              fontSize: `${fontSize}px`,
                                              whiteSpace: 'pre-wrap',
                                            }}
                                          >
                                            {konu2}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>

                                <div className="mt-8 signature-section">
                                  <div className="grid grid-cols-3 gap-4 items-start text-center">
                                    <div>
                                      <div
                                        className={`font-bold ${t.text} mb-2`}
                                        style={{
                                          fontSize: `${fontSize + 1}px`,
                                        }}
                                      >
                                        {(() => {
                                          if (companies && ogrenci.isletmeId) {
                                            const company = companies.find(
                                              (c) => c.id === ogrenci.isletmeId
                                            );
                                            return company
                                              ? company.ad.toUpperCase()
                                              : '...........................';
                                          }
                                          return '...........................';
                                        })()}
                                      </div>
                                      <div
                                        className={`${t.text}`}
                                        style={{
                                          fontSize: `${fontSize - 1}px`,
                                        }}
                                      >
                                        İŞLETME YETKİLİSİ
                                      </div>
                                    </div>
                                    <div>
                                      <div
                                        className={`font-bold ${t.text} mb-2`}
                                        style={{
                                          fontSize: `${fontSize + 1}px`,
                                        }}
                                      >
                                        {kullaniciAdi.toUpperCase()}
                                      </div>
                                      <div
                                        className={`${t.text}`}
                                        style={{
                                          fontSize: `${fontSize - 1}px`,
                                        }}
                                      >
                                        KOOR. ÖĞRT.
                                      </div>
                                    </div>
                                    <div>
                                      <div
                                        className={`font-bold ${t.text} mb-2`}
                                        style={{
                                          fontSize: `${fontSize + 1}px`,
                                        }}
                                      >
                                        {koordinatorMudurYardimcisi
                                          ? koordinatorMudurYardimcisi.toUpperCase()
                                          : ''}
                                      </div>
                                      <div
                                        className={`${t.text}`}
                                        style={{
                                          fontSize: `${fontSize - 1}px`,
                                        }}
                                      >
                                        KOOR. MD. YARD.
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          } else {
                            return (
                              <div
                                className={`text-center py-20 ${t.textSecondary}`}
                                style={{ fontSize: `${fontSize + 2}px` }}
                              >
                                ⚠️ Bu öğrencinin dalı için plan bulunamadı
                              </div>
                            );
                          }
                        })()
                      ) : (
                        <div
                          className={`text-center py-20 ${t.textSecondary}`}
                          style={{ fontSize: `${fontSize + 2}px` }}
                        >
                          ← Sol taraftan öğrenci seçin
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div
          className={`${t.card} rounded-lg border ${t.border} p-6 max-w-7xl mx-auto`}
        >
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={handleGoBack}
              className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
              style={{ fontSize: `${fontSize}px` }}
            >
             Geri
            </button>
            <h3
              className={`font-bold ${t.text}`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              📝 {dallar.find((d) => d.id === parseInt(selectedDal))?.ad} -{' '}
              {selectedSinif}. Sınıf
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                🗑️ Planı Sil
              </button>
              <button
                onClick={handleGoBack}
                className={`px-6 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
                style={{ fontSize: `${fontSize}px` }}
              >
                ✕ İptal
              </button>
              <button
                onClick={handleSave}
                className={`px-6 py-2 rounded ${t.button} flex items-center gap-2`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Save size={20} /> Kaydet
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-6">
            <div>
              <h3
                className="font-bold mb-4 text-center dark:bg-blue-900 py-2 rounded"
                style={{
                  fontSize: `${fontSize + 2}px`,
                  backgroundColor: theme === 'light' ? '#DBEAFE' : '',
                  color: theme === 'light' ? '#111827' : '#ffffff',
                }}
              >
                1. DÖNEM
              </h3>
              <div className="space-y-3">
                {currentPlan.donem1.map((konu, index) => (
                  <textarea
                    key={index}
                    id={`donem1-${index}`}
                    value={konu}
                    onChange={(e) =>
                      handleKonuChange('donem1', index, e.target.value)
                    }
                    onKeyDown={(e) => handleKeyDown(e, 'donem1', index)}
                    placeholder={`${index + 1}. hafta konusunu giriniz...`}
                    className={`w-full px-3 py-2 rounded border ${t.input} resize-none`}
                    style={{ fontSize: `${fontSize}px`, minHeight: '60px' }}
                    rows={2}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3
                className="font-bold mb-4 text-center dark:bg-green-900 py-2 rounded"
                style={{
                  fontSize: `${fontSize + 2}px`,
                  backgroundColor: theme === 'light' ? '#D1FAE5' : '',
                  color: theme === 'light' ? '#111827' : '#ffffff',
                }}
              >
                2. DÖNEM
              </h3>
              <div className="space-y-3">
                {currentPlan.donem2.map((konu, index) => (
                  <textarea
                    key={index}
                    id={`donem2-${index}`}
                    value={konu}
                    onChange={(e) =>
                      handleKonuChange('donem2', index, e.target.value)
                    }
                    onKeyDown={(e) => handleKeyDown(e, 'donem2', index)}
                    placeholder={`${index + 1}. hafta konusunu giriniz...`}
                    className={`w-full px-3 py-2 rounded border ${t.input} resize-none`}
                    style={{ fontSize: `${fontSize}px`, minHeight: '60px' }}
                    rows={2}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={handleGoBack}
              className={`px-8 py-3 rounded-lg ${t.buttonSecondary} flex items-center gap-2`}
              style={{ fontSize: `${fontSize}px` }}
            >
              ✕ İptal
            </button>
            <button
              onClick={handleSave}
              className={`px-8 py-3 rounded-lg ${t.button} flex items-center gap-2`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Save size={20} /> Planı Kaydet
            </button>
          </div>

          {/* Silme Onay Modal'ı */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div
                className={`${t.card} rounded-lg p-6 max-w-md mx-4 shadow-2xl`}
              >
                <h3
                  className={`font-bold ${t.text} mb-4 text-center`}
                  style={{ fontSize: `${fontSize + 4}px` }}
                >
                  ⚠️ Emin misiniz?
                </h3>
                <p
                  className={`${t.text} mb-6 text-center`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <strong>
                    {dallar.find((d) => d.id === parseInt(selectedDal))?.ad} -{' '}
                    {selectedSinif}. Sınıf
                  </strong>{' '}
                  planının tüm içeriği silinecek!
                  <br />
                  <br />
                  Bu işlem geri alınamaz.
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className={`px-6 py-3 rounded-lg ${t.buttonSecondary} flex items-center gap-2`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    ✕ Vazgeç <span className="text-xs opacity-70">(Esc)</span>
                  </button>
                  <button
                    onClick={handleDeletePlan}
                    className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    🗑️ Evet, Sil{' '}
                    <span className="text-xs opacity-70">(Enter)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GelisimPlaniModule;

// Toast animasyonu için stil
const style = document.createElement('style');
style.textContent = `
  @keyframes slide-in {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  .animate-slide-in {
    animation: slide-in 0.3s ease-out;
  }
`;
if (
  typeof document !== 'undefined' &&
  !document.getElementById('toast-animation')
) {
  style.id = 'toast-animation';
  document.head.appendChild(style);
}
