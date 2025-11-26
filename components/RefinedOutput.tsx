import React, { useState } from 'react';
import { Copy, Check, ThumbsUp, ThumbsDown, ArrowRight, Lightbulb, ListChecks } from 'lucide-react';
import { RefinedResponse } from '../types';

interface RefinedOutputProps {
  data: RefinedResponse;
  onReset: () => void;
}

const RefinedOutput: React.FC<RefinedOutputProps> = ({ data, onReset }) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.refined_prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-800 overflow-hidden">
      {/* Result Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-brand-300 uppercase tracking-wider flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          Optimized Output
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setFeedback('up')}
            className={`p-1.5 rounded-md transition-colors ${feedback === 'up' ? 'text-green-400 bg-green-400/10' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <ThumbsUp className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setFeedback('down')}
            className={`p-1.5 rounded-md transition-colors ${feedback === 'down' ? 'text-red-400 bg-red-400/10' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <ThumbsDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* The Prompt Card */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-600 to-purple-600 rounded-xl opacity-30 group-hover:opacity-50 transition duration-500 blur"></div>
          <div className="relative bg-slate-950 rounded-xl p-5 border border-slate-800 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-mono text-slate-500">PROMPT_FINAL.md</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs font-medium text-brand-400 hover:text-brand-300 transition-colors bg-brand-500/10 px-2 py-1 rounded"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-sm text-slate-200 leading-relaxed">
              {data.refined_prompt}
            </pre>
          </div>
        </div>

        {/* Reasoning Section */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
            <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
              <BrainCircuitIcon className="w-4 h-4 text-purple-400" />
              Reasoning Engine
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {data.reasoning_summary}
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
             <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-emerald-400" />
              Key Improvements
            </h3>
            <ul className="space-y-2">
              {data.key_improvements.map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 mt-1 shrink-0" />
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button 
          onClick={onReset}
          className="w-full py-3 mt-4 text-sm font-medium text-slate-400 hover:text-white border border-dashed border-slate-700 hover:border-slate-500 rounded-lg transition-all"
        >
          Refine Another Prompt
        </button>
      </div>
    </div>
  );
};

// Helper for icon
const BrainCircuitIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 5a3 3 0 1 0-5.997.47c-1.122.234-2.003 1.234-2.003 2.53v4c0 1.433 1.066 2.602 2.475 2.783a3.003 3.003 0 1 0 5.524 1.217h.001A3.003 3.003 0 1 0 17.525 14.783C18.934 14.602 20 13.433 20 12V8c0-1.296-.881-2.296-2.003-2.53A3 3 0 0 0 12 5Z"/><path d="M9 11h6"/></svg>
)

export default RefinedOutput;