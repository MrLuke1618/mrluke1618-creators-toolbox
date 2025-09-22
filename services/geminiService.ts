
import { GoogleGenAI, Type } from "@google/genai";
import type { 
    AvadaProduct, 
    TopicIdeationResult, 
    ChannelSetupResult,
    PersonaResult,
    CalendarResult,
    ScriptResult, 
    OptimizerResult,
    EnhancedSeoResult,
    ThumbnailResult,
    VisualsResult,
    AudioResult,
    SubtitleResult,
    SocialPromoResult, 
    ShortsResult,
    ChecklistResult,
    QAResult,
    CommentResponderResult,
    PerformanceResult
} from '../types';
import { AVADA_PRODUCTS, TRANSLATION_LANGUAGES } from "../constants";

// Fix: Adhering to Gemini API guidelines by using process.env.API_KEY. This also resolves the TypeScript error.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.warn("API_KEY environment variable is not set. Using mock data.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "mock_api_key_for_development" });

const mockDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- MOCK API DATA ---
// Enable mock data if the API key is not provided
const MOCK_API_ENABLED = !apiKey;

const getJsonResponse = async (prompt: any, schema: any, mockData: any) => {
    if (MOCK_API_ENABLED) {
        await mockDelay(1500);
        return mockData;
    }

    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: schema
        }
    });
    return JSON.parse(response.text);
}


