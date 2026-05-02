import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const DeveloperMode = ({
  alanAdi,
  setAlanAdi,
  dallar,
  setDallar,
  userInfo,
  setUserInfo,
  showToast,
  theme,
  fontSize,
  activeTab,
  devMode,
}) => {
  const t =
    theme === 'light'
      ? {
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
        }
      : {
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
        };

  const addDal = () => {
    const yeniDal = prompt('Yeni dal adı:');
    if (yeniDal && yeniDal.trim()) {
      setDallar([...dallar, { id: Date.now(), ad: yeniDal.trim() }]);
      showToast('Dal eklendi!');
    }
  };

  const deleteDal = (id) => {
    if (window.confirm('Bu dalı silmek istediğinizden emin misiniz?')) {
      setDallar(dallar.filter((d) => d.id !== id));
      showToast('Dal silindi!');
    }
  };

  if (!devMode) return null;

  // Alan Yönetimi Sekmesi
  if (activeTab === 'alan-yonetimi') {
    return (
      <div className="p-6">
        <h2
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          🏫 Alan Yönetimi
        </h2>

        <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
          <div className="mb-6">
            <label
              className={`block mb-2 font-semibold ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Alan Adı
            </label>
            <input
              type="text"
              value={alanAdi}
              onChange={(e) => setAlanAdi(e.target.value)}
              onBlur={() => showToast('Alan adı güncellendi!')}
              className={`w-full px-4 py-2 rounded border ${t.input}`}
              style={{ fontSize: `${fontSize}px` }}
            />
          </div>

          <div className="pt-4">
            <button
              onClick={() => showToast('Alan adı kaydedildi!')}
              className={`w-full px-4 py-3 rounded ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              💾 Kaydet
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dal Yönetimi Sekmesi
  if (activeTab === 'dal-yonetimi') {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 10}px` }}
          >
            📚 Dal Yönetimi
          </h2>
          <button
            onClick={addDal}
            className={`flex items-center gap-2 px-4 py-2 rounded ${t.button}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            <Plus size={20} />
            Yeni Dal
          </button>
        </div>

        <div className={`${t.card} rounded-lg border ${t.border} p-6`}>
          {dallar.length === 0 ? (
            <p
              className={`text-center ${t.textSecondary} py-8`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Henüz dal eklenmemiş
            </p>
          ) : (
            <div className="space-y-2">
              {dallar.map((dal) => (
                <div
                  key={dal.id}
                  className={`flex justify-between items-center p-3 rounded border ${t.border} ${t.hover}`}
                >
                  <span
                    className={t.text}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {dal.ad}
                  </span>
                  <button
                    onClick={() => deleteDal(dal.id)}
                    className="p-2 rounded bg-red-600 hover:bg-red-700 text-white"
                    title="Sil"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Kullanıcı Bilgileri Sekmesi
  if (activeTab === 'kullanici-bilgileri') {
    return (
      <div className="p-6">
        <h2
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          👤 Kullanıcı Bilgileri
        </h2>

        <div className={`${t.card} rounded-lg border-2 border-purple-500 p-6`}>
          <div
            className={`p-4 rounded-lg ${
              theme === 'light' ? 'bg-purple-50' : 'bg-purple-900'
            }`}
          >
            <div className="space-y-4">
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  value={userInfo?.name || ''}
                  onChange={(e) => {
                    if (userInfo && e.target.value.trim()) {
                      const updatedInfo = {
                        ...userInfo,
                        name: e.target.value.trim(),
                      };
                      setUserInfo(updatedInfo);
                      localStorage.setItem(
                        'userInfo',
                        JSON.stringify(updatedInfo)
                      );
                    }
                  }}
                  onBlur={() => showToast('Kullanıcı adı güncellendi!')}
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Kullanıcı Soyadı
                </label>
                <input
                  type="text"
                  value={userInfo?.surname || ''}
                  onChange={(e) => {
                    if (userInfo && e.target.value.trim()) {
                      const updatedInfo = {
                        ...userInfo,
                        surname: e.target.value.trim(),
                      };
                      setUserInfo(updatedInfo);
                      localStorage.setItem(
                        'userInfo',
                        JSON.stringify(updatedInfo)
                      );
                    }
                  }}
                  onBlur={() => showToast('Soyad güncellendi!')}
                  className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
            </div>
            <p className={`mt-4 text-sm ${t.textSecondary}`}>
              ℹ️ Geliştirici modunda tüm kullanıcı bilgilerini
              değiştirebilirsiniz
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default DeveloperMode;
