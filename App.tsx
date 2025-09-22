
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TopicIdeation from './components/tools/TopicIdeation';
import ChannelSetup from './components/tools/ChannelSetup';
import AudiencePersonaGenerator from './components/tools/AudiencePersonaGenerator';
import ContentCalendar from './components/tools/ContentCalendar';
import VideoScriptGenerator from './components/tools/VideoScriptGenerator';
import VideoOptimizer from './components/tools/VideoOptimizer';
import EnhancedSeo from './components/tools/EnhancedSeo';
import ThumbnailGenerator from './components/tools/ThumbnailGenerator';
import VisualsSuggester from './components/tools/VisualsSuggester';
import AudioGenerator from './components/tools/AudioGenerator';
import SubtitleGenerator from './components/tools/SubtitleGenerator';
import SocialMediaPromoter from './components/tools/SocialMediaPromoter';
import ShortsClipper from './components/tools/ShortsClipper';
import PublishChecklist from './components/tools/PublishChecklist';
import QASimulator from './components/tools/QASimulator';
import CommentResponder from './components/tools/CommentResponder';
import PerformanceAnalyzer from './components/tools/PerformanceAnalyzer';


import { Tool, ToolCategory, ProjectData, AvadaProduct } from './types';
import { CATEGORIZED_TOOLS } from './constants';
import { exportProjectToMarkdown } from './utils/export';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>(ToolCategory.PLANNING);
  const [activeTool, setActiveTool] = useState<Tool>(CATEGORIZED_TOOLS[0].tools[0].id);
  const [projectData, setProjectData] = useState<Partial<ProjectData>>({});
  
  const [videoTopic, setVideoTopic] = useState<string>("Common mistakes new Shopify owners make that cause them to lose sales.");
  const [recommendedProducts, setRecommendedProducts] = useState<AvadaProduct[]>([]);
  
  const [downloadCounts, setDownloadCounts] = useState<Record<string, number>>({});

  const updateProjectData = (tool: Tool, data: any) => {
    setProjectData(prev => ({ ...prev, [tool]: data }));
    // If the script generator returns recommended products, update the global state
    if (tool === Tool.VIDEO_SCRIPT_GENERATOR && data.recommendedProducts) {
        setRecommendedProducts(data.recommendedProducts);
    }
  };
  
  const handleExport = () => {
    const topicKey = videoTopic.replace(/\s+/g, '_');
    const currentCount = downloadCounts[topicKey] || 0;
    
    exportProjectToMarkdown(projectData, videoTopic, currentCount);

    setDownloadCounts(prev => ({
        ...prev,
        [topicKey]: currentCount + 1
    }));
  };

  const renderActiveTool = () => {
    const commonProps = {
        projectData,
        updateProjectData,
        videoTopic,
        recommendedProducts,
    };
    switch (activeTool) {
      // Planning
      case Tool.TOPIC_IDEATION:
        return <TopicIdeation projectData={projectData} updateProjectData={updateProjectData} videoTopic={videoTopic} setVideoTopic={setVideoTopic} />;
      case Tool.CHANNEL_SETUP:
        return <ChannelSetup projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.AUDIENCE_PERSONA_GENERATOR:
        return <AudiencePersonaGenerator projectData={projectData} updateProjectData={updateProjectData} videoTopic={videoTopic} />;
      case Tool.CONTENT_CALENDAR:
        return <ContentCalendar projectData={projectData} updateProjectData={updateProjectData} />;
      // Production
      case Tool.VIDEO_SCRIPT_GENERATOR:
        return <VideoScriptGenerator projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.VIDEO_OPTIMIZER:
        return <VideoOptimizer {...commonProps} />;
      case Tool.ENHANCED_SEO:
        return <EnhancedSeo projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.THUMBNAIL_GENERATOR:
        return <ThumbnailGenerator projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.VISUALS_SUGGESTER:
        return <VisualsSuggester projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.AUDIO_GENERATOR:
        return <AudioGenerator projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.SUBTITLE_GENERATOR:
        return <SubtitleGenerator projectData={projectData} updateProjectData={updateProjectData} />;
      // Publishing
      case Tool.SOCIAL_MEDIA_PROMOTER:
        return <SocialMediaPromoter {...commonProps} />;
      case Tool.SHORTS_CLIPPER:
        return <ShortsClipper projectData={projectData} updateProjectData={updateProjectData} />;
       case Tool.PUBLISH_CHECKLIST:
        return <PublishChecklist projectData={projectData} updateProjectData={updateProjectData} />;
      // Post-Publishing
      case Tool.QA_SIMULATOR:
        return <QASimulator {...commonProps} />;
      case Tool.COMMENT_RESPONDER:
        return <CommentResponder projectData={projectData} updateProjectData={updateProjectData} videoTopic={videoTopic} />;
      case Tool.PERFORMANCE_ANALYZER:
        return <PerformanceAnalyzer projectData={projectData} updateProjectData={updateProjectData} />;
      default:
        return <TopicIdeation projectData={projectData} updateProjectData={updateProjectData} videoTopic={videoTopic} setVideoTopic={setVideoTopic} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-[#F8FAFC]">
      <Header 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        activeTool={activeTool} 
        setActiveTool={setActiveTool}
        onExport={handleExport}
      />
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        <div>
          {renderActiveTool()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;