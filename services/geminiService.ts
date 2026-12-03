import { GoogleGenAI, Type } from '@google/genai';
import { getStoredGeminiKey } from '../bridge/byok';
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
  PerformanceResult,
} from '../types';
import { AVADA_PRODUCTS, TRANSLATION_LANGUAGES } from '../constants';

export function getGenAIClient(): GoogleGenAI | null {
  const apiKey = getStoredGeminiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

/**
 * Studio Constitution rule: never emit '-', '—', or '–' inside spoken dialogue, VO, or subtitle text.
 */
export function sanitizeSpokenText(input: string): string {
  if (!input) return '';
  return input
    .replace(/[\u2014\u2013\-]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function sanitizeSrtBlock(rawSrt: string): string {
  return rawSrt
    .split(/\r?\n/)
    .map((line) => {
      if (/^\d+$/.test(line.trim()) || line.includes('-->')) {
        return line;
      }
      return sanitizeSpokenText(line);
    })
    .join('\n')
    .trim();
}

function splitCleanSentences(text: string): string[] {
  const clean = sanitizeSpokenText(text.replace(/\r?\n+/g, ' '));
  if (!clean) {
    return [
      'Your Shopify store is leaking conversions when heavy product pages stall on mobile.',
      'Here is the step by step workflow to fix speed, clarity, and buyer trust today.',
    ];
  }
  const parts = clean
    .split(/(?<=[.!?])\s+/)
    .map((s) => sanitizeSpokenText(s))
    .filter(Boolean);
  return parts.length > 0 ? parts : [clean];
}

async function runGeminiJson<T>(
  prompt: unknown,
  schema: unknown,
  buildDemo: () => T
): Promise<T> {
  const ai = getGenAIClient();
  if (!ai) {
    return buildDemo();
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt as never,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema as never,
      },
    });
    const text = (response.text ?? '').trim();
    if (!text) return buildDemo();
    return JSON.parse(text) as T;
  } catch (error) {
    console.warn('Gemini BYOK request unavailable, using Demo Sandbox fallback:', error);
    return buildDemo();
  }
}

export const generateTopicIdeas = async (topic: string): Promise<TopicIdeationResult> => {
  const cleanTopic = topic.trim() || 'Shopify conversion optimization';
  const prompt = `You are a YouTube content strategist specializing in ecommerce education. A creator wants to make a video about: "${cleanTopic}". Brainstorm 3 distinct video ideas with title, angle, audience, and suggested_timestamp.`;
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
          },
        },
      },
    },
  };

  return runGeminiJson<TopicIdeationResult>(prompt, schema, () => ({
    ideas: [
      {
        title: `Stop Losing Sales to This ${cleanTopic.slice(0, 38)} Mistake`,
        angle: `A direct diagnostic breakdown showing how ${cleanTopic} quietly slows down store growth and how to verify it in 60 seconds.`,
        audience: 'New Shopify merchants launching their first 100 orders',
        suggested_timestamp: 'Revealing the hidden conversion leak',
      },
      {
        title: `10 Minute Fix: Mastering ${cleanTopic.slice(0, 38)}`,
        angle: `A step by step tactical walkthrough turning ${cleanTopic} into a repeatable weekly optimization routine.`,
        audience: 'Busy solo founders wanting fast measurable wins',
        suggested_timestamp: 'Beginning the live storefront walkthrough',
      },
      {
        title: `Before & After: Fixing ${cleanTopic.slice(0, 38)} Live`,
        angle: `A transparent case study comparing store metrics before and after resolving ${cleanTopic}.`,
        audience: 'Scaling DTC brands optimizing paid traffic ROI',
        suggested_timestamp: 'Live metrics comparison reveal',
      },
    ],
  }));
};

