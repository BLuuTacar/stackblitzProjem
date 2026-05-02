import React from 'react';

const WeeklySchedulePage = ({
  workCalendar,
  mergedWeeks,
  calculateWeeklyPlan,
  mergeWithPrevious,
  mergeWithNext,
  unmergeWeeks,
  clearAllMerges,
  formatDateForDisplay,
  theme,
  fontSize,
  t,
  ChevronUp,
  ChevronDown,
  AlertTriangle,
}) => {
  // Önce birleştirme olmadan hesapla
  const originalPlan = calculateWeeklyPlan(workCalendar, []);
  const originalTotalWeeks = originalPlan.totalWeeks;
  const originalRamazanWeekNumber = originalPlan.ramazanWeekNumber; // ✅ ORİJİNAL
  const originalKurbanWeekNumber = originalPlan.kurbanWeekNumber; // ✅ ORİJİNAL

  // ✅ Orijinal bayram haftalarının TARİHLERİNİ al
  const originalRamazanWeek = originalPlan.weeks.find(
    (w) => w.number === originalRamazanWeekNumber
  );
  const originalKurbanWeek = originalPlan.weeks.find(
    (w) => w.number === originalKurbanWeekNumber
  );
  const originalRamazanWeekStartDate = originalRamazanWeek?.start.getTime();
  const originalKurbanWeekStartDate = originalKurbanWeek?.start.getTime();

  // Sonra birleştirmelerle hesapla
  const {
    weeks,
    bayramWeeks,
    totalWeeks,
    ramazanWeekNumber,
    kurbanWeekNumber,
  } = calculateWeeklyPlan(workCalendar, mergedWeeks);

  const displayWeeks = weeks;
  const displayTotalWeeks = totalWeeks;

  // ORİJİNAL hafta sayısına göre karar ver
  const canMerge = originalTotalWeeks > 36;
  const onlyBayramWeeks =
    originalTotalWeeks === 37 || originalTotalWeeks === 38;

  return (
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
            {originalTotalWeeks <= 36
              ? '✓ MEB minimum 36 hafta şartına uyuyor. Hafta birleştirme yapılamaz.'
              : originalTotalWeeks <= 38
              ? '⚠️ Sadece bayram haftaları birleştirilebilir.'
              : '✓ Hafta birleştirme yapılabilir.'}
          </p>
        </div>

        {/* Bayram Uyarıları */}
        {originalRamazanWeekNumber &&
          canMerge &&
          !mergedWeeks.some(
            (m) => m.weekStartDate === originalRamazanWeekStartDate
          ) && (
            <div className="mb-4 p-4 rounded-lg border-2 border-purple-500 bg-purple-50">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-purple-600 mt-1" size={24} />
                <div>
                  <p
                    className="font-bold text-purple-900 mb-2"
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    Ramazan Bayramı Uyarısı
                  </p>
                  <p
                    className="text-purple-800"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    Ramazan Bayramı {ramazanWeekNumber}. haftaya denk geliyor.
                    Bu haftada sadece{' '}
                    {
                      weeks.find((w) => w.bayram?.name === 'Ramazan Bayramı')
                        ?.bayram?.workDays
                    }{' '}
                    iş günü okul var.
                  </p>
                </div>
              </div>
            </div>
          )}

        {originalKurbanWeekNumber &&
          canMerge &&
          !mergedWeeks.some(
            (m) => m.weekStartDate === originalKurbanWeekStartDate
          ) && (
            <div className="mb-4 p-4 rounded-lg border-2 border-orange-500 bg-orange-50">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-orange-600 mt-1" size={24} />
                <div>
                  <p
                    className="font-bold text-orange-900 mb-2"
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    Kurban Bayramı Uyarısı
                  </p>
                  <p
                    className="text-orange-800"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    Kurban Bayramı {kurbanWeekNumber}. haftaya denk geliyor. Bu
                    haftada sadece{' '}
                    {
                      weeks.find((w) => w.bayram?.name === 'Kurban Bayramı')
                        ?.bayram?.workDays
                    }{' '}
                    iş günü okul var.
                  </p>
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
                      theme === 'light' ? 'text-yellow-900' : 'text-yellow-100'
                    }`}
                    style={{ fontSize: `${fontSize + 1}px` }}
                  >
                    {week.name}
                    {week.start && week.end && (
                      <span className="ml-3 font-normal">
                        ({formatDateForDisplay(week.start)} -{' '}
                        {formatDateForDisplay(week.end)})
                      </span>
                    )}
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
              ) : week.type === 'partial' || week.bayram ? (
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
                        ⚠️ {week.bayram.name} - {week.bayram.workDays} iş günü
                        okul var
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
                        onClick={() => {
                          // ✅ Tarih bazlı unmerge - hafta numarası yerine tarih kullan
                          unmergeWeeks(week.start.getTime());
                        }}
                        className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        Birleştirmeyi Çöz
                      </button>
                    )}
                    {!week.merged &&
                      originalTotalWeeks > 36 &&
                      bayramWeeks.includes(week.number) && (
                        <div className="flex gap-2">
                          {week.number > 1 &&
                            index > 0 &&
                            displayWeeks[index - 1].type !== 'holiday' && (
                              <button
                                onClick={() => mergeWithPrevious(week.number)}
                                className={`px-3 py-1 rounded ${t.buttonSecondary} flex items-center gap-1`}
                                style={{
                                  fontSize: `${fontSize - 1}px`,
                                }}
                              >
                                <ChevronUp size={16} />
                                Önceki
                              </button>
                            )}
                          {index < displayWeeks.length - 1 &&
                            displayWeeks[index + 1].type !== 'holiday' && (
                              <button
                                onClick={() => mergeWithNext(week.number)}
                                className={`px-3 py-1 rounded ${t.buttonSecondary} flex items-center gap-1`}
                                style={{
                                  fontSize: `${fontSize - 1}px`,
                                }}
                              >
                                <ChevronDown size={16} />
                                Sonraki
                              </button>
                            )}
                        </div>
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
                    className={`${t.text} ${week.merged ? 'font-bold' : ''}`}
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
                        onClick={() => {
                          // ✅ Tarih bazlı unmerge - hafta numarası yerine tarih kullan
                          unmergeWeeks(week.start.getTime());
                        }}
                        className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        Birleştirmeyi Çöz
                      </button>
                    )}
                    {!week.merged &&
                      originalTotalWeeks > 36 &&
                      bayramWeeks.includes(week.number) && (
                        <div className="flex gap-2">
                          {week.number > 1 &&
                            index > 0 &&
                            displayWeeks[index - 1].type !== 'holiday' && (
                              <button
                                onClick={() => mergeWithPrevious(week.number)}
                                className={`px-3 py-1 rounded ${t.buttonSecondary} flex items-center gap-1`}
                                style={{
                                  fontSize: `${fontSize - 1}px`,
                                }}
                              >
                                <ChevronUp size={16} />
                                Önceki
                              </button>
                            )}
                          {index < displayWeeks.length - 1 &&
                            displayWeeks[index + 1].type !== 'holiday' && (
                              <button
                                onClick={() => mergeWithNext(week.number)}
                                className={`px-3 py-1 rounded ${t.buttonSecondary} flex items-center gap-1`}
                                style={{
                                  fontSize: `${fontSize - 1}px`,
                                }}
                              >
                                <ChevronDown size={16} />
                                Sonraki
                              </button>
                            )}
                        </div>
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
            Toplam: {displayTotalWeeks} eğitim haftası (MEB Minimum: 36 hafta)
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
      </div>
    </div>
  );
};

export default WeeklySchedulePage;
