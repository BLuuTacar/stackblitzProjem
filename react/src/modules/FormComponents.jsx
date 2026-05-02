import React from 'react';

// FORM 1 - YATAY (Landscape)
export const FormTable = ({
  company,
  companyStudents,
  selectedWeek,
  companyDay,
  userFullName,
  schoolInfo,
  getDateOfISOWeek,
  currentYear,
  theme,
}) => {
  const totalStudents = companyStudents.length;
  const displayCount = Math.min(totalStudents, 15);

  // ⭐ SABİT FONT AYARLARI
  const tableFontSize = displayCount <= 7 ? '9px' : '7px';

  // Dinamik satır yüksekliği hesaplama
  let rowHeight, fontSize, rowCount;
  if (displayCount <= 8) {
    rowHeight = 24;
    fontSize = 20;
    rowCount = Math.max(displayCount, 5);
  } else {
    const totalHeight = 192;
    rowHeight = Math.floor(totalHeight / displayCount);
    fontSize = Math.max(9, Math.floor(rowHeight * 0.7));
    rowCount = displayCount;
  }

  // Koordinatörlük günü hesapla
  const getFullCoordinationDate = () => {
    if (
      !selectedWeek ||
      !companyDay ||
      companyDay === 'Seçilmedi' ||
      companyDay === '-'
    ) {
      return companyDay || '-';
    }

    const weekStart = getDateOfISOWeek(currentYear, selectedWeek);
    const turkishDays = {
      Pazartesi: 0,
      Salı: 1,
      Çarşamba: 2,
      Perşembe: 3,
      Cuma: 4,
    };

    const dayIndex = turkishDays[companyDay];
    if (dayIndex === undefined) return companyDay;

    const targetDate = new Date(weekStart);
    targetDate.setDate(weekStart.getDate() + dayIndex);

    const day = targetDate.getDate();
    const month = targetDate.toLocaleString('tr-TR', { month: 'long' });
    const year = targetDate.getFullYear();

    return `${day} ${
      month.charAt(0).toUpperCase() + month.slice(1)
    } ${year} ${companyDay}`;
  };

  const borderColor = '#000';
  const textColor = '#000';

  return (
    <>
      {/* ⭐ SABİT SAYFA AYARLARI */}
      <style>
        {`
          @media print {
            @page {
              size: A4 landscape; 
              margin: 1cm;
            }
          }
        `}
      </style>

      <div style={{ padding: '0' }}>
        <table
          style={{
            width: '100%',
            maxWidth: '100%',
            margin: '0 auto',
            fontSize: tableFontSize,
            fontFamily: 'Arial, sans-serif',
            pageBreakAfter: 'always',
            borderCollapse: 'collapse',
            color: textColor,
            border: `2px solid ${borderColor}`,
          }}
        >
          <colgroup>
            <col style={{ width: '85px' }} />
            <col style={{ width: '110px' }} />
            <col style={{ width: '60px' }} />
            <col style={{ width: '60px' }} />
            <col style={{ width: '75px' }} />
            <col style={{ width: '75px' }} />
            <col style={{ width: '75px' }} />
            <col style={{ width: '90px' }} />
            <col style={{ width: '320px' }} />
          </colgroup>
          <tbody>
            {/* BAŞLIK */}
            <tr>
              <td
                colSpan={9}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  fontWeight: 'bold',
                  padding: '4px',
                }}
              >
                {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'} MÜDÜRLÜĞÜ
                ÇIRAK ÖĞRENCİLER İÇİN ÖĞRETMEN GÖREV FORMU
              </td>
            </tr>

            {/* İŞ YERİNİN SATIRI */}
            <tr>
              <td
                rowSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  verticalAlign: 'middle',
                  padding: '2px',
                }}
              >
                <strong>İş Yerinin</strong>
              </td>
              <td
                colSpan={2}
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              >
                Adı
              </td>
              <td
                colSpan={5}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '12px',
                }}
              >
                <strong>{company.ad}</strong>
              </td>
              <td
                rowSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '8px',
                  lineHeight: '1.2',
                  verticalAlign: 'top',
                }}
              >
                <strong>
                  İŞLETMELERDE MESLEK EĞİTİMİ GÖREVİNİN YERİNE GETİRİLMESİNDE
                  UYULACAK ESASLAR
                </strong>
              </td>
            </tr>

            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  fontSize: '12px',
                  padding: '2px',
                }}
              >
                Adresi
              </td>
              <td
                colSpan={5}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  fontSize: '14px',
                  padding: '2px',
                }}
              >
                {company.adres}
              </td>
            </tr>

            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  padding: '2px',
                }}
              >
                Telefon No
              </td>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  padding: '2px',
                }}
              >
                {company.telefon || ''}
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  padding: '2px',
                }}
              >
                Faks No
              </td>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  padding: '2px',
                }}
              >
                {company.faks || ''}
              </td>
              <td
                rowSpan={39}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '10px',
                  lineHeight: '1.3',
                  verticalAlign: 'top',
                }}
              >
                1- İşletmelerde yapılan pratik eğitim ile merkez/kurumda verilen
                teorik eğitimler birbirlerini tamamlayacak şekilde planlı olarak
                yürütülmesi, programlara uygunluğunun izlenmesi, ortaya
                çıkabilecek sorunların belirlenmesi, devam devamsızlık ve
                disiplin durumunun izlenmesi ve rehberlikte bulunulması,
                çıraklık eğitiminin daha yaygın ve etkin uygulanmasını sağlamak
                amacıyla işletmelerle iş birliği çalışmalarında göz önünde
                bulundurulacaktır.
                <br />
                <br />
                2- İşletmelerde meslekî eğitim çalışmalarında görevli
                öğretmenlerin çırak öğrencilere;
                <br />
                a) İş yerindeki yanlış, eksik davranış ve çalışmaların
                düzeltilmesi,
                <br />
                b) İş güvenliği kurallarına göre çalışılması,
                <br />
                c) Resmi ve sipariş şartlarına uygun olarak işlerin yapılması,
                konularında rehberlik yapılacaktır.
                <br />
                <br />
                3- Pratik eğitim konularında usta öğreticilerle gerekli iş
                birliği ve rehberlik yapılacaktır.
                <br />
                <br />
                4- Çırak öğrencilerin yetiştirilmesinde iş yeri sahibi veya usta
                öğreticilerin önerileri alınacaktır.
                <br />
                <br />
                5- İş yeri çalışma düzenini olumsuz etkileyecek davranışlarda
                bulunmamaya özen gösterilecektir.
                <br />
                <br />
                6- İl Meslekî Eğitim Kurulunun tespit ettiği esaslara
                uyulacaktır.
              </td>
            </tr>

            {/* İŞVERENİN/USTA ÖĞRETİCİNİN BAŞLIK */}
            <tr>
              <td
                colSpan={8}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                  fontStyle: 'italic',
                }}
              >
                İşverenin / Pratik Eğitimden Sorumlu Usta Öğreticinin
              </td>
            </tr>

            {/* USTA ÖĞRETİCİ BİLGİLERİ */}
            <tr>
              <td
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              >
                Adı, Soyadı
              </td>
              <td
                colSpan={2}
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              >
                {company.ustaOgreticiAdi || '-'}
              </td>
              <td
                colSpan={5}
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  verticalAlign: 'middle',
                }}
              >
                <div style={{ fontSize: '8px', marginBottom: '4px' }}>
                  İmza ve Kaşesi
                </div>
                <div style={{ height: '30px' }}></div>
              </td>
            </tr>

            <tr>
              <td
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              >
                Unvanı
              </td>
              <td
                colSpan={2}
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              >
                Usta Öğretici
              </td>
            </tr>

            {/* ÖĞRENCİNİN BAŞLIK */}
            <tr>
              <td
                colSpan={8}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                }}
              >
                <strong>Öğrencinin</strong>
              </td>
            </tr>

            {/* ÖĞRENCİ TABLO BAŞLIKLARI */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                }}
              >
                Adı, Soyadı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                }}
              >
                Sınıfı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                }}
              >
                Okul No
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                }}
              >
                Açıklama
              </td>
            </tr>

            {/* ÖĞRENCİ SATIRLARI */}
            {[...Array(rowCount)].map((_, index) => {
              const student = companyStudents[index];
              return (
                <tr key={index} style={{ height: `${rowHeight}px` }}>
                  <td
                    colSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student ? `${student.ad} ${student.soyad}` : ''}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student?.sinif || ''}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student?.numara || ''}
                  </td>
                  <td
                    colSpan={4}
                    style={{
                      border: `1px solid ${borderColor}`,
                      borderRight: `2px solid ${borderColor}`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  ></td>
                </tr>
              );
            })}

            {/* İŞ YERİNDE ÇALIŞAN ÇIRAK SAYISI */}
            <tr style={{ height: '18px' }}>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  verticalAlign: 'middle',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                İş Yerinde Çalışan Çırak Sayısı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                Sözleşmeli
              </td>
              <td
                style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
              ></td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                Sözleşmesiz
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                }}
              ></td>
            </tr>

            {/* İŞ YERİ VE ÖĞRENCİ HAKKINDAKİ BİLGİLER */}
            <tr>
              <td
                colSpan={8}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                  fontSize: '8px',
                }}
              >
                İş Yeri ve Öğrenci Hakkındaki Bilgiler (İlgili Kutuyu
                İşaretleyin)
              </td>
            </tr>

            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ Öğrenci pratik eğitimini sürdürmektedir
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ İş yeri adresi değişmiştir
              </td>
            </tr>

            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ Öğrenci işyerinden ayrılmıştır
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ İş yeri şu anda kapalıdır
              </td>
            </tr>

            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ İşveren olmadığı için imza ve görüş alınmadı
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                ☐ Diğer hususlar
              </td>
            </tr>

            {/* ÖĞRETMEN GÖRÜŞ VE GÖZLEMLERİ */}
            <tr>
              <td
                colSpan={4}
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  verticalAlign: 'top',
                  fontSize: '8px',
                  lineHeight: '1.2',
                }}
              >
                Pratik eğitimin konusu ile İş Sağlığı ve Güvenliği (İSG)
                konularındaki öğretmenin görüş ve gözlemleri:
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                  textAlign: 'center',
                  verticalAlign: 'top',
                  fontSize: '8px',
                  lineHeight: '1.2',
                  height: '70px',
                }}
              >
                Usta öğreticinin görüş, gözlem ve önerileri varsa yazınız:
              </td>
            </tr>

            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  textAlign: 'center',
                  fontSize: '8px',
                }}
              >
                ☐ Var
              </td>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '2px',
                  textAlign: 'center',
                  fontSize: '8px',
                }}
              >
                ☐ Yok
              </td>
            </tr>

            {/* İŞ YERİNDE MESLEK EĞİTİMİ ÇALIŞMALARI */}
            <tr>
              <td
                colSpan={4}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                İş yerinde İşletmedeki Mesleki Eğitim Çalışmalarına
              </td>
              <td
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '7px',
                }}
              >
                Başlama Saati
              </td>
              <td style={{ border: `2px solid ${borderColor}` }}></td>
              <td
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '7px',
                }}
              >
                Bitiş Saati
              </td>
              <td
                style={{
                  border: `2px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                }}
              ></td>
            </tr>

            {/* KOORDİNATÖRLÜK GÜNÜ */}
            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                <strong>Koordinatörlük Günü</strong>
              </td>
              <td
                colSpan={4}
                rowSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  verticalAlign: 'top',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                İncelenmiştir
              </td>
            </tr>

            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                  fontSize: '10px',
                }}
              >
                {getFullCoordinationDate()}
              </td>
            </tr>

            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                Evrak Teslim Tarihi
              </td>
            </tr>

            {/* TARİH ALANLARI */}
            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                ….. / ……. /……....
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                ….. / ……. /……....
              </td>
            </tr>

            {/* İMZALAR */}
            <tr>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                  fontSize: '12px',
                }}
              >
                {userFullName}
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontWeight: 'bold',
                  fontSize: '12px',
                }}
              >
                {schoolInfo?.koordinatorMudurYardimcisi || 'Müdür Yrd.'}
              </td>
            </tr>

            {/* ALT BAŞLIKLAR */}
            <tr>
              <td
                colSpan={4}
                style={{
                  border: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                Meslek Dersi (Koordinatör) Öğretmeni
              </td>
              <td
                colSpan={4}
                style={{
                  border: `2px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '8px',
                }}
              >
                Koordinatör Müdür Yrd.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

