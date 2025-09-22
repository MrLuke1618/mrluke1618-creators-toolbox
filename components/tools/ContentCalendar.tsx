
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { CalendarResult, Tool, ProjectData } from '../../types';
import { generateContentCalendar } from '../../services/geminiService';

interface ContentCalendarProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: CalendarResult) => void;
}

const ContentCalendar: React.FC<ContentCalendarProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.CONTENT_CALENDAR)!;
  const [result, setResult] = useState<CalendarResult | null>(projectData[Tool.CONTENT_CALENDAR] || null);
  const [isLoading, setIsLoading] = useState(false);
  
  const initialIdeas = projectData[Tool.TOPIC_IDEATION]?.ideas.map(idea => idea.title).join('\n') || '';
  const [ideasInput, setIdeasInput] = useState(initialIdeas);

  useEffect(() => {
    setResult(projectData[Tool.CONTENT_CALENDAR] || null);
    const ideas = projectData[Tool.TOPIC_IDEATION]?.ideas.map(idea => idea.title).join('\n') || '';
    setIdeasInput(ideas);
  }, [projectData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ideasInput.trim().length === 0) {
        alert('Please provide some video ideas. You can generate them in the "Topic Ideation" tool.');
        return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const calendarResult = await generateContentCalendar(ideasInput);
      setResult(calendarResult);
      updateProjectData(Tool.CONTENT_CALENDAR, calendarResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate content calendar.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool is your channel manager, turning a list of video ideas into a concrete publishing plan. It suggests optimal days and times to post for an e-commerce audience and even drafts engaging hooks for your YouTube Community tab posts to build anticipation for each video.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is the final, crucial step in the Planning phase. After brainstorming ideas, this tool helps you organize them into an actionable schedule. Consistency is key on YouTube, and a content calendar is the best way to maintain it. Note that the input box is fully editable, so you can add or refine ideas before scheduling.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="video-ideas-context" className="block text-sm font-medium text-gray-700 mb-1">Video Ideas (one per line)</label>
           <textarea
            id="video-ideas-context"
            rows={4}
            value={ideasInput}
            onChange={(e) => setIdeasInput(e.target.value)}
            placeholder="Enter your video ideas here, one per line."
            className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || ideasInput.trim().length === 0}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Scheduling...' : '✨ Create Schedule'}
        </button>
      </form>
      
      {isLoading && <Loader text="Planning your week..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Suggested Content Schedule</h3>
          <div className="space-y-4">
            {result.schedule.map((item, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-800 text-md">{item.day}</h4>
                        <span className="text-xs text-white bg-indigo-500 rounded-full px-3 py-1 self-start font-semibold">{item.time}</span>
                    </div>
                    <p className="text-sm font-semibold text-indigo-700">{item.video_title}</p>
                    <p className="text-sm text-gray-600 mt-2 border-l-2 border-gray-200 pl-3">
                        <strong>Community Post:</strong> "{item.community_post_hook}"
                    </p>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ContentCalendar;
