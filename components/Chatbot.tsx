import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { startChat } from '../services/geminiService';
import { useI18n } from '../hooks/useI18n';
import { LoadingSpinner } from './LoadingSpinner';
import { CloseIcon, SendIcon, SparklesIcon } from './icons';
import type { Chat } from '@google/genai';

interface ChatbotProps {
    setIsChatOpen: (isOpen: boolean) => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ setIsChatOpen }) => {
    const { language, t } = useI18n();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatRef.current = startChat(language);
        setMessages([{
            role: 'model',
            parts: [{ text: t.chatbotWelcome }]
        }]);
    }, [language, t.chatbotWelcome]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !chatRef.current) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);
        
        // Add a placeholder for the model's response
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);

        try {
            const stream = await chatRef.current.sendMessageStream({ message: input });
            let text = '';
            for await (const chunk of stream) {
                text += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { role: 'model', parts: [{ text }] };
                    return newMessages;
                });
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
            setError(errorMessage);
            setMessages(prev => prev.slice(0, -1)); // Remove placeholder
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <>
        <div 
            className="fixed inset-0 bg-black/30 z-40 animate-backdrop-fade-in"
            onClick={() => setIsChatOpen(false)}
        ></div>
        <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-800 shadow-2xl flex flex-col z-50 animate-slide-in">
            <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                    <SparklesIcon className="w-6 h-6 text-indigo-500" />
                    <h2 className="text-lg font-bold">{t.chatbotTitle}</h2>
                </div>
                <button 
                    onClick={() => setIsChatOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                    aria-label={t.chatbotToggleClose}
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
            </header>

            <div className="flex-grow p-4 overflow-y-auto">
                <div className="flex flex-col gap-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-500 text-white rounded-br-lg' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-lg'}`}>
                                <p className="whitespace-pre-wrap">{msg.parts[0].text}</p>
                            </div>
                        </div>
                    ))}
                    {isLoading && messages[messages.length - 1]?.role === 'user' && (
                        <div className="flex justify-start">
                             <div className="max-w-xs md:max-w-sm px-4 py-2 rounded-2xl bg-slate-200 dark:bg-slate-700">
                                <div className="flex items-center justify-center h-5">
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s] mx-1"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                </div>
                            </div>
                        </div>
                    )}
                     <div ref={messagesEndRef} />
                </div>
            </div>

            {error && <p className="p-4 text-red-500 text-sm">{error}</p>}
            
            <footer className="p-4 border-t border-slate-200 dark:border-slate-700">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={t.chatbotPlaceholder}
                        className="flex-grow w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-full focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
                        aria-label="Send message"
                    >
                       {isLoading ? <LoadingSpinner /> : <SendIcon className="w-5 h-5" />}
                    </button>
                </form>
            </footer>
        </div>
        </>
    );
};