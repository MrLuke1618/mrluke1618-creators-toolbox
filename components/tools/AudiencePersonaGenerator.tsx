
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { PersonaResult, Tool, ProjectData } from '../../types';
import { generateAudiencePersona } from '../../services/geminiService';

interface AudiencePersonaGeneratorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: PersonaResult) => void;
  videoTopic: string;
}

const AudiencePersonaGenerator: React.FC<AudiencePersonaGeneratorProps> = ({ projectData, updateProjectData, videoTopic }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.AUDIENCE_PERSONA_GENERATOR)!;
  const [result, setResult] = useState<PersonaResult | null>(projectData[Tool.AUDIENCE_PERSONA_GENERATOR] || null);
  const [isLoading, setIsLoading] = useState(false);
  const [topicContext, setTopicContext] = useState(projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || videoTopic);

  useEffect(() => {
    setResult(projectData[Tool.AUDIENCE_PERSONA_GENERATOR] || null);
    // Auto-populate from previous step if available
    const initialTopic = projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || videoTopic;
    if (initialTopic) {
        setTopicContext(initialTopic);
    }
  }, [projectData, videoTopic]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicContext.trim()) {
        alert("Please enter a video topic context.");
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const personaResult = await generateAudiencePersona(topicContext);
      setResult(personaResult);
      updateProjectData(Tool.AUDIENCE_PERSONA_GENERATOR, personaResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate audience persona.');
    } finally {
      setIsLoading(false);
    }
  };

  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your market researcher. Based on your video topic, the AI creates 2-3 detailed personas of your ideal viewers. Instead of a vague 'target audience', you get specific individuals with names, goals, and pain points. This allows you to create much more targeted and empathetic content.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After establishing your channel's identity with "Channel Setup", it's crucial to define *who* you're talking to. Creating these personas ensures your language, examples, and solutions will resonate deeply with your viewers. Use this tool before brainstorming specific video ideas in "Topic Ideation".</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="video-topic-context" className="block text-sm font-medium text-gray-700 mb-1">Video Topic Context</label>
          <textarea
            id="video-topic-context"
            rows={2}
            value={topicContext}
            onChange={(e) => setTopicContext(e.target.value)}
            placeholder="Enter the main topic of your video..."
            className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Researching...' : '✨ Define Audience'}
        </button>
      </form>

      {isLoading && <Loader text="Building viewer personas..." />}

      {result && result.personas && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Target Audience Personas</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {result.personas.map((persona, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center mb-4">
                        <span className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xl mr-4">{persona.name.charAt(0)}</span>
                        <div>
                            <h4 className="font-bold text-gray-800 text-xl">{persona.name}, {persona.age}</h4>
                            <p className="text-sm text-gray-600">{persona.occupation}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <h5 className="font-semibold text-gray-700 mb-2">Goals</h5>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                                {persona.goals.map((goal, i) => <li key={i}>{goal}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h5 className="font-semibold text-gray-700 mb-2">Pain Points</h5>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                                {persona.painPoints.map((pain, i) => <li key={i}>{pain}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default AudiencePersonaGenerator;
