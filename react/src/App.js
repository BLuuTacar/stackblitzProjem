import React, { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown, AlertTriangle } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

// Modüller
import WelcomeModal from './WelcomeModal';
import SchoolInfo from './modules/SchoolInfo';
import StudentManagement from './modules/StudentManagement';
import CompanyManagement from './modules/CompanyManagement';
import SeflikModule from './modules/SeflikModule';
import RehberlikModule from './modules/RehberlikModule';
import KoordinatorlukWrapper from './modules/KoordinatorlukWrapper';
import DeveloperMode from './modules/DeveloperMode';
import OgrenciTanimaModule from './modules/OgrenciTanimaModule';
import RiskHaritasiModule from './modules/RiskHaritasiModule';
import GelisimPlaniModule from './modules/GelisimPlaniModule';
import YillikPlanModule from './modules/YillikPlanModule';
import SortableMenuItem from './SortableMenuItem';
import IsletmeDegerlendirmeModule from './modules/IsletmeDegerlendirmeModule';

// Sayfa bileşenleri
import Dashboard from './pages/Dashboard';
import WeeklySchedulePage from './pages/WeeklySchedulePage';

// Hooks
import { useAppState } from './hooks/useAppState';
import { useMenuManagement } from './hooks/useMenuManagement';
import { useLocalStorage } from './hooks/useLocalStorage';

// Utils
import {
  calculateWeeklyPlan,
  formatDateForDisplay,
} from './utils/weeklyPlanCalculator';

// Constants
import {
  getTheme,
  DEV_MODE_CLICK_COUNT,
  TOAST_DURATION,
  MIN_FONT_SIZE,
  MAX_FONT_SIZE,
} from './constants/index';

