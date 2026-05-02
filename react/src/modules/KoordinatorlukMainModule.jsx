import React from 'react';
import {
  Calendar,
  ClipboardList,
  UserX,
  FileText,
  Building2,
  ClipboardCheck,
  Settings,
} from 'lucide-react';

const KoordinatorlukMainModule = ({ theme, fontSize, onNavigate }) => {
  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
        };

  const cards = [
    {
      id: 'isletme',
      title: 'İşletme İşlemleri',
      description: 'İşletme ve koordinatör yönetimi',
      icon: Building2,
      color: 'bg-indigo-500',
    },
    {
      id: 'form-ayarlari',
      title: 'Form Ayarları',
      icon: Settings,
      description: 'Form tipleri ve yazdırma ayarları',
      color: 'bg-gray-500',
    },
    {
      id: 'koordinatorluk',
      title: 'Koordinatörlük',
      description: 'Günlük görev formları ve işletme ziyaretleri',
      icon: ClipboardCheck,
      color: 'bg-blue-500',
    },
    {
      id: 'aylik-devamsizlik',
      title: 'Devamsızlık',
      description: 'Öğrenci devamsızlık takip ve aylık değerlendirme',
      icon: UserX,
      color: 'bg-orange-500',
    },
    {
      id: 'meslek-egitimi',
      title: 'İşletmede Meslek Eğitimi Notu',
      description: 'Öğrenci not kartları ve değerlendirme',
      icon: FileText,
      color: 'bg-purple-500',
    },
    {
      id: 'isletme-degerlendirme',
      title: 'İşletme Aylık Değerlendirme', // ✅ DÜZELTİLDİ
      description: 'Aylık değerlendirme formları', // ✅ DÜZELTİLDİ
      icon: ClipboardList, // ✅ YENİ! Icon ekledim
      color: 'bg-green-500', // ✅ YENİ! Renk ekledim
    },
  ];

  return (
    <div className={`p-6 ${t.bg} min-h-screen`}>
      {/* Başlık */}
      <h1
        className={`font-bold ${t.text} mb-2 text-center`}
        style={{ fontSize: `${fontSize + 10}px` }}
      >
        📋 Koordinatörlük
      </h1>
      <p
        className={`${t.textSecondary} mb-8 text-center`}
        style={{ fontSize: `${fontSize}px` }}
      >
        İşletme koordinatörlüğü işlemlerini yönetin
      </p>

      {/* Kartlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className={`${t.card} rounded-lg border ${t.border} p-6 text-left ${t.hover} transition-all duration-200 transform hover:scale-105`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon size={28} className="text-white" />
                </div>

                {/* İçerik */}
                <div className="flex-1">
                  <h3
                    className={`font-semibold ${t.text} mb-2`}
                    style={{ fontSize: `${fontSize + 2}px` }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={t.textSecondary}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default KoordinatorlukMainModule;
