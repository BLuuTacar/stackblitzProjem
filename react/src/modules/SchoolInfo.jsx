import React, { useEffect } from 'react';
import { ChevronUp, ChevronDown, AlertTriangle } from 'lucide-react';
import { calculateWeeklyPlan } from '../App.js';
const SchoolInfo = ({
  schoolInfo,
  setSchoolInfo,
  workCalendar,
  setWorkCalendar,
  mergedWeeks,
  setMergedWeeks,
  mergeWithPrevious,
  mergeWithNext,
  unmergeWeeks,
  clearAllMerges,
  userInfo,
  setUserInfo,
  showToast,
  theme,
  fontSize,
  activeTab,
}) => {
  // Otomatik eğitim yılı hesaplama fonksiyonu
  const calculateEgitimYili = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-11 (0=Ocak, 8=Eylül)

    // Eylül ayı veya sonrasıysa (8=Eylül, 9=Ekim, ...)
    if (month >= 8) {
      return `${year} - ${year + 1}`;
    } else {
      // Ocak-Ağustos arası
      return `${year - 1} - ${year}`;
    }
  };

  // Component mount olduğunda ve her gün kontrol et
  useEffect(() => {
    // Otomatik güncelleme açıksa ve eğitim yılı boşsa veya yanlışsa
    if (schoolInfo.egitimYiliOtomatik !== false) {
      const calculatedYear = calculateEgitimYili();

      // Eğitim yılı boş veya hesaplananla farklıysa güncelle
      if (!schoolInfo.egitimYili || schoolInfo.egitimYili !== calculatedYear) {
        setSchoolInfo({
          ...schoolInfo,
          egitimYili: calculatedYear,
        });
      }
    }

    // Her gün kontrol etmek için interval (opsiyonel - gece yarısı kontrolü)
    const checkDaily = setInterval(() => {
      if (schoolInfo.egitimYiliOtomatik !== false) {
        const calculatedYear = calculateEgitimYili();
        if (schoolInfo.egitimYili !== calculatedYear) {
          setSchoolInfo({
            ...schoolInfo,
            egitimYili: calculatedYear,
          });
        }
      }
    }, 1000 * 60 * 60); // Her saat kontrol et

    return () => clearInterval(checkDaily);
  }, [schoolInfo.egitimYiliOtomatik]);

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
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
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
        };

  // Tarih formatla
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  if (
    !['okul-bilgi', 'calisma-takvimi', 'haftalari-duzenle'].includes(activeTab)
  ) {
    return null;
  }

  return (
    <>
      {/* Okul Bilgileri */}
      {activeTab === 'okul-bilgi' && (
        <div className="p-6">
          <div
            className={`${t.card} rounded-lg border ${t.border} p-8 max-w-2xl mx-auto`}
          >
            <h2
              className={`font-bold ${t.text} mb-6`}
              style={{ fontSize: `${fontSize + 10}px` }}
            >
              🏫 Okul Bilgileri
            </h2>
            <div className="space-y-6">
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Okul Adı
                </label>
                <input
                  type="text"
                  value={schoolInfo.okulAdi}
                  onChange={(e) =>
                    setSchoolInfo({ ...schoolInfo, okulAdi: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Müdür
                </label>
                <input
                  type="text"
                  value={schoolInfo.mudur}
                  onChange={(e) =>
                    setSchoolInfo({ ...schoolInfo, mudur: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Koordinatör Müdür Yardımcısı
                </label>
                <input
                  type="text"
                  value={schoolInfo.koordinatorMudurYardimcisi}
                  onChange={(e) =>
                    setSchoolInfo({
                      ...schoolInfo,
                      koordinatorMudurYardimcisi: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Eğitim Öğretim Yılı Bölümü */}
              <div className={`mt-6 p-4 rounded-lg border-2 ${t.border}`}>
                <h3
                  className={`font-bold ${t.text} mb-4`}
                  style={{ fontSize: `${fontSize + 2}px` }}
                >
                  📅 Eğitim Öğretim Yılı
                </h3>

                <div className="mb-4">
                  <label
                    className={`block mb-2 font-semibold ${t.text}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    Eğitim Yılı
                  </label>
                  <input
                    type="text"
                    value={schoolInfo.egitimYili || ''}
                    onChange={(e) =>
                      setSchoolInfo({
                        ...schoolInfo,
                        egitimYili: e.target.value,
                      })
                    }
                    placeholder="Örn: 2025 - 2026"
                    className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                    style={{ fontSize: `${fontSize}px` }}
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="egitimYiliOtomatik"
                    checked={schoolInfo.egitimYiliOtomatik !== false}
                    onChange={(e) =>
                      setSchoolInfo({
                        ...schoolInfo,
                        egitimYiliOtomatik: e.target.checked,
                      })
                    }
                    className="mt-1 w-5 h-5 cursor-pointer"
                  />
                  <label
                    htmlFor="egitimYiliOtomatik"
                    className={`${t.text} cursor-pointer`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <span className="font-semibold">
                      Her yıl 1 Eylül'de otomatik güncelle
                    </span>
                    <div
                      className={`mt-1 ${t.textSecondary}`}
                      style={{ fontSize: `${fontSize - 1}px` }}
                    >
                      ℹ️ Eğitim yılı 1 Eylül'den itibaren otomatik olarak
                      güncellenir. (Örn: 1 Eylül 2026'da "2026 - 2027" olur)
                    </div>
                  </label>
                </div>
              </div>

              <button
                onClick={() => showToast('Okul bilgileri kaydedildi!')}
                className={`w-full px-6 py-3 rounded-lg ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                💾 Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Çalışma Takvimi */}
      {activeTab === 'calisma-takvimi' && (
        <div className="p-6">
          <div
            className={`${t.card} rounded-lg border ${t.border} p-8 max-w-2xl mx-auto`}
          >
            <h2
              className={`font-bold ${t.text} mb-6`}
              style={{ fontSize: `${fontSize + 10}px` }}
            >
              📅 Çalışma Takvimi
            </h2>
            <div className="space-y-4">
              {/* 1. Dönem Başlangıç */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  📅 1. Dönem Başlangıç
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.donem1Baslangic}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        donem1Baslangic: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.donem1Baslangic)}
                  </span>
                </div>
              </div>

              {/* 1. Ara Tatil - Checkbox'lı */}
              <div
                className={`p-4 rounded-lg border-2 ${t.border} ${
                  workCalendar.araTatil1Kullan ? '' : 'opacity-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="checkbox"
                    id="araTatil1Kullan"
                    checked={workCalendar.araTatil1Kullan === true}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        araTatil1Kullan: e.target.checked,
                      })
                    }
                    className="w-5 h-5 cursor-pointer"
                  />
                  <label
                    htmlFor="araTatil1Kullan"
                    className={`font-bold ${t.text} cursor-pointer`}
                    style={{ fontSize: `${fontSize + 1}px` }}
                  >
                    🏖️ 1. Ara Tatil
                  </label>
                </div>

                {workCalendar.araTatil1Kullan === true && (
                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Başlangıç Tarihi
                    </label>
                    <div
                      className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                      onClick={(e) => {
                        const input =
                          e.currentTarget.querySelector('input[type="date"]');
                        if (input) {
                          input.focus();
                          input.showPicker?.();
                        }
                      }}
                    >
                      <input
                        type="date"
                        value={workCalendar.araTatil1Baslangic}
                        onChange={(e) =>
                          setWorkCalendar({
                            ...workCalendar,
                            araTatil1Baslangic: e.target.value,
                          })
                        }
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        style={{
                          colorScheme: theme === 'dark' ? 'dark' : 'light',
                        }}
                      />
                      <span
                        className={`${t.text} pointer-events-none`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {formatDate(workCalendar.araTatil1Baslangic)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Yarıyıl Tatili */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  ❄️ Yarıyıl Tatili
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.yariyilTatilBaslangic}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        yariyilTatilBaslangic: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.yariyilTatilBaslangic)}
                  </span>
                </div>
              </div>

              {/* 2. Dönem Başlangıç */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  📅 2. Dönem Başlangıç
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.donem2Baslangic}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        donem2Baslangic: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.donem2Baslangic)}
                  </span>
                </div>
              </div>

              {/* 2. Ara Tatil - Checkbox'lı */}
              <div
                className={`p-4 rounded-lg border-2 ${t.border} ${
                  workCalendar.araTatil2Kullan ? '' : 'opacity-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="checkbox"
                    id="araTatil2Kullan"
                    checked={workCalendar.araTatil2Kullan === true}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        araTatil2Kullan: e.target.checked,
                      })
                    }
                    className="w-5 h-5 cursor-pointer"
                  />
                  <label
                    htmlFor="araTatil2Kullan"
                    className={`font-bold ${t.text} cursor-pointer`}
                    style={{ fontSize: `${fontSize + 1}px` }}
                  >
                    🏖️ 2. Ara Tatil
                  </label>
                </div>

                {workCalendar.araTatil2Kullan === true && (
                  <div>
                    <label
                      className={`block mb-2 font-semibold ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Başlangıç Tarihi
                    </label>
                    <div
                      className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                      onClick={(e) => {
                        const input =
                          e.currentTarget.querySelector('input[type="date"]');
                        if (input) {
                          input.focus();
                          input.showPicker?.();
                        }
                      }}
                    >
                      <input
                        type="date"
                        value={workCalendar.araTatil2Baslangic}
                        onChange={(e) =>
                          setWorkCalendar({
                            ...workCalendar,
                            araTatil2Baslangic: e.target.value,
                          })
                        }
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        style={{
                          colorScheme: theme === 'dark' ? 'dark' : 'light',
                        }}
                      />
                      <span
                        className={`${t.text} pointer-events-none`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {formatDate(workCalendar.araTatil2Baslangic)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Ramazan Bayramı */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  🌙 Ramazan Bayramı Arefesi
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.ramazanBayramiArefesi}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        ramazanBayramiArefesi: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.ramazanBayramiArefesi)}
                  </span>
                </div>
              </div>

              {/* Kurban Bayramı */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  🕌 Kurban Bayramı Arefesi
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.kurbanBayramiArefesi}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        kurbanBayramiArefesi: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.kurbanBayramiArefesi)}
                  </span>
                </div>
              </div>

              {/* Yaz Tatili */}
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  ☀️ Yaz Tatili
                </label>
                <div
                  className={`relative w-full px-4 py-4 rounded-lg border ${t.input} cursor-pointer ${t.hover}`}
                  onClick={(e) => {
                    const input =
                      e.currentTarget.querySelector('input[type="date"]');
                    if (input) {
                      input.focus();
                      input.showPicker?.();
                    }
                  }}
                >
                  <input
                    type="date"
                    value={workCalendar.yazTatiliBaslangic}
                    onChange={(e) =>
                      setWorkCalendar({
                        ...workCalendar,
                        yazTatiliBaslangic: e.target.value,
                      })
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light',
                    }}
                  />
                  <span
                    className={`${t.text} pointer-events-none`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formatDate(workCalendar.yazTatiliBaslangic)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => showToast('Takvim kaydedildi!')}
                className={`w-full px-6 py-3 rounded-lg ${t.button} mt-4`}
                style={{ fontSize: `${fontSize}px` }}
              >
                💾 Takvimi Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Haftaları Düzenle */}
      {activeTab === 'haftaları-duzenle' && (
        <div className="p-6">
          <div
            className={`${t.card} rounded-lg border ${t.border} p-8 max-w-5xl mx-auto`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 10}px` }}
              >
                📋 Haftaları Düzenle
              </h2>
              {mergedWeeks.length > 0 && (
                <button
                  onClick={clearAllMerges}
                  className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  Tüm Birleştirmeleri Temizle
                </button>
              )}
            </div>

            {(() => {
              const {
                weeks,
                bayramWeeks,
                totalWeeks,
                ramazanWeekNumber: originalRamazanWeekNumber,
                kurbanWeekNumber: originalKurbanWeekNumber,
              } = calculateWeeklyPlan(workCalendar);
              let displayWeeks = [...weeks];
              let displayTotalWeeks = totalWeeks;

              // Birleştirmeleri uygula
              mergedWeeks.forEach((merge) => {
                const weekIndex = displayWeeks.findIndex(
                  (w) => w.number === merge.week
                );
                if (weekIndex >= 0) {
                  const currentWeek = displayWeeks[weekIndex];

                  if (
                    merge.direction === 'previous' &&
                    weekIndex > 0 &&
                    displayWeeks[weekIndex - 1].type !== 'holiday'
                  ) {
                    const prevWeek = displayWeeks[weekIndex - 1];

                    prevWeek.end = currentWeek.end;
                    prevWeek.display = `${
                      prevWeek.number
                    }. hafta: ${prevWeek.start.getDate()} ${
                      [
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
                      ][prevWeek.start.getMonth()]
                    } - ${currentWeek.end.getDate()} ${
                      [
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
                      ][currentWeek.end.getMonth()]
                    }`;
                    prevWeek.merged = true;
                    prevWeek.mergedWith = currentWeek.number;
                    prevWeek.mergeDirection = 'absorbed-next';

                    displayWeeks.splice(weekIndex, 1);
                    displayTotalWeeks--;

                    for (let i = weekIndex; i < displayWeeks.length; i++) {
                      if (displayWeeks[i].number) {
                        displayWeeks[i].display = displayWeeks[
                          i
                        ].display.replace(
                          `${displayWeeks[i].number}.`,
                          `${displayWeeks[i].number - 1}.`
                        );
                        displayWeeks[i].number--;
                      }
                    }
                  } else if (
                    merge.direction === 'next' &&
                    weekIndex < displayWeeks.length - 1 &&
                    displayWeeks[weekIndex + 1].type !== 'holiday'
                  ) {
                    const nextWeek = displayWeeks[weekIndex + 1];

                    currentWeek.end = nextWeek.end;
                    currentWeek.display = `${
                      currentWeek.number
                    }. hafta: ${currentWeek.start.getDate()} ${
                      [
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
                      ][currentWeek.start.getMonth()]
                    } - ${nextWeek.end.getDate()} ${
                      [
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
                      ][nextWeek.end.getMonth()]
                    }`;
                    currentWeek.merged = true;
                    currentWeek.mergedWith = nextWeek.number;
                    currentWeek.mergeDirection = 'absorbed-forward';

                    displayWeeks.splice(weekIndex + 1, 1);
                    displayTotalWeeks--;

                    for (let i = weekIndex + 1; i < displayWeeks.length; i++) {
                      if (displayWeeks[i].number) {
                        displayWeeks[i].display = displayWeeks[
                          i
                        ].display.replace(
                          `${displayWeeks[i].number}.`,
                          `${displayWeeks[i].number - 1}.`
                        );
                        displayWeeks[i].number--;
                      }
                    }
                  }
                }
              });

              // ✅ Birleştirmelerden SONRA güncel hafta numaralarını bul
              let ramazanWeekNumber = null;
              let kurbanWeekNumber = null;

              // DEBUG: displayWeeks'i incele
              console.log(
                '🔍 DEBUG - displayWeeks:',
                displayWeeks.map((w) => ({
                  number: w.number,
                  display: w.display,
                  bayram: w.bayram?.name || 'yok',
                  merged: w.merged,
                }))
              );

              // Bayram haftalarını bayram bilgisi ile bul (tarih yerine)
              if (originalRamazanWeekNumber) {
                const ramazanWeek = displayWeeks.find(
                  (w) =>
                    w.bayram &&
                    w.bayram.name &&
                    w.bayram.name.includes('Ramazan')
                );
                console.log('🔍 Ramazan Week:', ramazanWeek);
                if (ramazanWeek) {
                  ramazanWeekNumber = ramazanWeek.number;
                  console.log('✅ ramazanWeekNumber:', ramazanWeekNumber);
                }
              }

              if (originalKurbanWeekNumber) {
                const kurbanWeek = displayWeeks.find(
                  (w) =>
                    w.bayram &&
                    w.bayram.name &&
                    w.bayram.name.includes('Kurban')
                );
                console.log('🔍 Kurban Week:', kurbanWeek);
                if (kurbanWeek) {
                  kurbanWeekNumber = kurbanWeek.number;
                  console.log('✅ kurbanWeekNumber:', kurbanWeekNumber);
                }
              }

              const canMerge = totalWeeks > 36;
              const onlyBayramWeeks = totalWeeks === 37 || totalWeeks === 38;

              return (
                <>
                  {/* Hafta Sayısı Bilgisi */}
                  <div
                    className={`mb-6 p-4 rounded-lg ${
                      totalWeeks <= 36
                        ? 'bg-red-50 border-red-300'
                        : totalWeeks <= 38
                        ? 'bg-yellow-50 border-yellow-300'
                        : 'bg-green-50 border-green-300'
                    } border-2`}
                  >
                    <p
                      className={`font-bold ${
                        totalWeeks <= 36
                          ? 'text-red-900'
                          : totalWeeks <= 38
                          ? 'text-yellow-900'
                          : 'text-green-900'
                      }`}
                      style={{ fontSize: `${fontSize + 2}px` }}
                    >
                      Toplam Eğitim Haftası: {displayTotalWeeks} hafta
                    </p>
                    <p
                      className={`mt-2 ${
                        totalWeeks <= 36
                          ? 'text-red-700'
                          : totalWeeks <= 38
                          ? 'text-yellow-700'
                          : 'text-green-700'
                      }`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {totalWeeks <= 36
                        ? '✓ MEB minimum 36 hafta şartına uyuyor. Hafta birleştirme yapılamaz.'
                        : totalWeeks <= 38
                        ? '⚠️ Sadece bayram haftaları birleştirilebilir.'
                        : '✓ Hafta birleştirme yapılabilir.'}
                    </p>
                  </div>

                  {/* Ramazan Bayramı Uyarısı */}
                  {ramazanWeekNumber &&
                    canMerge &&
                    !mergedWeeks.some((m) => m.week === ramazanWeekNumber) && (
                      <div className="mb-4 p-4 rounded-lg border-2 border-purple-500 bg-purple-50">
                        <div className="flex items-start gap-3">
                          <AlertTriangle
                            className="text-purple-600 mt-1"
                            size={24}
                          />
                          <div>
                            <p
                              className="font-bold text-purple-900 mb-2"
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              Ramazan Bayramı Uyarısı
                            </p>
                            <p
                              className="text-purple-800 mb-3"
                              style={{ fontSize: `${fontSize}px` }}
                            >
                              Ramazan Bayramı {ramazanWeekNumber}. haftaya denk
                              geliyor. Bu haftada sadece{' '}
                              {
                                weeks.find(
                                  (w) => w.number === ramazanWeekNumber
                                )?.bayram?.workDays
                              }{' '}
                              iş günü okul var.
                            </p>
                            {(!onlyBayramWeeks ||
                              bayramWeeks.includes(ramazanWeekNumber)) && (
                              <div className="flex gap-2">
                                {ramazanWeekNumber > 1 && (
                                  <button
                                    onClick={() =>
                                      mergeWithPrevious(ramazanWeekNumber)
                                    }
                                    className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2"
                                    style={{ fontSize: `${fontSize}px` }}
                                  >
                                    <ChevronUp size={18} />
                                    Önceki hafta ile birleştir
                                  </button>
                                )}
                                <button
                                  onClick={() =>
                                    mergeWithNext(ramazanWeekNumber)
                                  }
                                  className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2"
                                  style={{ fontSize: `${fontSize}px` }}
                                >
                                  <ChevronDown size={18} />
                                  Sonraki hafta ile birleştir
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Kurban Bayramı Uyarısı */}
                  {kurbanWeekNumber &&
                    canMerge &&
                    !mergedWeeks.some((m) => m.week === kurbanWeekNumber) && (
                      <div className="mb-4 p-4 rounded-lg border-2 border-orange-500 bg-orange-50">
                        <div className="flex items-start gap-3">
                          <AlertTriangle
                            className="text-orange-600 mt-1"
                            size={24}
                          />
                          <div>
                            <p
                              className="font-bold text-orange-900 mb-2"
                              style={{ fontSize: `${fontSize + 2}px` }}
                            >
                              Kurban Bayramı Uyarısı
                            </p>
                            <p
                              className="text-orange-800 mb-3"
                              style={{ fontSize: `${fontSize}px` }}
                            >
                              Kurban Bayramı {kurbanWeekNumber}. haftaya denk
                              geliyor. Bu haftada sadece{' '}
                              {
                                weeks.find((w) => w.number === kurbanWeekNumber)
                                  ?.bayram?.workDays
                              }{' '}
                              iş günü okul var.
                            </p>
                            {(!onlyBayramWeeks ||
                              bayramWeeks.includes(kurbanWeekNumber)) && (
                              <div className="flex gap-2">
                                {kurbanWeekNumber > 1 && (
                                  <button
                                    onClick={() =>
                                      mergeWithPrevious(kurbanWeekNumber)
                                    }
                                    className="px-4 py-2 rounded bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-2"
                                    style={{ fontSize: `${fontSize}px` }}
                                  >
                                    <ChevronUp size={18} />
                                    Önceki hafta ile birleştir
                                  </button>
                                )}
                                <button
                                  onClick={() =>
                                    mergeWithNext(kurbanWeekNumber)
                                  }
                                  className="px-4 py-2 rounded bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-2"
                                  style={{ fontSize: `${fontSize}px` }}
                                >
                                  <ChevronDown size={18} />
                                  Sonraki hafta ile birleştir
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Hafta Listesi */}
                  <div className="space-y-3">
                    {displayWeeks.map((week, index) => (
                      <div key={index}>
                        {week.type === 'holiday' ? (
                          <div
                            className={`p-4 rounded-lg ${
                              theme === 'light'
                                ? 'bg-yellow-100 border-yellow-300'
                                : 'bg-yellow-900 border-yellow-700'
                            } border-2`}
                          >
                            <span
                              className={`font-bold ${
                                theme === 'light'
                                  ? 'text-yellow-900'
                                  : 'text-yellow-100'
                              }`}
                              style={{ fontSize: `${fontSize + 1}px` }}
                            >
                              {week.name}
                            </span>
                            {week.note && (
                              <span
                                className={`ml-3 ${
                                  theme === 'light'
                                    ? 'text-yellow-700'
                                    : 'text-yellow-200'
                                }`}
                                style={{ fontSize: `${fontSize - 1}px` }}
                              >
                                ({week.note})
                              </span>
                            )}
                          </div>
                        ) : week.type === 'partial' ? (
                          <div
                            className={`p-4 rounded-lg border-2 ${
                              theme === 'light'
                                ? 'bg-orange-50 border-orange-300'
                                : 'bg-orange-900 border-orange-700'
                            } flex justify-between items-center ${
                              week.merged ? 'border-green-500' : ''
                            }`}
                          >
                            <div>
                              <span
                                className={`font-semibold ${t.text}`}
                                style={{ fontSize: `${fontSize}px` }}
                              >
                                {week.display}
                              </span>
                              {week.bayram && (
                                <span
                                  className={`ml-3 ${
                                    theme === 'light'
                                      ? 'text-orange-700'
                                      : 'text-orange-200'
                                  } font-bold`}
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  ⚠️ {week.bayram.name} - {week.bayram.workDays}{' '}
                                  iş günü okul var
                                </span>
                              )}
                              {week.merged && (
                                <span
                                  className="ml-3 text-green-600 font-bold"
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  ✓ Birleştirildi
                                </span>
                              )}
                            </div>
                            <div className="flex gap-2">
                              {week.merged && (
                                <button
                                  onClick={clearAllMerges}
                                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  Birleştirmeyi Çöz
                                </button>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`p-4 rounded-lg border ${t.border} ${
                              t.card
                            } flex justify-between items-center ${
                              week.merged ? 'border-2 border-green-500' : ''
                            }`}
                          >
                            <span
                              className={`${t.text} ${
                                week.merged ? 'font-bold' : ''
                              }`}
                              style={{ fontSize: `${fontSize}px` }}
                            >
                              {week.display}
                              {week.merged && (
                                <span
                                  className="ml-3 text-green-600 font-bold"
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  ✓ Birleştirildi
                                </span>
                              )}
                            </span>
                            <div className="flex gap-2">
                              {week.merged && (
                                <button
                                  onClick={clearAllMerges}
                                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
                                  style={{ fontSize: `${fontSize - 1}px` }}
                                >
                                  Birleştirmeyi Çöz
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Özet Bilgi */}
                  <div
                    className={`mt-6 p-4 rounded-lg ${
                      theme === 'light' ? 'bg-blue-50' : 'bg-blue-900'
                    }`}
                  >
                    <p
                      className={`font-bold ${
                        theme === 'light' ? 'text-blue-900' : 'text-blue-100'
                      }`}
                      style={{ fontSize: `${fontSize + 1}px` }}
                    >
                      Toplam: {displayTotalWeeks} eğitim haftası (MEB Minimum:
                      36 hafta)
                    </p>
                    {mergedWeeks.length > 0 && (
                      <p
                        className={`mt-2 ${
                          theme === 'light' ? 'text-blue-700' : 'text-blue-200'
                        }`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {mergedWeeks.length} birleştirme uygulandı
                      </p>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </>
  );
};

export default SchoolInfo;
