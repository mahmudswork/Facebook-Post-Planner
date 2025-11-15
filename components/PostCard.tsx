import React, { useState } from 'react';
import { PostPlan } from '../types';
import { ClipboardIcon, CheckIcon, CameraIcon, HashtagIcon, TextIcon, ImageIcon, WandIcon } from './icons';
import { useI18n } from '../hooks/useI18n';
import { LoadingSpinner } from './LoadingSpinner';

interface PostCardProps {
  post: PostPlan;
  onGenerateImage: (postId: string, prompt: string) => void;
}

const copyToClipboard = (text: string): Promise<void> => {
  return navigator.clipboard.writeText(text);
};

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyToClipboard(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-2 right-2 p-2 rounded-full bg-slate-200/70 dark:bg-slate-600/70 hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors"
      aria-label="Copy to clipboard"
    >
      {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <ClipboardIcon className="w-5 h-5 text-slate-500 dark:text-slate-300" />}
    </button>
  );
};

export const PostCard: React.FC<PostCardProps> = ({ post, onGenerateImage }) => {
  const hashtagsString = post.hashtags.join(' ');
  const { t } = useI18n();

  return (
    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden border border-slate-200/50 dark:border-slate-700/50 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gradient mb-6">{post.ideaTitle}</h3>

        <div className="space-y-6">
           {/* Image Preview */}
          <div>
            <div className="flex items-center text-slate-600 dark:text-slate-300 mb-2">
                <ImageIcon className="w-5 h-5 mr-2" />
                <h4 className="font-semibold">{t.imagePreview}</h4>
            </div>
            <div className="aspect-video bg-slate-200/50 dark:bg-slate-700/50 rounded-lg flex items-center justify-center flex-col p-4 text-center">
                {post.isGeneratingImage ? (
                    <>
                        <LoadingSpinner />
                        <p className="text-sm mt-2 text-slate-500 dark:text-slate-400">{t.generatingImage}</p>
                    </>
                ) : post.imageUrl ? (
                    <img src={post.imageUrl} alt={post.imagePrompt} className="w-full h-full object-cover rounded-lg" />
                ) : (
                    <>
                        <ImageIcon className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-2" />
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{t.imagePlaceholder}</p>
                        <button
                            onClick={() => onGenerateImage(post.id, post.imagePrompt)}
                            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300"
                        >
                            <WandIcon className="w-4 h-4 mr-2" />
                            {t.generateImageButton}
                        </button>
                    </>
                )}
            </div>
          </div>

          {/* Post Text */}
          <div className="relative p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center text-slate-600 dark:text-slate-300 mb-2">
              <TextIcon className="w-5 h-5 mr-2" />
              <h4 className="font-semibold">{t.postText}</h4>
            </div>
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{post.postText}</p>
            <CopyButton textToCopy={post.postText} />
          </div>

          {/* Hashtags */}
          <div className="relative p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
             <div className="flex items-center text-slate-600 dark:text-slate-300 mb-2">
              <HashtagIcon className="w-5 h-5 mr-2" />
              <h4 className="font-semibold">{t.hashtags}</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.hashtags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200 text-sm font-medium rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <CopyButton textToCopy={hashtagsString} />
          </div>

          {/* Image Prompt */}
          <div className="relative p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center text-slate-600 dark:text-slate-300 mb-2">
              <CameraIcon className="w-5 h-5 mr-2" />
              <h4 className="font-semibold">{t.imagePrompt}</h4>
            </div>
            <p className="text-slate-700 dark:text-slate-300 italic">{post.imagePrompt}</p>
            <CopyButton textToCopy={post.imagePrompt} />
          </div>
        </div>
      </div>
    </div>
  );
};