export const generateChannelSetup = async (niche: string): Promise<ChannelSetupResult> => {
  const cleanNiche = niche.trim() || 'Shopify Ecommerce Growth';
  const prompt = `You are a YouTube branding expert for "${cleanNiche}". Generate 3 channel names, a compelling channel bio, and 10 to 15 keywords.`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      names: { type: Type.ARRAY, items: { type: Type.STRING } },
      bio: { type: Type.STRING },
      keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
  };

  return runGeminiJson<ChannelSetupResult>(prompt, schema, () => ({
    names: [`${cleanNiche.split(' ')[0]} Unlocked`, 'Merchant Launchpad', 'Storefront Signals'],
    bio: `Welcome to ${cleanNiche} HQ, your practical playbook for building fast, high converting online stores. Subscribe for weekly step by step breakdowns, tool comparisons, and live optimization audits.`,
    keywords: [
      cleanNiche.toLowerCase(),
      'shopify growth',
      'ecommerce seo',
      'store speed optimization',
      'conversion rate optimization',
      'shopify apps',
      'avada ecommerce',
      'merchant tutorials',
      'online store launch',
      'product page checklist',
    ],
  }));
};

export const generateAudiencePersona = async (topic: string): Promise<PersonaResult> => {
  const cleanTopic = topic.trim() || 'Shopify store growth';
  const prompt = `For a YouTube video about "${cleanTopic}", generate 2 detailed audience personas with name, age, occupation, goals, and painPoints.`;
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
          },
        },
      },
    },
  };

  return runGeminiJson<PersonaResult>(prompt, schema, () => ({
    personas: [
      {
        name: 'Alex Tran',
        age: 29,
        occupation: 'Independent DTC Store Founder',
        goals: [
          `Solve ${cleanTopic.slice(0, 40)} without hiring an agency`,
          'Lift organic search traffic and repeat checkout rate',
          'Ship weekly product video assets efficiently',
        ],
        painPoints: [
          'Overwhelmed by conflicting technical tutorials',
          'Low mobile conversion despite steady ad clicks',
          'Limited time for manual SEO and asset prep',
        ],
      },
      {
        name: 'Brenda Cole',
        age: 41,
        occupation: 'Omnichannel Boutique Owner',
        goals: [
          'Unify brick and mortar inventory with Shopify storefront',
          'Build buyer trust quickly for first time online shoppers',
          'Create clear video guides that reduce support tickets',
        ],
        painPoints: [
          'Technical setup steps feel intimidating',
          'Slow product image pages hurt mobile shoppers',
          'Unsure which automation apps actually move revenue',
        ],
      },
    ],
  }));
};

export const generateContentCalendar = async (videoIdeas: string): Promise<CalendarResult> => {
  const lines = videoIdeas
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstIdea = lines[0] || 'How to Fix Store Speed and SEO Leaks';
  const secondIdea = lines[1] || '3 Product Page Upgrades That Lift Checkout Trust';

  const prompt = `Organize these video ideas into a weekly schedule with day, time, video_title, and community_post_hook: "${videoIdeas}"`;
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
            community_post_hook: { type: Type.STRING },
          },
        },
      },
    },
  };

  return runGeminiJson<CalendarResult>(prompt, schema, () => ({
    schedule: [
      {
        day: 'Tuesday',
        time: '11:00 AM EST',
        video_title: firstIdea,
        community_post_hook: `New breakdown drops tomorrow: ${firstIdea}. Drop your storefront URL below if you want a live audit!`,
      },
      {
        day: 'Thursday',
        time: '10:00 AM EST',
        video_title: secondIdea,
        community_post_hook: `Quick Thursday checklist: ${secondIdea}. Watch the step by step demo at 10 AM EST.`,
      },
    ],
  }));
};

