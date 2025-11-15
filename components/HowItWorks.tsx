import React from 'react';
import { useI18n } from '../hooks/useI18n';
import { EditIcon, LightbulbIcon, ClipboardCheckIcon } from './icons';

const Step: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 transition-all hover:shadow-2xl hover:-translate-y-1">
    <div className="mb-4 text-indigo-500 dark:text-indigo-400">
      {icon}
    </div>
    <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-200">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-center">{description}</p>
  </div>
);

export const HowItWorks: React.FC = () => {
  const { t } = useI18n();

  return (
    <section>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-700 dark:text-slate-300 mb-8">
          {t.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Step
            icon={<EditIcon className="w-10 h-10" />}
            title={t.step1Title}
            description={t.step1Description}
          />
          <Step
            icon={<LightbulbIcon className="w-10 h-10" />}
            title={t.step2Title}
            description={t.step2Description}
          />
          <Step
            icon={<ClipboardCheckIcon className="w-10 h-10" />}
            title={t.step3Title}
            description={t.step3Description}
          />
        </div>
      </div>
    </section>
  );
};