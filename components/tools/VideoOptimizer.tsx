
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { OptimizerResult, Tool, AvadaProduct, ProjectData } from '../../types';
import { generateVideoOptimization } from '../../services/geminiService';

interface VideoOptimizerProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: OptimizerResult) => void;
  recommendedProducts: AvadaProduct[];
}

const VideoOptimizer: React.FC<VideoOptimizerProps> = ({ projectData, updateProjectData, recommendedProducts }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.VIDEO_OPTIMIZER)!;
  const [scriptSummary, setScriptSummary] = useState('');
  const [result, setResult] = useState<OptimizerResult | null>(projectData[Tool.VIDEO_OPTIMIZER] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.VIDEO_OPTIMIZER] || null);
    // Auto-populate from script if available
    const outline = projectData[Tool.VIDEO_SCRIPT_GENERATOR]?.scriptOutline;
    if (outline) {
        setScriptSummary(`${outline.introduction} It explains the problem of ${outline.problemExplanation} and offers solutions like ${outline.solutions}.`);
    }
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scriptSummary) {
        alert('Please provide a script summary. You can generate a script in the "Script Outline" tool.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const optimizerResult = await generateVideoOptimization(scriptSummary, recommendedProducts);
      setResult(optimizerResult);
      updateProjectData(Tool.VIDEO_OPTIMIZER, optimizerResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate optimization data.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your SEO specialist. It takes your script summary and the AI-recommended Avada products as context to generate the three most important pieces of metadata for YouTube: high-click-through-rate (CTR) titles, a keyword-rich description, and a list of relevant tags. This ensures your video is discoverable from the moment you publish.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After outlining your script, this is the first and most crucial SEO step. Getting your titles, description, and tags right is fundamental for helping the YouTube algorithm understand and recommend your content. Use this before moving on to "Enhance SEO" for more advanced optimizations like chapters.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="script-summary" className="block text-sm font-medium text-gray-700 mb-1">Video Script Summary</label>
          <textarea
            id="script-summary"
            rows={4}
            value={scriptSummary}
            onChange={(e) => setScriptSummary(e.target.value)}
            placeholder="e.g., This video explains why new Shopify stores fail due to bad SEO and how to fix it."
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
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Optimizing...' : '✨ Optimize Video'}
        </button>
      </form>
      
      {isLoading && <Loader text="Optimizing for discovery..."/>}

      {result && (
        <div className="mt-6 space-y-8">
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Suggested Titles</h3>
                <ul className="space-y-2">
                {result.titles.map((title, index) => (
                    <li key={index} className="flex items-center gap-2">
                        <i className="fas fa-check-circle text-indigo-500"></i>
                        <span className="bg-gray-100 p-2 rounded-md text-sm font-semibold text-gray-800 flex-1">{title}</span>
                    </li>
                ))}
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Generated Description</h3>
                <textarea readOnly value={result.description} rows={8} className="w-full p-3 text-sm border border-gray-200 rounded bg-gray-50 font-mono"></textarea>
            </div>
             <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Suggested Tags</h3>
                <div className="p-3 bg-gray-100 border border-gray-200 rounded-md">
                    <p className="text-sm text-gray-700 leading-relaxed">
                        {result.tags.map((tag, i) => <span key={i} className="inline-block bg-indigo-100 text-indigo-800 rounded-full px-2 py-0.5 mr-1 mb-1 text-xs">{tag}</span>)}
                    </p>
                </div>
            </div>
        </div>
      )}
    </Card>
  );
};

export default VideoOptimizer;
