import React from 'react';

const MeslekEgitimiNotuForm = ({
  company,
  students = [],
  donem,
  schoolInfo,
  dallar = [],
  theme = 'light',
}) => {
  const b = '#000';
  const bg = theme === 'dark' ? '#1f2937' : '#fff';
  const col = theme === 'dark' ? '#fff' : '#000';

  const TOTAL_ROWS = 15;
  const rows = [
    ...students.slice(0, TOTAL_ROWS),
    ...Array(Math.max(0, TOTAL_ROWS - students.length)).fill(null),
  ];

  const getDalAdi = (dalId) => {
    const dal = dallar.find((d) => d.id === dalId);
    return dal ? dal.ad : '';
  };

  const td = (extra = {}) => ({
    border: `1px solid ${b}`,
    padding: '0px 3px',
    color: col,
    fontSize: '7.5px',
    fontFamily: 'Arial, sans-serif',
    verticalAlign: 'middle',
    ...extra,
  });

  const th = (extra = {}) =>
    td({
      fontWeight: 'bold',
      textAlign: 'center',
      backgroundColor: theme === 'dark' ? '#374151' : '#e8e8e8',
      ...extra,
    });

  const INFO_ROW_H = '22px';

  // Sütun genişlikleri — tek yerden yönetilir, hem önizleme hem yazdırma aynı değeri kullanır
  const COL_WIDTHS = {
    no: '18px',
    adi: '132px',
    dal: '80px',
    temrin: '40px',
    isHizmet: '40px',
    proje: '40px',
    deney: '40px',
    telafi: '40px',
    beceri: '40px',
    rakam: '60px',
    yazi: '60px',
  };

  return (
    <>
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 0.5cm; }
        }
      `}</style>

      <div
        style={{
          fontFamily: 'Arial, sans-serif',
          background: bg,
          color: col,
          padding: 0,
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: `2px solid ${b}`,
            tableLayout: 'fixed',
          }}
        >
          {/* ── COLGROUP: genişlikleri tabloya kilitler ── */}
          <colgroup>
            <col style={{ width: COL_WIDTHS.no }} />
            <col style={{ width: COL_WIDTHS.adi }} />
            <col style={{ width: COL_WIDTHS.dal }} />
            <col style={{ width: COL_WIDTHS.temrin }} />
            <col style={{ width: COL_WIDTHS.isHizmet }} />
            <col style={{ width: COL_WIDTHS.proje }} />
            <col style={{ width: COL_WIDTHS.deney }} />
            <col style={{ width: COL_WIDTHS.telafi }} />
            <col style={{ width: COL_WIDTHS.beceri }} />
            <col style={{ width: COL_WIDTHS.rakam }} />
            <col style={{ width: COL_WIDTHS.yazi }} />
          </colgroup>

          <tbody>
            {/* ── BAŞLIK ── */}
            <tr style={{ height: '30px' }}>
              <td
                colSpan={11}
                style={td({
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: '10px',
                  border: `2px solid ${b}`,
                })}
              >
                İŞLETMELERDE MESLEK EĞİTİMİ GÖREN ÖĞRENCİLERE AİT DÖNEM NOT FİŞİ
              </td>
            </tr>

            {/* ── BİLGİ SATIRI 1 ── */}
            <tr style={{ height: INFO_ROW_H }}>
              <td colSpan={4} style={td()}>
                Okul/Kurumun Adı : {schoolInfo?.okulAdi || ''}
              </td>
              <td colSpan={3} style={td()}>
                Dönemi : {donem === '1' ? '1. Dönem' : '2. Dönem'}
              </td>
              <td colSpan={4} style={td()}>
                Dersin Adı : İşletmede Beceri Eğitimi
              </td>
            </tr>

            {/* ── BİLGİ SATIRI 2 ── */}
            <tr style={{ height: INFO_ROW_H }}>
              <td colSpan={4} style={td()}>
                Öğretim Yılı : {schoolInfo?.egitimYili || ''}
              </td>
              <td colSpan={3} style={td()}>
                Tel : {company?.tel || ''}
              </td>
              <td colSpan={4} style={td()}>
                E-Posta : {company?.eposta || ''}
              </td>
            </tr>

            {/* ── BİLGİ SATIRI 3 ── */}
            <tr style={{ height: INFO_ROW_H }}>
              <td colSpan={4} style={td({ fontWeight: 'bold' })}>
                İşletmenin Adı : {company?.ad || ''}
              </td>
              <td colSpan={7} style={td()}></td>
            </tr>

            {/* ── GRUP BAŞLIKLARI ── */}
            <tr>
              <td colSpan={3} style={th()}>
                Öğrencinin
              </td>
              <td colSpan={4} style={th()}>
                İşletmelerde Verilen Puanlar
              </td>
              <td colSpan={2} style={th()}>
                Okulda Verilen Puanlar
              </td>
              <td colSpan={2} style={th()}>
                Dönem Başarısı
              </td>
            </tr>

            {/* ── ALT SÜTUN BAŞLIKLARI ── */}
            <tr>
              <td style={th()}>No</td>
              <td style={th()}>Adı Soyadı</td>
              <td style={th()}>Alan / Dal</td>
              <td style={th()}>Temrin</td>
              <td style={th()}>İş-Hizmet</td>
              <td style={th()}>Proje</td>
              <td style={th()}>Deney</td>
              <td style={th()}>Telafi Eğitim Puanı (*)</td>
              <td style={th()}>Beceri Yarışması Puanı (*)</td>
              <td style={th()}>Dönem Puanları Ortalaması Rakam ile</td>
              <td style={th()}>Dönem Puanları Ortalaması Yazı ile</td>
            </tr>

            {/* ── 15 ÖĞRENCİ SATIRI ── */}
            {rows.map((student, index) => (
              <tr
                key={student ? student.id : `empty-${index}`}
                style={{ height: '30px' }}
              >
                <td style={td({ textAlign: 'center' })}>{index + 1}</td>
                <td style={td()}>
                  {student ? `${student.ad} ${student.soyad}` : ''}
                </td>
                <td style={td()}>{student ? getDalAdi(student.dalId) : ''}</td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
                <td style={td()}></td>
              </tr>
            ))}

            {/* ── İMZA ÜST BAŞLIKLARI ── */}
            <tr>
              <td colSpan={3} style={th({ padding: '3px' })}>
                Usta Öğretici / Eğitici Personel
              </td>
              <td colSpan={3} style={th({ padding: '3px' })}>
                İşletme Yetkilisi
              </td>
              <td colSpan={5} style={th({ padding: '3px' })}>
                Okul/Kurum
              </td>
            </tr>

            {/* ── İMZA ALT SATIRI ── */}
            <tr style={{ height: '120px' }}>
              <td
                colSpan={3}
                style={td({
                  textAlign: 'center',
                  verticalAlign: 'bottom',
                  padding: '3px',
                })}
              >
                İmza
              </td>
              <td
                colSpan={3}
                style={td({
                  textAlign: 'center',
                  verticalAlign: 'bottom',
                  padding: '3px',
                })}
              >
                İmza
              </td>
              <td
                colSpan={3}
                style={td({
                  textAlign: 'center',
                  verticalAlign: 'bottom',
                  padding: '3px',
                })}
              >
                <div style={{ fontSize: '7.5px', marginBottom: '1px' }}>
                  {schoolInfo?.koordinatorMudurYardimcisi || ''}
                </div>
                <div style={{ fontSize: '7px' }}>Koor. Müdür Yardımcısı</div>
              </td>
              <td
                colSpan={2}
                style={td({
                  textAlign: 'center',
                  verticalAlign: 'bottom',
                  padding: '3px',
                })}
              >
                <div style={{ fontSize: '7.5px', marginBottom: '1px' }}>
                  {schoolInfo?.mudur || ''}
                </div>
                <div style={{ fontSize: '7px' }}>Okul Müdürü</div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* ── AÇIKLAMALAR ── */}
        <div
          style={{
            fontSize: '6.5px',
            color: col,
            fontFamily: 'Arial, sans-serif',
            marginTop: '3px',
            lineHeight: '1.5',
          }}
        >
          <strong>AÇIKLAMALAR:</strong> 1) Bu çizelge; Mesleki ve Teknik Eğitim
          Yönetmeliğinin 82'inci maddesine göre, işletme yetkilisi tarafından
          doldurulacak ve dönem sona ermeden beş (5) gün önceden kapalı zarf
          içinde okul/kurum müdürlüğüne teslim edilecektir.
          <br />
          2) (*) işareti bölümler okul/kurum müdürlüğümüzce doldurulacak ve puan
          ortalaması alınarak dönem notu belirlenecektir.
        </div>
      </div>
    </>
  );
};

export default MeslekEgitimiNotuForm;
