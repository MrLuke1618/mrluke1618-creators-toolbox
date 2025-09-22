
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { TopicIdeationResult, Tool, ProjectData } from '../../types';
import { generateTopicIdeas } from '../../services/geminiService';

interface TopicIdeationProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: TopicIdeationResult) => void;
  videoTopic: string;
  setVideoTopic: (topic: string) => void;
}

const TopicIdeation: React.FC<TopicIdeationProps> = ({ projectData, updateProjectData, videoTopic, setVideoTopic }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.TOPIC_IDEATION)!;
  const [topicInput, setTopicInput] = useState(videoTopic);
  const [result, setResult] = useState<TopicIdeationResult | null>(projectData[Tool.TOPIC_IDEATION] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.TOPIC_IDEATION] || null);
  }, [projectData]);
  
  useEffect(() => {
    setTopicInput(videoTopic);
  }, [videoTopic]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) {
        alert("Please enter a video topic.");
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      setVideoTopic(topicInput); // Update the global topic
      const ideaResult = await generateTopicIdeas(topicInput);
      setResult(ideaResult);
      updateProjectData(Tool.TOPIC_IDEATION, ideaResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate topic ideas.');
    } finally {
      setIsLoading(false);
    }
  };

  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This is your creative starting point. By entering a core problem your audience faces (e.g., "low Shopify sales"), the AI acts as a content strategist to brainstorm multiple, distinct video concepts. Each idea comes with a unique angle, a target audience, and even a suggestion for a chapter break, helping you structure your content from the very beginning.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After defining your channel's brand and ideal viewer persona, this tool helps you generate specific, targeted video topics that will resonate with them. The ideas created here can be organized later in the "Content Calendar" tool.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="video-topic-input" className="block text-sm font-medium text-gray-700 mb-1">What is your video about?</label>
          <textarea
            id="video-topic-input"
            rows={3}
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="e.g., How to set up international shipping rates on Shopify"
            className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Brainstorming...' : '✨ Generate Ideas'}
        </button>
      </form>

      {isLoading && <Loader text="Finding creative angles..." />}

      {result && (
        <div className="mt-6 space-y-6">
          <h3 className="text-lg font-bold text-gray-900">Generated Video Ideas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {result.ideas.map((idea, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-col">
                <h4 className="font-bold text-indigo-700 mb-2">{idea.title}</h4>
                <p className="text-sm text-gray-600 mb-3 flex-grow"><strong className="text-gray-800">Angle:</strong> {idea.angle}</p>
                 <p className="text-xs text-gray-500 mb-3 border-t border-gray-200 pt-2 flex items-center gap-2">
                  <i className="fas fa-regular fa-clock text-gray-400"></i>
                  <strong className="text-gray-700">Chapter Idea:</strong> {idea.suggested_timestamp}
                </p>
                <p className="text-xs text-white bg-indigo-500 rounded-full px-3 py-1 self-start font-semibold mt-auto">{idea.audience}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default TopicIdeation;
