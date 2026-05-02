import React from 'react';

// ============================================
// AYLIK DEĞERLENDİRME FORM 1 - TEK TABLO
// ============================================
export const MonthlyEvaluationForm1 = ({
  company,
  students = [],
  selectedMonth,
  schoolInfo,
  theme,
  userFullName,
  coordinatorName,
  companyDays,
  formAnswers, // ⭐ YENİ: Cevaplar
  useDefaults = false, // ⭐ YENİ: Hazır cevap kullan mı?
}) => {
  // ⭐ ÖNİZLEME: Temaya uygun (ekranda)
  // ⭐ YAZDIRMA: Her zaman siyah-beyaz (print'te)
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#fff';

  // ⭐ AylikFormDoldurModal ile AYNI varsayılan cevaplar
  const defaultAnswers = {
    a1: 'Usta öğretici / eğitici personelin Gelişim Tablosu var. Uyguluyor. Öğrencilere rotasyona göre eğitim yaptırılıyor.',
    a2: 'Eğitici personelin sorumlu olduğu öğrenci grubu sayısı Mesleki ve Teknik Eğitim Yönetmeliğinin 192. Maddesine uygun.',
    a3: '',
    a4: 'Eğitici personelin geliştirme ve uyum kursuna ihtiyacı yok.',
    a5: 'Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor.',
    a6: 'Öğrencilere 3308 Sayılı Kanunun 25. Maddesine göre aylık ücret ödeniyor.',
    a7: 'Meslek Eğitimi, çalışma saatlerinde yapılıyor.',
    a8: 'İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor ve gerekli tedbirler alınıyor.',
    a9: 'Öğrenciler disiplin, kılık-kıyafet ve işletmenin kurallarına uyuyor.',
    a10: 'Öğrencilerin telafi eğitimine alınması gerekmiyor.',
    b1: 'İşletmenin meslek eğitimi ile görevli personelin usta öğreticilik belgesi var.',
    b2: 'Öğrencilerin günlük çalışmaları yıllık eğitim planına uygun olarak planlanmış.',
    b3: 'Öğrenci devam durumu günlük olarak takip ediliyor.',
    b4: 'Mesleki eğitimi çalışmaları puanla değerlendiriliyor.',
    c1: 'İşletme meslek eğitimi, yıllık çalışma takvimine uygun olarak sürdürülüyor.',
    c2: 'İşletmelerde meslek eğitiminin mevzuata göre sürdürülmesi ile ilgili gerekli tedbirler alınıyor.',
    c3: 'Okul, Gelişim Tablosunu işletmeye verdi.',
    c4: 'Öğrenciler için gelişim tablosu uygulanıyor.',
    c5: '',
    d: '',
  };

  // Kullanılacak cevaplar
  const answers = useDefaults ? defaultAnswers : formAnswers || {};

  // Tarih hesaplamaları
  const today = new Date();
  const todayStr = `${today.getDate().toString().padStart(2, '0')} / ${(
    today.getMonth() + 1
  )
    .toString()
    .padStart(2, '0')} / ${today.getFullYear()}`;

  // Öğrenci bilgileri
  const studentDal = students.length > 0 ? students[0].dal : 'Alan/Dalı';

  // Koordinatörlük günü ve tarihleri
  const koordinatorlukGunu = companyDays?.[company?.id] || 'Pazartesi';

  const getKoordinatorlukTarihleri = () => {
    const year = new Date().getFullYear();
    const month = selectedMonth - 1;
    const dates = [];

    const gunMap = {
      Pazartesi: 1,
      Salı: 2,
      Çarşamba: 3,
      Perşembe: 4,
      Cuma: 5,
    };

    const targetDay = gunMap[koordinatorlukGunu] || 1;
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    for (
      let date = new Date(firstDay);
      date <= lastDay;
      date.setDate(date.getDate() + 1)
    ) {
      if (date.getDay() === targetDay) {
        const d = date.getDate();
        const m = date.getMonth() + 1;
        const y = date.getFullYear();
        dates.push(
          `${d.toString().padStart(2, '0')} / ${m
            .toString()
            .padStart(2, '0')} / ${y}`
        );
      }
    }

    return dates;
  };

  const koordinatorlukTarihleri = getKoordinatorlukTarihleri();

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '700px', margin: '0 auto' }}>
        {/* ============ ÖN YÜZ (ÜST ÇERÇEVE) ============ */}
        <div
          style={{
            fontSize: '10px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
            marginBottom: '30px',
          }}
        >
          {/* BAŞLIK */}
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '11px',
              padding: '10px 20px',
              borderBottom: `1px solid ${borderColor}`,
              lineHeight: '1.3',
            }}
          >
            İŞLETMELERDE MESLEKİ EĞİTİMİ KOORDİNATÖRLERİNİN İŞLETMEYE YAPACAĞI
            <br />
            AYLIK REHBERLİK RAPOR FORMU
          </div>

          {/* METİN PARAGRAFI */}
          <div
            style={{
              padding: '10px 20px',
              fontSize: '10px',
              lineHeight: '1.5',
            }}
          >
            Okulumuz <strong>{studentDal}</strong> öğrencilerinin, meslek
            eğitimi gördüğü işletmede yapmış olduğum bir aylık koordinatörlük
            görevlerim sırasında tespit ettiğim hususlar arka sayfada
            belirtilmiştir.
          </div>

          {/* BİLGİLERİNİZİ VE GEREĞİNİ */}
          <div style={{ padding: '5px 20px 10px 20px', fontSize: '10px' }}>
            Bilgilerinizi ve gereğini arz ederim.
          </div>

          {/* DÜZENLEME TARİHİ */}
          <div
            style={{
              padding: '0 20px 15px 20px',
              textAlign: 'right',
              fontSize: '10px',
            }}
          >
            <div style={{ marginBottom: '5px' }}>Düzenleme Tarihi</div>
            <div>
              <strong>{todayStr}</strong>
            </div>
          </div>

          {/* İŞLETMENİN ADI VE ADRESİ */}
          <div style={{ padding: '0 20px 15px 20px', fontSize: '14px' }}>
            <div style={{ marginBottom: '5px' }}>
              İşletmenin Adı ve Adresi:{' '}
              <strong>{company?.ad || '___________________'}</strong>
            </div>
            <div style={{ padding: '0 20px 15px 20px', fontSize: '14px' }}>
              <strong>{company?.adres || '___________________'}</strong>
            </div>
          </div>

          {/* ÜÇ SÜTUN: İŞLETME YETKİLİSİ / KOORDİNATÖR ÖĞRETMEN / GÖREV TARİHLERİ */}
          <div
            style={{
              display: 'flex',
              padding: '0 20px 20px 20px',
              gap: '20px',
              fontSize: '10px',
            }}
          >
            {/* 1. SÜTUN - İŞLETME EĞİTİM YETKİLİSİ */}
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                İşletme Eğitim Yetkilisinin
              </div>
              <div style={{ marginBottom: '8px' }}>
                Adı Soyadı : ___________________
              </div>
              <div>İmzası : ___________________</div>
            </div>

            {/* 2. SÜTUN - KOORDİNATÖR ÖĞRETMEN */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                Koordinatör Öğretmenin
              </div>
              <div style={{ marginBottom: '8px' }}>
                Adı Soyadı :{' '}
                <strong>
                  {coordinatorName || userFullName || '___________________'}
                </strong>
              </div>
              <div>İmzası : ___________________</div>
            </div>

            {/* 3. SÜTUN - GÖREV TARİHLERİ */}
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                Görev Tarihleri
              </div>
              {koordinatorlukTarihleri.length > 0
                ? koordinatorlukTarihleri.slice(0, 5).map((tarih, i) => (
                    <div key={i} style={{ marginBottom: '8px' }}>
                      <strong>{tarih}</strong>
                    </div>
                  ))
                : Array(5)
                    .fill(null)
                    .map((_, i) => (
                      <div key={i} style={{ marginBottom: '8px' }}>
                        …… / …… / ……
                      </div>
                    ))}
            </div>
          </div>
        </div>

        {/* ============ ARKA YÜZ (ALT ÇERÇEVE - TABLO) ============ */}
        <div
          style={{
            fontSize: '10px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
          }}
        >
          <table
            style={{
              width: '100%',
              fontSize: '8px',
              borderCollapse: 'collapse',
              color: textColor,
            }}
          >
            <tbody>
              {/* BAŞLIK SATIRLARI */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '25%',
                  }}
                >
                  KOORDİNATÖRÜN
                  <br />
                  REHBERLİK YAPTIĞI KONULAR
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '25%',
                  }}
                >
                  DEĞERLENDİRME VE
                  <br />
                  ÖNERİLER
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '25%',
                  }}
                >
                  KOORDİNATÖRÜN
                  <br />
                  REHBERLİK YAPTIĞI KONULAR
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '25%',
                  }}
                >
                  DEĞERLENDİRME VE
                  <br />
                  ÖNERİLER
                </td>
              </tr>

              {/* A BÖLÜMÜ BAŞLIĞI */}
              <tr>
                <td
                  colSpan={3}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    fontSize: '9px',
                  }}
                >
                  A. Mesleki ve Teknik Eğitim Yönetmeliği ile İlgili Konular
                </td>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    fontSize: '9px',
                  }}
                >
                  B. Eğitici Personelle İlgili Konular
                </td>
              </tr>

              {/* A1-A10 ve B1-B4, C1-C5 sorular - boş alanlarla */}
              {[
                {
                  left: '1. Usta öğretici / eğitici personelin yıllık eğitim planı (Gelişim Tablosu) var mı? Uyguluyor mu? Öğrencilere sürekli aynı işlem mi, rotasyona göre mi eğitim yaptırılıyor?',
                  right:
                    '1. İşletmenin meslek eğitimi ile görevli personelin usta öğreticilik belgesi var mı?',
                  leftKey: 'a1',
                  rightKey: 'b1',
                },
                {
                  left: '2. Eğitici personelin sorumlu olduğu öğrenci grubu sayısı Mesleki ve Teknik Eğitim Yönetmeliğinin 192. Maddesine uygun mu?',
                  right:
                    '2. Öğrencilerin günlük çalışmaları yıllık eğitim planına uygun olarak planlanmış mı?',
                  leftKey: 'a2',
                  rightKey: 'b2',
                },
                {
                  left: '3. Mesleki eğitimi konusunda koordinatör tarafından eğitici personele yapılan rehberlik ve konusu',
                  right:
                    '3. Öğrenci devam durumu günlük olarak takip ediliyor mu?',
                  leftKey: 'a3',
                  rightKey: 'b3',
                },
                {
                  left: '4. Eğitici personelin geliştirme ve uyum kursuna ihtiyacı var mı?',
                  right:
                    '4. Mesleki eğitimi çalışmaları puanla değerlendiriliyor mu?',
                  leftKey: 'a4',
                  rightKey: 'b4',
                },
                {
                  left: '5. Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor mu?',
                  right: 'C. İşletme İle İlgili Konular',
                  leftKey: 'a5',
                  rightKey: null,
                  isHeader: true,
                },
                {
                  left: '6. Öğrencilere 3308 Sayılı Kanunun 25. Maddesine göre aylık ücret ödeniyor mu?',
                  right:
                    '1. İşletme meslek eğitimi, yıllık çalışma takvimine uygun olarak sürdürülüyor mu?',
                  leftKey: 'a6',
                  rightKey: 'c1',
                },
                {
                  left: '7. Meslek Eğitimi, çalışma saatlerinde yapılıyor mu?',
                  right:
                    '2. İşletmelerde meslek eğitiminin mevzuata göre sürdürülmesi ile ilgili gerekli tedbirler alınıyor mu?',
                  leftKey: 'a7',
                  rightKey: 'c2',
                },
                {
                  left: '8. İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor ve gerekli tedbirler alınıyor mu?',
                  right:
                    '3. Okul, öğretim programlarını (Gelişim Tablosu) işletmeye verdi mi?',
                  leftKey: 'a8',
                  rightKey: 'c3',
                },
                {
                  left: '9. Öğrenciler disiplin, kılık-kıyafet ve işletmenin kurallarına uyuyor mu?',
                  right: '4. Öğrenciler için gelişim tablosu uygulanıyor mu?',
                  leftKey: 'a9',
                  rightKey: 'c4',
                },
                {
                  left: '10. Öğrencilerin telafi eğitimine alınması gerekiyor mu? Gerekiyorsa hangi konularda telafi eğitimi uygulanmalı?',
                  right:
                    '5. İşletme yetkililerinin meslek eğitiminin uygulanışı ve öğretim programları konusundaki görüş ve önerileri',
                  leftKey: 'a10',
                  rightKey: 'c5',
                },
              ].map((row, i) => (
                <tr key={i}>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      verticalAlign: 'top',
                      fontSize: '7px',
                    }}
                  >
                    {row.left}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      height: row.isHeader ? '30px' : '20px',
                      fontSize: '7px',
                    }}
                  >
                    {row.leftKey && answers[row.leftKey]
                      ? answers[row.leftKey]
                      : ''}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      verticalAlign: 'top',
                      fontSize: row.isHeader ? '9px' : '7px',
                      fontWeight: row.isHeader ? 'bold' : 'normal',
                    }}
                  >
                    {row.right}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      height: row.isHeader ? '30px' : '20px',
                      fontSize: '7px',
                    }}
                  >
                    {row.rightKey && answers[row.rightKey]
                      ? answers[row.rightKey]
                      : ''}
                  </td>
                </tr>
              ))}

              {/* D BÖLÜMÜ */}
              <tr>
                <td
                  colSpan={5}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    fontSize: '9px',
                  }}
                >
                  D. Açıklanması Gereken Diğer Hususlar
                </td>
              </tr>
              <tr>
                <td
                  colSpan={5}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    height: '40px',
                    fontSize: '7px',
                    verticalAlign: 'top',
                  }}
                >
                  {answers.d || ''}
                </td>
              </tr>

              {/* AÇIKLAMA */}
              <tr>
                <td
                  colSpan={5}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontSize: '8px',
                    fontStyle: 'italic',
                  }}
                >
                  <strong>AÇIKLAMA:</strong> Bu form, her işletme için her ay
                  ayrı ayrı doldurulacak, okul idaresine verilecektir.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================