export const generateVideoScript = async (
  topic: string,
  products: AvadaProduct[]
): Promise<ScriptResult> => {
  const cleanTopic = sanitizeSpokenText(topic) || 'common Shopify growth mistakes';
  const productContext = JSON.stringify(
    products.map((p) => ({ name: p.name, description: p.description, features: p.features })),
    null,
    2
  );
  const prompt = `Create a YouTube script outline for "${cleanTopic}" recommending 1 to 3 relevant apps from:\n${productContext}\nAvoid hyphens or dashes inside spoken lines.`;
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
          callToAction: { type: Type.STRING },
        },
      },
      recommendedProducts: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            url: { type: Type.STRING },
            features: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
  };

  const selected = products.length >= 2 ? [products[0], products[2] || products[1]] : AVADA_PRODUCTS.slice(0, 2);

  return runGeminiJson<ScriptResult>(prompt, schema, () => ({
    scriptOutline: {
      hook: sanitizeSpokenText(
        `Your Shopify store may be losing qualified buyers right now because of ${cleanTopic}, and today we are fixing it in minutes.`
      ),
      introduction: sanitizeSpokenText(
        `Welcome back to the channel. Let us break down why ${cleanTopic} impacts conversion and what top stores do differently.`
      ),
      problemExplanation: sanitizeSpokenText(
        `When storefront speed and trust signals lag behind, mobile visitors bounce before reaching checkout. That hurts both ad efficiency and organic search visibility.`
      ),
      solutions: sanitizeSpokenText(
        `Start with manual cleanup on your top five product pages, then automate recurring checks using ${selected.map((p) => p.name).join(' and ')} so every new product ships optimized.`
      ),
      callToAction: sanitizeSpokenText(
        `Which storefront bottleneck should we audit next? Leave your question in the comments, check the linked tools below, and subscribe for weekly growth playbooks.`
      ),
    },
    recommendedProducts: selected,
  }));
};

export const generateVideoOptimization = async (
  script: string,
  products: AvadaProduct[]
): Promise<OptimizerResult> => {
  const productContext = products.map((p) => p.name).join(' and ') || 'Avada SEO Image Optimiser';
  const cleanSummary = sanitizeSpokenText(script).slice(0, 180) || 'Shopify storefront speed and SEO workflow';
  const prompt = `Generate 3 high-CTR YouTube titles, a keyword-rich description mentioning ${productContext}, and 10 tags for: "${cleanSummary}".`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      titles: { type: Type.ARRAY, items: { type: Type.STRING } },
      description: { type: Type.STRING },
      tags: { type: Type.ARRAY, items: { type: Type.STRING } },
      recommendedProducts: {
        type: Type.ARRAY,
        items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } },
      },
    },
  };

  return runGeminiJson<OptimizerResult>(prompt, schema, () => ({
    titles: [
      `Stop Losing Mobile Buyers: Fix Your Shopify Funnel Fast`,
      `How I Boosted Store Speed & SEO Without Heavy Code`,
      `The #1 Checkout & Speed Audit Every Shopify Brand Needs`,
    ],
    description: `In this walkthrough we fix the core bottleneck behind: ${cleanSummary}\n\nFeatured Workflow Tools: ${productContext}\n\nCHAPTERS:\n00:00 Hook & Storefront Audit\n01:30 Core Bottleneck Breakdown\n03:45 Automated Fix & Results\n\n#Shopify #ShopifySEO #EcommerceGrowth`,
    tags: [
      'shopify seo',
      'shopify speed optimization',
      'increase shopify sales',
      'ecommerce tutorial',
      'shopify apps',
      'conversion optimization',
      'avada ecommerce',
      ...products.map((p) => p.name.toLowerCase()),
    ],
    recommendedProducts: products,
  }));
};

