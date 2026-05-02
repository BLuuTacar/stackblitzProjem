import React, { useState, useEffect } from 'react';

// ✅ ANA COMPONENT
const FormAyarlariModule = ({
  theme,
  fontSize,
  onBack,
  showToast,
  students,
  businessCompanies,
  coordinators,
  dallar,
  userInfo,
  schoolInfo,
  initialTab, // ✅ YENİ PROP
}) => {
  // Ana sekmeler: 'gunluk' veya 'aylik'
  const [activeTab, setActiveTab] = useState(initialTab || 'gunluk'); // ✅ initialTab kullanıldı

  // initialTab değişirse tab'ı güncelle
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Günlük Görev Formu - Alt sekme
  const [gunlukFormType, setGunlukFormType] = useState(() => {
    const saved = localStorage.getItem('koordinatorlukFormType');
    return saved || 'form1';
  });

  // Aylık Değerlendirme Formu - Alt sekme
  const [aylikFormType, setAylikFormType] = useState(() => {
    const saved = localStorage.getItem('evaluationFormType');
    return saved || 'form1';
  });

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          tabActive: 'bg-blue-600 text-white',
          tabInactive: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
          subTabActive: 'bg-green-600 text-white',
          subTabInactive: 'bg-gray-100 text-gray-600 hover:bg-gray-200',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          tabActive: 'bg-blue-600 text-white',
          tabInactive: 'bg-gray-700 text-gray-300 hover:bg-gray-600',
          subTabActive: 'bg-green-600 text-white',
          subTabInactive: 'bg-gray-700 text-gray-400 hover:bg-gray-600',
        };

  const handleSave = () => {
    // Günlük form ayarları
    localStorage.setItem('koordinatorlukFormType', gunlukFormType);

    // Aylık form ayarları
    localStorage.setItem('evaluationFormType', aylikFormType);
    localStorage.setItem('includeEvaluationForm', 'true');

    showToast('✅ Form ayarları kaydedildi!');
    onBack();
  };

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* BAŞLIK */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className={`flex items-center gap-2 px-4 py-2 rounded ${t.buttonSecondary}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          Geri
        </button>
        <h1
          className={`font-bold ${t.text} flex-1 text-center`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          ⚙️ Form Ayarları
        </h1>
        <button
          onClick={handleSave}
          className={`px-4 py-2 rounded ${t.button}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          Kaydet
        </button>
      </div>

      {/* ANA SEKMELER */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('gunluk')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'gunluk' ? t.tabActive : t.tabInactive
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          📋 Günlük Görev Formu
        </button>
        <button
          onClick={() => setActiveTab('aylik')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'aylik' ? t.tabActive : t.tabInactive
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          📊 Aylık İşletme Değerlendirme Formu
        </button>
      </div>

      {/* ===== GÜNLÜK GÖREV FORMU SEKMESİ ===== */}
      {activeTab === 'gunluk' && (
        <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
          <h2
            className={`font-bold ${t.text} mb-6`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            Kullanacağınız Günlük Formu Tipini Seçin:
          </h2>

          {/* ALT SEKMELER - Form 1 / Form 2 / Form 3 / Form 4 */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setGunlukFormType('form1')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                gunlukFormType === 'form1' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 1
            </button>
            <button
              onClick={() => setGunlukFormType('form2')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                gunlukFormType === 'form2' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 2
            </button>
            <button
              onClick={() => setGunlukFormType('form3')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                gunlukFormType === 'form3' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 3
            </button>
            <button
              onClick={() => setGunlukFormType('form4')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                gunlukFormType === 'form4' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 4
            </button>
          </div>

          {/* ÖNİZLEME ALANI */}
          <div className={`border ${t.border} rounded-lg p-4`}>
            {/* FORM 1 ÖNİZLEMESİ */}
            {gunlukFormType === 'form1' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 1 - Yatay (Landscape)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Klasik koordinatörlük formu - geniş tablo formatı
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(2)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewFormTable theme={theme} />
                  </div>
                </div>
              </div>
            )}

            {/* FORM 2 ÖNİZLEMESİ */}
            {gunlukFormType === 'form2' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 2 - Dikey (Portrait)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Kompakt koordinatörlük formu - dar tablo formatı
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(2.2)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewFormTable2 theme={theme} />
                  </div>
                </div>
              </div>
            )}

            {/* FORM 3 ÖNİZLEMESİ */}
            {gunlukFormType === 'form3' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 3 - Yatay (Landscape)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Günlük rehberlik görev formu - basit yapı
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(2)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewFormTable3 theme={theme} />
                  </div>
                </div>
              </div>
            )}
            {/* FORM 4 ÖNİZLEMESİ */}
            {gunlukFormType === 'form4' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 4 - Dikey (Portrait)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Haftalık devam-devamsızlık bildirim çizelgesi
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(1.8)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewFormTable4 theme={theme} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== AYLIK İŞLETME DEĞERLENDİRME FORMU SEKMESİ ===== */}
      {activeTab === 'aylik' && (
        <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
          <h2
            className={`font-bold ${t.text} mb-6`}
            style={{ fontSize: `${fontSize + 2}px` }}
          >
            Kullanacağınız Aylık İşletme Değerlendirme Formu Tipini Seçin:
          </h2>

          {/* ALT SEKMELER - Form 1 / Form 2 */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setAylikFormType('form1')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                aylikFormType === 'form1' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 1
            </button>
            <button
              onClick={() => setAylikFormType('form2')}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                aylikFormType === 'form2' ? t.subTabActive : t.subTabInactive
              }`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              Form 2
            </button>
          </div>

          {/* ÖNİZLEME ALANI */}
          <div className={`border ${t.border} rounded-lg p-4`}>
            {/* AYLIK FORM 1 ÖNİZLEMESİ */}
            {aylikFormType === 'form1' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 1 - Tek Tablo (Dikey)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Tüm bilgiler tek tabloda toplanmıştır
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(1.8)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewEvaluationForm1 theme={theme} />
                  </div>
                </div>
              </div>
            )}

            {/* AYLIK FORM 2 ÖNİZLEMESİ */}
            {aylikFormType === 'form2' && (
              <div>
                <div
                  className={`${t.text} font-semibold mb-2`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Form 2 - İki Tablo (Dikey)
                </div>
                <div
                  className={t.textSecondary}
                  style={{ fontSize: `${fontSize - 2}px` }}
                >
                  Bilgiler iki ayrı tabloda gösterilir
                </div>
                <div
                  className="mt-4 border rounded-lg overflow-y-auto bg-white dark:bg-gray-800"
                  style={{ maxHeight: '1000px', overflowX: 'hidden' }}
                >
                  <div
                    style={{
                      transform: 'scale(1.8)',
                      transformOrigin: 'top center',
                      padding: '50px 0',
                    }}
                  >
                    <PreviewEvaluationForm2 theme={theme} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* BİLGİLENDİRME */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p
              className={`${t.text} font-semibold mb-2`}
              style={{ fontSize: `${fontSize}px` }}
            >
              💡 Yazdırma Sırası
            </p>
            <ul
              className={`${t.textSecondary} space-y-1 ml-4`}
              style={{ fontSize: `${fontSize - 1}px` }}
            >
              <li>• Sayfa 1: Devamsızlık Formu (Yatay - Landscape)</li>
              <li>• Sayfa 2: Değerlendirme Formu (Dikey - Portrait)</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormAyarlariModule;

// ========== ÖNİZLEME FORM COMPONENT'LERİ - TAM GÖRÜNÜM ==========

export const PreviewFormTable = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <table
        style={{
          width: '100%',
          maxWidth: '600px',
          margin: '0 auto',
          fontSize: '10px',
          fontFamily: 'Arial, sans-serif',
          color: textColor,
          border: `2px solid ${borderColor}`,
          borderCollapse: 'collapse',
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
                fontSize: '11px',
              }}
            >
              OKUL ADI MÜDÜRLÜĞÜ ÇIRAK ÖĞRENCİLER İÇİN ÖĞRETMEN GÖREV FORMU
            </td>
          </tr>

          {/* İŞ YERİNİN BİLGİLERİ */}
          <tr>
            <td
              rowSpan={3}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontWeight: 'bold',
              }}
            >
              İş Yerinin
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
                border: `2px solid ${borderColor}`,
                padding: '2px',
                fontSize: '12px',
                textAlign: 'center',
                color: '#999',
              }}
            >
              İşletme Adı
            </td>
            <td
              rowSpan={2}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '4px',
                fontSize: '8px',
                lineHeight: '1.2',
                fontWeight: 'bold',
              }}
            >
              İŞLETMELERDE MESLEK EĞİTİMİ GÖREVİNİN YERİNE GETİRİLMESİNDE
              UYULACAK ESASLAR
            </td>
          </tr>
          <tr>
            <td
              colSpan={2}
              style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
            >
              Adresi
            </td>
            <td
              colSpan={5}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                textAlign: 'center',
                color: '#999',
              }}
            >
              İşletme Adresi
            </td>
          </tr>
          <tr>
            <td
              colSpan={2}
              style={{ border: `2px solid ${borderColor}`, padding: '2px' }}
            >
              Telefon No
            </td>
            <td
              colSpan={2}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                textAlign: 'center',
                color: '#999',
              }}
            >
              Telefon
            </td>
            <td style={{ border: `2px solid ${borderColor}`, padding: '2px' }}>
              Faks No
            </td>
            <td
              colSpan={2}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                textAlign: 'center',
                color: '#999',
              }}
            >
              Faks
            </td>
            <td
              rowSpan={39}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '6px',
                fontSize: '6px',
                lineHeight: '1.1',
                verticalAlign: 'top',
              }}
            >
              1- İşletmelerde yapılan pratik eğitim ile merkez/kurumda verilen
              teorik eğitimler birbirlerini tamamlayacak şekilde planlı olarak
              yürütülmesi...
              <br />
              <br />
              2- İşletmelerde meslekî eğitim çalışmalarında görevli
              öğretmenlerin çırak öğrencilere; a) İş yerindeki yanlış, eksik
              davranış ve çalışmaların düzeltilmesi...
              <br />
              <br />
              3- Pratik eğitim konularında usta öğreticilerle gerekli iş birliği
              ve rehberlik yapılacaktır.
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
              6- İl Meslekî Eğitim Kurulunun tespit ettiği esaslara uyulacaktır.
              <br />
              <br />
              <strong>
                İŞLETMELERDE MESLEK EĞİTİMİ GÖREVİNDE YAPILACAK ÇALIŞMALAR
              </strong>
              <br />
              <br />
              <strong>Çalışma Konuları - Çalışma Dönemi</strong>
              <br />
              1- Pratik eğitim programa hakkında bilgilendirme (Ekim-Kasım Ayı)
              <br />
              2- Çalışma takvimi hakkında bilgilendirme (Ekim Ayı)
              <br />
              3- İş yeri sahibine öğrenci ile ilgili bilgi alacağı Md.Yrd. ve
              Öğretmeni hakkında bilgilendirme (Ekim Ayı)
              <br />
              4- Okuldaki tören ve kutlamalara öğrencilerin katılımı hakkında
              bilgilendirme (Sürekli)
              <br />
              5- Kalfalık-Ustalık sınav tarihleri ve müracaatları hakkında
              bilgilendirme (Sürekli)
              <br />
              6- Pratik Eğitimi Değerlendirme Formu hakkında bilgilendirme
              (Mayıs)
              <br />
              7- Öğrenci kayıt tarihleri hakkında bilgilendirme (Sürekli)
              <br />
              8- Pratik eğitim aylık devam çizelgesi hakkında bilgilendirme
              (Sürekli)
              <br />
              9- Ustalık eğitim kurslara hakkında bilgilendirme (Sürekli)
              <br />
              10- Usta öğretici kursları hakkında bilgilendirme (Sürekli)
              <br />
              11- Öğrencinin teorik eğitime devam-devamsızlığı hakkında
              bilgilendirme (Sürekli)
              <br />
              12- İş Sağlığı ve Güvenliği (İSG) hakkında bilgilendirme (Sürekli)
              <br />
              <br />
              <div style={{ textAlign: 'right', fontSize: '7px' }}>Form A4</div>
            </td>
          </tr>

          {/* USTA ÖĞRETİCİ */}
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
          <tr>
            <td style={{ border: `1px solid ${borderColor}`, padding: '2px' }}>
              Adı, Soyadı
            </td>
            <td
              colSpan={2}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '2px',
                textAlign: 'center',
                color: '#999',
              }}
            >
              Usta Öğretici Adı
            </td>
            <td
              colSpan={5}
              rowSpan={2}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '10px',
                fontSize: '8px',
              }}
            >
              İmza ve Kaşesi
            </td>
          </tr>
          <tr>
            <td style={{ border: `1px solid ${borderColor}`, padding: '2px' }}>
              Unvanı
            </td>
            <td
              colSpan={2}
              style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
            >
              Usta Öğretici
            </td>
          </tr>

          {/* ÖĞRENCİNİN */}
          <tr>
            <td
              colSpan={8}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
              }}
            >
              Öğrencinin
            </td>
          </tr>
          <tr>
            <td
              colSpan={2}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                fontSize: '9px',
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
                fontSize: '9px',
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
                fontSize: '9px',
              }}
            >
              Okul No
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                fontSize: '9px',
              }}
            >
              Açıklama
            </td>
          </tr>

          {/* ÖĞRENCİ SATIRLARI */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <tr key={i} style={{ height: '24px' }}>
              <td
                colSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '11px',
                  textAlign: 'center',
                  color: '#999',
                }}
              >
                Öğrenci Adı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '11px',
                  color: '#999',
                }}
              >
                Sınıf
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '11px',
                  color: '#999',
                }}
              >
                No
              </td>
              <td
                colSpan={4}
                style={{ border: `2px solid ${borderColor}`, padding: '2px' }}
              ></td>
            </tr>
          ))}

          {/* ÇIRAK SAYISI */}
          <tr style={{ height: '18px' }}>
            <td
              colSpan={4}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '9px',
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
              style={{ border: `2px solid ${borderColor}`, padding: '2px' }}
            ></td>
          </tr>

          {/* BİLGİLER BAŞLIĞI */}
          <tr>
            <td
              colSpan={8}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                fontSize: '9px',
              }}
            >
              İş Yeri ve Öğrenci Hakkındaki Bilgiler (İlgili Kutuyu İşaretleyin)
            </td>
          </tr>

          {/* CHECKBOX'LAR */}
          <tr>
            <td
              colSpan={4}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '2px',
                fontSize: '9px',
              }}
            >
              ☐ Öğrenci pratik eğitimini sürdürmektedir
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                fontSize: '9px',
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
                fontSize: '9px',
              }}
            >
              ☐ Öğrenci işyerinden ayrılmıştır
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                fontSize: '9px',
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
                fontSize: '9px',
              }}
            >
              ☐ İşveren olmadığı için imza ve görüş alınmadı
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '2px',
                fontSize: '9px',
              }}
            >
              ☐ Diğer hususlar
            </td>
          </tr>

          {/* GÖRÜŞ VE GÖZLEMLER */}
          <tr>
            <td
              colSpan={4}
              rowSpan={2}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
                lineHeight: '1.2',
                verticalAlign: 'top',
              }}
            >
              Pratik eğitimin konusu ile İş Sağlığı ve Güvenliği (İSG)
              konularındaki öğretmenin görüş ve gözlemleri:
              <div style={{ height: '50px', marginTop: '4px' }}></div>
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '4px',
                textAlign: 'center',
                fontSize: '9px',
                lineHeight: '1.2',
                verticalAlign: 'top',
              }}
            >
              Usta öğreticinin görüş, gözlem ve önerileri varsa yazınız:
              <div style={{ height: '30px', marginTop: '4px' }}></div>
            </td>
          </tr>
          <tr>
            <td
              colSpan={2}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '9px',
              }}
            >
              ☐ Var
            </td>
            <td
              colSpan={2}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '9px',
              }}
            >
              ☐ Yok
            </td>
          </tr>

          {/* ÇALIŞMA SAATLERİ */}
          <tr>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '9px',
              }}
            >
              İş yerinde İşletmedeki Mesleki Eğitim Çalışmalarına
            </td>
            <td
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '8px',
              }}
            >
              Başlama Saati
            </td>
            <td
              style={{ border: `1px solid ${borderColor}`, padding: '2px' }}
            ></td>
            <td
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '8px',
              }}
            >
              Bitiş Saati
            </td>
            <td
              style={{ border: `2px solid ${borderColor}`, padding: '2px' }}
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
                fontSize: '10px',
                fontWeight: 'bold',
              }}
            >
              Koordinatörlük Günü
            </td>
            <td
              colSpan={4}
              rowSpan={3}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '9px',
                verticalAlign: 'top',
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
                padding: '6px',
                fontSize: '10px',
                color: '#999',
              }}
            >
              Koordinatörlük Tarihi
            </td>
          </tr>
          <tr>
            <td
              colSpan={4}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontSize: '9px',
              }}
            >
              Evrak Teslim Tarihi
            </td>
          </tr>

          {/* TARİHLER */}
          <tr>
            <td
              colSpan={4}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '11px',
              }}
            >
              ….. / ……. / ……....
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '11px',
              }}
            >
              ….. / ……. / ……....
            </td>
          </tr>

          {/* İMZALAR */}
          <tr>
            <td
              colSpan={4}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '11px',
                color: '#999',
              }}
            >
              Öğretmen Adı Soyadı
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '11px',
                color: '#999',
              }}
            >
              Müdür Yardımcısı
            </td>
          </tr>

          {/* ALT BAŞLIKLAR */}
          <tr>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Meslek Dersi (Koordinatör) Öğretmeni
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Koordinatör Müdür Yrd.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export const PreviewFormTable2 = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <table
        style={{
          width: '100%',
          maxWidth: '450px',
          margin: '0 auto',
          fontSize: '9px',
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
              colSpan={14}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                fontWeight: 'bold',
                padding: '8px',
                fontSize: '11px',
              }}
            >
              OKUL ADI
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

          {/* BÖLÜM BAŞLIKLARI */}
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
                border: `2px solid ${borderColor}`,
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
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                width: '40px',
              }}
            >
              Sıra
            </td>
            <td
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                width: '40px',
              }}
            >
              No
            </td>
            <td
              colSpan={3}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
              }}
            >
              Adı Soyadı
            </td>
            <td
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                width: '40px',
              }}
            >
              Sınıf
            </td>
            <td
              colSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
              }}
            >
              İşletme Adı Unvanı
            </td>
            <td
              colSpan={3}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
              }}
            >
              Adresi
            </td>
            <td
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '2px',
                fontWeight: 'bold',
                width: '80px',
              }}
            >
              Telefonu
            </td>
          </tr>

          {/* ÖĞRENCİ SATIRLARI */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <tr key={i} style={{ height: '35px' }}>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '10px',
                  color: '#999',
                }}
              >
                {i + 1}
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '10px',
                  color: '#999',
                }}
              >
                No
              </td>
              <td
                colSpan={3}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '2px',
                  fontSize: '10px',
                  textAlign: 'center',
                  color: '#999',
                }}
              >
                Öğrenci Adı
              </td>
              <td
                style={{
                  border: `1px solid ${borderColor}`,
                  textAlign: 'center',
                  padding: '2px',
                  fontSize: '10px',
                  color: '#999',
                }}
              >
                Sınıf
              </td>
              {i === 0 && (
                <>
                  <td
                    colSpan={4}
                    rowSpan={8}
                    style={{
                      border: `2px solid ${borderColor}`,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      fontSize: '13px',
                      padding: '10px',
                      color: '#999',
                    }}
                  >
                    İşletme Adı
                  </td>
                  <td
                    colSpan={3}
                    rowSpan={8}
                    style={{
                      border: `1px solid ${borderColor}`,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      fontSize: '11px',
                      padding: '10px',
                      color: '#999',
                    }}
                  >
                    İşletme Adresi
                  </td>
                  <td
                    rowSpan={8}
                    style={{
                      border: `2px solid ${borderColor}`,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      fontSize: '12px',
                      padding: '10px',
                      color: '#999',
                    }}
                  >
                    Telefon
                  </td>
                </>
              )}
            </tr>
          ))}

          {/* ÇIRAK SAYISI */}
          <tr>
            <td
              colSpan={6}
              style={{
                border: `2px solid ${borderColor}`,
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
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '9px',
                verticalAlign: 'bottom',
              }}
            >
              <div style={{ height: '40px' }}></div>
              <div
                style={{ marginBottom: '4px', fontSize: '10px', color: '#999' }}
              >
                Usta Öğretici Adı
              </div>
              <div style={{ fontSize: '8px' }}>İmza veya Kaşe - Açıklama</div>
            </td>
          </tr>
          <tr>
            <td
              colSpan={3}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Sözleşmeli:
            </td>
            <td
              colSpan={3}
              style={{ border: `1px solid ${borderColor}`, padding: '4px' }}
            ></td>
          </tr>
          <tr>
            <td
              colSpan={3}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Sözleşmesiz:
            </td>
            <td
              colSpan={3}
              style={{ border: `2px solid ${borderColor}`, padding: '4px' }}
            ></td>
          </tr>

          {/* BİLGİLER BAŞLIĞI */}
          <tr>
            <td
              colSpan={14}
              style={{
                border: `2px solid ${borderColor}`,
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '4px',
                fontSize: '10px',
              }}
            >
              İş yeri ve Öğrenci Hakkındaki Bilgiler: (İlgili Kutuyu
              İşaretleyin)
            </td>
          </tr>

          {/* CHECKBOX'LAR */}
          {[
            [
              '☐ Öğrencinin Raporu Yoktur.',
              '☐ Öğrenci pratik eğitimini sürdürmektedir.',
            ],
            ['☐ Öğrenci …./…../…….-den', '☐ Öğrenci İş yerinden Ayrılmıştır.'],
            [
              '☐ …..../……../……. (…....) Gün Raporlu',
              '☐ İş veren olmadığı için imza ve görüş alınmadı',
            ],
            ['☐ Rapor Günü Çalışmamıştır.', '☐ İş yerinin adresi değişmiştir'],
            ['☐ Rapor Günü Çalışmıştır.', '☐ İş yeri şu anda kapalıdır'],
            ['☐ Diğer', ''],
          ].map((row, i) => (
            <tr key={i}>
              <td
                colSpan={7}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '9px',
                }}
              >
                {row[0]}
              </td>
              <td
                colSpan={7}
                style={{
                  border: `2px solid ${borderColor}`,
                  padding: '4px',
                  fontSize: '9px',
                }}
              >
                {row[1]}
              </td>
            </tr>
          ))}

          {/* ÜCRET ALMA USULÜ */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Çırakların Ücretini Alma Usulü
            </td>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              ☐ Aylık Banka İle &nbsp;&nbsp;&nbsp; ☐ Haftalık Elden
            </td>
          </tr>

          {/* GÖRÜŞ */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Usta Öğreticinin görüş gözlem ve istekleri
            </td>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '4px',
                fontSize: '9px',
              }}
            >
              ☐ Var &nbsp;&nbsp;&nbsp; ☐ Yok
            </td>
          </tr>

          {/* BÜYÜK ALAN */}
          <tr>
            <td
              colSpan={14}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '8px',
                verticalAlign: 'top',
                fontSize: '10px',
              }}
            >
              <strong>
                Pratik Eğitim Konusu / Öğretmenin Gözlemleri/Uzaktan Eğitim
                Çalışması/Konusu/Çalışma Belge Türü
              </strong>
              <div style={{ height: '100px', marginTop: '8px' }}></div>
            </td>
          </tr>

          {/* ÇALIŞMA SAATLERİ */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '4px',
                fontSize: '10px',
              }}
            >
              İş yerinde işletmedeki Mesleki Eğitim Çalışmaları
            </td>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '4px',
                fontSize: '10px',
              }}
            >
              Rapor Teslim Kontrol Tarihi
            </td>
          </tr>

          {/* KOORDİNATÖRLÜK GÜNÜ */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '11px',
                fontWeight: 'bold',
              }}
            >
              Koordinatörlük Günü
            </td>
            <td
              colSpan={7}
              rowSpan={4}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '11px',
                verticalAlign: 'bottom',
              }}
            >
              <div style={{ fontSize: '14px', marginBottom: '8px' }}>
                …... / …... / 20__
              </div>
              <div>
                <strong>Kontrol Tarihi</strong>
              </div>
            </td>
          </tr>
          <tr>
            <td
              colSpan={7}
              style={{
                border: `1px solid ${borderColor}`,
                textAlign: 'center',
                padding: '8px',
                fontSize: '10px',
                color: '#999',
              }}
            >
              Koordinatörlük Tarihi
            </td>
          </tr>
          <tr>
            <td
              colSpan={7}
              style={{
                border: `1px solid ${borderColor}`,
                padding: '6px',
                fontSize: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Başlama Saati:</span>
                <span>…:….</span>
              </div>
            </td>
          </tr>
          <tr>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                padding: '6px',
                fontSize: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Bitiş Saati:</span>
                <span>….:….</span>
              </div>
            </td>
          </tr>

          {/* İMZALAR */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '12px',
                fontSize: '11px',
                color: '#999',
              }}
            >
              Öğretmen Adı Soyadı
            </td>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '12px',
                fontSize: '11px',
                color: '#999',
              }}
            >
              Müdür Yardımcısı
            </td>
          </tr>

          {/* ALT BAŞLIKLAR */}
          <tr>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '9px',
              }}
            >
              İşletmelerle İşbirliği Öğretmeni
            </td>
            <td
              colSpan={7}
              style={{
                border: `2px solid ${borderColor}`,
                textAlign: 'center',
                padding: '4px',
                fontSize: '9px',
              }}
            >
              Koordinatör Müdür Yardımcısı
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export const PreviewFormTable3 = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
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
          }}
        >
          İŞLETMELERDE MESLEK EĞİTİMİ GÜNLÜK REHBERLİK GÖREV FORMU
        </div>

        {/* İŞLETME BİLGİLERİ - SATIR ÇİZGİSİ YOK */}
        <div style={{ padding: '15px 20px 0 20px' }}>
          <div style={{ marginBottom: '8px' }}>
            İşletmenin Adı : <span style={{ color: '#999' }}>İşletme Adı</span>
          </div>

          <div style={{ marginBottom: '8px' }}>
            İzlemede Sorumlu Olduğu Öğrenci Sayısı :{' '}
            <span style={{ color: '#999' }}>Öğrenci Sayısı</span>
          </div>

          <div style={{ marginBottom: '8px' }}>
            Meslek Alan Dalı : <span style={{ color: '#999' }}>Alan / Dal</span>
          </div>

          <div style={{ marginBottom: '15px' }}>
            Görev Tarihi : <span style={{ color: '#999' }}>Tarih</span>
          </div>
        </div>

        {/* AYLIK REHBERLİK FORMUNA GÖRE - ÖNCESİNDE TAM GENİŞLİKTE ÇİZGİ */}
        <div style={{ borderTop: `1px solid ${borderColor}` }}>
          <div style={{ padding: '15px 20px', fontWeight: 'bold' }}>
            Aylık Rehberlik Formuna Göre:
          </div>
        </div>

        {/* METIN ALANLARI */}
        <div style={{ padding: '0 20px', lineHeight: '1.8', fontSize: '10px' }}>
          <div style={{ marginBottom: '10px' }}>
            İşletmede öğrenim gören öğrencilerin eğitimini olumsuz yönde
            etkileyen hususlar (varsa yazınız):
          </div>
          <div style={{ height: '60px', marginBottom: '15px' }}></div>

          <div style={{ marginBottom: '10px' }}>
            Belirlenen aksaklıklarla ilgili yapılan rehberlik ve alınan
            önlemler:
          </div>
          <div style={{ height: '60px', marginBottom: '15px' }}></div>

          <div style={{ marginBottom: '10px' }}>
            Aylık rehberlik formunda belirtilmesinde yarar görülen hususlar:
          </div>
          <div style={{ height: '60px', marginBottom: '20px' }}></div>
        </div>

        {/* İMZA ALANI - ÖNCESİNDE TAM GENİŞLİKTE ÇİZGİ */}
        <div style={{ borderTop: `1px solid ${borderColor}` }}>
          <div style={{ padding: '20px', marginBottom: '60px' }}>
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
              <div style={{ textAlign: 'center', flex: 1, color: '#999' }}>
                Koordinatör Öğretmen
              </div>
              <div style={{ textAlign: 'center', flex: 1, color: '#999' }}>
                Koordinatör Müdür Yardımcısı
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                fontSize: '9px',
                marginTop: '10px',
              }}
            >
              <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
              <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
              <div style={{ textAlign: 'center', flex: 1 }}>İmza</div>
            </div>
          </div>
        </div>

        {/* AÇIKLAMALAR - ÖNCESİNDE TAM GENİŞLİKTE ÇİZGİ */}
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
  );
};

const PreviewFormTable4 = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '750px',
          margin: '0 auto',
          fontSize: '9px',
          fontFamily: 'Arial, sans-serif',
          color: textColor,
          border: `2px solid ${borderColor}`,
          padding: '15px',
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
          OKUL ADI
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
        <div style={{ marginBottom: '10px', fontSize: '9px' }}>
          <div style={{ marginBottom: '4px' }}>
            <strong>İŞLETME ADI:</strong>{' '}
            <span style={{ color: '#999' }}>İşletme Adı</span>
          </div>
          <div style={{ marginBottom: '4px' }}>
            <strong>İŞLETME TEL.:</strong>{' '}
            <span style={{ color: '#999' }}>Telefon</span>
          </div>
          <div style={{ marginBottom: '4px' }}>
            <strong>İŞLETME ADRESİ:</strong>{' '}
            <span style={{ color: '#999' }}>Adres</span>
          </div>
          <div style={{ marginBottom: '4px' }}>
            <strong>AİT OLDUĞU TARİH ARALIĞI:</strong>{' '}
            <span style={{ color: '#999' }}>Tarih Aralığı</span>
          </div>
          <div>
            <strong>BELGENİN DÜZENLENDİĞİ TARİH:</strong>{' '}
            <span style={{ color: '#999' }}>Tarih</span>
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
              <td
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '4%',
                }}
              >
                PZT
              </td>
              <td
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '4%',
                }}
              >
                SAL
              </td>
              <td
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '4%',
                }}
              >
                ÇAR
              </td>
              <td
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '4%',
                }}
              >
                PER
              </td>
              <td
                rowSpan={2}
                style={{
                  border: `1px solid ${borderColor}`,
                  padding: '4px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '4%',
                }}
              >
                CUM
              </td>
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
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <React.Fragment key={num}>
                {/* İLK SATIR (S) */}
                <tr style={{ height: '18px' }}>
                  <td
                    rowSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '3px',
                      textAlign: 'center',
                      fontSize: '8px',
                    }}
                  >
                    {/* NUMARA KALDIRILDI - BOŞ */}
                  </td>
                  <td
                    rowSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '3px',
                      fontSize: '8px',
                      color: num <= 2 ? textColor : '#999',
                    }}
                  >
                    {num <= 2 ? 'Öğrenci Adı' : ''}
                  </td>
                  <td
                    rowSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '3px',
                      textAlign: 'center',
                      fontSize: '7px',
                      color: '#999',
                    }}
                  >
                    {num <= 2 ? 'Alan/Dal' : ''}
                  </td>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '2px',
                      textAlign: 'center',
                      fontSize: '7px',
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
                        padding: '2px',
                      }}
                    ></td>
                  ))}
                  <td
                    rowSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '3px',
                    }}
                  ></td>
                  <td
                    rowSpan={2}
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '3px',
                    }}
                  ></td>
                </tr>

                {/* İKİNCİ SATIR (Ö) */}
                <tr style={{ height: '18px' }}>
                  <td
                    style={{
                      border: `1px solid ${borderColor}`,
                      padding: '2px',
                      textAlign: 'center',
                      fontSize: '7px',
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
                        padding: '2px',
                      }}
                    ></td>
                  ))}
                </tr>
              </React.Fragment>
            ))}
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

              {/* ORTA: İNCELENDİ - ALAN/DALI + GÜNLER (2 sütun) */}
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
                <div
                  style={{
                    marginBottom: '4px',
                    fontSize: '8px',
                    color: '#999',
                  }}
                >
                  ….. / ….. / …..
                </div>
                <div
                  style={{
                    marginBottom: '20px',
                    fontSize: '8px',
                    color: '#999',
                  }}
                >
                  MÜDÜR YARDIMCISI ADI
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
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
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
  );
};

export const PreviewEvaluationForm1 = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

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
            Okulumuz <span style={{ color: '#999' }}>Alan/Dalı</span>{' '}
            öğrencilerinin, meslek eğitimi gördüğü işletmede yapmış olduğum bir
            aylık koordinatörlük görevlerim sırasında tespit ettiğim hususlar
            arka sayfada belirtilmiştir.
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
            <div style={{ color: '#999' }}>…… / …… / ……</div>
          </div>

          {/* İŞLETMENİN ADI VE ADRESİ */}
          <div style={{ padding: '0 20px 15px 20px', fontSize: '10px' }}>
            <div style={{ marginBottom: '5px' }}>
              İşletmenin Adı ve Adresi:{' '}
              <span style={{ color: '#999' }}>İşletme Adı</span>
            </div>
            <div style={{ paddingLeft: '150px', color: '#999' }}>
              İşletme Adresi
            </div>
          </div>

          {/*ÜÇ SÜTUN: İŞLETME YETKİLİSİ / KOORDİNATÖR ÖĞRETMEN / GÖREV TARİHLERİ */}
          <div
            style={{
              display: 'flex',
              padding: '0 20px 20px 20px',
              gap: '20px',
              fontSize: '10px',
            }}
          >
            {/* 1. SÜTUN - İŞLETME EĞİTİM YETKİLİSİ (SOLA YASLI) */}
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                İşletme Eğitim Yetkilisinin
              </div>
              <div style={{ marginBottom: '8px' }}>
                Adı Soyadı : <span style={{ color: '#999' }}>Yetkili Adı</span>
              </div>
              <div>
                İmzası : <span style={{ color: '#999' }}>İmza</span>
              </div>
            </div>

            {/* 2. SÜTUN - KOORDİNATÖR ÖĞRETMEN (ORTALANMIŞ) */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                Koordinatör Öğretmenin
              </div>
              <div style={{ marginBottom: '8px' }}>
                Adı Soyadı : <span style={{ color: '#999' }}>Öğretmen Adı</span>
              </div>
              <div>
                İmzası : <span style={{ color: '#999' }}>İmza</span>
              </div>
            </div>

            {/* 3. SÜTUN - GÖREV TARİHLERİ (SAĞA YASLI) */}
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                Görev Tarihleri
              </div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{ marginBottom: '8px', color: '#999' }}>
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

              {/* A1 ve B1 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. Usta öğretici / eğitici personelin yıllık eğitim planı
                  (Gelişim Tablosu) var mı? Uyguluyor mu? Öğrencilere sürekli
                  aynı işlem mi, rotasyona göre mi eğitim yaptırılıyor?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. İşletmenin meslek eğitimi ile görevli personelin usta
                  öğreticilik belgesi var mı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A2 ve B2 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. Eğitici personelin sorumlu olduğu öğrenci grubu sayısı
                  Mesleki ve Teknik Eğitim Yönetmeliğinin 192. Maddesine uygun
                  mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. Öğrencilerin günlük çalışmaları yıllık eğitim planına uygun
                  olarak planlanmış mı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A3 ve B3 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. Mesleki eğitimi konusunda koordinatör tarafından eğitici
                  personele yapılan rehberlik ve konusu
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. Öğrenci devam durumu günlük olarak takip ediliyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A4 ve B4 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  4. Eğitici personelin geliştirme ve uyum kursuna ihtiyacı var
                  mı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  4. Mesleki eğitimi çalışmaları puanla değerlendiriliyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A5 ve C BAŞLIĞI */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  5. Yapılan işlerle ilgili olarak her öğrenciye iş dosyası
                  tutturuluyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '5px',
                    fontWeight: 'bold',
                    fontSize: '9px',
                  }}
                >
                  C. İşletme İle İlgili Konular
                </td>
              </tr>

              {/* A6 ve C1 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  6. Öğrencilere 3308 Sayılı Kanunun 25. Maddesine göre aylık
                  ücret ödeniyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. İşletme meslek eğitimi, yıllık çalışma takvimine uygun
                  olarak sürdürülüyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A7 ve C2 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  7. Meslek Eğitimi, çalışma saatlerinde yapılıyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. İşletmelerde meslek eğitiminin mevzuata göre sürdürülmesi
                  ile ilgili gerekli tedbirler alınıyor mu? (Mesleki ve Teknik
                  Eğitim Yönetmeliği Madde 196)
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A8 ve C3 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  8. İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor
                  ve gerekli tedbirler alınıyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. Okul, öğretim programlarını (Gelişim Tablosu) işletmeye
                  verdi mi?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A9 ve C4 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  9. Öğrenciler disiplin, kılık-kıyafet ve işletmenin
                  kurallarına uyuyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  4. Öğrenciler için gelişim tablosu uygulanıyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

              {/* A10 ve C5 */}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  10. Öğrencilerin telafi eğitimine alınması gerekiyor mu?
                  Gerekiyorsa hangi konularda telafi eğitimi uygulanmalı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  5. İşletme yetkililerinin meslek eğitiminin uygulanışı ve
                  öğretim programları konusundaki görüş ve önerileri
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                  }}
                ></td>
              </tr>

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
                    height: '60px',
                  }}
                ></td>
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

export const PreviewEvaluationForm2 = ({ theme }) => {
  const borderColor = theme === 'dark' ? '#fff' : '#000';
  const textColor = theme === 'dark' ? '#fff' : '#000';
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';

  return (
    <div style={{ backgroundColor: bgColor, padding: '20px' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '700px',
          margin: '0 auto',
          fontSize: '10px',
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
          OKUL ADI MÜDÜRLÜĞÜ'NE
        </div>

        {/* METİN PARAGRAFI */}
        <div
          style={{ padding: '10px 20px', fontSize: '10px', lineHeight: '1.5' }}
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
            <div style={{ marginBottom: '8px' }}>
              İŞLETME ADI : <span style={{ color: '#999' }}>İşletme Adı</span>
            </div>
            <div style={{ marginBottom: '100px' }}>
              ÖĞRENCİ SAYISI :{' '}
              <span style={{ color: '#999' }}>Öğrenci Sayısı</span>
            </div>

            {/* İŞLETMENİN KAŞE-İMZA */}
            <div style={{ marginBottom: '8px' }}>İşletmenin Kaşe-İmza</div>
          </div>

          {/* SAĞ SÜTUN - GÖREV TARİHLERİ VE KOORDİNATÖR ÖĞRETMEN */}
          <div style={{ flex: 1, textAlign: 'right' }}>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
              GÖREV TARİHLERİ
            </div>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ marginBottom: '4px', color: '#999' }}>
                ….. / ….. / …....
              </div>
            ))}

            {/* KOORDİNATÖR ÖĞRETMEN */}
            <div style={{ marginTop: '20px' }}>
              <div style={{ color: '#999' }}>Koordinatör Öğretmen adı</div>
              <div style={{ marginBottom: '4px' }}></div>
              <div>Koordinatör Öğretmen</div>
            </div>
          </div>
        </div>

        {/* TABLO */}
        <div style={{ marginTop: '15px' }}>
          <table
            style={{
              width: '100%',
              fontSize: '9px',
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

              {/* A BÖLÜMÜ BAŞLIĞI */}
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

              {/* A1 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. Öğrenci devam durumu günlük olarak takip ediliyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A2 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. Öğrenci Aylık Devam-Devamsızlık Çizelgesine işleniyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A3 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. Yapılan işlerle ilgili olarak her öğrenciye iş dosyası
                  tutturuluyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A4 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  4. Öğrencilere Asgari ücretin en az %30'u olan aylık ücret
                  ödeniyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A5 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  5. Öğrenciler ücretini Banka aracılığı ile mi? Elden mi?
                  Alıyor.
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A6 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  6. Öğrenci Meslek eğitimi, işletmenin saatlerine uyuluyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A7 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  7. İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor
                  mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A8 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  8. İş Güvenliği konusunda gerekli tedbirler alınıyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* A9 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  9. Öğrenciler disiplin, kılık-kıyafet ve işletme kurallarına
                  uyuyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* B BÖLÜMÜ BAŞLIĞI */}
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

              {/* B1 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. İşletmede Çalışan Çırak Öğrenci Sayısı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* B2 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. İşletmede Çalışan Kalfa Öğrenci Sayısı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* B3 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. İşletmede Çalışan Usta Sayısı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* B4 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  4. İşletmede Usta Öğretici Var mı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* B5 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  5. İşletmede Belgesiz Çalışan Var mı?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* C BÖLÜMÜ BAŞLIĞI */}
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

              {/* C1 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. İşletme Devlet Desteklemesinden faydalanıyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* C2 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  2. Aylık düzenli olarak ödeme evrakı merkezimize ulaştırılıyor
                  mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* C3 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  3. Aylık devam-devamsızlık ve işletmenin çalışmadığı
                  zamanlarda desteklemede kesinti yapılacağı biliniyor mu?
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>

              {/* D BÖLÜMÜ BAŞLIĞI */}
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

              {/* D1 */}
              <tr>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    verticalAlign: 'top',
                  }}
                >
                  1. İşletme yetkililerinin meslek eğitiminin uygulanışı ve
                  öğretim programları konusundaki görüş ve önerileri
                </td>
                <td
                  style={{
                    border: `1px solid ${borderColor}`,
                    padding: '4px',
                    height: '60px',
                    verticalAlign: 'top',
                  }}
                ></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* MÜDÜR YARDIMCISI - TABLONUN DIŞINDA SAĞ ALTTA */}
        <div
          style={{
            padding: '15px 20px 20px 20px',
            textAlign: 'right',
            fontSize: '10px',
          }}
        >
          <div style={{ color: '#999' }}>Koor. Müdür Yardımcısı adı</div>
          <div style={{ marginBottom: '40px' }}></div>
          <div>Koor. Müdür Yardımcısı</div>
        </div>
      </div>
    </div>
  );
};


export default FormAyarlariModule;
