
import React, { useState, useCallback } from 'react';
import type { AnalysisResult } from './types';
import { analyzeText } from './services/geminiService';
import { FraudInput } from './components/FraudInput';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { Loader } from './components/Loader';
import { ShieldCheckIcon } from './components/icons/ShieldCheckIcon';
import { GithubIcon } from './components/icons/GithubIcon';


const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!inputText.trim()) {
      setError("Please enter some text to analyze.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeText(inputText);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError("Sorry, an error occurred while analyzing the text. The content might be blocked by the safety filter or there could be an API issue. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ShieldCheckIcon className="w-10 h-10 text-sky-400" />
            <h1 className="text-4xl font-bold text-white tracking-tight">
              AI Fraud Detector
            </h1>
          </div>
          <p className="text-lg text-slate-400">
            Paste suspicious text to get an instant risk assessment.
          </p>
        </header>

        <main className="space-y-6">
          <FraudInput 
            inputText={inputText}
            setInputText={setInputText}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              <p>{error}</p>
            </div>
          )}

          {isLoading && <Loader />}
          
          {analysisResult && (
            <div className="animate-fade-in">
              <AnalysisResultDisplay result={analysisResult} />
            </div>
          )}
        </main>
        
        <footer className="text-center mt-12 text-slate-500">
          <p>Powered by Google's Gemini API.</p>
           <a 
            href="https://github.com/your-github/ai-fraud-detector" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-sky-400 transition-colors mt-2"
          >
            <GithubIcon className="w-5 h-5" />
            View on GitHub
          </a>
        </footer>
      </div>
    </div>
  );
};

export default App;
