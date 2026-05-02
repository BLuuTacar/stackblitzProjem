import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

const StudentManagement = ({
  students,
  setStudents,
  searchTerm,
  setSearchTerm,
  dallar,
  businessCompanies,
  companyDays, // YENİ PROP
  setCompanyDays, // YENİ PROP
  showModal,
  setShowModal,
  modalMode,
  setModalMode,
  formData,
  setFormData,
  editingId,
  setEditingId,
  showToast,
  theme,
  fontSize,
  activeTab,
}) => {
  const [deleteStudentConfirm, setDeleteStudentConfirm] = useState(null);
  const [showSinifAtlamaOnay, setShowSinifAtlamaOnay] = useState(false);
  const [showSinifListesiModal, setShowSinifListesiModal] = useState(false);
  const [seciliSiniflar, setSeciliSiniflar] = useState({
    9: false,
    10: false,
    11: false,
    12: false,
  });
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const modalRef = useRef(null);

  // Modal açıldığında otomatik focus
  useEffect(() => {
    if (showModal && modalRef.current) {
      modalRef.current.focus();
    }
  }, [showModal]);

  // Sınıf atlama modalı açıldığında "Evet" butonuna focus ver
  useEffect(() => {
    if (showSinifAtlamaOnay) {
      setTimeout(() => {
        const evetButton = document.querySelector('.bg-orange-600');
        if (evetButton) {
          evetButton.focus();
        }
      }, 100);
    }
  }, [showSinifAtlamaOnay]);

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

  // Sıralama fonksiyonu
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filtrelenmiş öğrenciler
  const filteredStudents = students.filter(
    (s) =>
      s.ad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.soyad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.numara.includes(searchTerm)
  );

  // Sıralanmış öğrenciler
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let aValue, bValue;

    switch (sortConfig.key) {
      case 'ad':
        aValue = a.ad.toLowerCase();
        bValue = b.ad.toLowerCase();
        break;
      case 'soyad':
        aValue = a.soyad.toLowerCase();
        bValue = b.soyad.toLowerCase();
        break;
      case 'numara':
        aValue = parseInt(a.numara);
        bValue = parseInt(b.numara);
        break;
      case 'sinif':
        aValue = parseInt(a.sinif);
        bValue = parseInt(b.sinif);
        break;
      case 'dal':
        const dalA = dallar.find((d) => d.id === a.dalId);
        const dalB = dallar.find((d) => d.id === b.dalId);
        aValue = dalA ? dalA.ad.toLowerCase() : '';
        bValue = dalB ? dalB.ad.toLowerCase() : '';
        break;
      case 'isletme':
        const isletmeA = businessCompanies.find((c) => c.id === a.isletmeId);
        const isletmeB = businessCompanies.find((c) => c.id === b.isletmeId);
        aValue = isletmeA ? isletmeA.ad.toLowerCase() : '';
        bValue = isletmeB ? isletmeB.ad.toLowerCase() : '';
        break;
      default:
        return 0;
    }

    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const saveOgrenci = () => {
    if (
      !formData.ad ||
      !formData.soyad ||
      !formData.numara ||
      !formData.sinif
    ) {
      showToast('Ad, soyad, numara ve sınıf alanları zorunludur!', 'error');
      return;
    }

    if (modalMode === 'add') {
      setStudents([...students, { ...formData, id: Date.now() }]);
      showToast('Öğrenci eklendi!');
    } else {
      // GÜNCELLEME MODU
      const oldStudent = students.find((s) => s.id === editingId);

      // İşletme değiştiyse, eski işletmedeki öğrenci sayısını kontrol et
      if (oldStudent && oldStudent.isletmeId !== formData.isletmeId) {
        // Eski işletmede sadece bu öğrenci varsa, o işletmenin koordinatörlük gününü temizle
        const sameOldCompanyStudents = students.filter(
          (s) => s.isletmeId === oldStudent.isletmeId
        );
        if (sameOldCompanyStudents.length === 1) {
          const newCompanyDays = { ...companyDays };
          delete newCompanyDays[oldStudent.isletmeId];
          setCompanyDays(newCompanyDays);
        }
      }

      setStudents(
        students.map((s) =>
          s.id === editingId ? { ...formData, id: editingId } : s
        )
      );
      showToast('Öğrenci güncellendi!');
    }
    setShowModal(false);
    setFormData({});
  };

  const deleteStudent = (id) => {
    const deletedStudent = students.find((s) => s.id === id);

    // Silinen öğrencinin işletmesinde başka öğrenci var mı kontrol et
    if (deletedStudent && deletedStudent.isletmeId) {
      const sameCompanyStudents = students.filter(
        (s) => s.isletmeId === deletedStudent.isletmeId && s.id !== id
      );

      // Bu işletmede başka öğrenci yoksa, koordinatörlük gününü temizle
      if (sameCompanyStudents.length === 0) {
        const newCompanyDays = { ...companyDays };
        delete newCompanyDays[deletedStudent.isletmeId];
        setCompanyDays(newCompanyDays);
      }
    }

    setStudents(students.filter((s) => s.id !== id));
    showToast('Öğrenci silindi!');
    setDeleteStudentConfirm(null);
  };

  // Tüm öğrencileri bir üst sınıfa geçir
  const handleSinifAtlama = () => {
    setShowSinifAtlamaOnay(true);
  };

  const confirmSinifAtlama = () => {
    const onikiSinifOgrenciler = students.filter((s) => s.sinif === '12');

    const yeniOgrenciler = students
      .filter((s) => s.sinif !== '12')
      .map((s) => ({
        ...s,
        sinif: String(parseInt(s.sinif) + 1),
      }));

    setStudents(yeniOgrenciler);
    showToast(
      `✅ Sınıf atlama tamamlandı! ${onikiSinifOgrenciler.length} adet 12. sınıf öğrencisi silindi.`
    );
    setShowSinifAtlamaOnay(false);
  };

  // Sınıf listesi yazdırma
  const handleSinifListesiYazdir = () => {
    const sinifDagilimi = {
      9: students.filter((s) => s.sinif === '9').length > 0,
      10: students.filter((s) => s.sinif === '10').length > 0,
      11: students.filter((s) => s.sinif === '11').length > 0,
      12: students.filter((s) => s.sinif === '12').length > 0,
    };

    const ogrenciVarSiniflar = Object.keys(sinifDagilimi).filter(
      (sinif) => sinifDagilimi[sinif]
    );

    if (ogrenciVarSiniflar.length === 1) {
      setSeciliSiniflar({
        9: ogrenciVarSiniflar[0] === '9',
        10: ogrenciVarSiniflar[0] === '10',
        11: ogrenciVarSiniflar[0] === '11',
        12: ogrenciVarSiniflar[0] === '12',
      });
    } else {
      setSeciliSiniflar({
        9: false,
        10: false,
        11: false,
        12: false,
      });
    }

    setShowSinifListesiModal(true);
  };

  const handleSinifSecimToggle = (sinif) => {
    setSeciliSiniflar((prev) => ({
      ...prev,
      [sinif]: !prev[sinif],
    }));
  };

  const handleListeYazdir = () => {
    const secilenSiniflar = Object.keys(seciliSiniflar).filter(
      (sinif) => seciliSiniflar[sinif]
    );

    if (secilenSiniflar.length === 0) {
      showToast('⚠️ En az bir sınıf seçmelisiniz!');
      return;
    }

    showToast('📄 Liste hazırlanıyor...');

    const style = document.createElement('style');
    style.id = 'print-style-sinif-listesi';
    style.innerHTML = `
      @media print {
        @page {
          size: A4 portrait;
          margin: 0.5cm 0.5cm 0.5cm 1.5cm;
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
        
        #liste-container {
          border: none !important;
          background: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        
        .no-print {
          display: none !important;
        }
        
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color: #000 !important;
          background-color: #fff !important;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
        }
        
        th, td {
          border: 1px solid #000 !important;
          padding: 4px 8px;
          text-align: left;
        }
        
        th {
          background-color: #f3f4f6 !important;
          font-weight: bold;
          font-size: ${fontSize + 4}px !important;
          line-height: ${fontSize + 6}px;
        }
        
        td:nth-child(1), 
        td:nth-child(2), 
        td:nth-child(3) {
          font-size: ${fontSize + 6}px !important;
          vertical-align: middle;
        }
        
        td:nth-child(4) {
          line-height: 1.4;
          padding: 4px 8px;
          vertical-align: top;
          font-size: ${fontSize}px;
        }
        
        td:nth-child(4) div {
          font-size: ${fontSize}px !important;
          color: #000 !important;
        }
        
        h2 {
          margin-top: 20px;
          margin-bottom: 10px;
          font-size: ${fontSize + 6}px;
        }
      }
    `;

    const oldStyle = document.getElementById('print-style-sinif-listesi');
    if (oldStyle) oldStyle.remove();

    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById(
          'print-style-sinif-listesi'
        );
        if (styleElement) styleElement.remove();
      }, 500);
    }, 300);
  };

  if (activeTab !== 'ogrenci') return null;

  // Sınıf Listesi Sayfası
  if (showSinifListesiModal) {
    return (
      <div className={`min-h-screen ${t.bg} p-6`}>
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setShowSinifListesiModal(false)}
            className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Geri
          </button>
          <button
            onClick={handleListeYazdir}
            className={`px-4 py-2 rounded ${t.button} flex items-center gap-2`}
            style={{ fontSize: `${fontSize}px` }}
          >
            💾 Kaydet / Yazdır
          </button>
        </div>

        <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-6`}>
          <div className="flex gap-6 mb-4">
            {['9', '10', '11', '12'].map((sinif) => {
              const ogrenciSayisi = students.filter(
                (s) => s.sinif === sinif
              ).length;
              const disabled = ogrenciSayisi === 0;

              return (
                <label
                  key={sinif}
                  className={`flex items-center gap-2 ${
                    disabled
                      ? 'opacity-50 cursor-not-allowed'
                      : 'cursor-pointer'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={seciliSiniflar[sinif]}
                    onChange={() => !disabled && handleSinifSecimToggle(sinif)}
                    disabled={disabled}
                    className="w-5 h-5"
                  />
                  <span
                    className={t.text}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {sinif}. Sınıf
                  </span>
                </label>
              );
            })}
          </div>
          <p
            className={t.textSecondary}
            style={{ fontSize: `${fontSize - 2}px` }}
          >
            💡 En az bir sınıf seviyesi seçmelisiniz
          </p>
        </div>

        <div
          className={`${t.card} rounded-lg border ${t.border} p-6 print-content`}
          id="liste-container"
        >
          {Object.keys(seciliSiniflar)
            .filter((sinif) => seciliSiniflar[sinif])
            .sort((a, b) => parseInt(a) - parseInt(b))
            .map((sinif) => {
              const sinifOgrencileri = students
                .filter((s) => s.sinif === sinif)
                .sort((a, b) => a.numara - b.numara);

              return (
                <div key={sinif} className="mb-8">
                  <h2
                    className={`font-bold ${t.text} mb-4`}
                    style={{ fontSize: `${fontSize + 6}px` }}
                  >
                    {sinif}. Sınıf Öğrenci Listesi
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className={t.tableHeader}>
                          <th
                            className={`border ${t.border} px-4 py-3 ${t.text}`}
                            style={{ fontSize: `${fontSize}px`, width: '60px' }}
                          >
                            Sıra
                          </th>
                          <th
                            className={`border ${t.border} px-4 py-3 ${t.text}`}
                            style={{ fontSize: `${fontSize}px`, width: '80px' }}
                          >
                            No
                          </th>
                          <th
                            className={`border ${t.border} px-4 py-3 ${t.text}`}
                            style={{
                              fontSize: `${fontSize}px`,
                              width: '250px',
                            }}
                          >
                            Adı Soyadı
                          </th>
                          <th
                            className={`border ${t.border} px-4 py-3 ${t.text}`}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            Dalı - İşletmesi
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sinifOgrencileri.map((ogrenci, index) => {
                          const dal = dallar.find(
                            (d) => d.id === ogrenci.dalId
                          );
                          const isletme = businessCompanies.find(
                            (c) => c.id === ogrenci.isletmeId
                          );

                          return (
                            <tr key={ogrenci.id} className={t.tableRow}>
                              <td
                                className={`border ${t.border} px-4 py-3 text-center ${t.text}`}
                                style={{ fontSize: `${fontSize}px` }}
                              >
                                {index + 1}
                              </td>
                              <td
                                className={`border ${t.border} px-4 py-3 text-center ${t.text}`}
                                style={{ fontSize: `${fontSize}px` }}
                              >
                                {ogrenci.numara}
                              </td>
                              <td
                                className={`border ${t.border} px-4 py-3 ${t.text}`}
                                style={{ fontSize: `${fontSize}px` }}
                              >
                                {ogrenci.ad} {ogrenci.soyad}
                              </td>
                              <td
                                className={`border ${t.border} px-4 py-3 ${t.text}`}
                                style={{
                                  fontSize: `${fontSize}px`,
                                  lineHeight: '1.8',
                                }}
                              >
                                <div>{dal?.ad || '-'}</div>
                                <div
                                  className={t.textSecondary}
                                  style={{ fontSize: `${fontSize}px` }}
                                >
                                  {isletme?.ad || '-'}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}

          {Object.keys(seciliSiniflar).filter((sinif) => seciliSiniflar[sinif])
            .length === 0 && (
            <div
              className={`text-center py-12 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              👆 Yukarıdan en az bir sınıf seçin
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2
          className={`font-bold ${t.text}`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          Öğrenci İşlemleri
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleSinifAtlama}
            className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
            style={{ fontSize: `${fontSize}px` }}
            title="Tüm öğrencileri bir üst sınıfa geçir"
          >
            📚 Sınıf Atlama
          </button>
          <button
            onClick={handleSinifListesiYazdir}
            className={`px-4 py-2 rounded ${t.buttonSecondary} flex items-center gap-2`}
            style={{ fontSize: `${fontSize}px` }}
            title="Sınıf listesi yazdır"
          >
            🖨️ Sınıf Listesi
          </button>
          <button
            onClick={() => {
              setModalMode('add');
              setFormData({});
              setShowModal(true);
            }}
            className={`px-4 py-2 rounded ${t.button} flex items-center gap-2`}
            style={{ fontSize: `${fontSize}px` }}
          >
            <Plus size={20} /> Yeni Öğrenci
          </button>
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Öğrenci ara (ad, soyad veya numara)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
          style={{ fontSize: `${fontSize}px` }}
        />
      </div>

      <div
        className={`${t.card} rounded-lg border ${t.border} overflow-hidden`}
      >
        <table className="w-full">
          <thead className={t.tableHeader}>
            <tr>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('numara')}
              >
                <div className="flex items-center gap-2">
                  Numara
                  {sortConfig.key === 'numara' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('ad')}
              >
                <div className="flex items-center gap-2">
                  Ad
                  {sortConfig.key === 'ad' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('soyad')}
              >
                <div className="flex items-center gap-2">
                  Soyad
                  {sortConfig.key === 'soyad' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('sinif')}
              >
                <div className="flex items-center gap-2">
                  Sınıf
                  {sortConfig.key === 'sinif' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('dal')}
              >
                <div className="flex items-center gap-2">
                  Dal
                  {sortConfig.key === 'dal' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-left ${t.text} cursor-pointer`}
                style={{ fontSize: `${fontSize}px` }}
                onClick={() => handleSort('isletme')}
              >
                <div className="flex items-center gap-2">
                  İşletme
                  {sortConfig.key === 'isletme' ? (
                    sortConfig.direction === 'asc' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  ) : (
                    <ArrowUpDown size={16} className="opacity-30" />
                  )}
                </div>
              </th>
              <th
                className={`px-4 py-3 text-center ${t.text}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className={`px-4 py-8 text-center ${t.textSecondary}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {searchTerm ? 'Sonuç bulunamadı' : 'Henüz öğrenci eklenmemiş'}
                </td>
              </tr>
            ) : (
              sortedStudents.map((student) => (
                <tr
                  key={student.id}
                  className={`${t.tableRow} border-b ${t.border}`}
                  style={{
                    transition: 'all 0.2s ease',
                    backgroundColor: theme === 'light' ? '#ffffff' : '#1f2937',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      theme === 'light' ? '#f0f9ff' : '#374151';
                    e.currentTarget.style.boxShadow =
                      '0 2px 8px rgba(59, 130, 246, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      theme === 'light' ? '#ffffff' : '#1f2937';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.numara}
                  </td>
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.ad}
                  </td>
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.soyad}
                  </td>
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {student.sinif}
                  </td>
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {dallar.find((d) => d.id === student.dalId)?.ad || '-'}
                  </td>
                  <td
                    className={`px-4 py-3 ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {businessCompanies.find((c) => c.id === student.isletmeId)
                      ?.ad || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setModalMode('edit');
                          setEditingId(student.id);
                          setFormData(student);
                          setShowModal(true);
                        }}
                        className="p-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
                        title="Düzenle"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteStudentConfirm(student.id)}
                        className="p-2 rounded bg-red-600 hover:bg-red-700 text-white"
                        title="Sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Ekleme/Düzenleme Modal */}
      {showModal && (
        <div
          ref={modalRef}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              saveOgrenci();
            } else if (e.key === 'Escape') {
              setShowModal(false);
              setFormData({});
            }
          }}
          tabIndex={0}
        >
          <div
            className={`${t.card} rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
          >
            <h3
              className={`font-bold mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              {modalMode === 'add' ? 'Yeni Öğrenci Ekle' : 'Öğrenci Düzenle'}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Ad
                </label>
                <input
                  type="text"
                  value={formData.ad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, ad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Soyad
                </label>
                <input
                  type="text"
                  value={formData.soyad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, soyad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Numara
                </label>
                <input
                  type="text"
                  value={formData.numara || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, numara: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Sınıf
                </label>
                <select
                  value={formData.sinif || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, sinif: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                  <option value="11">11</option>
                  <option value="12">12</option>
                </select>
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Dal
                </label>
                <select
                  value={formData.dalId || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, dalId: Number(e.target.value) })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {dallar.map((dal) => (
                    <option key={dal.id} value={dal.id}>
                      {dal.ad}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşletme
                </label>
                <select
                  value={formData.isletmeId || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isletmeId: Number(e.target.value),
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {businessCompanies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.ad}
                    </option>
                  ))}
                </select>
              </div>

              {/* KOORDİNATÖRLÜK GÜNÜ - YENİ ALAN */}
              {formData.isletmeId && (
                <div className="col-span-2">
                  <label
                    className={`block mb-2 font-semibold ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    📅 Koordinatörlük Günü
                  </label>
                  <select
                    value={companyDays[formData.isletmeId] || ''}
                    onChange={(e) => {
                      const newDay = e.target.value;
                      // Seçilen işletmenin gününü güncelle
                      setCompanyDays({
                        ...companyDays,
                        [formData.isletmeId]: newDay,
                      });

                      showToast(
                        newDay
                          ? `✅ Koordinatörlük günü ${newDay} olarak güncellendi`
                          : '❌ Koordinatörlük günü kaldırıldı'
                      );
                    }}
                    className={`w-full px-4 py-2 rounded border ${t.input}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <option value="">Seçilmedi</option>
                    <option value="Pazartesi">Pazartesi</option>
                    <option value="Salı">Salı</option>
                    <option value="Çarşamba">Çarşamba</option>
                    <option value="Perşembe">Perşembe</option>
                    <option value="Cuma">Cuma</option>
                  </select>
                  <p
                    className={`mt-2 text-sm ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize - 2}px` }}
                  >
                    💡 Bu işletmeye giden{' '}
                    <strong>
                      {
                        students.filter(
                          (s) => s.isletmeId === formData.isletmeId
                        ).length
                      }{' '}
                      öğrenci
                    </strong>{' '}
                    için geçerlidir
                  </p>
                </div>
              )}
            </div>

            <div
              className={`mb-4 p-3 rounded ${
                theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
              }`}
            >
              <p
                className={`text-sm ${t.textSecondary}`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                💡 <strong>Enter</strong> = Kaydet | <strong>Esc</strong> =
                İptal
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={saveOgrenci}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {modalMode === 'add' ? 'Ekle' : 'Güncelle'}
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setFormData({});
                }}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Silme Onay Modal */}
      {deleteStudentConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              deleteStudent(deleteStudentConfirm);
            } else if (e.key === 'Escape') {
              setDeleteStudentConfirm(null);
            }
          }}
          tabIndex={0}
          autoFocus
        >
          <div className={`${t.card} rounded-lg p-6 max-w-md w-full mx-4`}>
            <h3
              className={`font-bold mb-4 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              ⚠️ Silme Onayı
            </h3>
            <p
              className={`mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <span className="font-semibold">
                {students.find((s) => s.id === deleteStudentConfirm)?.ad}{' '}
                {students.find((s) => s.id === deleteStudentConfirm)?.soyad}
              </span>{' '}
              öğrencisini silmek istediğinizden emin misiniz?
            </p>
            <div
              className={`mb-4 p-3 rounded ${
                theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
              }`}
            >
              <p
                className={`text-sm ${t.textSecondary}`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                💡 <strong>Enter</strong> = Sil | <strong>Esc</strong> = İptal
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => deleteStudent(deleteStudentConfirm)}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteStudentConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sınıf Atlama Onay Modalı */}
      {showSinifAtlamaOnay && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              setShowSinifAtlamaOnay(false);
            }
          }}
          tabIndex={-1}
          style={{ outline: 'none' }}
        >
          <div className={`${t.card} rounded-lg p-6 max-w-md mx-4`}>
            <h3
              className={`font-bold ${t.text} mb-4`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              ⚠️ Sınıf Atlama Onayı
            </h3>
            <div
              className={`${t.text} mb-6`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <p className="mb-3">Tüm öğrenciler bir üst sınıfa geçirilecek:</p>
              <ul className="list-disc list-inside space-y-1 mb-3">
                <li>9. sınıf → 10. sınıf</li>
                <li>10. sınıf → 11. sınıf</li>
                <li>11. sınıf → 12. sınıf</li>
                <li className="text-red-600 font-bold">
                  12. sınıf öğrencileri silinecek! (
                  {students.filter((s) => s.sinif === '12').length} öğrenci)
                </li>
              </ul>
              <p className="font-bold">
                Bu işlem geri alınamaz! Devam etmek istediğinize emin misiniz?
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={confirmSinifAtlama}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    confirmSinifAtlama();
                  }
                }}
                className="flex-1 px-4 py-2 rounded bg-orange-600 hover:bg-orange-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                ✅ Evet, Sınıf Atlat
              </button>
              <button
                onClick={() => setShowSinifAtlamaOnay(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setShowSinifAtlamaOnay(false);
                  }
                }}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                ❌ İptal
              </button>
            </div>
            <p
              className={`text-center mt-3 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 2}px` }}
            >
              💡 <strong>Tab</strong> ile değiştir, <strong>Enter</strong> ile
              onayla, <strong>Esc</strong> ile iptal et
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
