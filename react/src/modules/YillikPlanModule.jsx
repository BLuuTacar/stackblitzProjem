import React, { useState, useMemo } from 'react';
import mtalData from '../data/mtal_data.json';
import memData from '../data/mem_data.json';

const YillikPlanModule = ({ theme, fontSize }) => {
  const [okulTipi, setOkulTipi] = useState('');
  const [secilenAlan, setSecilenAlan] = useState('');
  const [secilenDal, setSecilenDal] = useState('');
  const [secilenSinif, setSecilenSinif] = useState('');

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-500',
          border: 'border-gray-200',
          input: 'bg-white border-gray-300 text-gray-900',
          hover: 'hover:bg-gray-50',
          tableHead: 'bg-gray-100',
          rowEven: 'bg-white',
          rowOdd: 'bg-gray-50',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          hover: 'hover:bg-gray-700',
          tableHead: 'bg-gray-700',
          rowEven: 'bg-gray-800',
          rowOdd: 'bg-gray-750',
        };

  const veri =
    okulTipi === 'mtal' ? mtalData : okulTipi === 'mem' ? memData : null;

  // Tüm alan adları (alfabetik)
  const alanlar = useMemo(() => {
    if (!veri) return [];
    const isimler = [...new Set(veri.alanlar.map((a) => a.alan))];
    return isimler.sort((a, b) => a.localeCompare(b, 'tr'));
  }, [veri]);

  // Seçili alana ait TÜM kayıtlar (tüm yıllar birleşik)
  const tumAlanRows = useMemo(() => {
    if (!veri || !secilenAlan) return [];
    const eslesen = veri.alanlar.filter((a) => a.alan === secilenAlan);
    return eslesen.flatMap((a) => a.rows);
  }, [veri, secilenAlan]);

  // Dal listesi
  const daller = useMemo(() => {
    if (!tumAlanRows.length) return [];
    const dalSet = new Set(tumAlanRows.map((r) => r.dal));
    dalSet.delete('Alan Ortak Dersleri');
    return Array.from(dalSet).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [tumAlanRows]);

  // Seçili dala göre sınıflar
  // Sınıf: o dal veya alan ortak derslerin kayit_siniflari içinde geçen değerler
  const siniflar = useMemo(() => {
    if (!tumAlanRows.length || !secilenDal) return [];
    const sinifSet = new Set();
    tumAlanRows.forEach((r) => {
      const dalEslesti =
        r.dal === secilenDal || r.dal === 'Alan Ortak Dersleri';
      if (dalEslesti && !r.secmeli) {
        String(r.sinif)
          .split('-')
          .forEach((s) => sinifSet.add(s.trim()));
      }
      // MTAL: seçmeli derslerin sinif değerlerini de ekle (12. sınıf görünsün)
      if (okulTipi === 'mtal' && r.secmeli) {
        String(r.sinif)
          .split('-')
          .forEach((s) => sinifSet.add(s.trim()));
      }
    });
    return Array.from(sinifSet).sort((a, b) => Number(a) - Number(b));
  }, [tumAlanRows, secilenDal, okulTipi]);

  // Seçili sınıfa göre dersler
  // Her ders için: kayit_siniflari içinde seçili sınıf var mı?
  // Birden fazla yıl varsa en güncel yılı al
  const dersler = useMemo(() => {
    if (!tumAlanRows.length || !secilenDal || !secilenSinif) return [];

    // Önce bu sınıf ve dala uygun satırları filtrele
    const uygunRows = tumAlanRows.filter((r) => {
      const sinifler = String(r.sinif)
        .split('-')
        .map((s) => s.trim());
      const sinifEslesti = sinifler.includes(secilenSinif);
      const dalEslesti =
        r.dal === secilenDal || r.dal === 'Alan Ortak Dersleri';
      return sinifEslesti && dalEslesti && !r.secmeli;
    });

    // Ders adı bazında en güncel yılı seç
    const dersMap = new Map();
    uygunRows.forEach((r) => {
      const mevcut = dersMap.get(r.ders);
      if (!mevcut || r.yil > mevcut.yil) {
        dersMap.set(r.ders, r);
      }
    });

    return Array.from(dersMap.values()).sort((a, b) => {
      // Önce alan ortak, sonra dal dersleri
      if (a.dal === 'Alan Ortak Dersleri' && b.dal !== 'Alan Ortak Dersleri')
        return -1;
      if (a.dal !== 'Alan Ortak Dersleri' && b.dal === 'Alan Ortak Dersleri')
        return 1;
      return a.ders.localeCompare(b.ders, 'tr');
    });
  }, [tumAlanRows, secilenDal, secilenSinif]);

  // Seçmeli dersler — bu sınıfa uygun olanlar
  const secmeliDersler = useMemo(() => {
    if (!tumAlanRows.length || !secilenDal || !secilenSinif) return [];

    const uygunRows = tumAlanRows.filter((r) => {
      const sinifler = String(r.sinif)
        .split('-')
        .map((s) => s.trim());
      // MTAL 12. sınıf: sinif='11-12' olan seçmeli dersler de gösterilmeli
      const sinifEslesti =
        sinifler.includes(secilenSinif) ||
        (okulTipi === 'mtal' &&
          secilenSinif === '12' &&
          sinifler.includes('11'));
      return sinifEslesti && r.secmeli;
    });

    const dersMap = new Map();
    uygunRows.forEach((r) => {
      const mevcut = dersMap.get(r.ders);
      if (!mevcut || r.yil > mevcut.yil) {
        dersMap.set(r.ders, r);
      }
    });

    return Array.from(dersMap.values()).sort((a, b) =>
      a.ders.localeCompare(b.ders, 'tr')
    );
  }, [tumAlanRows, secilenDal, secilenSinif]);

  // Kullanılan ÇÖP yılı (bilgi amaçlı)
  const kullanilanYil = useMemo(() => {
    if (!dersler.length) return null;
    const yillar = [...new Set(dersler.map((r) => r.yil))];
    return yillar.length === 1 ? yillar[0] : yillar.sort().reverse().join(', ');
  }, [dersler]);

  const getDersTipi = (row) => {
    if (row.secmeli)
      return { label: 'Seçmeli', bg: 'bg-purple-100 text-purple-800' };
    if (row.dal === 'Alan Ortak Dersleri')
      return { label: 'Alan Ortak', bg: 'bg-blue-100 text-blue-800' };
    return { label: 'Dal Dersi', bg: 'bg-green-100 text-green-800' };
  };

  const reset = (seviye) => {
    if (seviye <= 1) {
      setOkulTipi('');
      setSecilenAlan('');
      setSecilenDal('');
      setSecilenSinif('');
    }
    if (seviye <= 2) {
      setSecilenAlan('');
      setSecilenDal('');
      setSecilenSinif('');
    }
    if (seviye <= 3) {
      setSecilenDal('');
      setSecilenSinif('');
    }
    if (seviye <= 4) {
      setSecilenSinif('');
    }
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      <h1
        className={`font-bold ${t.text} mb-6 text-center`}
        style={{ fontSize: `${fontSize + 10}px` }}
      >
        📚 Yıllık Plan — Ders Listesi
      </h1>

      {/* ADIM 1: OKUL TİPİ */}
      <div className={`${t.card} rounded-lg border ${t.border} p-5 mb-4`}>
        <p
          className={`font-semibold ${t.text} mb-3`}
          style={{ fontSize: `${fontSize}px` }}
        >
          1. Okul Türü
        </p>
        <div className="flex gap-3">
          {[
            {
              id: 'mtal',
              label: 'Mesleki ve Teknik Anadolu Lisesi',
              count: mtalData.alanlar.length,
            },
            {
              id: 'mem',
              label: 'Mesleki Eğitim Merkezi',
              count: memData.alanlar.length,
            },
          ].map((tip) => (
            <button
              key={tip.id}
              onClick={() => {
                reset(1);
                setOkulTipi(tip.id);
              }}
              className={`flex-1 px-4 py-3 rounded-lg border-2 text-left transition-all ${
                okulTipi === tip.id
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : `${t.border} ${t.card} ${t.text} ${t.hover}`
              }`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <div className="font-semibold">{tip.label}</div>
              <div
                className={
                  okulTipi === tip.id ? 'text-blue-600' : t.textSecondary
                }
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                {tip.count} alan
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ADIM 2: ALAN */}
      {okulTipi && (
        <div className={`${t.card} rounded-lg border ${t.border} p-5 mb-4`}>
          <p
            className={`font-semibold ${t.text} mb-3`}
            style={{ fontSize: `${fontSize}px` }}
          >
            2. Alan
          </p>
          <select
            value={secilenAlan}
            onChange={(e) => {
              reset(2);
              setSecilenAlan(e.target.value);
            }}
            className={`w-full px-3 py-2 rounded border ${t.input}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            <option value="">— Alan seçin —</option>
            {alanlar.map((alan) => (
              <option key={alan} value={alan}>
                {alan}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* ADIM 3: DAL */}
      {secilenAlan && daller.length > 0 && (
        <div className={`${t.card} rounded-lg border ${t.border} p-5 mb-4`}>
          <p
            className={`font-semibold ${t.text} mb-3`}
            style={{ fontSize: `${fontSize}px` }}
          >
            3. Dal
          </p>
          <div className="flex flex-col gap-2">
            {daller.map((dal) => (
              <button
                key={dal}
                onClick={() => {
                  reset(3);
                  setSecilenDal(dal);
                }}
                className={`px-4 py-2 rounded-lg border text-left transition-all ${
                  secilenDal === dal
                    ? 'border-blue-500 bg-blue-50 text-blue-800 font-semibold'
                    : `${t.border} ${t.card} ${t.text} ${t.hover}`
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {dal}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ADIM 4: SINIF */}
      {secilenDal && siniflar.length > 0 && (
        <div className={`${t.card} rounded-lg border ${t.border} p-5 mb-4`}>
          <p
            className={`font-semibold ${t.text} mb-3`}
            style={{ fontSize: `${fontSize}px` }}
          >
            4. Sınıf
          </p>
          <div className="flex gap-2 flex-wrap">
            {siniflar.map((sinif) => (
              <button
                key={sinif}
                onClick={() => setSecilenSinif(sinif)}
                className={`px-6 py-2 rounded-lg border-2 font-semibold transition-all ${
                  secilenSinif === sinif
                    ? 'border-blue-500 bg-blue-500 text-white'
                    : `${t.border} ${t.card} ${t.text} ${t.hover}`
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {sinif}. Sınıf
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ADIM 5: DERS LİSTESİ */}
      {secilenSinif && (
        <div
          className={`${t.card} rounded-lg border ${t.border} overflow-hidden`}
        >
          {/* Başlık */}
          <div
            className={`p-4 border-b ${t.border} flex items-center justify-between`}
          >
            <div>
              <p
                className={`font-semibold ${t.text}`}
                style={{ fontSize: `${fontSize + 1}px` }}
              >
                {secilenAlan} — {secilenDal} — {secilenSinif}. Sınıf
              </p>
              <p
                className={t.textSecondary}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                {dersler.length} ders
                {kullanilanYil && ` · ÇÖP ${kullanilanYil}`}
              </p>
            </div>
          </div>

          {/* Dersler tablosu */}
          {dersler.length === 0 ? (
            <div className="p-8 text-center">
              <p
                className={t.textSecondary}
                style={{ fontSize: `${fontSize}px` }}
              >
                Bu sınıf için ders bulunamadı.
              </p>
            </div>
          ) : (
            <table className="w-full" style={{ fontSize: `${fontSize - 1}px` }}>
              <thead>
                <tr className={t.tableHead}>
                  <th
                    className={`px-4 py-3 text-center font-semibold ${t.text}`}
                    style={{ width: '40px' }}
                  >
                    #
                  </th>
                  <th className={`px-4 py-3 text-left font-semibold ${t.text}`}>
                    Ders Adı
                  </th>
                  <th
                    className={`px-4 py-3 text-center font-semibold ${t.text}`}
                    style={{ width: '110px' }}
                  >
                    Türü
                  </th>
                  <th
                    className={`px-4 py-3 text-center font-semibold ${t.text}`}
                    style={{ width: '80px' }}
                  >
                    Saat/Hf
                  </th>
                </tr>
              </thead>
              <tbody>
                {dersler.map((row, index) => {
                  const tip = getDersTipi(row);
                  return (
                    <tr
                      key={index}
                      className={`border-t ${t.border} ${
                        index % 2 === 0 ? t.rowEven : t.rowOdd
                      }`}
                    >
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                      >
                        {index + 1}
                      </td>
                      <td className={`px-4 py-3 ${t.text}`}>{row.ders}</td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${tip.bg}`}
                        >
                          {tip.label}
                        </span>
                      </td>
                      <td
                        className={`px-4 py-3 text-center font-semibold ${t.text}`}
                      >
                        {row.saat}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Seçmeli dersler */}
          {secmeliDersler.length > 0 && (
            <>
              <div
                className={`px-4 py-3 border-t ${t.border} ${
                  theme === 'light' ? 'bg-purple-50' : 'bg-purple-900/20'
                }`}
              >
                <p
                  className="font-semibold text-purple-700"
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  Seçmeli Dersler — {secmeliDersler.length} ders
                </p>
              </div>
              <table
                className="w-full"
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                <tbody>
                  {secmeliDersler.map((row, index) => (
                    <tr
                      key={index}
                      className={`border-t ${t.border} ${
                        index % 2 === 0
                          ? theme === 'light'
                            ? 'bg-purple-50/40'
                            : 'bg-purple-900/10'
                          : t.rowEven
                      }`}
                    >
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ width: '40px' }}
                      >
                        {index + 1}
                      </td>
                      <td className={`px-4 py-3 ${t.text}`}>{row.ders}</td>
                      <td
                        className="px-4 py-3 text-center"
                        style={{ width: '110px' }}
                      >
                        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                          Seçmeli
                        </span>
                      </td>
                      <td
                        className={`px-4 py-3 text-center font-semibold ${t.text}`}
                        style={{ width: '80px' }}
                      >
                        {row.saat}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default YillikPlanModule;
