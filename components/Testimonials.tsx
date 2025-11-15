import React from 'react';
import { useI18n } from '../hooks/useI18n';
import { UserIcon } from './icons';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, role }) => (
  <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center text-center">
    <UserIcon className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-4" />
    <p className="text-slate-600 dark:text-slate-300 italic mb-4">"{quote}"</p>
    <div className="font-semibold text-slate-800 dark:text-slate-200">{name}</div>
    <div className="text-sm text-slate-500 dark:text-slate-400">{role}</div>
  </div>
);

export const Testimonials: React.FC = () => {
  const { t } = useI18n();

  const testimonials = [
    { quote: t.testimonial1, name: t.testimonial1Name, role: t.testimonial1Role },
    { quote: t.testimonial2, name: t.testimonial2Name, role: t.testimonial2Role },
    { quote: t.testimonial3, name: t.testimonial3Name, role: t.testimonial3Role },
  ];

  return (
    <section>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-700 dark:text-slate-300 mb-8">
          {t.testimonialsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
};