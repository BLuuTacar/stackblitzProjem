import React, { useState, useEffect } from 'react';
import { X, Copy, RotateCcw, Trash2 } from 'lucide-react';

const AylikFormDoldurModal = ({
  companyId,
  companyName,
  students,
  businessCompanies,
  onClose,
  showToast,
  theme,
  fontSize,
  isNewCompany, // ⭐ YENİ - Yeni işletme mi?
  onSaveNewCompany, // ⭐ YENİ - Yeni işletmeyi kaydetme callback'i
}) => {
  const [formType, setFormType] = useState('');
  const [answers, setAnswers] = useState({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  // Tema ayarları
  const t =
    theme === 'light'
      ? {
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          buttonCopy: 'bg-green-100 hover:bg-green-200 text-green-700',
          buttonDanger: 'bg-red-100 hover:bg-red-200 text-red-700',
        }
      : {
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          buttonCopy: 'bg-green-800 hover:bg-green-700 text-green-200',
          buttonDanger: 'bg-red-800 hover:bg-red-700 text-red-200',
        };

  // Form tipini localStorage'dan al
  useEffect(() => {
    const savedFormType = localStorage.getItem('evaluationFormType');
    setFormType(savedFormType || '');

    // ⭐ Yeni işletme DEĞİLSE kaydedilmiş cevapları yükle
    if (!isNewCompany && savedFormType) {
      const savedData = localStorage.getItem(
        `monthlyForm_${companyId}_${savedFormType}`
      );

      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          setAnswers(parsed);
        } catch (error) {
          setAnswers({});
        }
      }
    }
  }, [companyId, isNewCompany]);

  // Varsayılan (global şablon) cevapları al
  const getDefaultAnswers = () => {
    // Fabrika ayarlarını oluştur
    const factoryDefaults =
      formType === 'form1'
        ? {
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
            d1: '',
          }
        : {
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

    // Global şablonu yükle (form tipine göre)
    const globalTemplateKey = `monthlyFormGlobalTemplate_${formType}`;
    const globalTemplate = JSON.parse(
      localStorage.getItem(globalTemplateKey) || '{}'
    );

    // ⭐ Fabrika ayarları + Global güncellemeler = Birleştirilmiş şablon
    const mergedTemplate = { ...factoryDefaults, ...globalTemplate };

    // ⭐ Birleştirilmiş şablonu global şablona kaydet
    localStorage.setItem(globalTemplateKey, JSON.stringify(mergedTemplate));

    return mergedTemplate;
  };

  // Modern onay modalı aç
  const openConfirmModal = (action, message, onConfirm) => {
    setConfirmAction({ message, onConfirm });
    setShowConfirmModal(true);
  };

  // Onay modalını kapat
  const closeConfirmModal = () => {
    setShowConfirmModal(false);
    setConfirmAction(null);
  };

  // Onayı işle
  const handleConfirm = () => {
    if (confirmAction?.onConfirm) {
      confirmAction.onConfirm();
    }
    closeConfirmModal();
  };

  // Hazır cevapları kullan
  const handleUseDefaults = () => {
    openConfirmModal(
      'useDefaults',
      'Hazır cevapları yüklemek istediğinizden emin misiniz? Mevcut cevaplar silinecektir.',
      () => {
        setAnswers(getDefaultAnswers());
        showToast('✅ Hazır cevaplar yüklendi!');
      }
    );
  };

  // Tüm cevapları temizle
  const handleClearAll = () => {
    openConfirmModal(
      'clearAll',
      'Tüm cevapları silmek istediğinizden emin misiniz?',
      () => {
        setAnswers({});
        showToast('✅ Tüm cevaplar temizlendi!');
      }
    );
  };

  // Cevap değiştir
  const handleAnswerChange = (key, value) => {
    setAnswers({ ...answers, [key]: value });
  };

  // Tek bir cevabı tüm işletmelere uygula
  const handleApplyAnswerToAll = (key, value) => {
    if (!value || value.trim() === '') {
      showToast('⚠️ Boş cevap tüm işletmelere uygulanamaz!', 'error');
      return;
    }

    openConfirmModal(
      'applyToAll',
      'Bu cevabı tüm işletmelerin aynı sorusuna uygulamak istediğinizden emin misiniz?',
      () => {
        // 1. Global şablonu güncelle (form tipine göre)
        const globalTemplateKey = `monthlyFormGlobalTemplate_${formType}`;
        const globalTemplate = JSON.parse(
          localStorage.getItem(globalTemplateKey) || '{}'
        );
        globalTemplate[key] = value;
        localStorage.setItem(globalTemplateKey, JSON.stringify(globalTemplate));

        // 2. Tüm işletmelerin kayıtlı cevaplarını güncelle
        businessCompanies.forEach((company) => {
          const savedData = localStorage.getItem(
            `monthlyForm_${company.id}_${formType}`
          );

          if (savedData) {
            try {
              const companyAnswers = JSON.parse(savedData);

              // Form boş değilse güncelle
              const isFormNotEmpty = Object.keys(companyAnswers).length > 0;

              if (isFormNotEmpty) {
                companyAnswers[key] = value;
                localStorage.setItem(
                  `monthlyForm_${company.id}_${formType}`,
                  JSON.stringify(companyAnswers)
                );
              }
            } catch (error) {
              // Hata varsa atla
            }
          }
        });

        // 3. Mevcut formu güncelle
        setAnswers({ ...answers, [key]: value });

        showToast(`✅ Bu cevap tüm işletmelere uygulandı!`);
      }
    );
  };

  // Kaydet
  const handleSave = () => {
    if (isNewCompany) {
      // ⭐ YENİ İŞLETME + ADFD BİRLİKTE KAYDET
      const newCompanyId = Date.now();

      // Form cevaplarını kaydet
      localStorage.setItem(
        `monthlyForm_${newCompanyId}_${formType}`,
        JSON.stringify(answers)
      );

      // İşletmeyi kaydet (callback ile)
      onSaveNewCompany(newCompanyId);

      showToast('✅ İşletme ve aylık form kaydedildi!');
    } else {
      // ⭐ SADECE ADFD KAYDET (eski davranış)
      localStorage.setItem(
        `monthlyForm_${companyId}_${formType}`,
        JSON.stringify(answers)
      );

      showToast('✅ Aylık form cevapları kaydedildi!');
    }

    onClose();
  };

  // Form 1 Soruları
  const form1Questions = {
    a: {
      title: 'A. Mesleki ve Teknik Eğitim Yönetmeliği ile İlgili Konular',
      questions: [
        {
          key: 'a1',
          text: 'Usta öğretici / eğitici personelin yıllık eğitim planı (Gelişim Tablosu) var mı? Uyguluyor mu? Öğrencilere sürekli aynı işlem mi, rotasyona göre mi eğitim yaptırılıyor?',
        },
        {
          key: 'a2',
          text: 'Eğitici personelin sorumlu olduğu öğrenci grubu sayısı Mesleki ve Teknik Eğitim Yönetmeliğinin 192. Maddesine uygun mu?',
        },
        {
          key: 'a3',
          text: 'Mesleki eğitimi konusunda koordinatör tarafından eğitici personele yapılan rehberlik ve konusu',
        },
        {
          key: 'a4',
          text: 'Eğitici personelin geliştirme ve uyum kursuna ihtiyacı var mı?',
        },
        {
          key: 'a5',
          text: 'Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor mu?',
        },
        {
          key: 'a6',
          text: 'Öğrencilere 3308 Sayılı Kanunun 25. Maddesine göre aylık ücret ödeniyor mu?',
        },
        {
          key: 'a7',
          text: 'Meslek Eğitimi, çalışma saatlerinde yapılıyor mu?',
        },
        {
          key: 'a8',
          text: 'İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor ve gerekli tedbirler alınıyor mu?',
        },
        {
          key: 'a9',
          text: 'Öğrenciler disiplin, kılık-kıyafet ve işletmenin kurallarına uyuyor mu?',
        },
        {
          key: 'a10',
          text: 'Öğrencilerin telafi eğitimine alınması gerekiyor mu? Gerekiyorsa hangi konularda telafi eğitimi uygulanmalı?',
        },
      ],
    },
    b: {
      title: 'B. Eğitici Personelle İlgili Konular',
      questions: [
        {
          key: 'b1',
          text: 'İşletmenin meslek eğitimi ile görevli personelin usta öğreticilik belgesi var mı?',
        },
        {
          key: 'b2',
          text: 'Öğrencilerin günlük çalışmaları yıllık eğitim planına uygun olarak planlanmış mı?',
        },
        {
          key: 'b3',
          text: 'Öğrenci devam durumu günlük olarak takip ediliyor mu?',
        },
        {
          key: 'b4',
          text: 'Mesleki eğitimi çalışmaları puanla değerlendiriliyor mu?',
        },
      ],
    },
    c: {
      title: 'C. İşletme İle İlgili Konular',
      questions: [
        {
          key: 'c1',
          text: 'İşletme meslek eğitimi, yıllık çalışma takvimine uygun olarak sürdürülüyor mu?',
        },
        {
          key: 'c2',
          text: 'İşletmelerde meslek eğitiminin mevzuata göre sürdürülmesi ile ilgili gerekli tedbirler alınıyor mu? (Mesleki ve Teknik Eğitim Yönetmeliği Madde 196)',
        },
        {
          key: 'c3',
          text: 'Okul, öğretim programlarını (Gelişim Tablosu) işletmeye verdi mi?',
        },
        {
          key: 'c4',
          text: 'Öğrenciler için gelişim tablosu uygulanıyor mu?',
        },
        {
          key: 'c5',
          text: 'İşletme yetkililerinin meslek eğitiminin uygulanışı ve öğretim programları konusundaki görüş ve önerileri',
        },
      ],
    },
    d: {
      title: 'D. Açıklanması Gereken Diğer Hususlar',
      questions: [
        {
          key: 'd1',
          text: 'Açıklanması gereken diğer hususlar',
        },
      ],
    },
  };

  // Form 2 Soruları
  const form2Questions = {
    a: {
      title: 'A. İlgili Yönetmeliklere göre Okutulması Gereken',
      questions: [
        {
          key: 'a1',
          text: 'Öğrenci devam durumu günlük olarak takip ediliyor mu?',
        },
        {
          key: 'a2',
          text: 'Öğrenci Aylık Devam-Devamsızlık Çizelgesine işleniyor mu?',
        },
        {
          key: 'a3',
          text: 'Yapılan işlerle ilgili olarak her öğrenciye iş dosyası tutturuluyor mu?',
        },
        {
          key: 'a4',
          text: "Öğrencilere Asgari ücretin en az %30'u olan aylık ücret ödeniyor mu?",
        },
        { key: 'a5', text: 'Öğrenciler ücretini nasıl alıyor?' },
        {
          key: 'a6',
          text: 'Öğrenci Meslek eğitimi, işletmenin saatlerine uyuluyor mu?',
        },
        {
          key: 'a7',
          text: 'İş güvenliği konusunda öğrencilere yeterli bilgi veriliyor mu?',
        },
        {
          key: 'a8',
          text: 'İş Güvenliği konusunda gerekli tedbirler alınıyor mu?',
        },
        {
          key: 'a9',
          text: 'Öğrenciler disiplin, kılık-kıyafet ve işletme kurallarına uyuyor mu?',
        },
      ],
    },
    b: {
      title: 'B. Eğitici Personelle ilgili konular',
      questions: [
        {
          key: 'b1',
          text: 'İşletmede Çalışan Çırak Öğrenci Sayısı (9, 10, 11. sınıflar)',
        },
        {
          key: 'b2',
          text: 'İşletmede Çalışan Kalfa Öğrenci Sayısı (12. sınıf)',
        },
        { key: 'b3', text: 'İşletmede Çalışan Usta Sayısı' },
        { key: 'b4', text: 'İşletmede Usta Öğretici Var mı?' },
        { key: 'b5', text: 'İşletmede Belgesiz Çalışan Var mı?' },
      ],
    },
    c: {
      title: 'C. İşletme ile ilgili konular',
      questions: [
        { key: 'c1', text: 'İşletme Devlet Desteklemesinden faydalanıyor mu?' },
        {
          key: 'c2',
          text: 'Aylık düzenli olarak ödeme evrakı merkezimize ulaştırılıyor mu?',
        },
        {
          key: 'c3',
          text: 'Aylık devam-devamsızlık ve işletmenin çalışmadığı zamanlarda desteklemede kesinti yapılacağı biliniyor mu?',
        },
      ],
    },
    d: {
      title: 'D. Açıklanması gereken diğer hususlar',
      questions: [
        {
          key: 'd1',
          text: 'İşletme yetkililerinin meslek eğitiminin uygulanışı ve öğretim programları konusundaki görüş ve önerileri',
        },
      ],
    },
  };

  const questions = formType === 'form1' ? form1Questions : form2Questions;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
        <div
          className={`${t.card} rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col`}
        >
          {/* BAŞLIK */}
          <div
            className={`p-6 border-b ${t.border} flex items-center justify-between`}
          >
            <div>
              <h2
                className={`font-bold ${t.text}`}
                style={{ fontSize: `${fontSize + 6}px` }}
              >
                📋 Aylık Değerlendirme Formu
              </h2>
              <p
                className={t.textSecondary}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                {companyName} - Form {formType === 'form1' ? '1' : '2'}
              </p>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded ${t.buttonSecondary}`}
            >
              <X size={20} />
            </button>
          </div>

          {/* İÇERİK */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {Object.entries(questions).map(([section, data]) => (
                <div key={section}>
                  <h3
                    className={`font-bold ${t.text} mb-4`}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    {data.title}
                  </h3>
                  <div className="space-y-4">
                    {data.questions.map((q) => (
                      <div
                        key={q.key}
                        className={`border ${t.border} rounded-lg p-4`}
                      >
                        <label
                          className={`block mb-2 ${t.text}`}
                          style={{ fontSize: `${fontSize - 1}px` }}
                        >
                          {q.text}
                        </label>
                        <div className="flex gap-2">
                          <textarea
                            value={answers[q.key] || ''}
                            onChange={(e) =>
                              handleAnswerChange(q.key, e.target.value)
                            }
                            rows="2"
                            className={`flex-1 px-4 py-2 rounded border ${t.input}`}
                            style={{ fontSize: `${fontSize}px` }}
                          />
                          <button
                            onClick={() =>
                              handleApplyAnswerToAll(q.key, answers[q.key])
                            }
                            className={`px-3 py-2 rounded flex items-center gap-2 ${t.buttonCopy}`}
                            style={{ fontSize: `${fontSize - 2}px` }}
                            title="Bu cevabı tüm işletmeler için kullan"
                          >
                            <Copy size={16} />
                            Tümüne Uygula
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ALT BUTONLAR */}
          <div className={`p-6 border-t ${t.border} flex gap-3`}>
            <button
              onClick={handleUseDefaults}
              className={`flex items-center gap-2 px-4 py-3 rounded ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <RotateCcw size={20} />
              Hazır Cevapları Kullan
            </button>
            <button
              onClick={handleClearAll}
              className={`flex items-center gap-2 px-4 py-3 rounded ${t.buttonDanger}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Trash2 size={20} />
              Tüm Cevapları Temizle
            </button>
            <button
              onClick={handleSave}
              className={`flex-1 px-4 py-3 rounded ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Kaydet {isNewCompany && '& İşletmeyi Oluştur'}
            </button>
            <button
              onClick={onClose}
              className={`px-4 py-3 rounded ${t.buttonSecondary}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              İptal
            </button>
          </div>
        </div>
      </div>

      {/* MODERN ONAY MODALI */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[10000]">
          <div className={`${t.card} rounded-lg p-6 max-w-md w-full mx-4`}>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">⚠️</div>
              <h3
                className={`font-bold mb-2 ${t.text}`}
                style={{ fontSize: `${fontSize + 4}px` }}
              >
                Onay Gerekiyor
              </h3>
              <p
                className={`${t.textSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {confirmAction?.message}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleConfirm}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                Evet
              </button>
              <button
                onClick={closeConfirmModal}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AylikFormDoldurModal;
