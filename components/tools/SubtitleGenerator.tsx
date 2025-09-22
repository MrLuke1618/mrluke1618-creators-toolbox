
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS, TRANSLATION_LANGUAGES } from '../../constants';
import { SubtitleResult, Tool, ProjectData } from '../../types';
import { generateSubtitles } from '../../services/geminiService';

interface SubtitleGeneratorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: SubtitleResult) => void;
}

const SubtitleGenerator: React.FC<SubtitleGeneratorProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.SUBTITLE_GENERATOR)!;
  const [scriptInput, setScriptInput] = useState('');
  const [result, setResult] = useState<SubtitleResult | null>(projectData[Tool.SUBTITLE_GENERATOR] || null);
  const [isLoading, setIsLoading] = useState(false);
  
  const getFullScript = () => {
      const outline = projectData[Tool.VIDEO_SCRIPT_GENERATOR]?.scriptOutline;
      if (outline) {
        return Object.values(outline).join(' ');
      }
      return '';
  }

  useEffect(() => {
    setResult(projectData[Tool.SUBTITLE_GENERATOR] || null);
    // Auto-populate from script if available
    const fullScript = getFullScript();
    if (fullScript) {
        setScriptInput(fullScript);
    }
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scriptInput) {
        alert('Please provide a script. You can generate one in the "Script Outline" tool.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const subtitleResult = await generateSubtitles(scriptInput);
      setResult(subtitleResult);
      updateProjectData(Tool.SUBTITLE_GENERATOR, subtitleResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate subtitles.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (langCode: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subtitles_${langCode}.srt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This powerful tool expands your global reach. It takes your final script, converts it into the standard .SRT format for English, and then automatically translates it into 14 other languages. You can then download each SRT file individually, ready to be uploaded directly to your YouTube video to reach a worldwide audience.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is the final step of Production. Providing subtitles in multiple languages significantly improves your video's accessibility and can help it rank in search results in non-English speaking regions. It's the last asset to create before moving on to the Publishing phase.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="script-input-srt" className="block text-sm font-medium text-gray-700 mb-1">Final Video Script (Plain Text)</label>
          <textarea
            id="script-input-srt"
            rows={8}
            value={scriptInput}
            onChange={(e) => setScriptInput(e.target.value)}
            placeholder="Paste your final video script here, without any notes..."
            className="w-full px-3 py-2 bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Translating...' : '✨ Generate Multilingual Subtitles'}
        </button>
      </form>
      
      {isLoading && <Loader text="Generating and translating subtitles..."/>}

      {result && result.translations && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Generated Subtitle Files (.srt)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {TRANSLATION_LANGUAGES.map(lang => {
              const srtContent = result.translations[lang.code];
              if (!srtContent) return null;
              return (
                <button
                  key={lang.code}
                  onClick={() => handleDownload(lang.code, srtContent)}
                  className="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200"
                >
                  <i className="fas fa-file-alt text-2xl text-gray-400 mb-2"></i>
                  <span className="text-sm font-semibold text-gray-800">{lang.name}</span>
                  <span className="text-xs text-gray-500">{lang.code}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
};

export default SubtitleGenerator;
