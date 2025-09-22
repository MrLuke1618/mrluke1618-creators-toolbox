
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { ThumbnailResult, Tool, ProjectData } from '../../types';
import { generateThumbnailIdeas } from '../../services/geminiService';

interface ThumbnailGeneratorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: ThumbnailResult) => void;
}

const ThumbnailGenerator: React.FC<ThumbnailGeneratorProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.THUMBNAIL_GENERATOR)!;
  const [videoTitle, setVideoTitle] = useState(projectData[Tool.VIDEO_OPTIMIZER]?.titles[0] || '');
  const [result, setResult] = useState<ThumbnailResult | null>(projectData[Tool.THUMBNAIL_GENERATOR] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.THUMBNAIL_GENERATOR] || null);
    // Auto-populate title from optimizer if available
    if (projectData[Tool.VIDEO_OPTIMIZER]?.titles[0]) {
        setVideoTitle(projectData[Tool.VIDEO_OPTIMIZER]?.titles[0]);
    }
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle) {
        alert('Please provide a video title. You can generate one in the "Video Optimizer" tool.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const thumbnailResult = await generateThumbnailIdeas(videoTitle);
      setResult(thumbnailResult);
      updateProjectData(Tool.THUMBNAIL_GENERATOR, thumbnailResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate thumbnail ideas.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>Your thumbnail is your video's billboard. This tool acts as a creative director, brainstorming distinct visual concepts based on your video title. It focuses on styles and elements (like text and imagery) that create curiosity and urgency, encouraging viewers to click.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>A great thumbnail is as important as a great title for maximizing your click-through rate (CTR). After you've optimized your video's metadata, use this tool to brainstorm visual ideas. This should be done before you move into the final production steps like creating B-roll and voiceovers.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="video-title" className="block text-sm font-medium text-gray-700 mb-1">Video Title</label>
          <input
            type="text"
            id="video-title"
            value={videoTitle}
            onChange={(e) => setVideoTitle(e.target.value)}
            placeholder="e.g., The Secret to 2x Shopify Sales?"
            className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Designing...' : '✨ Generate Concepts'}
        </button>
      </form>
      
      {isLoading && <Loader text="Brainstorming visuals..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Thumbnail Concepts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {result.concepts.map((concept, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-400">
                    <h4 className="font-bold text-gray-800 text-md">{concept.style}</h4>
                    <p className="text-sm text-gray-600 mt-1">{concept.description}</p>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ThumbnailGenerator;
