import React, { createContext, useState, useContext, useMemo } from 'react';
import { Language } from '../types';

const translations = {
  en: {
    headerTitle: 'AI Post Planner',
    footerText: 'AI Facebook Post Planner. Powered by Gemini.',
    plannerTitle: 'Facebook Post Planner',
    plannerDescription: 'Start by entering a topic or goal, and let AI generate creative post ideas for you.',
    plannerPlaceholder: "e.g., 'Promote a new line of winter jackets'",
    generateIdeasButton: 'Generate Ideas',
    chooseIdea: 'Choose an Idea to Develop',
    developIdeaButton: 'Develop this Idea',
    yourPlannedPosts: 'Your Planned Posts',
    postText: 'Post Text',
    hashtags: 'Hashtags',
    imagePrompt: 'AI Image Prompt',
    imagePreview: 'Image Preview',
    generateImageButton: 'Generate Image',
    generatingImage: 'Generating...',
    imagePlaceholder: 'Your AI-generated image will appear here.',
    errorTopic: 'Please enter a topic.',
    errorUnknown: 'An unknown error occurred.',
    howItWorksTitle: 'How It Works',
    step1Title: 'Enter a Topic',
    step1Description: 'Tell the AI what your post is about. Be as specific as you like!',
    step2Title: 'Choose an Idea',
    step2Description: 'Get five unique post ideas tailored to your topic.',
    step3Title: 'Generate & Copy',
    step3Description: 'Develop your favorite idea into a full post, complete with text, hashtags, and an image prompt.',
    chatbotTitle: 'AI Assistant',
    chatbotPlaceholder: 'Ask anything...',
    chatbotToggleOpen: 'Open Chat',
    chatbotToggleClose: 'Close Chat',
    chatbotWelcome: 'Hello! How can I help you with your social media strategy today?',
    featuresTitle: 'Why You\'ll Love It',
    feature1Title: 'AI-Powered Ideas',
    feature1Description: 'Never run out of inspiration. Get unique, engaging post ideas for any topic instantly.',
    feature2Title: 'Instant Content Creation',
    feature2Description: 'Go from a simple idea to a complete, ready-to-publish post in just one click.',
    feature3Title: 'Multilingual Support',
    feature3Description: 'Effortlessly create content in multiple languages to reach a wider audience.',
    testimonialsTitle: 'What Our Users Say',
    testimonial1: '"This tool is a game-changer! I used to spend hours brainstorming content. Now, I get better ideas in seconds. My engagement has skyrocketed!"',
    testimonial1Name: 'Aisha Rahman',
    testimonial1Role: 'Social Media Manager',
    testimonial2: '"As a small business owner, I wear many hats. The AI Post Planner saves me so much time. It\'s like having a dedicated marketing assistant."',
    testimonial2Name: 'David Chen',
    testimonial2Role: 'Small Business Owner',
    testimonial3: '"I was stuck in a creative rut. The variety of ideas this tool generates is amazing. It helped me find new, exciting angles for my content."',
    testimonial3Name: 'Maria Garcia',
    testimonial3Role: 'Content Creator',
  },
  bn: {
    headerTitle: 'এআই পোস্ট প্ল্যানার',
    footerText: 'এআই ফেসবুক পোস্ট প্ল্যানার। জেমিনি দ্বারা চালিত।',
    plannerTitle: 'ফেসবুক পোস্ট প্ল্যানার',
    plannerDescription: 'একটি বিষয় বা লক্ষ্য লিখে শুরু করুন, এবং এআই আপনার জন্য সৃজনশীল পোস্ট আইডিয়া তৈরি করবে।',
    plannerPlaceholder: "যেমন, 'শীতের জ্যাকেটের নতুন লাইন প্রচার করুন'",
    generateIdeasButton: 'আইডিয়া তৈরি করুন',
    chooseIdea: 'একটি আইডিয়া বেছে নিন',
    developIdeaButton: 'এই আইডিয়াটি তৈরি করুন',
    yourPlannedPosts: 'আপনার পরিকল্পিত পোস্ট',
    postText: 'পোস্টের লেখা',
    hashtags: 'হ্যাশট্যাগ',
    imagePrompt: 'এআই ইমেজ প্রম্পট',
    imagePreview: 'ছবির প্রিভিউ',
    generateImageButton: 'ছবি তৈরি করুন',
    generatingImage: 'তৈরি হচ্ছে...',
    imagePlaceholder: 'আপনার এআই-জেনারেটেড ছবি এখানে দেখা যাবে।',
    errorTopic: 'অনুগ্রহ করে একটি বিষয় লিখুন।',
    errorUnknown: 'একটি অজানা ত্রুটি ঘটেছে।',
    howItWorksTitle: 'কিভাবে কাজ করে',
    step1Title: 'বিষয় লিখুন',
    step1Description: 'আপনার পোস্টটি কী সম্পর্কে তা এআই-কে বলুন। আপনি যতটা নির্দিষ্ট হতে চান!',
    step2Title: 'আইডিয়া বেছে নিন',
    step2Description: 'আপনার বিষয়ের জন্য পাঁচটি অনন্য পোস্ট আইডিয়া পান।',
    step3Title: 'তৈরি করুন ও কপি করুন',
    step3Description: 'আপনার প্রিয় আইডিয়াটি লেখা, হ্যাশট্যাগ এবং একটি ইমেজ প্রম্পট সহ একটি সম্পূর্ণ পোস্টে পরিণত করুন।',
    chatbotTitle: 'এআই সহকারী',
    chatbotPlaceholder: 'কিছু জিজ্ঞেস করুন...',
    chatbotToggleOpen: 'চ্যাট খুলুন',
    chatbotToggleClose: 'চ্যাট বন্ধ করুন',
    chatbotWelcome: 'হ্যালো! আমি আজ আপনার সোশ্যাল মিডিয়া কৌশলে কীভাবে সাহায্য করতে পারি?',
    featuresTitle: 'কেন আপনি এটি পছন্দ করবেন',
    feature1Title: 'এআই-চালিত আইডিয়া',
    feature1Description: 'অনুপ্রেরণার অভাব হবে না। যেকোনো বিষয়ের জন্য তাৎক্ষণিকভাবে অনন্য, আকর্ষণীয় পোস্ট আইডিয়া পান।',
    feature2Title: 'তাত্ক্ষণিক কন্টেন্ট তৈরি',
    feature2Description: 'একটি সাধারণ আইডিয়া থেকে মাত্র এক ক্লিকে প্রকাশের জন্য প্রস্তুত একটি সম্পূর্ণ পোস্টে যান।',
    feature3Title: 'বহুভাষিক সমর্থন',
    feature3Description: '넓观众দের কাছে পৌঁছানোর জন্য অনায়াসে একাধিক ভাষায় কন্টেন্ট তৈরি করুন।',
    testimonialsTitle: 'আমাদের ব্যবহারকারীরা যা বলেন',
    testimonial1: '"এই টুলটি একটি গেম-চেঞ্জার! আমি আগে কন্টেন্ট নিয়ে ঘন্টার পর ঘন্টা চিন্তা করতাম। এখন, আমি সেকেন্ডের মধ্যে আরও ভালো আইডিয়া পাই। আমার এনগেজমেন্ট আকাশচুম্বী!"',
    testimonial1Name: 'আয়েশা রহমান',
    testimonial1Role: 'সোশ্যাল মিডিয়া ম্যানেজার',
    testimonial2: '"একজন ছোট ব্যবসায়ী হিসেবে আমাকে অনেক কাজ করতে হয়। এআই পোস্ট প্ল্যানার আমার অনেক সময় বাঁচায়। এটা যেন একজন নিবেদিত মার্কেটিং সহকারী থাকা।."',
    testimonial2Name: 'ডেভিড চেন',
    testimonial2Role: 'ছোট ব্যবসার মালিক',
    testimonial3: '"আমি একটি সৃজনশীল সংকটে আটকে গিয়েছিলাম। এই টুলটি যে বিভিন্ন ধরণের আইডিয়া তৈরি করে তা আশ্চর্যজনক। এটি আমাকে আমার কন্টেন্টের জন্য নতুন, উত্তেজনাপূর্ণ দিক খুঁজে পেতে সাহায্য করেছে।."',
    testimonial3Name: 'মারিয়া গার্সিয়া',
    testimonial3Role: 'কন্টেন্ট ক্রিয়েটর',
  },
};

type I18nContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof translations.en;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
  }), [language]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};