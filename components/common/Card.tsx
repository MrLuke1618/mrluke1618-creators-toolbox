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
    <div className="bg-[#111827] border border-[#263248] p-5 sm:p-7 rounded-xl shadow-xl">
      <div className="flex flex-wrap justify-between items-start gap-3 mb-4 pb-3 border-b border-[#263248]">
        <div>
          <h2 className="text-xl font-bold text-slate-50 mb-1">{title}</h2>
          <p className="text-slate-300 text-sm">{description}</p>
        </div>
        {helpContent && (
          <button
            type="button"
            onClick={() => setIsHelpOpen(!isHelpOpen)}
            aria-expanded={isHelpOpen}
            aria-controls={helpId}
            className="flex items-center gap-2 flex-shrink-0 px-3 py-1.5 text-xs font-semibold text-cyan-300 bg-[#1A2333] hover:border-cyan-400 border border-[#263248] rounded-full transition-all"
            aria-label="How to use this tool"
          >
            <i className="fas fa-question-circle" />
            <span>Guide</span>
          </button>
        )}
      </div>

      {helpContent && isHelpOpen && (
        <div
          id={helpId}
          className="mb-5 p-4 bg-[#090D16] border-l-4 border-cyan-400 text-sm text-slate-300 rounded-r-lg"
        >
          {helpContent}
        </div>
      )}

      <div className="space-y-6">{children}</div>
    </div>
  );
};

export default Card;
