
import { Tool, ToolCategory, ToolInfo, AvadaProduct, CategorizedTools } from './types';

export const TOOLS: ToolInfo[] = [
  // == PLANNING ==
  {
    id: Tool.CHANNEL_SETUP,
    name: 'Channel Setup',
    description: 'Establish your brand with channel names, a bio, and keywords.',
    category: ToolCategory.PLANNING,
  },
  {
    id: Tool.AUDIENCE_PERSONA_GENERATOR,
    name: 'Audience Persona',
    description: 'Generate multiple, detailed personas for your target viewer.',
    category: ToolCategory.PLANNING,
  },
  {
    id: Tool.TOPIC_IDEATION,
    name: 'Topic Ideation',
    description: 'Brainstorm distinct video ideas based on a core topic or problem.',
    category: ToolCategory.PLANNING,
  },
  {
    id: Tool.CONTENT_CALENDAR,
    name: 'Content Calendar',
    description: 'Organize your video ideas into a weekly content schedule.',
    category: ToolCategory.PLANNING,
  },
  
  // == PRODUCTION ==
  {
    id: Tool.VIDEO_SCRIPT_GENERATOR,
    name: 'Script Outline',
    description: 'Generate a structured script with a hook, solutions, and CTA.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.VIDEO_OPTIMIZER,
    name: 'Video Optimizer',
    description: 'Craft SEO-friendly titles, descriptions, and tags for YouTube.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.ENHANCED_SEO,
    name: 'Enhance SEO',
    description: 'Create chapters, hashtags, and an enhanced description.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.THUMBNAIL_GENERATOR,
    name: 'Thumbnail Ideas',
    description: 'Get creative concepts for high-impact video thumbnails.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.VISUALS_SUGGESTER,
    name: 'B-Roll & Visuals',
    description: 'Get ideas for B-Roll, animations, and graphics for your script.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.AUDIO_GENERATOR,
    name: 'Audio & Voiceover',
    description: 'Prepare your script for recording with voiceover notes.',
    category: ToolCategory.PRODUCTION,
  },
  {
    id: Tool.SUBTITLE_GENERATOR,
    name: 'Subtitle Generator',
    description: 'Create SRT-formatted subtitles in 15 languages from your script.',
    category: ToolCategory.PRODUCTION,
  },

  // == PUBLISHING ==
  {
    id: Tool.SOCIAL_MEDIA_PROMOTER,
    name: 'Social Media Promoter',
    description: 'Create promotional content for multiple platforms.',
    category: ToolCategory.PUBLISHING,
  },
  {
    id: Tool.SHORTS_CLIPPER,
    name: 'Shorts & TikTok Clipper',
    description: 'Repurpose your main script into multiple short video ideas.',
    category: ToolCategory.PUBLISHING,
  },
  {
    id: Tool.PUBLISH_CHECKLIST,
    name: 'Pre-Publish Checklist',
    description: 'Generate a final checklist before publishing your video.',
    category: ToolCategory.PUBLISHING,
  },

  // == POST-PUBLISHING ==
  {
    id: Tool.QA_SIMULATOR,
    name: 'Audience Q&A',
    description: 'Anticipate viewer questions and technical issues for your video.',
    category: ToolCategory.POST_PUBLISHING,
  },
  {
    id: Tool.COMMENT_RESPONDER,
    name: 'Comment Responder',
    description: 'Generate thoughtful replies to common viewer comments.',
    category: ToolCategory.POST_PUBLISHING,
  },
  {
    id: Tool.PERFORMANCE_ANALYZER,
    name: 'Performance Analyzer',
    description: 'Analyze a video\'s URL and analytics for feedback.',
    category: ToolCategory.POST_PUBLISHING,
  }
];

// Re-order tools to match the new logical flow
const orderedTools = {
    [ToolCategory.PLANNING]: [Tool.CHANNEL_SETUP, Tool.AUDIENCE_PERSONA_GENERATOR, Tool.TOPIC_IDEATION, Tool.CONTENT_CALENDAR],
    [ToolCategory.PRODUCTION]: [Tool.VIDEO_SCRIPT_GENERATOR, Tool.VIDEO_OPTIMIZER, Tool.ENHANCED_SEO, Tool.THUMBNAIL_GENERATOR, Tool.VISUALS_SUGGESTER, Tool.AUDIO_GENERATOR, Tool.SUBTITLE_GENERATOR],
    [ToolCategory.PUBLISHING]: [Tool.SOCIAL_MEDIA_PROMOTER, Tool.SHORTS_CLIPPER, Tool.PUBLISH_CHECKLIST],
    [ToolCategory.POST_PUBLISHING]: [Tool.QA_SIMULATOR, Tool.COMMENT_RESPONDER, Tool.PERFORMANCE_ANALYZER]
};