export const generateEnhancedSeo = async (script: string): Promise<EnhancedSeoResult> => {
  const cleanSnippet = sanitizeSpokenText(script).slice(0, 140) || 'Shopify store optimization workflow';
  const prompt = `Generate YouTube chapters, 5 to 10 hashtags, and an enhancedDescription for: "${cleanSnippet}"`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      chapters: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            timestamp: { type: Type.STRING },
            title: { type: Type.STRING },
          },
        },
      },
      hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
      enhancedDescription: { type: Type.STRING },
    },
  };

  return runGeminiJson<EnhancedSeoResult>(prompt, schema, () => ({
    chapters: [
      { timestamp: '00:00', title: 'Opening Hook & Storefront Diagnostic' },
      { timestamp: '01:15', title: 'Why Page Speed & Clarity Drive Conversions' },
      { timestamp: '02:50', title: 'Step by Step Manual Optimization' },
      { timestamp: '04:30', title: 'Automating Workflow & Launch Checklist' },
    ],
    hashtags: [
      '#ShopifySEO',
      '#ShopifyTips',
      '#EcommerceGrowth',
      '#ConversionOptimization',
      '#OnlineStore',
      '#CreatorPlaybook',
    ],
    enhancedDescription: `Ready to turn more store visitors into paying buyers?\n\nIn today's breakdown: ${cleanSnippet}\n\nWhat part of your storefront funnel needs the biggest lift right now? Drop it in the comments!\n\nResources & Links:\n* Store Audit Checklist: [Affiliate Link Here]\n* Automation Stack: [Affiliate Link Here]\n\nNext Video: [Related Video Link Here]`,
  }));
};

export const generateThumbnailIdeas = async (videoTitle: string): Promise<ThumbnailResult> => {
  const cleanTitle = videoTitle.trim() || 'Fix Your Shopify Speed Fast';
  const prompt = `Brainstorm 2 distinct high-CTR YouTube thumbnail concepts for "${cleanTitle}".`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      concepts: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            style: { type: Type.STRING },
            description: { type: Type.STRING },
          },
        },
      },
    },
  };

  return runGeminiJson<ThumbnailResult>(prompt, schema, () => ({
    concepts: [
      {
        style: 'High Contrast Diagnostic',
        description: `Midnight dark background with an Amber alert badge reading "FIX THIS" over a storefront speed gauge jumping from 38 to 96 for "${cleanTitle}".`,
      },
      {
        style: 'Split Metric Reveal',
        description: `Clean split frame comparing a stalled mobile checkout on the left against a crisp Cyan verified launch screen on the right with bold 3 word headline.`,
      },
    ],
  }));
};

export const generateVisuals = async (script: string): Promise<VisualsResult> => {
  const cleanSnippet = sanitizeSpokenText(script).slice(0, 120) || 'storefront optimization';
  const prompt = `Suggest 3 engaging visual B-Roll/Animation/Text Overlay/Screencast beats for: "${cleanSnippet}"`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      suggestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            timestamp_idea: { type: Type.STRING },
            visual_type: {
              type: Type.STRING,
              enum: ['B-Roll', 'Animation', 'Text Overlay', 'Screencast'],
            },
            description: { type: Type.STRING },
          },
        },
      },
    },
  };

  return runGeminiJson<VisualsResult>(prompt, schema, () => ({
    suggestions: [
      {
        timestamp_idea: '00:05 · Hook Beat',
        visual_type: 'Animation',
        description: `Motion metric counter highlighting the core insight from: ${cleanSnippet}`,
      },
      {
        timestamp_idea: '01:10 · Proof Demo',
        visual_type: 'Screencast',
        description: 'Live storefront audit screencast zooming into image payload size and load timeline.',
      },
      {
        timestamp_idea: '02:45 · Action Summary',
        visual_type: 'Text Overlay',
        description: 'Clean 3 bullet checklist overlay timed to voiceover cadence.',
      },
    ],
  }));
};

