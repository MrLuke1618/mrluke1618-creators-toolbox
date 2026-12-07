import React from 'react';
import { CATEGORIZED_TOOLS, TOOLS } from '../constants';
import { ProjectData, Tool, ToolCategory } from '../types';

interface LaunchTelemetryDeckProps {
  projectData: Partial<ProjectData>;
  activeTool: Tool;
  videoTopic: string;
  inboundSourceLabel?: string | null;
  onSelectTool: (category: ToolCategory, tool: Tool) => void;
  onExportMarkdown: () => void;
}

const LaunchTelemetryDeck: React.FC<LaunchTelemetryDeckProps> = ({
  projectData,
  activeTool,
  videoTopic,
  inboundSourceLabel,
  onSelectTool,
  onExportMarkdown,
}) => {
  const completedCount = TOOLS.filter((tool) => Boolean(projectData[tool.id])).length;
  const totalTools = TOOLS.length;
  const readinessPct = Math.round((completedCount / totalTools) * 100);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (readinessPct / 100) * circumference;

  return (
    <section
      aria-label="Launch Cockpit Telemetry Grid"
      className="h-full min-h-0 bg-[#090D16] border border-[#1E293B] rounded-xl p-4 flex flex-col justify-between gap-3 overflow-hidden"
    >
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {/* SVG Readiness Ring */}
          <div className="relative w-14 h-14 flex-shrink-0">
            <svg viewBox="0 0 64 64" className="w-full h-full">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#1E293B"
                strokeWidth="6"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
              {readinessPct}%
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/40">
                Launch Cockpit · {completedCount}/{totalTools} Modules Ready
              </span>
              {inboundSourceLabel ? (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/40">
                  Synced: {inboundSourceLabel}
                </span>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-white truncate mt-1 max-w-2xl">
              Mission Focus: {videoTopic}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExportMarkdown}
          data-guide="Export your complete Launch Brief and all completed modules as a Markdown file."
          className="px-3.5 py-2 rounded-lg text-xs font-bold bg-[#2DD4BF] text-[#05070B] hover:brightness-110 transition-all"
        >
          Export Launch Brief (.MD)
        </button>
      </div>

      {/* 17-Module Telemetry Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 overflow-hidden">
        {CATEGORIZED_TOOLS.map((cat) => (
          <div
            key={cat.category}
            className="bg-[#05070B] border border-[#1E293B] rounded-xl p-3 flex flex-col gap-2 overflow-hidden"
          >
            <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#2DD4BF]">
              <span>{cat.name}</span>
              <span className="text-[#94A3B8]">
                {cat.tools.filter((t) => Boolean(projectData[t.id])).length}/{cat.tools.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.tools.map((tool) => {
                const isDone = Boolean(projectData[tool.id]);
                const isActive = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onSelectTool(cat.category, tool.id)}
                    data-guide={`Jump straight to ${tool.name} in ${cat.name}.`}
                    className={`px-2 py-1 rounded text-[11px] font-semibold border transition-all hover:-translate-y-0.5 ${
                      isActive
                        ? 'bg-[#2DD4BF] text-[#05070B] border-[#2DD4BF]'
                        : isDone
                        ? 'bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/40 hover:border-[#2DD4BF]'
                        : 'bg-[#131B2E] text-[#CBD5E1] border-[#1E293B] hover:border-[#2DD4BF]/50'
                    }`}
                  >
                    {isDone ? '✓ ' : ''}
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LaunchTelemetryDeck;
