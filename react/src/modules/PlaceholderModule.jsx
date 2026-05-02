import React from 'react';

const PlaceholderModule = ({ title, theme, fontSize }) => {
  const t =
    theme === 'light'
      ? {
          card: 'bg-white',
          text: 'text-gray-900',
          border: 'border-gray-200',
        }
      : {
          card: 'bg-gray-800',
          text: 'text-gray-100',
          border: 'border-gray-700',
        };

  return (
    <div className="p-8">
      <div
        className={`${t.card} rounded-lg border ${t.border} p-12 text-center`}
      >
        <div style={{ fontSize: `${fontSize + 46}px` }}>🚧</div>
        <h3
          className={`font-bold ${t.text} mt-4`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          {title || 'Bu bölüm yakında eklenecek'}
        </h3>
      </div>
    </div>
  );
};

export default PlaceholderModule;