export const generateAudioScript = async (script: string): Promise<AudioResult> => {
  const sentences = splitCleanSentences(script);
  const prompt = `Format this video script with bracketed voiceover delivery notes in brackets like [Confident tone] or [Pause 1s]. Never use hyphens (-), em-dashes (—), or en-dashes (–) anywhere in the output. Script: "${script}"`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      voiceoverScript: { type: Type.STRING },
    },
  };

  const result = await runGeminiJson<AudioResult>(prompt, schema, () => ({
    voiceoverScript: [
      `[Confident and direct] ${sentences[0]}`,
      `[Pause briefly, warm conversational pacing] ${sentences[1] || 'Let us walk through the clean solution step by step.'}`,
      ...sentences.slice(2).map((s) => `[Clear emphasis] ${s}`),
    ].join('\n\n'),
  }));

  return {
    voiceoverScript: sanitizeSpokenText(result.voiceoverScript),
  };
};

function formatSrtSec(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec % 1) * 1000);
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function buildDemoTranslations(script: string): SubtitleResult {
  const sentences = splitCleanSentences(script);
  const buildSrtForLang = (prefix: string): string => {
    let t = 1;
    return sentences
      .map((line, idx) => {
        const dur = Math.max(3, Math.min(6, Math.round(line.split(/\s+/).length / 2.3) + 1));
        const start = formatSrtSec(t);
        const end = formatSrtSec(t + dur);
        t += dur + 0.5;
        const cue = prefix ? `${prefix} ${line}` : line;
        return `${idx + 1}\n${start} --> ${end}\n${sanitizeSpokenText(cue)}`;
      })
      .join('\n\n');
  };

  const translations: Record<string, string> = {};
  for (const lang of TRANSLATION_LANGUAGES) {
    if (lang.code === 'en-US') {
      translations[lang.code] = buildSrtForLang('');
    } else if (lang.code === 'vi-VN') {
      translations[lang.code] = buildSrtForLang('[Phu de VI]');
    } else {
      translations[lang.code] = buildSrtForLang(`[${lang.code}]`);
    }
  }
  return { translations };
}

export const generateSubtitles = async (script: string): Promise<SubtitleResult> => {
  const languageList = TRANSLATION_LANGUAGES.map((lang) => `${lang.name} (${lang.code})`).join(', ');
  const prompt = `Convert this script into .SRT format and translate into: ${languageList}. Never use hyphens (-), em-dashes (—), or en-dashes (–) inside spoken subtitle lines. Script: "${script}"`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      translations: {
        type: Type.OBJECT,
        properties: TRANSLATION_LANGUAGES.reduce((acc, lang) => {
          acc[lang.code] = { type: Type.STRING };
          return acc;
        }, {} as Record<string, { type: Type }>),
      },
    },
  };

  const res = await runGeminiJson<SubtitleResult>(prompt, schema, () =>
    buildDemoTranslations(script)
  );
  const cleaned: Record<string, string> = {};
  for (const [code, srt] of Object.entries(res.translations || {})) {
    cleaned[code] = sanitizeSrtBlock(srt);
  }
  return { translations: cleaned };
};

export const generateSocialPromotion = async (
  videoTitle: string,
  products: AvadaProduct[]
): Promise<SocialPromoResult> => {
  const cleanTitle = videoTitle.trim() || 'Shopify Store Optimization Guide';
  const productContext = products.map((p) => p.name).join(' and ') || 'Avada Growth Stack';
  const prompt = `Create tweetThread, linkedInPost, and tiktokIdea promoting "${cleanTitle}" featuring ${productContext}.`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      tweetThread: { type: Type.ARRAY, items: { type: Type.STRING } },
      linkedInPost: { type: Type.STRING },
      tiktokIdea: { type: Type.STRING },
      recommendedProducts: {
        type: Type.ARRAY,
        items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } },
      },
    },
  };

  return runGeminiJson<SocialPromoResult>(prompt, schema, () => ({
    tweetThread: [
      `New breakdown live: ${cleanTitle}. Here is what actually lifts mobile conversion first.`,
      `We benchmarked real storefront assets alongside ${productContext} to remove manual bottlenecks.`,
      `Watch the full walkthrough and grab the pre launch checklist in our channel link.`,
    ],
    linkedInPost: `Most ecommerce teams focus on ad creative while quiet storefront friction drains conversion.\n\nIn "${cleanTitle}", I break down the exact diagnostic flow and how ${productContext} automates the fixes.\n\nWhat optimization gave your store the biggest lift this quarter?`,
    tiktokIdea: `15 second vertical screen capture showing mobile storefront load jumping from amber warning to emerald green after applying the workflow from "${cleanTitle}".`,
    recommendedProducts: products,
  }));
};

