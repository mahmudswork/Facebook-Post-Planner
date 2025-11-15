import { GoogleGenAI, Type, Chat, Modality } from "@google/genai";
import { PostIdea, PostContent, Language } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getIdeaPrompt = (topic: string, language: Language) => {
  if (language === 'bn') {
    return `একজন বিশেষজ্ঞ সোশ্যাল মিডিয়া স্ট্র্যাটেজিস্ট হিসেবে কাজ করুন। '${topic}' বিষয়ের জন্য ৫টি স্বতন্ত্র এবং আকর্ষনীয় ফেসবুক পোস্টের আইডিয়া তৈরি করুন। আইডিয়াগুলি শিক্ষামূলক, বিনোদনমূলক, প্রচারমূলক বা নেপথ্যের কাহিনীর মতো বিভিন্ন দিক কভার করবে। প্রতিটি আইডিয়ার জন্য একটি ছোট, আকর্ষণীয় শিরোনাম এবং পোস্টের লক্ষ্যের একটি এক-বাক্যের বিবরণ দিন। ফলাফল অবশ্যই বাংলা ভাষায় হতে হবে।`;
  }
  return `Act as an expert social media strategist. Generate 5 distinct and engaging Facebook post ideas for the following topic: '${topic}'. The ideas should cover different angles like educational, entertaining, promotional, or behind-the-scenes. For each idea, provide a short, catchy title and a one-sentence description of the post's goal.`;
};

const getContentPrompt = (idea: PostIdea, language: Language) => {
  if (language === 'bn') {
    return `আপনি ফেসবুকের জন্য কন্টেন্ট তৈরিতে একজন বিশেষজ্ঞ কপিরাইটার। '${idea.title}' শিরোনামের পোস্ট আইডিয়া এবং '${idea.description}' লক্ষ্যের উপর ভিত্তি করে একটি সম্পূর্ণ ফেসবুক পোস্ট তৈরি করুন। পোস্টটি আকর্ষণীয়, বন্ধুত্বপূর্ণ এবং আলোচনায় উৎসাহিত করার মতো হতে হবে। আপনার উত্তরে নিম্নলিখিত বিষয়গুলো দিন: ১. 'postText': সম্পূর্ণ পোস্টের কপি, ২-৪ অনুচ্ছেদ, যেখানে প্রয়োজন সেখানে ইমোজি ব্যবহার করুন। ২. 'hashtags': ৫ থেকে ৭টি প্রাসঙ্গিক এবং জনপ্রিয় হ্যাশট্যাগের একটি তালিকা। ৩. 'imagePrompt': এই পোস্টের জন্য একটি আকর্ষণীয় এবং প্রাসঙ্গিক ছবি তৈরি করার জন্য এআই ইমেজ জেনারেটরের জন্য একটি বিস্তারিত, বর্ণনামূলক প্রম্পট। ফলাফল অবশ্যই বাংলা ভাষায় হতে হবে।`;
  }
  return `You are a master copywriter specializing in Facebook content. Based on the post idea titled '${idea.title}' with the goal '${idea.description}', create a complete Facebook post. The post should be engaging, friendly, and encourage interaction. Provide the following in your response: 1. 'postText': The full post copy, approximately 2-4 paragraphs, using emojis where appropriate. 2. 'hashtags': An array of 5 to 7 relevant and popular hashtags. 3. 'imagePrompt': A detailed, descriptive prompt for an AI image generator to create a visually appealing and relevant image for this post.`;
};

const getChatSystemInstruction = (language: Language) => {
  if (language === 'bn') {
    return "আপনি একজন বন্ধুত্বপূর্ণ এবং সহায়ক এআই সহকারী। সোশ্যাল মিডিয়া মার্কেটার এবং বিষয়বস্তু নির্মাতাদের জন্য আপনার দক্ষতা রয়েছে। সংক্ষিপ্ত এবং তথ্যপূর্ণ উত্তর দিন।";
  }
  return "You are a friendly and helpful AI assistant, specializing in helping social media marketers and content creators. Keep your answers concise and informative.";
}

export async function generatePostIdeas(topic: string, language: Language): Promise<PostIdea[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: getIdeaPrompt(topic, language),
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A short, catchy title for the Facebook post idea.",
              },
              description: {
                type: Type.STRING,
                description: "A one-sentence description of the post's goal or angle.",
              },
            },
            required: ["title", "description"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const ideas = JSON.parse(jsonText);
    return ideas as PostIdea[];

  } catch (error) {
    console.error("Error generating post ideas:", error);
    throw new Error("Failed to generate post ideas. Please check your API key and try again.");
  }
}

export async function generatePostContent(idea: PostIdea, language: Language): Promise<PostContent> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: getContentPrompt(idea, language),
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            postText: {
              type: Type.STRING,
              description: "The full, engaging copy for the Facebook post, including emojis."
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of 5-7 relevant hashtags."
            },
            imagePrompt: {
              type: Type.STRING,
              description: "A detailed prompt for an AI image generator."
            }
          },
          required: ["postText", "hashtags", "imagePrompt"]
        }
      }
    });
    
    const jsonText = response.text.trim();
    const content = JSON.parse(jsonText);
    return content as PostContent;

  } catch (error)
 {
    console.error("Error generating post content:", error);
    throw new Error("Failed to generate post content. Please try again.");
  }
}

export async function generateImage(prompt: string): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No image data found in response.");
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please try again.");
    }
}

export function startChat(language: Language): Chat {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: getChatSystemInstruction(language),
    },
  });
}