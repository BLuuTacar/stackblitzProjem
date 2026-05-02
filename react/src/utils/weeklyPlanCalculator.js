// ==================== HAFTALIK PLAN HESAPLAYICI ====================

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
  return `${date.getDate()} ${months[date.getMonth()]}`;
};

export const calculateWeeklyPlan = (workCalendar, mergedWeeks = []) => {
  const weeks = [];
  let weekNumber = 1;
  let bayramWeeks = [];

  // Tarihleri parse et
  let currentMonday = getMonday(parseDate(workCalendar.donem1Baslangic));
  const araTatil1 = parseDate(workCalendar.araTatil1Baslangic);
  const yariyilTatili = parseDate(workCalendar.yariyilTatilBaslangic);
  const donem2Baslangic = parseDate(workCalendar.donem2Baslangic);
  const araTatil2 = parseDate(workCalendar.araTatil2Baslangic);
  const ramazanArefe = parseDate(workCalendar.ramazanBayramiArefesi);
  const kurbanArefe = parseDate(workCalendar.kurbanBayramiArefesi);
  const yazTatili = parseDate(workCalendar.yazTatiliBaslangic);

  // Bayram değişkenleri - EN BAŞTA TANIMLA
  let ramazanWeekNumber = null;
  let ramazanWorkDays = 0;
  let kurbanWeekNumber = null;
  let kurbanWorkDays = 0;

  const ramazanBayramEnd = new Date(
    ramazanArefe.getTime() + 3 * 24 * 60 * 60 * 1000
  );

  // ==================== 1. DÖNEM ====================

  // 1. Dönem haftaları - Ara Tatil 1 kontrolü
  const araTatil1Target =
    workCalendar.araTatil1Kullan === true ? araTatil1 : yariyilTatili;

  while (currentMonday < araTatil1Target) {
    const friday = getFriday(currentMonday);
    if (friday < araTatil1Target) {
      let bayramInfo = null;

      // Ramazan Bayramı kontrolü
      if (ramazanArefe >= currentMonday && ramazanArefe <= friday) {
        const arefeDayOfWeek = ramazanArefe.getDay();
        if (arefeDayOfWeek === 1) ramazanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) ramazanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) ramazanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) ramazanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) ramazanWorkDays = 4.5;

        bayramInfo = {
          name: 'Ramazan Bayramı',
          workDays: ramazanWorkDays,
        };
        ramazanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      // Kurban Bayramı kontrolü
      if (kurbanArefe >= currentMonday && kurbanArefe <= friday) {
        const arefeDayOfWeek = kurbanArefe.getDay();
        if (arefeDayOfWeek === 1) kurbanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) kurbanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) kurbanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) kurbanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) kurbanWorkDays = 4.5;

        bayramInfo = {
          name: 'Kurban Bayramı',
          workDays: kurbanWorkDays,
        };
        kurbanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      weeks.push({
        number: weekNumber++,
        start: new Date(currentMonday),
        end: friday,
        display: `${weekNumber - 1}. hafta: ${formatDateForDisplay(
          currentMonday
        )} - ${formatDateForDisplay(friday)}`,
        type: bayramInfo ? 'partial' : 'normal',
        bayram: bayramInfo,
        merged: false,
      });
    }
    currentMonday.setDate(currentMonday.getDate() + 7);
  }

  // 1. Ara Tatil - sadece kullanılıyorsa ekle
  if (workCalendar.araTatil1Kullan === true) {
    const araTatil1End = new Date(
      araTatil1.getTime() + 4 * 24 * 60 * 60 * 1000
    );

    // Ramazan veya Kurban bayramı bu tatile denk geliyor mu kontrol et
    const ramazanInAraTatil1 =
      ramazanArefe >= araTatil1 && ramazanArefe <= araTatil1End;
    const kurbanInAraTatil1 =
      kurbanArefe >= araTatil1 && kurbanArefe <= araTatil1End;

    let tatilName = '1. Ara Tatil';
    let tatilNote = null;

    if (ramazanInAraTatil1 && kurbanInAraTatil1) {
      tatilName = '1. Ara Tatil + Ramazan ve Kurban Bayramı';
      tatilNote = 'Ramazan ve Kurban Bayramı ile çakışıyor';
    } else if (ramazanInAraTatil1) {
      tatilName = '1. Ara Tatil + Ramazan Bayramı';
      tatilNote = 'Ramazan Bayramı ile çakışıyor';
    } else if (kurbanInAraTatil1) {
      tatilName = '1. Ara Tatil + Kurban Bayramı';
      tatilNote = 'Kurban Bayramı ile çakışıyor';
    }

    weeks.push({
      type: 'holiday',
      name: tatilName,
      start: araTatil1,
      end: araTatil1End,
      ...(tatilNote && { note: tatilNote }),
    });
  }

  // Ara tatil varsa sonrasından, yoksa mevcut yerden devam
  currentMonday =
    workCalendar.araTatil1Kullan === true
      ? getMonday(new Date(araTatil1.getTime() + 7 * 24 * 60 * 60 * 1000))
      : currentMonday;

  // 1. Ara Tatil sonrası - Yarıyıl tatiline kadar
  while (currentMonday < yariyilTatili) {
    const friday = getFriday(currentMonday);
    if (friday < yariyilTatili) {
      let bayramInfo = null;

      // Ramazan Bayramı kontrolü
      if (ramazanArefe >= currentMonday && ramazanArefe <= friday) {
        const arefeDayOfWeek = ramazanArefe.getDay();
        if (arefeDayOfWeek === 1) ramazanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) ramazanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) ramazanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) ramazanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) ramazanWorkDays = 4.5;

        bayramInfo = {
          name: 'Ramazan Bayramı',
          workDays: ramazanWorkDays,
        };
        ramazanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      // Kurban Bayramı kontrolü
      if (kurbanArefe >= currentMonday && kurbanArefe <= friday) {
        const arefeDayOfWeek = kurbanArefe.getDay();
        if (arefeDayOfWeek === 1) kurbanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) kurbanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) kurbanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) kurbanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) kurbanWorkDays = 4.5;

        bayramInfo = {
          name: 'Kurban Bayramı',
          workDays: kurbanWorkDays,
        };
        kurbanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      weeks.push({
        number: weekNumber++,
        start: new Date(currentMonday),
        end: friday,
        display: `${weekNumber - 1}. hafta: ${formatDateForDisplay(
          currentMonday
        )} - ${formatDateForDisplay(friday)}`,
        type: bayramInfo ? 'partial' : 'normal',
        bayram: bayramInfo,
        merged: false,
      });
    }
    currentMonday.setDate(currentMonday.getDate() + 7);
  }

  // Yarıyıl Tatili
  const yariyilEnd = new Date(
    donem2Baslangic.getTime() - 3 * 24 * 60 * 60 * 1000
  );

  // Ramazan veya Kurban bayramı yarıyıl tatiline denk geliyor mu kontrol et
  const ramazanInYariyil =
    ramazanArefe >= yariyilTatili && ramazanArefe <= yariyilEnd;
  const kurbanInYariyil =
    kurbanArefe >= yariyilTatili && kurbanArefe <= yariyilEnd;

  let yariyilName = 'Yarıyıl Tatili';
  let yariyilNote = null;

  if (ramazanInYariyil && kurbanInYariyil) {
    yariyilName = 'Yarıyıl Tatili + Ramazan ve Kurban Bayramı';
    yariyilNote = 'Ramazan ve Kurban Bayramı ile çakışıyor';
  } else if (ramazanInYariyil) {
    yariyilName = 'Yarıyıl Tatili + Ramazan Bayramı';
    yariyilNote = 'Ramazan Bayramı ile çakışıyor';
  } else if (kurbanInYariyil) {
    yariyilName = 'Yarıyıl Tatili + Kurban Bayramı';
    yariyilNote = 'Kurban Bayramı ile çakışıyor';
  }

  weeks.push({
    type: 'holiday',
    name: yariyilName,
    start: yariyilTatili,
    end: yariyilEnd,
    ...(yariyilNote && { note: yariyilNote }),
  });

  // ==================== 2. DÖNEM ====================

  currentMonday = getMonday(donem2Baslangic);

  // Ramazan Bayramı ara tatile denk geliyor mu?
  const ramazanInAraTatil =
    workCalendar.araTatil2Kullan === true &&
    ramazanArefe >= araTatil2 &&
    ramazanArefe <= new Date(araTatil2.getTime() + 4 * 24 * 60 * 60 * 1000);

  // 2. Dönem haftaları - Ara Tatil 2 kontrolü
  const araTatil2Target =
    workCalendar.araTatil2Kullan === true ? araTatil2 : yazTatili;

  while (currentMonday < araTatil2Target) {
    const friday = getFriday(currentMonday);

    // Ara tatil KAPALI ve yazTatili ise, son haftayı da dahil et
    const shouldInclude =
      workCalendar.araTatil2Kullan === true
        ? friday < araTatil2Target
        : currentMonday < araTatil2Target;

    if (shouldInclude) {
      let bayramInfo = null;

      // Ramazan Bayramı kontrolü
      if (ramazanArefe >= currentMonday && ramazanArefe <= friday) {
        const arefeDayOfWeek = ramazanArefe.getDay();
        if (arefeDayOfWeek === 1) ramazanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) ramazanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) ramazanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) ramazanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) ramazanWorkDays = 4.5;

        bayramInfo = {
          name: 'Ramazan Bayramı',
          workDays: ramazanWorkDays,
        };
        ramazanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      // Kurban Bayramı kontrolü
      if (kurbanArefe >= currentMonday && kurbanArefe <= friday) {
        const arefeDayOfWeek = kurbanArefe.getDay();
        if (arefeDayOfWeek === 1) kurbanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) kurbanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) kurbanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) kurbanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) kurbanWorkDays = 4.5;

        bayramInfo = {
          name: 'Kurban Bayramı',
          workDays: kurbanWorkDays,
        };
        kurbanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      weeks.push({
        number: weekNumber++,
        start: new Date(currentMonday),
        end: friday,
        display: `${weekNumber - 1}. hafta: ${formatDateForDisplay(
          currentMonday
        )} - ${formatDateForDisplay(friday)}`,
        type: bayramInfo ? 'partial' : 'normal',
        bayram: bayramInfo,
        merged: false,
      });
    }
    currentMonday.setDate(currentMonday.getDate() + 7);
  }

  // 2. Ara Tatil - sadece kullanılıyorsa ekle
  if (workCalendar.araTatil2Kullan === true) {
    const araTatil2End = new Date(
      araTatil2.getTime() + 4 * 24 * 60 * 60 * 1000
    );

    // Ramazan veya Kurban bayramı bu tatile denk geliyor mu kontrol et
    const kurbanInAraTatil2 =
      kurbanArefe >= araTatil2 && kurbanArefe <= araTatil2End;

    let tatilName = '2. Ara Tatil';
    let tatilNote = null;
    let tatilEndDate = araTatil2End;

    if (ramazanInAraTatil && kurbanInAraTatil2) {
      tatilName = '2. Ara Tatil + Ramazan ve Kurban Bayramı';
      tatilNote = 'Ramazan ve Kurban Bayramı ile çakışıyor';
      tatilEndDate = new Date(
        Math.max(
          ramazanArefe.getTime() + 3 * 24 * 60 * 60 * 1000,
          kurbanArefe.getTime() + 3 * 24 * 60 * 60 * 1000
        )
      );
    } else if (ramazanInAraTatil) {
      tatilName = '2. Ara Tatil + Ramazan Bayramı';
      tatilNote = 'Ramazan Bayramı ile çakışıyor';
      tatilEndDate = new Date(ramazanArefe.getTime() + 3 * 24 * 60 * 60 * 1000);
    } else if (kurbanInAraTatil2) {
      tatilName = '2. Ara Tatil + Kurban Bayramı';
      tatilNote = 'Kurban Bayramı ile çakışıyor';
      tatilEndDate = new Date(kurbanArefe.getTime() + 3 * 24 * 60 * 60 * 1000);
    }

    weeks.push({
      type: 'holiday',
      name: tatilName,
      start: araTatil2,
      end: tatilEndDate,
      ...(tatilNote && { note: tatilNote }),
    });
  }

  // Ara tatil varsa currentMonday güncelle ve kalan haftaları ekle
  if (workCalendar.araTatil2Kullan === true) {
    currentMonday = getMonday(
      new Date(
        Math.max(
          araTatil2.getTime() + 7 * 24 * 60 * 60 * 1000,
          ramazanInAraTatil
            ? ramazanBayramEnd.getTime() + 3 * 24 * 60 * 60 * 1000
            : 0
        )
      )
    );

    // Ara tatil sonrası - Yaz tatiline kadar
    while (currentMonday < yazTatili) {
      const friday = getFriday(currentMonday);
      let bayramInfo = null;

      // Ramazan Bayramı kontrolü (ara tatilde değilse)
      if (
        !ramazanInAraTatil &&
        ramazanArefe >= currentMonday &&
        ramazanArefe <= friday
      ) {
        const arefeDayOfWeek = ramazanArefe.getDay();
        if (arefeDayOfWeek === 1) ramazanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) ramazanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) ramazanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) ramazanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) ramazanWorkDays = 4.5;

        bayramInfo = {
          name: 'Ramazan Bayramı',
          workDays: ramazanWorkDays,
        };
        ramazanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      // Kurban Bayramı kontrolü
      if (kurbanArefe >= currentMonday && kurbanArefe <= friday) {
        const arefeDayOfWeek = kurbanArefe.getDay();
        if (arefeDayOfWeek === 1) kurbanWorkDays = 0.5;
        else if (arefeDayOfWeek === 2) kurbanWorkDays = 1.5;
        else if (arefeDayOfWeek === 3) kurbanWorkDays = 2.5;
        else if (arefeDayOfWeek === 4) kurbanWorkDays = 3.5;
        else if (arefeDayOfWeek === 5) kurbanWorkDays = 4.5;

        bayramInfo = {
          name: 'Kurban Bayramı',
          workDays: kurbanWorkDays,
        };
        kurbanWeekNumber = weekNumber;
        bayramWeeks.push(weekNumber);
      }

      weeks.push({
        number: weekNumber++,
        start: new Date(currentMonday),
        end: friday,
        display: `${weekNumber - 1}. hafta: ${formatDateForDisplay(
          currentMonday
        )} - ${formatDateForDisplay(friday)}`,
        type: bayramInfo ? 'partial' : 'normal',
        bayram: bayramInfo,
        merged: false,
      });

      currentMonday.setDate(currentMonday.getDate() + 7);
    }
  }

  // Yaz Tatili
  weeks.push({
    type: 'holiday',
    name: 'Yaz Tatili',
    start: yazTatili,
  });

  // ==================== BİRLEŞTİRMELERİ UYGULA ====================

  // ✅ ÖNEMLİ: Birleştirmeleri BÜYÜKTEN KÜÇÜĞE sırala (sondan başa)
  // Bu sayede hafta numaraları kayarken önceki birleştirmeler etkilenmez
  const sortedMerges = [...mergedWeeks].sort((a, b) => b.week - a.week);

  sortedMerges.forEach((merge) => {
    // ✅ Tarih bazlı eşleştirme (hafta numarası yerine)
    const weekIndex = merge.weekStartDate
      ? weeks.findIndex(
          (w) => w.start && w.start.getTime() === merge.weekStartDate
        )
      : weeks.findIndex((w) => w.number === merge.week); // Fallback: eski sistem

    if (weekIndex >= 0 && weeks[weekIndex].type !== 'holiday') {
      const currentWeek = weeks[weekIndex];

      if (
        merge.direction === 'previous' &&
        weekIndex > 0 &&
        weeks[weekIndex - 1].type !== 'holiday'
      ) {
        const prevWeek = weeks[weekIndex - 1];

        if (currentWeek.bayram) {
          prevWeek.bayram = currentWeek.bayram;
        }

        prevWeek.end = currentWeek.end;
        prevWeek.display = `${prevWeek.number}. hafta: ${formatDateForDisplay(
          prevWeek.start
        )} - ${formatDateForDisplay(currentWeek.end)}`;
        prevWeek.merged = true;
        prevWeek.mergedWith = currentWeek.number;
        prevWeek.mergeDirection = 'absorbed-next';

        weeks.splice(weekIndex, 1);

        for (let i = weekIndex; i < weeks.length; i++) {
          if (weeks[i].number) {
            weeks[i].number--;
            weeks[i].display = weeks[i].display.replace(
              /^\d+/,
              weeks[i].number
            );
          }
        }
      } else if (
        merge.direction === 'next' &&
        weekIndex < weeks.length - 1 &&
        weeks[weekIndex + 1].type !== 'holiday'
      ) {
        const nextWeek = weeks[weekIndex + 1];

        if (nextWeek.bayram) {
          currentWeek.bayram = nextWeek.bayram;
        }

        currentWeek.end = nextWeek.end;
        currentWeek.display = `${
          currentWeek.number
        }. hafta: ${formatDateForDisplay(
          currentWeek.start
        )} - ${formatDateForDisplay(nextWeek.end)}`;
        currentWeek.merged = true;
        currentWeek.mergedWith = nextWeek.number;
        currentWeek.mergeDirection = 'absorbed-forward';

        weeks.splice(weekIndex + 1, 1);

        for (let i = weekIndex + 1; i < weeks.length; i++) {
          if (weeks[i].number) {
            weeks[i].number--;
            weeks[i].display = weeks[i].display.replace(
              /^\d+/,
              weeks[i].number
            );
          }
        }
      }
    }
  });

  // Bayram haftalarını yeniden hesapla
  bayramWeeks = [];
  weeks.forEach((week) => {
    if (week.bayram && week.number) {
      bayramWeeks.push(week.number);
    }
  });

  // Toplam hafta sayısı
  const totalWeeks = weeks.filter(
    (w) => w.type === 'normal' || w.type === 'partial'
  ).length;

  return {
    weeks,
    bayramWeeks,
    totalWeeks,
    ramazanWeekNumber,
    kurbanWeekNumber,
  };
};

// Yardımcı fonksiyonları da export et
export { formatDateForDisplay, parseDate, getMonday, getFriday };