export const generateShortsScript = async (mainScript: string): Promise<ShortsResult> => {
  const sentences = splitCleanSentences(mainScript);
  const prompt = `Repurpose this main script into 2 vertical video Shorts ideas with title, hook, script, and cta. Never use hyphens or dashes in spoken text. Main script: "${mainScript}"`;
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
          },
        },
      },
    },
  };

  const res = await runGeminiJson<ShortsResult>(prompt, schema, () => ({
    shorts: [
      {
        title: '5 Second Storefront Leak Check',
        hook: sanitizeSpokenText('Check this one metric before you spend another dollar on ads.'),
        script: sanitizeSpokenText(sentences[0]),
        cta: sanitizeSpokenText('Watch the full three step walkthrough linked on the channel.'),
      },
      {
        title: 'Instant Checkout Speed Lift',
        hook: sanitizeSpokenText('Why do mobile buyers leave right before checkout?'),
        script: sanitizeSpokenText(
          sentences[1] || 'Clean hero media and clear trust signals cut bounce rate fast.'
        ),
        cta: sanitizeSpokenText('Save this clip and grab the full launch checklist today.'),
      },
    ],
  }));

  return {
    shorts: (res.shorts || []).map((s) => ({
      title: s.title,
      hook: sanitizeSpokenText(s.hook),
      script: sanitizeSpokenText(s.script),
      cta: sanitizeSpokenText(s.cta),
    })),
  };
};

export const generatePublishChecklist = async (videoTitle: string): Promise<ChecklistResult> => {
  const cleanTitle = videoTitle.trim() || 'your upcoming launch video';
  const prompt = `Generate a 6 item pre-publish YouTube checklist with task and reason for "${cleanTitle}".`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      checklist: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            task: { type: Type.STRING },
            reason: { type: Type.STRING },
          },
        },
      },
    },
  };

  return runGeminiJson<ChecklistResult>(prompt, schema, () => ({
    checklist: [
      {
        task: `Lock high CTR title & A/B thumbnail pair for "${cleanTitle}"`,
        reason: 'First 24 hour browse impression click through rate drives algorithmic distribution.',
      },
      {
        task: 'Verify timestamp chapters starting at 00:00',
        reason: 'Improves Google key moments indexing and viewer navigation.',
      },
      {
        task: 'Upload EN & VI .SRT subtitle tracks',
        reason: 'Expands global accessibility and non English search discovery.',
      },
      {
        task: 'Configure End Screen with next pipeline video + subscribe badge',
        reason: 'Extends session watch duration across your channel.',
      },
      {
        task: 'Pin starter question comment with UTM tracked solution links',
        reason: 'Sparks early comment velocity and tracks conversion attribution.',
      },
      {
        task: 'Assign video to primary tutorial playlist',
        reason: 'Strengthens topical session chaining.',
      },
    ],
  }));
};

