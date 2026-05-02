// KoordinatorlukWrapper.jsx - TAM GÜNCELLENMİŞ HALİ

import React, { useState } from 'react';
import KoordinatorlukMainModule from './KoordinatorlukMainModule';
import KoordinatorlukModule from './KoordinatorlukModule';
import AylikDevamsizlikModule from './AylikDevamsizlikModule';
import IsletmeDegerlendirmeModule from './IsletmeDegerlendirmeModule';
import CompanyManagement from './CompanyManagement';
import FormAyarlariModule from './FormAyarlariModule';
import MeslekEgitimiNotuModule from './MeslekEgitimiNotuModule';

const KoordinatorlukWrapper = (props) => {
  const [activePage, setActivePage] = useState('main');
  const [formAyarlariTab, setFormAyarlariTab] = useState('gunluk'); // ✅ YENİ STATE

  const handleNavigate = (page, initialTab) => {
    // ✅ 2. PARAMETRE EKLENDI
    setActivePage(page);

    // Form Ayarları sayfasına giderken hangi tab açılacak?
    if (page === 'form-ayarlari' && initialTab) {
      setFormAyarlariTab(initialTab);
    }
  };

  const handleBack = () => {
    setActivePage('main');
    setFormAyarlariTab('gunluk'); // Reset
  };

  if (activePage === 'main') {
    return (
      <KoordinatorlukMainModule
        theme={props.theme}
        fontSize={props.fontSize}
        onNavigate={handleNavigate}
      />
    );
  }

  if (activePage === 'isletme') {
    return (
      <div>
        <div className="p-4">
          <button
            onClick={handleBack}
            className={`flex items-center gap-2 px-4 py-2 rounded ${
              props.theme === 'light'
                ? 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
            }`}
            style={{ fontSize: `${props.fontSize}px` }}
          >
            Geri
          </button>
        </div>

        <CompanyManagement
          businessCompanies={props.businessCompanies}
          setBusinessCompanies={props.setBusinessCompanies}
          coordinators={props.coordinators}
          setCoordinators={props.setCoordinators}
          searchCompanyTerm={props.searchCompanyTerm}
          setSearchCompanyTerm={props.setSearchCompanyTerm}
          newCoordinatorName={props.newCoordinatorName}
          setNewCoordinatorName={props.setNewCoordinatorName}
          editingCoordinatorId={props.editingCoordinatorId}
          setEditingCoordinatorId={props.setEditingCoordinatorId}
          editingCoordinatorName={props.editingCoordinatorName}
          setEditingCoordinatorName={props.setEditingCoordinatorName}
          showModal={props.showModal}
          setShowModal={props.setShowModal}
          modalMode={props.modalMode}
          setModalMode={props.setModalMode}
          formData={props.formData}
          setFormData={props.setFormData}
          editingId={props.editingId}
          setEditingId={props.setEditingId}
          setDeleteConfirm={props.setDeleteConfirm}
          showToast={props.showToast}
          theme={props.theme}
          fontSize={props.fontSize}
          activeTab="koordinatorluk"
          userInfo={props.userInfo}
          onNavigate={handleNavigate}
          students={props.students}
        />
      </div>
    );
  }

  // Koordinatörlük (eski haftalık)
  if (activePage === 'koordinatorluk') {
    return (
      <KoordinatorlukModule
        {...props}
        onBack={handleBack}
        onNavigate={handleNavigate}
        companyDays={props.companyDays}
        setCompanyDays={props.setCompanyDays}
        dallar={props.dallar}
        alanAdi={props.alanAdi}
      />
    );
  }

  if (activePage === 'aylik-devamsizlik') {
    return <AylikDevamsizlikModule {...props} onBack={handleBack} />;
  }

  if (activePage === 'meslek-egitimi') {
    return (
      <MeslekEgitimiNotuModule
        {...props}
        onBack={handleBack}
        dallar={props.dallar}
        alanAdi={props.alanAdi}
      />
    );
  }

  // YENİ: İşletme Aylık Değerlendirme
  if (activePage === 'isletme-degerlendirme') {
    return (
      <IsletmeDegerlendirmeModule
        {...props}
        onBack={handleBack}
        onNavigate={handleNavigate} // ✅ EKLE - NAVİGASYON HATASI DÜZELTİLDİ
        companyDays={props.companyDays}
      />
    );
  }

  if (activePage === 'form-ayarlari') {
    return (
      <FormAyarlariModule
        {...props}
        onBack={handleBack}
        initialTab={formAyarlariTab} // ✅ DİNAMİK TAB
      />
    );
  }

  // Fallback - ana sayfaya dön
  return (
    <KoordinatorlukMainModule
      theme={props.theme}
      fontSize={props.fontSize}
      onNavigate={handleNavigate}
    />
  );
};

export default KoordinatorlukWrapper;