export const CATEGORIZED_TOOLS: CategorizedTools[] = [
    {
        category: ToolCategory.PLANNING,
        name: 'Planning',
        icon: 'fas fa-lightbulb',
        tools: orderedTools[ToolCategory.PLANNING].map(id => TOOLS.find(t => t.id === id)!)
    },
    {
        category: ToolCategory.PRODUCTION,
        name: 'Production',
        icon: 'fas fa-video',
        tools: orderedTools[ToolCategory.PRODUCTION].map(id => TOOLS.find(t => t.id === id)!)
    },
    {
        category: ToolCategory.PUBLISHING,
        name: 'Publishing',
        icon: 'fas fa-rocket',
        tools: orderedTools[ToolCategory.PUBLISHING].map(id => TOOLS.find(t => t.id === id)!)
    },
    {
        category: ToolCategory.POST_PUBLISHING,
        name: 'Post-Publishing',
        icon: 'fas fa-chart-line',
        tools: orderedTools[ToolCategory.POST_PUBLISHING].map(id => TOOLS.find(t => t.id === id)!)
    }
]

export const AVADA_PRODUCTS: AvadaProduct[] = [
    { 
        name: "Avada SEO Image Optimiser", 
        description: "Improve search visibility with AI SEO Audit, On-Page SEO Optimizer, Page Speed & Image Optimizer.",
        url: "https://apps.shopify.com/avada-seo-suite?utm_source=event_shopx_2025&utm_medium=website",
        features: ["AI SEO Audit", "Page Speed & Image Optimizer", "JSON-LD & Rich Snippets", "Sitemap & Redirects"]
    },
    { 
        name: "SEO On: AI Blog Post Builder", 
        description: "Write SEO-friendly AI blog posts in a minute and drive organic traffic to your store.",
        url: "https://apps.shopify.com/seoon-blog?utm_source=event_shopx_2025&utm_medium=website",
        features: ["AI Blog Post Generation", "Instant SEO Suggestions", "Keyword Research Tool", "Multi-language Support"]
    },
    { 
        name: "Avada Boost Sales Trust Badges", 
        description: "A sales solution designed to skyrocket your sales with 8+ features in one, including trust badges and sales popups.",
        url: "https://apps.shopify.com/avada-boost-sales?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Trust Badge Library", "Real-time Sales Popups", "Free Shipping Bar", "Fully Customizable Designs"]
    },
    { 
        name: "AOV.ai: Free Gifts BOGO & BXGY", 
        description: "Sell more, do less with AI-powered gift strategies: Free Gift with Purchase, BOGO, Buy X Get Y.",
        url: "https://apps.shopify.com/avada-upsell?utm_source=event_shopx_2025&utm_medium=website",
        features: ["AI Campaign Recommendations", "BOGO & Buy X Get Y", "Free Gift with Purchase", "Milestone Rewards"]
    },
    { 
        name: "AOV Bundles Volume Discounts", 
        description: "Create seamless bundle offers and smart volume discounts that encourage customers to buy more.",
        url: "https://apps.shopify.com/aov-bundle-upsell?utm_source=event_shopx_2025&utm_medium=website",
        features: ["AI-Recommended Bundles", "Fixed & Mix-and-Match Bundles", "Quantity Breaks/Volume Discounts", "Frequently Bought Together"]
    },
    { 
        name: "AOV.ai Post Purchase Upsell", 
        description: "Sell more, do less - Boost AOV with checkout upsell on post-purchase, thank you & order status page.",
        url: "https://apps.shopify.com/aov-post-purchase-upsell?utm_source=event_shopx_2025&utm_medium=website",
        features: ["One-Click Post-Purchase Offers", "Thank You Page Upsells", "Smart Upsell-Downsell Flows", "Real-time Analytics"]
    },
    { 
        name: "Joy: Loyalty Program & Rewards", 
        description: "Boost repeat sales with loyalty rewards, points, referrals, VIP tiers, membership, and POS.",
        url: "https://apps.shopify.com/joyio?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Points & Rewards System", "Referral Program", "VIP Tiers & Membership", "POS Integration"]
    },
    { 
        name: "Joy Subscription App", 
        description: "Subscription app for recurring payment, subscription box, bundle, and abonnement.",
        url: "https://apps.shopify.com/joy-subscription?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Recurring Payments", "Subscription Boxes & Bundles", "Customer Portal", "Payment Recovery"]
    },
    { 
        name: "Chatty AI Chatbot & Live Chat", 
        description: "Shoppers have questions? AI chatbot has answers. Need sales support? Chatty delivers. 24/7 every day.",
        url: "https://apps.shopify.com/chatty?utm_source=event_shopx_2025&utm_medium=website",
        features: ["24/7 AI Chatbot", "Unified Live Chat Inbox", "FAQ Help Center", "Proactive Sales Automation"]
    },
    { 
        name: "Avada Email Marketing", 
        description: "Follow up and convert customers via omnichannel: Email Marketing, SMS, Push Notifications, WhatsApp.",
        url: "https://apps.shopify.com/avada-email-marketing?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Email & SMS Automation", "Newsletter Campaigns", "Sales Popup Forms", "Audience Segmentation"]
    },
    { 
        name: "Avada GDPR Cookies Consent", 
        description: "Create a Google Certified TCF cookie consent banner for CCPA/GDPR compliance & GCM v2.",
        url: "https://apps.shopify.com/avada-cookie-bar?utm_source=event_shopx_2025&utm_medium=website",
        features: ["GDPR/CCPA Compliance", "Google Consent Mode v2", "Auto-translation", "Cookie Scanner"]
    },
    { 
        name: "Avada Order Limit Quantity MOQ", 
        description: "Order quantity limits on product, collection, cart and customer tag with checkout rules validation.",
        url: "https://apps.shopify.com/avada-order-limit?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Min/Max Order Quantity (MOQ)", "Limit by Value or Weight", "Customer Tag-based Limits", "Checkout Rules Validation"]
    },
    { 
        name: "AG Order Printer PDF Invoice", 
        description: "Automatically create & manage PDF invoice with Order Printer, now with B2B wholesale features.",
        url: "https://apps.shopify.com/avada-pdf-invoice?utm_source=event_shopx_2025&utm_medium=website",
        features: ["Automated PDF Invoices", "B2B & Wholesale Features", "Multi-language & Currency", "Automated Payment Reminders"]
    }
];