export const generateQASimulation = async (
  topic: string,
  products: AvadaProduct[]
): Promise<QAResult> => {
  const cleanTopic = topic.trim() || 'Shopify conversion optimization';
  const productContext = products.map((p) => p.name).join(' and ') || 'Avada SEO Image Optimiser';
  const prompt = `Generate 4 realistic viewer Q&A pairs for "${cleanTopic}" mentioning ${productContext}.`;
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
            answer_hint: { type: Type.STRING },
          },
        },
      },
      recommendedProducts: {
        type: Type.ARRAY,
        items: { type: Type.OBJECT, properties: { name: { type: Type.STRING } } },
      },
    },
  };

  return runGeminiJson<QAResult>(prompt, schema, () => ({
    qa_pairs: [
      {
        category: 'Technical',
        question: `How do I verify if ${cleanTopic} is affecting my live store right now?`,
        answer_hint: 'Walk viewers through PageSpeed Insights mobile score and network payload tab.',
      },
      {
        category: 'General',
        question: 'How long does it take to see organic ranking or conversion changes?',
        answer_hint: 'Speed lifts apply immediately; organic search indexing reflects over 2 to 4 weeks.',
      },
      {
        category: 'Product Specific',
        question: `Does ${products[0]?.name || 'Avada SEO Image Optimiser'} work safely with OS 2.0 themes?`,
        answer_hint: 'Confirm non destructive theme integration and automated rollback support.',
      },
      {
        category: 'Product Specific',
        question: `Can I combine ${products[1]?.name || 'Avada Boost Sales'} with existing checkout flows?`,
        answer_hint: 'Explain lightweight script loading and customizable placement controls.',
      },
    ],
    recommendedProducts: products,
  }));
};

export const generateCommentResponses = async (
  comment: string,
  videoTopic: string
): Promise<CommentResponderResult> => {
  const cleanComment = comment.trim() || 'Great tutorial, how do I test mobile speed?';
  const prompt = `Generate 3 reply options (Positive, Negative, Question) for viewer comment "${cleanComment}" on "${videoTopic}".`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      responses: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING, enum: ['Positive', 'Negative', 'Question'] },
            response: { type: Type.STRING },
          },
        },
      },
    },
  };

  return runGeminiJson<CommentResponderResult>(prompt, schema, () => ({
    responses: [
      {
        type: 'Positive',
        response: `Appreciate you watching! Glad this breakdown on ${videoTopic} helped your workflow. Let me know which metric improves first.`,
      },
      {
        type: 'Negative',
        response: `Thanks for the candid feedback on "${cleanComment.slice(0, 60)}". Store setups vary, so let us know your theme stack and we can share a tailored option.`,
      },
      {
        type: 'Question',
        response: `Great question! For "${cleanComment.slice(0, 60)}", start by running a mobile PageSpeed audit and checking image sizes above the fold.`,
      },
    ],
  }));
};

export const analyzePerformance = async (
  videoUrl: string,
  analyticsImage: { mimeType: string; data: string }
): Promise<PerformanceResult> => {
  const buildDemoPerf = (): PerformanceResult => ({
    strengths: [
      `Strong title hook alignment on ${videoUrl || 'uploaded video'} driving above baseline browse CTR.`,
      'Clear mid video demonstration retains core merchant audience.',
    ],
    weaknesses: [
      'Initial 25 second retention dip suggests tightening the spoken intro setup.',
      'Shorts discovery funnel has not yet been linked in pinned comments.',
    ],
    suggestions: [
      'Swap thumbnail variant B if 48 hour CTR drops below 4.5%.',
      'Publish 2 Shorts clips linking directly to the main timestamped solution.',
      'Pin a metric question comment to boost first hour engagement.',
    ],
  });

  const ai = getGenAIClient();
  if (!ai) {
    return buildDemoPerf();
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            text: `Analyze YouTube performance for URL: ${videoUrl} using this analytics screenshot. Return JSON with strengths, weaknesses, and suggestions arrays.`,
          },
          { inlineData: analyticsImage },
        ],
      },
    });
    let textResponse = (response.text ?? '').trim();
    if (textResponse.startsWith('```json')) {
      textResponse = textResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    }
    return JSON.parse(textResponse) as PerformanceResult;
  } catch (error) {
    console.warn('Gemini BYOK performance analysis unavailable, using Demo Sandbox fallback:', error);
    return buildDemoPerf();
  }
};
