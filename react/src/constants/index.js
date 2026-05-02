// ==================== SABIT DEĞERLER ====================

// Tema ayarları
export const THEME_LIGHT = {
  bg: 'bg-gray-50',
  card: 'bg-white',
  text: 'text-gray-900',
  textSecondary: 'text-gray-600',
  border: 'border-gray-200',
  hover: 'hover:bg-gray-100',
  sidebar: 'bg-white border-r border-gray-200',
  input: 'bg-white border-gray-300 text-gray-900',
  button: 'bg-blue-600 hover:bg-blue-700 text-white',
  buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
};

export const THEME_DARK = {
  bg: 'bg-gray-900',
  card: 'bg-gray-800',
  text: 'text-gray-100',
  textSecondary: 'text-gray-400',
  border: 'border-gray-700',
  hover: 'hover:bg-gray-700',
  sidebar: 'bg-gray-800 border-r border-gray-700',
  input: 'bg-gray-700 border-gray-600 text-gray-100',
  button: 'bg-blue-600 hover:bg-blue-700 text-white',
  buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
};

// Varsayılan okul bilgileri
export const DEFAULT_SCHOOL_INFO = {
  okulAdi: 'Örnek Meslek ve Teknik Anadolu Lisesi',
  mudur: 'Ali Veli',
  koordinatorMudurYardimcisi: 'Ayşe Fatma',
  egitimYili: '2025 - 2026',
  egitimYiliOtomatik: true,
};

// Varsayılan çalışma takvimi
export const DEFAULT_WORK_CALENDAR = {
  donem1Baslangic: '2025-09-08',
  araTatil1Kullan: true,
  araTatil1Baslangic: '2025-11-10',
  araTatil1Bitis: '2025-11-14',
  yariyilTatilBaslangic: '2026-01-19',
  yariyilTatilBitis: '2026-02-01',
  donem2Baslangic: '2026-02-02',
  araTatil2Kullan: true,
  araTatil2Baslangic: '2026-03-16',
  araTatil2Bitis: '2026-03-20',
  ramazanBayramiArefesi: '2026-03-19',
  ramazanBayramiBitis: '2026-03-22',
  kurbanBayramiArefesi: '2026-05-26',
  kurbanBayramiBitis: '2026-05-29',
  yazTatiliBaslangic: '2026-06-26',
};

// Varsayılan dallar
export const DEFAULT_DALLAR = [
  { id: 1, ad: 'Elektrikçi' },
  { id: 2, ad: 'Elektrik Panosu' },
  { id: 3, ad: 'Bilgisayar Teknik Servisi' },
  { id: 4, ad: 'Web Programcılığı' },
  { id: 5, ad: 'Makine Bakım Onarım' },
];

// Varsayılan koordinatörler
export const DEFAULT_COORDINATORS = [
  { id: 1, ad: 'Mehmet Yüzbaşı' },
  { id: 2, ad: 'Fatma Gül' },
  { id: 3, ad: 'Ali Kaya' },
];

// Varsayılan işletmeler
export const DEFAULT_COMPANIES = [
  {
    id: 1,
    ad: 'ABC Elektrik Ltd.',
    ustaSayisi: 5,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Ahmet Usta',
    adres: 'Sanayi Mahallesi 1. Sokak No: 10',
  },
  {
    id: 2,
    ad: 'XYZ Yazılım A.Ş.',
    ustaSayisi: 1,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Mehmet Yazılımcı',
    adres: 'Teknoloji Caddesi No: 45',
  },
  {
    id: 3,
    ad: 'Demir Çelik Sanayi',
    ustaSayisi: 8,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Veli Demir',
    adres: 'Organize Sanayi 2. Cadde No: 78',
  },
  {
    id: 4,
    ad: 'Altın Web Tasarım',
    ustaSayisi: 4,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Ayşe Tasarımcı',
    adres: 'İş Merkezi A Blok Kat: 5',
  },
  {
    id: 5,
    ad: 'Kartal Oto Tamir',
    ustaSayisi: 6,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Hasan Oto',
    adres: 'Garaj Sokak No: 23',
  },
  {
    id: 6,
    ad: 'Güneş Enerji Sistemleri',
    ustaSayisi: 7,
    koordinatorId: 3,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Fatma Enerji',
    adres: 'Yeşil Enerji Bulvarı No: 67',
  },
  {
    id: 7,
    ad: 'Yıldız Mobilya',
    ustaSayisi: 5,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Ali Marangoz',
    adres: 'Mobilya Sitesi B-12',
  },
  {
    id: 8,
    ad: 'Deniz İnşaat',
    ustaSayisi: 1,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Mustafa Mühendis',
    adres: 'İnşaat Caddesi No: 89',
  },
  {
    id: 9,
    ad: 'Aydın Elektronik',
    ustaSayisi: 4,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Zeynep Teknisyen',
    adres: 'Elektronik Plaza Kat: 3',
  },
  {
    id: 10,
    ad: 'Mavi Teknoloji',
    ustaSayisi: 6,
    koordinatorId: 1,
    defterTutma: 'EVET',
    ucretOdeme: 'EVET',
    ustaOgretici: 'VAR',
    devletDestegi: 'EVET',
    maasDekontuTeslimi: 'EVET',
    ustaOgreticiAdi: 'Can Yazılımcı',
    adres: 'Teknopark Binası No: 5',
  },
];

// Varsayılan alan adı
export const DEFAULT_ALAN_ADI = 'Elektrik-Elektronik Teknolojisi';

// Varsayılan atölye adı - boş, kullanıcı girsin
export const DEFAULT_ATOLYE_ADI = '';

// Font boyutu ayarları
export const MIN_FONT_SIZE = 10;
export const MAX_FONT_SIZE = 20;
export const DEFAULT_FONT_SIZE = 14;

// Sidebar genişlik ayarları
export const MIN_SIDEBAR_WIDTH = 200;
export const MAX_SIDEBAR_WIDTH = 800;
export const DEFAULT_SIDEBAR_WIDTH = 256;

// Geliştirici modu aktivasyon sayısı
export const DEV_MODE_CLICK_COUNT = 5;

// Toast gösterim süresi (ms)
export const TOAST_DURATION = 2000;

// LocalStorage anahtarları
export const LS_KEYS = {
  USER_INFO: 'userInfo',
  THEME: 'theme',
  FONT_SIZE: 'fontSize',
  SIDEBAR_WIDTH: 'sidebarWidth',
  SCHOOL_INFO: 'schoolInfo',
  WORK_CALENDAR: 'workCalendar',
  MERGED_WEEKS: 'mergedWeeks',
  ALAN_ADI: 'alanAdi',
  ATOLYE_ADI: 'atolyeAdi', // ✅ Eklendi
  DALLAR: 'dallar',
  STUDENTS: 'students',
  COMPANIES: 'companies',
  COORDINATORS: 'coordinators',
  MENU_ORDER: 'menuOrder',
};

// Utility fonksiyon: Tema seç
export const getTheme = (theme) => {
  return theme === 'dark' ? THEME_DARK : THEME_LIGHT; // null ise de light döner
};
