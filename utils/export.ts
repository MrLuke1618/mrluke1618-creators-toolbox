
import { ProjectData, Tool } from '../types';
import { TRANSLATION_LANGUAGES } from '../constants';

const formatDate = (date: Date): string => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    const daySuffix = (d: number) => {
        if (d > 3 && d < 21) return 'th';
        switch (d % 10) {
            case 1: return "st";
            case 2: return "nd";
            case 3: return "rd";
            default: return "th";
        }
    };

    return `${month} ${day}${daySuffix(day)}, ${year}`;
};


export const exportProjectToMarkdown = (projectData: Partial<ProjectData>, videoTopic: string, version: number) => {
    const mainTitle = projectData[Tool.VIDEO_OPTIMIZER]?.titles[0] || videoTopic;
    let markdownContent = `# YouTube Video Plan: ${mainTitle}\n\n`;
    markdownContent += `**Date:** ${formatDate(new Date())}\n\n`;
    markdownContent += `This document contains the AI-generated assets for a YouTube video about: **${videoTopic}**.\n\n`;
    markdownContent += '---\n\n';

    // == PLANNING ==
    markdownContent += `## 🧠 PLANNING PHASE\n\n`;

    if (projectData[Tool.CHANNEL_SETUP]) {
        markdownContent += `### 🏛️ Channel Setup\n\n`;
        const setup = projectData[Tool.CHANNEL_SETUP];
        if (setup) {
            markdownContent += `**Channel Name Ideas:**\n`;
            setup.names.forEach(name => markdownContent += `- ${name}\n`);
            markdownContent += `\n**Channel Bio / "About" Section:**\n`;
            markdownContent += `> ${setup.bio}\n`;
            markdownContent += `\n**Channel Keywords:**\n`;
            markdownContent += `\`${setup.keywords.join(', ')}\`\n\n`;
        }
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.AUDIENCE_PERSONA_GENERATOR]) {
        markdownContent += `### 🎯 Audience Personas\n\n`;
        projectData[Tool.AUDIENCE_PERSONA_GENERATOR]?.personas.forEach((persona, index) => {
             markdownContent += `**Persona ${index + 1}: ${persona.name}, ${persona.age}** (${persona.occupation})\n`;
             markdownContent += `- **Goals:**\n`;
             persona.goals.forEach(g => markdownContent += `  - ${g}\n`);
             markdownContent += `- **Pain Points:**\n`;
             persona.painPoints.forEach(p => markdownContent += `  - ${p}\n\n`);
        });
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.TOPIC_IDEATION]) {
        markdownContent += `### 💡 Topic Ideation\n\n`;
        projectData[Tool.TOPIC_IDEATION]?.ideas.forEach((idea, index) => {
            markdownContent += `**Idea ${index + 1}: ${idea.title}**\n`;
            markdownContent += `- **Angle:** ${idea.angle}\n`;
            markdownContent += `- **Audience:** ${idea.audience}\n`;
            markdownContent += `- **Chapter Idea:** ${idea.suggested_timestamp}\n\n`;
        });
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.CONTENT_CALENDAR]) {
        markdownContent += `### 🗓️ Content Calendar\n\n`;
        projectData[Tool.CONTENT_CALENDAR]?.schedule.forEach((item) => {
            markdownContent += `**${item.day} at ${item.time}:** ${item.video_title}\n`;
            markdownContent += `> *Community Post Hook:* ${item.community_post_hook}\n\n`;
        });
        markdownContent += '---\n\n';
    }


    // == PRODUCTION ==
    markdownContent += `## 🎬 PRODUCTION PHASE\n\n`;
    
    if (projectData[Tool.VIDEO_SCRIPT_GENERATOR]) {
        markdownContent += `### 📝 Script Outline\n\n`;
        const scriptData = projectData[Tool.VIDEO_SCRIPT_GENERATOR];
        if(scriptData?.scriptOutline) {
            const outline = scriptData.scriptOutline;
            markdownContent += `**Hook:** ${outline.hook}\n\n`;
            markdownContent += `**Introduction:** ${outline.introduction}\n\n`;
            markdownContent += `**Problem Explanation:** ${outline.problemExplanation}\n\n`;
            markdownContent += `**Solutions:** ${outline.solutions}\n\n`;
            markdownContent += `**Call to Action:** ${outline.callToAction}\n\n`;
        }
        if (scriptData?.recommendedProducts && scriptData.recommendedProducts.length > 0) {
            markdownContent += `**Recommended Avada Apps:**\n`;
            scriptData.recommendedProducts.forEach(p => {
                markdownContent += `- **[${p.name}](${p.url})**: ${p.description}\n`
            });
            markdownContent += `\n`;
        }
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.VIDEO_OPTIMIZER]) {
        markdownContent += `### 📈 Video Optimizer (Titles, Desc, Tags)\n\n`;
        markdownContent += `**Suggested Titles:**\n`;
        projectData[Tool.VIDEO_OPTIMIZER]?.titles.forEach(title => {
            markdownContent += `- ${title}\n`;
        });
        markdownContent += `\n**YouTube Description:**\n`;
        markdownContent += '```\n' + projectData[Tool.VIDEO_OPTIMIZER]?.description + '\n```\n';
        markdownContent += `\n**YouTube Tags:**\n`;
        markdownContent += `\`${projectData[Tool.VIDEO_OPTIMIZER]?.tags.join(', ')}\`\n\n`;
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.ENHANCED_SEO]) {
        markdownContent += `### 🚀 Enhanced SEO (Chapters, Hashtags)\n\n`;
        const seo = projectData[Tool.ENHANCED_SEO];
        if (seo) {
            markdownContent += `**Suggested Chapters:**\n`;
            seo.chapters.forEach(ch => markdownContent += `- ${ch.timestamp} ${ch.title}\n`);
            markdownContent += `\n**Suggested Hashtags:**\n`;
            markdownContent += `\`${seo.hashtags.join(' ')}\`\n`;
            markdownContent += `\n**Enhanced Description Template:**\n`;
            markdownContent += '```\n' + seo.enhancedDescription + '\n```\n\n';
        }
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.THUMBNAIL_GENERATOR]) {
        markdownContent += `### 🖼️ Thumbnail Ideas\n\n`;
        projectData[Tool.THUMBNAIL_GENERATOR]?.concepts.forEach((concept, index) => {
            markdownContent += `**Concept ${index + 1}: ${concept.style}**\n`;
            markdownContent += `> ${concept.description}\n\n`;
        });
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.VISUALS_SUGGESTER]) {
        markdownContent += `### ✨ B-Roll & Visuals Ideas\n\n`;
        projectData[Tool.VISUALS_SUGGESTER]?.suggestions.forEach((vis) => {
            markdownContent += `**${vis.timestamp_idea} (${vis.visual_type}):** ${vis.description}\n`;
        });
        markdownContent += '\n---\n\n';
    }
    
    if (projectData[Tool.AUDIO_GENERATOR]) {
        markdownContent += `### 🎙️ Audio & Voiceover Script\n\n`;
        markdownContent += '```\n' + projectData[Tool.AUDIO_GENERATOR]?.voiceoverScript + '\n```\n\n';
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.SUBTITLE_GENERATOR]) {
        markdownContent += `### 字幕 Multilingual Subtitles (SRT Format)\n\n`;
        const translations = projectData[Tool.SUBTITLE_GENERATOR]?.translations;
        if (translations) {
            TRANSLATION_LANGUAGES.forEach(lang => {
                if (translations[lang.code]) {
                    markdownContent += `#### ${lang.name} (${lang.code})\n\n`;
                    markdownContent += '```srt\n' + translations[lang.code] + '\n```\n\n';
                }
            });
        }
        markdownContent += '---\n\n';
    }

    // == PUBLISHING ==
    markdownContent += `## 🚀 PUBLISHING PHASE\n\n`;

    if (projectData[Tool.SOCIAL_MEDIA_PROMOTER]) {
        markdownContent += `### 🌐 Social Media Promotion\n\n`;
        const promo = projectData[Tool.SOCIAL_MEDIA_PROMOTER];
        if(promo) {
            markdownContent += `**Twitter Thread:**\n`;
            promo.tweetThread.forEach(tweet => markdownContent += `- ${tweet}\n`);
            markdownContent += `\n**LinkedIn Post:**\n`;
            markdownContent += `> ${promo.linkedInPost}\n`;
             markdownContent += `\n**TikTok / Shorts Idea:**\n`;
            markdownContent += `> ${promo.tiktokIdea}\n\n`;
        }
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.SHORTS_CLIPPER]) {
        markdownContent += `### 📲 Shorts & TikTok Clipper\n\n`;
        projectData[Tool.SHORTS_CLIPPER]?.shorts.forEach((short, index) => {
            markdownContent += `**Idea ${index + 1}: ${short.title}**\n`;
            markdownContent += `- **Hook:** ${short.hook}\n`;
            markdownContent += `- **Script:** ${short.script}\n`;
            markdownContent += `- **CTA:** ${short.cta}\n\n`;
        });
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.PUBLISH_CHECKLIST]) {
        markdownContent += `### ✅ Pre-Publish Checklist\n\n`;
        projectData[Tool.PUBLISH_CHECKLIST]?.checklist.forEach(item => {
            markdownContent += `- [ ] **${item.task}:** ${item.reason}\n`;
        });
        markdownContent += '\n---\n\n';
    }

    // == POST-PUBLISHING ==
    markdownContent += `## 📈 POST-PUBLISHING PHASE\n\n`;

    if (projectData[Tool.QA_SIMULATOR]) {
        markdownContent += `### 🤔 Audience Q&A Prep\n\n`;
        projectData[Tool.QA_SIMULATOR]?.qa_pairs.forEach(qa => {
            markdownContent += `**(${qa.category}) Q: ${qa.question}**\n`;
            markdownContent += `*A (Hint): ${qa.answer_hint}*\n\n`;
        });
        markdownContent += '---\n\n';
    }
    
    if (projectData[Tool.COMMENT_RESPONDER]) {
        markdownContent += `### 💬 Comment Responder\n\n`;
        markdownContent += `Based on a sample viewer comment, here are some suggested replies:\n\n`
        projectData[Tool.COMMENT_RESPONDER]?.responses.forEach(resp => {
            markdownContent += `**${resp.type} Response:**\n`;
            markdownContent += `> ${resp.response}\n\n`;
        });
        markdownContent += '---\n\n';
    }

    if (projectData[Tool.PERFORMANCE_ANALYZER]) {
        markdownContent += `### 📊 Performance Analysis\n\n`;
         const analysis = projectData[Tool.PERFORMANCE_ANALYZER];
         if (analysis) {
            markdownContent += `**Strengths:**\n`;
            analysis.strengths.forEach(s => markdownContent += `- ${s}\n`);
            markdownContent += `\n**Weaknesses:**\n`;
            analysis.weaknesses.forEach(w => markdownContent += `- ${w}\n`);
            markdownContent += `\n**Suggestions:**\n`;
            analysis.suggestions.forEach(sug => markdownContent += `- ${sug}\n`);
         }
    }


    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    const safeTopicName = mainTitle.substring(0, 50).replace(/[^a-z0-9]/gi, '_').replace(/_+/g, '_');
    const dateString = formatDate(new Date()).replace(/, /g, '_').replace(/ /g, '_');
    const versionString = version > 0 ? `_(${version})` : '';

    a.href = url;
    a.download = `ShopifyVideoPlan_${safeTopicName}_${dateString}${versionString}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
