
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { SocialPromoResult, Tool, AvadaProduct, ProjectData } from '../../types';
import { generateSocialPromotion } from '../../services/geminiService';

interface SocialMediaPromoterProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: SocialPromoResult) => void;
  recommendedProducts: AvadaProduct[];
}

const SocialMediaPromoter: React.FC<SocialMediaPromoterProps> = ({ projectData, updateProjectData, recommendedProducts }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.SOCIAL_MEDIA_PROMOTER)!;
  const [videoTitle, setVideoTitle] = useState(projectData[Tool.VIDEO_OPTIMIZER]?.titles[0] || '');
  const [result, setResult] = useState<SocialPromoResult | null>(projectData[Tool.SOCIAL_MEDIA_PROMOTER] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.SOCIAL_MEDIA_PROMOTER] || null);
    // Auto-populate title from optimizer if available
    if (projectData[Tool.VIDEO_OPTIMIZER]?.titles[0]) {
        setVideoTitle(projectData[Tool.VIDEO_OPTIMIZER]?.titles[0]);
    } else if (projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title) {
        setVideoTitle(projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title)
    }
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle) {
      alert('Please enter a video title. You can generate one in the "Topic Ideation" or "Video Optimizer" tool.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const promoResult = await generateSocialPromotion(videoTitle, recommendedProducts);
      setResult(promoResult);
      updateProjectData(Tool.SOCIAL_MEDIA_PROMOTER, promoResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate promotional content.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
     <>
        <h4 className="font-bold mb-2">How this tool works:</h4>
        <p>This tool is your social media manager. Using your video title and the AI-recommended Avada apps for context, it generates a complete promotional kit with ready-to-post content for multiple platforms: an engaging Twitter thread, a professional LinkedIn post, and a creative idea for a TikTok or Short.</p>
        <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
        <p>Your video's journey doesn't end at production. This is the first step in the Publishing phase, ensuring you have a full suite of promotional assets ready to go live with your video. It drives traffic from other platforms and is perfectly aligned with the Avada apps you're recommending.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
            <div>
              <label htmlFor="video-title-promo" className="block text-sm font-medium text-gray-700 mb-1">Your Video Title</label>
              <textarea
                id="video-title-promo"
                rows={2}
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="e.g., The #1 Mistake Killing Your Shopify Sales"
                className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            {recommendedProducts.length > 0 && (
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Recommended Solutions (from Script)</label>
                    <div className="p-3 bg-gray-100 border border-gray-200 rounded-md">
                         <p className="text-sm text-gray-700 leading-relaxed">
                            {recommendedProducts.map((p, i) => <span key={i} className="inline-block bg-indigo-100 text-indigo-800 rounded-full px-2 py-0.5 mr-1 mb-1 text-xs">{p.name}</span>)}
                        </p>
                    </div>
                </div>
            )}
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Generating...' : '✨ Generate Promo Content'}
        </button>
      </form>
      
      {isLoading && <Loader text="Writing social posts..."/>}

      {result && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <h3 className="font-bold text-gray-800"><i className="fab fa-twitter mr-2 text-sky-500"></i>Tweet Thread</h3>
                <div className="space-y-2">
                    {result.tweetThread.map((tweet, i) => <p key={i} className="p-2 text-sm border border-gray-200 rounded bg-gray-50">{tweet}</p>)}
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="font-bold text-gray-800"><i className="fab fa-linkedin mr-2 text-blue-700"></i>LinkedIn Post</h3>
                <textarea readOnly value={result.linkedInPost} rows={5} className="w-full p-2 text-xs border border-gray-200 rounded bg-gray-50 font-sans"></textarea>
                 <h3 className="font-bold text-gray-800"><i className="fab fa-tiktok mr-2"></i>TikTok / Shorts Idea</h3>
                <p className="p-3 text-sm border border-gray-200 rounded bg-gray-50">{result.tiktokIdea}</p>
            </div>
        </div>
      )}
    </Card>
  );
};

export default SocialMediaPromoter;
