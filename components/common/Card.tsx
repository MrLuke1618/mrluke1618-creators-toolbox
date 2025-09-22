import React, { useState } from 'react';

interface CardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  helpContent?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, helpContent, children }) => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const helpId = `help-content-${title.replace(/\s+/g, '-')}`;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md ring-1 ring-black/5">
      <div className="flex justify-between items-start mb-4">
        <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">{title}</h2>
            <p className="text-gray-500 text-sm">{description}</p>
        </div>
        {helpContent && (
            <button
                onClick={() => setIsHelpOpen(!isHelpOpen)}
                aria-expanded={isHelpOpen}
                aria-controls={helpId}
                className="flex items-center gap-2 flex-shrink-0 ml-4 px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-full transition-all duration-200"
                aria-label="How to use this tool"
            >
                <i className="fas fa-question-circle"></i>
                <span>Help</span>
            </button>
        )}
      </div>

      {helpContent && (
        <div
            id={helpId}
            className={`transition-all duration-300 ease-in-out overflow-hidden ${isHelpOpen ? 'max-h-screen' : 'max-h-0'}`}
        >
            <div className="mb-6 p-4 bg-indigo-50 border-l-4 border-indigo-400 text-sm text-gray-700 rounded-r-lg">
                {helpContent}
            </div>
        </div>
      )}

      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

export default Card;