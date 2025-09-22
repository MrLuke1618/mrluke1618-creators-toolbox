
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { CommentResponderResult, Tool, ProjectData } from '../../types';
import { generateCommentResponses } from '../../services/geminiService';

interface CommentResponderProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: CommentResponderResult) => void;
  videoTopic: string;
}

const CommentResponder: React.FC<CommentResponderProps> = ({ projectData, updateProjectData, videoTopic }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.COMMENT_RESPONDER)!;
  const [commentInput, setCommentInput] = useState('');
  const [result, setResult] = useState<CommentResponderResult | null>(projectData[Tool.COMMENT_RESPONDER] || null);
  const [isLoading, setIsLoading] = useState(false);
  const videoTopicContext = projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || videoTopic;

  useEffect(() => {
    setResult(projectData[Tool.COMMENT_RESPONDER] || null);
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
     if (!commentInput) {
      alert('Please enter a viewer comment to respond to.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const responseResult = await generateCommentResponses(commentInput, videoTopicContext);
      setResult(responseResult);
      updateProjectData(Tool.COMMENT_RESPONDER, responseResult);
    } catch (error)      {
      console.error(error);
      alert('Failed to generate responses.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your community manager. Simply paste a viewer's comment, and the AI will generate three distinct response suggestions tailored to the video's topic: one for a positive comment, one for a negative or critical comment, and one for a question. This helps you engage with your audience quickly and professionally.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>After anticipating questions with the Q&A Simulator, this tool helps you with the active process of community management. It saves you time and mental energy by providing thoughtful, well-phrased replies, allowing you to foster a positive community, handle criticism gracefully, and build stronger relationships with your viewers.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div className="space-y-4">
            <div>
              <label htmlFor="comment-input" className="block text-sm font-medium text-gray-700 mb-1">Viewer Comment</label>
              <textarea
                id="comment-input"
                rows={3}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="e.g., 'This was so helpful, thank you!' or 'I tried this and it didn't work for me.'"
                className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
               <p className="text-xs text-gray-500 mt-2">Context: Replies are for a video about "{videoTopicContext}".</p>
            </div>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Generating...' : '✨ Generate Replies'}
        </button>
      </form>
      
      {isLoading && <Loader text="Crafting thoughtful responses..."/>}

      {result && (
        <div className="mt-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Suggested Responses</h3>
            {result.responses.map((res, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-300">
                    <h4 className="font-bold text-indigo-800">{res.type} Reply</h4>
                    <p className="text-gray-700 mt-1">{res.response}</p>
                </div>
            ))}
        </div>
      )}
    </Card>
  );
};

export default CommentResponder;
