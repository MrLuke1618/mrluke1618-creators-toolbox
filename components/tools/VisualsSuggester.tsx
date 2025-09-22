
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { VisualsResult, Tool, ProjectData } from '../../types';
import { generateVisuals } from '../../services/geminiService';

interface VisualsSuggesterProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: VisualsResult) => void;
}

const VisualsSuggester: React.FC<VisualsSuggesterProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.VISUALS_SUGGESTER)!;
  const [result, setResult] = useState<VisualsResult | null>(projectData[Tool.VISUALS_SUGGESTER] || null);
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
    setResult(projectData[Tool.VISUALS_SUGGESTER] || null);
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
      const visualsResult = await generateVisuals(scriptContext);
      setResult(visualsResult);
      updateProjectData(Tool.VISUALS_SUGGESTER, visualsResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate visual ideas.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your video editor, reading your script and suggesting visual elements to keep your audience engaged. It will recommend specific B-roll shots, animations, text overlays, or screencasts to show at key moments, helping you "show, not just tell."</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>A dynamic video holds attention longer. Planning your visuals in advance makes the editing process smoother and results in a more professional final product. Use this tool after your script and thumbnails are planned, as you prepare for the audio recording and final edits.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="script-context" className="block text-sm font-medium text-gray-700 mb-1">Script Context</label>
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
          {isLoading ? 'Brainstorming...' : '✨ Suggest Visuals'}
        </button>
      </form>
      
      {isLoading && <Loader text="Thinking visually..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Visual Suggestions</h3>
          <div className="space-y-4">
            {result.suggestions.map((vis, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-800">{vis.timestamp_idea}</h4>
                        <span className="text-xs text-white bg-indigo-500 rounded-full px-3 py-1 self-start font-semibold">{vis.visual_type}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{vis.description}</p>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default VisualsSuggester;
