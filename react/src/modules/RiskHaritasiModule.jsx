import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Save,
  Download,
  Printer,
  AlertTriangle,
  CheckSquare,
  Square,
  Users,
  FileText,
  Search,
} from 'lucide-react';

const RiskHaritasiModule = ({
  theme = 'light',
  fontSize = 14,
  students = [],
  dallar = [],
  okulAdi = '',
  egitimYili = '',
  alanAdi = '',
  initialSinif = null,
  onNavigate,
}) => {
  // 🔍 DEBUG - SONRA SİLİNECEK
  console.log('========== RİSK HARİTASI MODÜLÜ AÇILDI ==========');
  console.log('Students:', students);
  console.log('Students length:', students?.length);
  console.log('Dallar:', dallar);
  console.log('Theme:', theme);
  console.log('Initial Sınıf:', initialSinif);
  console.log('================================================');

  const [selectedSinif, setSelectedSinif] = useState(initialSinif);
  const [activeTab, setActiveTab] = useState('giris'); // 'giris' veya 'liste'
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [riskData, setRiskData] = useState({});
  const [toast, setToast] = useState(null);
  const [subeAdi, setSubeAdi] = useState(''); // 👈 YENİ - Şube adı

  // Risk kriterleri (37 madde - PDF'deki sıraya göre)
  const riskKriterleri = [
    'Anne En Fazla İlkokul Mezunu',
    'Baba En Fazla İlkokul Mezunu',
    'Tek Çocuk Olan',
    '5 Ve Üstü Kardeşi Olan',
    'Anne Ve Babası Ayrı Yaşayan',
    'Anne Ve Babası Boşanmış Olan',
    'Yalnızca Annesi İle Yaşayan',
    'Yalnızca Babası İle Yaşayan',
    'Annesi Hayatta Olmayan',
    'Babası Hayatta Olmayan',
    'Anne Ve Babası Hayatta Olmayan',
    'Şehit Çocuğu',
    'Yalnızca Büyükanne/Büyükbaba İle Yaşayan',
    'Yalnızca Diğer Akrabalarıyla Yaşayan',
    'Koruyucu Aile Gözetiminde Olan',
    'Sevgi Evlerinde Kalan',
    'Sosyal Hizmetler Çocuk Esirgeme Kurumunda Kalan',
    'Ailesinde Süreğen Hastalığı Olan',
    'Ailesinde Ruhsal Hastalığı Olan',
    'Ailesinde Bağımlı Bireyler Bulunan(Alkol/Madde)',
    'Ailesinde Cezai Hükümlü Bulunan',
    'Ailesi Mevsimlik İşçi Olan',
    'Aile İçi Şiddete Maruz Kalan',
    'Özel Yetenekli Tanısı Olan',
    'Yetersizlik Alanında Özel Eğitim Raporu Olan',
    'Süreğen Hastalığı Olan',
    'Ruhsal Hastalığı Olan',
    'Danışmanlık Tedbir Kararı Olan',
    'Eğitim Tedbir Kararı Olan',
    'Maddi Sıkıntı Yaşayan',
    'Sürekli Devamsız Olan',
    'Bir İşte Çalışan',
    'Akademik Başarısı Düşük Olan',
    'Riskli Akran Gurubuna Dahil Olan',
    'Kendisinde Madde Bağımlılığı Durumu Olan',
    'Yabancı Uyruklu Öğrenci',
    'Diğer',
  ];

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          input: 'bg-white border-gray-300 text-gray-900',
          tableHeader: 'bg-gray-100',
          accent: 'bg-blue-50 border-blue-200',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          tableHeader: 'bg-gray-700',
          accent: 'bg-gray-700 border-gray-600',
        };

  // LocalStorage'dan veri yükle
  useEffect(() => {
    const saved = localStorage.getItem('riskHaritasiData');
    if (saved) {
      setRiskData(JSON.parse(saved));
    }

    // Şube adını yükle
    const savedSube = localStorage.getItem(`riskHaritasiSube_${selectedSinif}`);
    if (savedSube) {
      setSubeAdi(savedSube);
    }
  }, [selectedSinif]);

  // Veri değiştiğinde kaydet
  useEffect(() => {
    if (Object.keys(riskData).length > 0) {
      localStorage.setItem('riskHaritasiData', JSON.stringify(riskData));
    }
  }, [riskData]);

  // Şube adı değiştiğinde kaydet
  useEffect(() => {
    if (selectedSinif) {
      localStorage.setItem(`riskHaritasiSube_${selectedSinif}`, subeAdi);
    }
  }, [subeAdi, selectedSinif]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Seçili sınıftaki öğrencileri filtrele
  const filteredStudents = selectedSinif
    ? students.filter((s) => s.sinif === selectedSinif)
    : [];

  // Öğrenci için risk verisi al veya başlat
  const getStudentRiskData = (studentId) => {
    if (!riskData[studentId]) {
      return riskKriterleri.map(() => false);
    }
    return riskData[studentId];
  };

  // Risk verisini güncelle
  const updateRiskData = (studentId, index, value) => {
    setRiskData((prev) => {
      const studentData = prev[studentId] || riskKriterleri.map(() => false);
      const newData = [...studentData];
      newData[index] = value;
      return {
        ...prev,
        [studentId]: newData,
      };
    });
  };

  // Öğrenci için toplam risk sayısı
  const getStudentRiskCount = (studentId) => {
    const data = getStudentRiskData(studentId);
    return data.filter((r) => r).length;
  };

  // Tüm kriterler için toplam sayılar
  const getTotalForCriterion = (index) => {
    return filteredStudents.filter((student) => {
      const data = getStudentRiskData(student.id);
      return data[index];
    }).length;
  };

  // PDF Export
  const handlePDFExport = () => {
    showToast('📄 PDF oluşturuluyor...');

    const style = document.createElement('style');
    style.id = 'print-style-risk';
    style.innerHTML = `
      @media print {
        @page {
          size: A4 landscape;
          margin: 1cm 0.5cm 0.5cm 0.5cm;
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
          background-color: #fff !important;
          border: none !important;
          box-shadow: none !important;
        }
        
        .no-print {
          display: none !important;
        }
        
        body {
          background-color: #fff !important;
        }
        
        * {
          background-color: #fff !important;
          color: #000 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          box-shadow: none !important;
          border-radius: 0 !important;
        }
        
        .overflow-x-auto {
          overflow: visible !important;
          width: 100% !important;
          border: none !important;
        }
        
        .card, .rounded-lg, .rounded-xl, [class*="rounded"] {
          border: none !important;
          box-shadow: none !important;
          border-radius: 0 !important;
        }
        
        table {
          width: 100% !important;
          border-collapse: collapse !important;
          font-size: 10px !important;
          background-color: #fff !important;
          table-layout: fixed !important;
        }
        
        th, td {
          border: 1px solid #000 !important;
          padding: 2px 3px !important;
          text-align: center !important;
          color: #000 !important;
          background-color: #fff !important;
        }
        
        th {
          background-color: #f3f4f6 !important;
          font-weight: bold !important;
          font-size: 10px !important;
          color: #000 !important;
        }
        
        td:nth-child(1), th:nth-child(1) {
          width: 35px !important;
        }
        
        td:nth-child(2), th:nth-child(2) {
          width: 55px !important;
        }
        
        td:nth-child(3), th:nth-child(3) {
          width: 110px !important;
          text-align: left !important;
          padding-left: 5px !important;
        }
        
        td:nth-child(n+4), th:nth-child(n+4) {
          width: calc((100% - 200px) / 37) !important;
          max-width: 20px !important;
          overflow: hidden !important;
          text-overflow: clip !important;
        }
        
        .rotate-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          transform: rotate(180deg);
          white-space: nowrap;
          font-size: 8px !important;
          line-height: 1.1 !important;
          padding: 2px 0 !important;
          color: #000 !important;
          background-color: #fff !important;
          display: block !important;
        }
        
        h2, h3, h4 {
          color: #000 !important;
          text-align: center !important;
          margin: 1mm 0 !important;
          padding: 0 !important;
          line-height: 1.2 !important;
          background-color: #fff !important;
        }
        
        h2 {
          font-size: 11px !important;
        }
        
        h3 {
          font-size: 10px !important;
        }
        
        h4 {
          font-size: 9px !important;
        }
        
        .text-center.mb-6 {
          margin-bottom: 2mm !important;
        }
        
        ::-webkit-scrollbar {
          display: none !important;
        }
        
        .dark, [class*="dark:"], [class*="bg-gray"], [class*="bg-blue"] {
          background-color: #fff !important;
          color: #000 !important;
        }
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById('print-style-risk');
        if (styleElement) styleElement.remove();
      }, 500);
    }, 300);
  };

  // Sınıf seçim ekranı
  if (!selectedSinif) {
    return (
      <div className={`min-h-screen ${t.bg} p-6`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <AlertTriangle
              className={`mx-auto mb-4 text-orange-500`}
              size={fontSize + 32}
            />
            <h1
              className={`font-bold ${t.text} mb-3`}
              style={{ fontSize: `${fontSize + 12}px` }}
            >
              Risk Haritası
            </h1>
            <p
              className={`${t.textSecondary}`}
              style={{ fontSize: `${fontSize + 2}px` }}
            >
              Öğrenci risk değerlendirme ve takip sistemi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['9', '10', '11', '12'].map((sinif) => {
              const sinifOgrencileri = students.filter(
                (s) => s.sinif === sinif
              );
              const riskliOgrenciSayisi = sinifOgrencileri.filter(
                (s) => getStudentRiskCount(s.id) > 0
              ).length;

              return (
                <button
                  key={sinif}
                  onClick={() => {
                    setSelectedSinif(sinif);
                    setActiveTab('giris');
                  }}
                  className={`${t.card} rounded-xl p-6 border ${t.border} ${t.hover} transition-all`}
                >
                  <FileText
                    className={`mx-auto mb-3 ${t.textSecondary}`}
                    size={fontSize + 24}
                  />
                  <h3
                    className={`font-bold text-center ${t.text} mb-2`}
                    style={{ fontSize: `${fontSize + 4}px` }}
                  >
                    {sinif}. Sınıf
                  </h3>
                  <div
                    className={`text-center ${t.textSecondary} mb-2`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    {sinifOgrencileri.length} öğrenci
                  </div>
                  {riskliOgrenciSayisi > 0 && (
                    <div
                      className="text-center text-orange-600 font-bold flex items-center justify-center gap-1"
                      style={{ fontSize: `${fontSize - 1}px` }}
                    >
                      <AlertTriangle size={14} />
                      {riskliOgrenciSayisi} öğrencide risk kaydı var
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Ana modül içeriği
  return (
    <div className={`min-h-screen ${t.bg} p-6`}>
      {toast && (
        <div className="fixed top-4 right-4 z-50">
          <div
            className={`px-6 py-4 rounded-lg shadow-xl ${
              toast.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
            } text-white font-semibold`}
            style={{ fontSize: `${fontSize}px` }}
          >
            {toast.message}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Üst Bar */}
        <div className="flex items-center justify-between mb-6 no-print">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                onNavigate('rehberlik');
              }}
              className={`px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <ChevronLeft className="inline" size={18} /> Rehberlik'e Dön
            </button>
            <div>
              <h2
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 6}px` }}
              >
                {selectedSinif}. Sınıf Risk Haritası
              </h2>
              <p
                className={t.textSecondary}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                {filteredStudents.length} öğrenci
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Şube Adı Input - Sadece Toplu Liste'de */}
            {activeTab === 'liste' && (
              <div className="flex items-center gap-2">
                <label
                  className={`${t.text} font-semibold whitespace-nowrap`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Şube Adı:
                </label>
                <input
                  type="text"
                  value={subeAdi}
                  onChange={(e) => setSubeAdi(e.target.value.toUpperCase())}
                  placeholder="Örn: A, B, E"
                  maxLength="3"
                  className={`px-3 py-2 rounded-lg border ${t.input} w-20`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
            )}

            <button
              onClick={() =>
                showToast('✅ Veriler otomatik kaydedildi!', 'success')
              }
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Save size={18} />
              Kaydet
            </button>
            {activeTab === 'liste' && (
              <>
                <button
                  onClick={handlePDFExport}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Download size={18} />
                  PDF İndir
                </button>
                <button
                  onClick={handlePDFExport}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Printer size={18} />
                  Yazdır
                </button>
              </>
            )}
          </div>
        </div>

        {/* Tab Seçimi */}
        <div
          className={`${t.card} rounded-lg border ${t.border} p-4 mb-6 no-print`}
        >
          <div className="flex gap-4">
            <button
              onClick={() => {
                setActiveTab('giris');
                setSelectedStudent(null);
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'giris' ? t.button : t.buttonSecondary
              }`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Users size={20} />
              Öğrenci Seçimi ve Risk Girişi
            </button>
            <button
              onClick={() => setActiveTab('liste')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'liste' ? t.button : t.buttonSecondary
              }`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <FileText size={20} />
              Toplu Liste / Tablo
            </button>
          </div>
        </div>

        {/* İçerik */}
        {activeTab === 'giris' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sol Taraf - Öğrenci Listesi */}
            <div className={`${t.card} rounded-lg border ${t.border} p-4`}>
              <h3
                className={`font-bold ${t.text} mb-4`}
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                Öğrenci Seçin
              </h3>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredStudents.map((student) => {
                  const riskCount = getStudentRiskCount(student.id);
                  const dal = dallar.find((d) => d.id === student.dalId);
                  return (
                    <button
                      key={student.id}
                      onClick={() => setSelectedStudent(student)}
                      className={`w-full text-left p-3 rounded-lg border ${
                        selectedStudent?.id === student.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                          : t.border
                      } ${t.hover} transition-all`}
                    >
                      <div
                        className={`font-bold ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {student.ad} {student.soyad}
                      </div>
                      <div
                        className={t.textSecondary}
                        style={{ fontSize: `${fontSize - 2}px` }}
                      >
                        {student.numara} • {dal?.ad || '-'}
                      </div>
                      {riskCount > 0 && (
                        <div
                          className="mt-1 text-orange-600 font-semibold flex items-center gap-1"
                          style={{ fontSize: `${fontSize - 2}px` }}
                        >
                          <AlertTriangle size={12} />
                          {riskCount} risk faktörü
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sağ Taraf - Risk Kriterleri */}
            <div
              className={`lg:col-span-2 ${t.card} rounded-lg border ${t.border} p-6`}
            >
              {selectedStudent ? (
                <>
                  <div className="mb-6 pb-4 border-b border-gray-300 dark:border-gray-600">
                    <h3
                      className={`font-bold ${t.text} mb-2`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      {selectedStudent.ad} {selectedStudent.soyad}
                    </h3>
                    <p
                      className={t.textSecondary}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {selectedStudent.numara} •{' '}
                      {dallar.find((d) => d.id === selectedStudent.dalId)?.ad ||
                        '-'}
                    </p>
                    <div
                      className={`mt-2 inline-block px-3 py-1 rounded-full ${
                        getStudentRiskCount(selectedStudent.id) === 0
                          ? 'bg-green-100 text-green-800'
                          : getStudentRiskCount(selectedStudent.id) <= 3
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    >
                      <strong>{getStudentRiskCount(selectedStudent.id)}</strong>{' '}
                      risk faktörü
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto">
                    {riskKriterleri.map((kriter, index) => {
                      const isChecked = getStudentRiskData(selectedStudent.id)[
                        index
                      ];
                      return (
                        <button
                          key={index}
                          onClick={() =>
                            updateRiskData(
                              selectedStudent.id,
                              index,
                              !isChecked
                            )
                          }
                          className={`flex items-start gap-3 p-3 rounded-lg border ${t.border} ${t.hover} text-left transition-all`}
                        >
                          <div className="mt-1">
                            {isChecked ? (
                              <CheckSquare
                                className="text-blue-600"
                                size={20}
                              />
                            ) : (
                              <Square className={t.textSecondary} size={20} />
                            )}
                          </div>
                          <span
                            className={`${t.text} flex-1`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            {kriter}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <AlertTriangle
                    className={`mx-auto mb-4 ${t.textSecondary}`}
                    size={48}
                  />
                  <p
                    className={t.textSecondary}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    Lütfen sol taraftan bir öğrenci seçin
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Toplu Liste Tablosu
          <div
            className={`${t.card} rounded-lg border ${t.border} p-6 print-content`}
          >
            {/* Başlık - Sadece yazdırmada görünür */}
            <div
              className="text-center mb-6 print-only"
              style={{ display: 'none' }}
            >
              <h2
                className="font-bold"
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                {okulAdi.toUpperCase()}
              </h2>
              <h3
                className="font-bold mt-2"
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI
              </h3>
              <h4
                className="font-bold mt-2"
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                {alanAdi.toUpperCase()} ALANI {selectedSinif}
                {subeAdi ? ` ${subeAdi}` : '.'} SINIF{subeAdi ? 'I' : ''} RİSK
                HARİTASI
              </h4>
            </div>

            <div className="overflow-x-auto">
              <table
                className="w-full border-collapse"
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                <thead>
                  <tr className={t.tableHeader}>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ minWidth: '50px' }}
                    >
                      SIRA NO
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ minWidth: '80px' }}
                    >
                      SINIFI ve OKUL NO
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ minWidth: '150px' }}
                    >
                      ÖĞRENCİNİN ADI SOYADI
                    </th>
                    {riskKriterleri.map((kriter, index) => (
                      <th
                        key={index}
                        className={`border ${t.border} px-1 py-2 ${t.text}`}
                        style={{
                          minWidth: '25px',
                          maxWidth: '30px',
                          fontSize: '7px',
                          lineHeight: '1.2',
                        }}
                      >
                        <div className="rotate-text">{kriter}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, idx) => {
                    const studentData = getStudentRiskData(student.id);
                    return (
                      <tr key={student.id}>
                        <td
                          className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                        >
                          {idx + 1}
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                        >
                          {student.sinif} - {student.numara}
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text}`}
                        >
                          {student.ad} {student.soyad}
                        </td>
                        {studentData.map((isChecked, kriterIndex) => (
                          <td
                            key={kriterIndex}
                            className={`border ${t.border} px-1 py-2 text-center ${t.text}`}
                          >
                            {isChecked ? 'X' : ''}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                  {/* TOPLAM Satırı */}
                  <tr
                    className="font-bold"
                    style={{
                      backgroundColor:
                        theme === 'light' ? '#f9fafb' : '#1f2937',
                    }}
                  >
                    <td
                      colSpan="3"
                      className={`border ${t.border} px-2 py-2 text-center`}
                      style={{
                        backgroundColor:
                          theme === 'light' ? '#f9fafb' : '#1f2937',
                        color: theme === 'light' ? '#000' : '#fff',
                      }}
                    >
                      TOPLAM
                    </td>
                    {riskKriterleri.map((_, index) => (
                      <td
                        key={index}
                        className={`border ${t.border} px-1 py-2 text-center`}
                        style={{
                          backgroundColor:
                            theme === 'light' ? '#f9fafb' : '#1f2937',
                          color: theme === 'light' ? '#000' : '#fff',
                        }}
                      >
                        {getTotalForCriterion(index)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media print {
          .print-only {
            display: block !important;
          }
          .rotate-text {
            writing-mode: vertical-rl;
            text-orientation: mixed;
            transform: rotate(180deg);
            white-space: nowrap;
            max-width: 20px;
            font-size: 7px;
            line-height: 1;
          }
        }
        @media screen {
          .rotate-text {
            writing-mode: vertical-rl;
            text-orientation: mixed;
            transform: rotate(180deg);
            white-space: nowrap;
            font-size: 7px;
            line-height: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default RiskHaritasiModule;
