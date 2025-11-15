import React from 'react';
import { useI18n } from '../hooks/useI18n';
import { Language } from '../types';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useI18n();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const commonClasses = 'px-4 py-1 rounded-full text-sm font-semibold transition-colors duration-300';
  const activeClasses = 'bg-indigo-600 text-white shadow-md';
  const inactiveClasses = 'text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700';

  return (
    <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
      <button
        onClick={() => handleLanguageChange('en')}
        className={`${commonClasses} ${language === 'en' ? activeClasses : inactiveClasses}`}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        onClick={() => handleLanguageChange('bn')}
        className={`${commonClasses} ${language === 'bn' ? activeClasses : inactiveClasses}`}
        aria-pressed={language === 'bn'}
      >
        BN
      </button>
    </div>
  );
};