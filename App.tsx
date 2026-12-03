import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LaunchTelemetryDeck from './components/LaunchTelemetryDeck';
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
import { AVADA_PRODUCTS, CATEGORIZED_TOOLS, TOOLS } from './constants';
import { exportProjectToMarkdown } from './utils/export';
import { sanitizeSpokenText } from './services/geminiService';
import {
  DevSandboxModal,
  EcosystemBar,
  emitEcosystemXp,
  useDevSandboxHotkey,
  type DevSandboxPreset,
  type HandoffEnvelope,
} from './bridge';

interface SandboxSnapshot {
  activeCategory: ToolCategory;
  activeTool: Tool;
  projectData: Partial<ProjectData>;
  videoTopic: string;
  recommendedProducts: AvadaProduct[];
  inboundSourceLabel: string | null;
}

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>(ToolCategory.PLANNING);
  const [activeTool, setActiveTool] = useState<Tool>(CATEGORIZED_TOOLS[0].tools[0].id);
  const [projectData, setProjectData] = useState<Partial<ProjectData>>({});

  const [videoTopic, setVideoTopic] = useState<string>(
    'Common mistakes new Shopify owners make that cause them to lose sales.'
  );
  const [recommendedProducts, setRecommendedProducts] = useState<AvadaProduct[]>(
    AVADA_PRODUCTS.slice(0, 2)
  );
  const [downloadCounts, setDownloadCounts] = useState<Record<string, number>>({});
  const [inboundSourceLabel, setInboundSourceLabel] = useState<string | null>(null);
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);

  const sandboxSnapshotRef = useRef<SandboxSnapshot | null>(null);

  const updateProjectData = (tool: Tool, data: any) => {
    setProjectData((prev) => ({ ...prev, [tool]: data }));
    if (tool === Tool.VIDEO_SCRIPT_GENERATOR && data.recommendedProducts) {
      setRecommendedProducts(data.recommendedProducts);
    }
    emitEcosystemXp('mrluke1618-creators-toolbox', 25, `Updated ${tool}`);
  };

  const handleExport = () => {
    const topicKey = videoTopic.replace(/\s+/g, '_');
    const currentCount = downloadCounts[topicKey] || 0;
    exportProjectToMarkdown(projectData, videoTopic, currentCount);
    setDownloadCounts((prev) => ({
      ...prev,
      [topicKey]: currentCount + 1,
    }));
    emitEcosystemXp('mrluke1618-creators-toolbox', 30, 'Exported Launch Brief Markdown');
  };

  const openSandbox = useCallback(() => {
    if (!sandboxSnapshotRef.current) {
      sandboxSnapshotRef.current = {
        activeCategory,
        activeTool,
        projectData: { ...projectData },
        videoTopic,
        recommendedProducts: [...recommendedProducts],
        inboundSourceLabel,
      };
    }
    setIsSandboxOpen(true);
  }, [
    activeCategory,
    activeTool,
    projectData,
    videoTopic,
    recommendedProducts,
    inboundSourceLabel,
  ]);

  const restoreFromSandbox = useCallback(() => {
    const snap = sandboxSnapshotRef.current;
    if (snap) {
      setActiveCategory(snap.activeCategory);
      setActiveTool(snap.activeTool);
      setProjectData(snap.projectData);
      setVideoTopic(snap.videoTopic);
      setRecommendedProducts(snap.recommendedProducts);
      setInboundSourceLabel(snap.inboundSourceLabel);
      sandboxSnapshotRef.current = null;
    }
  }, []);

  const handleToggleSandbox = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        openSandbox();
      } else {
        restoreFromSandbox();
        setIsSandboxOpen(false);
      }
    },
    [openSandbox, restoreFromSandbox]
  );

  useDevSandboxHotkey(isSandboxOpen, handleToggleSandbox);

  const handleApplyHandoff = useCallback((envelope: HandoffEnvelope) => {
    const p = envelope.payload || {};
    const nextTopic =
      typeof p.title === 'string' && p.title.trim() ? p.title : envelope.title;
    const voScript = typeof p.voScript === 'string' ? sanitizeSpokenText(p.voScript) : '';
    const srtSubtitles = typeof p.srtSubtitles === 'string' ? p.srtSubtitles : '';

    setVideoTopic(nextTopic);
    setInboundSourceLabel(envelope.sourceApp);

    setProjectData((prev) => {
      const next: Partial<ProjectData> = { ...prev };
      if (voScript) {
        next[Tool.AUDIO_GENERATOR] = { voiceoverScript: voScript };
        next[Tool.VIDEO_SCRIPT_GENERATOR] = {
          scriptOutline: {
            hook: voScript,
            introduction: `Launch brief synced from ${envelope.sourceApp}: ${nextTopic}`,
            problemExplanation: 'Mobile storefront bottlenecks reduce conversion velocity.',
            solutions: 'Combine image speed compression with clean trust badges and clear CTAs.',
            callToAction: 'Save this launch workflow and subscribe for weekly growth audits.',
          },
          recommendedProducts: AVADA_PRODUCTS.slice(0, 2),
        };
      }
      if (srtSubtitles) {
        next[Tool.SUBTITLE_GENERATOR] = {
          translations: { 'en-US': srtSubtitles },
        };
      }
      return next;
    });

    setActiveCategory(ToolCategory.PRODUCTION);
    setActiveTool(Tool.VIDEO_OPTIMIZER);
    emitEcosystemXp('mrluke1618-creators-toolbox', 35, `Ingested ${envelope.title}`);
  }, []);

  const handleBuildHandoff = useCallback(() => {
    const completedTools = TOOLS.filter((t) => Boolean(projectData[t.id])).map((t) => t.id);
    const readinessScore = Math.round((completedTools.length / TOOLS.length) * 100);
    return {
      title: `Launch Package: ${videoTopic.slice(0, 48)}`,
      missionType: 'launch-package' as const,
      xpEarned: 80,
      payload: {
        videoTopic,
        readinessScore,
        completedModules: completedTools,
        seoTitles: projectData[Tool.VIDEO_OPTIMIZER]?.titles ?? [],
        chapters: projectData[Tool.ENHANCED_SEO]?.chapters ?? [],
        hashtags: projectData[Tool.ENHANCED_SEO]?.hashtags ?? [],
        checklist: projectData[Tool.PUBLISH_CHECKLIST]?.checklist ?? [],
        voScript: sanitizeSpokenText(
          projectData[Tool.AUDIO_GENERATOR]?.voiceoverScript ?? ''
        ),
      },
    };
  }, [projectData, videoTopic]);

  const sandboxPresets: DevSandboxPreset[] = [
    {
      id: 'bfcm-launch-bundle',
      label: 'Full BFCM Launch Readiness Pack',
      description: 'Seeds SEO, Checklist, and VO assets so Cockpit Telemetry jumps to 24%.',
      onApply: () => {
        setVideoTopic('How to Fix Slow Shopify Product Images Before BFCM');
        setProjectData((prev) => ({
          ...prev,
          [Tool.VIDEO_OPTIMIZER]: {
            titles: [
              'Fix Slow Shopify Product Pages in 5 Minutes',
              'Stop Mobile Checkout Dropoff Before Peak Season',
              'The Shopify Image Speed Audit Every Merchant Needs',
            ],
            description: 'Complete storefront speed & SEO workflow featuring Avada SEO Image Optimiser.',
            tags: ['shopify seo', 'shopify speed', 'avada seo', 'ecommerce growth'],
            recommendedProducts: AVADA_PRODUCTS.slice(0, 2),
          },
          [Tool.AUDIO_GENERATOR]: {
            voiceoverScript:
              'Your mobile storefront speed sets your conversion ceiling. Compress hero photos today and protect every ad click.',
          },
          [Tool.PUBLISH_CHECKLIST]: {
            checklist: [
              { task: 'Lock high CTR title and thumbnail', reason: 'Maximizes browse CTR.' },
              { task: 'Upload EN & VI SRT captions', reason: 'Boosts global reach.' },
            ],
          },
        }));
        setActiveCategory(ToolCategory.PUBLISHING);
        setActiveTool(Tool.PUBLISH_CHECKLIST);
      },
    },
  ];

  const renderActiveTool = () => {
    const commonProps = {
      projectData,
      updateProjectData,
      videoTopic,
      recommendedProducts,
    };
    switch (activeTool) {
      case Tool.TOPIC_IDEATION:
        return (
          <TopicIdeation
            projectData={projectData}
            updateProjectData={updateProjectData}
            videoTopic={videoTopic}
            setVideoTopic={setVideoTopic}
          />
        );
      case Tool.CHANNEL_SETUP:
        return <ChannelSetup projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.AUDIENCE_PERSONA_GENERATOR:
        return (
          <AudiencePersonaGenerator
            projectData={projectData}
            updateProjectData={updateProjectData}
            videoTopic={videoTopic}
          />
        );
      case Tool.CONTENT_CALENDAR:
        return <ContentCalendar projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.VIDEO_SCRIPT_GENERATOR:
        return (
          <VideoScriptGenerator projectData={projectData} updateProjectData={updateProjectData} />
        );
      case Tool.VIDEO_OPTIMIZER:
        return <VideoOptimizer {...commonProps} />;
      case Tool.ENHANCED_SEO:
        return <EnhancedSeo projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.THUMBNAIL_GENERATOR:
        return (
          <ThumbnailGenerator projectData={projectData} updateProjectData={updateProjectData} />
        );
      case Tool.VISUALS_SUGGESTER:
        return <VisualsSuggester projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.AUDIO_GENERATOR:
        return <AudioGenerator projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.SUBTITLE_GENERATOR:
        return (
          <SubtitleGenerator projectData={projectData} updateProjectData={updateProjectData} />
        );
      case Tool.SOCIAL_MEDIA_PROMOTER:
        return <SocialMediaPromoter {...commonProps} />;
      case Tool.SHORTS_CLIPPER:
        return <ShortsClipper projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.PUBLISH_CHECKLIST:
        return <PublishChecklist projectData={projectData} updateProjectData={updateProjectData} />;
      case Tool.QA_SIMULATOR:
        return <QASimulator {...commonProps} />;
      case Tool.COMMENT_RESPONDER:
        return (
          <CommentResponder
            projectData={projectData}
            updateProjectData={updateProjectData}
            videoTopic={videoTopic}
          />
        );
      case Tool.PERFORMANCE_ANALYZER:
        return (
          <PerformanceAnalyzer projectData={projectData} updateProjectData={updateProjectData} />
        );
      default:
        return (
          <TopicIdeation
            projectData={projectData}
            updateProjectData={updateProjectData}
            videoTopic={videoTopic}
            setVideoTopic={setVideoTopic}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-100 bg-[#090D16] overflow-x-hidden">
      <EcosystemBar
        appId="mrluke1618-creators-toolbox"
        pipeline="A"
        onBuildHandoff={handleBuildHandoff}
        onApplyHandoff={handleApplyHandoff}
        onOpenSandbox={openSandbox}
      />
      <Header
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        onExport={handleExport}
      />
      <main className="toolbox-cockpit flex-grow w-full max-w-[1600px] mx-auto px-3 sm:px-6 py-5">
        <LaunchTelemetryDeck
          projectData={projectData}
          activeTool={activeTool}
          videoTopic={videoTopic}
          inboundSourceLabel={inboundSourceLabel}
          onSelectTool={(category, tool) => {
            setActiveCategory(category);
            setActiveTool(tool);
          }}
          onExportMarkdown={handleExport}
        />
        <div>{renderActiveTool()}</div>
      </main>
      <Footer />
      <DevSandboxModal
        appId="mrluke1618-creators-toolbox"
        pipeline="A"
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        onRestoreState={restoreFromSandbox}
        presets={sandboxPresets}
        onBuildSampleHandoff={() => handleBuildHandoff().payload}
        onInjectHandoff={handleApplyHandoff}
      />
    </div>
  );
};

export default App;