const App = () => {
  // State yönetimi
  const state = useAppState();
  const {
    userInfo,
    setUserInfo,
    showWelcomeModal,
    setShowWelcomeModal,
    tempUserName,
    setTempUserName,
    tempUserSurname,
    setTempUserSurname,
    theme,
    setTheme,
    fontSize,
    setFontSize,
    sidebarWidth,
    setSidebarWidth,
    isResizing,
    setIsResizing,
    devMode,
    setDevMode,
    devModeClickCount,
    setDevModeClickCount,
    activeTab,
    setActiveTab,
    selectedSinifForTanima,
    setSelectedSinifForTanima,
    menuOpen,
    setMenuOpen,
    toast,
    setToast,
    schoolInfo,
    setSchoolInfo,
    workCalendar,
    setWorkCalendar,
    mergedWeeks,
    setMergedWeeks,
    weeklySchedule,
    setWeeklySchedule,
    alanAdi,
    setAlanAdi,
    atolyeAdi,
    setAtolyeAdi,
    dallar,
    setDallar,
    students,
    setStudents,
    searchTerm,
    setSearchTerm,
    coordinators,
    setCoordinators,
    newCoordinatorName,
    setNewCoordinatorName,
    editingCoordinatorId,
    setEditingCoordinatorId,
    editingCoordinatorName,
    setEditingCoordinatorName,
    businessCompanies,
    setBusinessCompanies,
    searchCompanyTerm,
    setSearchCompanyTerm,
    showModal,
    setShowModal,
    modalMode,
    setModalMode,
    formData,
    setFormData,
    editingId,
    setEditingId,
    deleteConfirm,
    setDeleteConfirm,
  } = state;

  // Koordinatörlük günleri state'i
  const [companyDays, setCompanyDays] = useState(() => {
    const saved = localStorage.getItem('companyDays');
    return saved ? JSON.parse(saved) : {};
  });

  // companyDays değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('companyDays', JSON.stringify(companyDays));
  }, [companyDays]);

  // Tema objesini al
  const t = getTheme(theme);

  // Geliştirici modu aktivasyon
  const handleDevModeClick = () => {
    const newCount = devModeClickCount + 1;
    setDevModeClickCount(newCount);

    if (newCount >= DEV_MODE_CLICK_COUNT) {
      setDevMode(!devMode);
      showToast(
        devMode ? 'Geliştirici modu kapatıldı' : 'Geliştirici modu açıldı!'
      );
      setDevModeClickCount(0);
    }
  };

  // Menü yönetimi
  const { menuItems, handleDragEnd } = useMenuManagement(
    devMode,
    handleDevModeClick
  );

  // LocalStorage yönetimi
  const { saveUserInfo } = useLocalStorage(state);

  // Drag & drop sensor
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // LocalStorage yükleme zaten useLocalStorage hook'unda

  // Klavye ile geliştirici modu
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '0' && (activeTab === 'dashboard' || activeTab === '')) {
        handleDevModeClick();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [activeTab, devModeClickCount]); // eslint-disable-line react-hooks/exhaustive-deps

  // Haftalık plan güncellemesi
  useEffect(() => {
    const updateWeeklySchedule = () => {
      const { weeks } = calculateWeeklyPlan(workCalendar, mergedWeeks);

      const formatLocalDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      const schedule = [];

      weeks.forEach((week) => {
        if (week.type === 'holiday') {
          const startDate = new Date(week.start);
          const endDate = week.end ? new Date(week.end) : new Date(week.start);

          schedule.push({
            weekNumber: null,
            startDate: formatLocalDate(startDate),
            endDate: formatLocalDate(endDate),
            isMerged: false,
            originalWeeks: [],
            isTatil: true,
            tatilAdi: week.name,
          });
        } else if (week.type === 'normal' || week.type === 'partial') {
          schedule.push({
            weekNumber: week.number,
            startDate: formatLocalDate(week.start),
            endDate: formatLocalDate(week.end),
            isMerged: week.merged || false,
            originalWeeks: week.merged
              ? [week.number, week.mergedWith || week.number + 1]
              : [week.number],
            isTatil: false,
            tatilAdi: '',
          });
        }
      });

      setWeeklySchedule(schedule);
    };

    if (workCalendar && workCalendar.donem1Baslangic) {
      updateWeeklySchedule();
    }
  }, [workCalendar, mergedWeeks]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sidebar resize
  const handleMouseDown = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isResizing) return;

    const newWidth = e.clientX;
    if (newWidth >= 200 && newWidth <= 800) {
      setSidebarWidth(newWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]); // eslint-disable-line react-hooks/exhaustive-deps

  // Kullanıcı yüklendiğinde koordinatör ID 1'i güncelle ve duplikeleri temizle
  useEffect(() => {
    if (userInfo) {
      const fullName = `${userInfo.name} ${userInfo.surname}`;
      setCoordinators((prev) => {
        // ID 1'i güncelle
        const updated = prev.map((coord) =>
          coord.id === 1 ? { ...coord, ad: fullName } : coord
        );

        // Duplikeleri temizle (aynı isimde birden fazla varsa sadece ID 1'i tut)
        const seen = new Set();
        const unique = updated.filter((coord) => {
          const lowerName = coord.ad.toLowerCase();
          if (seen.has(lowerName)) {
            // Duplike bulundu - ID 1 ise tut, değilse at
            return coord.id === 1;
          }
          seen.add(lowerName);
          return true;
        });

        return unique;
      });
    }
  }, [userInfo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Toast göster
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), TOAST_DURATION);
  };

  // Hoşgeldin modal işlemleri
  const handleWelcomeSubmit = () => {
    if (tempUserName.trim() && tempUserSurname.trim()) {
      const newUserInfo = {
        name: tempUserName.trim(),
        surname: tempUserSurname.trim(),
      };
      saveUserInfo(newUserInfo);

      // Koordinatör ID 1'i kullanıcının adıyla güncelle
      const fullName = `${newUserInfo.name} ${newUserInfo.surname}`;
      const updatedCoordinators = coordinators.map((coord) =>
        coord.id === 1 ? { ...coord, ad: fullName } : coord
      );
      setCoordinators(updatedCoordinators);

      setShowWelcomeModal(false);
      showToast('Hoş geldiniz!');
    }
  };

  // Menü toggle
  const toggleMenu = (menu) => {
    setMenuOpen({ ...menuOpen, [menu]: !menuOpen[menu] });
  };

  // Hafta birleştirme fonksiyonları
  const mergeWithPrevious = (weekNumber) => {
    if (!workCalendar) return; // workCalendar yüklenene kadar bekle

    // ✅ MEVCUT birleştirmelerle hesapla!
    const currentPlan = calculateWeeklyPlan(workCalendar, mergedWeeks);
    const targetWeek = currentPlan.weeks.find((w) => w.number === weekNumber);

    if (!targetWeek) return;

    // ✅ Önceki haftayı bul
    const targetIndex = currentPlan.weeks.findIndex(
      (w) => w.number === weekNumber
    );
    const prevWeek = currentPlan.weeks[targetIndex - 1];

    if (!prevWeek || prevWeek.type === 'holiday') return;

    const mergeId = `${targetWeek.start.getTime()}-prev`;

    // Aynı ID'ye sahip birleştirme varsa ekleme
    if (mergedWeeks.some((m) => m.id === mergeId)) return;

    setMergedWeeks([
      ...mergedWeeks,
      {
        id: mergeId,
        week: weekNumber,
        direction: 'previous',
        weekStartDate: targetWeek.start.getTime(), // Hedef haftanın tarihi
        resultWeekStartDate: prevWeek.start.getTime(), // ✅ Sonuç haftanın tarihi (önceki hafta)
      },
    ]);
    showToast(`${weekNumber - 1}. ve ${weekNumber}. haftalar birleştirildi`);
  };

  const mergeWithNext = (weekNumber) => {
    if (!workCalendar) return; // workCalendar yüklenene kadar bekle

    // ✅ MEVCUT birleştirmelerle hesapla!
    const currentPlan = calculateWeeklyPlan(workCalendar, mergedWeeks);
    const targetWeek = currentPlan.weeks.find((w) => w.number === weekNumber);

    if (!targetWeek) return;

    const mergeId = `${targetWeek.start.getTime()}-next`;

    // Aynı ID'ye sahip birleştirme varsa ekleme
    if (mergedWeeks.some((m) => m.id === mergeId)) return;

    setMergedWeeks([
      ...mergedWeeks,
      {
        id: mergeId,
        week: weekNumber,
        direction: 'next',
        weekStartDate: targetWeek.start.getTime(), // Hedef haftanın tarihi
        resultWeekStartDate: targetWeek.start.getTime(), // ✅ Sonuç haftanın tarihi (aynı hafta)
      },
    ]);
    showToast(`${weekNumber}. ve ${weekNumber + 1}. haftalar birleştirildi`);
  };

  const unmergeWeeks = (weekStartDate) => {
    // ✅ Sonuç haftanın tarihine göre sil (ekranda görünen haftanın tarihi)
    setMergedWeeks(
      mergedWeeks.filter((m) => m.resultWeekStartDate !== weekStartDate)
    );
    showToast(`Hafta birleştirmesi çözüldü`);
  };

  const clearAllMerges = () => {
    setMergedWeeks([]);
    showToast('Tüm hafta birleştirmeleri temizlendi');
  };

  const openCalendar = () => {
    setActiveTab('calisma-takvimi');
  };

  // ✅ localStorage yüklenene kadar bekle
  if (fontSize === null || sidebarWidth === null || mergedWeeks === null) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="text-4xl mb-4">🎓</div>
          <div className="text-lg text-gray-600">Yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen ${t.bg}`}>
      {/* Hoşgeldin Modal */}
      <WelcomeModal
        showWelcomeModal={showWelcomeModal}
        tempUserName={tempUserName}
        setTempUserName={setTempUserName}
        tempUserSurname={tempUserSurname}
        setTempUserSurname={setTempUserSurname}
        handleWelcomeSubmit={handleWelcomeSubmit}
        theme={theme}
        fontSize={fontSize}
      />

      {/* Sidebar */}
      <div
        className={`${t.sidebar} overflow-y-auto relative`}
        style={{ width: `${sidebarWidth}px` }}
      >
        {/* Resize Handle */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 transition-colors"
          onMouseDown={handleMouseDown}
        />

        {/* Logo & Kullanıcı */}
        <div className="p-4 border-b" style={{ borderColor: t.border }}>
          <div className="flex items-center gap-3 mb-4">
            <div style={{ fontSize: `${fontSize + 24}px` }}>🎓</div>
            <div className="flex-1">
              {userInfo && (
                <>
                  <h1
                    className={`font-bold ${t.text}`}
                    style={{ fontSize: `${fontSize + 6}px` }}
                  >
                    {userInfo.name} {userInfo.surname}
                  </h1>
                  <p
                    className={t.textSecondary}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Hoş geldiniz
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Menüler */}
        <div className="p-2" style={{ paddingBottom: '180px' }}>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={menuItems.map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              {menuItems.map((item) => (
                <SortableMenuItem
                  key={item.id}
                  id={item.id}
                  item={item}
                  activeTab={activeTab}
                  menuOpen={menuOpen}
                  toggleMenu={toggleMenu}
                  setActiveTab={setActiveTab}
                  theme={theme}
                  fontSize={fontSize}
                  t={t}
                />
              ))}
            </SortableContext>
          </DndContext>
        </div>

        {/* Ayarlar - En altta sabit */}
        <div
          className="fixed bottom-0 left-0 border-t"
          style={{
            width: `${sidebarWidth}px`,
            borderColor: t.border,
            backgroundColor: theme === 'light' ? 'white' : '#1f2937',
          }}
        >
          <div className="p-4">
            <div className="mb-3">
              <label
                className={`block mb-2 font-semibold ${t.text} text-center`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Tema
              </label>
              <button
                onClick={() => {
                  const newTheme = theme === 'light' ? 'dark' : 'light';
                  setTheme(newTheme);
                }}
                className={`w-full px-4 py-2 rounded ${t.button}`}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                {theme === 'light' ? '🌙 Karanlık' : '☀️ Aydınlık'}
              </button>
            </div>

            <div>
              <label
                className={`block mb-2 font-semibold ${t.text} text-center`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Yazı Boyutu
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const newSize = Math.max(MIN_FONT_SIZE, fontSize - 2);
                    setFontSize(newSize);
                  }}
                  className={`flex-1 px-3 py-2 rounded ${t.buttonSecondary}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  A-
                </button>
                <button
                  onClick={() => {
                    const newSize = Math.min(MAX_FONT_SIZE, fontSize + 2);
                    setFontSize(newSize);
                  }}
                  className={`flex-1 px-3 py-2 rounded ${t.buttonSecondary}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  A+
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ana İçerik */}
      <div className="flex-1 overflow-y-auto">
        {/* Ana Sayfa */}
        {activeTab === '' && (
          <Dashboard
            students={students}
            businessCompanies={businessCompanies}
            coordinators={coordinators}
            theme={theme}
            fontSize={fontSize}
            t={t}
          />
        )}

        {/* Haftaları Düzenle */}
        {activeTab === 'haftaları-duzenle' && (
          <WeeklySchedulePage
            workCalendar={workCalendar}
            mergedWeeks={mergedWeeks}
            calculateWeeklyPlan={calculateWeeklyPlan}
            mergeWithPrevious={mergeWithPrevious}
            mergeWithNext={mergeWithNext}
            unmergeWeeks={unmergeWeeks}
            clearAllMerges={clearAllMerges}
            formatDateForDisplay={formatDateForDisplay}
            theme={theme}
            fontSize={fontSize}
            t={t}
            ChevronUp={ChevronUp}
            ChevronDown={ChevronDown}
            AlertTriangle={AlertTriangle}
          />
        )}

        {/* Okul Modülü */}
        <SchoolInfo
          schoolInfo={schoolInfo}
          setSchoolInfo={setSchoolInfo}
          workCalendar={workCalendar}
          setWorkCalendar={setWorkCalendar}
          alanAdi={alanAdi}
          setAlanAdi={setAlanAdi}
          dallar={dallar}
          setDallar={setDallar}
          mergedWeeks={mergedWeeks}
          setMergedWeeks={setMergedWeeks}
          calculateWeeklyPlan={calculateWeeklyPlan}
          mergeWithPrevious={mergeWithPrevious}
          mergeWithNext={mergeWithNext}
          unmergeWeeks={unmergeWeeks}
          clearAllMerges={clearAllMerges}
          openCalendar={openCalendar}
          userInfo={userInfo}
          setUserInfo={saveUserInfo}
          showToast={showToast}
          theme={theme}
          fontSize={fontSize}
          activeTab={activeTab}
        />

        {/* Öğrenci Modülü */}
        <StudentManagement
          students={students}
          setStudents={setStudents}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          dallar={dallar}
          businessCompanies={businessCompanies}
          companyDays={companyDays}
          setCompanyDays={setCompanyDays}
          showModal={showModal}
          setShowModal={setShowModal}
          modalMode={modalMode}
          setModalMode={setModalMode}
          formData={formData}
          setFormData={setFormData}
          editingId={editingId}
          setEditingId={setEditingId}
          setDeleteConfirm={setDeleteConfirm}
          showToast={showToast}
          theme={theme}
          fontSize={fontSize}
          activeTab={activeTab}
        />

        {/* Rehberlik Modülü */}
        {activeTab === 'rehberlik' && (
          <RehberlikModule
            theme={theme}
            fontSize={fontSize}
            kullaniciAdi={
              userInfo ? `${userInfo.name} ${userInfo.surname}` : ''
            }
            alanAdi={alanAdi}
            okulAdi={schoolInfo.okulAdi}
            mudurAdi={schoolInfo.mudur}
            egitimYili={schoolInfo.egitimYili}
            workCalendar={workCalendar}
            weeklySchedule={weeklySchedule}
            students={students}
            mergedWeeks={mergedWeeks}
            setActiveTab={setActiveTab}
            setSelectedSinifForTanima={setSelectedSinifForTanima}
          />
        )}

        {/* Koordinatörlük */}
        {activeTab === 'koordinatorluk' && (
          <KoordinatorlukWrapper
            students={students}
            businessCompanies={businessCompanies}
            setBusinessCompanies={setBusinessCompanies}
            coordinators={coordinators}
            setCoordinators={setCoordinators}
            searchCompanyTerm={searchCompanyTerm}
            setSearchCompanyTerm={setSearchCompanyTerm}
            newCoordinatorName={newCoordinatorName}
            setNewCoordinatorName={setNewCoordinatorName}
            editingCoordinatorId={editingCoordinatorId}
            setEditingCoordinatorId={setEditingCoordinatorId}
            editingCoordinatorName={editingCoordinatorName}
            setEditingCoordinatorName={setEditingCoordinatorName}
            showModal={showModal}
            setShowModal={setShowModal}
            modalMode={modalMode}
            setModalMode={setModalMode}
            formData={formData}
            setFormData={setFormData}
            editingId={editingId}
            setEditingId={setEditingId}
            setDeleteConfirm={setDeleteConfirm}
            dallar={dallar}
            userInfo={userInfo}
            theme={theme}
            fontSize={fontSize}
            activeTab={activeTab}
            showToast={showToast}
            schoolInfo={schoolInfo}
            workCalendar={workCalendar}
            companyDays={companyDays}
            setCompanyDays={setCompanyDays}
            dallar={dallar}
            alanAdi={alanAdi}
          />
        )}

        {/* Öğrenci Tanıma */}
        {activeTab === 'ogrenci-tanima' && (
          <OgrenciTanimaModule
            theme={theme}
            fontSize={fontSize}
            students={students}
            dallar={dallar}
            initialSinif={selectedSinifForTanima}
            okulAdi={schoolInfo.okulAdi}
            egitimYili={schoolInfo.egitimYili}
            alanAdi={alanAdi}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Risk Haritası */}
        {activeTab === 'risk-haritasi' && (
          <RiskHaritasiModule
            theme={theme}
            fontSize={fontSize}
            students={students}
            dallar={dallar}
            okulAdi={schoolInfo.okulAdi}
            egitimYili={schoolInfo.egitimYili}
            alanAdi={alanAdi}
            onNavigate={setActiveTab}
            initialSinif={selectedSinifForTanima}
          />
        )}

        {/* Gelişim Planı */}
        {activeTab === 'gelisim-plani' && (
          <GelisimPlaniModule
            theme={theme}
            fontSize={fontSize}
            dallar={dallar}
            students={students}
            companies={businessCompanies}
            okulAdi={schoolInfo.okulAdi}
            egitimYili={schoolInfo.egitimYili}
            alanAdi={alanAdi}
            kullaniciAdi={
              userInfo ? `${userInfo.name} ${userInfo.surname}` : ''
            }
            koordinatorMudurYardimcisi={schoolInfo.koordinatorMudurYardimcisi}
          />
        )}

        {/* Yıllık Planlar */}
        {activeTab === 'yillik-planlar' && (
          <YillikPlanModule
            theme={theme}
            fontSize={fontSize}
          />
        )}

        {/* Şeflik */}
        {activeTab === 'seflik' && (
          <SeflikModule
            theme={theme}
            fontSize={fontSize}
            kullaniciAdi={
              userInfo ? `${userInfo.name} ${userInfo.surname}` : ''
            }
            alanAdi={alanAdi}
            atolyeAdi={atolyeAdi}
            setAtolyeAdi={setAtolyeAdi}
            okulAdi={schoolInfo.okulAdi}
            mudurAdi={schoolInfo.mudur}
            mudurYardimcisiAdi={schoolInfo.koordinatorMudurYardimcisi}
            egitimYili={schoolInfo.egitimYili}
            workCalendar={workCalendar}
            mergedWeeks={mergedWeeks}
          />
        )}

        {/* Geliştirici Modu */}
        <DeveloperMode
          alanAdi={alanAdi}
          setAlanAdi={setAlanAdi}
          dallar={dallar}
          setDallar={setDallar}
          userInfo={userInfo}
          setUserInfo={saveUserInfo}
          students={students}
          setStudents={setStudents}
          businessCompanies={businessCompanies}
          setBusinessCompanies={setBusinessCompanies}
          coordinators={coordinators}
          showToast={showToast}
          theme={theme}
          fontSize={fontSize}
          activeTab={activeTab}
          devMode={devMode}
        />
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50">
          <div
            className={`px-6 py-4 rounded-lg shadow-lg ${
              toast.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
            } text-white`}
            style={{ fontSize: `${fontSize}px` }}
          >
            {toast.message}
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${t.card} rounded-lg p-6 max-w-md`}>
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
              Bu kaydı silmek istediğinizden emin misiniz?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (activeTab === 'ogrenci') {
                    setStudents(students.filter((s) => s.id !== deleteConfirm));
                    showToast('Öğrenci silindi!');
                  } else if (activeTab === 'isletme') {
                    setBusinessCompanies(
                      businessCompanies.filter((c) => c.id !== deleteConfirm)
                    );
                    showToast('İşletme silindi!');
                  }
                  setDeleteConfirm(null);
                }}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;