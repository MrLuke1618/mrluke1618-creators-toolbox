
export enum ToolCategory {
  PLANNING = 'planning',
  PRODUCTION = 'production',
  PUBLISHING = 'publishing',
  POST_PUBLISHING = 'post_publishing',
}

export enum Tool {
  // Planning
  TOPIC_IDEATION = 'topic_ideation',
  CHANNEL_SETUP = 'channel_setup',
  AUDIENCE_PERSONA_GENERATOR = 'audience_persona_generator',
  CONTENT_CALENDAR = 'content_calendar',
  // Production
  VIDEO_SCRIPT_GENERATOR = 'video_script_generator',
  VIDEO_OPTIMIZER = 'video_optimizer',
  ENHANCED_SEO = 'enhanced_seo',
  THUMBNAIL_GENERATOR = 'thumbnail_generator',
  VISUALS_SUGGESTER = 'visuals_suggester',
  AUDIO_GENERATOR = 'audio_generator',
  SUBTITLE_GENERATOR = 'subtitle_generator',
  // Publishing
  SOCIAL_MEDIA_PROMOTER = 'social_media_promoter',
  SHORTS_CLIPPER = 'shorts_clipper',
  PUBLISH_CHECKLIST = 'publish_checklist',
  // Post-Publishing
  QA_SIMULATOR = 'qa_simulator',
  COMMENT_RESPONDER = 'comment_responder',
  PERFORMANCE_ANALYZER = 'performance_analyzer'
}

export interface ToolInfo {
  id: Tool;
  name: string;
  description: string;
  category: ToolCategory;
}

export interface CategorizedTools {
    category: ToolCategory;
    name: string;
    icon: string;
    tools: ToolInfo[];
}

export interface AvadaProduct {
    name: string;
    description: string;
    url: string;
    features: string[];
}

// --- Result Types ---

export interface TopicIdeationResult {
    ideas: {
        title: string;
        angle: string;
        audience: string;
        suggested_timestamp: string;
    }[];
}

export interface ChannelSetupResult {
    names: string[];
    bio: string;
    keywords: string[];
}

export interface Persona {
    name: string;
    age: number;
    occupation: string;
    goals: string[];
    painPoints: string[];
}

export interface PersonaResult {
    personas: Persona[];
}

export interface CalendarResult {
    schedule: {
        day: string;
        time: string;
        video_title: string;
        community_post_hook: string;
    }[];
}

export interface ScriptResult {
    scriptOutline: {
        hook: string;
        introduction: string;
        problemExplanation: string;
        solutions: string;
        callToAction: string;
    };
    recommendedProducts: AvadaProduct[];
}

export interface OptimizerResult {
    titles: string[];
    description: string;
    tags: string[];
    recommendedProducts: AvadaProduct[];
}

export interface EnhancedSeoResult {
    chapters: {
        timestamp: string;
        title: string;
    }[];
    hashtags: string[];
    enhancedDescription: string;
}

export interface ThumbnailResult {
    concepts: {
        style: string;
        description: string;
    }[];
}

export interface VisualsResult {
    suggestions: {
        timestamp_idea: string;
        visual_type: 'B-Roll' | 'Animation' | 'Text Overlay' | 'Screencast';
        description: string;
    }[];
}

export interface AudioResult {
    voiceoverScript: string;
}

export interface SubtitleResult {
    translations: Record<string, string>; // e.g., { "en-US": "...", "vi-VN": "..." }
}

export interface SocialPromoResult {
    tweetThread: string[];
    linkedInPost: string;
    tiktokIdea: string;
    recommendedProducts: AvadaProduct[];
}

export interface ShortsIdea {
    title: string;
    hook: string;
    script: string;
    cta: string;
}

export interface ShortsResult {
    shorts: ShortsIdea[];
}

export interface ChecklistResult {
    checklist: {
        task: string;
        reason: string;
    }[];
}

export interface QAPair {
    category: string;
    question: string;
    answer_hint: string;
}
export interface QAResult {
    qa_pairs: QAPair[];
    recommendedProducts: AvadaProduct[];
}

export interface CommentResponderResult {
    responses: {
        type: 'Positive' | 'Negative' | 'Question';
        response: string;
    }[];
}

export interface PerformanceResult {
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
}

export interface ProjectData {
    [Tool.TOPIC_IDEATION]?: TopicIdeationResult;
    [Tool.CHANNEL_SETUP]?: ChannelSetupResult;
    [Tool.AUDIENCE_PERSONA_GENERATOR]?: PersonaResult;
    [Tool.CONTENT_CALENDAR]?: CalendarResult;
    [Tool.VIDEO_SCRIPT_GENERATOR]?: ScriptResult;
    [Tool.VIDEO_OPTIMIZER]?: OptimizerResult;
    [Tool.ENHANCED_SEO]?: EnhancedSeoResult;
    [Tool.THUMBNAIL_GENERATOR]?: ThumbnailResult;
    [Tool.VISUALS_SUGGESTER]?: VisualsResult;
    [Tool.AUDIO_GENERATOR]?: AudioResult;
    [Tool.SUBTITLE_GENERATOR]?: SubtitleResult;
    [Tool.SOCIAL_MEDIA_PROMOTER]?: SocialPromoResult;
    [Tool.SHORTS_CLIPPER]?: ShortsResult;
    [Tool.PUBLISH_CHECKLIST]?: ChecklistResult;
    [Tool.QA_SIMULATOR]?: QAResult;
    [Tool.COMMENT_RESPONDER]?: CommentResponderResult;
    [Tool.PERFORMANCE_ANALYZER]?: PerformanceResult;
}
