import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import {
  Calendar,
  FileText,
  Printer,
  Save,
  Settings,
  Download,
  Eye,
} from 'lucide-react';

const SeflikModule = ({
  theme = 'light',
  fontSize = 14,
  kullaniciAdi = '', // Kullanıcı adı (sistem ilk açılışta alıyor)
  alanAdi = 'Elektrik-Elektronik Teknolojisi', // Alan adı (geliştirici modülünden geliyor)
  atolyeAdi = '', // ✅ Atölye adı (App.js'den geliyor)
  setAtolyeAdi = () => {}, // ✅ Atölye adı setter (App.js'den geliyor)
  okulAdi = '', // Okul adı (okul bilgilerinden geliyor)
  mudurAdi = '', // Müdür adı (okul bilgilerinden geliyor)
  mudurYardimcisiAdi = '', // Koordinatör müdür yardımcısı adı (okul bilgilerinden geliyor)
  egitimYili = '2025 - 2026', // Eğitim yılı (okul bilgilerinden geliyor)
  workCalendar = {}, // ✅ Çalışma takvimi (App.js'den geliyor)
  mergedWeeks = [], // ✅ Birleştirilmiş haftalar (App.js'den geliyor)
}) => {
  // Ana bölüm seçimi (alan/atolye)
  const [activeSection, setActiveSection] = useState('alan');

  // Alt sekme seçimi (settings/yillik/aylik/ozizleme)
  const [activeSubTab, setActiveSubTab] = useState('settings');

  // Atölye Şefliği için atölye adı - geçici input
  const [tempAtolyeAdi, setTempAtolyeAdi] = useState('');

  // Egzersiz günleri ayarları (her bölüm için ayrı) - localStorage'dan yükle
  const [alanEgzersizGunleri, setAlanEgzersizGunleri] = useState(() => {
    const saved = localStorage.getItem('alanEgzersizGunleri');
    return saved
      ? JSON.parse(saved)
      : {
          1: { enabled: true, saat: 6 },
          2: { enabled: false, saat: 0 },
          3: { enabled: true, saat: 4 },
          4: { enabled: false, saat: 0 },
          5: { enabled: false, saat: 0 },
        };
  });

  const [atolyeEgzersizGunleri, setAtolyeEgzersizGunleri] = useState(() => {
    const saved = localStorage.getItem('atolyeEgzersizGunleri');
    return saved
      ? JSON.parse(saved)
      : {
          1: { enabled: true, saat: 6 },
          2: { enabled: false, saat: 0 },
          3: { enabled: true, saat: 4 },
          4: { enabled: false, saat: 0 },
          5: { enabled: false, saat: 0 },
        };
  });

  // Yıllık plan verileri - localStorage'dan yükle
  const [alanYillikPlanData, setAlanYillikPlanData] = useState(() => {
    const saved = localStorage.getItem('alanYillikPlanData');
    return saved ? JSON.parse(saved) : {};
  });
  const [atolyeYillikPlanData, setAtolyeYillikPlanData] = useState(() => {
    const saved = localStorage.getItem('atolyeYillikPlanData');
    return saved ? JSON.parse(saved) : {};
  });

  // Aylık form verileri - localStorage'dan yükle
  const [alanAylikFormData, setAlanAylikFormData] = useState(() => {
    const saved = localStorage.getItem('alanAylikFormData');
    return saved ? JSON.parse(saved) : {};
  });
  const [atolyeAylikFormData, setAtolyeAylikFormData] = useState(() => {
    const saved = localStorage.getItem('atolyeAylikFormData');
    return saved ? JSON.parse(saved) : {};
  });

  // ✅ Haftalık özel saat ayarları - localStorage'dan yükle
  // Format: { 'weekKey': { 1: 5, 2: 0, 3: 4, 4: 0, 5: 0 } }
  const [alanWeeklyHours, setAlanWeeklyHours] = useState(() => {
    const saved = localStorage.getItem('alanWeeklyHours');
    return saved ? JSON.parse(saved) : {};
  });
  const [atolyeWeeklyHours, setAtolyeWeeklyHours] = useState(() => {
    const saved = localStorage.getItem('atolyeWeeklyHours');
    return saved ? JSON.parse(saved) : {};
  });

  // Öz izleme verileri - localStorage'dan yükle
  const [alanOzIzlemeData, setAlanOzIzlemeData] = useState(() => {
    const saved = localStorage.getItem('alanOzIzlemeData');
    return saved ? JSON.parse(saved) : {};
  });
  const [atolyeOzIzlemeData, setAtolyeOzIzlemeData] = useState(() => {
    const saved = localStorage.getItem('atolyeOzIzlemeData');
    return saved ? JSON.parse(saved) : {};
  });

  // Seçili ay
  const [selectedMonth, setSelectedMonth] = useState('');

  // Sayfa sonları (manuel sayfa bölünmeleri) - localStorage'dan yükle
  const [alanPageBreaks, setAlanPageBreaks] = useState(() => {
    const saved = localStorage.getItem('alanPageBreaks');
    return saved ? JSON.parse(saved) : [];
  });
  const [atolyePageBreaks, setAtolyePageBreaks] = useState(() => {
    const saved = localStorage.getItem('atolyePageBreaks');
    return saved ? JSON.parse(saved) : [];
  });

  // Aylık Form için sayfa sonları
  const [alanAylikPageBreaks, setAlanAylikPageBreaks] = useState(() => {
    const saved = localStorage.getItem('alanAylikPageBreaks');
    return saved ? JSON.parse(saved) : [];
  });
  const [atolyeAylikPageBreaks, setAtolyeAylikPageBreaks] = useState(() => {
    const saved = localStorage.getItem('atolyeAylikPageBreaks');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast bildirimi
  const [showToastMessage, setShowToastMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Textarea referansları
  const textareaRefs = useRef({});

  // Textarea yükseklik değerlerini sakla
  const textareaHeights = useRef({});

  // Enter ile sonraki hücreye geçiş
  const handleEnterKey = (e, allTextareaKeys) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const currentKey = Object.keys(textareaRefs.current).find(
        (key) => textareaRefs.current[key] === e.target
      );
      if (currentKey) {
        const currentIndex = allTextareaKeys.indexOf(currentKey);
        if (currentIndex >= 0 && currentIndex < allTextareaKeys.length - 1) {
          const nextKey = allTextareaKeys[currentIndex + 1];
          const nextTextarea = textareaRefs.current[nextKey];
          if (nextTextarea) {
            nextTextarea.focus();
          }
        }
      }
    }
  };

  const gunIsimleri = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];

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
          buttonSuccess: 'bg-green-600 hover:bg-green-700 text-white',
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
          buttonSuccess: 'bg-green-600 hover:bg-green-700 text-white',
          tableHeader: 'bg-gray-700',
          tableRow: 'hover:bg-gray-700',
        };

  // Haftalık plan hesaplama - SADECE OKUL DÖNEMİ İÇİNDEKİ HAFTALAR
  const calculateWeeklyPlan = useMemo(() => {
    const weeks = [];

    const parseDate = (dateStr) => new Date(dateStr + 'T00:00:00');
    const getMonday = (date) => {
      const d = new Date(date);
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1);
      return new Date(d.setDate(diff));
    };

    const okulBaslangic = parseDate(workCalendar.donem1Baslangic);
    const yazTatili = parseDate(workCalendar.yazTatiliBaslangic);

    // Tatil dönemleri
    const araTatil1Start = parseDate(workCalendar.araTatil1Baslangic);
    const araTatil1End = parseDate(workCalendar.araTatil1Bitis);
    const yariyilStart = parseDate(workCalendar.yariyilTatilBaslangic);
    const yariyilEnd = parseDate(workCalendar.yariyilTatilBitis);
    const araTatil2Start = parseDate(workCalendar.araTatil2Baslangic);
    const araTatil2End = parseDate(workCalendar.araTatil2Bitis);
    const ramazanStart = parseDate(workCalendar.ramazanBayramiArefesi);
    const ramazanEnd = parseDate(workCalendar.ramazanBayramiBitis);
    const kurbanStart = parseDate(workCalendar.kurbanBayramiArefesi);
    const kurbanEnd = parseDate(workCalendar.kurbanBayramiBitis);

    // ✅ Tüm hafta tatil mi kontrol et (Pazartesi-Cuma arası tamamı tatil)
    const isEntireWeekTatil = (monday) => {
      const friday = new Date(monday);
      friday.setDate(friday.getDate() + 4);

      const tatilRanges = [
        [yariyilStart, yariyilEnd], // Yarıyıl tatili her zaman var
      ];

      // Ara tatilleri sadece kullanılıyorsa ekle
      if (workCalendar.araTatil1Kullan === true) {
        tatilRanges.push([araTatil1Start, araTatil1End]);
      }
      if (workCalendar.araTatil2Kullan === true) {
        tatilRanges.push([araTatil2Start, araTatil2End]);
      }

      // ✅ Tüm hafta (Pazartesi-Cuma) tatil içinde mi?
      for (const [start, end] of tatilRanges) {
        if (monday >= start && friday <= end) {
          return true; // Tüm hafta tatil
        }
      }
      return false;
    };

    let currentMonday = getMonday(okulBaslangic);

    while (currentMonday < yazTatili) {
      const friday = new Date(currentMonday);
      friday.setDate(friday.getDate() + 4);

      // ✅ Sadece tamamen tatil olan haftaları atla
      if (!isEntireWeekTatil(currentMonday)) {
        let bayramDay = null;

        // Ramazan veya Kurban bayramı bu haftaya denk geliyor mu?
        if (ramazanStart >= currentMonday && ramazanStart <= friday) {
          bayramDay = ramazanStart;
        }
        if (kurbanStart >= currentMonday && kurbanStart <= friday) {
          bayramDay = kurbanStart;
        }

        weeks.push({
          startDate: new Date(currentMonday),
          endDate: friday,
          bayramDay: bayramDay,
        });
      }

      currentMonday.setDate(currentMonday.getDate() + 7);
    }

    return weeks;
  }, []);

  const getMonthName = (date) => {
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
    return months[date.getMonth()].toUpperCase();
  };

  const monthGroups = useMemo(() => {
    const groups = {};
    calculateWeeklyPlan.forEach((week) => {
      if (week.startDate) {
        const month = getMonthName(week.startDate);
        if (!groups[month]) groups[month] = [];
        groups[month].push(week);
      }
    });

    Object.keys(groups).forEach((month) => {
      groups[month].forEach((week, idx) => {
        week.weekNumber = idx + 1;
        week.weekKey = `${month}-${week.weekNumber}`;
      });
    });

    return groups;
  }, [calculateWeeklyPlan]);

  useEffect(() => {
    // Sadece eksik hafta verilerini ekle, mevcut verileri koru
    const initWeekData = (existingData) => {
      const newData = { ...existingData };
      Object.values(monthGroups)
        .flat()
        .forEach((week) => {
          if (!newData[week.weekKey]) {
            newData[week.weekKey] = {
              haftalikSaat: Object.values(alanEgzersizGunleri).reduce(
                (sum, gun) => sum + (gun.enabled ? gun.saat : 0),
                0
              ),
              calisma: '',
            };
          }
        });
      return newData;
    };

    const initOzIzlemeData = (existingData) => {
      const newData = { ...existingData };
      Object.values(monthGroups)
        .flat()
        .forEach((week) => {
          if (!newData[week.weekKey]) {
            newData[week.weekKey] = {
              degerlendirme: '',
              notlar: '',
            };
          }
        });
      return newData;
    };

    // Sadece eksik haftalar varsa ekle
    if (Object.keys(monthGroups).length > 0) {
      setAlanYillikPlanData((prev) => initWeekData(prev));
      setAtolyeYillikPlanData((prev) => initWeekData(prev));
      setAlanOzIzlemeData((prev) => initOzIzlemeData(prev));
      setAtolyeOzIzlemeData((prev) => initOzIzlemeData(prev));
    }
  }, [monthGroups]);

  // Alan egzersiz günleri değiştiğinde kaydet
  useEffect(() => {
    localStorage.setItem(
      'alanEgzersizGunleri',
      JSON.stringify(alanEgzersizGunleri)
    );
  }, [alanEgzersizGunleri]);

  // Atölye egzersiz günleri değiştiğinde kaydet
  useEffect(() => {
    localStorage.setItem(
      'atolyeEgzersizGunleri',
      JSON.stringify(atolyeEgzersizGunleri)
    );
  }, [atolyeEgzersizGunleri]);

  // ✅ Alan haftalık saat ayarları değiştiğinde kaydet
  useEffect(() => {
    localStorage.setItem('alanWeeklyHours', JSON.stringify(alanWeeklyHours));
  }, [alanWeeklyHours]);

  // ✅ Atölye haftalık saat ayarları değiştiğinde kaydet
  useEffect(() => {
    localStorage.setItem(
      'atolyeWeeklyHours',
      JSON.stringify(atolyeWeeklyHours)
    );
  }, [atolyeWeeklyHours]);

  // Mevcut egzersiz günlerini al (alan/atolye)
  const getCurrentEgzersizGunleri = () => {
    return activeSection === 'alan'
      ? alanEgzersizGunleri
      : atolyeEgzersizGunleri;
  };

  const setCurrentEgzersizGunleri = (value) => {
    if (activeSection === 'alan') {
      setAlanEgzersizGunleri(value);
    } else {
      setAtolyeEgzersizGunleri(value);
    }
  };

  const getCurrentYillikPlanData = () => {
    return activeSection === 'alan' ? alanYillikPlanData : atolyeYillikPlanData;
  };

  const setCurrentYillikPlanData = (value) => {
    if (activeSection === 'alan') {
      setAlanYillikPlanData(value);
    } else {
      setAtolyeYillikPlanData(value);
    }
  };

  const getCurrentAylikFormData = () => {
    return activeSection === 'alan' ? alanAylikFormData : atolyeAylikFormData;
  };

  const setCurrentAylikFormData = (value) => {
    if (activeSection === 'alan') {
      setAlanAylikFormData(value);
    } else {
      setAtolyeAylikFormData(value);
    }
  };

  // ✅ Haftalık saat ayarları get/set
  const getCurrentWeeklyHours = () => {
    return activeSection === 'alan' ? alanWeeklyHours : atolyeWeeklyHours;
  };

  const setCurrentWeeklyHours = (value) => {
    if (activeSection === 'alan') {
      setAlanWeeklyHours(value);
    } else {
      setAtolyeWeeklyHours(value);
    }
  };

  const getCurrentOzIzlemeData = () => {
    return activeSection === 'alan' ? alanOzIzlemeData : atolyeOzIzlemeData;
  };

  const setCurrentOzIzlemeData = (value) => {
    if (activeSection === 'alan') {
      setAlanOzIzlemeData(value);
    } else {
      setAtolyeOzIzlemeData(value);
    }
  };

  // activeSection'ı ref'te tut - handleSave için gerekli
  const activeSectionRef = useRef(activeSection);
  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Sayfa sonu ekle/kaldır
  const togglePageBreak = useCallback(
    (weekKey) => {
      if (activeSection === 'alan') {
        setAlanPageBreaks((prev) => {
          const newBreaks = prev.includes(weekKey)
            ? prev.filter((k) => k !== weekKey)
            : [...prev, weekKey];
          localStorage.setItem('alanPageBreaks', JSON.stringify(newBreaks));
          return newBreaks;
        });
      } else {
        setAtolyePageBreaks((prev) => {
          const newBreaks = prev.includes(weekKey)
            ? prev.filter((k) => k !== weekKey)
            : [...prev, weekKey];
          localStorage.setItem('atolyePageBreaks', JSON.stringify(newBreaks));
          return newBreaks;
        });
      }
    },
    [activeSection]
  );

  const getCurrentPageBreaks = () => {
    return activeSection === 'alan' ? alanPageBreaks : atolyePageBreaks;
  };

  // Aylık form için sayfa sonları al
  const getCurrentAylikPageBreaks = () => {
    return activeSection === 'alan'
      ? alanAylikPageBreaks
      : atolyeAylikPageBreaks;
  };

  // Aylık form için sayfa sonu ekle/kaldır
  const toggleAylikPageBreak = useCallback(
    (weekKey) => {
      if (activeSection === 'alan') {
        setAlanAylikPageBreaks((prev) => {
          const newBreaks = prev.includes(weekKey)
            ? prev.filter((k) => k !== weekKey)
            : [...prev, weekKey];
          localStorage.setItem(
            'alanAylikPageBreaks',
            JSON.stringify(newBreaks)
          );
          return newBreaks;
        });
      } else {
        setAtolyeAylikPageBreaks((prev) => {
          const newBreaks = prev.includes(weekKey)
            ? prev.filter((k) => k !== weekKey)
            : [...prev, weekKey];
          localStorage.setItem(
            'atolyeAylikPageBreaks',
            JSON.stringify(newBreaks)
          );
          return newBreaks;
        });
      }
    },
    [activeSection]
  );

  // Textarea yüksekliklerini içeriğe göre otomatik ayarla
  const autoResizeTextareas = useCallback(() => {
    Object.keys(textareaRefs.current).forEach((key) => {
      const textarea = textareaRefs.current[key];
      if (textarea) {
        // Eğer önceden saklanmış yükseklik varsa onu kullan
        if (textareaHeights.current[key]) {
          textarea.style.height = textareaHeights.current[key];
        } else if (textarea.value) {
          // Yoksa hesapla ve sakla
          const scrollTop = textarea.scrollTop;
          textarea.style.height = '0px';
          const scrollHeight = textarea.scrollHeight;
          textarea.style.height = scrollHeight + 'px';
          textareaHeights.current[key] = scrollHeight + 'px';
          textarea.scrollTop = scrollTop;
        }
      }
    });
  }, []);

  // Tek bir textarea için yükseklik ayarla (yazarken)
  const handleTextareaInput = useCallback((e) => {
    const textarea = e.target;
    const key = textarea.dataset.weekkey || textarea.dataset.daykey;
    const scrollTop = textarea.scrollTop;

    // Yüksekliği sıfırla
    textarea.style.height = '0px';

    // scrollHeight'ı al
    const scrollHeight = textarea.scrollHeight;

    // Yüksekliği ayarla
    textarea.style.height = scrollHeight + 'px';

    // Yüksekliği ref'te sakla
    if (key) {
      textareaHeights.current[key] = scrollHeight + 'px';
    }

    // Scroll pozisyonunu geri yükle
    textarea.scrollTop = scrollTop;
  }, []);

  const updateOzIzleme = useCallback(
    (weekKey, field, value) => {
      if (activeSection === 'alan') {
        setAlanOzIzlemeData((prevData) => {
          const newData = {
            ...prevData,
            [weekKey]: {
              ...prevData[weekKey],
              [field]: value,
            },
          };
          localStorage.setItem('alanOzIzlemeData', JSON.stringify(newData));
          return newData;
        });
      } else {
        setAtolyeOzIzlemeData((prevData) => {
          const newData = {
            ...prevData,
            [weekKey]: {
              ...prevData[weekKey],
              [field]: value,
            },
          };
          localStorage.setItem('atolyeOzIzlemeData', JSON.stringify(newData));
          return newData;
        });
      }
    },
    [activeSection]
  );

  // Sekme değiştiğinde veya ay seçildiğinde textarea yüksekliklerini ayarla
  useEffect(() => {
    // Kısa bir gecikme ile çalıştır (DOM'un render olması için)
    const timer = setTimeout(() => {
      autoResizeTextareas();
    }, 100);
    return () => clearTimeout(timer);
  }, [activeSubTab, selectedMonth, autoResizeTextareas]);

  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const calculateMonthDays = (monthName) => {
    const monthWeeks = monthGroups[monthName] || [];
    const days = [];
    const egzersizGunleri = getCurrentEgzersizGunleri();
    const yillikData = getCurrentYillikPlanData();
    const aylikData = getCurrentAylikFormData();
    const weeklyHours = getCurrentWeeklyHours(); // ✅ Haftalık özel saatler

    monthWeeks.forEach((week) => {
      for (let i = 0; i < 5; i++) {
        if (egzersizGunleri[i + 1].enabled) {
          const day = new Date(week.startDate);
          day.setDate(day.getDate() + i);

          const isTatil = week.bayramDay && day >= week.bayramDay;
          const dayKey = `${week.weekKey}-${i + 1}`;

          const currentValue =
            aylikData[dayKey] || yillikData[week.weekKey]?.calisma || '';

          // ✅ Önce haftalık özel saati kontrol et, yoksa global ayarı kullan
          let saat = egzersizGunleri[i + 1].saat;
          if (
            weeklyHours[week.weekKey] &&
            weeklyHours[week.weekKey][i + 1] !== undefined
          ) {
            saat = weeklyHours[week.weekKey][i + 1];
          }

          days.push({
            weekNumber: week.weekNumber,
            date: day,
            dayName: gunIsimleri[i],
            saat: isTatil ? 0 : saat, // ✅ Özel saat veya global ayar
            isTatil: isTatil,
            dayKey: dayKey,
            weekKey: week.weekKey,
            value: currentValue,
          });
        }
      }
    });

    return days;
  };

  const showToast = (message) => {
    setToastMessage(message);
    setShowToastMessage(true);
    setTimeout(() => {
      setShowToastMessage(false);
    }, 3000);
  };

  const handleSave = () => {
    // Önce tüm yıllık plan verilerini topla
    const weeklyData = {};

    // Tüm textarea'lardan değerleri al
    Object.keys(textareaRefs.current).forEach((key) => {
      const textarea = textareaRefs.current[key];
      if (textarea) {
        const value = textarea.value;

        // Yıllık Plan veya Aylık Form için kaydet
        if (key.includes('-')) {
          const parts = key.split('-');
          if (parts.length === 2) {
            // Ay-Hafta formatı (Yıllık Plan)
            const weekKey = key;
            weeklyData[weekKey] = value; // Haftalık veriyi sakla

            if (activeSectionRef.current === 'alan') {
              setAlanYillikPlanData((prevData) => {
                const newData = {
                  ...prevData,
                  [weekKey]: {
                    ...prevData[weekKey],
                    calisma: value,
                  },
                };
                localStorage.setItem(
                  'alanYillikPlanData',
                  JSON.stringify(newData)
                );
                return newData;
              });
            } else {
              setAtolyeYillikPlanData((prevData) => {
                const newData = {
                  ...prevData,
                  [weekKey]: {
                    ...prevData[weekKey],
                    calisma: value,
                  },
                };
                localStorage.setItem(
                  'atolyeYillikPlanData',
                  JSON.stringify(newData)
                );
                return newData;
              });
            }
          } else if (parts.length === 3) {
            // Ay-Hafta-Gün formatı (Aylık Form)
            const dayKey = key;
            if (activeSectionRef.current === 'alan') {
              setAlanAylikFormData((prevData) => {
                const newData = {
                  ...prevData,
                  [dayKey]: value,
                };
                localStorage.setItem(
                  'alanAylikFormData',
                  JSON.stringify(newData)
                );
                return newData;
              });
            } else {
              setAtolyeAylikFormData((prevData) => {
                const newData = {
                  ...prevData,
                  [dayKey]: value,
                };
                localStorage.setItem(
                  'atolyeAylikFormData',
                  JSON.stringify(newData)
                );
                return newData;
              });
            }
          }
        }
      }
    });

    // Yıllık plandaki haftalık çalışmaları aylık forma aktar
    if (Object.keys(weeklyData).length > 0) {
      if (activeSectionRef.current === 'alan') {
        setAlanAylikFormData((prevData) => {
          const newData = { ...prevData };

          // Her hafta için, o haftanın tüm günlerine aynı çalışmayı aktar
          Object.entries(weeklyData).forEach(([weekKey, weeklyWork]) => {
            if (weeklyWork) {
              // weekKey formatı: "OCAK-1", "ŞUBAT-2" vb.
              // Bu haftaya ait tüm günleri bul ve güncelle
              Object.keys(newData).forEach((dayKey) => {
                // dayKey formatı: "OCAK-1-1", "OCAK-1-3" vb.
                if (dayKey.startsWith(weekKey + '-')) {
                  // Kullanıcının manuel yazdığı verilerle birleştir
                  const existingData = newData[dayKey] || '';
                  const trimmedExisting = existingData.trim();
                  const trimmedWeekly = weeklyWork.trim();

                  // Eğer yıllık plan verisi zaten mevcutsa, tekrar ekleme
                  if (
                    trimmedExisting &&
                    !trimmedExisting.includes(trimmedWeekly)
                  ) {
                    // Her iki veri de varsa birleştir
                    newData[dayKey] = trimmedExisting + '\n' + trimmedWeekly;
                  } else if (!trimmedExisting) {
                    // Sadece yıllık plan verisi varsa, onu ekle
                    newData[dayKey] = trimmedWeekly;
                  }
                  // trimmedExisting varsa ve içinde trimmedWeekly zaten varsa, hiçbir şey yapma
                }
              });
            }
          });

          localStorage.setItem('alanAylikFormData', JSON.stringify(newData));
          return newData;
        });
      } else {
        setAtolyeAylikFormData((prevData) => {
          const newData = { ...prevData };

          // Her hafta için, o haftanın tüm günlerine aynı çalışmayı aktar
          Object.entries(weeklyData).forEach(([weekKey, weeklyWork]) => {
            if (weeklyWork) {
              Object.keys(newData).forEach((dayKey) => {
                if (dayKey.startsWith(weekKey + '-')) {
                  // Kullanıcının manuel yazdığı verilerle birleştir
                  const existingData = newData[dayKey] || '';
                  const trimmedExisting = existingData.trim();
                  const trimmedWeekly = weeklyWork.trim();

                  // Eğer yıllık plan verisi zaten mevcutsa, tekrar ekleme
                  if (
                    trimmedExisting &&
                    !trimmedExisting.includes(trimmedWeekly)
                  ) {
                    // Her iki veri de varsa birleştir
                    newData[dayKey] = trimmedExisting + '\n' + trimmedWeekly;
                  } else if (!trimmedExisting) {
                    // Sadece yıllık plan verisi varsa, onu ekle
                    newData[dayKey] = trimmedWeekly;
                  }
                  // trimmedExisting varsa ve içinde trimmedWeekly zaten varsa, hiçbir şey yapma
                }
              });
            }
          });

          localStorage.setItem('atolyeAylikFormData', JSON.stringify(newData));
          return newData;
        });
      }
    }

    showToast('✅ Veriler başarıyla kaydedildi!');
  };

  // Klavye kısayolları (Enter = Kaydet, Esc = İptal/Kapat)
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Enter tuşu - Kaydet
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleSave();
      }
      // Esc tuşu - Seçili ayı temizle (aylık form'da)
      if (e.key === 'Escape') {
        if (activeSubTab === 'aylik') {
          setSelectedMonth('');
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [activeSubTab]);

  // ✅ fontSize değiştiğinde tüm textarea'ları yeniden boyutlandır
  useEffect(() => {
    // Kısa bir gecikme ile resize et - DOM güncellensin
    const timer = setTimeout(() => {
      // Tüm textarea'ları bul ve yeniden hesapla
      const textareas = document.querySelectorAll('.print-content textarea');
      textareas.forEach((textarea) => {
        if (textarea.value) {
          textarea.style.height = '0px';
          const scrollHeight = textarea.scrollHeight;
          textarea.style.height = scrollHeight + 'px';

          // Ref'te saklı key varsa güncelle
          const key = textarea.dataset.weekkey || textarea.dataset.daykey;
          if (key) {
            textareaHeights.current[key] = scrollHeight + 'px';
          }
        }
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [fontSize]);

  const handlePDFExport = async () => {
    try {
      showToast('📄 PDF hazırlanıyor...');

      // ✅ ÖNCE: Tüm textarea'ları tam yüksekliğe genişlet!
      const textareas = document.querySelectorAll('.print-content textarea');
      const originalHeights = [];

      textareas.forEach((textarea) => {
        // Orijinal stilleri kaydet
        originalHeights.push({
          height: textarea.style.height,
          fontSize: textarea.style.fontSize,
        });

        // ✅ MATEMATİKSEL HESAPLAMA - fontSize state'ini kullan!
        const satırSayısı = textarea.value.split('\n').length;

        // ✅ fontSize state'inden al (kullanıcının seçtiği değer)
        const fontSizePx = fontSize; // 14, 16, 18, vb.

        // lineHeight her zaman 2 (inline style'da tanımlı)
        const lineHeightPx = fontSizePx * 2;

        // Padding (4px üst + 4px alt)
        const padding = 8;

        // ✅ TAM YÜKSEKLİK = satırSayısı × lineHeight + padding
        const exactHeight = satırSayısı * lineHeightPx + padding;

        // ✅ ÖNCE font-size'ı güncelle - tarayıcı doğru render etsin!
        textarea.style.fontSize = fontSizePx + 'px';

        // ✅ SONRA yüksekliği ayarla
        textarea.style.height = exactHeight + 'px';
        textarea.style.minHeight = exactHeight + 'px';
        textarea.style.maxHeight = 'none';
        textarea.style.overflow = 'visible';
      });

      // Yazdırma stilini ekle
      const style = document.createElement('style');
      style.id = 'print-style';
      style.innerHTML = `
        @media print {
          @page {
            size: A4 portrait !important;
            margin: 15mm !important;
          }
          
          /* ✅ Sayfa boyutu - portrait zorla */
          html, body {
            width: 210mm !important;
            height: 297mm !important;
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
          
          /* ✅ SİYAH-BEYAZ TEMA - Koyu/Açık mod fark etmez */
          * {
            background-color: white !important;
            color: black !important;
            border-color: black !important;
          }
          
          /* Başlıklar */
          h3, h4, h5, h6 {
            background-color: white !important;
            color: black !important;
          }
          
          /* Tablo stilleri */
          table {
            width: 100%;
            border-collapse: collapse;
            background-color: white !important;
          }
          
          th {
            background-color: #f3f4f6 !important;
            color: black !important;
            font-weight: bold !important;
            border: 1px solid black !important;
            padding: 6px !important;
          }
          
          td {
            background-color: white !important;
            color: black !important;
            border: 1px solid black !important;
            padding: 6px !important;
            vertical-align: top !important;
          }
          
          /* ✅ TEXTAREA - tam beyaz zemin */
          textarea {
            background-color: white !important;
            color: black !important;
            white-space: pre-wrap !important;
            overflow: visible !important;
            border: none !important;
            padding: 4px !important;
            font-family: inherit !important;
            font-size: inherit !important;
            /* ✅ line-height kaldırıldı - ekrandaki değeri kullansın (lineHeight: 2) */
          }
          
          /* ✅ INPUT (saat kolonları) - beyaz zemin, border yok */
          input[type="number"] {
            background-color: white !important;
            color: black !important;
            border: none !important;
            -moz-appearance: textfield !important;
            appearance: textfield !important;
          }
          
          input[type="number"]::-webkit-inner-spin-button,
          input[type="number"]::-webkit-outer-spin-button {
            display: none !important;
          }
          
          /* Tatil satırları - açık gri */
          .bg-red-50, .bg-red-900 {
            background-color: #f5f5f5 !important;
          }
          
          .text-red-600 {
            color: #666 !important;
          }
          
          /* İmza alanı */
          .border-t-2 {
            border-top: 2px solid black !important;
          }
        }
      `;
      document.head.appendChild(style);

      // ✅ 500ms bekle - textarea'lar tam render olsun
      setTimeout(() => {
        window.print();

        // Print sonrası temizlik ve textarea'ları eski haline döndür
        setTimeout(() => {
          textareas.forEach((textarea, index) => {
            const original = originalHeights[index];
            textarea.style.height = original.height;
            textarea.style.fontSize = original.fontSize;
            textarea.style.minHeight = '';
            textarea.style.maxHeight = '';
            textarea.style.overflow = '';
          });

          const styleElement = document.getElementById('print-style');
          if (styleElement) {
            styleElement.remove();
          }
        }, 1000);
      }, 500);
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
      showToast('❌ PDF oluşturma sırasında hata oluştu!', 'error');
    }
  };
  const AtolyeModal = () => {
    // Atölye şefliği için atölye adı kontrolü
    if (activeSection === 'atolye' && !atolyeAdi) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${t.card} rounded-lg border ${t.border} p-8 max-w-md mx-4`}
          >
            <h3
              className={`font-bold ${t.text} mb-4`}
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              Atölye Adını Girin
            </h3>
            <input
              type="text"
              value={tempAtolyeAdi}
              onChange={(e) => setTempAtolyeAdi(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (tempAtolyeAdi.trim()) {
                    setAtolyeAdi(tempAtolyeAdi.trim());
                    setActiveSubTab('settings');
                  } else {
                    showToast('⚠️ Lütfen atölye adını girin!');
                  }
                }
              }}
              className={`w-full px-4 py-3 rounded border ${t.input} mb-4`}
              style={{ fontSize: `${fontSize}px` }}
              placeholder="Örn: Bilgisayar Atölyesi"
              autoFocus
            />
            <button
              onClick={() => {
                if (tempAtolyeAdi.trim()) {
                  setAtolyeAdi(tempAtolyeAdi.trim());
                  setActiveSubTab('settings');
                } else {
                  showToast('⚠️ Lütfen atölye adını girin!');
                }
              }}
              className={`w-full px-6 py-3 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Devam Et
            </button>
            <p
              className={`text-center mt-3 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 2}px` }}
            >
              💡 <strong>Enter</strong> tuşu ile kaydet
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

  // Ayarlar Görünümü
  const SettingsView = () => {
    const egzersizGunleri = getCurrentEgzersizGunleri();
    const [localAtolyeAdi, setLocalAtolyeAdi] = useState(atolyeAdi);

    useEffect(() => {
      setLocalAtolyeAdi(atolyeAdi);
    }, [atolyeAdi]);

    return (
      <div
        className={`${t.card} rounded-lg border ${t.border} p-6 max-w-2xl mx-auto`}
      >
        <h3
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 6}px` }}
        >
          ⚙️ Egzersiz Günleri Ayarları
          {activeSection === 'atolye' && atolyeAdi && (
            <span className="ml-2 text-blue-600">({atolyeAdi})</span>
          )}
        </h3>

        {activeSection === 'atolye' && (
          <div className={`mb-6 p-4 rounded-lg border ${t.border}`}>
            <label
              className={`block font-semibold ${t.text} mb-2`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Atölye Adı:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={localAtolyeAdi}
                onChange={(e) => setLocalAtolyeAdi(e.target.value)}
                onBlur={(e) => {
                  if (e.target.value.trim()) {
                    setAtolyeAdi(e.target.value.trim());
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (localAtolyeAdi.trim()) {
                      setAtolyeAdi(localAtolyeAdi.trim());
                      showToast('✅ Atölye adı güncellendi!');
                    }
                  }
                }}
                className={`flex-1 px-4 py-2 rounded border ${t.input}`}
                style={{ fontSize: `${fontSize}px` }}
                placeholder="Atölye adını değiştir..."
              />
            </div>
            <p
              className={`mt-2 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 2}px` }}
            >
              💡 Değiştirdikten sonra <strong>Enter</strong> tuşuna basın veya
              dışarı tıklayın
            </p>
          </div>
        )}

        <div className="space-y-4">
          {gunIsimleri.map((gun, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-4 p-4 rounded-lg border ${t.border}`}
            >
              <input
                type="checkbox"
                checked={egzersizGunleri[idx + 1].enabled}
                onChange={(e) =>
                  setCurrentEgzersizGunleri({
                    ...egzersizGunleri,
                    [idx + 1]: {
                      ...egzersizGunleri[idx + 1],
                      enabled: e.target.checked,
                    },
                  })
                }
                className="w-5 h-5"
              />
              <span
                className={`flex-1 font-semibold ${t.text}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {gun}
              </span>
              {egzersizGunleri[idx + 1].enabled && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={egzersizGunleri[idx + 1].saat}
                    onChange={(e) =>
                      setCurrentEgzersizGunleri({
                        ...egzersizGunleri,
                        [idx + 1]: {
                          ...egzersizGunleri[idx + 1],
                          saat: parseInt(e.target.value) || 0,
                        },
                      })
                    }
                    className={`w-20 px-3 py-2 rounded border ${t.input} text-center`}
                    style={{ fontSize: `${fontSize}px` }}
                    min="0"
                    max="10"
                  />
                  <span
                    className={t.text}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    saat
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          className={`mt-6 p-4 rounded-lg ${
            theme === 'light' ? 'bg-blue-50' : 'bg-blue-900'
          }`}
        >
          <p
            className={`font-semibold ${
              theme === 'light' ? 'text-blue-900' : 'text-blue-100'
            }`}
            style={{ fontSize: `${fontSize + 1}px` }}
          >
            Haftalık Toplam:{' '}
            {Object.values(egzersizGunleri).reduce(
              (sum, gun) => sum + (gun.enabled ? gun.saat : 0),
              0
            )}{' '}
            saat
          </p>
        </div>

        <button
          onClick={() => {
            setActiveSubTab('yillik');
            showToast('✅ Ayarlar başarıyla kaydedildi!');
          }}
          className={`w-full mt-6 px-6 py-3 rounded-lg ${t.button}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          ✅ Kaydet ve Devam Et
        </button>
      </div>
    );
  };

  // Yıllık Plan Görünümü
  const YillikPlanView = () => {
    const egzersizGunleri = getCurrentEgzersizGunleri();
    const yillikData = getCurrentYillikPlanData();

    // Tüm hafta keylerini sıralı liste oluştur
    const allWeekKeys = useMemo(() => {
      const keys = [];
      Object.entries(monthGroups).forEach(([month, monthWeeks]) => {
        monthWeeks.forEach((week) => {
          keys.push(week.weekKey);
        });
      });
      return keys;
    }, [monthGroups]);

    const baslik =
      activeSection === 'alan'
        ? `${alanAdi.toUpperCase()} ALAN ŞEFLİĞİ`
        : `${atolyeAdi.toUpperCase()} ATÖLYESİ`;

    return (
      <div
        className={`${t.card} rounded-lg border ${t.border} p-6 print-content`}
      >
        <div className="text-center mb-6">
          <h3
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 4}px` }}
          >
            {okulAdi.toUpperCase()}
          </h3>
          <h4
            className={`font-bold ${t.text} mt-2`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            {egitimYili.toUpperCase()} ÖĞRETİM YILI {baslik} EGZERSİZ
            ÇALIŞMALARI
          </h4>
          <h5
            className={`font-bold ${t.text} mt-2`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            YILLIK PLANI
          </h5>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className={t.tableHeader}>
                <th
                  className={`border ${t.border} px-2 py-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px`, width: '10%' }}
                >
                  AY
                </th>
                <th
                  className={`border ${t.border} px-2 py-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px`, width: '8%' }}
                >
                  HAFTA
                </th>
                <th
                  className={`border ${t.border} px-2 py-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px`, width: '10%' }}
                >
                  SAAT
                </th>
                <th
                  className={`border ${t.border} px-4 py-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  YAPILACAK ÇALIŞMALAR
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(monthGroups).map(
                ([month, monthWeeks], monthIndex, monthArray) => {
                  let isFirstMonth = true;
                  const isLastMonth = monthIndex === monthArray.length - 1;

                  return monthWeeks.map((week, weekIndex) => {
                    const isLastWeek =
                      isLastMonth && weekIndex === monthWeeks.length - 1;
                    const isSecondLastWeek =
                      isLastMonth && weekIndex === monthWeeks.length - 2;
                    const isThirdLastWeek =
                      isLastMonth && weekIndex === monthWeeks.length - 3;
                    const pageBreaks = getCurrentPageBreaks();
                    const hasPageBreak = pageBreaks.includes(week.weekKey);

                    return (
                      <tr
                        key={week.weekKey}
                        className={`${t.tableRow} ${
                          hasPageBreak ? 'manual-page-break' : ''
                        }`}
                      >
                        {isFirstMonth && (
                          <td
                            className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                            rowSpan={monthWeeks.length}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            {month}
                          </td>
                        )}
                        {(() => {
                          isFirstMonth = false;
                          return null;
                        })()}

                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text} text-center font-semibold`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          <div className="flex items-center justify-center gap-2">
                            <span>{week.weekNumber}</span>
                            <button
                              onClick={() => togglePageBreak(week.weekKey)}
                              className="no-print"
                              style={{
                                fontSize: `${fontSize + 10}px`,
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0',
                                lineHeight: '1',
                                fontWeight: '900',
                              }}
                              title={
                                getCurrentPageBreaks().includes(week.weekKey)
                                  ? 'Sayfa sonunu kaldır'
                                  : 'Bu satırdan sonra sayfa sonu ekle'
                              }
                            >
                              <span
                                className={
                                  getCurrentPageBreaks().includes(week.weekKey)
                                    ? 'text-red-600'
                                    : 'text-green-600'
                                }
                                style={{ fontWeight: '900' }}
                              >
                                →
                              </span>
                            </button>
                          </div>
                        </td>

                        <td
                          className={`border ${t.border} px-2 py-2 text-center`}
                        >
                          <span
                            className={`font-bold ${t.text}`}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            {Object.values(egzersizGunleri).reduce(
                              (sum, gun) => sum + (gun.enabled ? gun.saat : 0),
                              0
                            )}
                          </span>
                        </td>

                        <td className={`border ${t.border} px-2 py-2`}>
                          <textarea
                            ref={(el) => {
                              if (el) {
                                textareaRefs.current[week.weekKey] = el;
                                // Saklı yükseklik varsa uygula
                                if (textareaHeights.current[week.weekKey]) {
                                  el.style.height =
                                    textareaHeights.current[week.weekKey];
                                }
                              }
                            }}
                            data-weekkey={week.weekKey}
                            defaultValue={
                              yillikData[week.weekKey]?.calisma || ''
                            }
                            onInput={handleTextareaInput}
                            onKeyDown={(e) => handleEnterKey(e, allWeekKeys)}
                            className={`w-full px-2 py-1 ${t.input} border-0`}
                            style={{
                              fontSize: `${fontSize}px`,
                              lineHeight: '2', // ✅ Satır yüksekliği: font'un 2 katı
                              resize: 'none',
                              overflow: 'hidden',
                              minHeight: `${fontSize * 2 * 2}px`, // ✅ 2 satır minimum
                            }}
                            placeholder="Yapılacak çalışmaları yazın..."
                          />
                        </td>
                      </tr>
                    );
                  });
                }
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 signature-section">
          {/* Kullanıcı İmzası - Sol tarafta */}
          <div className="inline-block">
            <div
              className={`font-bold ${t.text} text-center mb-1`}
              style={{ fontSize: `${fontSize + 2}px` }}
            >
              {kullaniciAdi.toUpperCase()}
            </div>
            <div
              className={`${t.text} text-center`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {activeSection === 'alan'
                ? `${alanAdi} Alan Şefi`
                : `${atolyeAdi} Atölye Şefi`}
            </div>
          </div>

          {/* Müdür İmzası - Alta ortalı */}
          <div className="text-center mt-8 pt-4">
            <div
              className={`mb-1 ${t.textSecondary}`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              ....../....../
              {egitimYili
                ? egitimYili.split('-')[0].trim()
                : new Date().getFullYear()}
            </div>
            <div
              className={`font-semibold ${t.text} mb-1`}
              style={{ fontSize: `${fontSize}px` }}
            >
              UYGUNDUR
            </div>
            <div
              className={`${t.text} mb-1`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {mudurAdi}
            </div>
            <div className={t.text} style={{ fontSize: `${fontSize}px` }}>
              Okul Müdürü
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Aylık Form Görünümü
  const AylikFormView = () => {
    const days = selectedMonth ? calculateMonthDays(selectedMonth) : [];
    const weekGroups = {};
    days.forEach((day) => {
      if (!weekGroups[day.weekNumber]) weekGroups[day.weekNumber] = [];
      weekGroups[day.weekNumber].push(day);
    });

    // Tatil olmayan günlerin keylerini sıralı liste oluştur
    const allDayKeys = useMemo(() => {
      return days.filter((day) => !day.isTatil).map((day) => day.dayKey);
    }, [days]);

    const baslik =
      activeSection === 'alan'
        ? `${alanAdi.toUpperCase()} ALAN ŞEFİ`
        : `${atolyeAdi.toUpperCase()} ATÖLYESİ`;

    return (
      <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
        <div className="flex justify-center gap-2 mb-6 flex-wrap no-print">
          {Object.keys(monthGroups).map((month) => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`px-4 py-2 rounded ${
                selectedMonth === month ? t.button : t.buttonSecondary
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              {month}
            </button>
          ))}
        </div>

        {selectedMonth && (
          <div className="print-content">
            <div className="text-center mb-6">
              <h3
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                {okulAdi.toUpperCase()}
              </h3>
              <h4
                className={`font-bold ${t.text} mt-2`}
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                {egitimYili.toUpperCase()} ÖĞRETİM YILI{' '}
                {activeSection === 'alan'
                  ? `${alanAdi.toUpperCase()} ALANI`
                  : `${atolyeAdi.toUpperCase()} ATÖLYESİ`}
              </h4>
              <h5
                className={`font-bold ${t.text} mt-2`}
                style={{ fontSize: `${fontSize + 2}px` }}
              >
                {selectedMonth} AYI EGZERSİZ ÇALIŞMALARI
              </h5>
            </div>

            {/* Giriş Metni */}
            <div
              className={`mb-6 ${t.text}`}
              style={{
                fontSize: `${fontSize}px`,
                textAlign: 'justify',
                textIndent: '2em',
              }}
            >
              {activeSection === 'alan' ? (
                <>
                  Okulunuzda <strong>{alanAdi}</strong> Alanı Şefliği görevini
                  yürütmekteyim. Görevimle ilgili olarak{' '}
                  <strong>{selectedMonth}</strong> Ayına ait Planlama ve Bakım
                  Onarım raporu aşağıdaki gibidir.
                  <br />
                  Bilgilerinize arz ederim.
                </>
              ) : (
                <>
                  Okulunuzda <strong>{alanAdi}</strong> Alanı{' '}
                  <strong>{atolyeAdi}</strong> Atölye Şefliği görevini
                  yürütmekteyim. Görevimle ilgili olarak{' '}
                  <strong>{selectedMonth}</strong> Ayına ait Planlama ve Bakım
                  Onarım raporu aşağıdaki gibidir.
                  <br />
                  Bilgilerinize arz ederim.
                </>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className={t.tableHeader}>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ fontSize: `${fontSize}px`, width: '8%' }}
                    >
                      HAFTA
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ fontSize: `${fontSize}px`, width: '12%' }}
                    >
                      GÜN
                    </th>
                    <th
                      className={`border ${t.border} px-2 py-2 ${t.text}`}
                      style={{ fontSize: `${fontSize}px`, width: '8%' }}
                    >
                      SAAT
                    </th>
                    <th
                      className={`border ${t.border} px-4 py-2 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      YAPILAN İŞLER
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(weekGroups).map(([weekNum, weekDays]) => {
                    let isFirstWeekRow = true;
                    const weekTotal = weekDays.reduce(
                      (sum, day) => sum + day.saat,
                      0
                    );
                    const weekKey = `${selectedMonth}-${weekNum}`;
                    const aylikPageBreaks = getCurrentAylikPageBreaks();
                    const hasPageBreak = aylikPageBreaks.includes(weekKey);

                    return weekDays.map((day, dayIndex) => (
                      <tr
                        key={day.dayKey}
                        className={`${
                          day.isTatil
                            ? `${
                                theme === 'light' ? 'bg-red-50' : 'bg-red-900'
                              }`
                            : t.tableRow
                        } ${
                          hasPageBreak && dayIndex === weekDays.length - 1
                            ? 'manual-page-break'
                            : ''
                        }`}
                      >
                        {isFirstWeekRow && (
                          <td
                            className={`border ${t.border} px-2 py-2 ${t.text} text-center font-bold`}
                            rowSpan={weekDays.length}
                            style={{ fontSize: `${fontSize}px` }}
                          >
                            <div className="flex items-center justify-center gap-1">
                              <div className="flex-1 text-center">
                                <div>{weekNum}</div>
                                <div
                                  className={t.textSecondary}
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  ({weekTotal} saat)
                                </div>
                              </div>
                              <button
                                onClick={() => toggleAylikPageBreak(weekKey)}
                                className="no-print"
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
                                    : 'Bu haftadan sonra sayfa sonu ekle'
                                }
                              >
                                <span
                                  className={
                                    hasPageBreak
                                      ? 'text-red-600'
                                      : 'text-green-600'
                                  }
                                  style={{ fontWeight: '900' }}
                                >
                                  →
                                </span>
                              </button>
                            </div>
                          </td>
                        )}
                        {(() => {
                          isFirstWeekRow = false;
                          return null;
                        })()}

                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text} print-geniş-gun`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          <div className="font-semibold">{day.dayName}</div>
                          <div
                            className={t.textSecondary}
                            style={{ fontSize: `${fontSize - 1}px` }}
                          >
                            {formatDate(day.date)}
                          </div>
                        </td>

                        <td
                          className={`border ${
                            t.border
                          } px-2 py-2 text-center ${
                            day.isTatil ? 'text-red-600' : t.text
                          }`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {day.isTatil ? (
                            <span className="font-bold text-red-600">0</span>
                          ) : (
                            <input
                              type="number"
                              min="0"
                              max="24"
                              value={day.saat}
                              onChange={(e) => {
                                const newHours = parseInt(e.target.value) || 0;
                                const weeklyHours = getCurrentWeeklyHours();
                                const updatedWeeklyHours = {
                                  ...weeklyHours,
                                  [day.weekKey]: {
                                    ...weeklyHours[day.weekKey],
                                    [parseInt(day.dayKey.split('-')[2])]:
                                      newHours,
                                  },
                                };
                                setCurrentWeeklyHours(updatedWeeklyHours);
                              }}
                              className={`w-20 px-3 py-2 text-center border ${t.border} rounded ${t.input} font-bold`}
                              style={{ fontSize: `${fontSize + 2}px` }}
                            />
                          )}
                        </td>

                        <td
                          className={`border ${t.border} px-2 py-2 ${t.text}`}
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {day.isTatil ? (
                            <div
                              className="font-bold text-red-600 text-center"
                              style={{ fontSize: `${fontSize}px` }}
                            >
                              TATİL
                            </div>
                          ) : (
                            <textarea
                              ref={(el) => {
                                if (el) {
                                  textareaRefs.current[day.dayKey] = el;
                                  // Saklı yükseklik varsa uygula
                                  if (textareaHeights.current[day.dayKey]) {
                                    el.style.height =
                                      textareaHeights.current[day.dayKey];
                                  }
                                }
                              }}
                              data-daykey={day.dayKey}
                              defaultValue={day.value}
                              onInput={handleTextareaInput}
                              onKeyDown={(e) => handleEnterKey(e, allDayKeys)}
                              className={`w-full px-2 py-1 ${t.input} border-0`}
                              style={{
                                fontSize: `${fontSize}px`,
                                lineHeight: '2', // ✅ Satır yüksekliği: font'un 2 katı
                                resize: 'none',
                                overflow: 'hidden',
                                minHeight: `${fontSize * 2 * 2}px`, // ✅ 2 satır minimum (font * lineHeight * 2)
                              }}
                              placeholder="Yapılan işleri yazın..."
                            />
                          )}
                        </td>
                      </tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>

            {/* Not ve İmza Alanları - Bir arada tut */}
            <div className="signature-section">
              {/* Not */}
              <div
                className={`mt-2 ${t.text} italic`}
                style={{ fontSize: `${fontSize - 1}px`, textIndent: '2em' }}
              >
                <strong>Not:</strong> Rapor, izin veya tatil saatleri Egzersiz
                Saatinden düşülecektir.
              </div>

              {/* İmza Alanları */}
              <div className="mt-4">
                {/* Üst Satır: Kullanıcı (Sol) ve Müdür Yardımcısı (Sağ) */}
                <div className="flex justify-between items-start">
                  {/* Kullanıcı İmzası - Sol tarafta */}
                  <div className="inline-block text-left">
                    <div
                      className={`font-bold ${t.text} mb-1`}
                      style={{ fontSize: `${fontSize + 2}px` }}
                    >
                      {kullaniciAdi.toUpperCase()}
                    </div>
                    <div
                      className={`${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {activeSection === 'alan'
                        ? `${alanAdi} Alan Şefi`
                        : `${atolyeAdi} Atölye Şefi`}
                    </div>
                  </div>

                  {/* Müdür Yardımcısı - Sağ tarafta */}
                  <div className="inline-block text-right">
                    <div
                      className={`font-bold ${t.text} mb-1`}
                      style={{ fontSize: `${fontSize + 2}px` }}
                    >
                      {mudurYardimcisiAdi
                        ? mudurYardimcisiAdi.toUpperCase()
                        : ''}
                    </div>
                    <div
                      className={`${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      MÜDÜR YARDIMCISI
                    </div>
                  </div>
                </div>

                {/* Müdür İmzası - Alta ortalı */}
                <div className="text-center mt-8 pt-4">
                  <div
                    className={`mb-1 ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    ....../....../
                    {egitimYili
                      ? egitimYili.split('-')[0].trim()
                      : new Date().getFullYear()}
                  </div>
                  <div
                    className={`font-semibold ${t.text} mb-1`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    UYGUNDUR
                  </div>
                  <div
                    className={`font-bold ${t.text} mb-1`}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    {mudurAdi ? mudurAdi.toUpperCase() : ''}
                  </div>
                  <div className={t.text} style={{ fontSize: `${fontSize}px` }}>
                    OKUL MÜDÜRÜ
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Ön İzleme Görünümü - Yazdırma Görünümü
  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* Atölye adı modal */}
      <AtolyeModal />

      {/* Başlık */}

      {/* Ana Bölüm Sekmeleri (Alan / Atölye) */}
      <div
        className={`${t.card} rounded-lg border ${t.border} p-4 mb-6 no-print`}
      >
        <div className="flex justify-center gap-4">
          <button
            onClick={() => {
              setActiveSection('alan');
              setActiveSubTab('settings');
            }}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeSection === 'alan' ? t.button : t.buttonSecondary
            }`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            📊 Alan Şefliği
          </button>
          <button
            onClick={() => {
              setActiveSection('atolye');
              if (!atolyeAdi) {
                setActiveSubTab('');
              } else {
                setActiveSubTab('settings');
              }
            }}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeSection === 'atolye' ? t.button : t.buttonSecondary
            }`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            🔧 Atölye Şefliği
          </button>
        </div>
      </div>

      {/* Alt Sekmeler ve Butonlar */}
      {atolyeAdi || activeSection === 'alan' ? (
        <>
          <div
            className={`${t.card} rounded-lg border ${t.border} p-4 mb-6 no-print`}
          >
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => setActiveSubTab('settings')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    activeSubTab === 'settings' ? t.button : t.buttonSecondary
                  }`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Settings size={20} />
                  Ayarlar
                </button>
                <button
                  onClick={() => setActiveSubTab('yillik')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    activeSubTab === 'yillik' ? t.button : t.buttonSecondary
                  }`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Calendar size={20} />
                  Yıllık Plan
                </button>
                <button
                  onClick={() => setActiveSubTab('aylik')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    activeSubTab === 'aylik' ? t.button : t.buttonSecondary
                  }`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <FileText size={20} />
                  Aylık Form
                </button>
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSuccess}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <Save size={18} />
                  Kaydet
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
          </div>

          {/* İçerik Alanı */}
          {activeSubTab === 'settings' && <SettingsView />}
          {activeSubTab === 'yillik' && <YillikPlanView />}
          {activeSubTab === 'aylik' && <AylikFormView />}
        </>
      ) : null}

      {/* Toast Bildirimi */}
      {showToastMessage && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div
            className={`${
              theme === 'light' ? 'bg-green-500' : 'bg-green-600'
            } text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3`}
          >
            <div className="text-2xl">✓</div>
            <div style={{ fontSize: `${fontSize}px` }}>{toastMessage}</div>
          </div>
        </div>
      )}

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          @page {
            margin: 1cm;
            size: A4 landscape;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          
          /* Manuel sayfa sonu - kullanıcı bu satırdan sonra sayfa kırmak istedi */
          .manual-page-break {
            page-break-after: always !important;
            break-after: page !important;
          }
          
          /* İmza alanları bölünmesin */
          .signature-section {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SeflikModule;
