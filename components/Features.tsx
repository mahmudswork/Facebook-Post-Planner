import React from 'react';
import { useI18n } from '../hooks/useI18n';
import { LightbulbIcon, RocketIcon, GlobeIcon } from './icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center">
    <div className="mb-4 text-indigo-500 dark:text-indigo-400">
      {icon}
    </div>
    <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-200">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400">{description}</p>
  </div>
);

export const Features: React.FC = () => {
  const { t } = useI18n();

  return (
    <section>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-700 dark:text-slate-300 mb-8">
          {t.featuresTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<LightbulbIcon className="w-10 h-10" />}
            title={t.feature1Title}
            description={t.feature1Description}
          />
          <FeatureCard
            icon={<RocketIcon className="w-10 h-10" />}
            title={t.feature2Title}
            description={t.feature2Description}
          />
          <FeatureCard
            icon={<GlobeIcon className="w-10 h-10" />}
            title={t.feature3Title}
            description={t.feature3Description}
          />
        </div>
      </div>
    </section>
  );
};