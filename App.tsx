import React, { useState } from 'react';
import Header from './components/Header';
import RefinedOutput from './components/RefinedOutput';
import ThinkingIndicator from './components/ThinkingIndicator';
import { RefinementMode, RefinedResponse } from './types';
import { refinePrompt } from './services/geminiService';
import { ArrowRight, Sparkles, AlertCircle, AlertTriangle } from 'lucide-react';

const MODE_TOOLTIPS: Record<RefinementMode, string> = {
  [RefinementMode.GENERAL]: "Perfect for emails, essays, and general questions. Makes things clear.",
  [RefinementMode.CODING]: "Best for programming. Adds bug checks, clean syntax, and best practices.",
  [RefinementMode.CREATIVE]: "Great for stories and poems. Focuses on emotion, style, and imagery.",
  [RefinementMode.DATA]: "Forces the AI to give you data files (JSON/CSV) or neat tables.",
  [RefinementMode.ACADEMIC]: "Uses the AI's built-in brain. Good for most things.",
  [RefinementMode.IMAGE]: "Helps with image analysis and generation. Focuses on style, composition, and visual details."
};

const App: React.FC = () => {
  const [inputPrompt, setInputPrompt] = useState('');
  const [mode, setMode] = useState<RefinementMode>(RefinementMode.GENERAL);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RefinedResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Calculate word count for warning logic
  const wordCount = inputPrompt.trim().split(/\s+/).filter(Boolean).length;
  const showShortInputWarning = inputPrompt.trim().length > 0 && wordCount < 10 && mode !== RefinementMode.GENERAL;

  const handleEnhance = async () => {
    if (!inputPrompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await refinePrompt(inputPrompt, mode);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong while communicating with Gemini.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setInputPrompt('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-500/30 selection:text-brand-200">
      <Header />

      <main className="max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col md:flex-row">
        
        {/* Left Pane: Input */}
        <div className={`flex-1 flex flex-col p-6 transition-all duration-500 ${result ? 'md:w-1/2' : 'md:w-full max-w-3xl mx-auto'}`}>
          
          <div className="mb-6 space-y-2">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Transform your idea into an optimized prompt
            </h2>
            <p className="text-slate-400">
              Select a domain and describe your goal. Gemini 3.0 will handle the engineering.
            </p>
          </div>

          {/* Mode Selection */}
          <div className="flex flex-wrap gap-2 mb-6">
            {Object.values(RefinementMode).map((m) => (
              <div key={m} className="relative group">
                <button
                  onClick={() => setMode(m)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    mode === m
                      ? 'bg-brand-600/20 border-brand-500 text-brand-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                      : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {m}
                </button>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-20 translate-y-2 group-hover:translate-y-0">
                  <p className="text-[10px] leading-tight text-slate-300 text-center">
                    {MODE_TOOLTIPS[m]}
                  </p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-800"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Text Area */}
          <div className="flex-1 relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-purple-600 rounded-xl opacity-0 group-focus-within:opacity-20 transition duration-500 blur"></div>
            <textarea
              className="relative w-full h-full bg-slate-900/80 p-5 rounded-xl border border-slate-700 focus:animate-border-pulse focus:ring-0 focus:outline-none resize-none text-slate-200 placeholder-slate-600 font-mono text-sm leading-relaxed shadow-inner"
              placeholder="e.g., I want a python script to scrape stock data and visualize it, but make sure it handles errors well..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              disabled={isLoading}
            />

            {/* Short Input Warning */}
            {showShortInputWarning && (
              <div className="absolute bottom-4 right-4 z-10 group/warning">
                <div className="bg-slate-900/90 p-2 rounded-full border border-yellow-500/30 shadow-lg cursor-help transition-transform hover:scale-110">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full right-0 mb-3 w-64 p-3 bg-slate-800 border border-yellow-500/20 rounded-xl shadow-2xl opacity-0 group-hover/warning:opacity-100 transition-all duration-200 pointer-events-none translate-y-2 group-hover/warning:translate-y-0 z-20">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <span className="font-semibold text-yellow-500 block mb-1">Recommendation</span>
                    Adding more details (at least 10 words) allows the model to better utilize the <strong>{mode}</strong> strategy.
                  </p>
                  <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-slate-800"></div>
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-900/20 border border-red-800/50 rounded-lg flex items-center gap-3 text-red-200 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {error}
            </div>
          )}

          {/* Action Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleEnhance}
              disabled={isLoading || !inputPrompt.trim()}
              className={`
                group flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300
                ${isLoading || !inputPrompt.trim() 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white shadow-lg shadow-brand-900/50 hover:shadow-brand-500/25 active:scale-95'}
              `}
            >
              {isLoading ? (
                'Processing...'
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Enhance Prompt
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Pane: Output (Conditional) */}
        {(result || isLoading) && (
          <div className="md:w-1/2 h-full border-t md:border-t-0 md:border-l border-slate-800 animate-in slide-in-from-right-10 duration-500">
            {isLoading ? (
              <ThinkingIndicator />
            ) : result ? (
              <RefinedOutput data={result} onReset={handleReset} />
            ) : null}
          </div>
        )}

      </main>
    </div>
  );
};

export default App;