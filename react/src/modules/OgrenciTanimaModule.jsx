import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Save,
  Download,
  Printer,
  User,
  Plus,
  Trash2,
} from 'lucide-react';

const OgrenciTanimaModule = ({
  theme,
  fontSize,
  students = [],
  dallar = [],
  initialSinif = null,
  okulAdi = '',
  egitimYili = '',
  alanAdi = '',
  setActiveTab = () => {},
}) => {
  const [selectedSinif, setSelectedSinif] = useState(initialSinif);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [toast, setToast] = useState(null);

  // Tema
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
          label: 'text-gray-700',
          sectionBg: 'bg-gray-50',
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
          label: 'text-gray-300',
          sectionBg: 'bg-gray-700',
        };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // initialSinif değiştiğinde index'i sıfırla
  useEffect(() => {
    setCurrentStudentIndex(0);
  }, [initialSinif]);

  // Sınıfa göre öğrencileri filtrele
  const filteredStudents = selectedSinif
    ? students.filter((s) => s.sinif === selectedSinif)
    : [];

  const currentStudent = filteredStudents[currentStudentIndex];

  // Form verilerini LocalStorage'dan yükle
  useEffect(() => {
    if (currentStudent) {
      const savedData = localStorage.getItem(
        `ogrenciTanima_${currentStudent.id}`
      );
      if (savedData) {
        setFormData(JSON.parse(savedData));
      } else {
        // Dal adını bul
        const dal = dallar.find((d) => d.id === currentStudent.dalId);
        const dalAdi = dal ? dal.ad : '';

        // Öğrenci bilgilerini otomatik doldur
        setFormData({
          adSoyad: `${currentStudent.ad} ${currentStudent.soyad}`,
          numara: currentStudent.numara,
          sinif: currentStudent.sinif,
          dalAdi: dalAdi,
          cinsiyet: '',
          dogumTarihiYeri: '',
          telefonAnne: '',
          telefonBaba: '',
          telefonKendi: '',
          evAdresi: '',
          // Anne bilgileri
          anneAdSoyad: '',
          anneDogumYeriTarihi: '',
          anneOzUvey: 'Öz',
          anneSagVefat: 'Sağ',
          anneEngel: '',
          anneEgitim: '',
          anneMeslek: '',
          anneAylikGelir: '',
          // Baba bilgileri
          babaAdSoyad: '',
          babaDogumYeriTarihi: '',
          babaOzUvey: 'Öz',
          babaSagVefat: 'Sağ',
          babaEngel: '',
          babaEgitim: '',
          babaMeslek: '',
          babaAylikGelir: '',
          // Kardeşler - BOŞ BAŞLA
          kardesler: [],
          // Diğer bilgiler
          ilacCihaz: '',
          etkileyenOlay: '',
          surekliHastalik: '',
          annebabaYasiyorMu: 'Evet',
          anneYenidenEvliMi: 'Hayır',
          babaYenidenEvliMi: 'Hayır',
          kimleKaliyor: 'Anne ve Baba',
          kimleKaliyorDigerAciklama: '',
          gecimiKim: '',
          aylikGelir: '',
          evKiraMi: 'Kendimizin',
          evIsınma: 'Kaloriferli',
          evdeDigerBireyler: '',
          montBeden: '',
          kazakBeden: '',
          pantolonBeden: '',
          ayakkabiNumara: '',
          ozelKonu: '',
          sinifSorunlari: '',
        });
      }
    }
  }, [currentStudent]);

  // Form değişikliği
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // Kardeş bilgisi değişikliği
  const handleKardesChange = (index, field, value) => {
    const newKardesler = [...formData.kardesler];
    newKardesler[index] = { ...newKardesler[index], [field]: value };
    setFormData({ ...formData, kardesler: newKardesler });
  };

  // Kardeş ekleme
  const handleAddKardes = () => {
    setFormData({
      ...formData,
      kardesler: [
        ...formData.kardesler,
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
      ],
    });
  };

  // Kardeş silme
  const handleRemoveKardes = (index) => {
    const newKardesler = formData.kardesler.filter((_, i) => i !== index);
    setFormData({ ...formData, kardesler: newKardesler });
  };

  // Kaydet
  const handleSave = (silent = false) => {
    if (currentStudent && formData) {
      localStorage.setItem(
        `ogrenciTanima_${currentStudent.id}`,
        JSON.stringify(formData)
      );
      if (!silent) {
        showToast('Form kaydedildi!', 'success');
      }
    } else {
      console.error('Kaydet hatası:', { currentStudent, formData });
      if (!silent) {
        showToast('Kayıt yapılamadı!', 'error');
      }
    }
  };

  // Önceki öğrenci
  const handlePrevStudent = () => {
    if (currentStudentIndex > 0) {
      handleSave(true); // Sessiz kaydet
      setCurrentStudentIndex(currentStudentIndex - 1);
    }
  };

  // Sonraki öğrenci
  const handleNextStudent = () => {
    if (currentStudentIndex < filteredStudents.length - 1) {
      handleSave(true); // Sessiz kaydet
      setCurrentStudentIndex(currentStudentIndex + 1);
    }
  };

  // Klavye ile navigasyon
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        handlePrevStudent();
      } else if (e.key === 'ArrowRight') {
        handleNextStudent();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStudentIndex, filteredStudents.length]);

  // PDF Export - Dolu Form
  const handlePDFExport = () => {
    handleSave();
    showToast('📄 PDF oluşturuluyor...');

    // Kardeş sayısına göre dinamik padding/margin hesaplama
    const kardesCount = formData.kardesler ? formData.kardesler.length : 0;
    let tablePadding = '4px';
    let tableMargin = '4px 0';
    let sectionMargin = '8px';

    // 5 kardeşe kadar orantılı azaltma yap
    if (kardesCount > 0 && kardesCount <= 5) {
      // Her kardeş satırı yaklaşık 20px yükseklik ekliyor (padding dahil)
      const kardesSatirYuksekligi = 20;
      const toplamKardesYukseklik = kardesCount * kardesSatirYuksekligi;

      // Toplam padding/margin alanından orantılı azaltma
      // Tablolarda padding azaltma
      const yeniTablePadding = Math.max(1, 4 - toplamKardesYukseklik / 50);
      tablePadding = `${yeniTablePadding}px`;

      // Tablo margin'larını azalt
      const yeniTableMargin = Math.max(2, 4 - toplamKardesYukseklik / 60);
      tableMargin = `${yeniTableMargin}px 0`;

      // Section margin'ları azalt
      const yeniSectionMargin = Math.max(4, 8 - toplamKardesYukseklik / 40);
      sectionMargin = `${yeniSectionMargin}px`;
    }

    const style = document.createElement('style');
    style.id = 'print-style-ogrenci-tanima';
    style.innerHTML = `
    @media print {
      @page {
        size: A4 portrait;
        margin: 10mm 5mm 5mm 5mm;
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
        border: none !important;
        padding: 0 !important;
      }
      .print-content h2,
      .print-content h3,
      .print-content h4 {
        font-size: 12px !important;
        margin-bottom: 2px !important;
        text-align: center;
        font-weight: bold;
      }
      .print-content .print-section {
        margin-bottom: ${sectionMargin} !important;
        padding: 6px !important;
      }
      .print-content input,
      .print-content textarea,
      .print-content select {
        font-size: 8px !important;
        padding: 2px 4px !important;
        border: 1px solid #000 !important;
        background: white !important;
      }
      .print-content label {
        font-size: 8px !important;
        margin-bottom: 2px !important;
      }
      .print-content .grid {
        gap: 4px !important;
      }
      
      /* Tablo stili - Dinamik padding ve margin */
      .print-content table {
        font-size: 12px !important;
        border-collapse: collapse !important;
        width: 100% !important;
        margin: ${tableMargin} !important;
      }
      .print-content table th,
      .print-content table td {
        padding: ${tablePadding} !important;
        border: 1px solid #000 !important;
      }
      .print-content table th {
        font-weight: bold !important;
        background: #f0f0f0 !important;
      }
      
      /* Kardeş tablosu satır yüksekliği */
      .print-content table tbody tr {
        height: auto !important;
      }
      
      .no-print {
        display: none !important;
      }
      .print-only {
        display: block !important;
      }
    }
  `;
    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById(
          'print-style-ogrenci-tanima'
        );
        if (styleElement) styleElement.remove();
      }, 500);
    }, 300);
  };

  // Boş Form Yazdırma
  const handleBlankFormPrint = () => {
    showToast('📄 Boş form oluşturuluyor...');

    // Geçici boş form verisi oluştur (sadece temel bilgiler dolu)
    const originalFormData = { ...formData };
    const blankData = {
      adSoyad: formData.adSoyad || '',
      numara: formData.numara || '',
      sinif: formData.sinif || '',
      dalAdi: formData.dalAdi || '',
      cinsiyet: '',
      dogumTarihiYeri: '',
      telefonAnne: '',
      telefonBaba: '',
      telefonKendi: '',
      evAdresi: '',
      anneAdSoyad: '',
      anneDogumYeriTarihi: '',
      anneOzUvey: '',
      anneSagVefat: '',
      anneEngel: '',
      anneEgitim: '',
      anneMeslek: '',
      anneAylikGelir: '',
      babaAdSoyad: '',
      babaDogumYeriTarihi: '',
      babaOzUvey: '',
      babaSagVefat: '',
      babaEngel: '',
      babaEgitim: '',
      babaMeslek: '',
      babaAylikGelir: '',
      kardesler: [
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
        {
          adSoyad: '',
          yas: '',
          cinsiyet: '',
          ozUvey: '',
          sinif: '',
          evliBekar: '',
          meslek: '',
        },
      ],
      ilacCihaz: '',
      etkileyenOlay: '',
      surekliHastalik: '',
      annebabaYasiyorMu: '',
      anneYenidenEvliMi: '',
      babaYenidenEvliMi: '',
      kimleKaliyor: '',
      kimleKaliyorDigerAciklama: '',
      gecimiKim: '',
      aylikGelir: '',
      evKiraMi: '',
      evIsınma: '',
      evdeDigerBireyler: '',
      montBeden: '',
      kazakBeden: '',
      pantolonBeden: '',
      ayakkabiNumara: '',
      ozelKonu: '',
      sinifSorunlari: '',
    };

    setFormData(blankData);

    const style = document.createElement('style');
    style.id = 'print-style-blank-form';
    style.innerHTML = `
      @media print {
        @page {
          size: A4 portrait;
          margin: 10mm 5mm 5mm 5mm;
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
          border: none !important;
          padding: 0 !important;
        }
        .print-content h2,
        .print-content h3,
        .print-content h4 {
          font-size: 12px !important;
          margin-bottom: 2px !important;
          text-align: center;
          font-weight: bold;
        }
        .print-content .print-section {
          margin-bottom: 8px !important;
          padding: 6px !important;
        }
        .print-content input,
        .print-content textarea,
        .print-content select {
          font-size: 8px !important;
          padding: 2px 4px !important;
          border: 1px solid #000 !important;
          background: white !important;
        }
        .print-content label {
          font-size: 8px !important;
          margin-bottom: 2px !important;
        }
        .print-content .grid {
          gap: 4px !important;
        }
        .no-print {
          display: none !important;
        }
        .print-only {
          display: block !important;
        }
      }
    `;

    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById('print-style-blank-form');
        if (styleElement) styleElement.remove();
        // Orijinal verileri geri yükle
        setFormData(originalFormData);
      }, 500);
    }, 300);
  };

  // Öğrenci yoksa
  if (!selectedSinif || filteredStudents.length === 0) {
    return (
      <div className={`min-h-screen ${t.bg} p-6`}>
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setActiveTab('rehberlik')}
            className={`mb-6 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Geri
          </button>
          <div className={`${t.card} rounded-xl p-8 text-center`}>
            <p className={t.text} style={{ fontSize: `${fontSize + 2}px` }}>
              Bu sınıfta kayıtlı öğrenci bulunmamaktadır.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Form ekranı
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

      <div className="max-w-6xl mx-auto">
        {/* Üst Bar */}
        <div className="flex items-center justify-between mb-6 no-print">
          <button
            onClick={() => {
              handleSave(true); // Sessiz kaydet
              setActiveTab('rehberlik'); // Rehberlik'e dön
            }}
            className={`px-4 py-2 rounded-lg ${t.buttonSecondary}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Geri
          </button>

          {/* Butonlar */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                console.log('Kaydet butonuna tıklandı');
                handleSave();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Save size={18} />
              Kaydet
            </button>
            <button
              onClick={handlePDFExport}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Printer size={18} />
              Dolu Form Yazdır
            </button>
            <button
              onClick={handleBlankFormPrint}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Download size={18} />
              Boş Form Yazdır
            </button>
          </div>
        </div>

        {/* Form İçeriği */}
        <div
          className={`${t.card} rounded-xl border ${t.border} p-8 print-content`}
        >
          {/* Başlık - Yazdırmada görünür */}
          <div
            className="text-center print-only"
            style={{ marginBottom: '2px', display: 'none' }}
          >
            <h2
              className="font-bold"
              style={{ fontSize: '14px', margin: 0, color: '#000' }}
            >
              {okulAdi.toUpperCase()}
            </h2>
            <h3
              className="font-bold"
              style={{ fontSize: '14px', margin: 0, color: '#000' }}
            >
              {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI ÖĞRENCİ TANIMA
              FORMU
            </h3>
            <h4
              className="font-bold"
              style={{ fontSize: '14px', margin: 0, color: '#000' }}
            >
              {formData.adSoyad?.toUpperCase() || ''} - {formData.numara || ''}
            </h4>
          </div>
          {/* ⚠️ YENİ EKLEME BURAYA */}
          <div className="no-print mb-6">
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={handlePrevStudent}
                disabled={currentStudentIndex === 0}
                className={`p-2 rounded-lg ${
                  currentStudentIndex === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : t.buttonSecondary
                }`}
              >
                <ChevronLeft size={20} />
              </button>

              <div
                className={`${t.card} px-6 py-3 rounded-lg border ${t.border}`}
              >
                <p
                  className={`${t.text} font-bold text-center`}
                  style={{ fontSize: `${fontSize + 6}px` }}
                >
                  {currentStudent.ad} {currentStudent.soyad}
                </p>
                <p
                  className={`${t.textSecondary} text-center`}
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  {currentStudentIndex + 1} / {filteredStudents.length}
                </p>
              </div>

              <button
                onClick={handleNextStudent}
                disabled={currentStudentIndex === filteredStudents.length - 1}
                className={`p-2 rounded-lg ${
                  currentStudentIndex === filteredStudents.length - 1
                    ? 'opacity-50 cursor-not-allowed'
                    : t.buttonSecondary
                }`}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          {/* TABLO FORMATINDA PRINT GÖRÜNÜMÜ - PDF Örneği Gibi */}
          <div className="print-only" style={{ display: 'none' }}>
            {/* Temel Bilgiler Tablosu */}
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '12px',
                marginBottom: '4px',
              }}
            >
              <tbody>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '4px',
                      width: '60%',
                    }}
                  >
                    <strong>
                      Alan: {alanAdi || '___________________'} | Dal:{' '}
                      {formData.dalAdi || '___________________'} | Sınıf:{' '}
                      {formData.sinif || '____'}
                    </strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '4px',
                      width: '40%',
                    }}
                  >
                    <strong>Cinsiyet:</strong> (
                    {formData.cinsiyet === 'Kız' ? '☑' : ' '}) Kız (
                    {formData.cinsiyet === 'Erkek' ? '☑' : ' '}) Erkek
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '4px' }}>
                    <strong>Doğum Tarihi ve Yeri:</strong>{' '}
                    {formData.dogumTarihiYeri ||
                      '________________________________'}
                  </td>
                  <td
                    style={{ border: '1px solid #000', padding: '4px' }}
                    rowSpan="3"
                  >
                    <div>
                      <strong>Anne ☎:</strong>{' '}
                      {formData.telefonAnne || '______________'}
                    </div>
                    <div>
                      <strong>Baba ☎:</strong>{' '}
                      {formData.telefonBaba || '______________'}
                    </div>
                    <div>
                      <strong>Kendi ☎:</strong>{' '}
                      {formData.telefonKendi || '______________'}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '4px',
                      height: '40px',
                      verticalAlign: 'top',
                    }}
                    rowSpan="2"
                  >
                    <strong>Ev Adresi:</strong> {formData.evAdresi || ''}
                  </td>
                </tr>
                <tr></tr>
              </tbody>
            </table>

            {/* ANNE BABA BİLGİLERİ */}
            <div
              style={{
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '12px',
                margin: '2px 0',
              }}
            >
              ANNE BABA BİLGİLERİ
            </div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '12px',
                marginBottom: '4px',
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '20%',
                      backgroundColor: '#f0f0f0',
                    }}
                  >
                    ANNE
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '60%',
                      backgroundColor: '#f0f0f0',
                    }}
                  ></th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '20%',
                      backgroundColor: '#f0f0f0',
                    }}
                  >
                    BABA
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneAdSoyad || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Adı Soyadı
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaAdSoyad || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneDogumYeriTarihi || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Doğum Yeri / Tarihi
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaDogumYeriTarihi || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneOzUvey || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Öz / Üvey
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaOzUvey || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneSagVefat || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Sağ / Vefat Etti
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaSagVefat || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneEngel || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Engel Durumu veya Sürekli Hastalığı
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaEngel || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneEgitim || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Eğitim Durumu
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaEgitim || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneMeslek || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Mesleği
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaMeslek || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.anneAylikGelir || ''}
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    Aylık Geliri
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.babaAylikGelir || ''}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* KARDEŞLERE AİT BİLGİLER */}
            <div
              style={{
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '12px',
                margin: '2px 0',
              }}
            >
              KARDEŞLERE AİT BİLGİLER
            </div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '12px',
                marginBottom: '4px',
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '4%',
                    }}
                  ></th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '25%',
                    }}
                  >
                    Adı Soyadı
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '6%',
                    }}
                  >
                    Yaş
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '10%',
                    }}
                  >
                    Cinsiyet
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '6%',
                    }}
                  >
                    Öz
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '6%',
                    }}
                  >
                    Üvey
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '10%',
                    }}
                  >
                    Sınıfı
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '6%',
                    }}
                  >
                    Evli
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '6%',
                    }}
                  >
                    Bekar
                  </th>
                  <th
                    style={{
                      border: '1px solid #000',
                      padding: '1px',
                      width: '21%',
                    }}
                  >
                    Mesleği
                  </th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  // Dolu formda: sadece girilen kardeşler (yoksa tablo gösterme)
                  // Boş formda: 10 satır
                  const kardesCount =
                    formData.kardesler && formData.kardesler.length > 0
                      ? formData.kardesler.length
                      : 0;

                  // Eğer kardeş yoksa tbody'yi boş bırak (tablo gösterilmeyecek)
                  if (kardesCount === 0) return null;

                  return [...Array(kardesCount)].map((_, i) => {
                    const kardes = formData.kardesler[i];
                    return (
                      <tr key={i} style={{ height: '18px' }}>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {i + 1}
                        </td>
                        <td
                          style={{ border: '1px solid #000', padding: '1px' }}
                        >
                          {kardes?.adSoyad || ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.yas || ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.cinsiyet || ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.ozUvey === 'Öz' ? '☑' : ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.ozUvey === 'Üvey' ? '☑' : ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.sinif || ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.evliBekar === 'Evli' ? '☑' : ''}
                        </td>
                        <td
                          style={{
                            border: '1px solid #000',
                            padding: '1px',
                            textAlign: 'center',
                          }}
                        >
                          {kardes?.evliBekar === 'Bekar' ? '☑' : ''}
                        </td>
                        <td
                          style={{ border: '1px solid #000', padding: '1px' }}
                        >
                          {kardes?.meslek || ''}
                        </td>
                      </tr>
                    );
                  });
                })()}
              </tbody>
            </table>

            {/* DİĞER BİLGİLER */}
            <div
              style={{
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '12px',
                margin: '2px 0',
              }}
            >
              DİĞER BİLGİLER
            </div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '12px',
              }}
            >
              <tbody>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>
                      Sürekli Kullandığınız İlaç ve Tıbbi Cihaz Var Mı?
                    </strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.ilacCihaz || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>
                      Hala Etkisi Altında Olduğunuz Bir Olay Var Mı?
                    </strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.etkileyenOlay || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>
                      Sürekli Bir Hastalığınız veya Engeliniz Var Mı? Varsa
                      Nedir?
                    </strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.surekliHastalik || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>Anne ve Baba Birlikte Yaşıyorlar Mı?</strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    Evet {formData.annebabaYasiyorMu === 'Evet' ? '☑' : '☐'}{' '}
                    Hayır {formData.annebabaYasiyorMu === 'Hayır' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Anne Yeniden Evlenmiş Mi?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    Evet {formData.anneYenidenEvliMi === 'Evet' ? '☑' : '☐'}{' '}
                    Hayır {formData.anneYenidenEvliMi === 'Hayır' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Baba Yeniden Evlenmiş Mi?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    Evet {formData.babaYenidenEvliMi === 'Evet' ? '☑' : '☐'}{' '}
                    Hayır {formData.babaYenidenEvliMi === 'Hayır' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Kimle Kalıyorsunuz?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    Anne ve Baba{' '}
                    {formData.kimleKaliyor === 'Anne ve Baba' ? '☑' : '☐'} Anne{' '}
                    {formData.kimleKaliyor === 'Anne' ? '☑' : '☐'} Baba{' '}
                    {formData.kimleKaliyor === 'Baba' ? '☑' : '☐'} Diğer{' '}
                    {formData.kimleKaliyor === 'Diğer' ? '☑' : '☐'}{' '}
                    {formData.kimleKaliyorDigerAciklama || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>Geçiminizi Kim Sağlıyor?</strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.gecimiKim || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>Evinizin Aylık Geliri Ne Kadar?</strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.aylikGelir || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Eviniz Size Mi Ait Yoksa Kira Mı?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    Kendimizin {formData.evKiraMi === 'Kendimizin' ? '☑' : '☐'}{' '}
                    Kira {formData.evKiraMi === 'Kira' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Eviniz Ne İle Isınıyor?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    Kaloriferli{' '}
                    {formData.evIsınma === 'Kaloriferli' ? '☑' : '☐'} Sobalı{' '}
                    {formData.evIsınma === 'Sobalı' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    <strong>
                      Evinizde Sizinle Yaşayan Başka Bireyler Var Mı?
                    </strong>
                  </td>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      width: '50%',
                    }}
                  >
                    {formData.evdeDigerBireyler || ''}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Mont Bedeniniz Nedir?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    S {formData.montBeden === 'S' ? '☑' : '☐'} M{' '}
                    {formData.montBeden === 'M' ? '☑' : '☐'} L{' '}
                    {formData.montBeden === 'L' ? '☑' : '☐'} XL{' '}
                    {formData.montBeden === 'XL' ? '☑' : '☐'} XXL{' '}
                    {formData.montBeden === 'XXL' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Kazak Tişört Bedeniniz Nedir?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    S {formData.kazakBeden === 'S' ? '☑' : '☐'} M{' '}
                    {formData.kazakBeden === 'M' ? '☑' : '☐'} L{' '}
                    {formData.kazakBeden === 'L' ? '☑' : '☐'} XL{' '}
                    {formData.kazakBeden === 'XL' ? '☑' : '☐'} XXL{' '}
                    {formData.kazakBeden === 'XXL' ? '☑' : '☐'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Pantolon Bedeniniz Nedir?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.pantolonBeden
                      ? // DOLU FORM - Sadece değeri göster
                        formData.pantolonBeden
                      : // BOŞ FORM - Checkbox'ları göster
                        'S ☐ M ☐ L ☐ XL ☐ veya Numara: ___________'}
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    <strong>Ayakkabı Numaranız Nedir?</strong>
                  </td>
                  <td style={{ border: '1px solid #000', padding: '2px' }}>
                    {formData.ayakkabiNumara || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      height: '60px',
                      verticalAlign: 'top',
                    }}
                    colSpan="2"
                  >
                    <strong>
                      Sadece Sınıf Öğretmeninizle Paylaşmak İstediğiniz Özel Bir
                      Konu Var Mıdır?
                    </strong>
                    <br />
                    {formData.ozelKonu || ''}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: '1px solid #000',
                      padding: '2px',
                      height: '60px',
                      verticalAlign: 'top',
                    }}
                    colSpan="2"
                  >
                    <strong>Sınıfınızdaki Sorunları Yazınız.</strong>
                    <br />
                    {formData.sinifSorunlari || ''}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* EKRAN GÖRÜNÜMÜ - Yazdırmada gizli */}
          <div className="no-print">
            {/* Temel Bilgiler */}
            <div className={`${t.sectionBg} rounded-lg p-6 mb-6`}>
              <h3
                className={`font-bold ${t.text} mb-4`}
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                📋 Temel Bilgiler
              </h3>
              <div className={`${t.card} rounded-lg p-4 border ${t.border}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      value={formData.adSoyad || ''}
                      readOnly
                      className={`w-full px-4 py-2 rounded-lg border ${t.input} opacity-75 cursor-not-allowed`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Öğrenci Numarası
                    </label>
                    <input
                      type="text"
                      value={formData.numara || ''}
                      readOnly
                      className={`w-full px-4 py-2 rounded-lg border ${t.input} opacity-75 cursor-not-allowed`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Sınıf
                    </label>
                    <input
                      type="text"
                      value={formData.sinif || ''}
                      readOnly
                      className={`w-full px-4 py-2 rounded-lg border ${t.input} opacity-75 cursor-not-allowed`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Alan
                    </label>
                    <input
                      type="text"
                      value={alanAdi || ''}
                      readOnly
                      className={`w-full px-4 py-2 rounded-lg border ${t.input} opacity-75 cursor-not-allowed`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Dal
                    </label>
                    <input
                      type="text"
                      value={formData.dalAdi || ''}
                      readOnly
                      className={`w-full px-4 py-2 rounded-lg border ${t.input} opacity-75 cursor-not-allowed`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Cinsiyet
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cinsiyet"
                          value="Kız"
                          checked={formData.cinsiyet === 'Kız'}
                          onChange={(e) =>
                            handleInputChange('cinsiyet', e.target.value)
                          }
                        />
                        <span
                          className={t.text}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          👧 Kız
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="cinsiyet"
                          value="Erkek"
                          checked={formData.cinsiyet === 'Erkek'}
                          onChange={(e) =>
                            handleInputChange('cinsiyet', e.target.value)
                          }
                        />
                        <span
                          className={t.text}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          👦 Erkek
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Doğum Tarihi ve Yeri
                    </label>
                    <input
                      type="text"
                      value={formData.dogumTarihiYeri || ''}
                      onChange={(e) =>
                        handleInputChange('dogumTarihiYeri', e.target.value)
                      }
                      placeholder="Örn: 15.05.2010 / İstanbul"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Telefon (Anne)
                    </label>
                    <input
                      type="tel"
                      value={formData.telefonAnne || ''}
                      onChange={(e) =>
                        handleInputChange('telefonAnne', e.target.value)
                      }
                      placeholder="5XX XXX XX XX"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Telefon (Baba)
                    </label>
                    <input
                      type="tel"
                      value={formData.telefonBaba || ''}
                      onChange={(e) =>
                        handleInputChange('telefonBaba', e.target.value)
                      }
                      placeholder="5XX XXX XX XX"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Telefon (Kendi)
                    </label>
                    <input
                      type="tel"
                      value={formData.telefonKendi || ''}
                      onChange={(e) =>
                        handleInputChange('telefonKendi', e.target.value)
                      }
                      placeholder="5XX XXX XX XX"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  {/* EV ADRESİ - ARTIK GRUPTA */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Ev Adresi
                    </label>
                    <textarea
                      value={formData.evAdresi || ''}
                      onChange={(e) =>
                        handleInputChange('evAdresi', e.target.value)
                      }
                      placeholder="Tam adres..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Anne Baba Bilgileri */}
            <div className={`${t.sectionBg} rounded-lg p-6 mb-6 print-section`}>
              <h3
                className={`font-bold ${t.text} mb-4`}
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                👪 Anne Baba Bilgileri
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Anne */}
                <div className={`${t.card} rounded-lg p-4 border ${t.border}`}>
                  <h4
                    className={`font-bold ${t.text} mb-3`}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    Anne
                  </h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.anneAdSoyad || ''}
                      onChange={(e) =>
                        handleInputChange('anneAdSoyad', e.target.value)
                      }
                      placeholder="Adı Soyadı"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.anneDogumYeriTarihi || ''}
                      onChange={(e) =>
                        handleInputChange('anneDogumYeriTarihi', e.target.value)
                      }
                      placeholder="Doğum Yeri / Tarihi"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />

                    {/* Öz/Üvey - Radio */}
                    <div>
                      <label
                        className={`block mb-1 text-sm ${t.label}`}
                        style={{ fontSize: `${fontSize - 2}px` }}
                      >
                        Öz / Üvey
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneOzUvey"
                            value="Öz"
                            checked={formData.anneOzUvey === 'Öz'}
                            onChange={(e) =>
                              handleInputChange('anneOzUvey', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Öz
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneOzUvey"
                            value="Üvey"
                            checked={formData.anneOzUvey === 'Üvey'}
                            onChange={(e) =>
                              handleInputChange('anneOzUvey', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Üvey
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Sağ/Vefat - Radio */}
                    <div>
                      <label
                        className={`block mb-1 text-sm ${t.label}`}
                        style={{ fontSize: `${fontSize - 2}px` }}
                      >
                        Durum
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneSagVefat"
                            value="Sağ"
                            checked={formData.anneSagVefat === 'Sağ'}
                            onChange={(e) =>
                              handleInputChange('anneSagVefat', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Sağ
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneSagVefat"
                            value="Vefat Etti"
                            checked={formData.anneSagVefat === 'Vefat Etti'}
                            onChange={(e) =>
                              handleInputChange('anneSagVefat', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Vefat Etti
                          </span>
                        </label>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={formData.anneEngel || ''}
                      onChange={(e) =>
                        handleInputChange('anneEngel', e.target.value)
                      }
                      placeholder="Engel Durumu veya Sürekli Hastalığı"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.anneEgitim || ''}
                      onChange={(e) =>
                        handleInputChange('anneEgitim', e.target.value)
                      }
                      placeholder="Eğitim Durumu"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.anneMeslek || ''}
                      onChange={(e) =>
                        handleInputChange('anneMeslek', e.target.value)
                      }
                      placeholder="Mesleği"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.anneAylikGelir || ''}
                      onChange={(e) =>
                        handleInputChange('anneAylikGelir', e.target.value)
                      }
                      placeholder="Aylık Geliri"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                  </div>
                </div>

                {/* Baba */}
                <div className={`${t.card} rounded-lg p-4 border ${t.border}`}>
                  <h4
                    className={`font-bold ${t.text} mb-3`}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    Baba
                  </h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.babaAdSoyad || ''}
                      onChange={(e) =>
                        handleInputChange('babaAdSoyad', e.target.value)
                      }
                      placeholder="Adı Soyadı"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.babaDogumYeriTarihi || ''}
                      onChange={(e) =>
                        handleInputChange('babaDogumYeriTarihi', e.target.value)
                      }
                      placeholder="Doğum Yeri / Tarihi"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />

                    {/* Öz/Üvey - Radio */}
                    <div>
                      <label
                        className={`block mb-1 text-sm ${t.label}`}
                        style={{ fontSize: `${fontSize - 2}px` }}
                      >
                        Öz / Üvey
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaOzUvey"
                            value="Öz"
                            checked={formData.babaOzUvey === 'Öz'}
                            onChange={(e) =>
                              handleInputChange('babaOzUvey', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Öz
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaOzUvey"
                            value="Üvey"
                            checked={formData.babaOzUvey === 'Üvey'}
                            onChange={(e) =>
                              handleInputChange('babaOzUvey', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Üvey
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Sağ/Vefat - Radio */}
                    <div>
                      <label
                        className={`block mb-1 text-sm ${t.label}`}
                        style={{ fontSize: `${fontSize - 2}px` }}
                      >
                        Durum
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaSagVefat"
                            value="Sağ"
                            checked={formData.babaSagVefat === 'Sağ'}
                            onChange={(e) =>
                              handleInputChange('babaSagVefat', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Sağ
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaSagVefat"
                            value="Vefat Etti"
                            checked={formData.babaSagVefat === 'Vefat Etti'}
                            onChange={(e) =>
                              handleInputChange('babaSagVefat', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Vefat Etti
                          </span>
                        </label>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={formData.babaEngel || ''}
                      onChange={(e) =>
                        handleInputChange('babaEngel', e.target.value)
                      }
                      placeholder="Engel Durumu veya Sürekli Hastalığı"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.babaEgitim || ''}
                      onChange={(e) =>
                        handleInputChange('babaEgitim', e.target.value)
                      }
                      placeholder="Eğitim Durumu"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.babaMeslek || ''}
                      onChange={(e) =>
                        handleInputChange('babaMeslek', e.target.value)
                      }
                      placeholder="Mesleği"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                    <input
                      type="text"
                      value={formData.babaAylikGelir || ''}
                      onChange={(e) =>
                        handleInputChange('babaAylikGelir', e.target.value)
                      }
                      placeholder="Aylık Geliri"
                      className={`w-full px-3 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Kardeş Bilgileri */}
            <div className={`${t.sectionBg} rounded-lg p-6 mb-6 print-section`}>
              <div className="flex items-center justify-between mb-4">
                <h3
                  className={`font-bold ${t.text}`}
                  style={{ fontSize: `${fontSize + 4}px` }}
                >
                  👨‍👩‍👧‍👦 Kardeşlere Ait Bilgiler
                </h3>
                <button
                  onClick={handleAddKardes}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  <Plus size={18} />
                  Kardeş Ekle
                </button>
              </div>
              <div className={`${t.card} rounded-lg p-4 border ${t.border}`}>
                {formData.kardesler && formData.kardesler.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className={`w-full border ${t.border}`}>
                      <thead className={t.sectionBg}>
                        <tr>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            #
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Adı Soyadı
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Yaş
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Cinsiyet
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Öz/Üvey
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Sınıfı
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Evli/Bekar
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-left ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            Mesleği
                          </th>
                          <th
                            className={`border ${t.border} px-2 py-2 text-center ${t.text} font-semibold`}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            İşlem
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {formData.kardesler.map((kardes, index) => (
                          <tr key={index}>
                            <td
                              className={`border ${t.border} px-2 py-2 ${t.text}`}
                            >
                              {index + 1}
                            </td>

                            <td className={`border ${t.border} px-2 py-2`}>
                              <input
                                type="text"
                                value={kardes.adSoyad}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'adSoyad',
                                    e.target.value
                                  )
                                }
                                className={`w-full px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              />
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <input
                                type="text"
                                value={kardes.yas}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'yas',
                                    e.target.value
                                  )
                                }
                                className={`w-16 px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              />
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <select
                                value={kardes.cinsiyet}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'cinsiyet',
                                    e.target.value
                                  )
                                }
                                className={`w-20 px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              >
                                <option value="">-</option>
                                <option value="K">K</option>
                                <option value="E">E</option>
                              </select>
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <select
                                value={kardes.ozUvey}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'ozUvey',
                                    e.target.value
                                  )
                                }
                                className={`w-20 px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              >
                                <option value="">-</option>
                                <option value="Öz">Öz</option>
                                <option value="Üvey">Üvey</option>
                              </select>
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <input
                                type="text"
                                value={kardes.sinif}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'sinif',
                                    e.target.value
                                  )
                                }
                                className={`w-24 px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              />
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <select
                                value={kardes.evliBekar}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'evliBekar',
                                    e.target.value
                                  )
                                }
                                className={`w-24 px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              >
                                <option value="">-</option>
                                <option value="Evli">Evli</option>
                                <option value="Bekar">Bekar</option>
                              </select>
                            </td>
                            <td className={`border ${t.border} px-2 py-2`}>
                              <input
                                type="text"
                                value={kardes.meslek}
                                onChange={(e) =>
                                  handleKardesChange(
                                    index,
                                    'meslek',
                                    e.target.value
                                  )
                                }
                                className={`w-full px-2 py-1 rounded border ${t.input}`}
                                style={{ fontSize: `${fontSize - 2}px` }}
                              />
                            </td>
                            <td
                              className={`border ${t.border} px-2 py-2 text-center`}
                            >
                              <button
                                onClick={() => handleRemoveKardes(index)}
                                className="p-1 rounded hover:bg-red-100 text-red-600"
                                title="Sil"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div
                    className={`text-center py-8 ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    Henüz kardeş eklenmedi. "Kardeş Ekle" butonuna tıklayarak
                    ekleyebilirsiniz.
                  </div>
                )}
              </div>
            </div>
            {/* Diğer Bilgiler */}
            <div className={`${t.sectionBg} rounded-lg p-6`}>
              <h3
                className={`font-bold ${t.text} mb-4`}
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                📝 Diğer Bilgiler
              </h3>
              <div className={`${t.card} rounded-lg p-4 border ${t.border}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sürekli Kullandığı İlaç/Cihaz */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Sürekli Kullandığınız İlaç ve Tıbbi Cihaz Var Mı?
                    </label>
                    <textarea
                      value={formData.ilacCihaz || ''}
                      onChange={(e) =>
                        handleInputChange('ilacCihaz', e.target.value)
                      }
                      placeholder="İlaç veya tıbbi cihaz varsa yazınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={2}
                    />
                  </div>

                  {/* Etkileyici Olay */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Hala Etkisi Altında Olduğunuz Bir Olay Var Mı?
                    </label>
                    <textarea
                      value={formData.etkileyenOlay || ''}
                      onChange={(e) =>
                        handleInputChange('etkileyenOlay', e.target.value)
                      }
                      placeholder="Varsa açıklayınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={2}
                    />
                  </div>

                  {/* Sürekli Hastalık */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Sürekli Bir Hastalığınız veya Engeliniz Var Mı? Varsa
                      Nedir?
                    </label>
                    <textarea
                      value={formData.surekliHastalik || ''}
                      onChange={(e) =>
                        handleInputChange('surekliHastalik', e.target.value)
                      }
                      placeholder="Varsa açıklayınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={2}
                    />
                  </div>

                  {/* Anne Baba Durumu - 3 SORU YAN YANA */}
                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Anne Baba Birlikte Yaşıyor Mu */}
                    <div>
                      <label
                        className={`block mb-2 font-semibold ${t.label}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        Anne ve Baba Birlikte Yaşıyorlar Mı?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="annebabaYasiyorMu"
                            value="Evet"
                            checked={formData.annebabaYasiyorMu === 'Evet'}
                            onChange={(e) =>
                              handleInputChange(
                                'annebabaYasiyorMu',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Evet
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="annebabaYasiyorMu"
                            value="Hayır"
                            checked={formData.annebabaYasiyorMu === 'Hayır'}
                            onChange={(e) =>
                              handleInputChange(
                                'annebabaYasiyorMu',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Hayır
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Anne Yeniden Evlenmiş Mi */}
                    <div>
                      <label
                        className={`block mb-2 font-semibold ${t.label}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        Anne Yeniden Evlenmiş Mi?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneYenidenEvliMi"
                            value="Evet"
                            checked={formData.anneYenidenEvliMi === 'Evet'}
                            onChange={(e) =>
                              handleInputChange(
                                'anneYenidenEvliMi',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Evet
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="anneYenidenEvliMi"
                            value="Hayır"
                            checked={formData.anneYenidenEvliMi === 'Hayır'}
                            onChange={(e) =>
                              handleInputChange(
                                'anneYenidenEvliMi',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Hayır
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Baba Yeniden Evlenmiş Mi */}
                    <div>
                      <label
                        className={`block mb-2 font-semibold ${t.label}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        Baba Yeniden Evlenmiş Mi?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaYenidenEvliMi"
                            value="Evet"
                            checked={formData.babaYenidenEvliMi === 'Evet'}
                            onChange={(e) =>
                              handleInputChange(
                                'babaYenidenEvliMi',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Evet
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="babaYenidenEvliMi"
                            value="Hayır"
                            checked={formData.babaYenidenEvliMi === 'Hayır'}
                            onChange={(e) =>
                              handleInputChange(
                                'babaYenidenEvliMi',
                                e.target.value
                              )
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Hayır
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Kimle Kalıyor */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Kimle Kalıyorsunuz?
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      {['Anne ve Baba', 'Anne', 'Baba', 'Diğer'].map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="kimleKaliyor"
                            value={opt}
                            checked={formData.kimleKaliyor === opt}
                            onChange={(e) =>
                              handleInputChange('kimleKaliyor', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            {opt}
                          </span>
                        </label>
                      ))}

                      {/* Diğer seçildiğinde açıklama kutusu */}
                      {formData.kimleKaliyor === 'Diğer' && (
                        <input
                          type="text"
                          value={formData.kimleKaliyorDigerAciklama || ''}
                          onChange={(e) =>
                            handleInputChange(
                              'kimleKaliyorDigerAciklama',
                              e.target.value
                            )
                          }
                          placeholder="Kim olduğunu yazınız..."
                          className={`px-3 py-1 rounded-lg border ${t.input} flex-1 min-w-[200px]`}
                          style={{ fontSize: `${fontSize - 1}px` }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Geçimini Kim Sağlıyor */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Geçiminizi Kim Sağlıyor?
                    </label>
                    <input
                      type="text"
                      value={formData.gecimiKim || ''}
                      onChange={(e) =>
                        handleInputChange('gecimiKim', e.target.value)
                      }
                      placeholder="Örn: Anne, Baba, Kardeş..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  {/* Aylık Gelir */}
                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Evinizin Aylık Geliri Ne Kadar?
                    </label>
                    <input
                      type="text"
                      value={formData.aylikGelir || ''}
                      onChange={(e) =>
                        handleInputChange('aylikGelir', e.target.value)
                      }
                      placeholder="Örn: 20.000 TL"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  {/* Ev Kira Mı + Ev Isınma YAN YANA */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Ev Kira Mı */}
                    <div>
                      <label
                        className={`block mb-2 font-semibold ${t.label}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        Eviniz Size Mi Ait Yoksa Kira Mı?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="evKiraMi"
                            value="Kendimizin"
                            checked={formData.evKiraMi === 'Kendimizin'}
                            onChange={(e) =>
                              handleInputChange('evKiraMi', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Kendimizin
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="evKiraMi"
                            value="Kira"
                            checked={formData.evKiraMi === 'Kira'}
                            onChange={(e) =>
                              handleInputChange('evKiraMi', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Kira
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Ev Isınma */}
                    <div>
                      <label
                        className={`block mb-2 font-semibold ${t.label}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        Eviniz Ne İle Isınıyor?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="evIsınma"
                            value="Kaloriferli"
                            checked={formData.evIsınma === 'Kaloriferli'}
                            onChange={(e) =>
                              handleInputChange('evIsınma', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Kaloriferli
                          </span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="evIsınma"
                            value="Sobalı"
                            checked={formData.evIsınma === 'Sobalı'}
                            onChange={(e) =>
                              handleInputChange('evIsınma', e.target.value)
                            }
                            className="w-4 h-4"
                          />
                          <span
                            className={t.text}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Sobalı
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Evde Diğer Bireyler */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Evinizde Sizinle Yaşayan Başka Bireyler Var Mı?
                    </label>
                    <input
                      type="text"
                      value={formData.evdeDigerBireyler || ''}
                      onChange={(e) =>
                        handleInputChange('evdeDigerBireyler', e.target.value)
                      }
                      placeholder="Varsa yazınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  {/* Beden Ölçüleri */}
                  <div className="md:col-span-2">
                    <h4
                      className={`font-bold ${t.text} mb-3 mt-2`}
                      style={{ fontSize: `${fontSize + 2}px` }}
                    >
                      👕 Beden Ölçüleri
                    </h4>
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Mont Bedeniniz
                    </label>
                    <select
                      value={formData.montBeden || ''}
                      onChange={(e) =>
                        handleInputChange('montBeden', e.target.value)
                      }
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      <option value="">Seçiniz</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Kazak/Tişört Bedeniniz
                    </label>
                    <select
                      value={formData.kazakBeden || ''}
                      onChange={(e) =>
                        handleInputChange('kazakBeden', e.target.value)
                      }
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      <option value="">Seçiniz</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Pantolon Bedeniniz
                    </label>
                    <input
                      type="text"
                      value={formData.pantolonBeden || ''}
                      onChange={(e) =>
                        handleInputChange('pantolonBeden', e.target.value)
                      }
                      placeholder="Örn: 32, 34, 36 veya S, M, L"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Ayakkabı Numaranız
                    </label>
                    <input
                      type="text"
                      value={formData.ayakkabiNumara || ''}
                      onChange={(e) =>
                        handleInputChange('ayakkabiNumara', e.target.value)
                      }
                      placeholder="Örn: 42"
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                    />
                  </div>

                  {/* Özel Konu */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Sadece Sınıf Öğretmeninizle Paylaşmak İstediğiniz Özel Bir
                      Konu Var Mıdır?
                    </label>
                    <textarea
                      value={formData.ozelKonu || ''}
                      onChange={(e) =>
                        handleInputChange('ozelKonu', e.target.value)
                      }
                      placeholder="Varsa yazınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={4}
                    />
                  </div>

                  {/* Sınıf Sorunları */}
                  <div className="md:col-span-2">
                    <label
                      className={`block mb-2 font-semibold ${t.label}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Sınıfınızdaki Sorunları Yazınız
                    </label>
                    <textarea
                      value={formData.sinifSorunlari || ''}
                      onChange={(e) =>
                        handleInputChange('sinifSorunlari', e.target.value)
                      }
                      placeholder="Sınıfta yaşanan sorunlar varsa yazınız..."
                      className={`w-full px-4 py-2 rounded-lg border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>{' '}
          {/* no-print kapanış */}
        </div>
      </div>
    </div>
  );
};

export default OgrenciTanimaModule;
