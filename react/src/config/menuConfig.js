// ==================== MENÜ KONFİGÜRASYONU ====================

export const getDefaultMenuItems = (handleDevModeClick) => [
  {
    id: 'ana-sayfa',
    label: 'Ana Sayfa',
    icon: '🏠',
    tab: '',
    onClickExtra: handleDevModeClick,
  },
  {
    id: 'okul',
    label: 'Okul İşlemleri',
    icon: '🏫',
    children: [
      { id: 'okul-bilgi', label: 'Okul Bilgileri', tab: 'okul-bilgi' },
      {
        id: 'calisma-takvimi',
        label: 'Çalışma Takvimi',
        tab: 'calisma-takvimi',
      },
      {
        id: 'haftaları-duzenle',
        label: 'Haftaları Düzenle',
        tab: 'haftaları-duzenle',
      },
    ],
  },
  { id: 'ogrenci', label: 'Öğrenci İşlemleri', icon: '👨‍🎓', tab: 'ogrenci' },
  { id: 'rehberlik', label: 'Rehberlik', icon: '🧭', tab: 'rehberlik' },
  { id: 'seflik', label: 'Şeflik', icon: '📋', tab: 'seflik' },
  {
    id: 'gelisim-plani',
    label: 'Gelişim Planı',
    icon: '📈',
    tab: 'gelisim-plani',
  },
  {
    id: 'koordinatorluk',
    label: 'Koordinatörlük',
    icon: '🏭',
    tab: 'koordinatorluk',
  },
  {
    id: 'yillik-planlar',
    label: 'Yıllık Planlar',
    icon: '📅',
    tab: 'yillik-planlar',
  },
  {
    id: 'sene-sonu',
    label: 'Sene Sonu İşlemleri',
    icon: '🎓',
    tab: 'sene-sonu',
  },
];

export const getDeveloperMenuItem = () => ({
  id: 'gelistirici',
  label: 'Geliştirici Modu',
  icon: '🔧',
  children: [
    {
      id: 'alan-yonetimi',
      label: 'Alan Yönetimi',
      tab: 'alan-yonetimi',
    },
    {
      id: 'dal-yonetimi',
      label: 'Dal Yönetimi',
      tab: 'dal-yonetimi',
    },
    {
      id: 'kullanici-bilgileri',
      label: 'Kullanıcı Bilgileri',
      tab: 'kullanici-bilgileri',
    },
  ],
});
