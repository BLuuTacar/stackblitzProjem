import React from 'react';

const WelcomeModal = ({ 
  showWelcomeModal, 
  tempUserName, 
  setTempUserName, 
  tempUserSurname, 
  setTempUserSurname, 
  handleWelcomeSubmit,
  theme,
  fontSize 
}) => {
  const t = theme === 'light' ? {
    card: 'bg-white',
    text: 'text-gray-900',
    textSecondary: 'text-gray-600',
    input: 'bg-white border-gray-300 text-gray-900',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
  } : {
    card: 'bg-gray-800',
    text: 'text-gray-100',
    textSecondary: 'text-gray-400',
    input: 'bg-gray-700 border-gray-600 text-gray-100',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
  };

  if (!showWelcomeModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${t.card} rounded-lg p-8 w-full max-w-md`}>
        <h2 className={`text-2xl font-bold mb-6 text-center ${t.text}`}>
          🎓 Hoş Geldiniz!
        </h2>
        <p className={`mb-6 text-center ${t.textSecondary}`}>
          Lütfen ad ve soyad bilgilerinizi girin
        </p>
        
        <div className="space-y-4">
          <div>
            <label className={`block mb-2 font-semibold ${t.text}`}>Ad</label>
            <input
              type="text"
              value={tempUserName}
              onChange={(e) => setTempUserName(e.target.value)}
              className={`w-full px-4 py-3 rounded border ${t.input}`}
              placeholder="Adınız"
              autoFocus
            />
          </div>
          
          <div>
            <label className={`block mb-2 font-semibold ${t.text}`}>Soyad</label>
            <input
              type="text"
              value={tempUserSurname}
              onChange={(e) => setTempUserSurname(e.target.value)}
              className={`w-full px-4 py-3 rounded border ${t.input}`}
              placeholder="Soyadınız"
              onKeyPress={(e) => e.key === 'Enter' && handleWelcomeSubmit()}
            />
          </div>

          <button
            onClick={handleWelcomeSubmit}
            className={`w-full px-4 py-3 rounded font-bold ${t.button}`}
          >
            Devam Et
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
