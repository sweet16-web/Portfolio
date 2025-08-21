'use client';

import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState('tr');

  useEffect(() => {
    setCurrentLang(i18n.language);
  }, [i18n.language]);

  const toggleLanguage = () => {
    const newLang = currentLang === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
    setCurrentLang(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full transition-all duration-300 transform hover:scale-105"
      title={currentLang === 'tr' ? 'Switch to English' : 'Türkçe\'ye geç'}
    >
      <Globe size={18} />
      <span className="font-medium text-sm">
        {currentLang === 'tr' ? 'EN' : 'TR'}
      </span>
    </button>
  );
}