export const TRANSLATION_LANGUAGES = [
    { code: "en-US", name: "English" },
    { code: "vi-VN", name: "Vietnamese" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
    { code: "ja-JP", name: "Japanese" },
    { code: "ko-KR", name: "Korean" },
    { code: "pt-BR", name: "Portuguese (Brazil)" },
    { code: "ru-RU", name: "Russian" },
    { code: "zh-CN", name: "Chinese (Simplified)" },
    { code: "hi-IN", name: "Hindi" },
    { code: "ar-SA", name: "Arabic" },
    { code: "it-IT", name: "Italian" },
    { code: "tr-TR", name: "Turkish" },
    { code: "nl-NL", name: "Dutch" },
];

export const FOOTER_QUOTES: { quote: string }[] = [
    { quote: "The difference between ordinary and extraordinary is that little extra effort." },
    { quote: "Don't just count your followers. Make your followers count." },
    { quote: "The best marketing creates a customer who creates a customer." },
    { quote: "Good content should solve the same problems that your product solves." },
    { quote: "Behind every piece of great content is a great strategist." },
    { quote: "Authenticity, honesty, and personal voice underlie all the best marketing." },
    { quote: "Success isn't about going viral. It's about building a community that cares." },
    { quote: "Create content that reaches your audience's goals while serving your own." },
    { quote: "The goal is not to be the best. The goal is to be the only one who does what you do." },
    { quote: "What helps people, helps business. Focus on serving your audience first." },
    { quote: "Don't be afraid to get creative and experiment with your marketing." },
    { quote: "Your brand is what other people say about you when you're not in the room." },
    { quote: "Stop interrupting what people are interested in and be what people are interested in." },
    { quote: "Instead of a one-time viral hit, aim for a sustainable and growing community." }
];