export const generateTopicIdeas = async (topic: string): Promise<TopicIdeationResult> => {
    const prompt = `You are a YouTube content strategist specializing in e-commerce education for 2025. A creator wants to make a video about the following topic: "${topic}". Brainstorm 3 distinct video ideas based on this. For each idea, provide a catchy, SEO-friendly title, a unique angle targeting new Shopify owners, define the specific audience segment, and a 'suggested_timestamp'. This field should be a brief but descriptive text pinpointing a logical moment for a YouTube chapter break, such as 'Revealing the #1 mistake' or 'Start of the step-by-step tutorial'.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            ideas: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        angle: { type: Type.STRING },
                        audience: { type: Type.STRING },
                        suggested_timestamp: { type: Type.STRING },
                    }
                }
            }
        }
    };
    const mockData = {
        ideas: [
            { title: `Are You Making This #1 Shopify SEO Mistake?`, angle: "A direct, problem-focused video that quickly identifies the mistake and shows its impact on traffic.", audience: "Beginners who don't know what SEO is.", suggested_timestamp: "Revealing the #1 SEO mistake" },
            { title: `Fix Your Shopify SEO in 10 Minutes (2025 Guide)`, angle: "A fast-paced, actionable tutorial that provides immediate value and solutions.", audience: "Busy store owners who want quick results.", suggested_timestamp: "Beginning the 10-minute fix" },
            { title: `The Silent Killer of Your Shopify Store's Traffic`, angle: "A more dramatic, storytelling approach to explain the long-term consequences of bad SEO.", audience: "Merchants who have seen their traffic plateau or decline.", suggested_timestamp: "The 'big reveal' of the silent killer" }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateChannelSetup = async (niche: string): Promise<ChannelSetupResult> => {
    const prompt = `You are a YouTube branding expert. A creator is starting a new channel focused on "${niche}". Generate the following assets for them: 1. An array of 3 creative, brandable channel names. 2. A compelling, keyword-rich channel bio for their "About" page. 3. An array of 10-15 relevant channel keywords to help with discovery.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            names: { type: Type.ARRAY, items: { type: Type.STRING } },
            bio: { type: Type.STRING },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
    };
    const mockData = {
        names: ["Shopify Unlocked", "Ecom Academy", "Merchant Mastery"],
        bio: "Welcome to Shopify Unlocked, your ultimate guide to building a successful e-commerce business. We provide actionable tutorials, app reviews, and growth strategies specifically for Shopify merchants. Whether you're a beginner launching your first store or a seasoned pro looking to scale, our videos will help you master the art of selling online. Subscribe for weekly insights to level-up your Shopify game!",
        keywords: ["shopify tutorial", "ecommerce business", "shopify for beginners", "how to sell on shopify", "shopify apps", "dropshipping", "print on demand", "shopify seo", "increase shopify sales", "shopify store setup", "ecommerce marketing"]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateAudiencePersona = async (topic: string): Promise<PersonaResult> => {
    const prompt = `You are an expert market researcher and YouTube strategist. For a YouTube video about "${topic}", generate an array of 2-3 distinct and detailed audience personas. Each persona should represent a different segment of the target audience. For each persona, provide a name, age, occupation, a list of their primary goals with Shopify, and a list of their key pain points that this video would solve.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            personas: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        age: { type: Type.INTEGER },
                        occupation: { type: Type.STRING },
                        goals: { type: Type.ARRAY, items: { type: Type.STRING } },
                        painPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                    }
                }
            }
        }
    };
    const mockData = {
        personas: [
            {
                name: "Alex",
                age: 28,
                occupation: "Side-Hustle Dropshipper",
                goals: ["Get my first 100 sales.", "Achieve a consistent monthly income.", "Learn how to drive traffic without paying for ads."],
                painPoints: ["Feeling overwhelmed by all the apps and settings.", "Don't know what SEO is or how to do it.", "Struggling to make my store look professional."]
            },
            {
                name: "Brenda",
                age: 42,
                occupation: "Boutique Owner (Physical Store)",
                goals: ["Successfully transition my business online.", "Manage inventory between my physical and online stores.", "Learn digital marketing basics."],
                painPoints: ["Technology feels intimidating.", "Not enough time to learn everything from scratch.", "Worried about online competition."]
            }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateContentCalendar = async (videoIdeas: string): Promise<CalendarResult> => {
    const prompt = `You are a YouTube channel manager. A creator has these video ideas: "${videoIdeas}". Organize them into a simple, one-week content calendar. Suggest the best day and time to post for an e-commerce audience (EST). For each video, write a short, engaging community post hook to announce it.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            schedule: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        day: { type: Type.STRING },
                        time: { type: Type.STRING },
                        video_title: { type: Type.STRING },
                        community_post_hook: { type: Type.STRING }
                    }
                }
            }
        }
    };
    const mockData = {
        schedule: [
            { day: "Tuesday", time: "11:00 AM EST", video_title: "Are You Making This #1 Shopify SEO Mistake?", community_post_hook: "New video dropping tomorrow! Are you making the most common (and costly) Shopify mistake? We're going to fix it together." },
            { day: "Thursday", time: "10:00 AM EST", video_title: "Fix Your Shopify SEO in 10 Minutes (2025 Guide)", community_post_hook: "Got 10 minutes? Let's fix your store's SEO. My new guide goes live tomorrow morning, don't miss it!" },
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};


export const generateVideoScript = async (topic: string, products: AvadaProduct[]): Promise<ScriptResult> => {
    const productContext = JSON.stringify(products.map(p => ({ name: p.name, description: p.description, features: p.features })), null, 2);
    const prompt = `You are a YouTube scriptwriter and e-commerce strategist creating content for Shopify entrepreneurs in 2025. Your task is to create a script outline for a video titled "${topic}".

First, analyze the video topic and the provided list of Avada Shopify apps. From the list, select the 1 to 3 most relevant apps that directly solve the problem presented in the video topic.

Then, write a compelling script outline that first explains the problem, details its consequences, and then provides actionable solutions. Seamlessly and naturally weave in the app(s) you selected as a key part of the solution.

The final output must be a single JSON object containing two keys:
1. "recommendedProducts": An array of the full AvadaProduct objects you selected from the provided list.
2. "scriptOutline": An object containing the script.

The script outline must include:
- A powerful hook (1-2 sentences).
- A brief introduction.
- A clear problem explanation section.
- A solutions section (mentioning both manual methods and the recommended apps).
- A strong, specific, and action-oriented call to action that encourages a specific type of comment, explicitly mentions the linked product(s), and gives a compelling reason to subscribe for future value.

Here is the list of available Avada products:
${productContext}
`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            scriptOutline: {
                type: Type.OBJECT,
                properties: {
                    hook: { type: Type.STRING },
                    introduction: { type: Type.STRING },
                    problemExplanation: { type: Type.STRING },
                    solutions: { type: Type.STRING },
                    callToAction: { type: Type.STRING }
                }
            },
            recommendedProducts: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        url: { type: Type.STRING },
                        features: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        }
    };
     const mockData = {
        scriptOutline: {
            hook: "Your Shopify store is probably leaking money right now because of one simple mistake. And in this video, I'll show you exactly what it is and how to fix it for good.",
            introduction: `We're talking about one of the most common but costly errors new Shopify owners make. It's subtle, but it can crush your sales. Let's dive in.`,
            problemExplanation: "The problem is slow-loading, unoptimized images. This doesn't just annoy visitors; it actively hurts your Google ranking and makes potential customers click away before they even see your products. We'll look at a live example of how this tanks conversion rates.",
            solutions: `The good news is, this is fixable. Manually, you can compress every image... or, you can automate it. The best tool for this is Avada SEO Image Optimiser, which handles image compression, resizing, and ALT text automatically. For an extra boost, Avada Boost Sales can add trust badges to reassure customers while your page loads.`,
            callToAction: `What's the biggest Shopify struggle you're facing right now? Share it in the comments below! If you want to automate the fix I showed today, I've linked the Avada apps in the description. And to make sure you don't miss next week's video on fixing checkout abandonment, hit that subscribe button now.`
        },
        recommendedProducts: [AVADA_PRODUCTS[0], AVADA_PRODUCTS[2]]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateVideoOptimization = async (script: string, products: AvadaProduct[]): Promise<OptimizerResult> => {
    const productContext = products.map(p => p.name).join(' and ');
    const prompt = `You are a YouTube SEO expert focused on the 2025 algorithm. Based on this video script summary: "${script}", which recommends using ${productContext}, generate: 1. An array of 3 high-CTR titles. 2. A keyword-rich YouTube description that naturally mentions the recommended products and includes placeholder timestamps and a related video link. 3. An array of 10-15 relevant tags targeting Shopify beginners. The final output must be a single JSON object.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            titles: { type: Type.ARRAY, items: { type: Type.STRING } },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedProducts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } } } // Dummy for passthrough
        }
    };
    const mockData = {
        titles: [`Stop Making This Shopify Mistake (2025)`, `How I Fixed My Shopify SEO & Doubled Sales`, `The #1 Reason Your Shopify Store Isn't Getting Traffic`],
        description: `Are you making this critical Shopify mistake? In this 2025 guide, we uncover a common error that could be costing you sales and teach you how to fix it. We cover manual methods and how tools like ${productContext} can help.\n\nTIMESTAMPS:\n00:00 - The Mistake Costing You Sales\n02:15 - How to Diagnose The Problem\n04:30 - Step-by-Step Fixes\n\n➡️ Watch next: [Related Video Link Here]\n\n#Shopify #ShopifyTutorial #ShopifySEO`,
        tags: ["shopify mistakes", "shopify tutorial for beginners", "shopify seo 2025", "increase shopify sales", "ecommerce", "shopify apps", "fix slow shopify site", "Avada", ...products.map(p => p.name)],
        recommendedProducts: products // Passthrough
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateEnhancedSeo = async (script: string): Promise<EnhancedSeoResult> => {
    const prompt = `You are a top-tier YouTube SEO and growth strategist. Analyze this video script: "${script}". Generate an advanced SEO package containing: 1. An array of YouTube chapters with SEO-friendly titles and timestamps in "MM:SS" or "HH:MM:SS" format. 2. An array of 5 to 10 strategic hashtags. This should be a mix of broad, popular terms (e.g., #Shopify) and niche, specific terms (e.g., #ShopifySEOtips2025) relevant to the video's content. 3. An "enhancedDescription" that has a conversational tone, seamlessly integrates keywords, asks an engaging question to spark comments, includes a call-to-subscribe, and has clear placeholders like "[Affiliate Link Here]" and "[Related Video Link Here]".`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            chapters: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        timestamp: { type: Type.STRING },
                        title: { type: Type.STRING }
                    }
                }
            },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            enhancedDescription: { type: Type.STRING }
        }
    };
    const mockData = {
        chapters: [
            { timestamp: "00:00", title: "The #1 Mistake Harming Your Store" },
            { timestamp: "01:22", title: "Why Page Speed is Crucial for SEO" },
            { timestamp: "03:05", title: "How to Fix Slow Images (Manual Method)" },
            { timestamp: "05:18", title: "Automating Image Optimization (Easy Method)" },
            { timestamp: "07:45", title: "Final Results & Impact" }
        ],
        hashtags: ["#ShopifySEO", "#ShopifyTutorial", "#EcommerceTips", "#WebsiteOptimization", "#ShopifyForBeginners", "#ShopifyMistakes", "#IncreaseSales"],
        enhancedDescription: "In this Shopify SEO tutorial for 2025, we dive deep into the most common mistake new store owners make: unoptimized images. Learn how slow-loading product photos can hurt your Google rankings and drive customers away, and discover the exact steps to fix it.\n\nWhat's the biggest SEO challenge you're facing right now? Let me know in the comments!\n\n✅ Tools mentioned in this video:\n- Image Compression Tool: [Affiliate Link Here]\n- Shopify App for Automation: [Affiliate Link Here]\n\n🔔 Subscribe for more weekly tips on growing your Shopify store!\n[Link to your channel]\n\n➡️ Watch next: My video on the Top 5 FREE Shopify Apps!\n[Related Video Link Here]"
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateThumbnailIdeas = async (videoTitle: string): Promise<ThumbnailResult> => {
    const prompt = `Brainstorm 2 distinct thumbnail concepts for a YouTube video about fixing a common Shopify mistake, titled "${videoTitle}". For each, suggest a visual style that grabs attention and describe key elements (text, images, icons) that create curiosity and urgency.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            concepts: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        style: { type: Type.STRING },
                        description: { type: Type.STRING }
                    }
                }
            }
        }
    };
    const mockData = {
        concepts: [
            { style: "Bold & Negative", description: "A large, red 'X' over a generic Shopify store icon. Big, bold text: 'STOP DOING THIS!'. A small, intriguing sub-text: 'Shopify Mistake #1'." },
            { style: "Before & After", description: "A split screen. Left side: 'BEFORE' with a red, downward-trending graph and a sad emoji. Right side: 'AFTER' with a green, upward-trending graph and a smiling or money emoji." }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateVisuals = async (script: string): Promise<VisualsResult> => {
    const prompt = `You are a video editor. Based on the following script, suggest 3-4 engaging visual elements to show on screen. For each, provide a timestamp idea (e.g., 'during the introduction'), the type of visual (B-Roll, Animation, Text Overlay, Screencast), and a brief description. Script: "${script}"`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            suggestions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        timestamp_idea: { type: Type.STRING },
                        visual_type: { type: Type.STRING, enum: ['B-Roll', 'Animation', 'Text Overlay', 'Screencast'] },
                        description: { type: Type.STRING }
                    }
                }
            }
        }
    };
    const mockData = {
        suggestions: [
            { timestamp_idea: "00:15 - During introduction", visual_type: "Animation", description: "A simple animation showing a dollar bill flying out of a shopping cart to represent 'leaking money'." },
            { timestamp_idea: "01:05 - When explaining the problem", visual_type: "Screencast", description: "A screen recording of a website loading very slowly, with a frustrated user cursor moving around." },
            { timestamp_idea: "02:30 - When presenting the solution", visual_type: "Text Overlay", description: "Show bullet points of the key steps to fix the problem as they are being mentioned." }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};


export const generateAudioScript = async (script: string): Promise<AudioResult> => {
    const prompt = `You are a voiceover artist coach. Take the following video script about a Shopify mistake and format it for audio recording. Add brief notes in brackets for tone, pacing, or emphasis to make it sound authoritative and helpful. For example: "[concerned tone]" or "[slow down for emphasis]". Script: "${script}"`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            voiceoverScript: { type: Type.STRING }
        }
    };
    const mockData = {
        voiceoverScript: `[Confident and direct] Your Shopify store is probably leaking money right now because of one simple mistake. [Pause for effect] And in this video, I'll show you exactly what it is... and how to fix it for good.\n\n[Shift to a more serious, educational tone] We're talking about one of the most common... but costly... errors new Shopify owners make.`
    };
    return getJsonResponse(prompt, schema, mockData);
};


export const generateSubtitles = async (script: string): Promise<SubtitleResult> => {
    const languageList = TRANSLATION_LANGUAGES.map(lang => `${lang.name} (${lang.code})`).join(', ');
    const prompt = `You are a professional video subtitler and translator. Your task is to perform a two-step process:
1.  **Generate English SRT:** First, convert this script into the standard SRT (SubRip) subtitle format. The SRT must be perfectly formatted with sequential numbers, timestamps (HH:MM:SS,ms), and the corresponding text. Start timestamps at 00:00:01,000 and create new entries every 5-7 seconds.
2.  **Translate:** After creating the English SRT, translate it into the following languages: ${languageList}. For each translation, you MUST strictly preserve the exact same SRT formatting, including the numbers and timestamps. The only thing that should change is the text content.

The final output MUST be a single JSON object with a key named "translations". This object should contain key-value pairs, where the key is the language code (e.g., "en-US", "vi-VN") and the value is the complete, correctly formatted SRT string for that language.

Here is the script: "${script}"`;

    const schema = {
        type: Type.OBJECT,
        properties: {
            translations: {
                type: Type.OBJECT,
                properties: TRANSLATION_LANGUAGES.reduce((acc, lang) => {
                    acc[lang.code] = { type: Type.STRING };
                    return acc;
                }, {} as Record<string, { type: Type }>)
            }
        }
    };

    const mockData = {
        translations: {
            "en-US": `1
00:00:01,000 --> 00:00:06,000
Your Shopify store is probably leaking money right now because of one simple mistake.

2
00:00:06,500 --> 00:00:11,000
And in this video, I'll show you exactly what it is and how to fix it for good.`,
            "vi-VN": `1
00:00:01,000 --> 00:00:06,000
Cửa hàng Shopify của bạn có thể đang thất thoát tiền ngay bây giờ vì một sai lầm đơn giản.

2
00:00:06,500 --> 00:00:11,000
Và trong video này, tôi sẽ cho bạn thấy chính xác đó là gì và cách khắc phục nó.`,
            "es-ES": `1
00:00:01,000 --> 00:00:06,000
Tu tienda de Shopify probablemente está perdiendo dinero en este momento por un simple error.

2
00:00:06,500 --> 00:00:11,000
Y en este video, te mostraré exactamente cuál es y cómo solucionarlo para siempre.`
        }
    };
    return getJsonResponse(prompt, schema, mockData);
};


