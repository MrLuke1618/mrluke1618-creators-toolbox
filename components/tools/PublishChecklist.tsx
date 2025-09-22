
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { ChecklistResult, Tool, ProjectData } from '../../types';
import { generatePublishChecklist } from '../../services/geminiService';

interface PublishChecklistProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: ChecklistResult) => void;
}

const PublishChecklist: React.FC<PublishChecklistProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.PUBLISH_CHECKLIST)!;
  const [result, setResult] = useState<ChecklistResult | null>(projectData[Tool.PUBLISH_CHECKLIST] || null);
  const [isLoading, setIsLoading] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  
  const videoTitle = projectData[Tool.VIDEO_OPTIMIZER]?.titles[0] || projectData[Tool.TOPIC_IDEATION]?.ideas[0]?.title || 'your new video';

  useEffect(() => {
    const initialResult = projectData[Tool.PUBLISH_CHECKLIST] || null;
    setResult(initialResult);
    if(initialResult) {
        const initialChecks: Record<string, boolean> = {};
        initialResult.checklist.forEach(item => {
            initialChecks[item.task] = false;
        });
        setCheckedItems(initialChecks);
    }
  }, [projectData]);

  const handleCheck = (task: string) => {
    setCheckedItems(prev => ({...prev, [task]: !prev[task]}));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setCheckedItems({});
    try {
      const checklistResult = await generatePublishChecklist(videoTitle);
      setResult(checklistResult);
      updateProjectData(Tool.PUBLISH_CHECKLIST, checklistResult);
      const initialChecks: Record<string, boolean> = {};
      checklistResult.checklist.forEach(item => {
          initialChecks[item.task] = false;
      });
      setCheckedItems(initialChecks);
    } catch (error) {
      console.error(error);
      alert('Failed to generate checklist.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
    <>
      <h4 className="font-bold mb-2">How this tool works:</h4>
      <p>This tool acts as your final quality control check before you hit "Publish". Based on your video's title, it generates an interactive checklist of essential but easily forgotten tasks within YouTube Studio, such as adding end screens, info cards, and a pinned comment. Each item includes a reason, explaining why it's important for your video's success.</p>
      <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
      <p>This is your final, critical step before a video goes live. After all your assets are created and your promotional content is ready, use this checklist to ensure every video is perfectly optimized to maximize engagement, retention, and discoverability from the moment it's published.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
         <div>
          <label htmlFor="video-title-context" className="block text-sm font-medium text-gray-700 mb-1">Video Title Context</label>
           <p id="video-title-context" className="p-3 text-sm text-gray-600 bg-gray-100 border border-gray-200 rounded-md">
                "{videoTitle}"
            </p>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Generating...' : '✨ Generate Checklist'}
        </button>
      </form>
      
      {isLoading && <Loader text="Building your launch plan..."/>}

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Pre-Publish Flight Check</h3>
          <div className="space-y-3">
            {result.checklist.map((item, index) => (
                <div key={index} className="relative flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id={`check-${index}`}
                            type="checkbox"
                            checked={checkedItems[item.task] || false}
                            onChange={() => handleCheck(item.task)}
                            className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
                        />
                    </div>
                    <div className="ml-3 text-sm">
                        <label htmlFor={`check-${index}`} className={`font-medium text-gray-700 cursor-pointer ${checkedItems[item.task] ? 'line-through text-gray-500' : ''}`}>
                            {item.task}
                        </label>
                        <p className={`text-gray-500 ${checkedItems[item.task] ? 'opacity-60' : ''}`}>{item.reason}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default PublishChecklist;
