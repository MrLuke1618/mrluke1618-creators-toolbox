
import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { TOOLS } from '../../constants';
import { PerformanceResult, Tool, ProjectData } from '../../types';
import { analyzePerformance } from '../../services/geminiService';

interface PerformanceAnalyzerProps {
  projectData: Partial<ProjectData>;
  updateProjectData: (tool: Tool, data: PerformanceResult) => void;
}

const PerformanceAnalyzer: React.FC<PerformanceAnalyzerProps> = ({ projectData, updateProjectData }) => {
  const toolInfo = TOOLS.find(t => t.id === Tool.PERFORMANCE_ANALYZER)!;
  const [videoUrl, setVideoUrl] = useState('');
  const [analyticsImage, setAnalyticsImage] = useState<{ file: File, preview: string } | null>(null);
  const [result, setResult] = useState<PerformanceResult | null>(projectData[Tool.PERFORMANCE_ANALYZER] || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setResult(projectData[Tool.PERFORMANCE_ANALYZER] || null);
  }, [projectData]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
          alert("File is too large. Please upload an image under 2MB.");
          return;
      }
      setAnalyticsImage({
        file: file,
        preview: URL.createObjectURL(file)
      });
    }
  };

  const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl || !analyticsImage) {
      alert('Please provide both a YouTube video URL and an analytics screenshot.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const imagePart = await fileToGenerativePart(analyticsImage.file);
      const perfResult = await analyzePerformance(videoUrl, { mimeType: imagePart.inlineData.mimeType, data: imagePart.inlineData.data });
      setResult(perfResult);
      updateProjectData(Tool.PERFORMANCE_ANALYZER, perfResult);
    } catch (error) {
      console.error(error);
      alert('Failed to generate performance analysis.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const helpContent = (
     <>
        <h4 className="font-bold mb-2">How this tool works:</h4>
        <p>This tool is your personal YouTube strategist. It uses multimodal AI to analyze both your video's content (from its URL) and its actual performance data (from an analytics screenshot). It then provides a clear, data-driven review, highlighting strengths, weaknesses, and actionable suggestions for your next video.</p>
        <h4 className="font-bold mt-4 mb-2">Place in your workflow:</h4>
        <p>This is the final step in the creator lifecycle—learning and iterating. After your video has been live for a while, use this tool to get objective feedback. The insights you gain here should directly inform your next project, starting the entire creation cycle over again from the "Planning" phase, but now with more data-backed wisdom.</p>
    </>
  );

  return (
    <Card title={toolInfo.name} description={toolInfo.description} helpContent={helpContent}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label htmlFor="video-url-analyzer" className="block text-sm font-medium text-gray-700 mb-1">YouTube Video URL</label>
            <input
              type="url"
              id="video-url-analyzer"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              required
              className="w-full px-3 py-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Analytics Screenshot</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                {analyticsImage ? (
                  <img src={analyticsImage.preview} alt="Analytics preview" className="mx-auto h-24 w-auto rounded-md shadow-sm" />
                ) : (
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <div className="flex text-sm text-gray-600 justify-center">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                    <span>{analyticsImage ? 'Change file' : 'Upload a file'}</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
                  </label>
                  {!analyticsImage && <p className="pl-1">or drag and drop</p>}
                </div>
                 <p className="text-xs text-gray-500">{analyticsImage ? analyticsImage.file.name : 'PNG, JPG, WEBP up to 2MB'}</p>
              </div>
            </div>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 shadow-sm hover:shadow-md transition-all duration-200"
        >
          {isLoading ? 'Analyzing...' : '✨ Analyze Performance'}
        </button>
      </form>
      
      {isLoading && <Loader text="Analyzing video and data..."/>}

      {result && (
        <div className="mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Multimodal Performance Analysis</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <h4 className="font-bold text-green-800 text-md mb-2">Strengths</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-green-700">
                        {result.strengths.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                 <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                    <h4 className="font-bold text-yellow-800 text-md mb-2">Weaknesses</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-yellow-700">
                        {result.weaknesses.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                 <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h4 className="font-bold text-blue-800 text-md mb-2">Suggestions</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-blue-700">
                        {result.suggestions.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
            </div>
        </div>
      )}
    </Card>
  );
};

export default PerformanceAnalyzer;
