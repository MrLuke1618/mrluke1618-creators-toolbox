
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { QAResult, Tool, AvadaProduct, ProjectData } from '../../types';
import { generateQASimulation } from '../../services/geminiService';

interface QASimulatorProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: QAResult) => void;
  recommendedProducts: AvadaProduct[];
  videoTopic: string;
}

const QASimulator: React.FC<QASimulatorProps> = ({ projectData, updateProjectData, recommendedProducts, videoTopic }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.QA_SIMULATOR)!;
  const [result, setResult] = useState<QAResult | null>(projectData[Tool.QA_SIMULATOR] || null);
  const [isLoading, setIsLoading] = useState(false);
  const [topicContext, setTopicContext] = useState(projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || videoTopic);
  
   useEffect(() => {
    setResult(projectData[Tool.QA_SIMULATOR] || null);
    const initialTopic = projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || videoTopic;
    if (initialTopic) {
        setTopicContext(initialTopic);
    }
  }, [projectData, videoTopic]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    try {
      const qaResult = await generateQASimulation(topicContext, recommendedProducts);
      setResult(qaResult);
      updateProjectData(Tool.QA_SIMULATOR, qaResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate Q&A simulation.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool helps you prepare for your comment section before your video even goes live. Using your video topic and the AI-recommended Avada apps for context, it generates a list of likely questions your viewers might ask. This includes general, technical, and product-specific questions, along with hints for crafting the perfect answer.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is the first step in the Post-Publishing phase. Being prepared for common questions allows you to engage with your new viewers quickly and effectively, demonstrating expertise and building a stronger community right from the start. It prepares you for the "Comment Responder" tool.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label htmlFor="video-topic-context-qa" className="block text-sm font-medium text-gray-700 mb-1">Video Topic Context</label>
            <textarea
                id="video-topic-context-qa"
                rows={2}
                value={topicContext}
                onChange={(e) => setTopicContext(e.target.value)}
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
          {isLoading ? 'Thinking...' : '✨ Anticipate Questions'}
        </button>
      </form>
      
      {isLoading && <Loader text="Simulating viewer questions..."/>}

      {result && (
        <div className="mt-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Simulated Audience Questions</h3>
            {result.qa_pairs.map((qa, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                     <p className="text-xs text-white bg-indigo-500 rounded-full px-3 py-1 self-start font-semibold inline-block mb-2">{qa.category}</p>
                    <p className="font-semibold text-gray-800">
                        <i className="fas fa-comment-dots mr-2 text-gray-400"></i>
                        {qa.question}
                    </p>
                    <p className="text-sm text-indigo-700 mt-2 pl-6 border-l-2 border-indigo-200">
                        <strong>Creator Prep:</strong> {qa.answer_hint}
                    </p>
                </div>
            ))}
        </div>
      )}
    </Card>
  );
};

export default QASimulator;
