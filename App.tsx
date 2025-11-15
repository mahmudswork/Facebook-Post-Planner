import React, { useState } from 'react';
import { PostPlanner } from './components/PostPlanner';
import { PostPlan } from './types';
import { PostCard } from './components/PostCard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HowItWorks } from './components/HowItWorks';
import { useI18n } from './hooks/useI18n';
import { Chatbot } from './components/Chatbot';
import { ChatbotToggleButton } from './components/ChatbotToggleButton';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { generateImage } from './services/geminiService';

function App(): React.JSX.Element {
  const [plannedPosts, setPlannedPosts] = useState<PostPlan[]>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { t } = useI18n();

  const addPostPlan = (postPlan: PostPlan) => {
    setPlannedPosts(prevPosts => [postPlan, ...prevPosts]);
  };

  const handleGenerateImage = async (postId: string, prompt: string) => {
    setPlannedPosts(prev => 
      prev.map(p => p.id === postId ? { ...p, isGeneratingImage: true } : p)
    );
    try {
      const imageUrl = await generateImage(prompt);
      setPlannedPosts(prev => 
        prev.map(p => p.id === postId ? { ...p, imageUrl, isGeneratingImage: false } : p)
      );
    } catch (error) {
      console.error("Failed to generate image:", error);
      // Optionally, set an error state on the post item to show in the UI
      setPlannedPosts(prev => 
        prev.map(p => p.id === postId ? { ...p, isGeneratingImage: false } : p)
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <PostPlanner onPostGenerated={addPostPlan} />
        
        {plannedPosts.length > 0 ? (
          <div className="mt-16 animate-fade-in">
            <h2 className="text-4xl font-extrabold text-center mb-10">
              <span className="text-gradient">{t.yourPlannedPosts}</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {plannedPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onGenerateImage={handleGenerateImage}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-16 space-y-20">
             <Features />
             <Testimonials />
             <HowItWorks />
          </div>
        )}
      </main>
      <Footer />
      <ChatbotToggleButton isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />
      {isChatOpen && <Chatbot setIsChatOpen={setIsChatOpen} />}
    </div>
  );
}

export default App;