export const generateSocialPromotion = async (videoTitle: string, products: AvadaProduct[]): Promise<SocialPromoResult> => {
    const productContext = products.map(p => p.name).join(' and ');
    const prompt = `You are a social media manager for a YouTube channel focused on e-commerce education. A new video has been created with the title "${videoTitle}" about fixing a common Shopify mistake, where ${productContext} are suggested as solutions. Generate a JSON object with: "tweetThread" (an array of 2-3 strings starting with a question, with the last tweet having a clear call to action to watch the video), "linkedInPost" (professional, encouraging discussion and ending with a clear CTA), and "tiktokIdea" (describing a clear visual hook and action that points viewers to the main video). Each piece of content must have a strong, action-oriented CTA.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            tweetThread: { type: Type.ARRAY, items: { type: Type.STRING } },
            linkedInPost: { type: Type.STRING },
            tiktokIdea: { type: Type.STRING },
            recommendedProducts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } } } // Dummy for passthrough
        }
    };
    const mockData = {
        tweetThread: ["Are you making the #1 mistake that 90% of new Shopify stores make? 🧵", `It's a "silent killer" for your conversion rates and SEO. I just dropped a full video explaining how to find and fix it.`, "Check it out before it costs you another sale! Link in bio. #Shopify #EcomTips"],
        linkedInPost: `For new Shopify entrepreneurs, it's easy to get caught up in product and marketing, while overlooking foundational errors that quietly sabotage growth. A common one is poor site speed.\n\nIn my latest video, I walk through a step-by-step process to correct this, including how tools like ${productContext} can streamline the solution. Watch the full guide here: [Link to Video]\n\nWhat's the biggest foundational challenge you've faced with your store? Let's discuss in the comments!\n\n#ShopifyTips #EcommerceStrategy`,
        tiktokIdea: "A 15-second fast-paced video. Text on screen: 'Your Shopify store is slow and you don't even know it.' Show a screen recording of a Google PageSpeed Insights score in the 'red'. Then quick-cut to it in the 'green' after the fix. Use a trending 'reveal' audio.",
        recommendedProducts: products // Passthrough
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateShortsScript = async (mainScript: string): Promise<ShortsResult> => {
    const prompt = `You are a short-form video expert. Repurpose the key messages from this main YouTube video script into an array of 2-3 distinct vertical video ideas (for Shorts/TikTok). For each idea, provide a unique title, a strong hook, a concise 15-20 second script, and a specific call-to-action that teases the solution and drives viewers to the full video. Main script: "${mainScript}"`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            shorts: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        hook: { type: Type.STRING },
                        script: { type: Type.STRING },
                        cta: { type: Type.STRING },
                    }
                }
            }
        }
    };
    const mockData = {
        shorts: [
            {
                title: "The #1 Shopify Mistake",
                hook: "STOP making this Shopify mistake!",
                script: "You have un-optimized images that are killing your page speed. This makes customers leave and hurts your Google ranking. You can fix it manually, or use an app to do it automatically.",
                cta: "Want the full 3-step solution? Watch the full video linked in my bio!"
            },
            {
                title: "Fix Your Store Speed in 15s",
                hook: "Is your Shopify store THIS slow?",
                script: "Go to Google PageSpeed Insights and test your site. If your score is red, it's probably because of your images. This is costing you sales every single day.",
                cta: "I show you how to get into the green in my new YouTube video. Link in bio!"
            }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generatePublishChecklist = async (videoTitle: string): Promise<ChecklistResult> => {
    const prompt = `You are a meticulous YouTube channel manager. For a video titled "${videoTitle}", generate a pre-publish checklist of 5-7 essential tasks to maximize its success. For each task, provide a short "reason" explaining why it's important. Tasks should include things like adding info cards, end screens, a pinned comment, etc.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            checklist: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        task: { type: Type.STRING },
                        reason: { type: Type.STRING }
                    }
                }
            }
        }
    };
    const mockData = {
        checklist: [
            { task: "Add Info Cards to relevant moments", reason: "Directs viewers to related videos or products, increasing session time." },
            { task: "Add an End Screen with 2 video suggestions", reason: "Keeps viewers on your channel by suggesting what to watch next." },
            { task: "Write and pin a compelling first comment", reason: "Sparks conversation and allows you to add extra links or context." },
            { task: "Add video to a relevant playlist", reason: "Improves discoverability and encourages binge-watching." },
            { task: "Double-check that subtitles/captions are accurate", reason: "Boosts accessibility and provides more data for SEO." },
            { task: "Ensure the description has all relevant links", reason: "Provides value to the viewer and can drive affiliate revenue or traffic." }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateQASimulation = async (topic: string, products: AvadaProduct[]): Promise<QAResult> => {
    const productContext = products.map(p => p.name).join(' and ');
    const prompt = `You are a customer support specialist for Shopify merchants. A creator is making a video on "${topic}" and might mention ${productContext}. To prepare them for comments, generate an array of 4-5 common questions a new Shopify owner might ask. For each question, provide a category ('General', 'Technical', or 'Product-Specific'), the question itself, and a brief "answer_hint". Ensure some questions are specific to the recommended products.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            qa_pairs: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        category: { type: Type.STRING },
                        question: { type: Type.STRING },
                        answer_hint: { type: Type.STRING }
                    }
                }
            },
            recommendedProducts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } } } // Dummy for passthrough
        }
    };
    const mockData = {
        qa_pairs: [
            { category: "Technical", question: `How can I tell if this is actually a problem on my store?`, answer_hint: "Recommend free tools like Google PageSpeed Insights or GTmetrix." },
            { category: "General", question: "Will fixing this guarantee more sales?", answer_hint: "Explain it's a foundational step that removes friction, but not a magic bullet. It's about improving the odds." },
            { category: "Product-Specific", question: `Is ${products[0]?.name || 'the app'} free? Does it slow down my store?`, answer_hint: "Suggest checking the Shopify App Store for pricing and mention that good optimization apps should improve speed, not hurt it." },
            { category: "Product-Specific", question: `How does ${products[1]?.name || 'the second app'} work with the first one?`, answer_hint: "Explain they solve different problems - one for speed, one for trust - which work together to improve conversions." }
        ],
        recommendedProducts: products
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const generateCommentResponses = async (comment: string, videoTopic: string): Promise<CommentResponderResult> => {
    const prompt = `You are a friendly and professional YouTube community manager. A viewer left the following comment on a video about "${videoTopic}": "${comment}". Generate three distinct, helpful response suggestions: one for a positive tone, one for a negative/critical tone, and one if the comment is a question.`;
    const schema = {
        type: Type.OBJECT,
        properties: {
            responses: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        type: { type: Type.STRING, enum: ['Positive', 'Negative', 'Question'] },
                        response: { type: Type.STRING }
                    }
                }
            }
        }
    };
    const mockData = {
        responses: [
            { type: "Positive", response: "Thanks so much for the kind words! So glad you found it helpful. Let me know if you have any other questions!" },
            { type: "Negative", response: "Appreciate you sharing your perspective! While this method has worked for many, I understand it might not be the perfect fit for every store. Thanks for watching!" },
            { type: "Question", response: "That's a great question! The best way to check that is by using Google's PageSpeed Insights tool. Hope that helps!" }
        ]
    };
    return getJsonResponse(prompt, schema, mockData);
};

