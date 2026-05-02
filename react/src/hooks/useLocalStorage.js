import { useEffect, useRef } from 'react';
import {
  LS_KEYS,
  DEFAULT_WORK_CALENDAR,
  DEFAULT_FONT_SIZE,
  DEFAULT_SIDEBAR_WIDTH,
} from '../constants/index';

export const useLocalStorage = (state) => {
  const {
    userInfo,
    setUserInfo,
    setShowWelcomeModal,
    theme,
    setTheme,
    fontSize,
    setFontSize,
    sidebarWidth,
    setSidebarWidth,
    schoolInfo,
    setSchoolInfo,
    workCalendar,
    setWorkCalendar,
    mergedWeeks,
    setMergedWeeks,
    alanAdi,
    setAlanAdi,
    atolyeAdi, // ✅ Eklendi
    setAtolyeAdi, // ✅ Eklendi
    dallar,
    setDallar,
    students,
    setStudents,
    businessCompanies,
    setBusinessCompanies,
    coordinators,
    setCoordinators,
  } = state;

  // ✅ İlk yükleme kontrolü için ref
  const isFirstRender = useRef(true);

  // İlk yükleme - LocalStorage'dan oku
  useEffect(() => {
    const savedUserInfo = localStorage.getItem(LS_KEYS.USER_INFO);
    if (savedUserInfo) {
      setUserInfo(JSON.parse(savedUserInfo));
    } else {
      setShowWelcomeModal(true);
    }

    const savedTheme = localStorage.getItem(LS_KEYS.THEME);
    console.log('🔍 [LOAD] Saved theme from localStorage:', savedTheme);
    if (savedTheme) {
      setTheme(savedTheme);
      console.log('✅ [LOAD] Theme set to:', savedTheme);
    } else {
      console.log('⚠️ [LOAD] No saved theme found, using default: light');
      setTheme('light'); // Default olarak light
    }

    const savedFontSize = localStorage.getItem(LS_KEYS.FONT_SIZE);
    if (savedFontSize) {
      setFontSize(Number(savedFontSize));
    } else {
      setFontSize(DEFAULT_FONT_SIZE); // Default: 14
    }

    const savedSidebarWidth = localStorage.getItem(LS_KEYS.SIDEBAR_WIDTH);
    if (savedSidebarWidth) {
      setSidebarWidth(Number(savedSidebarWidth));
    } else {
      setSidebarWidth(DEFAULT_SIDEBAR_WIDTH); // Default: 256
    }

    const savedSchoolInfo = localStorage.getItem(LS_KEYS.SCHOOL_INFO);
    if (savedSchoolInfo) setSchoolInfo(JSON.parse(savedSchoolInfo));

    const savedWorkCalendar = localStorage.getItem(LS_KEYS.WORK_CALENDAR);
    if (savedWorkCalendar) {
      setWorkCalendar(JSON.parse(savedWorkCalendar));
    } else {
      setWorkCalendar(DEFAULT_WORK_CALENDAR); // Default kullan
    }

    const savedMergedWeeks = localStorage.getItem(LS_KEYS.MERGED_WEEKS);
    if (savedMergedWeeks) {
      setMergedWeeks(JSON.parse(savedMergedWeeks));
    } else {
      setMergedWeeks([]); // Default: boş array
    }

    const savedAlanAdi = localStorage.getItem(LS_KEYS.ALAN_ADI);
    if (savedAlanAdi) setAlanAdi(savedAlanAdi);

    const savedAtolyeAdi = localStorage.getItem(LS_KEYS.ATOLYE_ADI);
    if (savedAtolyeAdi) setAtolyeAdi(savedAtolyeAdi);

    const savedDallar = localStorage.getItem(LS_KEYS.DALLAR);
    if (savedDallar) setDallar(JSON.parse(savedDallar));

    const savedStudents = localStorage.getItem(LS_KEYS.STUDENTS);
    if (savedStudents) setStudents(JSON.parse(savedStudents));

    const savedCompanies = localStorage.getItem(LS_KEYS.COMPANIES);
    if (savedCompanies) setBusinessCompanies(JSON.parse(savedCompanies));

    const savedCoordinators = localStorage.getItem(LS_KEYS.COORDINATORS);
    if (savedCoordinators) setCoordinators(JSON.parse(savedCoordinators));

    // ✅ İlk render tamamlandı
    isFirstRender.current = false;
  }, []);

  // ✅ SchoolInfo değiştiğinde kaydet (ama ilk render'da değil!)
  useEffect(() => {
    if (!isFirstRender.current) {
      localStorage.setItem(LS_KEYS.SCHOOL_INFO, JSON.stringify(schoolInfo));
    }
  }, [schoolInfo]);

  // ✅ WorkCalendar değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && workCalendar) {
      localStorage.setItem(LS_KEYS.WORK_CALENDAR, JSON.stringify(workCalendar));
    }
  }, [workCalendar]);

  // ✅ Tema değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && theme) {
      console.log('💾 [SAVE] Saving theme to localStorage:', theme);
      localStorage.setItem(LS_KEYS.THEME, theme);
      console.log('✅ [SAVE] Theme saved successfully');
    }
  }, [theme]);

  // ✅ Font boyutu değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && fontSize) {
      localStorage.setItem(LS_KEYS.FONT_SIZE, fontSize.toString());
    }
  }, [fontSize]);

  // ✅ Sidebar genişliği değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && sidebarWidth) {
      localStorage.setItem(LS_KEYS.SIDEBAR_WIDTH, sidebarWidth.toString());
    }
  }, [sidebarWidth]);

  // ✅ Birleştirilmiş haftalar değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && mergedWeeks) {
      localStorage.setItem(LS_KEYS.MERGED_WEEKS, JSON.stringify(mergedWeeks));
    }
  }, [mergedWeeks]);

  // ✅ Alan adı değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && alanAdi) {
      localStorage.setItem(LS_KEYS.ALAN_ADI, alanAdi);
    }
  }, [alanAdi]);

  // ✅ Atölye adı değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && atolyeAdi) {
      localStorage.setItem(LS_KEYS.ATOLYE_ADI, atolyeAdi);
    }
  }, [atolyeAdi]);

  // ✅ Dallar değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && dallar) {
      localStorage.setItem(LS_KEYS.DALLAR, JSON.stringify(dallar));
    }
  }, [dallar]);

  // ✅ Öğrenciler değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && students) {
      localStorage.setItem(LS_KEYS.STUDENTS, JSON.stringify(students));
    }
  }, [students]);

  // ✅ İşletmeler değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && businessCompanies) {
      localStorage.setItem(
        LS_KEYS.COMPANIES,
        JSON.stringify(businessCompanies)
      );
    }
  }, [businessCompanies]);

  // ✅ Koordinatörler değiştiğinde kaydet
  useEffect(() => {
    if (!isFirstRender.current && coordinators) {
      localStorage.setItem(LS_KEYS.COORDINATORS, JSON.stringify(coordinators));
    }
  }, [coordinators]);

  // Kullanıcı bilgisi kaydet fonksiyonu
  const saveUserInfo = (newUserInfo) => {
    setUserInfo(newUserInfo);
    localStorage.setItem(LS_KEYS.USER_INFO, JSON.stringify(newUserInfo));
  };

  return {
    saveUserInfo,
  };
};
