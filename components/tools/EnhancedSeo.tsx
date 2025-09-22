
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { EnhancedSeoResult, Tool, ProjectData } from '../../types';
import { generateEnhancedSeo } from '../../services/geminiService';

interface EnhancedSeoProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: EnhancedSeoResult) => void;
}

const EnhancedSeo: React.FC<EnhancedSeoProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.ENHANCED_SEO)!;
  const [result, setResult] = useState<EnhancedSeoResult | null>(projectData[Tool.ENHANCED_SEO] || null);
  const [isLoading, setIsLoading] = useState(false);

  const getFullScript = () => {
      const outline = projectData[Tool.VIDEO_SCRIPT_GENERATOR]?.scriptOutline;
      if (outline) {
        return Object.values(outline).join('\n\n');
      }
      return '';
  }
  const scriptContext = getFullScript();

  useEffect(() => {
    setResult(projectData[Tool.ENHANCED_SEO] || null);
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scriptContext) {
        alert('Please generate a script outline first in the "Script Outline" tool.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const seoResult = await generateEnhancedSeo(scriptContext);
      setResult(seoResult);
      updateProjectData(Tool.ENHANCED_SEO, seoResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate enhanced SEO.');
    } finally {
      setIsLoading(false);
    }
  };

  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool takes your SEO to the next level. Using your script, it generates valuable assets that go beyond the basics: YouTube Chapters to improve viewer experience and search rankings, a strategic mix of hashtags to increase discoverability, and a more detailed, conversational description to engage viewers and the algorithm.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After you've locked in your title and basic description with the "Video Optimizer," use this tool to add a layer of advanced optimization. These assets can significantly improve your video's performance and should be prepared before you move on to brainstorming thumbnails.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="script-context-seo" className="block text-sm font-medium text-gray-700 mb-1">Script Context</label>
          <textarea
            id="script-context-seo"
            readOnly
            rows={5}
            value={scriptContext || 'Please generate a script in the "Script Outline" tool first.'}
            className="w-full px-3 py-2 bg-gray-100 text-gray-500 border border-gray-300 rounded-md shadow-sm"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !scriptContext}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Optimizing...' : '✨ Enhance SEO'}
        </button>
      </form>

      {isLoading && <Loader text="Generating advanced SEO..." />}

      {result && (
        <div className="mt-6 space-y-8">
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Suggested Chapters</h3>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3">
                {result.chapters.map((chapter, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <span className="inline-block bg-indigo-100 text-indigo-800 rounded-md px-2 py-1 text-xs font-semibold font-mono tabular-nums">{chapter.timestamp}</span>
                        <span className="text-sm text-gray-800">{chapter.title}</span>
                    </div>
                ))}
                </div>
            </div>
             <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Enhanced Description Template</h3>
                <textarea readOnly value={result.enhancedDescription} rows={10} className="w-full p-3 text-sm border border-gray-200 rounded bg-gray-50 font-sans"></textarea>
            </div>
             <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Strategic Hashtags</h3>
                 <div className="p-3 bg-gray-100 border border-gray-200 rounded-md">
                    <p className="text-sm text-indigo-700 font-semibold leading-relaxed">
                        {result.hashtags.join(' ')}
                    </p>
                </div>
            </div>
        </div>
      )}
    </Card>
  );
};

export default EnhancedSeo;