export const analyzePerformance = async (videoUrl: string, analyticsImage: { mimeType: string; data: string }): Promise<PerformanceResult> => {
    const prompt = {
        parts: [
            { text: `You are a YouTube strategy analyst. I've uploaded a new video and here's the URL: ${videoUrl}. I've also attached a screenshot of its initial YouTube Analytics data. Based on the video's topic (inferred from the URL) and the metrics in the image (like CTR, watch time, views), provide a simulated performance review. Generate a list of potential "strengths", "weaknesses", and actionable "suggestions" for improvement.` },
            { inlineData: analyticsImage }
        ]
    };

    const schema = {
        type: Type.OBJECT,
        properties: {
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
    };
    const mockData = {
        strengths: ["Analysis: The Click-Through Rate (CTR) is above your channel average, indicating the title and thumbnail are effective.", "The topic is highly relevant and evergreen for the target audience."],
        weaknesses: ["Analysis: The audience retention graph shows a significant drop-off in the first 30 seconds. Your intro might be too slow.", "The views from 'Browse features' are low, suggesting it's not being recommended widely yet."],
        suggestions: ["For your next video, try a faster-paced hook or a 'cold open' to grab attention immediately.", "Create a YouTube Short that summarizes the main point of this video to act as a discovery funnel.", "Engage with all new comments within the first hour to boost initial engagement signals."]
    };
    // Note: The multimodal model is not available for JSON mode, so we handle it differently.
    if (MOCK_API_ENABLED) {
        await mockDelay(1500);
        return mockData;
    }
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
        model,
        contents: prompt
    });
    // This assumes the model can follow instructions to return a JSON-like string.
    // In a real app, you might need more robust parsing.
    try {
        let textResponse = response.text.trim();
        if (textResponse.startsWith('```json')) {
            textResponse = textResponse.substring(7, textResponse.length - 3);
        }
        return JSON.parse(textResponse);
    } catch (e) {
        console.error("Failed to parse JSON from multimodal response:", response.text);
        // Fallback or error handling
        return { strengths: ["Failed to parse response."], weaknesses: [], suggestions: [] };
    }
};
