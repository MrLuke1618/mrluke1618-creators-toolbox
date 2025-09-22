
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { AudioResult, Tool, ProjectData } from '../../types';
import { generateAudioScript } from '../../services/geminiService';

interface AudioGeneratorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: AudioResult) => void;
}

const AudioGenerator: React.FC<AudioGeneratorProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.AUDIO_GENERATOR)!;
  const [scriptInput, setScriptInput] = useState('');
  const [result, setResult] = useState<AudioResult | null>(projectData[Tool.AUDIO_GENERATOR] || null);
  const [isLoading, setIsLoading] = useState(false);
  
  const getFullScript = () => {
      const outline = projectData[Tool.VIDEO_SCRIPT_GENERATOR]?.scriptOutline;
      if (outline) {
        return Object.values(outline).join('\n\n');
      }
      return '';
  }

  useEffect(() => {
    setResult(projectData[Tool.AUDIO_GENERATOR] || null);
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
      const audioResult = await generateAudioScript(scriptInput);
      setResult(audioResult);
      updateProjectData(Tool.AUDIO_GENERATOR, audioResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate audio script.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your voiceover coach. It takes your final script and adds director's notes in brackets—suggesting where to change your tone, adjust your pacing, or add emphasis. This helps you deliver a more dynamic and professional-sounding narration that keeps listeners engaged.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After your visuals are planned, it's time to record your audio. This tool helps you prepare for the recording session, encouraging you to think about *how* you say things, not just *what* you say. A great voiceover is a key component of a high-quality video. This is one of the final steps before generating subtitles.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="script-input" className="block text-sm font-medium text-gray-700 mb-1">Full Video Script</label>
          <textarea
            id="script-input"
            rows={8}
            value={scriptInput}
            onChange={(e) => setScriptInput(e.target.value)}
            placeholder="Paste your full video script here..."
            className="w-full px-3 py-2 bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Directing...' : '✨ Generate Voiceover Script'}
        </button>
      </form>
      
      {isLoading && <Loader text="Adding director's notes..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Formatted Voiceover Script</h3>
          <textarea readOnly value={result.voiceoverScript} rows={12} className="w-full p-3 text-sm border border-gray-200 rounded bg-gray-50 font-mono whitespace-pre-wrap"></textarea>
        </div>
      )}
    </Card>
  );
};

export default AudioGenerator;
