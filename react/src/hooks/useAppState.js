import { useState } from 'react';
import {
  DEFAULT_SCHOOL_INFO,
  DEFAULT_WORK_CALENDAR,
  DEFAULT_DALLAR,
  DEFAULT_COORDINATORS,
  DEFAULT_COMPANIES,
  DEFAULT_ALAN_ADI,
  DEFAULT_ATOLYE_ADI, // ✅ Eklendi
  DEFAULT_FONT_SIZE,
  DEFAULT_SIDEBAR_WIDTH,
} from '../constants/index';
import { SAMPLE_STUDENTS } from '../data/sampleStudents';

export const useAppState = () => {
  // Kullanıcı bilgileri
  const [userInfo, setUserInfo] = useState(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [tempUserName, setTempUserName] = useState('');
  const [tempUserSurname, setTempUserSurname] = useState('');

  // Tema ve UI
  const [theme, setTheme] = useState(null); // localStorage'dan yüklenene kadar null
  const [fontSize, setFontSize] = useState(null); // localStorage'dan yüklenene kadar null
  const [sidebarWidth, setSidebarWidth] = useState(null); // localStorage'dan yüklenene kadar null
  const [isResizing, setIsResizing] = useState(false);

  // Geliştirici modu
  const [devMode, setDevMode] = useState(false);
  const [devModeClickCount, setDevModeClickCount] = useState(0);

  // Navigasyon
  const [activeTab, setActiveTab] = useState('');
  const [selectedSinifForTanima, setSelectedSinifForTanima] = useState(null);

  // Menü durumu
  const [menuOpen, setMenuOpen] = useState({
    okul: false,
    rehberlik: false,
    guvenlik: false,
    koordinatorluk: false,
    planlar: false,
    seneSonu: false,
    gelistirici: false,
  });

  // Toast
  const [toast, setToast] = useState(null);

  // Okul verileri
  const [schoolInfo, setSchoolInfo] = useState(DEFAULT_SCHOOL_INFO);
  const [workCalendar, setWorkCalendar] = useState(null); // localStorage'dan yüklenene kadar null
  const [mergedWeeks, setMergedWeeks] = useState(null); // localStorage'dan yüklenene kadar null
  const [weeklySchedule, setWeeklySchedule] = useState([]);

  // Alan ve Dallar
  const [alanAdi, setAlanAdi] = useState(DEFAULT_ALAN_ADI);
  const [atolyeAdi, setAtolyeAdi] = useState(DEFAULT_ATOLYE_ADI); // ✅ Eklendi
  const [dallar, setDallar] = useState(DEFAULT_DALLAR);

  // Öğrenciler
  const [students, setStudents] = useState(SAMPLE_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');

  // Koordinatörler ve İşletmeler
  const [coordinators, setCoordinators] = useState(DEFAULT_COORDINATORS);
  const [newCoordinatorName, setNewCoordinatorName] = useState('');
  const [editingCoordinatorId, setEditingCoordinatorId] = useState(null);
  const [editingCoordinatorName, setEditingCoordinatorName] = useState('');
  const [businessCompanies, setBusinessCompanies] = useState(DEFAULT_COMPANIES);
  const [searchCompanyTerm, setSearchCompanyTerm] = useState('');

  // Modal ve Form
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  return {
    // Kullanıcı
    userInfo,
    setUserInfo,
    showWelcomeModal,
    setShowWelcomeModal,
    tempUserName,
    setTempUserName,
    tempUserSurname,
    setTempUserSurname,

    // Tema ve UI
    theme,
    setTheme,
    fontSize,
    setFontSize,
    sidebarWidth,
    setSidebarWidth,
    isResizing,
    setIsResizing,

    // Geliştirici modu
    devMode,
    setDevMode,
    devModeClickCount,
    setDevModeClickCount,

    // Navigasyon
    activeTab,
    setActiveTab,
    selectedSinifForTanima,
    setSelectedSinifForTanima,

    // Menü
    menuOpen,
    setMenuOpen,

    // Toast
    toast,
    setToast,

    // Okul
    schoolInfo,
    setSchoolInfo,
    workCalendar,
    setWorkCalendar,
    mergedWeeks,
    setMergedWeeks,
    weeklySchedule,
    setWeeklySchedule,

    // Alan/Dal
    alanAdi,
    setAlanAdi,
    atolyeAdi, // ✅ Eklendi
    setAtolyeAdi, // ✅ Eklendi
    dallar,
    setDallar,

    // Öğrenci
    students,
    setStudents,
    searchTerm,
    setSearchTerm,

    // Koordinatör/İşletme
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

    // Modal/Form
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
  };
};
