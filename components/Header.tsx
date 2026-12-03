import React, { useState } from 'react';
import { Tool, ToolCategory } from '../types';
import { CATEGORIZED_TOOLS } from '../constants';

interface HeaderProps {
  activeCategory: ToolCategory;
  setActiveCategory: (category: ToolCategory) => void;
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  onExport: () => void;
}

const Header: React.FC<HeaderProps> = ({
  activeCategory,
  setActiveCategory,
  activeTool,
  setActiveTool,
  onExport,
}) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: ToolCategory) => {
    setActiveCategory(category);
    const firstTool = CATEGORIZED_TOOLS.find((c) => c.category === category)?.tools[0];
    if (firstTool) {
      setActiveTool(firstTool.id);
    }
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(false);
    }
  };

  const handleToolClick = (toolId: Tool) => {
    setActiveTool(toolId);
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-[#111827]/95 backdrop-blur border-b border-[#263248] text-slate-100 sticky top-0 z-30">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between py-2.5 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#1A2333] border border-amber-400/60 flex items-center justify-center flex-shrink-0 text-amber-400 font-bold text-xs">
              5/5
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-bold text-slate-50 truncate">
                Creator&apos;s <span className="text-amber-400">Toolbox</span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Launch Cockpit &amp; 17-Module Growth Suite
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExport}
              aria-label="Export Project"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-amber-500 hover:bg-amber-400 text-[#090D16] rounded-lg transition-colors"
            >
              <i className="fas fa-download" />
              <span>Export Markdown</span>
            </button>
            <button
              type="button"
              className="lg:hidden px-2.5 py-1.5 rounded-lg bg-[#1A2333] border border-[#263248] text-slate-200 text-sm"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`} />
            </button>
          </div>
        </div>

        {/* Desktop Category & Tool Dock */}
        <div className="hidden lg:flex flex-col border-t border-[#263248] pt-2.5 pb-2.5 gap-2">
          <nav className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIZED_TOOLS.map((cat) => (
              <button
                type="button"
                key={cat.category}
                onClick={() => handleCategoryClick(cat.category)}
                className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-full border transition-all ${
                  activeCategory === cat.category
                    ? 'bg-amber-500 text-[#090D16] border-amber-400'
                    : 'bg-[#1A2333] text-slate-200 border-[#263248] hover:border-cyan-400/60'
                }`}
              >
                <i className={cat.icon} />
                <span>{cat.name}</span>
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-lg bg-[#090D16] border border-[#263248]">
            {CATEGORIZED_TOOLS.find((c) => c.category === activeCategory)?.tools.map((tool) => (
              <button
                type="button"
                key={tool.id}
                onClick={() => handleToolClick(tool.id)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  activeTool === tool.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
                    : 'text-slate-300 hover:bg-[#1A2333] hover:text-white'
                }`}
              >
                {tool.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {isMobileMenuOpen ? (
        <div className="lg:hidden border-t border-[#263248] bg-[#111827] px-4 py-3 space-y-3">
          {CATEGORIZED_TOOLS.map((cat) => (
            <div key={cat.category} className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleCategoryClick(cat.category)}
                className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-bold ${
                  activeCategory === cat.category
                    ? 'bg-amber-500 text-[#090D16]'
                    : 'bg-[#1A2333] text-slate-200'
                }`}
              >
                <i className={`${cat.icon} w-4 text-center`} />
                <span>{cat.name}</span>
              </button>
              {activeCategory === cat.category && (
                <div className="pl-4 flex flex-wrap gap-1.5">
                  {cat.tools.map((tool) => (
                    <button
                      type="button"
                      key={tool.id}
                      onClick={() => handleToolClick(tool.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        activeTool === tool.id
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
                          : 'bg-[#090D16] text-slate-300 border border-[#263248]'
                      }`}
                    >
                      {tool.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={onExport}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold bg-amber-500 text-[#090D16] rounded-lg"
          >
            <i className="fas fa-download" />
            <span>Export Markdown</span>
          </button>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
