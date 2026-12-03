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
      className="bg-[#111827] border border-[#263248] rounded-xl p-4 sm:p-5 mb-5 shadow-xl space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {/* SVG Readiness Ring */}
          <div className="relative w-16 h-16 flex-shrink-0">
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
                stroke={readinessPct >= 50 ? '#34D399' : '#F59E0B'}
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-50">
              {readinessPct}%
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/50">
                Launch Cockpit · {completedCount}/{totalTools} Modules Ready
              </span>
              {inboundSourceLabel ? (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/40">
                  Synced: {inboundSourceLabel}
                </span>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-slate-100 truncate mt-1 max-w-2xl">
              Mission Focus: {videoTopic}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExportMarkdown}
          className="px-3.5 py-2 rounded-lg text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/50 hover:bg-cyan-500/25 transition-colors"
        >
          Export Launch Brief (.MD)
        </button>
      </div>

      {/* 17-Module Telemetry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {CATEGORIZED_TOOLS.map((cat) => (
          <div
            key={cat.category}
            className="bg-[#090D16] border border-[#263248] rounded-lg p-3 space-y-2"
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              <span>{cat.name}</span>
              <span className="text-slate-400">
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
                    className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-[#090D16] border-amber-400'
                        : isDone
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40 hover:border-emerald-300'
                        : 'bg-[#1A2333] text-slate-300 border-[#263248] hover:border-cyan-400/50'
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
