import React from 'react';
import { FacebookIcon, SparklesIcon } from './icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useI18n } from '../hooks/useI18n';

export const Header: React.FC = () => {
  const { t } = useI18n();
  return (
    <header className="bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <FacebookIcon className="h-8 w-8 text-indigo-600" />
            <SparklesIcon className="h-6 w-6 text-yellow-400" />
            <span className="text-xl font-bold text-slate-800 dark:text-slate-200">
              {t.headerTitle}
            </span>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};