// DİĞER FORMLAR (geçici placeholder)
// FORM 2 - DİKEY (Portrait)
export const FormTable2 = ({
  company,
  companyStudents,
  selectedWeek,
  companyDay,
  userFullName,
  schoolInfo,
  getDateOfISOWeek,
  currentYear,
  theme,
}) => {
  const totalStudents = companyStudents.length;
  const displayCount = Math.min(totalStudents, 15);

  // ⭐ DİNAMİK ÖLÇEKLEME: 8+ öğrenci için
  const pageMargin = displayCount <= 7 ? '0.5cm' : '0.3cm';
  const tableFontSize = displayCount <= 7 ? '9px' : '7px';
  const padding = displayCount <= 7 ? '0.5cm' : '0.2cm';

  // Dinamik satır yüksekliği hesaplama
  let rowHeight, fontSize, rowCount;
  if (displayCount <= 8) {
    rowHeight = 35;
    fontSize = 11;
    rowCount = Math.max(displayCount, 5);
  } else {
    const totalHeight = 280;
    rowHeight = Math.floor(totalHeight / displayCount);
    fontSize = Math.max(9, Math.floor(rowHeight * 0.7));
    rowCount = displayCount;
  }

  // Koordinatörlük günü hesapla
  const getFullCoordinationDate = () => {
    if (
      !selectedWeek ||
      !companyDay ||
      companyDay === 'Seçilmedi' ||
      companyDay === '-'
    ) {
      return companyDay || '-';
    }

    const weekStart = getDateOfISOWeek(currentYear, selectedWeek);
    const turkishDays = {
      Pazartesi: 0,
      Salı: 1,
      Çarşamba: 2,
      Perşembe: 3,
      Cuma: 4,
    };

    const dayIndex = turkishDays[companyDay];
    if (dayIndex === undefined) return companyDay;

    const targetDate = new Date(weekStart);
    targetDate.setDate(weekStart.getDate() + dayIndex);

    const day = targetDate.getDate();
    const month = targetDate.toLocaleString('tr-TR', { month: 'long' });
    const year = targetDate.getFullYear();

    return `${day} ${
      month.charAt(0).toUpperCase() + month.slice(1)
    } ${year} ${companyDay}`;
  };

  const borderColor = '#000';
  const textColor = '#000';

  // Usta öğretici: varsa onu, yoksa işletme adını kullan
  const ustaOgretici = company.ustaOgreticiAdi || company.ad;

  return (
    <>
      <div style={{ padding: '0.5cm' }}>
        <table
          style={{
            width: '750px',
            margin: '0 auto',
            fontSize: '9px',
            fontFamily: 'Arial, sans-serif',
            pageBreakAfter: 'always',
            borderCollapse: 'collapse',
            color: textColor,
            border: `2px solid ${borderColor}`,
          }}
        >
          <colgroup>
            {/* 14 SÜTUN */}
            <col style={{ width: '50px' }} /> {/* 1 - Sıra */}
            <col style={{ width: '50px' }} /> {/* 2 - No */}
            <col style={{ width: '50px' }} /> {/* 3 - Adı Soyadı (1/3) */}
            <col style={{ width: '50px' }} /> {/* 4 - Adı Soyadı (2/3) */}
            <col style={{ width: '50px' }} /> {/* 5 - Adı Soyadı (3/3) */}
            <col style={{ width: '50px' }} /> {/* 6 - Sınıf */}
            <col style={{ width: '50px' }} /> {/* 7 - İşletme (1/4) */}
            <col style={{ width: '50px' }} /> {/* 8 - İşletme (2/4) */}
            <col style={{ width: '50px' }} /> {/* 9 - İşletme (3/4) */}
            <col style={{ width: '50px' }} /> {/* 10 - İşletme (4/4) */}
            <col style={{ width: '50px' }} /> {/* 11 - Adres (1/3) */}
            <col style={{ width: '50px' }} /> {/* 12 - Adres (2/3) */}
            <col style={{ width: '50px' }} /> {/* 13 - Adres (3/3) */}
            <col style={{ width: '100px' }} /> {/* 14 - Telefon */}
          </colgroup>
          <tbody>
            {/* BAŞLIK */}
            <tr>
              <td
                colSpan={14}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  fontWeight: 'bold',
                  padding: '8px',
                  fontSize: '12px',
                }}
              >
                {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'}
              </td>
            </tr>

            {/* ALT BAŞLIK */}
            <tr>
              <td
                colSpan={14}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  fontWeight: 'bold',
                  padding: '4px',
                  fontSize: '10px',
                }}
              >
                OKUL - İŞLETMELERLE İŞBİRLİĞİ - GÜNLÜK ÖĞRETMEN GÖREV FORMU
              </td>
            </tr>

            {/* BÖLÜM BAŞLIKLARI - ÜST BÖLÜM */}
            <tr style={{ fontSize: '9px' }}>
              <td
                colSpan={6}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Çırak Öğrencinin / Kursiyerin
              </td>
              <td
                colSpan={8}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                İşverenin/Pratik Eğitimden Sorumlu Usta Öğreticinin
              </td>
            </tr>

            {/* SÜTUN BAŞLIKLARI */}
            <tr style={{ fontSize: '8px' }}>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Sıra
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                No
              </td>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Adı Soyadı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Sınıf
              </td>
              <td
                colSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                İşletme Adı Unvanı
              </td>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Adresi
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '4px',
                  fontWeight: 'bold',
                }}
              >
                Telefonu
              </td>
            </tr>

            {/* ÖĞRENCİ SATIRLARI */}
            {[...Array(rowCount)].map((_, index) => {
              const student = companyStudents[index];
              const isFirstRow = index === 0;

              return (
                <tr key={index} style={{ height: `${rowHeight}px` }}>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {index + 1}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student?.numara || ''}
                  </td>
                  <td
                    colSpan={3}
                    style={{
                      border: `1px solid ${borderColor}`,
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student ? `${student.ad} ${student.soyad}` : ''}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      fontSize: `${fontSize}px`,
                      padding: '2px 4px',
                      lineHeight: '1',
                    }}
                  >
                    {student?.sinif || ''}
                  </td>

                  {/* İŞLETME BİLGİLERİ - ROWSPAN (sadece ilk satırda) */}
                  {isFirstRow && (
                    <>
                      <td
                        colSpan={4}
                        rowSpan={rowCount}
                        style={{
                          border: `1px solid ${borderColor}`,
                          borderLeft: `2px solid ${borderColor}`,
                          textAlign: 'center',
                          verticalAlign: 'middle',
                          fontSize: `${Math.max(20, fontSize * 2)}px`,
                          padding: '2px 4px',
                          lineHeight: '1.2',
                        }}
                      >
                        {company.ad}
                      </td>
                      <td
                        colSpan={3}
                        rowSpan={rowCount}
                        style={{
                          border: `1px solid ${borderColor}`,
                          textAlign: 'center',
                          verticalAlign: 'middle',
                          fontSize: `${Math.max(18, (fontSize - 1) * 2)}px`,
                          padding: '2px 4px',
                          lineHeight: '1.2',
                        }}
                      >
                        {company.adres}
                      </td>
                      <td
                        rowSpan={rowCount}
                        style={{
                          border: `1px solid ${borderColor}`,
                          textAlign: 'center',
                          verticalAlign: 'middle',
                          fontSize: `${Math.max(20, fontSize * 2)}px`,
                          padding: '2px 4px',
                          lineHeight: '1.2',
                        }}
                      >
                        {company.telefon || ''}
                      </td>
                    </>
                  )}
                </tr>
              );
            })}

            {/* İŞYERİNDE ÇALIŞAN ÇIRAK SAYISI BAŞLIĞI */}
            <tr>
              <td
                colSpan={6}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  padding: '4px',
                  fontSize: '9px',
                }}
              >
                İşyerinde Çalışan Çırak Sayısı
              </td>
              <td
                colSpan={8}
                rowSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                  fontSize: '9px',
                  verticalAlign: 'bottom',
                }}
              >
                <div style={{ height: '40px' }}></div>
                <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                  {ustaOgretici}
                </div>
                <div style={{ fontSize: '8px' }}>İmza veya Kaşe - Açıklama</div>
              </td>
            </tr>

            {/* SÖZLEŞMELİ SATIRI */}
            <tr style={{ height: '30px' }}>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '9px',
                }}
              >
                Sözleşmeli:
              </td>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  fontSize: '9px',
                }}
              ></td>
            </tr>

            {/* SÖZLEŞMESİZ SATIRI */}
            <tr style={{ height: '30px' }}>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderRight: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '9px',
                }}
              >
                Sözleşmesiz:
              </td>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  fontSize: '9px',
                }}
              ></td>
            </tr>

            {/* İŞ YERİ VE ÖĞRENCİ BİLGİLERİ BAŞLIK */}
            <tr style={{ height: '30px' }}>
              <td
                colSpan={14}
                style={{
                  border: `2px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '11px',
                }}
              >
                İş yeri ve Öğrenci Hakkındaki Bilgiler: (İlgili Kutuyu
                İşaretleyin)
              </td>
            </tr>

            {/* CHECKBOX'LAR - DARALTILMIŞ */}
            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Öğrencinin Raporu Yoktur.
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Öğrenci pratik eğitimini sürdürmektedir.
              </td>
            </tr>

            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Öğrenci …./…../…….-den
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Öğrenci İş yerinden Ayrılmıştır.
              </td>
            </tr>

            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ …..../……../……. (…....) Gün Raporlu
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ İş veren olmadığı için imza ve görüş alınmadı
              </td>
            </tr>

            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Rapor Günü Çalışmamıştır.
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ İş yerinin adresi değişmiştir
              </td>
            </tr>

            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Rapor Günü Çalışmıştır.
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ İş yeri şu anda kapalıdır
              </td>
            </tr>

            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Diğer
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              ></td>
            </tr>

            {/* ÜCRET ALMA USULÜ */}
            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                Çırakların Ücretini Alma Usulü
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Aylık Banka İle &nbsp;&nbsp;&nbsp;&nbsp; ☐ Haftalık Elden
              </td>
            </tr>

            {/* USTA ÖĞRETİCİ GÖRÜŞ */}
            <tr style={{ fontSize: '9px', height: '20px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                Usta Öğreticinin görüş gözlem ve istekleri
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  padding: '2px 4px',
                }}
              >
                ☐ Var &nbsp;&nbsp;&nbsp;&nbsp; ☐ Yok
              </td>
            </tr>

            {/* BÜYÜK TEXTAREA ALANI */}
            <tr>
              <td
                colSpan={14}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '12px',
                  height: '100px',
                  verticalAlign: 'top',
                  fontSize: '10px',
                }}
              >
                <strong>
                  Pratik Eğitim Konusu / Öğretmenin Gözlemleri/Uzaktan Eğitim
                  Çalışması/Konusu/Çalışma Belge Türü
                </strong>
                <div style={{ height: '60px', marginTop: '8px' }}></div>
              </td>
            </tr>

            {/* İŞ YERİNDE İŞLETMEDEKİ MESLEKİ EĞİTİM ÇALIŞMALARI */}
            <tr style={{ fontSize: '10px', height: '28px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                İş yerinde işletmedeki Mesleki Eğitim Çalışmaları
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                Rapor Teslim Kontrol Tarihi
              </td>
            </tr>

            {/* KOORDİNATÖRLÜK GÜNÜ */}
            <tr style={{ height: '26px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                  fontSize: '11px',
                }}
              >
                <strong>Koordinatörlük Günü</strong>
              </td>
              <td
                colSpan={7}
                rowSpan={4}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                  fontSize: '11px',
                  verticalAlign: 'bottom',
                }}
              >
                <div style={{ fontSize: '14px' }}>…... / …... / 20__</div>
                <div style={{ marginTop: '8px' }}>
                  <strong>Kontrol Tarihi</strong>
                </div>
              </td>
            </tr>

            <tr style={{ height: '30px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                  fontWeight: 'bold',
                  fontSize: '12px',
                }}
              >
                {getFullCoordinationDate()}
              </td>
            </tr>

            <tr style={{ height: '26px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '8px',
                  fontSize: '10px',
                }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>Başlama Saati:</span>
                  <span>…:….</span>
                </div>
              </td>
            </tr>

            <tr style={{ height: '26px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '8px',
                  fontSize: '10px',
                }}
              >
                <div
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>Bitiş Saati:</span>
                  <span>….:….</span>
                </div>
              </td>
            </tr>

            {/* İMZALAR */}
            <tr style={{ height: '50px' }}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '12px',
                  fontWeight: 'bold',
                  fontSize: '13px',
                }}
              >
                {userFullName}
              </td>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '12px',
                  fontWeight: 'bold',
                  fontSize: '13px',
                }}
              >
                {schoolInfo?.koordinatorMudurYardimcisi || 'Müdür Yrd.'}
              </td>
            </tr>

            {/* ALT BAŞLIKLAR */}
            <tr style={{ fontSize: '10px', height: '28px' }}>
              <td
                colSpan={7}
                style={{
                  border: `2px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                İşletmelerle İşbirliği Öğretmeni
              </td>
              <td
                colSpan={7}
                style={{
                  border: `2px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                  borderLeft: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '8px',
                }}
              >
                Koordinatör Müdür Yardımcısı
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

// FORM 3 - YATAY (Landscape - Rehberlik)
export const FormTable3 = ({
  company,
  companyStudents,
  selectedWeek,
  companyDay,
  userFullName,
  schoolInfo,
  getDateOfISOWeek,
  currentYear,
  theme,
  dallar,
  alanAdi,
}) => {
  const totalStudents = companyStudents.length;

  // ⭐ ALAN VE DAL BİLGİLERİNİ TOPLA
  const getAlanDalBilgileri = () => {
    // Benzersiz dalları bul
    const uniqueDalIds = [
      ...new Set(companyStudents.map((s) => s.dalId).filter(Boolean)),
    ];

    if (uniqueDalIds.length === 0) return alanAdi || '-';

    // Dal adlarını topla
    const dalAdlari = uniqueDalIds
      .map((dalId) => {
        const dal = dallar?.find((d) => d.id === dalId);
        return dal?.ad;
      })
      .filter(Boolean);

    // Format: "Alan Adı - Dal1 / Dal2 / Dal3"
    if (dalAdlari.length === 0) return alanAdi || '-';

    return alanAdi
      ? `${alanAdi} - ${dalAdlari.join(' / ')}`
      : dalAdlari.join(' / ');
  };

  // Koordinatörlük günü hesapla
  const getFullCoordinationDate = () => {
    if (
      !selectedWeek ||
      !companyDay ||
      companyDay === 'Seçilmedi' ||
      companyDay === '-'
    ) {
      return companyDay || '-';
    }

    const weekStart = getDateOfISOWeek(currentYear, selectedWeek);
    const turkishDays = {
      Pazartesi: 0,
      Salı: 1,
      Çarşamba: 2,
      Perşembe: 3,
      Cuma: 4,
    };

    const dayIndex = turkishDays[companyDay];
    if (dayIndex === undefined) return companyDay;

    const targetDate = new Date(weekStart);
    targetDate.setDate(weekStart.getDate() + dayIndex);

    const day = targetDate.getDate();
    const month = targetDate.toLocaleString('tr-TR', { month: 'long' });
    const year = targetDate.getFullYear();

    return `${day} ${
      month.charAt(0).toUpperCase() + month.slice(1)
    } ${year} ${companyDay}`;
  };

  const borderColor = '#000';
  const textColor = '#000';

  return (
    <>
      <style>
        {`
          @media print {
            @page {
              size: A4 landscape;
              margin: 0.5cm;
            }
          }
        `}
      </style>

      <div style={{ padding: '0.5cm' }}>
        <div
          style={{
            width: '100%',
            maxWidth: '1100px',
            margin: '0 auto',
            fontSize: '11px',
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
              fontSize: '13px',
              padding: '15px 20px',
              borderBottom: `1px solid ${borderColor}`,
              lineHeight: '1.4',
            }}
          >
            {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'}
            <br />
            İŞLETMELERDE MESLEK EĞİTİMİ GÜNLÜK REHBERLİK GÖREV FORMU
          </div>

          {/* İŞLETME BİLGİLERİ */}
          <div style={{ padding: '15px 20px 0 20px' }}>
            <div style={{ marginBottom: '8px' }}>
              İşletmenin Adı :{' '}
              <strong>
                {company.ad} / {company.adres}
              </strong>
            </div>

            <div style={{ marginBottom: '8px' }}>
              İzlemede Sorumlu Olduğu Öğrenci Sayısı :{' '}
              <strong>{totalStudents}</strong>
            </div>

            <div style={{ marginBottom: '8px' }}>
              Meslek Alan Dalı : <strong>{getAlanDalBilgileri()}</strong>
            </div>

            <div style={{ marginBottom: '15px' }}>
              Görev Tarihi : <strong>{getFullCoordinationDate()}</strong>
            </div>
          </div>

          {/* AYLIK REHBERLİK FORMUNA GÖRE */}
          <div style={{ borderTop: `1px solid ${borderColor}` }}>
            <div style={{ padding: '15px 20px', fontWeight: 'bold' }}>
              Aylık Rehberlik Formuna Göre:
            </div>
          </div>

          {/* METIN ALANLARI */}
          <div
            style={{ padding: '0 20px', lineHeight: '1.8', fontSize: '10px' }}
          >
            <div style={{ marginBottom: '10px' }}>
              İşletmede öğrenim gören öğrencilerin eğitimini olumsuz yönde
              etkileyen hususlar (varsa yazınız):
            </div>
            <div style={{ height: '50px', marginBottom: '15px' }}></div>

            <div style={{ marginBottom: '10px' }}>
              Belirlenen aksaklıklarla ilgili yapılan rehberlik ve alınan
              önlemler:
            </div>
            <div style={{ height: '50px', marginBottom: '15px' }}></div>

            <div style={{ marginBottom: '10px' }}>
              Aylık rehberlik formunda belirtilmesinde yarar görülen hususlar:
            </div>
            <div style={{ height: '50px', marginBottom: '15px' }}></div>
          </div>

          {/* İMZA ALANI - DARALTILMIŞ */}
          <div style={{ borderTop: `1px solid ${borderColor}` }}>
            <div style={{ padding: '15px 20px 40px 20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  fontSize: '10px',
                }}
              >
                <div style={{ textAlign: 'center', flex: 1 }}>
                  İşletme Eğitim Yetkilisi
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <strong>{userFullName}</strong>
                  <br />
                  Koordinatör Öğretmen
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <strong>
                    {schoolInfo?.koordinatorMudurYardimcisi || 'Müdür Yrd.'}
                  </strong>
                  <br />
                  Koordinatör Müdür Yardımcısı
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  fontSize: '9px',
                  marginTop: '8px',
                }}
              >
                <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
                <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
                <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
              </div>
            </div>
          </div>

          {/* AÇIKLAMALAR */}
          <div style={{ borderTop: `1px solid ${borderColor}` }}>
            <div
              style={{
                padding: '10px 20px',
                fontSize: '8px',
                lineHeight: '1.4',
                textAlign: 'justify',
              }}
            >
              <strong>Açıklamalar:</strong> Bu form koordinatör öğretmen
              tarafından her görev için görev haftası başında koordinatör müdür
              yardımcısından alınır. Görev sonrasında okula geldiği gün içinde
              imzaları tamamlamış olarak koordinatör müdür yardımcısına teslim
              edilir. Bu form Aylık Rehberlik Formu'nun doldurulmasında esas
              alınır ve rapora eklenir.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// FORM 4 - DİKEY (Portrait - Haftalık Devam-Devamsızlık)
export const FormTable4 = ({
  company,
  companyStudents,
  selectedWeek,
  companyDay,
  userFullName,
  schoolInfo,
  getDateOfISOWeek,
  currentYear,
  theme,
  dallar,
  alanAdi,
}) => {
  const totalStudents = companyStudents.length;
  const displayCount = Math.min(totalStudents, 15);

  // ⭐ DİNAMİK ÖLÇEKLEME: 8+ öğrenci için
  const pageMargin = displayCount <= 7 ? '0.5cm' : '0.3cm';
  const tableFontSize = displayCount <= 7 ? '7px' : '6px';
  const padding = displayCount <= 7 ? '0.5cm' : '0.2cm';

  // Dinamik satır yüksekliği (her öğrenci 2 satır = S ve Ö)
  let rowHeight;
  if (displayCount <= 7) {
    rowHeight = 18; // Normal yükseklik
  } else {
    const totalHeight = 252; // Toplam alan (7 öğrenci * 18px * 2 satır = 252px)
    rowHeight = Math.floor(totalHeight / (displayCount * 2)); // Her satır için
  }

  const rowCount = Math.max(displayCount, 5); // Minimum 5 öğrenci

  // ⭐ KOORDİNATÖRLÜK GÜNÜNDEN GERİYE 5 İŞ GÜNÜ HESAPLA
  const getWeekDays = () => {
    if (
      !selectedWeek ||
      !companyDay ||
      companyDay === 'Seçilmedi' ||
      companyDay === '-'
    ) {
      return null;
    }

    const weekStart = getDateOfISOWeek(currentYear, selectedWeek);
    const turkishDays = {
      Pazartesi: 0,
      Salı: 1,
      Çarşamba: 2,
      Perşembe: 3,
      Cuma: 4,
    };

    const dayIndex = turkishDays[companyDay];
    if (dayIndex === undefined) return null;

    // Koordinatörlük günü
    const koordinatorlukGunu = new Date(weekStart);
    koordinatorlukGunu.setDate(weekStart.getDate() + dayIndex);

    // Geriye doğru 4 iş günü daha (toplam 5 gün)
    const days = [koordinatorlukGunu]; // Koordinatörlük günü ile başla
    let currentDate = new Date(koordinatorlukGunu);

    for (let i = 0; i < 4; i++) {
      // 4 gün daha geriye git
      do {
        currentDate.setDate(currentDate.getDate() - 1);
      } while (currentDate.getDay() === 0 || currentDate.getDay() === 6); // Cumartesi/Pazar atla

      days.unshift(new Date(currentDate)); // Başa ekle
    }

    // Gün adlarını ve kısa adlarını ekle
    const daysWithNames = days.map((date) => ({
      date: new Date(date),
      dayName: Object.keys(turkishDays).find(
        (key) => turkishDays[key] === date.getDay()
      ),
      shortName: ['PZT', 'SAL', 'ÇAR', 'PER', 'CUM'][date.getDay() - 1],
    }));

    return {
      days: daysWithNames,
      startDate: days[0], // İlk gün (Cuma)
      endDate: koordinatorlukGunu, // Son gün (Koordinatörlük günü)
    };
  };

  const weekInfo = getWeekDays();

  // Tarih formatlama
  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.toLocaleString('tr-TR', { month: 'long' });
    const year = date.getFullYear();
    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`;
  };

  const formatShortDate = (date) => {
    const day = date.getDate();
    const month = date.toLocaleString('tr-TR', { month: 'long' });
    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)}`;
  };

  // Bugünün tarihi
  const today = new Date();
  const formattedToday = `${today.getDate()} / ${
    today.getMonth() + 1
  } / ${today.getFullYear()}`;

  const borderColor = '#000';
  const textColor = '#000';

  return (
    <>
      <style>
        {`
          @media print {
            @page {
              size: A4 landscape;  // ⭐ portrait → landscape
              margin: ${pageMargin};
            }
          }
        `}
      </style>

      <div style={{ padding: padding }}>
        <div
          style={{
            width: '100%',
            maxWidth: '1100px', // ⭐ 750px → 1100px
            margin: '0 auto',
            fontSize: tableFontSize,
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
            padding: '15px',
            pageBreakAfter: 'always',
          }}
        >
          {/* SATIR 1: OKUL ADI */}
          <div
            style={{
              textAlign: 'center',
              marginBottom: '8px',
              fontSize: '12px',
              fontWeight: 'bold',
            }}
          >
            {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'}
          </div>

          {/* SATIR 2-3: BAŞLIKLAR */}
          <div
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '12px',
              marginBottom: '8px',
              lineHeight: '1.3',
              borderBottom: `1px solid ${borderColor}`,
              paddingBottom: '8px',
            }}
          >
            ÖĞRENCİLERİN İŞLETMELERDE MESLEKİ EĞİTİMİ
            <br />
            HAFTALIK DEVAM - DEVAMSIZLIK BİLDİRİM ÇİZELGESİ
          </div>

          {/* SATIR 4-8: BİLGİLER */}
          <div style={{ marginBottom: '10px', fontSize: '14px' }}>
            <div style={{ marginBottom: '6px' }}>
              <strong>İŞLETME ADI:</strong> {company.ad}
            </div>
            <div style={{ marginBottom: '6px' }}>
              <strong>İŞLETME TEL.:</strong> {company.telefon || '-'}{' '}
              &nbsp;&nbsp;&nbsp;&nbsp;
              <strong>İŞLETME ADRESİ:</strong> {company.adres}
            </div>
            <div style={{ marginBottom: '6px' }}>
              <strong>AİT OLDUĞU TARİH ARALIĞI:</strong>{' '}
              {weekInfo
                ? `${formatShortDate(weekInfo.startDate)} - ${formatShortDate(
                    weekInfo.endDate
                  )}`
                : '-'}
            </div>
            <div>
              {' '}
              {/* ⭐ BELGE TARİHİ KALDIRILDI */}
              <strong>KOORDİNATÖRLÜK GÜNÜ:</strong>{' '}
              {weekInfo ? formatDate(weekInfo.endDate) : '-'}
            </div>
          </div>

          {/* TABLO */}
          <table
            style={{
              width: '100%',
              fontSize: '7px',
              borderCollapse: 'collapse',
              color: textColor,
              marginBottom: '10px',
            }}
          >
            <tbody>
              {/* SATIR 9: ÖĞRENCİNİN + GÜN BAŞLIKLARI */}
              <tr>
                <td
                  colSpan={3}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  ÖĞRENCİNİN
                </td>
                <td
                  rowSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '8%',
                  }}
                >
                  GÜNLER
                </td>
                {weekInfo &&
                  weekInfo.days.map((day, index) => (
                    <td
                      key={index}
                      rowSpan={2}
                      style={{
                        border: `1px solid ${borderColor}`,
                        padding: '4px',
                        fontWeight: 'bold',
                        textAlign: 'center',
                        width: '4%',
                        lineHeight: '1.3',
                      }}
                    >
                      <div>{day.shortName}</div> {/* ⭐ GÜN ADI */}
                      <div style={{ fontSize: '6px', fontWeight: 'normal' }}>
                        {' '}
                        {/* ⭐ TARİH */}
                        {String(day.date.getDate()).padStart(2, '0')}/
                        {String(day.date.getMonth() + 1).padStart(2, '0')}
                      </div>
                    </td>
                  ))}
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  TOPLAM
                </td>
              </tr>

              {/* SATIR 10: NO, ADI SOYADI, ALAN/DALI, ÖZÜRLÜ, ÖZÜRSÜZ */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '6%',
                  }}
                >
                  NO
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '22%',
                  }}
                >
                  ADI SOYADI
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    width: '22%',
                  }}
                >
                  ALAN/ DALI
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '3px',
                    textAlign: 'center',
                    fontSize: '6px',
                    fontWeight: 'bold',
                    width: '6%',
                  }}
                >
                  ÖZÜRLÜ
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '3px',
                    textAlign: 'center',
                    fontSize: '6px',
                    fontWeight: 'bold',
                    width: '6%',
                  }}
                >
                  ÖZÜRSÜZ
                </td>
              </tr>

              {/* ÖĞRENCİ SATIRLARI - HER ÖĞRENCİ 2 SATIR (S ve Ö için) */}
              {[...Array(rowCount)].map((_, index) => {
                const student = companyStudents[index];
                const dal = student
                  ? dallar?.find((d) => d.id === student.dalId)
                  : null;
                const alanDal = student
                  ? alanAdi && dal
                    ? `${alanAdi} - ${dal.ad}`
                    : alanAdi || dal?.ad || '-'
                  : '';

                return (
                  <React.Fragment key={index}>
                    {/* İLK SATIR (S) */}
                    <tr style={{ height: `${rowHeight}px` }}>
                      <td
                        rowSpan={2}
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px', // ⭐ 3px → 1px
                          textAlign: 'center',
                          fontSize: '11px', // ⭐ 8px → 11px
                          fontWeight: 'bold',
                        }}
                      >
                        {student?.numara || ''}
                      </td>
                      <td
                        rowSpan={2}
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px 3px', // ⭐ 3px → 1px 3px
                          fontSize: '11px', // ⭐ 8px → 11px
                          fontWeight: 'bold',
                        }}
                      >
                        {student ? `${student.ad} ${student.soyad}` : ''}
                      </td>
                      <td
                        rowSpan={2}
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px 2px', // ⭐ 3px → 1px 2px
                          textAlign: 'center',
                          fontSize: '9px', // ⭐ 7px → 9px
                        }}
                      >
                        {alanDal}
                      </td>
                      <td
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px', // ⭐ 2px → 1px
                          textAlign: 'center',
                          fontSize: '8px', // ⭐ 7px → 8px
                          fontWeight: 'bold',
                        }}
                      >
                        S
                      </td>
                      {/* PZT-CUM için S */}
                      {[1, 2, 3, 4, 5].map((day) => (
                        <td
                          key={day}
                          style={{
                            border: `1px solid ${borderColor}`,
                            padding: '1px', // ⭐ 2px → 1px
                          }}
                        ></td>
                      ))}
                      <td
                        rowSpan={2}
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px', // ⭐ 3px → 1px
                        }}
                      ></td>
                      <td
                        rowSpan={2}
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px', // ⭐ 3px → 1px
                        }}
                      ></td>
                    </tr>

                    {/* İKİNCİ SATIR (Ö) */}
                    <tr style={{ height: `${rowHeight}px` }}>
                      <td
                        style={{
                          border: `1px solid ${borderColor}`,
                          padding: '1px', // ⭐ 2px → 1px
                          textAlign: 'center',
                          fontSize: '8px', // ⭐ 7px → 8px
                          fontWeight: 'bold',
                        }}
                      >
                        Ö
                      </td>
                      {/* PZT-CUM için Ö */}
                      {[1, 2, 3, 4, 5].map((day) => (
                        <td
                          key={day}
                          style={{
                            border: `1px solid ${borderColor}`,
                            padding: '1px', // ⭐ 2px → 1px
                          }}
                        ></td>
                      ))}
                    </tr>
                  </React.Fragment>
                );
              })}

              {/* ALT BÖLÜM - TABLO İÇİNDE */}

              {/* SATIR 1: İMZA VE SEMBOLLER */}
              <tr>
                {/* SOL: İŞLETME YETKİLİSİ - NO + ADI SOYADI (2 sütun) */}
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '8px',
                    fontSize: '7px',
                    textAlign: 'center',
                    verticalAlign: 'top',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 'bold',
                      fontSize: '8px',
                      marginBottom: '40px',
                    }}
                  >
                    İŞLETME YETKİLİSİ
                  </div>
                  <div style={{ fontSize: '8px' }}>İMZA / KAŞE</div>
                </td>

                {/* ORTA: İNCELENDİ */}
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '8px',
                    fontSize: '7px',
                    textAlign: 'center',
                    verticalAlign: 'top',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 'bold',
                      fontSize: '8px',
                      marginBottom: '4px',
                    }}
                  >
                    İNCELENDİ
                  </div>
                  <div style={{ marginBottom: '4px', fontSize: '8px' }}>
                    ….. / ….. / …..
                  </div>
                  <div style={{ marginBottom: '20px', fontSize: '8px' }}>
                    {schoolInfo?.koordinatorMudurYardimcisi || 'Müdür Yrd.'}
                  </div>
                  <div style={{ fontSize: '8px' }}>
                    KOORDİNATÖR MÜDÜR YARDIMCISI
                  </div>
                </td>

                {/* SAĞ: SEMBOLLER - PZT + SAL + ÇAR + PER + CUM + 2 TOPLAM (7 sütun) */}
                <td
                  colSpan={7}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '8px',
                    fontSize: '7px',
                    verticalAlign: 'top',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 'bold',
                      marginBottom: '6px',
                      fontSize: '8px',
                    }}
                  >
                    DEVAMSIZLIĞIN GÖSTERİLECEĞİ SEMBOLLER
                  </div>
                  <div
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                  >
                    <div style={{ flex: '0 0 48%' }}>(D) ÖZÜRSÜZ DEVAMSIZ</div>
                    <div style={{ flex: '0 0 48%' }}>(S) SABAHTAN DEVAMSIZ</div>
                    <div style={{ flex: '0 0 48%' }}>
                      (Ö) ÖĞLEDEN SONRA DEVAMSIZ
                    </div>
                    <div style={{ flex: '0 0 48%' }}>(İ) İZİNLİ</div>
                    <div style={{ flex: '0 0 48%' }}>(R) RAPORLU</div>
                    <div style={{ flex: '0 0 48%' }}>(H) HASTA SEVKLİ</div>
                    <div style={{ flex: '0 0 48%' }}>(T) RESMİ TATİL</div>
                  </div>
                </td>
              </tr>

              {/* SATIR 2: AÇIKLAMA 1 */}
              <tr>
                <td
                  colSpan={11}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontSize: '6px',
                    lineHeight: '1.3',
                  }}
                >
                  Bu çizelge, işletme tarafından tutulacak, öğrencinin işletmede
                  bulunması gereken günlere ait devamsızlık durumları ilgili
                  sütunda, yukarıda gösterilen uygun sembolle belirlenecektir.
                </td>
              </tr>

              {/* SATIR 3: AÇIKLAMA 2 */}
              <tr>
                <td
                  colSpan={11}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontSize: '6px',
                    lineHeight: '1.3',
                  }}
                >
                  (İ) (H) (R) sembolleri ile gösterilen devamsızlıklar toplamı
                  özürlü devamsızlık sütununa yazılacaktır.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

// ====================================
// AYLIK DEĞERLENDİRME FORMLARI
// ====================================

// FORM 1 - AYLIK DEĞERLENDİRME
export const MonthlyEvaluationForm1 = ({
  company,
  answers,
  userFullName,
  schoolInfo,
  theme,
}) => {
  const borderColor = '#000';
  const textColor = '#000';

  return (
    <div style={{ padding: '1cm', pageBreakAfter: 'always' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          fontSize: '12px', // ⭐ 10px → 12px
          fontFamily: 'Arial, sans-serif',
          color: textColor,
        }}
      >
        <table
          style={{
            width: '100%',
            fontSize: '11px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
            borderCollapse: 'collapse',
          }}
        >
          <tbody>
            {/* BAŞLIK */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  fontWeight: 'bold',
                  padding: '8px',
                  fontSize: '12px',
                }}
              >
                {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'} MÜDÜRLÜĞÜ
                <br />
                AYLIK DEĞERLENDİRME FORMU - 1
              </td>
            </tr>

            {/* İŞLETME BİLGİLERİ */}
            <tr>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  width: '30%',
                }}
              >
                İşletme Adı:
              </td>
              <td
                style={{ border: `1px solid ${borderColor}`, padding: '4px' }}
              >
                {company.ad}
              </td>
            </tr>

            {/* A BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                A. Mesleki ve Teknik Eğitim Yönetmeliği ile İlgili Konular
              </td>
            </tr>
            {[
              {
                key: 'a1',
                text: '1. Usta öğretici / eğitici personelin yıllık eğitim planı (Gelişim Tablosu) var mı? Uyguluyor mu? Öğrencilere sürekli aynı işlem mi, rotasyona göre mi eğitim yaptırılıyor?',
              },
              {
                key: 'a2',
                text: '2. Eğitici personelin sorumlu olduğu öğrenci grubu sayısı Mesleki ve Teknik Eğitim Yönetmeliğinin 192. Maddesine uygun mu?',
              },
              {
                key: 'a3',
                text: '3. Mesleki eğitimi konusunda koordinatör tarafından eğitici personele yapılan rehberlik ve konusu',
              },
              {
                key: 'a4',
                text: '4. Eğitici personelin geliştirme ve uyum kursuna ihtiyacı var mı?',
              },
              {
                key: 'a5',
                text: '5. Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor mu?',
              },
              {
                key: 'a6',
                text: '6. Öğrencilere 3308 Sayılı Kanunun 25. Maddesine göre aylık ücret ödeniyor mu?',
              },
              {
                key: 'a7',
                text: '7. Meslek Eğitimi, çalışma saatlerinde yapılıyor mu?',
              },
              {
                key: 'a8',
                text: '8. İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor ve gerekli tedbirler alınıyor mu?',
              },
              {
                key: 'a9',
                text: '9. Öğrenciler disiplin, kılık-kıyafet ve işletmenin kurallarına uyuyor mu?',
              },
              {
                key: 'a10',
                text: '10. Öğrencilerin telafi eğitimine alınması gerekiyor mu? Gerekiyorsa hangi konularda telafi eğitimi uygulanmalı?',
              },
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* B BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                B. Eğitici Personelle İlgili Konular
              </td>
            </tr>
            {[
              {
                key: 'b1',
                text: '1. İşletmenin meslek eğitimi ile görevli personelin usta öğreticilik belgesi var mı?',
              },
              {
                key: 'b2',
                text: '2. Öğrencilerin günlük çalışmaları yıllık eğitim planına uygun olarak planlanmış mı?',
              },
              {
                key: 'b3',
                text: '3. Öğrenci devam durumu günlük olarak takip ediliyor mu?',
              },
              {
                key: 'b4',
                text: '4. Mesleki eğitimi çalışmaları puanla değerlendiriliyor mu?',
              },
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* C BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                C. İşletme İle İlgili Konular
              </td>
            </tr>
            {[
              {
                key: 'c1',
                text: '1. İşletme meslek eğitimi, yıllık çalışma takvimine uygun olarak sürdürülüyor mu?',
              },
              {
                key: 'c2',
                text: '2. İşletmelerde meslek eğitiminin mevzuata göre sürdürülmesi ile ilgili gerekli tedbirler alınıyor mu? (Mesleki ve Teknik Eğitim Yönetmeliği Madde 196)',
              },
              {
                key: 'c3',
                text: '3. Okul, öğretim programlarını (Gelişim Tablosu) işletmeye verdi mi?',
              },
              {
                key: 'c4',
                text: '4. Öğrenciler için gelişim tablosu uygulanıyor mu?',
              },
              {
                key: 'c5',
                text: '5. İşletme yetkililerinin meslek eğitiminin uygulanışı ve öğretim programları konusundaki görüş ve önerileri',
              },
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* D BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                D. Açıklanması Gereken Diğer Hususlar
              </td>
            </tr>
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '8px',
                  minHeight: '60px',
                }}
              >
                {answers.d1 || ''}
              </td>
            </tr>

            {/* İMZA */}
            <tr>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <strong>Koordinatör Öğretmen</strong>
                <br />
                {userFullName}
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <strong>Koordinatör Müdür Yardımcısı</strong>
                <br />
                {schoolInfo?.koordinatorMudurYardimcisi || ''}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// FORM 2 - AYLIK DEĞERLENDİRME
export const MonthlyEvaluationForm2 = ({
  company,
  answers,
  userFullName,
  schoolInfo,
  theme,
}) => {
  const borderColor = '#000';
  const textColor = '#000';

  return (
      <div style={{ padding: '1cm', pageBreakAfter: 'always' }}>
        <div
          style={{
            width: '100%',
            maxWidth: '100%',
            margin: '0 auto',
            fontSize: '12px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
          }}
        >
        <table
          style={{
            width: '100%',
            fontSize: '11px',
            fontFamily: 'Arial, sans-serif',
            color: textColor,
            border: `2px solid ${borderColor}`,
            borderCollapse: 'collapse',
          }}
        >
          <tbody>
            {/* BAŞLIK */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  textAlign: 'center',
                  fontWeight: 'bold',
                  padding: '8px',
                  fontSize: '12px',
                }}
              >
                {schoolInfo?.okulAdi?.toUpperCase() || 'OKUL ADI'} MÜDÜRLÜĞÜ
                <br />
                AYLIK DEĞERLENDİRME FORMU - 2
              </td>
            </tr>

            {/* İŞLETME BİLGİLERİ */}
            <tr>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  width: '30%',
                }}
              >
                İşletme Adı:
              </td>
              <td
                style={{ border: `1px solid ${borderColor}`, padding: '4px' }}
              >
                {company.ad}
              </td>
            </tr>

            {/* A BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                A. İlgili Yönetmeliklere göre Okutulması Gereken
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
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* B BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                B. Eğitici Personelle ilgili konular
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
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* C BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                C. İşletme ile ilgili konular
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
            ].map((q) => (
              <tr key={q.key}>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  <strong>{q.text}</strong>
                  <br />
                  <span style={{ fontSize: '9px' }}>
                    {answers[q.key] || ''}
                  </span>
                </td>
              </tr>
            ))}

            {/* D BÖLÜMÜ */}
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  backgroundColor: '#f0f0f0',
                }}
              >
                D. Açıklanması gereken diğer hususlar
              </td>
            </tr>
            <tr>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '8px',
                  minHeight: '60px',
                }}
              >
                {answers.d1 || ''}
              </td>
            </tr>

            {/* İMZA */}
            <tr>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <strong>Koordinatör Öğretmen</strong>
                <br />
                {userFullName}
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '20px',
                  textAlign: 'center',
                }}
              >
                <strong>Koordinatör Müdür Yardımcısı</strong>
                <br />
                {schoolInfo?.koordinatorMudurYardimcisi || ''}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export {
  FormTable,
  FormTable2,
  FormTable3,
  FormTable4,
  MonthlyEvaluationForm1, // ⭐ YENİ
  MonthlyEvaluationForm2, // ⭐ YENİ
};