// AYLIK DEĞERLENDİRME FORM 2 - İKİ TABLO
// ============================================
export const MonthlyEvaluationForm2 = ({
  company,
  students = [],
  selectedMonth,
  schoolInfo,
  theme,
  userFullName,
  coordinatorName,
  companyDays,
  formAnswers,
  useDefaults = false,
}) => {
  // ⭐ ÖNİZLEME: Temaya uygun (ekranda)
  // ⭐ YAZDIRMA: Her zaman siyah-beyaz (print'te)
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#fff';

  // Bugünün tarihi
  const today = new Date();
  const todayStr = `${today.getDate().toString().padStart(2, '0')} / ${(
    today.getMonth() + 1
  )
    .toString()
    .padStart(2, '0')} / ${today.getFullYear()}`;

  // Koordinatörlük günü
  const koordinatorlukGunu = companyDays?.[company?.id] || 'Pazartesi';

  const getKoordinatorlukTarihleri = () => {
    const year = new Date().getFullYear();
    const month = selectedMonth - 1;
    const dates = [];

    const gunMap = {
      Pazartesi: 1,
      Salı: 2,
      Çarşamba: 3,
      Perşembe: 4,
      Cuma: 5,
    };

    const targetDay = gunMap[koordinatorlukGunu] || 1;
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    for (
      let date = new Date(firstDay);
      date <= lastDay;
      date.setDate(date.getDate() + 1)
    ) {
      if (date.getDay() === targetDay) {
        const d = date.getDate();
        const m = date.getMonth() + 1;
        const y = date.getFullYear();
        dates.push(
          `${d.toString().padStart(2, '0')} / ${m
            .toString()
            .padStart(2, '0')} / ${y}`
        );
      }
    }

    return dates;
  };

  const koordinatorlukTarihleri = getKoordinatorlukTarihleri();

  // ⭐ AylikFormDoldurModal ile AYNI varsayılan cevaplar (Form 2)
  const defaultAnswers = {
    a1: 'EVET',
    a2: 'EVET',
    a3: 'EVET',
    a4: 'EVET',
    a5: 'BANKA',
    a6: 'EVET',
    a7: 'EVET',
    a8: 'EVET',
    a9: 'EVET',
    b1: '',
    b2: '',
    b3: '1',
    b4: 'EVET',
    b5: 'HAYIR',
    c1: 'EVET',
    c2: 'EVET',
    c3: 'EVET',
    d1: 'YOK',
  };

  const answers = useDefaults ? defaultAnswers : formAnswers || {};

  return (
    <div style={{ backgroundColor: bgColor, padding: '15px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '700px',
          margin: '0 auto',
          transform: 'scale(0.95)',
          transformOrigin: 'top center',
        }}
      >
        <div
          style={{
            fontSize: '9px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
          }}
        >
          {/* BAŞLIK */}
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '11px',
              padding: '10px 20px',
              borderBottom: `1px solid ${borderColor}`,
              lineHeight: '1.3',
            }}
          >
            İŞLETMELERDE MESLEKİ EĞİTİMİ KOORDİNATÖRLERİNİN İŞLETMEYE YAPACAĞI
            <br />
            AYLIK REHBERLİK RAPOR FORMU
          </div>

          {/* ALT BAŞLIK */}
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '10px',
              padding: '8px 20px',
            }}
          >
            {schoolInfo?.okulAdi || 'OKUL ADI'} MÜDÜRLÜĞÜ'NE
          </div>

          {/* METİN PARAGRAFI */}
          <div
            style={{
              padding: '10px 20px',
              fontSize: '10px',
              lineHeight: '1.5',
            }}
          >
            Okulumuz öğrencilerinin meslek eğitimi gördüğü işletmede yapmış
            olduğum bir aylık koordinatörlük görevlerim sırasında tespit ettiğim
            hususlar aşağıda belirtilmiştir.
          </div>

          {/* BİLGİLERİNİZİ VE GEREĞİNİ */}
          <div style={{ padding: '5px 20px 15px 20px', fontSize: '10px' }}>
            Bilgilerinizi ve gereğini arz ederim.
          </div>

          {/* İKİ SÜTUN: İŞLETME BİLGİLERİ / GÖREV TARİHLERİ */}
          <div
            style={{
              display: 'flex',
              padding: '0 20px',
              gap: '40px',
              fontSize: '10px',
            }}
          >
            {/* SOL SÜTUN - İŞLETME BİLGİLERİ */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '6px', fontSize: '14px' }}>
                İŞLETME ADI : <strong>{company?.ad || 'İşletme Adı'}</strong>
              </div>
              <div style={{ marginBottom: '60px', fontSize: '8px' }}>
                ÖĞRENCİ SAYISI : <strong>{students.length}</strong>
              </div>

              {/* İŞLETMENİN KAŞE-İMZA */}
              <div style={{ marginBottom: '6px', fontSize: '8px' }}>
                İşletmenin Kaşe-İmza
              </div>
            </div>

            {/* SAĞ SÜTUN - GÖREV TARİHLERİ VE KOORDİNATÖR ÖĞRETMEN */}
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                GÖREV TARİHLERİ
              </div>
              {koordinatorlukTarihleri.length > 0
                ? koordinatorlukTarihleri.slice(0, 5).map((tarih, i) => (
                    <div key={i} style={{ marginBottom: '4px' }}>
                      <strong>{tarih}</strong>
                    </div>
                  ))
                : Array(5)
                    .fill(null)
                    .map((_, i) => (
                      <div key={i} style={{ marginBottom: '4px' }}>
                        ….. / ….. / …....
                      </div>
                    ))}

              {/* KOORDİNATÖR ÖĞRETMEN */}
              <div style={{ marginTop: '20px' }}>
                <div>
                  <strong>
                    {coordinatorName || userFullName || '___________________'}
                  </strong>
                </div>
                <div style={{ marginBottom: '4px' }}></div>
                <div>Koordinatör Öğretmen</div>
              </div>
            </div>
          </div>

          {/* TABLO */}
          <div style={{ marginTop: '10px' }}>
            <table
              style={{
                width: '100%',
                fontSize: '7.5px',
                borderCollapse: 'collapse',
                color: textColor,
              }}
            >
              <tbody>
                {/* BAŞLIK SATIRLARI */}
                <tr>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '6px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      width: '60%',
                    }}
                  >
                    Koordinatörün Rehberlik Yaptığı Konular
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '6px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                      width: '40%',
                    }}
                  >
                    Değerlendirme ve Öneriler
                  </td>
                </tr>

                {/* A BÖLÜMÜ */}
                <tr>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '5px',
                      fontWeight: 'bold',
                      fontSize: '9px',
                    }}
                  >
                    A. İlgili Yönetmeliklere göre Okutulması Gereken;
                  </td>
                </tr>
                {[
                  {
                    key: 'a1',
                    text: '1. Öğrenci devam durumu günlük olarak takip ediliyor mu?',
                  },
                  {
                    key: 'a2',
                    text: '2. Öğrenci Aylık Devam-Devamsızlık Çizelgesine işleniyor mu?',
                  },
                  {
                    key: 'a3',
                    text: '3. Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor mu?',
                  },
                  {
                    key: 'a4',
                    text: "4. Öğrencilere Asgari ücretin en az %30'u olan aylık ücret ödeniyor mu?",
                  },
                  { key: 'a5', text: '5. Öğrenciler ücretini nasıl alıyor?' },
                  {
                    key: 'a6',
                    text: '6. Öğrenci Meslek eğitimi, işletmenin saatlerine uyuluyor mu?',
                  },
                  {
                    key: 'a7',
                    text: '7. İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor mu?',
                  },
                  {
                    key: 'a8',
                    text: '8. İş Güvenliği konusunda gerekli tedbirler alınıyor mu?',
                  },
                  {
                    key: 'a9',
                    text: '9. Öğrenciler disiplin, kılık-kıyafet ve işletme kurallarına uyuyor mu?',
                  },
                ].map((item) => (
                  <tr key={item.key}>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        verticalAlign: 'top',
                        fontSize: '8px',
                      }}
                    >
                      {item.text}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        height: '15px',
                        verticalAlign: 'top',
                        fontSize: '7px',
                      }}
                    >
                      {answers[item.key] || ''}
                    </td>
                  </tr>
                ))}

                {/* B BÖLÜMÜ */}
                <tr>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '5px',
                      fontWeight: 'bold',
                      fontSize: '9px',
                    }}
                  >
                    B. Eğitici Personelle ilgili konular:
                  </td>
                </tr>
                {[
                  {
                    key: 'b1',
                    text: '1. İşletmede Çalışan Çırak Öğrenci Sayısı (9, 10, 11. sınıflar)',
                  },
                  {
                    key: 'b2',
                    text: '2. İşletmede Çalışan Kalfa Öğrenci Sayısı (12. sınıf)',
                  },
                  { key: 'b3', text: '3. İşletmede Çalışan Usta Sayısı' },
                  { key: 'b4', text: '4. İşletmede Usta Öğretici Var mı?' },
                  { key: 'b5', text: '5. İşletmede Belgesiz Çalışan Var mı?' },
                ].map((item) => (
                  <tr key={item.key}>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        verticalAlign: 'top',
                        fontSize: '8px',
                      }}
                    >
                      {item.text}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        height: '15px',
                        verticalAlign: 'top',
                        fontSize: '7px',
                      }}
                    >
                      {answers[item.key] || ''}
                    </td>
                  </tr>
                ))}

                {/* C BÖLÜMÜ */}
                <tr>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '5px',
                      fontWeight: 'bold',
                      fontSize: '9px',
                    }}
                  >
                    C. İşletme ile ilgili konular:
                  </td>
                </tr>
                {[
                  {
                    key: 'c1',
                    text: '1. İşletme Devlet Desteklemesinden faydalanıyor mu?',
                  },
                  {
                    key: 'c2',
                    text: '2. Aylık düzenli olarak ödeme evrakı merkezimize ulaştırılıyor mu?',
                  },
                  {
                    key: 'c3',
                    text: '3. Aylık devam-devamsızlık ve işletmenin çalışmadığı zamanlarda desteklemede kesinti yapılacağı biliniyor mu?',
                  },
                ].map((item) => (
                  <tr key={item.key}>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        verticalAlign: 'top',
                        fontSize: '8px',
                      }}
                    >
                      {item.text}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        height: '15px',
                        verticalAlign: 'top',
                        fontSize: '7px',
                      }}
                    >
                      {answers[item.key] || ''}
                    </td>
                  </tr>
                ))}

                {/* D BÖLÜMÜ */}
                <tr>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '5px',
                      fontWeight: 'bold',
                      fontSize: '9px',
                    }}
                  >
                    D. Açıklanması gereken diğer hususlar:
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      verticalAlign: 'top',
                      fontSize: '8px',
                    }}
                  >
                    1. İşletme yetkililerinin meslek eğitiminin uygulanışı ve
                    öğretim programları konusundaki görüş ve önerileri
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '4px',
                      height: '40px',
                      verticalAlign: 'top',
                      fontSize: '7px',
                    }}
                  >
                    {answers.d1 || ''}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* MÜDÜR YARDIMCISI */}
          <div
            style={{
              padding: '15px 20px 20px 20px',
              textAlign: 'right',
              fontSize: '10px',
            }}
          >
            <div>___________________</div>
            <div style={{ marginBottom: '40px' }}></div>
            <div>Koor. Müdür Yardımcısı</div>
          </div>
        </div>
      </div>
    </div>
  );
};
