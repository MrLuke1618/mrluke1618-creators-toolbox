
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS, AVADA_PRODUCTS } from '../../constants';
import { ScriptResult, Tool, ProjectData } from '../../types';
import { generateVideoScript } from '../../services/geminiService';

interface VideoScriptGeneratorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: ScriptResult) => void;
}

const VideoScriptGenerator: React.FC<VideoScriptGeneratorProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.VIDEO_SCRIPT_GENERATOR)!;
  const [topic, setTopic] = useState(projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || '');
  const [result, setResult] = useState<ScriptResult | null>(projectData[Tool.VIDEO_SCRIPT_GENERATOR] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.VIDEO_SCRIPT_GENERATOR] || null);
     // Auto-populate topic from ideation tool if available
    if (projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title) {
        setTopic(projectData[Tool.TOPIC_IDEATION]?.ideas[0].title);
    }
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
     if (!topic) {
      alert('Please enter a video topic. You can generate one in the "Topic Ideation" tool.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      // The AI will select the best products from the full list
      const scriptResult = await generateVideoScript(topic, AVADA_PRODUCTS);
      setResult(scriptResult);
      updateProjectData(Tool.VIDEO_SCRIPT_GENERATOR, scriptResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate script.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This is the core of the toolbox. The AI doesn't just write a script; it acts as a strategist. It analyzes your video topic, cross-references it with the entire Avada app ecosystem, and selects the 1-3 most relevant apps that solve your viewer's problem. It then writes a script that naturally integrates these apps as the key solution, turning your content into a powerful conversion tool.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is the first and most critical step in the Production phase. The script and the AI-recommended products generated here will set the context for almost every other tool that follows (Optimizer, Social Media, etc.), ensuring your entire project is cohesive and conversion-focused.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div className="space-y-4">
            <div>
              <label htmlFor="video-topic" className="block text-sm font-medium text-gray-700 mb-1">Video Topic / Idea</label>
              <textarea
                id="video-topic"
                rows={2}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The #1 Mistake Killing Your Shopify Sales"
                className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Generating...' : '✨ Generate Script & Recommendations'}
        </button>
      </form>
      
      {isLoading && <Loader text="Writing script and selecting apps..."/>}

      {result && (
        <div className="mt-8 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Generated Script Outline</h3>
            <div className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                {Object.entries(result.scriptOutline).map(([key, value]) => (
                    <div key={key}>
                        <h4 className="font-bold capitalize text-indigo-700">{key.replace(/([A-Z])/g, ' $1')}</h4>
                        <p className="text-gray-700 pl-4 border-l-2 border-gray-200 mt-1">{value}</p>
                    </div>
                ))}
            </div>
          </div>

          {result.recommendedProducts && result.recommendedProducts.length > 0 && (
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Recommended Avada Solutions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.recommendedProducts.map((product) => (
                        <div key={product.name} className="bg-white p-4 rounded-lg border border-indigo-200 shadow-sm flex flex-col">
                            <h4 className="font-bold text-indigo-800">{product.name}</h4>
                            <p className="text-xs text-gray-500 mb-3">{product.description}</p>
                            <ul className="space-y-1 text-xs text-gray-600 mb-4 flex-grow">
                                {product.features.map(feature => (
                                    <li key={feature} className="flex items-start">
                                        <i className="fas fa-check-circle text-green-500 mr-2 mt-0.5"></i>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <a 
                                href={product.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto block w-full text-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Install App
                            </a>
                        </div>
                    ))}
                </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default VideoScriptGenerator;
