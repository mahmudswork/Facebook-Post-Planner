export type Language = 'en' | 'bn';

export interface PostIdea {
  title: string;
  description: string;
}

export interface PostContent {
  postText: string;
  hashtags: string[];
  imagePrompt: string;
}

export interface PostPlan extends PostContent {
  id: string;
  ideaTitle: string;
  imageUrl?: string;
  isGeneratingImage?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}