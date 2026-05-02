import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Minus,
  Settings,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import AylikFormDoldurModal from './AylikFormDoldurModal';

const CompanyManagement = ({
  businessCompanies,
  setBusinessCompanies,
  coordinators,
  setCoordinators,
  searchCompanyTerm,
  setSearchCompanyTerm,
  newCoordinatorName,
  setNewCoordinatorName,
  editingCoordinatorId,
  setEditingCoordinatorId,
  editingCoordinatorName,
  setEditingCoordinatorName,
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
  userInfo,
  onNavigate,
  students,
}) => {
  const [showColumnSelector, setShowColumnSelector] = useState(false);
  const [deleteCoordinatorConfirm, setDeleteCoordinatorConfirm] =
    useState(null);
  const [deleteCompanyConfirm, setDeleteCompanyConfirm] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const userAddedRef = React.useRef(false); // Kullanıcı eklenip eklenmediğini takip et
  const [showFormTypeWarning, setShowFormTypeWarning] = useState(false);
  const [showMonthlyFormModal, setShowMonthlyFormModal] = useState(false);
  const [tempCompanyId, setTempCompanyId] = useState(null);
  const [isNewCompanyFlow, setIsNewCompanyFlow] = useState(false);

  const handleOpenMonthlyFormModal = () => {
    // Aylık form tipi kontrolü
    const evaluationFormType = localStorage.getItem('evaluationFormType');

    if (!evaluationFormType) {
      setShowFormTypeWarning(true);
      return;
    }

    // Form modal'ını aç
    setShowMonthlyFormModal(true);
  };

  // Kullanıcı adını otomatik koordinatör olarak ekle (sadece bir kez)
  useEffect(() => {
    if (
      userInfo &&
      userInfo.name &&
      userInfo.surname &&
      !userAddedRef.current
    ) {
      const userFullName = `${userInfo.name} ${userInfo.surname}`;
      // Kullanıcı adı zaten koordinatörler arasında var mı?
      const userExists = coordinators.some(
        (coord) => coord.ad === userFullName
      );

      if (!userExists) {
        // Yoksa ekle
        setCoordinators([
          ...coordinators,
          { id: Date.now(), ad: userFullName },
        ]);
        userAddedRef.current = true; // İşlem yapıldı, bir daha çalışmasın
      } else {
        userAddedRef.current = true; // Zaten var, bir daha kontrol etme
      }
    }
  }, [userInfo, coordinators, setCoordinators]);

  // Tüm olası sütunlar
  const allColumns = {
    ad: { label: 'İşletme Adı', defaultVisible: true },
    ustaSayisi: { label: 'Usta Sayısı', defaultVisible: false },
    defterTutma: { label: 'Defter Tutma', defaultVisible: false },
    ucretOdeme: { label: 'Ücret Ödeme', defaultVisible: false },
    ustaOgretici: { label: 'Usta Öğretici', defaultVisible: false },
    devletDestegi: { label: 'Devlet Desteği', defaultVisible: false },
    maasDekontuTeslimi: { label: 'Maaş Dekontu', defaultVisible: false },
    koordinator: { label: 'Koordinatör', defaultVisible: true },
    ustaOgreticiAdi: { label: 'Usta Öğr. Adı', defaultVisible: false },
    telefon: { label: 'Telefon', defaultVisible: false },
    faks: { label: 'Faks', defaultVisible: false },
    adres: { label: 'Adres', defaultVisible: false },
  };

  // Varsayılan görünür sütunlar
  const getDefaultVisibleColumns = () => {
    const defaults = {};
    Object.keys(allColumns).forEach((key) => {
      defaults[key] = allColumns[key].defaultVisible;
    });
    return defaults;
  };

  const [visibleColumns, setVisibleColumns] = useState(() => {
    const saved = localStorage.getItem('companyVisibleColumns');
    return saved ? JSON.parse(saved) : getDefaultVisibleColumns();
  });

  // Görünür sütunları kaydet
  useEffect(() => {
    localStorage.setItem(
      'companyVisibleColumns',
      JSON.stringify(visibleColumns)
    );
  }, [visibleColumns]);

  const toggleColumn = (columnKey) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnKey]: !prev[columnKey],
    }));
  };

  const resetColumns = () => {
    setVisibleColumns(getDefaultVisibleColumns());
    showToast('Sütunlar varsayılana döndürüldü');
  };

  const t =
    theme === 'light'
      ? {
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          tableHeader: 'bg-gray-100',
          incrementButton: 'text-gray-700',
          dropdown: 'bg-white border-gray-200 shadow-lg',
        }
      : {
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          tableHeader: 'bg-gray-700',
          incrementButton: 'text-white',
          dropdown: 'bg-gray-800 border-gray-600 shadow-2xl',
        };

  // Sıralama fonksiyonu
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filtrelenmiş işletmeler
  const filteredCompanies = businessCompanies.filter((c) =>
    c.ad.toLowerCase().includes(searchCompanyTerm.toLowerCase())
  );

  // Sıralanmış işletmeler
  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let aValue, bValue;

    switch (sortConfig.key) {
      case 'ad':
        aValue = a.ad.toLowerCase();
        bValue = b.ad.toLowerCase();
        break;
      case 'ustaSayisi':
        aValue = parseInt(a.ustaSayisi) || 0;
        bValue = parseInt(b.ustaSayisi) || 0;
        break;
      case 'koordinator':
        const coordA = coordinators.find((c) => c.id === a.koordinatorId);
        const coordB = coordinators.find((c) => c.id === b.koordinatorId);
        aValue = coordA ? coordA.ad.toLowerCase() : '';
        bValue = coordB ? coordB.ad.toLowerCase() : '';
        break;
      case 'defterTutma':
        aValue = a.defterTutma ? 1 : 0;
        bValue = b.defterTutma ? 1 : 0;
        break;
      case 'ucretOdeme':
        aValue = a.ucretOdeme ? 1 : 0;
        bValue = b.ucretOdeme ? 1 : 0;
        break;
      case 'ustaOgretici':
        aValue = a.ustaOgretici ? 1 : 0;
        bValue = b.ustaOgretici ? 1 : 0;
        break;
      case 'devletDestegi':
        aValue = a.devletDestegi ? 1 : 0;
        bValue = b.devletDestegi ? 1 : 0;
        break;
      case 'maasDekontuTeslimi':
        aValue = a.maasDekontuTeslimi ? 1 : 0;
        bValue = b.maasDekontuTeslimi ? 1 : 0;
        break;
      case 'ustaOgreticiAdi':
        aValue = (a.ustaOgreticiAdi || '').toLowerCase();
        bValue = (b.ustaOgreticiAdi || '').toLowerCase();
        break;
      case 'vergiNo':
        aValue = a.vergiNo || '';
        bValue = b.vergiNo || '';
        break;
      case 'adres':
        aValue = (a.adres || '').toLowerCase();
        bValue = (b.adres || '').toLowerCase();
        break;
      case 'telefon':
        aValue = a.telefon || '';
        bValue = b.telefon || '';
        break;
      case 'faks':
        aValue = a.faks || '';
        bValue = b.faks || '';
        break;
      case 'email':
        aValue = (a.email || '').toLowerCase();
        bValue = (b.email || '').toLowerCase();
        break;
      case 'yetkiliKisi':
        aValue = (a.yetkiliKisi || '').toLowerCase();
        bValue = (b.yetkiliKisi || '').toLowerCase();
        break;
      case 'notlar':
        aValue = (a.notlar || '').toLowerCase();
        bValue = (b.notlar || '').toLowerCase();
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

  const addCoordinator = () => {
    const trimmedName = newCoordinatorName.trim();

    if (!trimmedName) return;

    // Aynı isimde koordinatör var mı kontrol et
    const exists = coordinators.some(
      (c) => c.ad.toLowerCase() === trimmedName.toLowerCase()
    );

    if (exists) {
      showToast('Bu isimde bir koordinatör zaten var!', 'error');
      return;
    }

    setCoordinators([...coordinators, { id: Date.now(), ad: trimmedName }]);
    setNewCoordinatorName('');
    showToast('Koordinatör eklendi!');
  };

  const deleteCoordinator = (id) => {
    const filtered = coordinators.filter((c) => c.id !== id);
    setCoordinators(filtered);
    showToast('Koordinatör silindi!');
    setDeleteCoordinatorConfirm(null);
  };

  const startEditingCoordinator = (id, name) => {
    setEditingCoordinatorId(id);
    setEditingCoordinatorName(name);
  };

  const saveEditingCoordinator = () => {
    setCoordinators(
      coordinators.map((c) =>
        c.id === editingCoordinatorId ? { ...c, ad: editingCoordinatorName } : c
      )
    );
    setEditingCoordinatorId(null);
    setEditingCoordinatorName('');
    showToast('Koordinatör güncellendi!');
  };

  const cancelEditingCoordinator = () => {
    setEditingCoordinatorId(null);
    setEditingCoordinatorName('');
  };

  const openCompanyModal = (mode, company = {}) => {
    setModalMode(mode);
    setIsNewCompanyFlow(mode === 'add'); // ⭐ Yeni ekleme mi?

    if (mode === 'edit') {
      setEditingId(company.id);
      setFormData({
        ad: company.ad || '',
        koordinatorId: company.koordinatorId || '',
        ustaOgreticiAdi: company.ustaOgreticiAdi || '',
        telefon: company.telefon || '',
        faks: company.faks || '',
        adres: company.adres || '',
      });
    } else {
      setEditingId(null);

      // Kullanıcı koordinatörünü bul
      const userFullName = userInfo
        ? `${userInfo.name} ${userInfo.surname}`
        : '';
      const userCoordinator = coordinators.find(
        (coord) => coord.ad === userFullName
      );

      // Yeni ekleme için ön tanımlı değerler
      setFormData({
        koordinatorId: userCoordinator ? userCoordinator.id : '',
      });
    }
    setShowModal(true);
  };

  // ⭐ YENİ FONKSİYON: ADFD'den gelen ID ile işletmeyi kaydet
  const handleSaveNewCompanyFromADFD = (newCompanyId) => {
    setBusinessCompanies([
      ...businessCompanies,
      { ...formData, id: newCompanyId },
    ]);

    setShowModal(false); // İşletme modalını kapat
    setShowMonthlyFormModal(false); // ADFD modalını kapat
    setFormData({});
    setIsNewCompanyFlow(false);

    showToast('✅ İşletme başarıyla eklendi!');
  };

  const saveCompany = () => {
    if (!formData.ad) {
      showToast('İşletme adı gerekli!', 'error');
      return;
    }

    // ⭐ Sadece DÜZENLEME modunda çalışsın
    if (modalMode === 'edit') {
      setBusinessCompanies(
        businessCompanies.map((c) =>
          c.id === editingId ? { ...formData, id: editingId } : c
        )
      );
      showToast('İşletme güncellendi!');
      setShowModal(false);
      setFormData({});
    } else {
      // ⭐ Yeni ekleme modunda ADFD olmadan kaydetme
      const newId = Date.now();
      setBusinessCompanies([...businessCompanies, { ...formData, id: newId }]);
      showToast('İşletme eklendi!');
      setShowModal(false);
      setFormData({});
      setIsNewCompanyFlow(false);
    }
  };

  // Usta sayısını artır/azalt fonksiyonları
  const increaseUstaSayisi = () => {
    const current = formData.ustaSayisi || 1;
    if (current < 10) {
      setFormData({ ...formData, ustaSayisi: current + 1 });
    }
  };

  const decreaseUstaSayisi = () => {
    const current = formData.ustaSayisi || 1;
    if (current > 1) {
      setFormData({ ...formData, ustaSayisi: current - 1 });
    }
  };

  if (activeTab !== 'koordinatorluk') return null;

  // Görünür sütun sayısı (İşlemler hariç)
  const visibleColumnCount = Object.values(visibleColumns).filter(
    (v) => v
  ).length;

  return (
    <div className="p-6">
      {/* Koordinatör Yönetimi */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-8`}>
        <h2
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          Koordinatörler
        </h2>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Yeni koordinatör ekle..."
            value={newCoordinatorName}
            onChange={(e) => setNewCoordinatorName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCoordinator()}
            className={`flex-1 px-4 py-2 rounded-lg border ${t.input}`}
            style={{ fontSize: `${fontSize}px` }}
          />
          <button
            onClick={addCoordinator}
            className={`px-4 py-2 rounded-lg ${t.button}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {coordinators.map((coord) => {
            // Kullanıcı adı mı kontrol et (ad-soyad eşleşmesi)
            const userFullName = userInfo
              ? `${userInfo.name} ${userInfo.surname}`
              : '';
            const isUserCoordinator = coord.ad === userFullName;

            return (
              <div
                key={coord.id}
                className={`${t.card} border ${t.border} rounded-lg p-4 ${
                  isUserCoordinator ? 'border-blue-500 border-2' : ''
                }`}
              >
                {editingCoordinatorId === coord.id ? (
                  <div className="flex flex-col gap-2">
                    <input
                      type="text"
                      value={editingCoordinatorName}
                      onChange={(e) =>
                        setEditingCoordinatorName(e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEditingCoordinator();
                        else if (e.key === 'Escape') cancelEditingCoordinator();
                      }}
                      className={`w-full px-2 py-1 rounded border ${t.input}`}
                      style={{ fontSize: `${fontSize}px` }}
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={saveEditingCoordinator}
                        className="flex-1 p-1 rounded bg-green-600 hover:bg-green-700 text-white text-xs"
                      >
                        Kaydet
                      </button>
                      <button
                        onClick={cancelEditingCoordinator}
                        className="flex-1 p-1 rounded bg-gray-400 hover:bg-gray-500 text-white text-xs"
                      >
                        İptal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span
                        className={t.text}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {coord.ad}
                      </span>
                      {isUserCoordinator && (
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                          Siz
                        </span>
                      )}
                    </div>
                    {!isUserCoordinator && (
                      <div className="flex gap-1">
                        <button
                          onClick={() =>
                            startEditingCoordinator(coord.id, coord.ad)
                          }
                          className="p-2 rounded bg-blue-100 hover:bg-blue-200 text-blue-600 transition"
                          title="Düzenle"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteCoordinatorConfirm(coord.id)}
                          className="p-2 rounded bg-red-100 hover:bg-red-200 text-red-600 transition"
                          title="Sil"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {coordinators.length === 0 && (
            <div
              className={`p-4 rounded-lg text-center ${t.textSecondary} col-span-full`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Koordinatör bilgisi yükleniyor...
            </div>
          )}
        </div>
      </div>

      {/* İşletme Yönetimi */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 10}px` }}
          >
            İşletme Bilgileri
          </h2>
          <div className="flex gap-3">
            {/* Sütun Seçici Butonu */}
            <div className="relative">
              <button
                onClick={() => setShowColumnSelector(!showColumnSelector)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Settings size={20} />
                Sütunlar
              </button>

              {/* Sütun Seçici Dropdown */}
              {showColumnSelector && (
                <div
                  className={`absolute right-0 top-full mt-2 ${t.dropdown} rounded-lg border ${t.border} p-4 z-50 min-w-[280px]`}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3
                      className={`font-bold ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Görünür Sütunlar
                    </h3>
                    <button
                      onClick={() => setShowColumnSelector(false)}
                      className={`p-1 rounded ${t.hover}`}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    {Object.entries(allColumns).map(([key, column]) => (
                      <label
                        key={key}
                        className={`flex items-center gap-3 p-2 rounded ${t.hover} cursor-pointer`}
                      >
                        <input
                          type="checkbox"
                          checked={visibleColumns[key]}
                          onChange={() => toggleColumn(key)}
                          className="w-4 h-4 cursor-pointer"
                        />
                        <span
                          className={t.text}
                          style={{ fontSize: `${fontSize - 1}px` }}
                        >
                          {column.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={resetColumns}
                    className={`w-full px-3 py-2 rounded ${t.buttonSecondary}`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Varsayılana Dön
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => openCompanyModal('add')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Plus size={20} />
              Yeni İşletme
            </button>
          </div>
        </div>

        {/* Arama */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="İşletme adı ile ara..."
            value={searchCompanyTerm}
            onChange={(e) => setSearchCompanyTerm(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
            style={{ fontSize: `${fontSize}px` }}
          />
        </div>

        {/* Tablo */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={t.tableHeader}>
              <tr>
                {visibleColumns.ad && (
                  <th
                    className={`px-4 py-3 text-left ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('ad')}
                  >
                    <div className="flex items-center gap-2">
                      İşletme Adı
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
                )}
                {visibleColumns.ustaSayisi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('ustaSayisi')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Usta Sayısı
                      {sortConfig.key === 'ustaSayisi' ? (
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
                )}
                {visibleColumns.defterTutma && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('defterTutma')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Defter Tutma
                      {sortConfig.key === 'defterTutma' ? (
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
                )}
                {visibleColumns.ucretOdeme && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('ucretOdeme')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Ücret Ödeme
                      {sortConfig.key === 'ucretOdeme' ? (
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
                )}
                {visibleColumns.ustaOgretici && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('ustaOgretici')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Usta Öğretici
                      {sortConfig.key === 'ustaOgretici' ? (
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
                )}
                {visibleColumns.devletDestegi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('devletDestegi')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Devlet Desteği
                      {sortConfig.key === 'devletDestegi' ? (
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
                )}
                {visibleColumns.maasDekontuTeslimi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('maasDekontuTeslimi')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Maaş Dekontu
                      {sortConfig.key === 'maasDekontuTeslimi' ? (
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
                )}
                {visibleColumns.koordinator && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('koordinator')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Koordinatör
                      {sortConfig.key === 'koordinator' ? (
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
                )}
                {visibleColumns.ustaOgreticiAdi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('ustaOgreticiAdi')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Usta Öğr. Adı
                      {sortConfig.key === 'ustaOgreticiAdi' ? (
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
                )}
                {visibleColumns.telefon && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('telefon')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Telefon
                      {sortConfig.key === 'telefon' ? (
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
                )}
                {visibleColumns.faks && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('faks')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Faks
                      {sortConfig.key === 'faks' ? (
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
                )}
                {visibleColumns.adres && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold cursor-pointer`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                    onClick={() => handleSort('adres')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      Adres
                      {sortConfig.key === 'adres' ? (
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
                )}
                <th
                  className={`px-4 py-3 text-center ${t.text} font-semibold`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedCompanies.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleColumnCount + 1}
                    className={`px-4 py-8 text-center ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {searchCompanyTerm
                      ? 'Sonuç bulunamadı'
                      : 'Henüz işletme eklenmemiş'}
                  </td>
                </tr>
              ) : (
                sortedCompanies.map((company) => (
                  <tr
                    key={company.id}
                    className={`border-t ${t.border} ${t.hover}`}
                  >
                    {visibleColumns.ad && (
                      <td
                        className={`px-4 py-3 ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {company.ad}
                      </td>
                    )}
                    {visibleColumns.ustaSayisi && (
                      <td
                        className={`px-4 py-3 text-center ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {company.ustaSayisi || '-'}
                      </td>
                    )}
                    {visibleColumns.defterTutma && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.defterTutma || '-'}
                      </td>
                    )}
                    {visibleColumns.ucretOdeme && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ucretOdeme || '-'}
                      </td>
                    )}
                    {visibleColumns.ustaOgretici && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ustaOgretici || '-'}
                      </td>
                    )}
                    {visibleColumns.devletDestegi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.devletDestegi || '-'}
                      </td>
                    )}
                    {visibleColumns.maasDekontuTeslimi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.maasDekontuTeslimi || '-'}
                      </td>
                    )}
                    {visibleColumns.koordinator && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {coordinators.find(
                          (c) => c.id === company.koordinatorId
                        )?.ad || '-'}
                      </td>
                    )}
                    {visibleColumns.ustaOgreticiAdi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ustaOgreticiAdi || '-'}
                      </td>
                    )}
                    {visibleColumns.telefon && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.telefon || '-'}
                      </td>
                    )}
                    {visibleColumns.faks && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.faks || '-'}
                      </td>
                    )}
                    {visibleColumns.adres && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.adres
                          ? company.adres.length > 30
                            ? company.adres.substring(0, 30) + '...'
                            : company.adres
                          : '-'}
                      </td>
                    )}
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openCompanyModal('edit', company)}
                          className={`p-2 rounded ${t.buttonSecondary}`}
                          title="Düzenle"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteCompanyConfirm(company.id)}
                          className="p-2 rounded bg-red-100 hover:bg-red-200 text-red-600"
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
      </div>

      {/* İşletme Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className={`${t.card} rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
          >
            <h3
              className={`font-bold mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              {modalMode === 'add' ? 'Yeni İşletme Ekle' : 'İşletme Düzenle'}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* İşletme Adı */}
              <div className="col-span-2">
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşletme Adı <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="İşletme adı"
                  value={formData.ad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, ad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Koordinatör */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Koordinatör
                </label>
                <select
                  value={formData.koordinatorId || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      koordinatorId: Number(e.target.value),
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {coordinators.map((coord) => (
                    <option key={coord.id} value={coord.id}>
                      {coord.ad}
                    </option>
                  ))}
                </select>
              </div>

              {/* Usta Öğretici Adı */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Usta Öğretici Adı
                </label>
                <input
                  type="text"
                  placeholder="Usta öğretici adı"
                  value={formData.ustaOgreticiAdi || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ustaOgreticiAdi: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Telefon */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Telefon
                </label>
                <input
                  type="tel"
                  placeholder="0555 123 4567"
                  value={formData.telefon || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      telefon: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Faks */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Faks (Opsiyonel)
                </label>
                <input
                  type="tel"
                  placeholder="0212 123 4567"
                  value={formData.faks || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      faks: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Adres */}
              <div className="col-span-2">
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Adres
                </label>
                <textarea
                  placeholder="İşletme adresi"
                  value={formData.adres || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, adres: e.target.value })
                  }
                  rows="3"
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
            </div>

            {/* ⭐ YENİ BUTON: AYLIK FORM DOLDUR */}
            <button
              onClick={handleOpenMonthlyFormModal}
              className={`w-full px-4 py-3 rounded mb-3 flex items-center justify-center gap-2 ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              📋 Aylık Değerlendirme Formu Doldur
            </button>

            <div className="flex gap-3">
              <button
                onClick={saveCompany}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {modalMode === 'add' ? 'Ekle' : 'Güncelle'}
              </button>
              <button
                onClick={() => setShowModal(false)}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Koordinatör Silme Onay Modal */}
      {deleteCoordinatorConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              deleteCoordinator(deleteCoordinatorConfirm);
            } else if (e.key === 'Escape') {
              setDeleteCoordinatorConfirm(null);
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
                {
                  coordinators.find((c) => c.id === deleteCoordinatorConfirm)
                    ?.ad
                }
              </span>{' '}
              koordinatörünü silmek istediğinizden emin misiniz?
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
                onClick={() => deleteCoordinator(deleteCoordinatorConfirm)}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteCoordinatorConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* İşletme Silme Onay Modal */}
      {deleteCompanyConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setBusinessCompanies(
                businessCompanies.filter((c) => c.id !== deleteCompanyConfirm)
              );
              showToast('İşletme silindi!');
              setDeleteCompanyConfirm(null);
            } else if (e.key === 'Escape') {
              setDeleteCompanyConfirm(null);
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
                {
                  businessCompanies.find((c) => c.id === deleteCompanyConfirm)
                    ?.ad
                }
              </span>{' '}
              işletmesini silmek istediğinizden emin misiniz?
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
                onClick={() => {
                  setBusinessCompanies(
                    businessCompanies.filter(
                      (c) => c.id !== deleteCompanyConfirm
                    )
                  );
                  showToast('İşletme silindi!');
                  setDeleteCompanyConfirm(null);
                }}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteCompanyConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Form Tipi Seçilmemiş Uyarı Modal */}
      {showFormTypeWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${t.card} rounded-lg p-6 max-w-md w-full mx-4`}>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">⚠️</div>
              <h3
                className={`font-bold mb-2 ${t.text}`}
                style={{ fontSize: `${fontSize + 6}px` }}
              >
                Form Tipi Seçilmemiş
              </h3>
              <p
                className={`${t.textSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Aylık değerlendirme formu doldurmak için önce Form Ayarları'ndan
                aylık form tipini seçmelisiniz.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowFormTypeWarning(false);
                  if (onNavigate) {
                    onNavigate('form-ayarlari');
                  }
                }}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Form Ayarlarına Git
              </button>
              <button
                onClick={() => setShowFormTypeWarning(false)}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Aylık Form Doldur Modal */}
      {showMonthlyFormModal && formData.ad && (
        <AylikFormDoldurModal
          companyId={editingId || Date.now()}
          companyName={formData.ad}
          students={students}
          businessCompanies={businessCompanies}
          onClose={() => setShowMonthlyFormModal(false)}
          showToast={showToast}
          theme={theme}
          fontSize={fontSize}
          isNewCompany={isNewCompanyFlow} // ⭐ YENİ
          onSaveNewCompany={handleSaveNewCompanyFromADFD} // ⭐ YENİ
        />
      )}
    </div>
  );
};

export default CompanyManagement;
