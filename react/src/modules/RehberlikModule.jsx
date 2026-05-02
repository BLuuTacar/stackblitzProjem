import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  BookOpen,
  ClipboardList,
  Users,
  GitMerge,
  AlertTriangle,
  Save,
  Settings,
  Download,
  Printer,
} from 'lucide-react';

const RehberlikModule = ({
  theme,
  fontSize,
  kullaniciAdi = '',
  alanAdi = '',
  okulAdi = '',
  mudurAdi = '',
  egitimYili = '',
  workCalendar = {},
  mergedWeeks = [], // Birleştirilmiş haftalar (Haftaları Düzenle'den)
  weeklySchedule = [], // ⚠️ YENİ - Haftaları Düzenle'den gelen hafta bilgileri
  students = [], // Öğrenci listesi
  setActiveTab = () => {},
  setSelectedSinifForTanima = () => {},
}) => {
  const [selectedSinif, setSelectedSinif] = useState(null);
  const [selectedModul, setSelectedModul] = useState(null);
  const [toast, setToast] = useState(null);

  // RehberlikModule.jsx component başına ekle:
  const [karmaPlanSettings, setKarmaPlanSettings] = useState(() => {
    const saved = localStorage.getItem('karmaPlanSettings');
    return saved
      ? JSON.parse(saved)
      : {
          selectedSiniflar: [], // Örn: ['9', '10', '11', '12']
        };
  });
  // Risk kriterleri (37 madde)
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

  const [rehberlikKonulari, setRehberlikKonulari] = useState(() => {
    const saved = localStorage.getItem('rehberlikKonulari');
    if (saved) return JSON.parse(saved);

    return {
      9: Array.from({ length: 36 }, (_, i) => ({
        hafta: i + 1,
        konu: i === 0 ? 'Okula Uyum ve Tanışma' : '',
      })),
      10: Array.from({ length: 36 }, (_, i) => ({
        hafta: i + 1,
        konu: i === 0 ? 'Yeni Dönem Hedefleri' : '',
      })),
      11: Array.from({ length: 36 }, (_, i) => ({
        hafta: i + 1,
        konu: i === 0 ? 'Üniversite Hazırlığı' : '',
      })),
      12: Array.from({ length: 36 }, (_, i) => ({
        hafta: i + 1,
        konu: i === 0 ? 'YKS Hazırlık Süreci' : '',
      })),
    };
  });

  const textareaRefs = useRef({});
  const [workingKonular, setWorkingKonular] = useState({});

  // Yıllık Plan ayarları - TÜM SINIFLAR İÇİN ORTAK
  const [yillikPlanSettings, setYillikPlanSettings] = useState(() => {
    const saved = localStorage.getItem('yillikPlanSettings');
    return saved
      ? JSON.parse(saved)
      : {
          mudurYardimcisi: '',
          subeAdi: '',
          dersSaati: '1',
        };
  });

  // Her sınıf için sayfa sonları
  const [yillikPlanPageBreaks, setYillikPlanPageBreaks] = useState(() => {
    const saved = localStorage.getItem('yillikPlanPageBreaks');
    return saved
      ? JSON.parse(saved)
      : {
          9: [],
          10: [],
          11: [],
          12: [],
        };
  });

  const [showPlanSettings, setShowPlanSettings] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (selectedSinif && selectedModul === 'konular') {
      const currentKonular = rehberlikKonulari[selectedSinif];
      const working = {};
      currentKonular.forEach((item) => {
        working[`${selectedSinif}-${item.hafta}`] = item.konu;
      });
      setWorkingKonular(working);
    }
  }, [selectedSinif, selectedModul, rehberlikKonulari]);

  const handleKeyDown = (e, currentHafta) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        e.preventDefault();
        const textarea = e.target;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const value = textarea.value;
        textarea.value =
          value.substring(0, start) + '\n' + value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 1;
        return;
      } else {
        e.preventDefault();
        const nextHafta = currentHafta + 1;
        if (nextHafta <= 36) {
          const nextTextarea =
            textareaRefs.current[`${selectedSinif}-${nextHafta}`];
          if (nextTextarea) {
            nextTextarea.focus();
            setTimeout(() => {
              nextTextarea.setSelectionRange(0, 0);
            }, 0);
          }
        }
      }
    }
  };

  const saveAllChanges = () => {
    const updatedKonular = { ...rehberlikKonulari };

    Object.keys(textareaRefs.current).forEach((key) => {
      const textarea = textareaRefs.current[key];
      if (textarea) {
        const [sinif, hafta] = key.split('-');
        const value = textarea.value;

        updatedKonular[sinif] = updatedKonular[sinif].map((h) =>
          h.hafta === parseInt(hafta) ? { ...h, konu: value } : h
        );
      }
    });

    setRehberlikKonulari(updatedKonular);
    localStorage.setItem('rehberlikKonulari', JSON.stringify(updatedKonular));
    showToast('Tüm değişiklikler kaydedildi!');
  };

  const handleBackWithSave = () => {
    if (selectedModul === 'konular') {
      saveAllChanges();
    }
    setSelectedModul(null);
  };

  const handleMainMenuWithSave = () => {
    if (selectedModul === 'konular') {
      saveAllChanges();
    }
    setSelectedSinif(null);
    setSelectedModul(null);
  };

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
          cardHover: 'hover:shadow-lg hover:scale-105',
          accent: 'bg-blue-50 border-blue-200',
          input: 'bg-white border-gray-300 text-gray-900',
          textarea:
            'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200',
          tableHeader: 'bg-gray-100',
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
          cardHover: 'hover:shadow-2xl hover:scale-105',
          accent: 'bg-gray-700 border-gray-600',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          textarea:
            'bg-gray-700 border-gray-600 text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500',
          tableHeader: 'bg-gray-700',
        };

  const sinifKartlari = [
    {
      sinif: '9',
      renk: 'from-green-500 to-emerald-600',
      emoji: '🌱',
      baslik: '9. Sınıf',
    },
    {
      sinif: '10',
      renk: 'from-blue-500 to-cyan-600',
      emoji: '🌿',
      baslik: '10. Sınıf',
    },
    {
      sinif: '11',
      renk: 'from-purple-500 to-pink-600',
      emoji: '🌳',
      baslik: '11. Sınıf',
    },
    {
      sinif: '12',
      renk: 'from-orange-500 to-red-600',
      emoji: '🎓',
      baslik: '12. Sınıf',
    },
  ];

  const modulKartlari = [
    {
      id: 'konular',
      baslik: 'Rehberlik Konuları',
      aciklama: 'Sınıf seviyesine göre rehberlik konularını düzenleyin',
      icon: BookOpen,
      renk: 'from-blue-500 to-blue-600',
      aktif: true,
    },
    {
      id: 'planlar',
      baslik: 'Yıllık Plan',
      aciklama: 'Rehberlik çalışmaları için yıllık plan oluşturun',
      icon: ClipboardList,
      renk: 'from-indigo-500 to-indigo-600',
      aktif: true,
    },
    {
      id: 'ogrenci-tanima',
      baslik: 'Öğrenci Tanıma',
      aciklama: 'Öğrenci tanıma formları ve değerlendirme araçları',
      icon: Users,
      renk: 'from-teal-500 to-teal-600',
      aktif: true,
      yakinda: false,
    },
    {
      id: 'risk-haritasi',
      baslik: 'Risk Haritası',
      aciklama: 'Öğrenci risk analizi ve takip sistemi (Sınıf bazlı)',
      icon: AlertTriangle,
      renk: 'from-red-500 to-red-600',
      aktif: true,
      yakinda: false,
    },
  ];

  const genelOzellikler = [
    {
      id: 'karma-plan',
      baslik: 'Karma Plan Oluştur',
      aciklama: 'Tüm sınıf seviyelerini kapsayan karma plan',
      icon: GitMerge,
      renk: 'from-purple-500 to-purple-600',
      aktif: true,
      yakinda: false,
    },
    {
      id: 'risk-haritasi-toplu',
      baslik: 'Toplu Risk Haritası',
      aciklama: 'Tüm sınıfların birleşik risk haritası',
      icon: AlertTriangle,
      renk: 'from-red-500 to-red-600',
      aktif: true,
      yakinda: false,
    },
  ];

  // Hafta hesaplama fonksiyonu
  const calculateWeeklyPlan = () => {
    console.log('🔴 weeklySchedule:', weeklySchedule);
    console.log('🔴 workCalendar:', workCalendar);
    // ⚠️ YENİ - Önce App.js'den gelen weeklySchedule'ı kontrol et
    if (weeklySchedule && weeklySchedule.length > 0) {
      const weeks = [];

      weeklySchedule.forEach((scheduleWeek) => {
        const startDate = new Date(scheduleWeek.startDate + 'T00:00:00');
        const endDate = new Date(scheduleWeek.endDate + 'T00:00:00');

        const formatDateForDisplay = (date) => {
          const day = date.getDate();
          const months = [
            'Ocak',
            'Şubat',
            'Mart',
            'Nisan',
            'Mayıs',
            'Haziran',
            'Temmuz',
            'Ağustos',
            'Eylül',
            'Ekim',
            'Kasım',
            'Aralık',
          ];
          return `${day} ${months[date.getMonth()]}`;
        };

        weeks.push({
          weekNumber: scheduleWeek.weekNumber,
          startDate: startDate,
          endDate: endDate,
          displayText: `${formatDateForDisplay(
            startDate
          )} - ${formatDateForDisplay(endDate)}`,
          month: startDate.toLocaleDateString('tr-TR', { month: 'long' }),
          isTatil: scheduleWeek.isTatil || false,
          tatilAdi: scheduleWeek.tatilAdi || '',
          isMerged: scheduleWeek.isMerged || false,
        });
      });

      // Tatil haftalarını birleştir (art arda aynı tatiller tek satır)
      const consolidatedWeeks = [];
      for (let i = 0; i < weeks.length; i++) {
        const week = weeks[i];

        if (week.isTatil) {
          let lastWeek = week;
          let j = i + 1;

          while (
            j < weeks.length &&
            weeks[j].isTatil &&
            weeks[j].tatilAdi === week.tatilAdi
          ) {
            lastWeek = weeks[j];
            j++;
          }

          const formatDateForDisplay = (date) => {
            const day = date.getDate();
            const months = [
              'Ocak',
              'Şubat',
              'Mart',
              'Nisan',
              'Mayıs',
              'Haziran',
              'Temmuz',
              'Ağustos',
              'Eylül',
              'Ekim',
              'Kasım',
              'Aralık',
            ];
            return `${day} ${months[date.getMonth()]}`;
          };

          consolidatedWeeks.push({
            ...week,
            displayText: `${formatDateForDisplay(
              week.startDate
            )} - ${formatDateForDisplay(lastWeek.endDate)}`,
          });

          i = j - 1;
        } else {
          consolidatedWeeks.push(week);
        }
      }

      return consolidatedWeeks;
    }

    // weeklySchedule yoksa, eski yöntemi kullan (çalışma takviminden)
    const weeks = [];
    let weekNumber = 1;

    const parseDate = (dateStr) => new Date(dateStr + 'T00:00:00');
    const getMonday = (date) => {
      const d = new Date(date);
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1);
      return new Date(d.setDate(diff));
    };
    const getFriday = (monday) => {
      const friday = new Date(monday);
      friday.setDate(friday.getDate() + 4);
      return friday;
    };
    const formatDateForDisplay = (date) => {
      const day = date.getDate();
      const months = [
        'Ocak',
        'Şubat',
        'Mart',
        'Nisan',
        'Mayıs',
        'Haziran',
        'Temmuz',
        'Ağustos',
        'Eylül',
        'Ekim',
        'Kasım',
        'Aralık',
      ];
      return `${day} ${months[date.getMonth()]}`;
    };

    // Tatil kontrolü
    const isTatilWeek = (monday) => {
      // Ara Tatil 1 (Kasım)
      if (workCalendar.araTatil1Baslangic && workCalendar.araTatil1Bitis) {
        const araTatilStart = parseDate(workCalendar.araTatil1Baslangic);
        const araTatilEnd = parseDate(workCalendar.araTatil1Bitis);

        if (monday >= araTatilStart && monday <= araTatilEnd) {
          return { isTatil: true, tatilAdi: 'ARA TATİL' };
        }
      }

      // Yarıyıl Tatili (Ocak-Şubat)
      if (
        workCalendar.yariyilTatilBaslangic &&
        workCalendar.yariyilTatilBitis
      ) {
        const yariyilStart = parseDate(workCalendar.yariyilTatilBaslangic);
        const yariyilEnd = parseDate(workCalendar.yariyilTatilBitis);

        if (monday >= yariyilStart && monday <= yariyilEnd) {
          return { isTatil: true, tatilAdi: 'YARIYIL TATİLİ' };
        }
      }

      // Ara Tatil 2 (Mart)
      if (workCalendar.araTatil2Baslangic && workCalendar.araTatil2Bitis) {
        const araTatil2Start = parseDate(workCalendar.araTatil2Baslangic);
        const araTatil2End = parseDate(workCalendar.araTatil2Bitis);

        if (monday >= araTatil2Start && monday <= araTatil2End) {
          return { isTatil: true, tatilAdi: 'ARA TATİL' };
        }
      }

      // Ramazan Bayramı
      if (
        workCalendar.ramazanBayramiArefesi &&
        workCalendar.ramazanBayramiBitis
      ) {
        const ramazanStart = parseDate(workCalendar.ramazanBayramiArefesi);
        const ramazanEnd = parseDate(workCalendar.ramazanBayramiBitis);

        if (monday >= ramazanStart && monday <= ramazanEnd) {
          return { isTatil: true, tatilAdi: 'RAMAZAN BAYRAMI TATİLİ' };
        }
      }

      // Kurban Bayramı
      if (
        workCalendar.kurbanBayramiArefesi &&
        workCalendar.kurbanBayramiBitis
      ) {
        const kurbanStart = parseDate(workCalendar.kurbanBayramiArefesi);
        const kurbanEnd = parseDate(workCalendar.kurbanBayramiBitis);

        if (monday >= kurbanStart && monday <= kurbanEnd) {
          return { isTatil: true, tatilAdi: 'KURBAN BAYRAMI TATİLİ' };
        }
      }

      return { isTatil: false, tatilAdi: '' };
    };

    if (!workCalendar.donem1Baslangic) return weeks;

    let currentMonday = getMonday(parseDate(workCalendar.donem1Baslangic));
    const yazTatili = parseDate(workCalendar.yazTatiliBaslangic);

    while (currentMonday < yazTatili) {
      const currentFriday = getFriday(currentMonday);
      // Tatil kontrolü - basit tarih karşılaştırması
      let isTatil = false;
      let tatilAdi = '';

      // Ara Tatil 1
      if (workCalendar.araTatil1Baslangic && workCalendar.araTatil1Bitis) {
        const start = parseDate(workCalendar.araTatil1Baslangic);
        const end = parseDate(workCalendar.araTatil1Bitis);
        if (currentMonday >= start && currentMonday <= end) {
          isTatil = true;
          tatilAdi = 'ARA TATİL';
        }
      }

      // Yarıyıl Tatili
      if (
        workCalendar.yariyilTatilBaslangic &&
        workCalendar.yariyilTatilBitis
      ) {
        const start = parseDate(workCalendar.yariyilTatilBaslangic);
        const end = parseDate(workCalendar.yariyilTatilBitis);
        if (currentMonday >= start && currentMonday <= end) {
          isTatil = true;
          tatilAdi = 'YARIYIL TATİLİ';
        }
      }

      // Ara Tatil 2
      if (workCalendar.araTatil2Baslangic && workCalendar.araTatil2Bitis) {
        const start = parseDate(workCalendar.araTatil2Baslangic);
        const end = parseDate(workCalendar.araTatil2Bitis);
        if (currentMonday >= start && currentMonday <= end) {
          isTatil = true;
          tatilAdi = 'ARA TATİL';
        }
      }

      // Ramazan Bayramı
      if (
        workCalendar.ramazanBayramiArefesi &&
        workCalendar.ramazanBayramiBitis
      ) {
        const start = parseDate(workCalendar.ramazanBayramiArefesi);
        const end = parseDate(workCalendar.ramazanBayramiBitis);
        if (currentMonday >= start && currentMonday <= end) {
          isTatil = true;
          tatilAdi = 'RAMAZAN BAYRAMI TATİLİ';
        }
      }

      // Kurban Bayramı
      if (
        workCalendar.kurbanBayramiArefesi &&
        workCalendar.kurbanBayramiBitis
      ) {
        const start = parseDate(workCalendar.kurbanBayramiArefesi);
        const end = parseDate(workCalendar.kurbanBayramiBitis);
        if (currentMonday >= start && currentMonday <= end) {
          isTatil = true;
          tatilAdi = 'KURBAN BAYRAMI TATİLİ';
        }
      }

      weeks.push({
        weekNumber,
        startDate: new Date(currentMonday),
        endDate: new Date(currentFriday),
        displayText: `${formatDateForDisplay(
          currentMonday
        )} - ${formatDateForDisplay(currentFriday)}`,
        month: currentMonday.toLocaleDateString('tr-TR', { month: 'long' }),
        isTatil: isTatil,
        tatilAdi: tatilAdi,
      });

      if (!isTatil) {
        weekNumber++;
      }
      currentMonday.setDate(currentMonday.getDate() + 7);
    }

    // Tatil haftalarını birleştir (özellikle yarıyıl tatili için)
    const consolidatedWeeks = [];
    for (let i = 0; i < weeks.length; i++) {
      const week = weeks[i];

      if (week.isTatil) {
        // Aynı tatil türünden art arda gelen haftaları kontrol et
        let lastWeek = week;
        let j = i + 1;

        while (
          j < weeks.length &&
          weeks[j].isTatil &&
          weeks[j].tatilAdi === week.tatilAdi
        ) {
          lastWeek = weeks[j];
          j++;
        }

        // Birleştirilmiş tatil satırı
        consolidatedWeeks.push({
          ...week,
          displayText: `${formatDateForDisplay(
            week.startDate
          )} - ${formatDateForDisplay(lastWeek.endDate)}`,
        });

        // Birleştirilen haftaları atla
        i = j - 1;
      } else {
        consolidatedWeeks.push(week);
      }
    }

    // "Haftaları Düzenle" modülünden gelen birleştirilmiş haftaları uygula
    if (mergedWeeks && mergedWeeks.length > 0) {
      const finalWeeks = [];
      let weekNum = 1;

      // mergedWeeks'i array formatına çevir (eğer obje formatındaysa)
      const mergedWeeksArray = mergedWeeks.map((m) => {
        if (Array.isArray(m)) {
          return m; // Zaten array
        } else if (m.weeks) {
          return m.weeks; // Obje formatı: { weeks: [3, 4] }
        } else if (typeof m === 'object' && m !== null) {
          // Obje formatı - tüm değerleri array olarak topla
          return Object.values(m).filter((v) => Array.isArray(v))[0] || [];
        } else {
          return []; // Bilinmeyen format
        }
      });

      for (const week of consolidatedWeeks) {
        if (week.isTatil) {
          // Tatil haftaları olduğu gibi ekle
          finalWeeks.push(week);
        } else {
          // Bu hafta birleştirilmiş mi kontrol et
          const mergedGroup = mergedWeeksArray.find((group) =>
            group.includes(week.weekNumber)
          );

          if (mergedGroup && mergedGroup[0] !== week.weekNumber) {
            // Birleştirilmiş hafta (ikinci veya sonraki) - atla
            continue;
          }

          // Normal veya birinci hafta - hafta numarasını güncelle
          finalWeeks.push({
            ...week,
            weekNumber: weekNum,
          });
          weekNum++;
        }
      }

      return finalWeeks;
    }

    return consolidatedWeeks;
  };

  // PDF Export fonksiyonu
  const handlePDFExport = async () => {
    try {
      showToast('📄 PDF oluşturuluyor, lütfen bekleyin...');

      // Yazdırma stilini ekle
      const style = document.createElement('style');
      style.id = 'print-style-rehberlik';
      style.innerHTML = `
        @media print {
          @page {
            size: A4 ${
              selectedModul === 'karma-plan' ? 'portrait' : 'landscape'
            } !important;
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
            background-color: white !important;
            color: black !important;
          }
          
          .no-print {
            display: none !important;
          }
          
          /* Aydınlık tema zorunlu */
          .print-content * {
            background-color: white !important;
            color: black !important;
            border-color: black !important;
          }
          
          /* Tablo stilleri */
          table {
            width: 100% !important;
            border-collapse: collapse !important;
            background-color: white !important;
          }
          
          th {
            background-color: white !important;
            color: black !important;
            font-weight: bold !important;
            border: 1px solid black !important;
            padding: 8px !important;
          }
          
          td {
            background-color: white !important;
            color: black !important;
            border: 1px solid black !important;
            vertical-align: top !important;
            padding: 6px !important;
          }
          
          /* Tatil satırları - siyah-beyaz */
          tr.bg-yellow-50 td {
            background-color: white !important;
            color: black !important;
          }
          
          .text-orange-700 {
            color: black !important;
            font-weight: bold !important;
          }
          
          /* Sayfa sonu */
          .manual-page-break {
            page-break-after: always !important;
          }
          
          /* İmza alanı */
          .signature-section {
            page-break-inside: avoid !important;
            margin-top: 30px !important;
          }
          
          /* Başlık */
          h1, h2, h3, h4 {
            color: black !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `;
      document.head.appendChild(style);

      // Kısa bir gecikme sonra yazdır
      setTimeout(() => {
        window.print();

        // Yazdırma bitince stil'i kaldır
        setTimeout(() => {
          const styleElement = document.getElementById('print-style-rehberlik');
          if (styleElement) {
            styleElement.remove();
          }
        }, 500);
      }, 300);
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
      showToast('PDF oluşturulurken bir hata oluştu!', 'error');
    }
  };

  // Toplu Risk Haritası PDF Export
  const handleTopluRiskHaritasiPDF = () => {
    showToast('📄 PDF oluşturuluyor...');

    const style = document.createElement('style');
    style.id = 'print-style-toplu-risk';
    style.innerHTML = `
      @media print {
        @page {
          size: A4 landscape;
          margin: 1cm 0.5cm 0.5cm 0.5cm;
        }
        
        body * {
          visibility: hidden;
        }
        
        #toplu-risk-table, #toplu-risk-table * {
          visibility: visible;
        }
        
        #toplu-risk-table {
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
        
        .print-only {
          display: block !important;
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
        
        table {
          width: 100% !important;
          border-collapse: collapse !important;
          font-size: 10px !important;
          background-color: #fff !important;
          table-layout: fixed !important;
        }
        
        th, td {
          border: 1px solid #000 !important;
          padding: 1px 2px !important;
          text-align: center !important;
          color: #000 !important;
          background-color: #fff !important;
          font-size: 8px !important;
          line-height: 1 !important;
          height: 14px !important;
          max-height: 14px !important;
        }
        
        th {
          background-color: white !important;
          font-weight: bold !important;
          font-size: 9px !important;
          color: #000 !important;
          padding: 2px 3px !important;
        }
        
        tr {
          height: 14px !important;
          max-height: 14px !important;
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
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        const styleElement = document.getElementById('print-style-toplu-risk');
        if (styleElement) styleElement.remove();
      }, 500);
    }, 300);
  };

  // Yıllık Plan Ayarlar Formu
  const YillikPlanSettings = () => {
    const [tempSettings, setTempSettings] = useState(yillikPlanSettings);

    const handleSave = () => {
      setYillikPlanSettings(tempSettings);
      localStorage.setItem('yillikPlanSettings', JSON.stringify(tempSettings));
      showToast('Ayarlar tüm sınıflar için kaydedildi!');
      setShowPlanSettings(false);
    };

    return (
      <div
        className={`${t.card} rounded-xl border ${t.border} p-6 max-w-2xl mx-auto`}
      >
        <h3
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 4}px` }}
        >
          ⚙️ Yıllık Plan Ayarları (Tüm Sınıflar)
        </h3>

        <div className="space-y-4">
          <div>
            <label
              className={`block mb-2 font-semibold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Müdür Yardımcısı Adı
            </label>
            <input
              type="text"
              value={tempSettings.mudurYardimcisi}
              onChange={(e) =>
                setTempSettings({
                  ...tempSettings,
                  mudurYardimcisi: e.target.value,
                })
              }
              placeholder="Örn: Ahmet Yılmaz"
              className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
              style={{ fontSize: `${fontSize}px` }}
            />
          </div>

          <div>
            <label
              className={`block mb-2 font-semibold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Şube Adı (Opsiyonel)
            </label>
            <input
              type="text"
              value={tempSettings.subeAdi}
              onChange={(e) =>
                setTempSettings({
                  ...tempSettings,
                  subeAdi: e.target.value.toUpperCase(),
                })
              }
              placeholder="Örn: A, B, C, A-B, 9A (boş bırakılabilir)"
              className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
              style={{ fontSize: `${fontSize}px` }}
            />
            <p
              className={`mt-1 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 2}px` }}
            >
              Boş bırakırsanız: "9. SINIF" / Doldurursanız: "9{' '}
              {tempSettings.subeAdi || '[ŞUBE]'} SINIFI"
            </p>
          </div>

          <div>
            <label
              className={`block mb-2 font-semibold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Haftalık Ders Saati
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={tempSettings.dersSaati}
              onChange={(e) =>
                setTempSettings({
                  ...tempSettings,
                  dersSaati: e.target.value,
                })
              }
              className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
              style={{ fontSize: `${fontSize}px` }}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSave}
            className={`flex-1 px-6 py-3 rounded-lg ${t.button} font-semibold`}
            style={{ fontSize: `${fontSize}px` }}
          >
            💾 Kaydet
          </button>
          <button
            onClick={() => setShowPlanSettings(false)}
            className={`flex-1 px-6 py-3 rounded-lg ${t.buttonSecondary}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            İptal
          </button>
        </div>
      </div>
    );
  };

  // Yıllık Plan Görünümü
  const YillikPlanView = () => {
    const weeks = calculateWeeklyPlan();
    const konular = rehberlikKonulari[selectedSinif];
    const pageBreaks = yillikPlanPageBreaks[selectedSinif] || [];
    const filteredWeeks = weeks.filter((w) => w.tatilAdi !== 'Yaz Tatili');

    // Sayfa sonu toggle
    const togglePageBreak = (weekNum) => {
      const newBreaks = pageBreaks.includes(weekNum)
        ? pageBreaks.filter((w) => w !== weekNum)
        : [...pageBreaks, weekNum];

      const updated = {
        ...yillikPlanPageBreaks,
        [selectedSinif]: newBreaks,
      };
      setYillikPlanPageBreaks(updated);
      localStorage.setItem('yillikPlanPageBreaks', JSON.stringify(updated));
    };

    // 37-38. hafta için 36. haftanın konusunu kullan
    const getKonuForWeek = (weekNum) => {
      if (weekNum <= 36) {
        return konular[weekNum - 1]?.konu || '';
      } else {
        return konular[35]?.konu || ''; // 36. haftanın konusu
      }
    };

    const subeText = yillikPlanSettings.subeAdi
      ? `${selectedSinif} ${yillikPlanSettings.subeAdi} SINIFI`
      : `${selectedSinif}. SINIF`;

    return (
      <div className={`${t.card} rounded-xl border ${t.border} p-6`}>
        {showPlanSettings ? (
          <YillikPlanSettings />
        ) : (
          <>
            {/* Başlık ve Butonlar - Yazdırma dışı */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-300 dark:border-gray-600 no-print">
              <div>
                <h3
                  className={`font-bold ${t.text} mb-1`}
                  style={{ fontSize: `${fontSize + 4}px` }}
                >
                  📋 Yıllık Plan - {selectedSinif}. Sınıf
                </h3>
                <p
                  className={`${t.textSecondary}`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  {weeks.filter((w) => !w.isTatil).length} haftalık rehberlik
                  dersi planı
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPlanSettings(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Settings size={18} />
                  Ayarlar
                </button>
                <button
                  onClick={handlePDFExport}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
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
              </div>
            </div>

            {/* PDF İçeriği */}
            <div className="print-content">
              {/* Başlık */}
              <div className="text-center mb-6">
                <h2
                  className={`font-bold ${t.text} mb-2`}
                  style={{ fontSize: `${fontSize + 6}px` }}
                >
                  {okulAdi.toUpperCase()}
                </h2>
                <h3
                  className={`font-bold ${t.text} mb-2`}
                  style={{ fontSize: `${fontSize + 4}px` }}
                >
                  {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI{' '}
                  {alanAdi.toUpperCase()} ALANI
                </h3>
                <h4
                  className={`font-bold ${t.text}`}
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  {subeText.toUpperCase()} REHBERLİK DERSİ ÜNİTELENDİRİLMİŞ
                  YILLIK DERS PLANI
                </h4>
              </div>

              {/* Tablo */}
              <table className={`w-full border-collapse border ${t.border}`}>
                <thead>
                  <tr className={`${t.accent}`}>
                    <th
                      className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                      style={{ fontSize: `${fontSize}px`, width: '60px' }} // 80px → 60px
                    >
                      HAFTA
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                      style={{ fontSize: `${fontSize}px`, width: '80px' }} // 100px → 80px
                    >
                      AY
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                      style={{ fontSize: `${fontSize}px`, width: '200px' }} // 180px → 100px
                    >
                      GÜN
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-3 ${t.text} font-bold text-center`}
                      style={{ fontSize: `${fontSize}px`, width: '50px' }} // 80px → 50px, SINIF SEVİYESİ → SINIF
                    >
                      SINIF
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                      style={{ fontSize: `${fontSize}px` }} // width kaldırıldı - geri kalan alan
                    >
                      HEDEF ve DAVRANIŞLAR
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWeeks.map((week, index) => {
                    const hasPageBreak = pageBreaks.includes(week.weekNumber);
                    const isTatil = week.isTatil;

                    // Tatil satırı - tek hücre
                    if (isTatil) {
                      return (
                        <tr
                          key={`tatil-${index}-${week.startDate.getTime()}`}
                          className={`${
                            hasPageBreak ? 'manual-page-break' : ''
                          } bg-yellow-50`}
                          style={{ backgroundColor: '#fffbeb' }}
                        >
                          <td
                            colSpan={5}
                            className="border border-black px-4 py-3 text-center font-bold text-orange-700"
                            style={{ fontSize: `${fontSize + 2}px` }}
                          >
                            {week.tatilAdi} ({week.displayText})
                          </td>
                        </tr>
                      );
                    }

                    // Normal satır
                    return (
                      <tr
                        key={`week-${index}-${week.weekNumber}`}
                        className={hasPageBreak ? 'manual-page-break' : ''}
                      >
                        <td
                          className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          <div className="flex items-center justify-center gap-1">
                            <span>{week.weekNumber}</span>
                            {/* Sayfa Sonu Butonu */}
                            <button
                              onClick={() => togglePageBreak(week.weekNumber)}
                              className="no-print ml-2"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0',
                                lineHeight: '1',
                                fontWeight: '900',
                              }}
                              title={
                                hasPageBreak
                                  ? 'Sayfa sonunu kaldır'
                                  : 'Bu satırdan sonra sayfa sonu ekle'
                              }
                            >
                              <span
                                className={
                                  hasPageBreak
                                    ? 'text-red-600'
                                    : 'text-green-600'
                                }
                                style={{ fontWeight: '900', fontSize: '16px' }}
                              >
                                →
                              </span>
                            </button>
                          </div>
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {week.month.charAt(0).toUpperCase() +
                            week.month.slice(1)}
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {week.displayText}
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {yillikPlanSettings.dersSaati}
                        </td>
                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {getKonuForWeek(week.weekNumber)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* İmza Alanı - Şeflik Modülü Tarzı */}
              <div className="signature-section mt-12">
                {/* Üst Satır: Kullanıcı (Sol) ve Müdür Yardımcısı (Sağ) */}
                <div className="flex justify-between items-start mb-24">
                  {/* Kullanıcı İmzası - Sol */}
                  <div className="text-center">
                    <div
                      className={`font-bold ${t.text} mb-1`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {kullaniciAdi
                        ? kullaniciAdi.toUpperCase()
                        : '___________________________'}
                    </div>
                    <div
                      className={`${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {alanAdi.toUpperCase()} ÖĞRETMENİ
                    </div>
                  </div>

                  {/* Müdür Yardımcısı - Sağ */}
                  <div className="text-center">
                    <div
                      className={`font-bold ${t.text} mb-1`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {yillikPlanSettings.mudurYardimcisi
                        ? yillikPlanSettings.mudurYardimcisi.toUpperCase()
                        : '___________________________'}
                    </div>
                    <div
                      className={`${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      MÜDÜR YARDIMCISI
                    </div>
                  </div>
                </div>

                {/* Alt Satır: Müdür (Ortalı) */}
                <div className="text-center border-t-2 border-gray-300 pt-8">
                  <div
                    className={`${t.textSecondary} mb-2`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    ....../....../
                    {egitimYili
                      ? egitimYili.split('-')[0].trim()
                      : new Date().getFullYear()}
                  </div>
                  <div
                    className={`font-semibold ${t.text} mb-8`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    UYGUNDUR
                  </div>
                  <div
                    className={`font-bold ${t.text} mb-1`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {mudurAdi
                      ? mudurAdi.toUpperCase()
                      : '___________________________'}
                  </div>
                  <div
                    className={`${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    OKUL MÜDÜRÜ
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  // 👇 BURAYA EKLE
  const KarmaPlanView = () => {
    const [tempSelectedSiniflar, setTempSelectedSiniflar] = useState(
      karmaPlanSettings.selectedSiniflar
    );
    const weeks = calculateWeeklyPlan();
    const filteredWeeks = weeks.filter((w) => w.tatilAdi !== 'Yaz Tatili');

    const toggleSinif = (sinif) => {
      let updated;
      if (tempSelectedSiniflar.includes(sinif)) {
        updated = tempSelectedSiniflar.filter((s) => s !== sinif);
      } else {
        updated = [...tempSelectedSiniflar, sinif].sort(
          (a, b) => parseInt(a) - parseInt(b)
        );
      }

      // State'i güncelle
      setTempSelectedSiniflar(updated);

      // LocalStorage'a otomatik kaydet
      const settings = { selectedSiniflar: updated };
      setKarmaPlanSettings(settings);
      localStorage.setItem('karmaPlanSettings', JSON.stringify(settings));
      showToast('Sınıf seçimi kaydedildi!');
    };

    // Her hafta için konu - seçili sınıfları döngüsel dağıt
    const getKonuForWeek = (weekNum) => {
      if (tempSelectedSiniflar.length === 0) return '';

      // Tek sınıf seçiliyse direkt o sınıfın konusunu al
      if (tempSelectedSiniflar.length === 1) {
        const sinif = tempSelectedSiniflar[0];
        const sinifKonular = rehberlikKonulari[sinif];
        if (weekNum <= 36) {
          return sinifKonular[weekNum - 1]?.konu || '';
        } else {
          return sinifKonular[35]?.konu || '';
        }
      }

      // Çoklu sınıf: Döngüsel dağıtım (round-robin)
      const sinifIndex = (weekNum - 1) % tempSelectedSiniflar.length;
      const selectedSinif = tempSelectedSiniflar[sinifIndex];

      const sinifKonular = rehberlikKonulari[selectedSinif];
      if (weekNum <= 36) {
        return sinifKonular[weekNum - 1]?.konu || '';
      } else {
        return sinifKonular[35]?.konu || '';
      }
    };

    return (
      <div className={`${t.card} rounded-xl border ${t.border} p-6`}>
        {/* Başlık ve Sınıf Seçimi */}
        <div className="mb-6 pb-4 border-b border-gray-300 dark:border-gray-600">
          <h3
            className={`font-bold ${t.text} mb-4`}
            style={{ fontSize: `${fontSize + 4}px` }}
          >
            📋 Karma Plan Oluştur
          </h3>

          {/* Sınıf Checkbox'ları ve PDF Butonları */}
          <div className="flex items-center justify-between gap-4 mb-4">
            {/* Sol: Checkbox'lar */}
            <div className="flex flex-wrap gap-4">
              {['9', '10', '11', '12'].map((sinif) => (
                <label
                  key={sinif}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${t.border} ${t.card} cursor-pointer`}
                >
                  <input
                    type="checkbox"
                    checked={tempSelectedSiniflar.includes(sinif)}
                    onChange={() => toggleSinif(sinif)}
                    className="w-4 h-4"
                  />
                  <span
                    className={`font-semibold ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {sinif}
                  </span>
                </label>
              ))}
            </div>

            {/* Sağ: PDF Butonları */}
            {tempSelectedSiniflar.length > 0 && (
              <div className="flex gap-2 no-print">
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
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Printer size={18} />
                  Yazdır
                </button>
              </div>
            )}
          </div>

          {tempSelectedSiniflar.length === 0 && (
            <p
              className={`mt-4 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              ⚠️ Lütfen en az bir sınıf seçin
            </p>
          )}
        </div>

        {/* PDF İçeriği */}
        {tempSelectedSiniflar.length > 0 && (
          <div className="print-content">
            {/* Başlık */}
            <div className="text-center mb-6">
              <h2
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 6}px` }}
              >
                REHBERLİK YILLIK PLANI
              </h2>
            </div>

            {/* Tablo */}
            <table className={`w-full border-collapse border ${t.border}`}>
              <thead>
                <tr className={`${t.accent}`}>
                  <th
                    className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                    style={{ fontSize: `${fontSize - 2}px`, width: '20px' }}
                  >
                    HAFTA
                  </th>
                  <th
                    className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                    style={{ fontSize: `${fontSize}px`, width: '80px' }}
                  >
                    AY
                  </th>
                  <th
                    className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                    style={{ fontSize: `${fontSize}px`, width: '100px' }}
                  >
                    GÜN
                  </th>
                  <th
                    className={`border ${t.border} px-2 py-3 ${t.text} font-bold text-center`}
                    style={{ fontSize: `${fontSize}px`, width: '40px' }}
                  >
                    {/* Sınıf numarası sütunu - başlık boş */}
                  </th>
                  <th
                    className={`border ${t.border} px-2 py-3 ${t.text} font-bold`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    HEDEF ve DAVRANIŞLAR
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredWeeks.map((week, index) => {
                  const isTatil = week.isTatil;

                  // Tatil satırı
                  if (isTatil) {
                    return (
                      <tr
                        key={`tatil-${index}-${week.startDate.getTime()}`}
                        className="bg-yellow-50"
                        style={{ backgroundColor: '#fffbeb' }}
                      >
                        <td
                          colSpan={5}
                          className="border border-black px-4 py-3 text-center font-bold text-orange-700"
                          style={{ fontSize: `${fontSize + 2}px` }}
                        >
                          {week.tatilAdi} ({week.displayText})
                        </td>
                      </tr>
                    );
                  }

                  // Normal satır
                  return (
                    <tr key={`week-${index}-${week.weekNumber}`}>
                      <td
                        className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {week.weekNumber}
                      </td>
                      <td
                        className={`border ${t.border} px-2 py-2 ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {week.month.charAt(0).toUpperCase() +
                          week.month.slice(1)}
                      </td>
                      <td
                        className={`border ${t.border} px-2 py-2 ${t.text}`}
                        style={{
                          fontSize: `${fontSize}px`,
                          whiteSpace: 'pre-line',
                        }} // whiteSpace eklendi
                      >
                        {week.displayText.replace(' - ', '\n')}{' '}
                        {/* ' - ' yerine '\n' */}
                      </td>
                      <td
                        className={`border ${t.border} px-2 py-2 text-center ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {tempSelectedSiniflar.length === 1
                          ? tempSelectedSiniflar[0]
                          : tempSelectedSiniflar[
                              (week.weekNumber - 1) %
                                tempSelectedSiniflar.length
                            ]}
                      </td>
                      <td
                        className={`border ${t.border} px-2 py-2 ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {getKonuForWeek(week.weekNumber)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  const RehberlikKonulariView = () => {
    const konular = rehberlikKonulari[selectedSinif];

    return (
      <div className={`${t.card} rounded-xl border ${t.border} p-6`}>
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-300 dark:border-gray-600 sticky top-0 bg-inherit z-10">
          <div>
            <h3
              className={`font-bold ${t.text} mb-1`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              {selectedSinif}. Sınıf Rehberlik Konuları
            </h3>
            <p
              className={`${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              36 haftalık rehberlik planı • Enter: Sonraki hafta • Shift+Enter:
              Alt satır
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleBackWithSave}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Geri
            </button>
            <button
              onClick={saveAllChanges}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg ${t.button} font-semibold shadow-lg hover:shadow-xl transition-all`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Save size={20} />
              Kaydet
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {konular.map((hafta) => {
            const key = `${selectedSinif}-${hafta.hafta}`;
            const initialValue =
              workingKonular[key] !== undefined
                ? workingKonular[key]
                : hafta.konu;

            return (
              <div
                key={hafta.hafta}
                className={`flex items-start gap-3 p-3 rounded-lg border ${t.border}`}
              >
                <div
                  className={`flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-lg font-bold bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md`}
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  {hafta.hafta}
                </div>

                <textarea
                  ref={(el) => {
                    if (el) {
                      textareaRefs.current[key] = el;
                      if (el.value === '') el.value = initialValue;
                    }
                  }}
                  defaultValue={initialValue}
                  onKeyDown={(e) => handleKeyDown(e, hafta.hafta)}
                  placeholder={`${hafta.hafta}. hafta rehberlik konusunu yazın...`}
                  className={`flex-1 px-4 py-3 rounded-lg border resize-none ${t.textarea} transition-all`}
                  style={{
                    fontSize: `${fontSize}px`,
                    minHeight: '80px',
                    maxHeight: '200px',
                  }}
                  rows={3}
                />
              </div>
            );
          })}
        </div>

        {/* ⚠️ YENİ - Alt Butonlar */}
        <div className="mt-6 flex justify-end gap-2 pb-4 border-b border-gray-300 dark:border-gray-600">
          <button
            onClick={handleBackWithSave}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Geri
          </button>
          <button
            onClick={saveAllChanges}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg ${t.button} font-semibold shadow-lg hover:shadow-xl transition-all`}
            style={{ fontSize: `${fontSize}px` }}
          >
            <Save size={20} />
            Kaydet
          </button>
        </div>

        <div className={`mt-6 p-4 rounded-lg ${t.accent} border-2`}>
          <p
            className={`${t.text} font-semibold mb-2`}
            style={{ fontSize: `${fontSize}px` }}
          >
            💡 İpuçları:
          </p>
          <ul
            className={`${t.textSecondary} space-y-1`}
            style={{ fontSize: `${fontSize - 1}px` }}
          >
            <li>
              • <strong>Enter tuşu:</strong> Sonraki haftaya geç
            </li>
            <li>
              • <strong>Shift+Enter tuşu:</strong> Aynı hücrede alt satıra geç
            </li>
            <li>
              • <strong>Kaydet butonu:</strong> Tüm değişiklikleri kaydet
            </li>
            <li>
              • <strong>Geri butonu:</strong> Değişiklikleri kaydet ve geri dön
            </li>
          </ul>
        </div>
      </div>
    );
  };

  // Toplu Risk Haritası Görünümü
  const TopluRiskHaritasiView = () => {
    // PDF/Yazdır fonksiyonu - LOCAL
    const handleLocalPDF = () => {
      console.log('🎯 handleLocalPDF çağrıldı!');

      try {
        showToast('📄 PDF oluşturuluyor...');
        console.log('✅ showToast çalıştı');
      } catch (err) {
        console.error('❌ showToast hatası:', err);
      }

      const style = document.createElement('style');
      style.id = 'print-style-toplu-risk-local';
      style.innerHTML = `
        @media print {
          @page {
            size: A4 landscape;
            margin: 1cm 0.5cm 0.5cm 0.5cm;
          }
          
          body * {
            visibility: hidden;
          }
          
          #toplu-risk-table, #toplu-risk-table * {
            visibility: visible;
          }
          
          #toplu-risk-table {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          
          .no-print {
            display: none !important;
          }
          
          table {
            page-break-inside: auto;
          }
          
          tr {
            page-break-inside: avoid;
            page-break-after: auto;
          }
          
          /* 🎨 SİYAH-BEYAZ YAZDIRMA */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color: #000 !important;
            background-color: #fff !important;
            background-image: none !important;
            border-color: #000 !important;
            box-shadow: none !important;
            text-shadow: none !important;
          }
          
          /* Tablo çizgileri siyah */
          table, th, td {
            border: 1px solid #000 !important;
          }
          
          /* Başlıklar kalın */
          th {
            font-weight: bold !important;
            background-color: #f3f4f6 !important;
            padding: 2px 3px !important;
            font-size: 10px !important;
            color: #000 !important;
          }
          
          /* Tablo genişliği sabit */
          table {
            table-layout: fixed !important;
            width: 100% !important;
            font-size: 10px !important;
            border-collapse: collapse !important;
          }
          
          /* Hücre stilleri */
          th, td {
            padding: 2px 3px !important;
            text-align: center !important;
          }
          
          /* ✅ SÜTUN GENİŞLİKLERİ - Sınıf seviyesinden kopyalandı */
          /* Sıra No */
          td:nth-child(1), th:nth-child(1) {
            width: 35px !important;
          }
          
          /* Sınıf/Okul No */
          td:nth-child(2), th:nth-child(2) {
            width: 55px !important;
          }
          
          /* Ad Soyad */
          td:nth-child(3), th:nth-child(3) {
            width: 110px !important;
            text-align: left !important;
            padding-left: 5px !important;
          }
          
          /* Risk kriterleri - 37 sütun */
          td:nth-child(n+4), th:nth-child(n+4) {
            width: calc((100% - 200px) / 37) !important;
            max-width: 20px !important;
            overflow: hidden !important;
            text-overflow: clip !important;
          }
          
          /* Öğrenci satırları */
          td {
            font-size: 10px !important;
            line-height: 1.2 !important;
          }
            max-height: 13px !important;
            vertical-align: middle !important;
          }
          
          /* Satır yüksekliği */
          tr {
            height: 14px !important;
            max-height: 14px !important;
          }
          
          /* Metin siyah */
          td, th, p, span, div {
            color: #000 !important;
          }
        }
      `;

      // ✅ Eski style varsa temizle (cache sorunu)
      const oldStyle = document.getElementById('print-style-toplu-risk-local');
      if (oldStyle) oldStyle.remove();

      document.head.appendChild(style);
      console.log('✅ Print style eklendi');

      setTimeout(() => {
        console.log('🖨️ window.print() çağrılıyor...');
        window.print();
        setTimeout(() => {
          const styleElement = document.getElementById(
            'print-style-toplu-risk-local'
          );
          if (styleElement) {
            styleElement.remove();
            console.log('✅ Print style temizlendi');
          }
        }, 500);
      }, 300);
    };

    // Geri butonu handler
    const handleGeri = () => {
      console.log('🔙 Geri butonu tıklandı');
      try {
        setSelectedModul(null);
        console.log('✅ setSelectedModul(null) çalıştı');
      } catch (err) {
        console.error('❌ setSelectedModul hatası:', err);
      }
    };

    // Tüm öğrencileri sınıfa göre sırala
    const tumOgrenciler = students
      .filter((s) => ['9', '10', '11', '12'].includes(s.sinif))
      .sort((a, b) => {
        if (a.sinif !== b.sinif) {
          return parseInt(a.sinif) - parseInt(b.sinif);
        }
        return a.numara - b.numara;
      });

    const riskData = JSON.parse(
      localStorage.getItem('riskHaritasiData') || '{}'
    );

    // İstatistikler için
    const getStatsForSinif = (sinif) => {
      const sinifOgrencileri = students.filter((s) => s.sinif === sinif);
      const riskliOgrenciSayisi = sinifOgrencileri.filter((s) => {
        const studentData = riskData[s.id];
        return studentData && studentData.filter((r) => r).length > 0;
      }).length;
      const subeAdi = localStorage.getItem(`riskHaritasiSube_${sinif}`) || '';

      return { sinifOgrencileri, riskliOgrenciSayisi, subeAdi };
    };

    // Başlık için şubeler
    const getSubelerString = () => {
      const siniflar = ['9', '10', '11', '12'];
      const subeler = siniflar.map((s) => {
        const sube = localStorage.getItem(`riskHaritasiSube_${s}`) || '';
        return sube ? `${s}${sube}` : `${s}`;
      });
      return subeler.join(', ');
    };

    return (
      <div className={`${t.card} rounded-lg p-6 shadow-lg border ${t.border}`}>
        {/* Başlık ve Butonlar - Yazdırma dışı */}
        <div className="flex items-center justify-between mb-6 no-print">
          {/* Geri Butonu - Sol */}
          <button
            onClick={() => {
              console.log('🔘 Geri butonu onClick tetiklendi');
              handleGeri();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Geri
          </button>

          {/* Başlık - Orta */}
          <div className="text-center flex-1">
            <h2
              className={`font-bold ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              Risk Haritası - Toplu Çıktı
            </h2>
            <p
              className={t.textSecondary}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Tüm sınıfların birleşik risk haritası
            </p>
          </div>

          {/* PDF Butonları - Sağ */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                console.log('🔘 PDF İndir butonu onClick tetiklendi');
                handleLocalPDF();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Download size={18} />
              PDF İndir
            </button>
            <button
              onClick={() => {
                console.log('🔘 Yazdır butonu onClick tetiklendi');
                handleLocalPDF();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Printer size={18} />
              Yazdır
            </button>
          </div>
        </div>

        {/* İstatistikler */}
        <div className="grid grid-cols-4 gap-4 mb-6 no-print">
          {['9', '10', '11', '12'].map((sinif) => {
            const { sinifOgrencileri, riskliOgrenciSayisi, subeAdi } =
              getStatsForSinif(sinif);

            return (
              <div
                key={sinif}
                className={`${t.accent} rounded-lg p-4 border ${t.border}`}
              >
                <div
                  className={`font-bold ${t.text} mb-2`}
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  {sinif}. Sınıf {subeAdi && `(${subeAdi})`}
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <Users size={14} />
                    {sinifOgrencileri.length} öğrenci
                  </div>
                  {riskliOgrenciSayisi > 0 && (
                    <div className="flex items-center gap-1 text-orange-600 font-semibold">
                      <AlertTriangle size={14} />
                      {riskliOgrenciSayisi} riskli
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablo - Print Content */}
        <div id="toplu-risk-table" className="print-content">
          {/* Başlık - Sadece yazdırmada görünür */}
          <div
            className="text-center mb-6 print-only"
            style={{ display: 'none' }}
          >
            <h2 className="font-bold" style={{ fontSize: '11px' }}>
              {okulAdi.toUpperCase()}
            </h2>
            <h3 className="font-bold mt-2" style={{ fontSize: '10px' }}>
              {egitimYili.toUpperCase()} EĞİTİM ÖĞRETİM YILI
            </h3>
            <h4 className="font-bold mt-2" style={{ fontSize: '9px' }}>
              {alanAdi.toUpperCase()} ALANI {getSubelerString()} SINIFLARI RİSK
              HARİTASI
            </h4>
          </div>

          {/* Tablo */}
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
                {tumOgrenciler.map((student, idx) => {
                  const studentData =
                    riskData[student.id] || riskKriterleri.map(() => false);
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
                      <td className={`border ${t.border} px-2 py-2 ${t.text}`}>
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
                    backgroundColor: theme === 'light' ? '#f9fafb' : '#1f2937',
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
                  {riskKriterleri.map((_, index) => {
                    const total = tumOgrenciler.filter((student) => {
                      const studentData =
                        riskData[student.id] || riskKriterleri.map(() => false);
                      return studentData[index];
                    }).length;

                    return (
                      <td
                        key={index}
                        className={`border ${t.border} px-1 py-2 text-center`}
                        style={{
                          backgroundColor:
                            theme === 'light' ? '#f9fafb' : '#1f2937',
                          color: theme === 'light' ? '#000' : '#fff',
                        }}
                      >
                        {total}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bilgilendirme */}
        <div
          className={`mt-6 ${t.accent} rounded-lg p-4 border ${t.border} no-print`}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="text-blue-600 flex-shrink-0 mt-1"
              size={20}
            />
            <div>
              <h4
                className={`font-bold ${t.text} mb-2`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Önemli Bilgiler
              </h4>
              <ul
                className={`${t.textSecondary} space-y-1`}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                <li>
                  • Risk girişi yapmak için ana sayfadan ilgili sınıf kartına
                  gidin
                </li>
                <li>
                  • Şube adı değiştirmek için ilgili sınıf kartından "Toplu
                  Liste" sekmesine gidin
                </li>
                <li>• Bu tablo tüm sınıfları (9, 10, 11, 12) içerir</li>
                <li>
                  • PDF çıktısı A4 landscape (yatay) formatındadır ve birden
                  fazla sayfaya yayılabilir
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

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

      {selectedSinif === null && selectedModul === null ? (
        <>
          <div className="max-w-6xl mx-auto mb-8">
            <div className="text-center mb-2">
              <div style={{ fontSize: `${fontSize + 32}px` }}>🎯</div>
            </div>
            <h1
              className={`font-bold text-center ${t.text} mb-3`}
              style={{ fontSize: `${fontSize + 12}px` }}
            >
              Rehberlik Hizmetleri
            </h1>
            <p
              className={`text-center ${t.textSecondary} max-w-2xl mx-auto`}
              style={{ fontSize: `${fontSize + 2}px` }}
            >
              Öğrencileriniz için kapsamlı rehberlik planlaması yapın
            </p>
          </div>

          <div className="max-w-6xl mx-auto mb-12">
            <h2
              className={`font-semibold ${t.text} mb-4 flex items-center gap-2`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              <span>📚</span>
              Sınıf Seçin
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sinifKartlari.map((kart) => (
                <button
                  key={kart.sinif}
                  onClick={() => setSelectedSinif(kart.sinif)}
                  className={`${t.card} rounded-xl p-6 border ${t.border} transition-all duration-300 ${t.cardHover} cursor-pointer relative overflow-hidden group`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${kart.renk} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>
                  <div className="relative z-10">
                    <div
                      className="text-center mb-3"
                      style={{ fontSize: `${fontSize + 24}px` }}
                    >
                      {kart.emoji}
                    </div>
                    <h3
                      className={`font-bold text-center ${t.text} mb-2`}
                      style={{ fontSize: `${fontSize + 4}px` }}
                    >
                      {kart.baslik}
                    </h3>
                    <p
                      className={`text-center ${t.textSecondary}`}
                      style={{ fontSize: `${fontSize - 2}px` }}
                    >
                      Rehberlik İşlemleri
                    </p>
                    <div className="mt-4 flex justify-center">
                      <ChevronRight
                        className={`${t.textSecondary} group-hover:translate-x-1 transition-transform`}
                        size={20}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2
              className={`font-semibold ${t.text} mb-4 flex items-center gap-2`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              <span>⚙️</span>
              Genel İşlemler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {genelOzellikler.map((ozellik) => {
                const Icon = ozellik.icon;
                return (
                  <button
                    key={ozellik.id}
                    onClick={() => {
                      if (ozellik.aktif) {
                        setSelectedModul(ozellik.id);
                      }
                    }}
                    className={`${t.card} rounded-xl p-6 border ${t.border} ${
                      ozellik.aktif
                        ? `transition-all duration-300 ${t.cardHover} cursor-pointer`
                        : 'opacity-60 cursor-not-allowed'
                    } relative overflow-hidden`}
                  >
                    {ozellik.aktif && (
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${ozellik.renk} opacity-0 hover:opacity-10 transition-opacity duration-300`}
                      ></div>
                    )}
                    <div className="relative z-10 flex items-start gap-4">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-br ${ozellik.renk}`}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3
                            className={`font-bold ${t.text}`}
                            style={{ fontSize: `${fontSize + 2}px` }}
                          >
                            {ozellik.baslik}
                          </h3>
                          {ozellik.yakinda && (
                            <span
                              className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800"
                              style={{ fontSize: `${fontSize - 3}px` }}
                            >
                              Yakında
                            </span>
                          )}
                        </div>
                        <p
                          className={`${t.textSecondary}`}
                          style={{ fontSize: `${fontSize - 1}px` }}
                        >
                          {ozellik.aciklama}
                        </p>
                      </div>
                      {ozellik.aktif && (
                        <ChevronRight className={t.textSecondary} size={20} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : selectedModul === 'risk-haritasi-toplu' ? (
        <TopluRiskHaritasiView />
      ) : selectedSinif !== null && selectedModul === null ? (
        <>
          <div className="max-w-6xl mx-auto mb-6">
            <button
              onClick={handleMainMenuWithSave}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Geri
            </button>
          </div>

          <div className="max-w-6xl mx-auto mb-8">
            <div className={`${t.accent} rounded-lg p-6 border`}>
              <h2
                className={`font-bold ${t.text} mb-2`}
                style={{ fontSize: `${fontSize + 6}px` }}
              >
                {selectedSinif}. Sınıf Rehberlik Modülleri
              </h2>
              <p
                className={`${t.textSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Sınıfınıza ait modülü seçin
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modulKartlari.map((modul) => {
              const Icon = modul.icon;
              return (
                <button
                  key={modul.id}
                  onClick={() => {
                    if (modul.aktif) {
                      // ⚠️ YENİ - Öğrenci Tanıma için özel işlem
                      if (modul.id === 'ogrenci-tanima') {
                        setSelectedSinifForTanima(selectedSinif);
                        setActiveTab('ogrenci-tanima');
                      } else if (modul.id === 'risk-haritasi') {
                        setSelectedSinifForTanima(selectedSinif);
                        setActiveTab('risk-haritasi');
                      } else {
                        setSelectedModul(modul.id);
                      }
                    }
                  }}
                  className={`${t.card} rounded-xl p-6 border ${t.border} ${
                    modul.aktif
                      ? `transition-all duration-300 ${t.cardHover} cursor-pointer`
                      : 'opacity-60 cursor-not-allowed'
                  } relative overflow-hidden group`}
                >
                  {modul.aktif && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${modul.renk} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    ></div>
                  )}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div
                      className={`p-4 rounded-lg bg-gradient-to-br ${modul.renk} mb-4`}
                    >
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3
                        className={`font-bold ${t.text}`}
                        style={{ fontSize: `${fontSize + 2}px` }}
                      >
                        {modul.baslik}
                      </h3>
                      {modul.yakinda && (
                        <span
                          className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800"
                          style={{ fontSize: `${fontSize - 3}px` }}
                        >
                          Yakında
                        </span>
                      )}
                    </div>
                    <p
                      className={`${t.textSecondary}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    >
                      {modul.aciklama}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handleBackWithSave}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Geri
            </button>
            {/* Sağ taraftaki "X. Sınıf" yazısı kaldırıldı */}
          </div>

          {selectedModul === 'konular' && <RehberlikKonulariView />}
          {selectedModul === 'planlar' && <YillikPlanView />}
          {selectedModul === 'karma-plan' && <KarmaPlanView />}
        </div>
      )}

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

export default RehberlikModule;
