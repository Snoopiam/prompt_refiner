import React from 'react';
import { BrainCircuit } from 'lucide-react';

const ThinkingIndicator: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-brand-500 blur-xl opacity-20 animate-pulse-slow rounded-full"></div>
        <BrainCircuit className="w-16 h-16 text-brand-400 animate-pulse relative z-10" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-slate-200">Analyzing Intent</h3>
        <p className="text-sm text-slate-400 max-w-xs mx-auto">
          Gemini 3 Pro is thinking deeply (32k token budget) to understand context and optimize constraints...
        </p>
      </div>
      <div className="flex gap-1 pt-2">
        <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
};

export default ThinkingIndicator;