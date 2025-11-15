import React from 'react';
import { useI18n } from '../hooks/useI18n';

export const Footer: React.FC = () => {
  const { t } = useI18n();
  return (
    <footer className="bg-transparent mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} {t.footerText}</p>
      </div>
    </footer>
  );
};