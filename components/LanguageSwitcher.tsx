
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { LanguageIcon } from './icons';

const LanguageSwitcher: React.FC = () => {
  const { language, toggleLanguage } = useTranslations();

  return (
    <button
      onClick={toggleLanguage}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
      title={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <LanguageIcon />
      <span className="font-semibold">{language === 'ar' ? 'EN' : 'AR'}</span>
    </button>
  );
};

export default LanguageSwitcher;
