import React from 'react';
import { VoiceChatIcon, CloseIcon } from './icons';
import { useI18n } from '../hooks/useI18n';

interface ChatbotToggleButtonProps {
  isChatOpen: boolean;
  setIsChatOpen: (isOpen: boolean) => void;
}

export const ChatbotToggleButton: React.FC<ChatbotToggleButtonProps> = ({ isChatOpen, setIsChatOpen }) => {
  const { t } = useI18n();
  return (
    <button
      onClick={() => setIsChatOpen(!isChatOpen)}
      className="fixed bottom-6 right-6 bg-indigo-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-110"
      aria-label={isChatOpen ? t.chatbotToggleClose : t.chatbotToggleOpen}
    >
      {isChatOpen ? (
        <CloseIcon className="w-8 h-8" />
      ) : (
        <VoiceChatIcon className="w-8 h-8" />
      )}
    </button>
  );
};
