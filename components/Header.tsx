import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-600 rounded-lg shadow-lg shadow-brand-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100 tracking-tight">Prompt Refiner</h1>
            <p className="text-xs text-brand-400 font-medium tracking-wider uppercase">Powered by Gemini 3.0</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex gap-4 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-brand-400 transition-colors">Mission</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Community</a>
          </nav>
          <div className="h-4 w-px bg-slate-700"></div>
          <div className="flex items-center gap-2 text-slate-400 text-xs bg-slate-800 py-1 px-3 rounded-full border border-slate-700">
            <Terminal className="w-3 h-3" />
            <span>v1.0.0-beta</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;