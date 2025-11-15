import React, { useState } from 'react';
import { generatePostIdeas, generatePostContent } from '../services/geminiService';
import { PostIdea, PostPlan } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { LightbulbIcon, SparklesIcon, WandIcon } from './icons';
import { useI18n } from '../hooks/useI18n';

interface PostPlannerProps {
  onPostGenerated: (postPlan: PostPlan) => void;
}

export const PostPlanner: React.FC<PostPlannerProps> = ({ onPostGenerated }) => {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState<PostIdea[]>([]);
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(false);
  const [isLoadingContentFor, setIsLoadingContentFor] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { language, t } = useI18n();

  const handleGenerateIdeas = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError(t.errorTopic);
      return;
    }
    setIsLoadingIdeas(true);
    setError(null);
    setIdeas([]);

    try {
      const generatedIdeas = await generatePostIdeas(topic, language);
      setIdeas(generatedIdeas);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorUnknown);
    } finally {
      setIsLoadingIdeas(false);
    }
  };

  const handleGenerateContent = async (idea: PostIdea, index: number) => {
    setIsLoadingContentFor(index);
    setError(null);
    try {
      const content = await generatePostContent(idea, language);
      const newPostPlan: PostPlan = {
        id: new Date().toISOString(),
        ideaTitle: idea.title,
        ...content,
      };
      onPostGenerated(newPostPlan);
      // Reset the state to allow for new ideas
      setTopic('');
      setIdeas([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorUnknown);
    } finally {
      setIsLoadingContentFor(null);
    }
  };

  return (
    <section className="max-w-4xl mx-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl p-6 md:p-10 rounded-3xl shadow-2xl border border-slate-200/50 dark:border-slate-700/50">
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-indigo-100 dark:bg-indigo-500/20 rounded-2xl mb-4">
          <SparklesIcon className="w-12 h-12 text-indigo-500 dark:text-indigo-400" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mt-4 text-slate-800 dark:text-white">
          <span className="text-gradient">{t.plannerTitle}</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mt-4 text-lg max-w-2xl mx-auto">
          {t.plannerDescription}
        </p>
      </div>

      <form onSubmit={handleGenerateIdeas} className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={t.plannerPlaceholder}
          className="flex-grow w-full px-5 py-4 text-lg bg-white/70 dark:bg-slate-900/70 border-2 border-slate-300 dark:border-slate-600 rounded-full focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 focus:outline-none transition-all duration-300"
          disabled={isLoadingIdeas}
        />
        <button
          type="submit"
          disabled={isLoadingIdeas}
          className="flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold text-lg rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoadingIdeas ? (
            <LoadingSpinner />
          ) : (
            <>
              <LightbulbIcon className="w-6 h-6 mr-2" />
              {t.generateIdeasButton}
            </>
          )}
        </button>
      </form>
      
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      {ideas.length > 0 && (
        <div className="mt-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-center text-slate-700 dark:text-slate-300 mb-6">{t.chooseIdea}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ideas.map((idea, index) => (
              <div key={index} className="bg-white/30 dark:bg-slate-700/30 backdrop-blur-md p-6 rounded-2xl border border-slate-200/50 dark:border-slate-600/50 flex flex-col justify-between transition-all hover:shadow-xl hover:-translate-y-1 hover:border-indigo-400">
                <div>
                  <h4 className="font-bold text-xl text-indigo-600 dark:text-indigo-400">{idea.title}</h4>
                  <p className="text-slate-600 dark:text-slate-300 mt-2">{idea.description}</p>
                </div>
                <button
                  onClick={() => handleGenerateContent(idea, index)}
                  disabled={isLoadingContentFor !== null}
                  className="mt-6 w-full flex items-center justify-center px-4 py-3 bg-emerald-500 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-300 disabled:cursor-not-allowed transition-colors duration-300"
                >
                  {isLoadingContentFor === index ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      <WandIcon className="w-5 h-5 mr-2" />
                      {t.developIdeaButton}
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};