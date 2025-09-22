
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

const Header: React.FC<HeaderProps> = ({ activeCategory, setActiveCategory, activeTool, setActiveTool, onExport }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isExportTooltipOpen, setExportTooltipOpen] = useState(false);
    
    const handleCategoryClick = (category: ToolCategory) => {
        setActiveCategory(category);
        // Set the first tool of that category as active
        const firstTool = CATEGORIZED_TOOLS.find(c => c.category === category)?.tools[0];
        if (firstTool) {
            setActiveTool(firstTool.id);
        }
         if (window.innerWidth < 1024) { // Close menu on selection on mobile
            setMobileMenuOpen(false);
        }
    };

    const handleToolClick = (toolId: Tool) => {
        setActiveTool(toolId);
        if (window.innerWidth < 1024) { // Close menu on selection on mobile
            setMobileMenuOpen(false);
        }
    };

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-700 shadow-lg text-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold">Creator's Toolbox</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-2 relative">
                <button
                    onClick={onExport}
                    aria-label="Export Project"
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white/20 hover:bg-white/30 rounded-md transition-all duration-200"
                >
                    <i className="fas fa-download"></i>
                    <span>Export Project</span>
                </button>
                <button
                    onMouseEnter={() => setExportTooltipOpen(true)}
                    onMouseLeave={() => setExportTooltipOpen(false)}
                    onClick={() => setExportTooltipOpen(!isExportTooltipOpen)}
                    aria-label="Export help"
                    className="w-6 h-6 flex items-center justify-center text-xs bg-white/20 hover:bg-white/30 rounded-full transition-all duration-200"
                >
                    <i className="fas fa-question"></i>
                </button>
                {isExportTooltipOpen && (
                    <div className="absolute top-full right-0 mt-2 w-72 p-3 text-xs text-left text-white bg-gray-800 rounded-md shadow-lg z-10">
                        Exports all generated content into a single Markdown (.md) file. This file can be easily imported into tools like <strong className="font-bold">Notion</strong> or <strong className="font-bold">Slack</strong> for easy project management and team collaboration.
                    </div>
                )}
            </div>
            <button 
                className="lg:hidden text-2xl"
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
            >
                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-col border-t border-white/20 pt-3 pb-2">
            {/* Categories */}
            <nav className="flex items-center justify-center space-x-4 mb-3">
                {CATEGORIZED_TOOLS.map((cat) => (
                    <button
                        key={cat.category}
                        onClick={() => handleCategoryClick(cat.category)}
                        className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                        activeCategory === cat.category ? 'bg-white text-indigo-700' : 'hover:bg-white/20'
                        }`}
                    >
                        <i className={cat.icon}></i>
                        <span>{cat.name}</span>
                    </button>
                ))}
            </nav>
            {/* Tools for active category */}
            <div className="flex justify-center items-center p-1 rounded-lg bg-black/10 min-h-[40px]">
                {CATEGORIZED_TOOLS.find(c => c.category === activeCategory)?.tools.map((tool) => (
                    <button
                        key={tool.id}
                        onClick={() => handleToolClick(tool.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 ${
                        activeTool === tool.id ? 'bg-white/90 text-indigo-700' : 'text-white/80 hover:bg-white/20'
                        }`}
                    >
                        {tool.name}
                    </button>
                ))}
            </div>
        </div>
      </div>

       {/* Mobile Navigation */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-gradient-to-r from-indigo-600 to-purple-700 shadow-lg transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden`}>
          <div className="container mx-auto px-4 py-4 space-y-4">
            {CATEGORIZED_TOOLS.map(cat => (
                <div key={cat.category}>
                    <button 
                        onClick={() => handleCategoryClick(cat.category)}
                        className={`w-full text-left flex items-center gap-3 p-3 rounded-lg text-base font-bold ${activeCategory === cat.category ? 'bg-white text-indigo-700' : 'hover:bg-white/20'}`}
                    >
                         <i className={`${cat.icon} w-5 text-center`}></i>
                         <span>{cat.name}</span>
                    </button>
                    {activeCategory === cat.category && (
                        <div className="pl-8 pt-2 space-y-1">
                            {cat.tools.map(tool => (
                                <button
                                    key={tool.id}
                                    onClick={() => handleToolClick(tool.id)}
                                    className={`w-full text-left block px-3 py-1.5 rounded-md text-sm ${activeTool === tool.id ? 'bg-white/20 font-semibold' : 'text-white/80'}`}
                                >
                                    {tool.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-white/20">
                <button
                    onClick={onExport}
                    aria-label="Export Project"
                    className="flex-grow flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold bg-white/20 hover:bg-white/30 rounded-md transition-all duration-200"
                >
                    <i className="fas fa-download"></i>
                    <span>Export Project</span>
                </button>
                 <button
                    onClick={() => setExportTooltipOpen(!isExportTooltipOpen)}
                    aria-label="Export help"
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-base bg-white/20 hover:bg-white/30 rounded-md transition-all duration-200"
                >
                    <i className="fas fa-question"></i>
                </button>
            </div>
            {isExportTooltipOpen && (
                 <div className="p-3 text-xs text-left text-white bg-gray-800 rounded-md shadow-lg">
                    Exports all generated content into a single Markdown (.md) file. This file can be easily imported into tools like <strong className="font-bold">Notion</strong> or <strong className="font-bold">Slack</strong> for easy project management and team collaboration.
                </div>
            )}
          </div>
      </div>
    </header>
  );
};

export default Header;
