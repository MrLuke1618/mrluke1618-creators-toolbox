
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { ShortsResult, Tool, ProjectData } from '../../types';
import { generateShortsScript } from '../../services/geminiService';

interface ShortsClipperProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: ShortsResult) => void;
}

const ShortsClipper: React.FC<ShortsClipperProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.SHORTS_CLIPPER)!;
  const [result, setResult] = useState<ShortsResult | null>(projectData[Tool.SHORTS_CLIPPER] || null);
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
    setResult(projectData[Tool.SHORTS_CLIPPER] || null);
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
      const shortsResult = await generateShortsScript(scriptContext);
      setResult(shortsResult);
      updateProjectData(Tool.SHORTS_CLIPPER, shortsResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate shorts script.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool repurposes your main video script into multiple, distinct ideas for short-form vertical videos (Shorts, TikToks, Reels). The AI extracts the most impactful moments and reframes them with strong hooks and clear calls-to-action that are designed to drive viewers from your short-form content to your full-length YouTube video.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>Short-form content is one of the most powerful ways to get discovered. Use this tool after preparing your main promotional content to create a powerful discovery funnel. These short videos act as trailers, building buzz and directing new viewers to your main video before your final pre-publish check.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="script-context" className="block text-sm font-medium text-gray-700 mb-1">Main Video Script Context</label>
          <textarea
            id="script-context"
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
          {isLoading ? 'Clipping...' : '✨ Generate Short Scripts'}
        </button>
      </form>
      
      {isLoading && <Loader text="Finding viral moments..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Vertical Video Script Ideas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {result.shorts.map((short, index) => (
                <div key={index} className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <h4 className="font-bold text-gray-800">{short.title}</h4>
                    <div>
                        <h5 className="font-semibold text-indigo-700 text-sm">Hook</h5>
                        <p className="text-gray-700 text-sm mt-1">{short.hook}</p>
                    </div>
                     <div>
                        <h5 className="font-semibold text-indigo-700 text-sm">Script</h5>
                        <p className="text-gray-700 text-sm mt-1">{short.script}</p>
                    </div>
                     <div>
                        <h5 className="font-semibold text-indigo-700 text-sm">Call To Action (CTA)</h5>
                        <p className="text-gray-700 text-sm mt-1">{short.cta}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ShortsClipper;
