
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { ChannelSetupResult, Tool, ProjectData } from '../../types';
import { generateChannelSetup } from '../../services/geminiService';

interface ChannelSetupProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: ChannelSetupResult) => void;
}

const ChannelSetup: React.FC<ChannelSetupProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.CHANNEL_SETUP)!;
  const [nicheInput, setNicheInput] = useState('Helping new Shopify merchants succeed with actionable tutorials');
  const [result, setResult] = useState<ChannelSetupResult | null>(projectData[Tool.CHANNEL_SETUP] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.CHANNEL_SETUP] || null);
  }, [projectData]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nicheInput.trim()) {
        alert("Please enter a channel niche.");
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const setupResult = await generateChannelSetup(nicheInput);
      setResult(setupResult);
      updateProjectData(Tool.CHANNEL_SETUP, setupResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate channel setup.');
    } finally {
      setIsLoading(false);
    }
  };

  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your branding consultant. By describing your channel's niche (who you help and what you teach), the AI will generate a complete branding kit: memorable channel names, a professional bio for your "About" page, and crucial keywords that help your target audience find you on YouTube.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is the foundational first step. Before you can speak to an audience, you need to establish your identity. A strong name, a clear bio, and the right keywords will help you make a great first impression and attract the right viewers from day one. Use this before defining your Audience Persona.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="channel-niche-input" className="block text-sm font-medium text-gray-700 mb-1">What is your channel's niche?</label>
          <textarea
            id="channel-niche-input"
            rows={2}
            value={nicheInput}
            onChange={(e) => setNicheInput(e.target.value)}
            placeholder="e.g., Teaching busy professionals how to use Notion for productivity"
            className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Branding...' : '✨ Generate Setup'}
        </button>
      </form>

      {isLoading && <Loader text="Building your brand identity..." />}

      {result && (
        <div className="mt-6 space-y-8">
          <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Channel Name Ideas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {result.names.map((name, index) => (
                  <div key={index} className="bg-gray-100 p-3 rounded-md text-center font-semibold text-gray-800 border border-gray-200">{name}</div>
              ))}
              </div>
          </div>
           <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Generated Channel Bio (About Page)</h3>
              <textarea readOnly value={result.bio} rows={6} className="w-full p-3 text-sm border border-gray-200 rounded bg-gray-50 font-sans"></textarea>
          </div>
           <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Suggested Channel Keywords</h3>
              <div className="p-3 bg-gray-100 border border-gray-200 rounded-md">
                  <p className="text-sm text-gray-700 leading-relaxed">
                      {result.keywords.map((tag, i) => <span key={i} className="inline-block bg-indigo-100 text-indigo-800 rounded-full px-2 py-0.5 mr-1 mb-1 text-xs">{tag}</span>)}
                  </p>
              </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default ChannelSetup;
